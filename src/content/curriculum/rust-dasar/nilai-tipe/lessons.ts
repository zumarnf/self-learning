import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Dasar — Chapter 2, six lessons.
 *
 * Variables, mut and shadowing, integers and floats with overflow, bool and char, tuples and
 * arrays, constants and println! formatting, then reading keyboard input with read_line and parse.
 * Constants and formatting come before input, one place earlier than the plan's first draft, so the
 * last lesson can close the chapter with an interactive cashier that prints a tidy receipt
 * (plans/jalur-rust/planning.md, section 7).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. Each lesson starts in an empty
 * /home/dimas/belajar-rust folder, which is why each one creates its own project with cargo new,
 * as the Rust Book does per section. Typed input in lesson 2.6 is typed into a pseudo-terminal by
 * the runner. The thread id in a panic line, such as (85), changes on every run and is the only
 * part of a panic the runner masks.
 */
export const lessons: LessonDraft[] = [
  written(
    'variabel-dan-mut',
    'Variabel, mut, dan Shadowing',
    20,
    'Memberi nama pada nilai dengan let, kenapa variabel Rust tidak bisa diubah secara bawaan, kapan memakai mut, cara kerja shadowing dan blok, serta memilih di antara ketiganya.',
    [
      p(
        'Setiap pagi Dimas menghitung stok cup plastik di gudang kecil Kopi Pagi. Pagi ini ada 120. Setiap ada pesanan, angka itu berkurang, dan sore nanti Bu Rina ingin tahu sisanya untuk memutuskan perlu belanja atau tidak. Di sisi lain, harga Latte di papan menu tidak berubah sepanjang hari. Dua jenis nilai ini, yang berubah dan yang tetap, ada di hampir setiap program kasir.',
      ),
      p(
        'Rust memaksamu menyatakan dengan jelas mana nilai yang boleh berubah dan mana yang tidak. Sub-bab ini mengajarkan cara memberi nama pada nilai, kenapa Rust menganggap nilai tidak boleh berubah kecuali kamu memintanya, dan satu fitur yang sering membingungkan pemula, yaitu shadowing. Semua contoh dijalankan di project Cargo baru seperti di sub-bab 1.4.',
      ),

      terms(
        {
          term: 'variabel',
          meaning:
            'Nama yang menunjuk ke sebuah nilai, misalnya nama `stok_cup` untuk angka 120. Lewat nama itu kamu bisa memakai nilainya di baris lain tanpa menulis ulang angkanya. Rust Book menyebut variabel dibuat dengan `let`, dan sesudah dibuat, namanya bisa dipakai sampai akhir blok tempat ia ditulis.',
        },
        {
          term: '`let`',
          meaning:
            'Kata kunci untuk membuat variabel baru. Baris `let stok_cup = 120;` dibaca "buat variabel bernama stok_cup dengan nilai 120". Kata kunci, keyword dalam istilah aslinya, adalah kata yang sudah dipakai bahasa Rust untuk keperluan khusus, sehingga tidak bisa dijadikan nama variabel.',
        },
        {
          term: 'binding',
          meaning:
            'Sebutan Rust untuk ikatan antara nama dan nilai. Rust Book menulis bahwa `let` mengikat, bind dalam istilah aslinya, sebuah nilai ke sebuah nama. Pesan compiler sering memakai kata ini, misalnya binding declared here, yang berarti di sinilah nama itu dibuat.',
        },
        {
          term: 'immutable',
          meaning:
            'Tidak bisa diubah, dibaca "i-myu-te-bel". Variabel Rust immutable secara bawaan. Sesudah `let stok_cup = 120;`, nilai `stok_cup` tetap 120 sampai variabel itu tidak dipakai lagi, dan compiler menolak setiap usaha mengubahnya.',
        },
        {
          term: '`mut` (mutable)',
          meaning:
            'Kata kunci yang membuat variabel bisa diubah, singkatan dari mutable. Ditulis di antara `let` dan nama variabel, misalnya `let mut stok_cup = 120;`. Selain membuka izin mengubah, `mut` juga memberi tahu pembaca kode bahwa nilai ini akan berubah di bagian lain program.',
        },
        {
          term: 'assignment',
          meaning:
            'Memberi nilai baru ke variabel yang sudah ada, ditulis tanpa `let`, misalnya `stok_cup = 117;`. Assignment hanya diizinkan untuk variabel yang dibuat dengan `mut`. Tanda sama dengan di sini berarti "isi dengan", bukan "sama dengan" seperti di matematika.',
        },
        {
          term: 'compound assignment',
          meaning:
            'Bentuk singkat untuk menghitung lalu menyimpan ke variabel yang sama. `stok_cup -= 3;` sama artinya dengan `stok_cup = stok_cup - 3;`. Ada juga `+=`, `*=`, `/=`, dan `%=`. Semuanya tetap butuh variabel yang dibuat dengan `mut`.',
        },
        {
          term: 'shadowing',
          meaning:
            'Membuat variabel baru dengan nama yang sama seperti variabel sebelumnya, dengan menulis `let` lagi. Rust Book menyebut variabel pertama dibayangi, shadowed, oleh yang kedua. Sesudah itu, setiap kali nama itu dipakai, yang terbaca adalah variabel kedua. Variabel pertama tidak diubah, hanya tidak terlihat lagi.',
        },
        {
          term: 'blok dan scope',
          meaning:
            'Blok adalah kode di antara sepasang kurung kurawal, misalnya badan `fn main()`. Scope adalah wilayah tempat sebuah nama berlaku. Variabel yang dibuat di dalam blok hanya berlaku sampai kurung kurawal penutup blok itu, lalu hilang.',
        },
        {
          term: 'snake_case',
          meaning:
            'Gaya penamaan dengan huruf kecil semua dan garis bawah di antara kata, misalnya `stok_cup` dan `harga_kopi_susu`. Ini aturan penamaan variabel di Rust. Nama seperti `stokCup` tetap diterima, tetapi compiler memberi warning dan menyarankan `stok_cup`.',
        },
      ),

      h2('1. Memberi nama pada nilai dengan let'),
      p(
        'Buat project baru untuk sub-bab ini di folder `belajar-rust`. Rust Book juga membuat project baru di setiap bagiannya, supaya contoh yang satu tidak mengganggu contoh yang lain.',
      ),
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
      p('Ganti isi `src/main.rs` dengan program berikut.'),
      code(
        'rust',
        `
        fn main() {
            let stok_cup = 120;
            let harga_latte = 22000;
            println!("Stok cup pagi ini: {stok_cup}");
            println!("Harga Latte: {harga_latte}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/stok\`
        Stok cup pagi ini: 120
        Harga Latte: 22000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `let stok_cup = 120;` terdiri dari empat bagian. Kata `let` meminta Rust membuat variabel. Sesudahnya nama variabel, `stok_cup`. Tanda sama dengan memisahkan nama dari nilainya, dan angka 120 adalah nilai yang diikat ke nama itu. Titik koma di akhir menandai bahwa perintah ini selesai. Di baris `println!`, nama yang ditulis di antara kurung kurawal, seperti `{stok_cup}`, diganti dengan nilainya saat dicetak.',
      ),
      p(
        'Nama variabel di Rust ditulis dengan gaya snake_case, yaitu huruf kecil semua dengan garis bawah sebagai pengganti spasi. Nama tidak boleh berisi spasi, tidak boleh diawali angka, dan tidak boleh sama dengan kata kunci seperti `let` atau `fn`. Pilih nama yang menjelaskan isinya. `stok_cup` langsung terbaca maksudnya, sedangkan `s` atau `x` memaksa pembaca menebak.',
      ),

      h2('2. Secara bawaan, variabel tidak bisa diubah'),
      p(
        'Sekarang Dimas mencoba mengurangi stok setelah pesanan tiga gelas pertama, dengan cara yang terasa wajar bagi yang pernah memakai bahasa lain.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_cup = 120;
            println!("Stok cup pagi ini: {stok_cup}");
            stok_cup = 117;
            println!("Stok cup sekarang: {stok_cup}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
        error[E0384]: cannot assign twice to immutable variable \`stok_cup\`
         --> src/main.rs:4:5
          |
        2 |     let stok_cup = 120;
          |         -------- first assignment to \`stok_cup\`
        3 |     println!("Stok cup pagi ini: {stok_cup}");
        4 |     stok_cup = 117;
          |     ^^^^^^^^^^^^^^ cannot assign twice to immutable variable
          |
        help: consider making this binding mutable
          |
        2 |     let mut stok_cup = 120;
          |         +++

        For more information about this error, try \`rustc --explain E0384\`.
        error: could not compile \`stok\` (bin "stok") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya berbunyi tidak bisa memberi nilai dua kali ke variabel immutable `stok_cup`. Label tanda minus di baris 2 menunjuk tempat nilai pertama diberikan, dan label tanda topi di baris 4 menunjuk usaha memberi nilai kedua. Bagian `help` menyarankan menambahkan `mut`, dengan tiga tanda tambah tepat di bawah tempat kata itu disisipkan. Pola membaca pesan ini sama persis dengan yang kamu pelajari di sub-bab 1.5.',
      ),
      p(
        'Kenapa Rust memilih aturan seketat ini? Rust Book menjelaskan alasannya. Bila satu bagian program menganggap sebuah nilai tidak akan pernah berubah, sementara bagian lain diam-diam mengubahnya, bagian pertama bisa bekerja keliru. Bug seperti itu sulit dilacak, apalagi bila perubahannya hanya terjadi sesekali. Dengan variabel yang immutable secara bawaan, compiler menjamin nilai yang kamu nyatakan tetap memang tetap, sehingga kamu tidak perlu mengawasinya sendiri.',
      ),
      p(
        'Bayangkan papan menu Kopi Pagi yang dicetak permanen dan papan tulis kapur di sebelahnya. Harga di papan cetak tidak bisa diubah tanpa mencetak ulang, sehingga semua orang bisa mempercayainya. Menu spesial hari ini ditulis di papan kapur karena memang akan dihapus dan diganti. Variabel biasa seperti papan cetak, dan `mut` seperti papan kapur. Perumpamaan ini punya batas. Papan cetak bisa dicetak ulang kapan saja, sedangkan variabel immutable benar-benar tidak bisa diubah selama ia berlaku. Yang bisa kamu lakukan adalah membuat variabel baru, dan bagian 4 membahas caranya.',
      ),

      h2('3. mut untuk nilai yang memang berubah'),
      p(
        'Stok cup memang berubah sepanjang hari, jadi variabel ini pantas diberi `mut`. Program di bawah mengurangi stok dua kali, sekali dengan tulisan lengkap dan sekali dengan bentuk singkat.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok_cup = 120;
            println!("Stok cup pagi ini: {stok_cup}");
            stok_cup = stok_cup - 3;
            println!("Sesudah pesanan pertama: {stok_cup}");
            stok_cup -= 2;
            println!("Sesudah pesanan kedua: {stok_cup}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/stok\`
        Stok cup pagi ini: 120
        Sesudah pesanan pertama: 117
        Sesudah pesanan kedua: 115
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca baris `stok_cup = stok_cup - 3;` dari kanan ke kiri. Rust lebih dulu menghitung sisi kanan, yaitu nilai `stok_cup` saat ini dikurangi 3, menghasilkan 117. Baru sesudah itu hasilnya disimpan ke `stok_cup`, menggantikan 120. Karena itulah nama yang sama boleh muncul di kedua sisi tanda sama dengan. Baris `stok_cup -= 2;` mengerjakan hal yang sama dengan tulisan lebih pendek, dan developer Rust lebih sering memakai bentuk singkat ini.',
      ),
      p(
        'Jangan memberi `mut` ke semua variabel supaya aman. Compiler memperhatikan variabel `mut` yang tidak pernah diubah dan memperingatkanmu, seperti yang terlihat di bagian error di bawah. Kebiasaan yang dianjurkan adalah mulai tanpa `mut`, lalu menambahkannya hanya saat compiler menolak dan kamu yakin nilainya memang harus berubah.',
      ),

      h2('4. Shadowing, membuat variabel baru dengan nama yang sama'),
      p(
        'Ada cara ketiga yang mirip mengubah variabel tetapi sebenarnya berbeda. Tulis `let` sekali lagi dengan nama yang sama. Rust Book menyebutnya shadowing. Contoh di bawah memakai harga kopi susu yang naik 2.000, lalu harga promo yang hanya berlaku di dalam sepasang kurung kurawal.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga = 18000;
            let harga = harga + 2000;
            {
                let harga = harga - 5000;
                println!("Harga promo di dalam blok: {harga}");
            }
            println!("Harga biasa: {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/stok\`
        Harga promo di dalam blok: 15000
        Harga biasa: 20000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ikuti nilainya baris demi baris. Baris pertama membuat `harga` bernilai 18000. Baris kedua membuat variabel baru yang juga bernama `harga`, dihitung dari variabel lama ditambah 2000, sehingga bernilai 20000. Variabel lama tidak diubah, hanya tertutup oleh yang baru. Lalu sepasang kurung kurawal membuka blok baru, dan di dalamnya `let` ketiga membuat `harga` bernilai 15000 yang hanya berlaku di dalam blok itu. Begitu blok ditutup, variabel bernilai 15000 hilang, dan nama `harga` kembali menunjuk ke 20000.',
      ),
      p(
        'Perhatikan bahwa tidak ada satu pun `mut` di program ini. Setiap `harga` tetap immutable, dan setiap perubahan terjadi lewat `let` yang membuat variabel baru. Rust Book menjelaskan manfaatnya. Kamu bisa mengolah nilai beberapa langkah, lalu sesudahnya nilai itu tetap terkunci, sehingga tidak ada bagian lain program yang bisa mengubahnya tanpa sengaja.',
      ),
      p(
        'Perbedaan kedua lebih penting. Karena shadowing membuat variabel baru, tipenya boleh berbeda dari variabel lama. Pelanggan menulis rating dengan bintang di kertas ulasan, dan Dimas ingin menyimpan jumlah bintangnya sebagai angka dengan nama yang sama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bintang = "****";
            let bintang = bintang.len();
            println!("Rating dari pelanggan: {bintang} bintang");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/stok\`
        Rating dari pelanggan: 4 bintang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`bintang` pertama berisi teks empat bintang. Tulisan `.len()` sesudah nama variabel memanggil method, yaitu fungsi milik sebuah nilai, yang menghitung panjang teks itu. Hasilnya angka 4, disimpan ke `bintang` kedua. Tanpa shadowing, kamu harus mencari dua nama, misalnya `bintang_teks` dan `bintang_angka`. Coba ganti cara ini dengan `mut`, dan compiler menolaknya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut bintang = "****";
            bintang = bintang.len();
            println!("Rating dari pelanggan: {bintang} bintang");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
        error[E0308]: mismatched types
         --> src/main.rs:3:15
          |
        2 |     let mut bintang = "****";
          |                       ------ expected due to this value
        3 |     bintang = bintang.len();
          |               ^^^^^^^^^^^^^ expected \`&str\`, found \`usize\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`stok\` (bin "stok") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini `E0308` yang sama dengan sub-bab 1.1, tipe tidak cocok. Label tanda minus menunjuk teks empat bintang sebagai alasan compiler mengharapkan `&str`, tipe untuk teks. Label tanda topi menunjuk `bintang.len()` yang menghasilkan `usize`, salah satu tipe angka yang dibahas di sub-bab 2.2. Variabel `mut` boleh berganti nilai, tetapi tidak boleh berganti tipe. Tipe sebuah variabel ditetapkan sekali saat ia dibuat.',
      ),

      h2('5. Memilih let, let mut, atau shadowing'),
      table(
        ['Kebutuhan', 'Pakai', 'Contoh'],
        [
          [
            'Nilai yang tetap selama dipakai',
            '`let`',
            'Harga Latte hari ini, jumlah gelas di satu pesanan',
          ],
          [
            'Nilai yang terus berubah, misalnya hitungan berjalan',
            '`let mut`',
            'Stok cup yang berkurang setiap pesanan, saldo laci kasir',
          ],
          [
            'Mengolah nilai beberapa langkah lalu menguncinya',
            'Shadowing dengan `let`',
            'Harga dasar ditambah kenaikan, lalu dipakai tanpa diubah lagi',
          ],
          [
            'Mengubah bentuk nilai tetapi tetap memakai nama yang sama',
            'Shadowing dengan `let`',
            'Teks bintang menjadi jumlah bintang, teks ketikan menjadi angka di sub-bab 2.6',
          ],
        ],
      ),
      p(
        'Kalau ragu, mulai dengan `let` biasa. Compiler akan memberi tahu bila kamu ternyata perlu `mut`, lengkap dengan saran di mana menambahkannya. Arah sebaliknya juga dijaga, karena `mut` yang tidak perlu dilaporkan sebagai warning.',
      ),

      h2('Coba sendiri'),
      p(
        'Laci kasir dibuka dengan modal 200.000. Pagi ini masuk tiga pembayaran, 54.000, 60.800, dan 22.000, lalu Dimas mengambil 15.000 untuk membeli es batu. Tulis program yang mencetak saldo laci sesudah setiap kejadian, memakai satu variabel `mut` dan compound assignment. Tebak dulu angka terakhirnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut saldo = 200000;
            println!("Modal awal: {saldo}");
            saldo += 54000;
            saldo += 60800;
            saldo += 22000;
            println!("Sesudah tiga pembayaran: {saldo}");
            saldo -= 15000;
            println!("Sesudah beli es batu: {saldo}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/stok\`
        Modal awal: 200000
        Sesudah tiga pembayaran: 336800
        Sesudah beli es batu: 321800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga pembayaran berjumlah 136.800, sehingga saldo menjadi 336.800. Dikurangi 15.000 menjadi 321.800. Saldo memang berubah sepanjang hari, jadi `mut` adalah pilihan yang tepat di sini. Coba juga hapus kata `mut` dan baca pesannya. Compiler melaporkan empat `E0384`, satu untuk setiap baris compound assignment, dan keempatnya menyarankan perbaikan yang sama, yaitu menambahkan `mut` di baris 2. Satu perbaikan di satu tempat menghapus keempat error sekaligus.',
      ),

      h2('Rangkuman'),
      ul(
        '`let` membuat variabel, yaitu nama yang diikat ke sebuah nilai. Nama variabel ditulis dengan gaya snake_case.',
        'Variabel Rust immutable secara bawaan. Mengubahnya tanpa `mut` menghasilkan `error[E0384]`, dan alasan aturan ini adalah supaya nilai yang dinyatakan tetap benar-benar tetap.',
        '`let mut` membuat variabel yang boleh diberi nilai baru lewat assignment atau compound assignment seperti `-=`. Nilainya boleh berubah, tipenya tidak.',
        'Shadowing menulis `let` lagi dengan nama yang sama untuk membuat variabel baru. Variabel lama tidak diubah, dan tipe variabel baru boleh berbeda.',
        'Variabel yang dibuat di dalam blok kurung kurawal hanya berlaku sampai blok itu ditutup, lalu nama yang sama kembali menunjuk ke variabel di luar blok.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas mencatat stok susu dalam mililiter. Pagi ini ada 5.000 ml. Satu Latte memakai 150 ml dan satu kopi susu 120 ml. Ia menulis program untuk menghitung sisa susu setelah 4 Latte dan 6 kopi susu, dan karena ingin melihat angka sementara sesudah Latte, ia membungkus hitungan itu dalam blok.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut susu_ml = 5000;
            let pakai_latte = 150;
            let pakai_kopi_susu = 120;
            {
                let susu_ml = susu_ml - 4 * pakai_latte;
                println!("Sesudah 4 Latte: {susu_ml}");
            }
            susu_ml -= 6 * pakai_kopi_susu;
            println!("Sisa susu: {susu_ml} ml");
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
        Sesudah 4 Latte: 4400
        Sisa susu: 4280 ml
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program berjalan tanpa error dan tanpa warning, tetapi hasilnya salah. Empat Latte memakai 600 ml dan enam kopi susu 720 ml, jadi sisanya seharusnya 3.680 ml, bukan 4.280. Penyebabnya baris `let` di dalam blok. Baris itu tidak mengurangi `susu_ml` milik `main`, melainkan membuat variabel baru bernama sama yang hilang begitu blok ditutup. Pengurangan 600 ml ikut lenyap bersamanya.',
      ),
      p(
        'Compiler tidak bisa menangkap kesalahan ini karena semua aturannya terpenuhi. Variabel dalam blok dipakai di `println!`, dan `susu_ml` luar memang diubah di baris `-=`, jadi tidak ada yang mencurigakan menurut compiler. Perbaikannya adalah mengubah variabel yang sudah ada dengan compound assignment, tanpa `let`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut susu_ml = 5000;
            let pakai_latte = 150;
            let pakai_kopi_susu = 120;
            susu_ml -= 4 * pakai_latte;
            println!("Sesudah 4 Latte: {susu_ml}");
            susu_ml -= 6 * pakai_kopi_susu;
            println!("Sisa susu: {susu_ml} ml");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/stok\`
        Sesudah 4 Latte: 4400
        Sisa susu: 3680 ml
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pelajaran dari kasus ini bukan "jangan pakai shadowing", melainkan "bedakan membuat dan mengubah". Kata `let` selalu membuat variabel baru. Bila maksudmu mengubah nilai yang sudah ada, jangan tulis `let`. Biasakan juga mencocokkan hasil program dengan hitungan tangan untuk satu dua kasus, karena compiler menjamin program aman, bukan menjamin rumusnya benar.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Variabel yang dibuat tanpa nilai dan tanpa tipe membuat compiler kebingungan, karena ia tidak punya petunjuk tentang isinya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total;
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
        error[E0282]: type annotations needed
         --> src/main.rs:2:9
          |
        2 |     let total;
          |         ^^^^^
          |
        help: consider giving \`total\` an explicit type
          |
        2 |     let total: /* Type */;
          |              ++++++++++++

        For more information about this error, try \`rustc --explain E0282\`.
        error: could not compile \`stok\` (bin "stok") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya berbunyi type annotations needed, compiler butuh keterangan tipe. Saran di bagian `help` berisi tulisan Type di antara tanda komentar, artinya "isi dengan nama tipe". Sub-bab 2.2 membahas cara menulis tipe. Namun perbaikan yang paling masuk akal di sini bukan menambah tipe, melainkan langsung memberi nilai saat variabel dibuat, misalnya `let total = 54000;`. Variabel tanpa nilai awal jarang dibutuhkan di program sederhana.',
      ),
      p(
        'Pesan kedua bukan error, melainkan warning. Program ini memberi `mut` ke variabel yang tidak pernah diubah dan membuat variabel yang tidak pernah dipakai.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok_cup = 120;
            let catatan = 5;
            println!("Stok cup: {stok_cup}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
        warning: variable does not need to be mutable
         --> src/main.rs:2:9
          |
        2 |     let mut stok_cup = 120;
          |         ----^^^^^^^^
          |         |
          |         help: remove this \`mut\`
          |
          = note: \`#[warn(unused_mut)]\` (part of \`#[warn(unused)]\`) on by default

        warning: unused variable: \`catatan\`
         --> src/main.rs:3:9
          |
        3 |     let catatan = 5;
          |         ^^^^^^^ help: if this is intentional, prefix it with an underscore: \`_catatan\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`stok\` (bin "stok") generated 2 warnings (run \`cargo fix --bin "stok" -p stok\` to apply 2 suggestions)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/stok\`
        Stok cup: 120
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program tetap berjalan dan mencetak `Stok cup: 120`. Warning pertama menyarankan membuang `mut` karena `stok_cup` tidak pernah diubah. Warning kedua sudah kamu kenal dari sub-bab 1.5. Keduanya layak ditanggapi. `mut` yang tidak perlu menyesatkan pembaca, karena mereka akan mencari baris yang mengubah variabel itu dan tidak menemukannya.',
      ),
      p(
        'Warning ketiga muncul saat kamu memberi nilai yang tidak pernah dibaca, misalnya saldo yang ditimpa dua kali sebelum dicetak.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut saldo = 500000;
            saldo = 600000;
            saldo = 650000;
            println!("Saldo: {saldo}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
        warning: value assigned to \`saldo\` is never read
         --> src/main.rs:2:21
          |
        2 |     let mut saldo = 500000;
          |                     ^^^^^^ this value is reassigned later and never used
        3 |     saldo = 600000;
          |     -------------- \`saldo\` is overwritten here before the previous value is read
          |
          = note: \`#[warn(unused_assignments)]\` (part of \`#[warn(unused)]\`) on by default

        warning: value assigned to \`saldo\` is never read
         --> src/main.rs:3:5
          |
        3 |     saldo = 600000;
          |     ^^^^^^^^^^^^^^ this value is reassigned later and never used
        4 |     saldo = 650000;
          |     -------------- \`saldo\` is overwritten here before the previous value is read

        warning: \`stok\` (bin "stok") generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/stok\`
        Saldo: 650000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nilai 500.000 dan 600.000 tidak pernah dipakai, karena keduanya ditimpa sebelum sempat dibaca. Warning seperti ini sering menandai kesalahan sungguhan. Mungkin maksudnya menambah, `saldo += 100000;`, tetapi yang tertulis mengganti. Bila memang hanya angka terakhir yang penting, tulis langsung `let saldo = 650000;` tanpa `mut`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot assign twice to immutable variable`',
            'Variabel tanpa `mut` diberi nilai baru',
            'Tambahkan `mut` bila nilainya memang berubah, atau pakai shadowing dengan `let`',
          ],
          [
            '`mismatched types` sesudah `mut`',
            'Variabel `mut` diberi nilai dengan tipe lain',
            'Pakai shadowing, `let bintang = bintang.len();`',
          ],
          [
            '`type annotations needed`',
            'Variabel dibuat tanpa nilai dan tanpa tipe',
            'Beri nilai langsung saat membuatnya',
          ],
          [
            '`variable does not need to be mutable`',
            '`mut` diberikan ke variabel yang tidak pernah diubah',
            'Buang `mut`',
          ],
          [
            '`value assigned to` `saldo` `is never read`',
            'Nilai ditimpa sebelum sempat dipakai',
            'Periksa apakah maksudnya menambah dengan `+=`, atau buang assignment yang sia-sia',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `let` lagi di dalam blok untuk mengurangi stok',
            'Di luar blok, `let` dengan nama sama memang tampak menggantikan nilai lama',
            'Variabel baru dibuat dan hilang di akhir blok, sehingga perubahannya ikut hilang tanpa peringatan',
          ],
          [
            'Memberi `mut` ke semua variabel sejak awal',
            'Supaya tidak perlu bolak-balik membaca pesan error',
            'Compiler memberi warning, dan pembaca kode kehilangan petunjuk mana nilai yang benar-benar berubah',
          ],
          [
            'Mengira `mut` membolehkan ganti tipe',
            'Kata mutable terdengar seperti "bebas diubah"',
            'Yang boleh diubah hanya nilainya. Untuk ganti tipe, pakai shadowing',
          ],
          [
            'Menulis nama seperti `stokCup` atau `StokCup`',
            'Gaya ini lazim di JavaScript dan Java',
            'Program tetap jalan, tetapi compiler memberi warning dan menyarankan `stok_cup`',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling berbahaya karena tidak ada pesan apa pun yang memperingatkanmu, seperti terlihat di studi kasus. Cara mencegahnya sederhana. Setiap kali menulis `let`, tanyakan pada diri sendiri apakah kamu sedang membuat nilai baru atau mengubah nilai lama. Bila mengubah, yang benar adalah variabel `mut` tanpa `let`.',
      ),
      callout(
        'tip',
        'Warning juga bagian dari pekerjaan',
        'Biasakan menjalankan `cargo run` sampai tidak ada warning sama sekali sebelum menganggap program selesai. Warning tentang variabel yang tidak dipakai atau nilai yang ditimpa sering kali adalah bug yang belum sempat muncul.',
      ),

      references(
        {
          label: 'Variables and Mutability',
          href: 'https://doc.rust-lang.org/stable/book/ch03-01-variables-and-mutability.html',
          source: 'The Rust Programming Language',
          note: 'Immutable secara bawaan, mut, dan shadowing beserta perbedaannya',
        },
        {
          label: 'Programming a Guessing Game',
          href: 'https://doc.rust-lang.org/stable/book/ch02-00-guessing-game-tutorial.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Storing Values with Variables tentang let dan let mut',
        },
        {
          label: 'E0384',
          href: 'https://doc.rust-lang.org/error_codes/E0384.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'Other style advice',
          href: 'https://doc.rust-lang.org/stable/style-guide/advice.html',
          source: 'The Rust Style Guide',
          note: 'Bagian Names, variabel ditulis snake_case',
        },
      ),
    ],
  ),
  written(
    'integer-dan-float',
    'Integer, Float, dan Overflow',
    25,
    'Kenapa setiap nilai Rust punya tipe, keluarga integer dan batas masing-masing, pembagian bulat yang membuang pecahan, float dan ketidaktepatannya, konversi dengan as, serta overflow saat angka melewati batas tipenya.',
    [
      p(
        'Selama seminggu, tidak ada satu pun member Kopi Pagi yang mendapat potongan 5 persen, padahal programnya sudah diperbarui. Dimas menulis rumus diskon sebagai `5 / 100 * total`, persis seperti cara menghitung persen di sekolah. Program itu ter-compile tanpa error, berjalan tanpa warning, dan dengan tenang mencetak diskon 0 untuk setiap pesanan.',
      ),
      p(
        'Penyebabnya bukan salah ketik, melainkan cara Rust memperlakukan angka. Di Rust, angka bulat dan angka berkoma adalah dua jenis nilai yang berbeda, masing-masing punya aturan hitung dan batas sendiri. Sub-bab ini membahas jenis-jenis angka di Rust, cara memilihnya, dan dua jebakan yang paling sering menimpa program kasir, yaitu pembagian bulat dan overflow.',
      ),

      terms(
        {
          term: 'tipe data',
          meaning:
            'Jenis sebuah nilai, yang menentukan apa saja yang bisa dilakukan terhadapnya dan berapa banyak memori yang dipakainya. Angka 120, teks "Latte", dan nilai benar atau salah adalah tiga tipe yang berbeda. Rust Book menyebut setiap nilai di Rust pasti memiliki satu tipe.',
        },
        {
          term: 'statically typed',
          meaning:
            'Sifat bahasa yang harus tahu tipe setiap variabel saat compile, sebelum program berjalan. Rust termasuk bahasa seperti ini, sedangkan Python tidak. Akibatnya kesalahan tipe, misalnya mengalikan angka dengan teks, sudah ditolak compiler sebelum program sempat dijalankan.',
        },
        {
          term: 'type inference',
          meaning:
            'Kemampuan compiler menebak tipe dari nilai dan cara nilai itu dipakai, sehingga kamu tidak wajib menuliskannya. Pada `let jumlah = 3;`, compiler menyimpulkan `jumlah` adalah integer. Disebut inference karena compiler menyimpulkan, bukan diberi tahu.',
        },
        {
          term: 'type annotation',
          meaning:
            'Keterangan tipe yang ditulis sendiri sesudah nama variabel, dipisah titik dua, misalnya `let harga: u32 = 22_000;`. Annotation wajib bila compiler tidak bisa menyimpulkan tipenya sendiri, dan berguna untuk memilih tipe yang berbeda dari tebakan bawaan compiler.',
        },
        {
          term: 'integer',
          meaning:
            'Bilangan bulat, tanpa bagian pecahan, misalnya 3, 120, dan minus 15000. Rust punya beberapa tipe integer yang berbeda ukuran dan jangkauannya, seperti `u8`, `u32`, `i32`, dan `u64`. Tanpa annotation, integer dianggap `i32`.',
        },
        {
          term: 'signed dan unsigned',
          meaning:
            'Signed berarti bisa bertanda minus, unsigned berarti hanya nol atau positif. Tipe signed diawali huruf `i`, seperti `i32`, dan tipe unsigned diawali huruf `u`, seperti `u32`. Rust Book mengibaratkannya dengan menulis angka di kertas. Tanda minus hanya perlu ditulis bila angkanya memang bisa negatif.',
        },
        {
          term: 'bit',
          meaning:
            'Satuan terkecil data di komputer, bernilai 0 atau 1. Angka di belakang nama tipe adalah jumlah bitnya. `u8` memakai 8 bit sehingga bisa menyimpan 256 nilai berbeda, dari 0 sampai 255. Makin banyak bit, makin besar angka yang muat, dan makin banyak memori yang dipakai.',
        },
        {
          term: '`usize`',
          meaning:
            'Integer unsigned yang ukurannya mengikuti komputer, 64 bit di komputer 64-bit. Rust memakainya untuk panjang dan posisi, misalnya hasil `.len()` di sub-bab 2.1 dan nomor urut elemen array di sub-bab 2.4.',
        },
        {
          term: 'float (floating-point)',
          meaning:
            'Angka berkoma, misalnya 0.25 dan 3.5. Rust punya dua tipe float, `f64` dan `f32`, dan `f64` menjadi pilihan bawaan karena lebih teliti dengan kecepatan yang hampir sama. Di Rust, pemisah desimal selalu titik, bukan koma seperti kebiasaan menulis di Indonesia.',
        },
        {
          term: 'literal',
          meaning:
            'Nilai yang ditulis langsung di kode, misalnya `22_000`, `0.25`, dan `"Latte"`. Literal angka boleh diberi garis bawah sebagai pemisah ribuan supaya mudah dibaca, karena `22_000` sama persis dengan `22000`. Akhiran tipe seperti `300_u32` memaksa literal itu bertipe `u32`.',
        },
        {
          term: 'overflow',
          meaning:
            'Keadaan saat hasil hitungan melewati batas tipe, misalnya 250 ditambah 10 untuk `u8` yang maksimalnya 255. Rust Book menjelaskan bahwa saat program di-compile dalam mode debug, overflow membuat program berhenti dengan panic. Dalam mode release, angkanya berputar ke awal tanpa peringatan.',
        },
        {
          term: 'panic',
          meaning:
            'Program berhenti di tengah jalan karena menemukan keadaan yang tidak boleh terjadi, lalu mencetak pesan yang diawali `thread` `main` `panicked at`. Panic berbeda dari error compiler. Error compiler mencegah program dibuat, sedangkan panic terjadi saat program sudah berjalan.',
        },
      ),

      h2('1. Setiap nilai punya tipe'),
      p(
        'Buat project baru bernama `angka`. Program pertamanya menuliskan tipe untuk sebagian variabel dan membiarkan compiler menebak sisanya.',
      ),
      code(
        'text',
        `
        $ cargo new angka
            Creating binary (application) \`angka\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd angka
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: u32 = 22_000;
            let jumlah = 3;
            let total = harga * jumlah;
            let berat_kg = 0.25;
            println!("Total: {total}");
            println!("Berat biji kopi: {berat_kg} kg");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/angka\`
        Total: 66000
        Berat biji kopi: 0.25 kg
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `let harga: u32 = 22_000;` memakai type annotation. Titik dua sesudah nama berarti "bertipe", jadi baris ini dibaca "harga bertipe u32 bernilai 22.000". Garis bawah di `22_000` hanya pemisah supaya mudah dibaca, dan tidak ikut tercetak. Variabel `jumlah` tidak diberi tipe, tetapi karena ia dikalikan dengan `harga`, compiler menyimpulkan `jumlah` juga `u32`. `total` ikut menjadi `u32` karena hasil perkalian dua `u32`. `berat_kg` berisi angka berkoma, sehingga compiler memberinya tipe float.',
      ),
      p(
        'Rust Book menyebut Rust sebagai bahasa statically typed, artinya tipe setiap variabel harus sudah diketahui saat compile. Kebanyakan waktu, inference cukup dan kamu tidak perlu menulis tipe. Annotation baru wajib saat compiler tidak punya cukup petunjuk, seperti yang terjadi di sub-bab 2.1 dengan `let total;` tanpa nilai, dan nanti di sub-bab 2.6 saat mengubah ketikan menjadi angka.',
      ),

      h2('2. Keluarga integer dan batasnya'),
      p(
        'Rust punya beberapa tipe integer, dibedakan oleh dua hal. Pertama, apakah bisa negatif. Kedua, berapa bit yang dipakai. Setiap tipe integer menyimpan batas bawah dan batas atasnya sebagai `MIN` dan `MAX`, yang bisa kamu cetak sendiri.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("u8    dari {} sampai {}", u8::MIN, u8::MAX);
            println!("i8    dari {} sampai {}", i8::MIN, i8::MAX);
            println!("u32   dari {} sampai {}", u32::MIN, u32::MAX);
            println!("i32   dari {} sampai {}", i32::MIN, i32::MAX);
            println!("u64   dari {} sampai {}", u64::MIN, u64::MAX);
            println!("usize dari {} sampai {}", usize::MIN, usize::MAX);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/angka\`
        u8    dari 0 sampai 255
        i8    dari -128 sampai 127
        u32   dari 0 sampai 4294967295
        i32   dari -2147483648 sampai 2147483647
        u64   dari 0 sampai 18446744073709551615
        usize dari 0 sampai 18446744073709551615
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tulisan `u8::MIN` dibaca "MIN milik u8". Dua titik dua di antaranya menunjukkan bahwa `MIN` adalah bagian dari tipe `u8`. Perhatikan pola angkanya. `u8` dan `i8` sama-sama 8 bit dan sama-sama menyimpan 256 nilai, tetapi `i8` menggeser jangkauannya supaya separuhnya negatif. `usize` di komputer ini sama besar dengan `u64`, karena komputernya 64-bit.',
      ),
      table(
        ['Tipe', 'Jangkauan kira-kira', 'Cocok untuk di Kopi Pagi'],
        [
          ['`u8`', '0 sampai 255', 'Jumlah gelas dalam satu pesanan, nomor meja'],
          ['`u32`', '0 sampai 4,29 miliar', 'Harga menu dan total satu transaksi dalam rupiah'],
          [
            '`i32`',
            'Minus 2,1 miliar sampai 2,1 miliar',
            'Selisih kas yang bisa kurang atau lebih',
          ],
          ['`u64`', '0 sampai sekitar 18 juta triliun', 'Omzet setahun, total dari banyak cabang'],
          [
            '`usize`',
            'Mengikuti komputer',
            'Panjang teks dan posisi elemen, diberikan oleh Rust sendiri',
          ],
        ],
      ),
      p(
        'Rust Book menyarankan mulai dari tipe bawaan, `i32`, bila kamu belum yakin. Untuk uang dalam rupiah, `u32` cukup selama satu nilai tidak melewati 4,29 miliar, dan itu longgar untuk satu transaksi. Untuk jumlah yang terus bertambah, seperti omzet setahun, pilih `u64` sejak awal. Studi kasus di bawah memperlihatkan apa yang terjadi bila pilihannya terlalu kecil.',
      ),

      h2('3. Hitung-hitungan dan pembagian bulat'),
      p(
        'Rust mendukung lima operasi hitung dasar, yaitu tambah, kurang, kali, bagi, dan sisa bagi, dengan tanda `+`, `-`, `*`, `/`, dan `%`. Empat yang pertama terasa biasa, sampai kamu membagi dua integer. Program berikut menghitung diskon member 5 persen dengan tiga urutan yang berbeda.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64_000;
            println!("total * 5 / 100 = {}", total * 5 / 100);
            println!("total / 100 * 5 = {}", total / 100 * 5);
            println!("5 / 100 * total = {}", 5 / 100 * total);
            let total_lain = 64_050;
            println!("total_lain * 5 / 100 = {}", total_lain * 5 / 100);
            println!("total_lain / 100 * 5 = {}", total_lain / 100 * 5);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`
        total * 5 / 100 = 3200
        total / 100 * 5 = 3200
        5 / 100 * total = 0
        total_lain * 5 / 100 = 3202
        total_lain / 100 * 5 = 3200
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Inilah penyebab diskon nol di awal sub-bab. Rust Book menjelaskan bahwa pembagian integer membuang bagian pecahannya, dibulatkan ke arah nol. Kali dan bagi punya kekuatan yang sama, sehingga dikerjakan dari kiri ke kanan. Pada `5 / 100 * total`, langkah pertama adalah 5 dibagi 100, yang sebenarnya 0,05. Pecahannya dibuang, tersisa 0, dan nol dikali berapa pun tetap nol.',
      ),
      p(
        'Dua baris terakhir memperlihatkan jebakan yang lebih halus. Untuk total 64.050, diskon sebenarnya 3.202,5. Urutan kali dulu menghasilkan 3.202, hanya kehilangan setengah rupiah. Urutan bagi dulu menghasilkan 3.200, karena 64.050 dibagi 100 sudah membuang 50 rupiah sebelum dikalikan. Aturan praktisnya mudah diingat. Saat menghitung persen dengan integer, kalikan dulu, bagi paling akhir.',
      ),
      p(
        'Tanda `%` menghasilkan sisa pembagian, dan pasangan bagi dengan sisa bagi sangat berguna untuk kembalian. Kembalian 36.000 dibagi 10.000 menghasilkan 3, yaitu tiga lembar sepuluh ribuan, dan `36000 % 10000` menghasilkan 6.000 yang belum terbayar dengan lembar itu. Hati-hati dengan angka negatif. Pembulatan ke arah nol membuat `-7 / 2` bernilai minus 3, bukan minus 4, dan `-7 % 2` bernilai minus 1. Untuk uang dan stok, situasi ini jarang muncul karena nilainya hampir selalu positif.',
      ),

      h2('4. Float untuk angka berkoma'),
      p(
        'Berat biji kopi, rata-rata gelas per jam, dan persentase sering kali berkoma. Untuk nilai seperti ini Rust punya float. Literal dengan titik desimal otomatis menjadi `f64`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let berat_kantong = 0.25;
            let jumlah_kantong = 3.0;
            println!("Berat total: {} kg", berat_kantong * jumlah_kantong);
            println!("7.0 / 2.0 = {}", 7.0 / 2.0);
            println!("10.0 / 3.0 = {}", 10.0 / 3.0);
            let sepertiga: f32 = 10.0 / 3.0;
            println!("Sebagai f32: {sepertiga}");
            println!("0.1 + 0.2 = {}", 0.1 + 0.2);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`
        Berat total: 0.75 kg
        7.0 / 2.0 = 3.5
        10.0 / 3.0 = 3.3333333333333335
        Sebagai f32: 3.3333333
        0.1 + 0.2 = 0.30000000000000004
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pembagian float tidak membuang pecahan, jadi 7 dibagi 2 menghasilkan 3,5. Perhatikan `jumlah_kantong` yang ditulis `3.0`, bukan `3`. Titik dan nol di belakangnya membuat angka itu float. Baris `f32` mencetak lebih sedikit angka di belakang koma karena tipenya hanya 32 bit, dan itulah alasan Rust Book menjadikan `f64` pilihan bawaan.',
      ),
      p(
        'Baris terakhir sering mengejutkan. Float disimpan dalam bentuk biner menurut standar IEEE 754, dan sebagian angka desimal seperti 0,1 tidak bisa disimpan persis, sama seperti sepertiga tidak bisa ditulis persis dalam desimal. Selisihnya sangat kecil tetapi nyata, dan bisa menumpuk bila dijumlahkan berkali-kali. Karena itu, simpan uang sebagai integer rupiah, bukan float. Float cocok untuk berat, rata-rata, dan ukuran, tempat selisih sekecil itu tidak berarti apa-apa.',
      ),
      p(
        'Rust juga tidak mau mencampur integer dan float dalam satu hitungan. Dimas mencoba menghitung diskon dengan cara yang lazim di spreadsheet.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let diskon = total * 0.05;
            println!("{diskon}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
        error[E0277]: cannot multiply \`{integer}\` by \`{float}\`
         --> src/main.rs:3:24
          |
        3 |     let diskon = total * 0.05;
          |                        ^ no implementation for \`{integer} * {float}\`
          |
          = help: the trait \`Mul<{float}>\` is not implemented for \`{integer}\`
          = help: the following other types implement trait \`Mul<Rhs>\`:
                    \`&f128\` implements \`Mul<f128>\`
                    \`&f128\` implements \`Mul\`
                    \`&f16\` implements \`Mul<f16>\`
                    \`&f16\` implements \`Mul\`
                    \`&f32\` implements \`Mul<f32>\`
                    \`&f32\` implements \`Mul\`
                    \`&f64\` implements \`Mul<f64>\`
                    \`&f64\` implements \`Mul\`
                  and 57 others

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`angka\` (bin "angka") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan ini panjang, tetapi cukup baca judulnya. Compiler tidak bisa mengalikan integer dengan float. Tulisan `{integer}` dan `{float}` di dalam kurung kurawal berarti compiler sudah tahu jenisnya tetapi belum menetapkan tipe pastinya. Daftar panjang di bawahnya menyebut pasangan tipe yang bisa dikalikan, dan untuk pemula daftar itu boleh dilewati. Ada dua perbaikan. Untuk uang, tetap di integer dengan `total * 5 / 100`. Untuk hitungan yang memang perlu pecahan, ubah integer menjadi float lebih dulu, dan bagian berikutnya menunjukkan caranya.',
      ),

      h2('5. Mengubah tipe angka dengan as'),
      p(
        'Hari ini Kopi Pagi buka 6 jam dan menjual 47 gelas. Bu Rina ingin tahu rata-rata gelas per jam. Dengan integer, pecahannya hilang. Kata kunci `as` mengubah nilai ke tipe lain.',
      ),
      code(
        'rust',
        `
        fn main() {
            let gelas: u32 = 47;
            let jam_buka: u32 = 6;
            println!("Dibagi sebagai integer: {}", gelas / jam_buka);
            let rata_rata = gelas as f64 / jam_buka as f64;
            println!("Rata-rata per jam: {rata_rata}");
            println!("7.9 as u32 = {}", 7.9_f64 as u32);
            println!("-3.5 as u32 = {}", -3.5_f64 as u32);
            println!("300 as u8 = {}", 300_u32 as u8);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`
        Dibagi sebagai integer: 7
        Rata-rata per jam: 7.833333333333333
        7.9 as u32 = 7
        -3.5 as u32 = 0
        300 as u8 = 44
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `gelas as f64 / jam_buka as f64` mengubah kedua integer menjadi float, baru membaginya, sehingga hasilnya 7,83 dan bukan 7. Tulisan `7.9_f64` adalah literal dengan akhiran tipe, cara singkat menyatakan bahwa 7,9 ini bertipe `f64`.',
      ),
      p(
        'Tiga baris terakhir adalah alasan `as` harus dipakai hati-hati. Dari float ke integer, pecahannya dipotong begitu saja, bukan dibulatkan, sehingga 7,9 menjadi 7. Nilai negatif yang diubah ke tipe unsigned menjadi 0, karena 0 adalah batas bawahnya. Paling mengejutkan, 300 yang diubah ke `u8` menjadi 44. `u8` hanya muat sampai 255, jadi `as` membuang bagian yang tidak muat, dan 300 dikurangi 256 menyisakan 44. Rust Reference menjelaskan semua aturan ini di bagian type cast. Pakai `as` untuk mengubah integer menjadi float, yang aman untuk angka sehari-hari, dan berhati-hatilah ke arah sebaliknya.',
      ),

      h2('6. Overflow, saat angka melewati batas'),
      p(
        'Apa yang terjadi bila angka tidak muat di tipenya? Untuk angka yang ditulis langsung di kode, compiler menolaknya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok: u8 = 256;
            println!("{stok}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
        error: literal out of range for \`u8\`
         --> src/main.rs:2:20
          |
        2 |     let stok: u8 = 256;
          |                    ^^^
          |
          = note: the literal \`256\` does not fit into the type \`u8\` whose range is \`0..=255\`
          = note: \`#[deny(overflowing_literals)]\` on by default

        error: could not compile \`angka\` (bin "angka") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `note` pertama menyebut jangkauan `u8` sebagai `0..=255`, cara Rust menulis "dari 0 sampai 255, termasuk 255". Baris `note` kedua menyebut aturan pemeriksaannya, `overflowing_literals`, dengan kata deny. Di sub-bab 1.5 kamu melihat lint berlevel warn yang hanya memperingatkan. Lint berlevel deny diperlakukan sebagai error, sehingga program tidak di-compile.',
      ),
      p('Compiler juga memeriksa hitungan sederhana yang hasilnya bisa ia ketahui saat compile.'),
      code(
        'rust',
        `
        fn main() {
            let stok: u8 = 250;
            let tambah = stok + 10;
            println!("{tambah}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
        error: this arithmetic operation will overflow
         --> src/main.rs:3:18
          |
        3 |     let tambah = stok + 10;
          |                  ^^^^^^^^^ attempt to compute \`250_u8 + 10_u8\`, which would overflow
          |
          = note: \`#[deny(arithmetic_overflow)]\` on by default

        error: could not compile \`angka\` (bin "angka") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pemeriksaan ini menolong, tetapi jangan mengandalkannya. Compiler hanya menangkap sebagian hitungan yang hasilnya bisa ia pastikan, dan studi kasus di bawah memperlihatkan hitungan yang lolos. Untuk hitungan yang lolos, atau angka yang baru diketahui saat program berjalan, Rust Book menjelaskan dua perilaku. Program yang di-compile dalam mode debug, yaitu `cargo run` biasa, berhenti dengan panic saat overflow terjadi. Program yang di-compile dengan `--release` tidak memeriksa overflow demi kecepatan, dan angkanya berputar ke awal. Rust Book menegaskan bahwa mengandalkan perputaran ini dianggap kesalahan.',
      ),
      p(
        'Bila kamu tahu sebuah hitungan bisa melewati batas, nyatakan sendiri apa yang harus terjadi dengan method yang disediakan standard library.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok: u8 = 250;
            println!("wrapping_add: {}", stok.wrapping_add(10));
            println!("saturating_add: {}", stok.saturating_add(10));
            let sisa_cup: u32 = 3;
            println!("saturating_sub: {}", sisa_cup.saturating_sub(5));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`
        wrapping_add: 4
        saturating_add: 255
        saturating_sub: 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`wrapping_add` sengaja memutar, 250 ditambah 10 menjadi 4, sama seperti perilaku mode release tetapi tertulis jelas di kode. `saturating_add` berhenti di batas atas, 255. `saturating_sub` berhenti di batas bawah, sehingga 3 dikurangi 5 menjadi 0, bukan angka aneh. Untuk stok yang tidak boleh minus, `saturating_sub` sering kali adalah yang kamu maksud. Rust Book menyebut dua keluarga lagi, `checked_*` dan `overflowing_*`. `checked_add` mengembalikan nilai kosong bernama `None` saat overflow, dan cara memakainya dibahas di Bab 5.',
      ),

      h2('Coba sendiri'),
      p(
        'Dimas menimbang 2.900 gram biji kopi. Satu kantong berisi 250 gram. Tulis program yang mencetak jumlah kantong penuh, sisa gram yang belum cukup untuk satu kantong, dan berat seluruhnya dalam kilogram berkoma. Tebak ketiga angkanya sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let biji_gram: u32 = 2_900;
            let isi_kantong: u32 = 250;
            println!("Kantong penuh: {}", biji_gram / isi_kantong);
            println!("Sisa: {} gram", biji_gram % isi_kantong);
            println!("Berat: {} kg", biji_gram as f64 / 1000.0);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`
        Kantong penuh: 11
        Sisa: 150 gram
        Berat: 2.9 kg
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sebelas kantong memakai 2.750 gram, sehingga tersisa 150 gram. Bagi dan sisa bagi bekerja berpasangan di sini. Baris terakhir mengubah gram menjadi float lebih dulu dengan `as f64`, lalu membaginya dengan `1000.0`. Coba ganti `1000.0` menjadi `1000` dan baca pesan compiler-nya. Kamu akan menemui `E0277` yang sama dengan percobaan mencampur integer dan float di bagian 4, kali ini untuk pembagian. Bedanya, di bagian paling bawah pesan itu ada `help` yang langsung menyarankan menulis `1000.0`.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap nilai Rust punya tipe yang diketahui saat compile. Compiler biasanya menyimpulkannya sendiri, dan type annotation seperti `let harga: u32` dipakai saat perlu.',
        'Integer diawali `i` bila bisa negatif dan `u` bila tidak, diikuti jumlah bit. Batasnya bisa dibaca dari `MIN` dan `MAX`, misalnya `u8::MAX` bernilai 255.',
        'Pembagian integer membuang pecahan. Untuk persen, kalikan dulu dan bagi paling akhir, karena `5 / 100` bernilai 0.',
        'Float, terutama `f64`, dipakai untuk angka berkoma, tetapi tidak selalu tepat. Uang disimpan sebagai integer rupiah, dan integer tidak bisa dicampur langsung dengan float.',
        '`as` mengubah tipe angka. Integer ke float aman, sedangkan ke arah sebaliknya atau ke tipe yang lebih kecil bisa memotong dan memutar angka tanpa peringatan.',
        'Overflow ditolak compiler bila terlihat saat compile, membuat program panic dalam mode debug, dan berputar diam-diam dalam mode release. Method seperti `saturating_sub` menyatakan perilaku yang kamu inginkan dengan jelas.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina sedang menimbang untuk membuka dua cabang baru. Dimas diminta memperkirakan omzet setahun bila ketiga cabang sama ramainya. Omzet harian rata-rata 4.500.000, dan ia memilih `u32` karena angka harian itu jauh di bawah 4,29 miliar.',
      ),
      code(
        'rust',
        `
        fn main() {
            let omzet_harian: u32 = 4_500_000;
            let omzet_setahun = omzet_harian * 365;
            let omzet_tiga_cabang = omzet_setahun * 3;
            println!("Omzet setahun: {omzet_setahun}");
            println!("Tiga cabang: {omzet_tiga_cabang}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`

        thread 'main' (21) panicked at src/main.rs:4:29:
        attempt to multiply with overflow
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini compiler tidak menolak, karena hitungan bertingkat seperti ini lolos dari pemeriksaannya. Program ter-compile, mulai berjalan, lalu berhenti di tengah jalan dengan panic, sebelum satu baris pun dicetak. Baris pertama pesannya menyebut thread `main`, satu-satunya jalur kerja programmu, diikuti nomor di dalam kurung. Nomor itu adalah tanda pengenal yang diberikan sistem operasi dan berubah setiap kali program dijalankan, jadi abaikan saja. Sesudahnya ada lokasi, baris 4 kolom 29, yaitu perkalian dengan 3. Baris kedua menjelaskan sebabnya, perkalian yang overflow. Omzet setahun 1.642.500.000 masih muat di `u32`, tetapi tiga kalinya, 4.927.500.000, melewati batas 4.294.967.295.',
      ),
      p('Panic ini terasa menyebalkan, tetapi bandingkan dengan yang terjadi di mode release.'),
      code(
        'text',
        `
        $ cargo run --release
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`release\` profile [optimized] target(s) in 0.04s
             Running \`target/release/angka\`
        Omzet setahun: 1642500000
        Tiga cabang: 632532704
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada pesan apa pun. Program dengan tenang melaporkan omzet tiga cabang 632 juta, lebih kecil daripada omzet satu cabang. Angka itu adalah 4.927.500.000 dikurangi 4.294.967.296, yaitu jumlah nilai yang muat di `u32`, persis perputaran yang dijelaskan Rust Book. Bila Bu Rina membaca angka ini tanpa curiga, ia mungkin membatalkan rencana yang sebenarnya menguntungkan. Inilah alasan mode debug sengaja berhenti. Program yang berhenti jelas lebih aman daripada program yang terus berjalan dengan angka salah.',
      ),
      p(
        'Perbaikannya adalah memilih tipe yang cukup besar sejak awal. Cukup ganti annotation menjadi `u64`, dan inference akan membawa tipe itu ke variabel berikutnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let omzet_harian: u64 = 4_500_000;
            let omzet_setahun = omzet_harian * 365;
            let omzet_tiga_cabang = omzet_setahun * 3;
            println!("Omzet setahun: {omzet_setahun}");
            println!("Tiga cabang: {omzet_tiga_cabang}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/angka\`
        Omzet setahun: 1642500000
        Tiga cabang: 4927500000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kebiasaan yang bisa diambil dari kasus ini ada dua. Pilih tipe berdasarkan nilai terbesar yang mungkin terjadi, bukan nilai yang sedang kamu lihat. Dan selalu uji program dengan `cargo run` biasa sebelum membangun versi release, karena hanya mode debug yang berteriak saat overflow.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kebiasaan menulis angka gaya Indonesia, dengan titik sebagai pemisah ribuan, menghasilkan error yang membingungkan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: u32 = 22.000;
            println!("{harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
        error[E0308]: mismatched types
         --> src/main.rs:2:22
          |
        2 |     let harga: u32 = 22.000;
          |                ---   ^^^^^^ expected \`u32\`, found floating-point number
          |                |
          |                expected due to this

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`angka\` (bin "angka") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Bagi Rust, titik selalu pemisah desimal, jadi `22.000` dibaca dua puluh dua koma nol nol nol, sebuah float. Labelnya berkata compiler mengharapkan `u32` tetapi menemukan floating-point number. Bila annotation `u32` tidak ada, kode ini bahkan ter-compile, dan harga Latte diam-diam menjadi 22. Pemisah ribuan di Rust adalah garis bawah, `22_000`.',
      ),
      p('Koma sebagai pemisah ribuan, gaya Inggris, juga ditolak, dengan pesan yang lain lagi.'),
      code(
        'rust',
        `
        fn main() {
            let harga = 22,000;
            println!("{harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
        error: expected one of \`.\`, \`;\`, \`?\`, \`else\`, or an operator, found \`,\`
         --> src/main.rs:2:19
          |
        2 |     let harga = 22,000;
          |                   ^ expected one of \`.\`, \`;\`, \`?\`, \`else\`, or an operator

        error: could not compile \`angka\` (bin "angka") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler membaca `22` sebagai angka utuh, lalu bingung menemukan koma di tempat yang seharusnya berisi titik koma atau operator. Daftar tanda yang ia harapkan memang panjang, tetapi tanda topi menunjuk tepat ke koma yang perlu dibuang.',
      ),
      p(
        'Error ketiga datang dari pilihan tipe. Dimas mencocokkan uang di laci dengan catatan kasir, dan uang di laci ternyata kurang.',
      ),
      code(
        'rust',
        `
        fn main() {
            let uang_di_laci: u32 = 1_250_000;
            let catatan_kasir: u32 = 1_265_000;
            let selisih = uang_di_laci - catatan_kasir;
            println!("Selisih: {selisih}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling angka v0.1.0 (/home/dimas/belajar-rust/angka)
        error: this arithmetic operation will overflow
         --> src/main.rs:4:19
          |
        4 |     let selisih = uang_di_laci - catatan_kasir;
          |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ attempt to compute \`1250000_u32 - 1265000_u32\`, which would overflow
          |
          = note: \`#[deny(arithmetic_overflow)]\` on by default

        error: could not compile \`angka\` (bin "angka") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasil sebenarnya minus 15.000, dan `u32` tidak bisa negatif. Mengurangkan sampai di bawah nol juga disebut overflow, walaupun arahnya ke bawah. Selisih kas memang bisa kurang atau lebih, jadi tipe yang tepat adalah signed. Ganti kedua annotation menjadi `i32`, dan program mencetak `Selisih: -15000`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `u32`, `found floating-point number`',
            'Titik dipakai sebagai pemisah ribuan, `22.000`',
            'Tulis `22_000` atau `22000`',
          ],
          [
            '`cannot multiply` `{integer}` `by` `{float}`',
            'Integer dan float dicampur dalam satu hitungan',
            'Tetap di integer untuk uang, atau ubah dulu dengan `as f64`',
          ],
          [
            '`literal out of range for` `u8`',
            'Angka yang ditulis tidak muat di tipenya',
            'Pilih tipe yang lebih besar, misalnya `u32`',
          ],
          [
            '`this arithmetic operation will overflow`',
            'Hasil hitungan yang terlihat saat compile melewati batas tipe, termasuk hasil negatif untuk tipe unsigned',
            'Pakai tipe yang lebih besar, tipe signed seperti `i32`, atau method seperti `saturating_sub`',
          ],
          [
            '`attempt to multiply with overflow` saat program berjalan',
            'Overflow yang lolos pemeriksaan compile',
            'Pilih tipe berdasarkan nilai terbesar yang mungkin, misalnya `u64` untuk omzet',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `5 / 100 * total` untuk diskon 5 persen',
            'Begitulah cara menghitung persen di sekolah',
            '`5 / 100` adalah pembagian integer yang bernilai 0, sehingga diskon selalu 0',
          ],
          [
            'Menyimpan harga sebagai float, misalnya `22000.0`',
            'Uang terasa seperti angka yang bisa berkoma',
            'Float tidak selalu tepat, dan selisih kecilnya menumpuk. Simpan rupiah sebagai integer',
          ],
          [
            'Memilih `u32` untuk semua angka uang',
            'Batasnya 4,29 miliar, terasa sangat besar',
            'Omzet setahun beberapa cabang bisa melewatinya. Pakai `u64` untuk total yang terus bertambah',
          ],
          [
            'Mengubah float ke integer dengan `as` untuk membulatkan',
            '`as` terdengar seperti "jadikan"',
            '`as` memotong pecahan, sehingga 7,9 menjadi 7, bukan 8',
          ],
          [
            'Hanya menguji program dengan `--release`',
            'Versi release lebih cepat dan itulah yang akan dipakai',
            'Overflow tidak diperiksa di release. Hasil salah muncul tanpa peringatan',
          ],
        ],
      ),
      p(
        'Dua baris pertama adalah sumber kesalahan hitung uang yang paling sering. Keduanya ter-compile tanpa masalah dan menghasilkan angka yang terlihat masuk akal, jadi satu-satunya penangkalnya adalah mencocokkan hasil program dengan hitungan tangan untuk beberapa contoh, seperti yang dilakukan bagian 3.',
      ),
      callout(
        'warning',
        'Mode debug dan release menghitung berbeda saat overflow',
        'Program yang sama bisa panic di `cargo run` dan mencetak angka salah di `cargo run --release`. Jangan menganggap ini perbedaan kecepatan saja. Bila kamu tidak pernah menguji dengan mode debug, overflow tidak akan pernah terlihat.',
      ),

      references(
        {
          label: 'Data Types',
          href: 'https://doc.rust-lang.org/stable/book/ch03-02-data-types.html',
          source: 'The Rust Programming Language',
          note: 'Tipe integer dan float, pembagian bulat, dan bagian Integer Overflow',
        },
        {
          label: 'Primitive Type u32',
          href: 'https://doc.rust-lang.org/std/primitive.u32.html',
          source: 'The Rust Standard Library',
          note: 'Konstanta MIN dan MAX serta method wrapping, saturating, dan checked',
        },
        {
          label: 'Operator expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/operator-expr.html',
          source: 'The Rust Reference',
          note: 'Bagian Type cast expressions tentang aturan as',
        },
        {
          label: 'E0277',
          href: 'https://doc.rust-lang.org/error_codes/E0277.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'bool-dan-char',
    'Tipe bool dan char',
    18,
    'Nilai benar dan salah dengan bool, operator perbandingan dan operator logika beserta urutan kerjanya, satu karakter dengan char yang mendukung seluruh Unicode, serta beda char dengan teks dan kenapa panjang teks dihitung dalam byte.',
    [
      p(
        'Bu Rina menetapkan aturan diskon member yang baru. Potongan 5 persen hanya untuk member, dan hanya bila total belanjanya minimal 50.000. Untuk menulis aturan ini, program butuh nilai yang jawabannya hanya ya atau tidak. Apakah pelanggan ini member? Apakah totalnya cukup? Apakah keduanya terpenuhi sekaligus?',
      ),
      p(
        'Di hari yang sama, mesin stiker gelas yang baru dipasang meminta kode ukuran berupa satu huruf, S, M, atau L. Satu huruf bukan teks biasa di Rust, melainkan tipe tersendiri. Sub-bab ini membahas dua tipe dasar yang tersisa, `bool` untuk ya atau tidak dan `char` untuk satu karakter, beserta jebakan masing-masing.',
      ),

      terms(
        {
          term: '`bool` (boolean)',
          meaning:
            'Tipe yang hanya punya dua nilai, `true` untuk benar dan `false` untuk salah. Namanya diambil dari George Boole, matematikawan yang merumuskan logika benar dan salah. Rust Book menyebut sebuah `bool` memakai satu byte memori.',
        },
        {
          term: 'operator perbandingan',
          meaning:
            'Tanda yang membandingkan dua nilai dan menghasilkan `bool`. Ada enam, yaitu `==` sama dengan, `!=` tidak sama dengan, `<` kurang dari, `>` lebih dari, `<=` kurang dari atau sama dengan, dan `>=` lebih dari atau sama dengan. Perbandingan sama dengan memakai dua tanda sama dengan, karena satu tanda sama dengan sudah dipakai untuk memberi nilai.',
        },
        {
          term: 'operator logika',
          meaning:
            'Tanda untuk menggabungkan atau membalik nilai `bool`. `&&` dibaca "dan", benar hanya bila kedua sisinya benar. `||` dibaca "atau", benar bila salah satu sisinya benar. `!` dibaca "bukan", membalik benar menjadi salah dan sebaliknya.',
        },
        {
          term: 'precedence',
          meaning:
            'Urutan kekuatan operator, yang menentukan bagian mana dihitung lebih dulu bila beberapa operator ditulis tanpa kurung. Sama seperti kali dikerjakan sebelum tambah, `&&` dikerjakan sebelum `||`. Kurung biasa selalu menang atas precedence.',
        },
        {
          term: '`char`',
          meaning:
            "Tipe untuk tepat satu karakter, ditulis di antara kutip tunggal, misalnya `'L'`. Rust Book menyebut `char` berukuran empat byte dan bisa berisi karakter apa pun dari Unicode, termasuk huruf beraksen, aksara Jepang, dan emoji.",
        },
        {
          term: 'Unicode',
          meaning:
            'Standar internasional yang memberi nomor unik untuk setiap karakter di hampir semua sistem tulisan di dunia. Huruf A bernomor 65, dan simbol cangkir kopi bernomor 9749, biasa ditulis `U+2615` dalam bentuk heksadesimal. `char` di Rust menyimpan satu nomor seperti ini.',
        },
        {
          term: 'string literal (`&str`)',
          meaning:
            'Teks yang ditulis langsung di kode di antara kutip ganda, misalnya `"Latte"`. Tipenya ditulis `&str`. Berbeda dengan `char`, teks bisa berisi nol, satu, atau banyak karakter. Arti tanda dan di depan `str` dibahas di Bab 4.',
        },
        {
          term: 'UTF-8',
          meaning:
            'Cara menyimpan teks Unicode di memori, dipakai Rust untuk semua teks. Setiap karakter disimpan dengan satu sampai empat byte. Huruf Latin biasa cukup satu byte, huruf beraksen seperti é dua byte, dan simbol seperti cangkir kopi tiga byte.',
        },
        {
          term: 'method',
          meaning:
            'Fungsi milik sebuah nilai, dipanggil dengan titik sesudah nilainya, seperti `.len()` di sub-bab 2.1. `char` punya banyak method, misalnya `to_ascii_uppercase` untuk mengubah huruf kecil menjadi huruf besar dan `is_ascii_digit` untuk memeriksa apakah karakternya angka.',
        },
      ),

      h2('1. bool dari hasil perbandingan'),
      p(
        'Buat project baru bernama `member`, lalu tulis aturan diskon Bu Rina langkah demi langkah.',
      ),
      code(
        'text',
        `
        $ cargo new member
            Creating binary (application) \`member\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd member
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let member = true;
            let total = 64000;
            let total_cukup = total >= 50000;
            let dapat_diskon = member && total_cukup;
            println!("Member: {member}");
            println!("Total minimal 50 ribu: {total_cukup}");
            println!("Dapat diskon: {dapat_diskon}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/member\`
        Member: true
        Total minimal 50 ribu: true
        Dapat diskon: true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Variabel `member` diisi langsung dengan `true`. Variabel `total_cukup` diisi dengan hasil perbandingan `total >= 50000`, dan hasil perbandingan selalu `bool`. Karena 64.000 memang lebih dari atau sama dengan 50.000, isinya `true`. Variabel `dapat_diskon` menggabungkan keduanya dengan `&&`, sehingga bernilai `true` hanya bila pelanggan member dan totalnya cukup. Saat dicetak, `bool` tampil sebagai kata `true` atau `false`.',
      ),
      table(
        ['Operator', 'Artinya', 'Contoh', 'Hasil bila total 64000'],
        [
          ['`==`', 'Sama dengan', '`total == 64000`', '`true`'],
          ['`!=`', 'Tidak sama dengan', '`total != 64000`', '`false`'],
          ['`<`', 'Kurang dari', '`total < 50000`', '`false`'],
          ['`>`', 'Lebih dari', '`total > 50000`', '`true`'],
          ['`<=`', 'Kurang dari atau sama dengan', '`total <= 64000`', '`true`'],
          ['`>=`', 'Lebih dari atau sama dengan', '`total >= 100000`', '`false`'],
        ],
      ),
      p(
        'Perhatikan bahwa `==` memakai dua tanda sama dengan. Satu tanda sama dengan sudah dipakai untuk memberi nilai, seperti di `let total = 64000;`, sehingga perbandingan butuh tanda lain. Rust Book menyebut cara utama memakai `bool` adalah lewat percabangan `if`, yang dibahas di Bab 3. Untuk sekarang, cukup biasakan membaca setiap perbandingan sebagai pertanyaan ya atau tidak.',
      ),

      h2('2. Menggabungkan syarat dengan dan, atau, bukan'),
      p(
        'Promo pagi Kopi Pagi berlaku sebelum jam 10 atau pada hari Minggu, tetapi hanya untuk member. Ada tiga syarat dan dua operator, dan cara menulisnya menentukan hasil. Program di bawah menulis aturan yang sama dua kali, sekali tanpa kurung dan sekali dengan kurung, untuk pelanggan bukan member yang datang jam 9 hari Senin.',
      ),
      code(
        'rust',
        `
        fn main() {
            let jam = 9;
            let hari_minggu = false;
            let member = false;
            let tanpa_kurung = jam < 10 || hari_minggu && member;
            let dengan_kurung = (jam < 10 || hari_minggu) && member;
            println!("Tanpa kurung: {tanpa_kurung}");
            println!("Dengan kurung: {dengan_kurung}");
            println!("Bukan member: {}", !member);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/member\`
        Tanpa kurung: true
        Dengan kurung: false
        Bukan member: true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasilnya berbeda, padahal kata-katanya sama. Seperti kali yang dikerjakan sebelum tambah, `&&` dikerjakan sebelum `||`. Versi tanpa kurung sebenarnya dibaca "sebelum jam 10, atau hari Minggu dan member". Karena jam 9 memang sebelum jam 10, bagian pertama sudah benar dan hasilnya `true`, sehingga pelanggan bukan member ikut mendapat promo. Versi dengan kurung memaksa `||` dikerjakan lebih dulu, lalu hasilnya digabung dengan `member` lewat `&&`, dan hasilnya `false`, sesuai aturan Bu Rina.',
      ),
      p(
        'Compiler tidak memberi warning untuk versi tanpa kurung, karena keduanya sah menurut aturan bahasa. Kebiasaan yang aman adalah selalu memberi kurung setiap kali `&&` dan `||` muncul di satu baris, walaupun precedence-nya kebetulan sudah benar. Kurung membuat maksudmu terbaca tanpa pembaca perlu mengingat urutan operator.',
      ),
      p(
        'Baris terakhir memakai `!`, operator bukan. `!member` membalik `false` menjadi `true`, jadi baris ini dibaca "apakah pelanggan ini bukan member". Tanda seru di sini menempel di depan nilai, berbeda dengan tanda seru di `println!` yang menempel di belakang nama macro.',
      ),

      h2('3. char untuk satu karakter'),
      p(
        'Kode ukuran gelas adalah satu huruf, jadi cocok disimpan sebagai `char`. Literal `char` ditulis di antara kutip tunggal, bukan kutip ganda.',
      ),
      code(
        'rust',
        `
        fn main() {
            let ukuran = 'L';
            let simbol = '☕';
            let huruf = 'é';
            println!("Ukuran {ukuran}, simbol {simbol}, huruf {huruf}");
            println!("Ukuran besar? {}", ukuran == 'L');
            println!("Byte untuk bool: {}", size_of::<bool>());
            println!("Byte untuk char: {}", size_of::<char>());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/member\`
        Ukuran L, simbol ☕, huruf é
        Ukuran besar? true
        Byte untuk bool: 1
        Byte untuk char: 4
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`char` di Rust tidak terbatas pada huruf Latin. Simbol cangkir kopi dan huruf é sama-sama satu `char`, karena Rust Book menjelaskan bahwa `char` menyimpan satu nilai Unicode, bukan sekadar huruf A sampai Z. Dua baris terakhir memakai `size_of`, fungsi bawaan yang melaporkan ukuran sebuah tipe dalam byte. Tulisan `::<bool>` sesudahnya adalah cara memberi tahu fungsi itu tipe mana yang diukur. Hasilnya cocok dengan Rust Book, `bool` satu byte dan `char` empat byte.',
      ),
      p(
        "Perbandingan `ukuran == 'L'` menghasilkan `bool` seperti perbandingan angka. Perbandingan `char` peka huruf besar dan kecil, jadi `'l'` tidak sama dengan `'L'`. Bagian berikutnya menunjukkan cara menyamakannya.",
      ),

      h2('4. Method milik char'),
      p(
        'Kasir kadang mengetik kode ukuran dengan huruf kecil. `char` punya method untuk mengubah dan memeriksa karakter.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kode = 'm';
            let kode_besar = kode.to_ascii_uppercase();
            println!("Kode ukuran: {kode_besar}");
            println!("'7' angka? {}", '7'.is_ascii_digit());
            println!("'é' huruf? {}", 'é'.is_alphabetic());
            println!("Nomor Unicode 'A': {}", 'A' as u32);
            println!("Nomor Unicode '☕': {}", '☕' as u32);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/member\`
        Kode ukuran: M
        '7' angka? true
        'é' huruf? true
        Nomor Unicode 'A': 65
        Nomor Unicode '☕': 9749
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "`to_ascii_uppercase` mengubah huruf kecil ASCII menjadi huruf besar, sehingga `'m'` menjadi `'M'`. ASCII adalah himpunan 128 karakter dasar, yaitu huruf Latin tanpa aksen, angka, dan tanda baca. Karakter di luar itu dibiarkan apa adanya. `is_ascii_digit` memeriksa apakah karakternya angka 0 sampai 9, dan `is_alphabetic` memeriksa apakah karakternya huruf menurut Unicode, sehingga é juga terhitung huruf.",
      ),
      p(
        "Dua baris terakhir memakai `as u32` dari sub-bab 2.2 untuk melihat nomor Unicode di balik sebuah `char`. Huruf A bernomor 65, dan cangkir kopi bernomor 9749, yang di tabel Unicode ditulis `U+2615`. Nomor-nomor ini menjelaskan kenapa perbandingan `char` bekerja. Membandingkan dua `char` sebenarnya membandingkan nomornya, sehingga `'Z' < 'a'` bernilai `true`, karena semua huruf besar bernomor lebih kecil daripada huruf kecil.",
      ),

      h2('5. char berbeda dengan teks'),
      p(
        '`\'L\'` dan `"L"` tampak sama di layar, tetapi tipenya berbeda. Yang pertama `char`, yang kedua teks bertipe `&str`. Perbedaannya paling terasa saat menghitung panjang teks.',
      ),
      code(
        'rust',
        `
        fn main() {
            let ukuran = 'L';
            let teks_ukuran = "L";
            println!("{ukuran} dan {teks_ukuran} tampak sama");
            println!("Byte 'L' di dalam teks: {}", ukuran.len_utf8());
            println!("Byte '☕' di dalam teks: {}", '☕'.len_utf8());
            println!("Panjang teks café: {}", "café".len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/member\`
        L dan L tampak sama
        Byte 'L' di dalam teks: 1
        Byte '☕' di dalam teks: 3
        Panjang teks café: 5
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sendirian, setiap `char` selalu empat byte. Di dalam teks, Rust menyimpan karakter dengan UTF-8, yang lebih hemat. `len_utf8` melaporkan berapa byte sebuah karakter di dalam teks. Huruf L cukup satu byte, cangkir kopi butuh tiga. Akibatnya terlihat di baris terakhir. Kata café terdiri dari empat huruf, tetapi `.len()` melaporkan 5, karena é memakai dua byte. Ingat baik-baik, `.len()` pada teks menghitung byte, bukan huruf. Studi kasus di bawah memperlihatkan akibatnya di program yang kamu tulis di sub-bab 2.1.',
      ),

      h2('Coba sendiri'),
      p(
        'Kopi Pagi mulai menerima pesan antar. Ongkos kirim gratis bila total belanja minimal 100.000, atau bila pelanggan member dan jaraknya paling jauh 3 km. Tulis aturan ini sebagai satu `bool`, untuk pelanggan member yang belanja 85.000 dari jarak 2 km. Pakai kurung supaya maksudnya jelas.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 85000;
            let member = true;
            let jarak_km = 2;
            let gratis_ongkir = total >= 100000 || (member && jarak_km <= 3);
            println!("Gratis ongkir: {gratis_ongkir}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/member\`
        Gratis ongkir: true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Totalnya belum 100.000, jadi sisi kiri `||` bernilai `false`. Sisi kanannya benar karena pelanggan member dan jaraknya 2 km, sehingga hasil akhirnya `true`. Kurung di sini sebenarnya tidak mengubah hasil, karena `&&` memang dikerjakan lebih dulu, tetapi pembaca langsung tahu dua syarat mana yang berpasangan. Ubah `member` menjadi `false` dan tebak hasilnya sebelum menjalankan ulang.',
      ),

      h2('Rangkuman'),
      ul(
        '`bool` hanya bernilai `true` atau `false`, dan setiap operator perbandingan seperti `>=` dan `==` menghasilkan `bool`.',
        '`&&` berarti dan, `||` berarti atau, `!` berarti bukan. `&&` dikerjakan sebelum `||`, jadi beri kurung setiap kali keduanya muncul bersama.',
        "`char` menyimpan tepat satu karakter Unicode, ditulis dengan kutip tunggal seperti `'L'`, dan berukuran empat byte.",
        'Method seperti `to_ascii_uppercase`, `is_ascii_digit`, dan `is_alphabetic` mengubah atau memeriksa sebuah `char`, dan `as u32` memperlihatkan nomor Unicode-nya.',
        'Teks seperti `"L"` bertipe `&str`, berbeda dengan `char`. Di dalam teks, karakter disimpan dengan UTF-8 sehingga `.len()` menghitung byte, bukan huruf.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi mulai menerima ulasan lewat formulir online. Pelanggan mengklik bintang, dan formulir menyimpannya sebagai simbol bintang padat, bukan tanda bintang dari keyboard. Dimas memakai ulang program rating dari sub-bab 2.1, hanya mengganti isi teksnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bintang = "★★★★";
            let bintang = bintang.len();
            println!("Rating dari pelanggan: {bintang} bintang");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/member\`
        Rating dari pelanggan: 12 bintang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Empat bintang dilaporkan sebagai 12. Rata-rata rating Kopi Pagi minggu itu melonjak tiga kali lipat, dan tidak ada error maupun warning yang memperingatkan. Penyebabnya sudah kamu lihat di bagian 5. Simbol bintang padat memakai tiga byte di dalam teks UTF-8, sedangkan tanda bintang dari keyboard hanya satu byte. Program di sub-bab 2.1 kebetulan benar karena memakai tanda bintang biasa, sehingga jumlah byte sama dengan jumlah karakter.',
      ),
      p(
        'Untuk menghitung karakter, bukan byte, teks punya method `chars` yang mengurai teks menjadi deretan `char`, lalu `count` menghitung jumlahnya. Cara kerja dua method yang disambung ini dibahas di Rust Menengah. Untuk sekarang cukup tahu bahwa inilah cara menghitung karakter.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bintang = "★★★★";
            let bintang = bintang.chars().count();
            println!("Rating dari pelanggan: {bintang} bintang");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/member\`
        Rating dari pelanggan: 4 bintang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pelajarannya, program yang benar untuk data uji belum tentu benar untuk data sungguhan. Data uji Dimas hanya berisi tanda bintang biasa, sehingga perbedaan byte dan karakter tidak pernah terlihat. Setiap kali programmu mengolah teks dari pengguna, uji juga dengan huruf beraksen dan simbol, karena di sanalah anggapan "satu huruf satu byte" runtuh. Rust Book membahas topik ini lebih jauh di bab tentang teks UTF-8.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Menulis teks di antara kutip tunggal adalah error yang hampir pasti dialami pemula yang datang dari Python atau JavaScript, karena di sana kutip tunggal dan ganda sama saja.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = 'Latte';
            println!("{menu}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
        error: character literal may only contain one codepoint
         --> src/main.rs:2:16
          |
        2 |     let menu = 'Latte';
          |                ^^^^^^^
          |
        help: if you meant to write a string literal, use double quotes
          |
        2 -     let menu = 'Latte';
        2 +     let menu = "Latte";
          |

        error: could not compile \`member\` (bin "member") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya berkata literal karakter hanya boleh berisi satu codepoint, istilah Unicode untuk satu nomor karakter. Bagian `help` langsung menebak maksudmu dan menunjukkan perbaikannya, mengganti kutip tunggal dengan kutip ganda.',
      ),
      p('Kebalikannya, membandingkan `char` dengan teks, juga ditolak.'),
      code(
        'rust',
        `
        fn main() {
            let ukuran = 'L';
            let besar = ukuran == "L";
            println!("{besar}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
        error[E0308]: mismatched types
         --> src/main.rs:3:27
          |
        3 |     let besar = ukuran == "L";
          |                 ------    ^^^ expected \`char\`, found \`&str\`
          |                 |
          |                 expected because this is \`char\`
          |
        help: if you meant to write a \`char\` literal, use single quotes
          |
        3 -     let besar = ukuran == "L";
        3 +     let besar = ukuran == 'L';
          |

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`member\` (bin "member") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini `E0308` lagi, tipe tidak cocok. Label tanda minus menjelaskan bahwa `ukuran` bertipe `char`, sehingga sisi kanan juga harus `char`. Rust tidak pernah diam-diam menyamakan `char` dengan teks satu huruf, karena keduanya disimpan dengan cara yang berbeda.',
      ),
      p(
        'Error ketiga datang dari kebiasaan matematika, menulis rentang dengan dua perbandingan berderet.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let cukup = 50000 <= total <= 100000;
            println!("{cukup}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling member v0.1.0 (/home/dimas/belajar-rust/member)
        error: comparison operators cannot be chained
         --> src/main.rs:3:23
          |
        3 |     let cukup = 50000 <= total <= 100000;
          |                       ^^       ^^
          |
        help: split the comparison into two
          |
        3 |     let cukup = 50000 <= total && total <= 100000;
          |                                ++++++++

        error[E0308]: mismatched types
         --> src/main.rs:3:35
          |
        3 |     let cukup = 50000 <= total <= 100000;
          |                 --------------    ^^^^^^ expected \`bool\`, found integer
          |                 |
          |                 expected because this is \`bool\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`member\` (bin "member") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error pertama sudah cukup, operator perbandingan tidak bisa dirangkai. Bagian `help` memecahnya menjadi dua perbandingan yang digabung `&&`. Error kedua adalah akibat dari yang pertama. Compiler mencoba membaca `50000 <= total` sebagai `bool`, lalu bingung harus membandingkan `bool` itu dengan angka 100000. Seperti pesan sub-bab 1.5, perbaiki error teratas dulu, dan error kedua ikut hilang.',
      ),
      p(
        'Pemula dari Python sering menulis kata `and` dan `or`. Rust menolaknya dengan pesan yang sangat ramah, `and` `is not a logical operator`, ditambah catatan bahwa tidak seperti Python dan PHP, Rust memakai `&&` dan `||`, lengkap dengan saran perbaikannya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`character literal may only contain one codepoint`',
            'Teks ditulis di antara kutip tunggal',
            'Pakai kutip ganda, `"Latte"`',
          ],
          [
            '`expected` `char`, `found` `&str`',
            '`char` dibandingkan dengan teks',
            "Pakai kutip tunggal, `'L'`",
          ],
          [
            '`comparison operators cannot be chained`',
            'Rentang ditulis seperti di matematika, `a <= b <= c`',
            'Pecah menjadi dua perbandingan, `50000 <= total && total <= 100000`',
          ],
          [
            '`and` `is not a logical operator`',
            'Kebiasaan Python, menulis kata and atau or',
            'Pakai `&&` dan `||`',
          ],
          [
            '`expected` `bool`, `found` `&str`',
            'Nilai benar atau salah ditulis sebagai teks, `"true"`',
            'Tulis tanpa kutip, `true`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggabungkan `||` dan `&&` tanpa kurung',
            'Kalimat aturannya terdengar jelas saat diucapkan',
            '`&&` dikerjakan lebih dulu, sehingga syarat bisa berpasangan dengan yang salah tanpa warning apa pun',
          ],
          [
            'Menghitung huruf dengan `.len()`',
            'Untuk kata seperti Latte, hasilnya memang 5',
            '`.len()` menghitung byte. Huruf beraksen dan simbol memakai lebih dari satu byte',
          ],
          [
            'Menganggap `\'L\'` dan `"L"` sama',
            'Keduanya tampil sebagai L di layar',
            'Yang satu `char`, yang lain `&str`, dan Rust tidak pernah menyamakan keduanya',
          ],
          [
            'Membandingkan kode ukuran tanpa menyamakan huruf besar dan kecil',
            'Kasir selalu diminta mengetik huruf besar',
            "`'s' == 'S'` bernilai `false`. Ubah dulu dengan `to_ascii_uppercase`",
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sulit ditemukan karena programnya selalu berjalan dan hasilnya terlihat masuk akal di sebagian besar kasus. Bug promo pagi di bagian 2 hanya muncul untuk pelanggan bukan member yang datang sebelum jam 10. Di hari biasa, pola seperti itu bisa lolos berminggu-minggu sebelum ada yang sadar.',
      ),
      callout(
        'tip',
        'Uji setiap syarat dengan kedua jawabannya',
        'Untuk setiap `bool` yang menggabungkan beberapa syarat, coba nilai yang membuatnya `true` dan nilai yang membuatnya `false`, lalu cocokkan dengan aturan yang kamu maksud. Program di bagian 2 terlihat benar bila hanya diuji dengan member.',
      ),

      references(
        {
          label: 'Data Types',
          href: 'https://doc.rust-lang.org/stable/book/ch03-02-data-types.html',
          source: 'The Rust Programming Language',
          note: 'Bagian The Boolean Type dan The Character Type',
        },
        {
          label: 'Primitive Type char',
          href: 'https://doc.rust-lang.org/std/primitive.char.html',
          source: 'The Rust Standard Library',
          note: 'Ukuran empat byte, len_utf8, dan method pemeriksa karakter',
        },
        {
          label: 'Storing UTF-8 Encoded Text with Strings',
          href: 'https://doc.rust-lang.org/stable/book/ch08-02-strings.html',
          source: 'The Rust Programming Language',
          note: 'Kenapa panjang teks dihitung dalam byte',
        },
        {
          label: 'Appendix B: Operators and Symbols',
          href: 'https://doc.rust-lang.org/stable/book/appendix-02-operators.html',
          source: 'The Rust Programming Language',
          note: 'Daftar operator perbandingan dan logika',
        },
        {
          label: 'Expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions.html',
          source: 'The Rust Reference',
          note: 'Bagian Expression precedence, urutan kerja operator',
        },
      ),
    ],
  ),
  written(
    'tuple-dan-array',
    'Tuple dan Array',
    18,
    'Mengelompokkan beberapa nilai menjadi satu dengan tuple, membongkarnya dengan destructuring, mencetaknya dengan format debug, lalu menyimpan deretan nilai sejenis dengan array, mengubah isinya, dan apa yang terjadi saat index melewati batas.',
    [
      p(
        'Satu baris struk Kopi Pagi berisi tiga keterangan, yaitu nama menu, harga, dan jumlah gelas. Sejauh ini Dimas menyimpannya di tiga variabel terpisah, `menu`, `harga`, dan `jumlah`. Untuk satu pesanan masih rapi. Untuk lima pesanan, ia butuh lima belas variabel dengan nama seperti `harga_pesanan_ketiga`, dan mudah sekali tertukar.',
      ),
      p(
        'Masalah kedua datang dari laporan mingguan. Bu Rina ingin melihat jumlah gelas terjual setiap hari dari Senin sampai Minggu. Tujuh angka sejenis yang selalu berurutan. Rust Book menyebut dua tipe bawaan untuk mengelompokkan nilai, tuple untuk beberapa nilai yang tipenya boleh berbeda, dan array untuk deretan nilai yang tipenya sama. Sub-bab ini membahas keduanya.',
      ),

      terms(
        {
          term: 'compound type',
          meaning:
            'Tipe yang menggabungkan beberapa nilai menjadi satu. Rust Book menyebut dua compound type bawaan, yaitu tuple dan array. Kebalikannya adalah scalar type, tipe yang berisi satu nilai saja, seperti integer, float, `bool`, dan `char` dari sub-bab sebelumnya.',
        },
        {
          term: 'tuple',
          meaning:
            'Kumpulan beberapa nilai yang ditulis di antara kurung biasa dan dipisah koma, misalnya `("Latte", 22000, 2)`. Tipe nilai di dalamnya boleh berbeda-beda. Panjang tuple tetap, jadi sesudah dibuat ia tidak bisa ditambah atau dikurangi. Dibaca "tu-pel".',
        },
        {
          term: 'elemen dan index',
          meaning:
            'Elemen adalah satu nilai di dalam tuple atau array. Index adalah nomor urut elemen, dan di Rust nomor itu selalu dimulai dari 0. Elemen pertama ber-index 0, elemen kedua ber-index 1, dan seterusnya. Elemen terakhir array berisi tujuh nilai ber-index 6, bukan 7.',
        },
        {
          term: 'destructuring',
          meaning:
            'Membongkar tuple menjadi beberapa variabel sekaligus, misalnya `let (menu, harga, jumlah) = pesanan;`. Rust Book menyebutnya destructuring karena satu tuple dipecah menjadi beberapa bagian. Garis bawah dipakai untuk bagian yang tidak dibutuhkan.',
        },
        {
          term: 'unit `()`',
          meaning:
            'Tuple tanpa isi, ditulis sepasang kurung kosong. Rust Book menyebutnya nilai kosong atau tipe hasil yang kosong. Kamu akan sering melihatnya di pesan compiler, misalnya saat sebuah baris tidak menghasilkan nilai apa pun.',
        },
        {
          term: 'array',
          meaning:
            'Deretan nilai yang tipenya sama, ditulis di antara kurung siku dan dipisah koma, misalnya `[42, 38, 51]`. Panjangnya tetap dan menjadi bagian dari tipenya. Array berisi tujuh `u32` bertipe `[u32; 7]`, dan array berisi enam `u32` adalah tipe yang berbeda.',
        },
        {
          term: 'format debug `{:?}`',
          meaning:
            'Cara mencetak nilai untuk dibaca programmer, bukan untuk pelanggan. Tuple dan array tidak bisa dicetak dengan kurung kurawal biasa, tetapi bisa dengan `{:?}`, yang menampilkan isinya lengkap dengan kurung dan tanda kutip. Versi `{:#?}` mencetak setiap elemen di baris sendiri.',
        },
        {
          term: 'vector (`Vec`)',
          meaning:
            'Kumpulan nilai sejenis dari standard library yang, berbeda dengan array, boleh bertambah dan berkurang panjangnya. Rust Book menyarankan vector bila kamu ragu memilih, karena lebih luwes. Vector dibahas di Rust Menengah. Sub-bab ini memakai array karena jumlah elemennya memang tetap.',
        },
      ),

      h2('1. Tuple, beberapa nilai dalam satu bungkus'),
      p('Buat project baru bernama `struk`, lalu simpan satu baris pesanan sebagai tuple.'),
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
            let pesanan = ("Latte", 22000, 2);
            println!("Menu: {}", pesanan.0);
            println!("Harga: {}", pesanan.1);
            println!("Jumlah: {}", pesanan.2);
            println!("Subtotal: {}", pesanan.1 * pesanan.2);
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
        Menu: Latte
        Harga: 22000
        Jumlah: 2
        Subtotal: 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Variabel `pesanan` berisi satu tuple dengan tiga elemen. Rust Book menjelaskan bahwa tuple dianggap satu kesatuan, jadi `pesanan` menunjuk ke seluruh bungkusan, bukan ke salah satu isinya. Untuk mengambil satu elemen, tulis titik lalu index-nya. `pesanan.0` adalah elemen pertama, karena index dimulai dari 0, dan `pesanan.2` adalah elemen ketiga.',
      ),
      p(
        'Tipe tuple ini adalah `(&str, i32, i32)`. Elemen pertama teks, dua sisanya integer, dan karena tidak ada annotation, compiler memakai tipe integer bawaan, `i32`. Kamu bisa menuliskan tipenya sendiri, misalnya `let pesanan: (&str, u32, u32) = ("Latte", 22000, 2);`, dengan urutan tipe yang sama persis seperti urutan elemennya.',
      ),

      h2('2. Membongkar tuple dengan destructuring'),
      p(
        'Menulis `pesanan.1` dan `pesanan.2` berulang kali cepat membingungkan, karena angka index tidak menjelaskan isinya. Destructuring membongkar tuple menjadi variabel bernama dalam satu baris.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = ("Latte", 22000, 2);
            let (menu, harga, jumlah) = pesanan;
            println!("{jumlah} {menu}, subtotal {}", harga * jumlah);
            let (menu_kedua, _, jumlah_kedua) = ("Kopi susu", 18000, 1);
            println!("{jumlah_kedua} {menu_kedua}");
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
        2 Latte, subtotal 44000
        1 Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di sisi kiri `let` sekarang bukan satu nama, melainkan pola berbentuk tuple berisi tiga nama. Rust mencocokkan pola itu dengan isi `pesanan` posisi demi posisi. Elemen pertama masuk ke `menu`, kedua ke `harga`, ketiga ke `jumlah`. Baris kedua memakai garis bawah di posisi harga, artinya "abaikan elemen ini". Tanpa garis bawah itu, kamu harus memberi nama yang tidak pernah dipakai, dan compiler akan memberi warning unused variable.',
      ),
      p(
        'Jumlah nama di pola harus sama dengan jumlah elemen tuple. Pola berisi dua nama untuk tuple berisi tiga elemen ditolak dengan `E0308`, karena compiler mengharapkan tuple dengan tiga elemen. Perhatikan juga bahwa destructuring mencocokkan posisi, bukan nama. Bila urutannya kamu tukar, nilai masuk ke variabel yang salah tanpa protes, dan studi kasus di bawah memperlihatkan akibatnya.',
      ),

      h2('3. Mencetak tuple utuh'),
      p(
        'Wajar bila kamu mencoba mencetak seluruh tuple sekaligus dengan cara yang sama seperti mencetak angka.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = ("Latte", 22000, 2);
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
        error[E0277]: \`(&str, {integer}, {integer})\` doesn't implement \`std::fmt::Display\`
         --> src/main.rs:3:15
          |
        3 |     println!("{pesanan}");
          |               ^^^^^^^^^ \`(&str, {integer}, {integer})\` cannot be formatted with the default formatter
          |
          = help: the trait \`std::fmt::Display\` is not implemented for \`(&str, {integer}, {integer})\`
          = note: in format strings you may be able to use \`{:?}\` (or \`{:#?}\` for pretty-print) instead

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya menyebut tuple ini tidak mengimplementasikan `std::fmt::Display`. Display adalah cara mencetak yang dipakai kurung kurawal biasa, yaitu tampilan rapi untuk pengguna. Rust tidak tahu bagaimana tuple seharusnya tampil di depan pelanggan, apakah dipisah koma, spasi, atau garis, sehingga ia menolak menebak. Baris `note` di akhir memberi jalan keluarnya, yaitu `{:?}` atau `{:#?}`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = ("Latte", 22000, 2);
            println!("{pesanan:?}");
            println!("{pesanan:#?}");
            let kosong = ();
            println!("{kosong:?}");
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
        ("Latte", 22000, 2)
        (
            "Latte",
            22000,
            2,
        )
        ()
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanda tanya di dalam kurung kurawal meminta format debug, tampilan untuk programmer. Teks ditampilkan lengkap dengan tanda kutipnya, supaya kamu bisa membedakan teks "22000" dari angka 22000. Versi `{:#?}` dengan tanda pagar mencetak setiap elemen di barisnya sendiri, berguna untuk nilai yang panjang. Baris terakhir mencetak unit, tuple tanpa isi, yang tampil sebagai sepasang kurung kosong. Pakai format debug untuk memeriksa isi variabel saat menulis program, dan susun tampilan untuk pelanggan sendiri dengan kurung kurawal biasa.',
      ),

      h2('4. Array, deretan nilai sejenis'),
      p(
        'Penjualan seminggu adalah tujuh angka bertipe sama, dan jumlahnya tidak akan pernah berubah, karena seminggu selalu tujuh hari. Rust Book menyebut kebutuhan seperti ini, jumlah elemen yang pasti tetap, sebagai tempat array paling berguna.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan = [42, 38, 51, 47, 60, 85, 92];
            println!("Senin: {} gelas", penjualan[0]);
            println!("Minggu: {} gelas", penjualan[6]);
            println!("Jumlah hari: {}", penjualan.len());
            println!("Akhir pekan: {} gelas", penjualan[5] + penjualan[6]);
            println!("Semua: {penjualan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/struk\`
        Senin: 42 gelas
        Minggu: 92 gelas
        Jumlah hari: 7
        Akhir pekan: 177 gelas
        Semua: [42, 38, 51, 47, 60, 85, 92]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Elemen array diambil dengan index di dalam kurung siku, berbeda dengan tuple yang memakai titik. `penjualan[0]` adalah Senin, dan `penjualan[6]` adalah Minggu, elemen ketujuh. `.len()` melaporkan jumlah elemen, 7. Seperti tuple, array juga dicetak utuh dengan `{:?}`.',
      ),
      p(
        'Tipe array ini `[i32; 7]`, dibaca "array berisi tujuh `i32`". Rust Book menjelaskan bentuk penulisannya, yaitu tipe elemen, titik koma, lalu jumlah elemen. Karena jumlah gelas tidak pernah negatif, kamu bisa menuliskan tipenya sendiri sebagai `[u32; 7]`. Jumlah elemen menjadi bagian dari tipe, sehingga array tujuh elemen dan array enam elemen dianggap tipe yang berbeda, dan compiler menolak bila isinya tidak sesuai dengan jumlah yang ditulis.',
      ),
      p(
        'Array dan tuple bisa digabung. Daftar menu, misalnya, adalah array yang setiap elemennya tuple berisi nama dan harga, dan bentuknya ditulis `[("Latte", 22000), ("Kopi susu", 18000), ("Teh tarik", 15000)]`. `menu[2]` mengambil tuple ketiga, lalu `.0` sesudahnya mengambil nama di dalam tuple itu, sehingga `menu[2].0` bernilai `"Teh tarik"`.',
      ),

      h2('5. Mengubah isi array dan mengisi dengan nilai sama'),
      p(
        'Stok tiga menu utama disimpan dalam satu array. Seperti variabel biasa, isi array hanya bisa diubah bila array itu dibuat dengan `mut`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            println!("Stok awal: {stok:?}");
            stok[1] -= 2;
            println!("Sesudah 2 kopi susu: {stok:?}");
            let antrean = [0; 5];
            println!("Antrean kosong: {antrean:?}");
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
        Stok awal: [10, 8, 12]
        Sesudah 2 kopi susu: [10, 6, 12]
        Antrean kosong: [0, 0, 0, 0, 0]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`stok[1] -= 2;` mengurangi elemen kedua, stok kopi susu, dari 8 menjadi 6. Elemen lain tidak tersentuh. Panjang array tetap 3, karena yang boleh diubah dengan `mut` hanya isinya, bukan jumlah elemennya. Baris `[0; 5]` adalah cara singkat membuat array lima elemen yang semuanya bernilai 0, sama dengan menulis `[0, 0, 0, 0, 0]`. Bentuk ini mirip penulisan tipe array, nilai awal, titik koma, lalu jumlah elemen.',
      ),
      p(
        'Program ini menyimpan satu kesepakatan yang tidak tertulis di mana pun, bahwa index 0 adalah Latte, 1 kopi susu, dan 2 teh tarik. Bila suatu hari urutannya diubah, setiap `stok[1]` di program menunjuk menu yang salah. Bab 5 memperkenalkan struct, yang memberi nama pada setiap bagian data sehingga kesepakatan seperti ini tidak perlu diingat.',
      ),

      h2('6. Index di luar batas'),
      p(
        'Array berisi tiga elemen punya index 0, 1, dan 2. Index 3 tidak ada. Bila index yang salah ditulis langsung di kode, compiler menangkapnya, dan pesannya kamu lihat di bagian error di bawah. Bila index baru diketahui saat program berjalan, misalnya dari ketikan kasir, compiler tidak bisa memeriksanya lebih dulu.',
      ),
      p(
        'Rust Book menjelaskan apa yang terjadi dalam kasus itu. Setiap kali elemen diambil dengan index, Rust memeriksa bahwa index lebih kecil daripada panjang array. Bila tidak, program berhenti dengan panic, dan baris-baris sesudahnya tidak dijalankan. Rust Book menyebut ini contoh prinsip keamanan memori Rust. Di banyak bahasa tingkat rendah pemeriksaan ini tidak ada, sehingga index yang salah bisa membaca memori milik data lain dan program terus berjalan dengan nilai acak. Kamu akan melihat panic ini sendiri di sub-bab 2.6, saat index diketik dari keyboard.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung total gelas terjual seminggu dari array penjualan, lalu rata-ratanya per hari, dalam integer dan dalam float. Tulis tipe array-nya sendiri sebagai `[u32; 7]`. Tebak dulu apakah rata-rata integer dibulatkan ke atas atau dipotong.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            let total = penjualan[0]
                + penjualan[1]
                + penjualan[2]
                + penjualan[3]
                + penjualan[4]
                + penjualan[5]
                + penjualan[6];
            println!("Total seminggu: {total} gelas");
            println!("Rata-rata: {} gelas per hari", total / 7);
            println!("Rata-rata tepat: {}", total as f64 / penjualan.len() as f64);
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
        Total seminggu: 415 gelas
        Rata-rata: 59 gelas per hari
        Rata-rata tepat: 59.285714285714285
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rata-rata integer dipotong menjadi 59, sesuai aturan pembagian bulat di sub-bab 2.2. Hitungan total ditulis bersusun karena begitulah `rustfmt` merapikan baris yang terlalu panjang. Menulis tujuh penjumlahan satu per satu terasa melelahkan, dan memang seharusnya. Bab 3 memperkenalkan perulangan, yang menjumlahkan semua elemen array dengan beberapa baris saja, berapa pun panjangnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Tuple mengelompokkan beberapa nilai yang tipenya boleh berbeda, seperti `("Latte", 22000, 2)`, dan elemennya diambil dengan titik dan index, `pesanan.0`.',
        'Destructuring membongkar tuple menjadi variabel bernama, `let (menu, harga, jumlah) = pesanan;`, dengan garis bawah untuk bagian yang diabaikan. Pencocokannya menurut posisi.',
        'Tuple dan array tidak bisa dicetak dengan kurung kurawal biasa. Pakai format debug `{:?}` atau `{:#?}`.',
        'Array menyimpan deretan nilai bertipe sama dengan jumlah tetap, ditulis `[u32; 7]` sebagai tipe dan `[0; 5]` untuk mengisi semua elemen dengan nilai sama. Elemennya diambil dengan kurung siku, `penjualan[0]`.',
        'Index selalu dimulai dari 0. Index di luar batas ditolak compiler bila terlihat saat compile, dan menyebabkan panic bila baru diketahui saat program berjalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis bagian struk yang mencetak satu baris pesanan. Tuple pesanan dibuat di bagian lain program, dan ia mengingat urutannya sebagai menu, jumlah, lalu harga, karena begitulah urutan yang diucapkan pelanggan, "dua Latte".',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = ("Latte", 22000, 2);
            let (menu, jumlah, harga) = pesanan;
            println!("{jumlah} x {menu} @ {harga}");
            println!("Subtotal: {}", jumlah * harga);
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
        22000 x Latte @ 2
        Subtotal: 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk itu mengaku pelanggan memesan 22.000 gelas Latte seharga 2 rupiah. Yang membuat bug ini licin adalah baris kedua. Subtotal tetap 44.000, karena perkalian tidak peduli urutan, sehingga bila Dimas hanya memeriksa angka total, semuanya tampak benar. Compiler juga diam saja, karena harga dan jumlah sama-sama integer. Bagi Rust, menukar dua integer dalam pola sama sahnya dengan urutan yang benar.',
      ),
      p(
        'Perbaikan langsungnya adalah menyamakan pola dengan urutan pembuatan tuple, `let (menu, harga, jumlah) = pesanan;`. Pelajaran yang lebih besar, tuple cocok untuk dua atau tiga nilai yang hidup berdekatan, misalnya dibuat dan dibongkar di beberapa baris yang sama. Begitu tuple dikirim ke bagian program yang jauh, urutan posisinya menjadi kesepakatan yang mudah dilupakan. Untuk data seperti baris pesanan, struct di Bab 5 memberi setiap bagian nama, sehingga `pesanan.harga` tidak mungkin tertukar dengan `pesanan.jumlah`.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama paling sering dialami, yaitu menghitung index seperti manusia menghitung, mulai dari satu. Daftar menu berisi tiga tuple, dan Dimas ingin mencetak menu ketiga.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = [("Latte", 22000), ("Kopi susu", 18000), ("Teh tarik", 15000)];
            println!("Menu ketiga: {}", menu[3].0);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
        error: this operation will panic at runtime
         --> src/main.rs:3:33
          |
        3 |     println!("Menu ketiga: {}", menu[3].0);
          |                                 ^^^^^^^ index out of bounds: the length is 3 but the index is 3
          |
          = note: \`#[deny(unconditional_panic)]\` on by default

        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya menarik, operasi ini akan panic saat program berjalan. Compiler melihat index 3 ditulis langsung dan tahu panjang array-nya 3, jadi ia yakin program pasti berhenti di sini. Daripada membiarkanmu menemukannya nanti, lint `unconditional_panic` yang berlevel deny menolaknya sekarang. Label tanda topi menyebut panjangnya 3 tetapi index-nya 3. Menu ketiga ber-index 2.',
      ),
      p(
        'Error kedua mengajarkan hal yang lebih penting dari sekadar array, yaitu bahwa saran `help` tidak selalu benar. Dimas mencoba menyimpan nama menu dan harganya di satu array.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = ["Latte", 22000];
            println!("{}", menu[0]);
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
         --> src/main.rs:2:26
          |
        2 |     let menu = ["Latte", 22000];
          |                          ^^^^^ expected \`&str\`, found integer
          |
        help: replace the comma with a semicolon to create an array
          |
        2 -     let menu = ["Latte", 22000];
        2 +     let menu = ["Latte"; 22000];
          |

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judul dan labelnya tepat. Elemen pertama teks, jadi compiler mengharapkan semua elemen teks, lalu menemukan integer. Tetapi lihat saran `help`. Mengganti koma dengan titik koma memang membuat kode ini ter-compile, karena hasilnya adalah array berisi 22.000 salinan teks "Latte", bentuk pengisian nilai sama dari bagian 5. Itu jelas bukan maksud Dimas. Compiler menebak dari bentuk kodenya, bukan dari maksudmu. Selalu baca saran `help` dan tanyakan apakah hasilnya sesuai tujuanmu sebelum menerapkannya. Perbaikan yang benar di sini adalah tuple, `("Latte", 22000)`, karena tipenya memang berbeda.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`index out of bounds: the length is 3 but the index is 3`',
            'Index dihitung mulai dari 1',
            'Index terakhir adalah panjang dikurangi satu, jadi menu ketiga ber-index 2',
          ],
          [
            '`expected` `&str`, `found integer` di dalam array',
            'Nilai berbeda tipe dimasukkan ke satu array',
            'Pakai tuple untuk nilai berbeda tipe. Jangan terima saran titik koma begitu saja',
          ],
          [
            "`doesn't implement` `std::fmt::Display`",
            'Tuple atau array dicetak dengan kurung kurawal biasa',
            'Pakai `{:?}` atau `{:#?}`',
          ],
          [
            '`no field` `3` `on type`',
            'Index tuple melewati jumlah elemennya',
            'Lihat `note` yang menyebut field yang tersedia, misalnya `0`, `1`, `2`',
          ],
          [
            '`expected an array with a size of 3, found one with a size of 2`',
            'Jumlah elemen tidak sama dengan yang ditulis di tipe',
            'Samakan jumlah di tipe, misalnya `[u32; 2]`, atau lengkapi elemennya',
          ],
          [
            '`cannot assign to` `stok[_]`',
            'Isi array diubah padahal array dibuat tanpa `mut`',
            'Buat dengan `let mut stok`',
          ],
          [
            '`cannot index into a value of type` tuple',
            'Tuple diambil dengan kurung siku, misalnya `pesanan[1]`',
            'Tuple memakai titik dan angka tetap, `pesanan.1`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengambil elemen terakhir array tujuh elemen dengan `[7]`',
            'Ada tujuh hari, jadi hari terakhir hari ketujuh',
            'Index dimulai dari 0, sehingga elemen terakhir ber-index 6',
          ],
          [
            'Menukar urutan nama saat destructuring',
            'Nama variabelnya sudah jelas, jadi urutannya terasa tidak penting',
            'Pencocokan menurut posisi. Nilai masuk ke variabel yang salah tanpa warning bila tipenya sama',
          ],
          [
            'Menerapkan saran `help` tanpa membacanya',
            'Saran compiler biasanya tepat',
            'Compiler menebak dari bentuk kode. Untuk array campuran, sarannya membuat 22.000 salinan teks',
          ],
          [
            'Memakai array untuk data yang jumlahnya berubah, seperti pesanan hari ini',
            'Array terasa seperti daftar biasa',
            'Panjang array tetap. Untuk daftar yang bertambah, pakai vector di Rust Menengah',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling mahal, karena programnya berjalan, total uangnya benar, dan hanya struk tercetak yang salah. Bug seperti ini biasanya ditemukan pelanggan, bukan developer. Bila sebuah tuple berisi dua nilai bertipe sama, berhati-hatilah ekstra saat membongkarnya.',
      ),
      callout(
        'tip',
        'Periksa isi variabel dengan format debug',
        'Saat ragu apa isi sebuah tuple atau array di tengah program, tambahkan sementara baris `println!("{pesanan:?}");`. Tanda kutip yang ikut tercetak juga membantu membedakan teks dari angka. Hapus baris itu lagi setelah selesai memeriksa.',
      ),

      references(
        {
          label: 'Data Types',
          href: 'https://doc.rust-lang.org/stable/book/ch03-02-data-types.html',
          source: 'The Rust Programming Language',
          note: 'Bagian The Tuple Type, The Array Type, dan Invalid Array Element Access',
        },
        {
          label: 'Primitive Type tuple',
          href: 'https://doc.rust-lang.org/std/primitive.tuple.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Primitive Type array',
          href: 'https://doc.rust-lang.org/std/primitive.array.html',
          source: 'The Rust Standard Library',
          note: 'Bentuk `[x; N]` dan pemeriksaan index',
        },
        {
          label: 'std::fmt',
          href: 'https://doc.rust-lang.org/std/fmt/index.html',
          source: 'The Rust Standard Library',
          note: 'Bagian `fmt::Display` vs `fmt::Debug`',
        },
      ),
    ],
  ),
  written(
    'konstanta-dan-format',
    'Konstanta dan Format println!',
    19,
    'Menyimpan nilai tetap seperti harga menu sebagai konstanta dengan const, lalu mengatur tampilan println! dengan placeholder bernama dan berurutan, lebar kolom, perataan, isian, angka nol di depan, dan jumlah angka di belakang koma, sampai mencetak struk yang rata.',
    [
      p(
        'Senin depan harga Latte naik dari 22.000 menjadi 23.000. Dimas membuka program kasirnya dan mencari angka 22000. Ada di tujuh tempat, di hitungan pesanan, di papan menu, di hitungan diskon, dan di beberapa contoh lain. Ia mengganti enam, terlewat satu, dan selama dua hari struk dan papan menu menampilkan harga yang berbeda.',
      ),
      p(
        'Di saat yang sama, Bu Rina mengeluh soal tampilan struk. Nama menu dan harga berjejer tanpa aturan, sehingga angka-angkanya tidak segaris dan sulit dijumlahkan dengan mata. Sub-bab ini menjawab kedua masalah itu. Konstanta menyimpan nilai tetap di satu tempat dengan nama yang jelas, dan aturan format `println!` menyusun keluaran menjadi kolom yang rata.',
      ),

      terms(
        {
          term: 'konstanta (`const`)',
          meaning:
            'Nilai bernama yang tidak pernah berubah selama program berjalan, dibuat dengan kata kunci `const`, misalnya `const HARGA_LATTE: u32 = 22_000;`. Rust Book menyebut tiga beda konstanta dengan variabel. Konstanta tidak bisa diberi `mut`, tipenya wajib ditulis, dan nilainya harus bisa dihitung saat compile.',
        },
        {
          term: 'SCREAMING_SNAKE_CASE',
          meaning:
            'Gaya penamaan konstanta di Rust, yaitu huruf besar semua dengan garis bawah di antara kata, seperti `HARGA_LATTE`. Julukan screaming, berteriak, datang dari huruf besarnya. Konstanta bernama huruf kecil tetap diterima, tetapi compiler memberi warning.',
        },
        {
          term: 'constant expression',
          meaning:
            'Hitungan yang hasilnya bisa diketahui compiler sebelum program berjalan, misalnya `14 * 60`. Hanya hitungan seperti ini yang boleh mengisi konstanta. Nilai yang baru ada saat program berjalan, seperti isi variabel atau ketikan pengguna, tidak boleh.',
        },
        {
          term: 'global scope',
          meaning:
            'Wilayah di luar semua fungsi, biasanya di bagian atas file. Konstanta boleh ditulis di sana, sehingga bisa dipakai oleh semua fungsi di file itu. Variabel `let` tidak boleh ditulis di luar fungsi.',
        },
        {
          term: 'format string',
          meaning:
            'Teks pertama di dalam `println!`, yang berisi tulisan biasa dan placeholder. Dokumentasi `std::fmt` menjelaskan bahwa format string harus berupa literal teks yang ditulis langsung, supaya compiler bisa memeriksanya saat compile.',
        },
        {
          term: 'placeholder',
          meaning:
            'Sepasang kurung kurawal di dalam format string yang diganti dengan sebuah nilai saat dicetak. Rust Book mengibaratkannya dengan capit kepiting kecil yang menjepit nilai di tempatnya. Isinya bisa kosong, nama variabel, atau nomor urut argumen.',
        },
        {
          term: 'argumen',
          meaning:
            'Nilai yang ditulis sesudah format string, dipisah koma, misalnya `jumlah * 22000` di `println!("Subtotal: {}", jumlah * 22000);`. Argumen boleh berupa hitungan, sedangkan placeholder bernama hanya boleh berisi nama.',
        },
        {
          term: 'width, alignment, fill',
          meaning:
            'Pengaturan tampilan yang ditulis sesudah titik dua di dalam placeholder. Width adalah lebar minimal dalam jumlah karakter. Alignment adalah arah rata, `<` kiri, `>` kanan, dan `^` tengah. Fill adalah karakter pengisi ruang kosong, misalnya tanda minus di `{:-^26}`.',
        },
        {
          term: 'precision',
          meaning:
            'Jumlah angka di belakang koma untuk float, ditulis dengan titik dan angka sesudah titik dua, misalnya `{:.2}` untuk dua angka. Dokumentasi `std::fmt` menjelaskan bahwa pembulatannya memakai aturan ke genap terdekat, yang berbeda dari pembulatan yang diajarkan di sekolah.',
        },
        {
          term: '`format!` dan `String`',
          meaning:
            'Macro yang bekerja seperti `println!` tetapi tidak mencetak apa pun. Hasilnya disimpan sebagai teks bertipe `String`, yang bisa dipakai di bagian lain program. `String` adalah tipe teks milik standard library yang dibahas lebih dalam di Bab 4.',
        },
      ),

      h2('1. Konstanta untuk nilai yang tidak pernah berubah'),
      p('Buat project baru bernama `menu`, lalu simpan harga sebagai konstanta.'),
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
        const HARGA_LATTE: u32 = 22_000;
        const HARGA_KOPI_SUSU: u32 = 18_000;
        const MENIT_BUKA_PER_HARI: u32 = 14 * 60;

        fn main() {
            let total = 2 * HARGA_LATTE + HARGA_KOPI_SUSU;
            println!("Total: {total}");
            println!("Menit buka per hari: {MENIT_BUKA_PER_HARI}");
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
        Total: 62000
        Menit buka per hari: 840
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiga konstanta ditulis di atas `fn main()`, di luar fungsi mana pun. Rust Book menjelaskan bahwa konstanta boleh dibuat di scope mana saja, termasuk global scope ini, sehingga bisa dipakai di semua fungsi yang nanti kamu tulis. Bentuknya mirip `let`, dengan tiga perbedaan yang terlihat. Kata kuncinya `const`, namanya huruf besar semua, dan tipenya wajib ditulis. Compiler tidak menebak tipe konstanta, karena nilai yang dipakai di banyak tempat harus jelas sejak awal.',
      ),
      p(
        'Konstanta ketiga diisi dengan hitungan, `14 * 60`, yaitu 14 jam buka dikali 60 menit. Rust Book menganjurkan cara ini. Menulis `14 * 60` lebih mudah dipahami dan diperiksa daripada menulis 840 begitu saja, dan compiler menghitungnya saat compile, sehingga tidak ada biaya saat program berjalan. Syaratnya, hitungan itu harus constant expression, yaitu bisa dihitung tanpa menjalankan program.',
      ),
      table(
        ['Sifat', '`let`', '`let mut`', '`const`'],
        [
          ['Bisa diubah', 'Tidak', 'Ya', 'Tidak pernah, `mut` dilarang'],
          ['Tipe', 'Boleh ditebak compiler', 'Boleh ditebak compiler', 'Wajib ditulis'],
          [
            'Nilai awal',
            'Apa saja, termasuk ketikan pengguna',
            'Apa saja',
            'Hanya hitungan yang bisa dikerjakan saat compile',
          ],
          ['Boleh di luar fungsi', 'Tidak', 'Tidak', 'Ya'],
          ['Gaya nama', '`stok_cup`', '`stok_cup`', '`HARGA_LATTE`'],
        ],
      ),
      p(
        'Kapan memakai konstanta? Rust Book memberi patokannya. Nilai yang dibutuhkan banyak bagian program dan punya arti di dunia nyata, seperti harga menu, persen diskon member, atau jumlah maksimal gelas per pesanan. Memberinya nama menjelaskan arti angka itu kepada pembaca, dan menyediakan satu tempat saja yang perlu diubah bila nilainya berganti. Itulah obat untuk masalah harga Latte di awal sub-bab.',
      ),

      h2('2. Tiga cara mengisi placeholder'),
      p(
        'Sejak Bab 1 kamu sudah memakai dua bentuk placeholder. Dokumentasi `std::fmt` menyebut ada bentuk ketiga, nomor urut argumen.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = "Latte";
            let jumlah = 2;
            println!("{jumlah} {menu}");
            println!("{} {}", jumlah, menu);
            println!("{0} dan {1}, lalu {0} lagi", "Latte", "Teh tarik");
            println!("Subtotal: {}", jumlah * 22000);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/menu\`
        2 Latte
        2 Latte
        Latte dan Teh tarik, lalu Latte lagi
        Subtotal: 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris pertama memakai placeholder bernama. Nama di dalam kurung kurawal diambil dari variabel dengan nama itu. Baris kedua memakai placeholder kosong, yang diisi argumen sesudah format string sesuai urutannya, placeholder pertama dengan argumen pertama, dan seterusnya. Baris ketiga memakai nomor, `{0}` untuk argumen pertama dan `{1}` untuk argumen kedua, sehingga satu argumen bisa dipakai berulang tanpa ditulis dua kali.',
      ),
      p(
        'Baris terakhir memperlihatkan batas placeholder bernama. Hitungan seperti `jumlah * 22000` tidak boleh ditulis di dalam kurung kurawal. Rust Book menjelaskan aturannya. Nama variabel boleh di dalam kurung kurawal, sedangkan hasil hitungan ditaruh sebagai argumen sesudah format string. Compiler juga memeriksa bahwa jumlah placeholder sama dengan jumlah argumen. Kurang atau lebih satu saja ditolak saat compile, dan bagian error di bawah memperlihatkan kedua pesannya.',
      ),

      h2('3. Lebar dan perataan kolom'),
      p(
        'Untuk struk yang rata, setiap placeholder perlu lebar tetap. Pengaturan tampilan ditulis sesudah titik dua di dalam kurung kurawal.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("{:-^26}", " KOPI PAGI ");
            println!("{:<14}{:>3}{:>9}", "Latte", 2, 44000);
            println!("{:<14}{:>3}{:>9}", "Kopi susu", 1, 18000);
            println!("{:-<26}", "");
            println!("{:<17}{:>9}", "Total", 62000);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/menu\`
        ------- KOPI PAGI --------
        Latte           2    44000
        Kopi susu       1    18000
        --------------------------
        Total                62000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca `{:<14}` sebagai "rata kiri, lebar 14". Nama menu Latte hanya lima karakter, jadi sisanya diisi spasi sampai 14. `{:>3}` dan `{:>9}` rata kanan dengan lebar 3 dan 9, sehingga angka satuan selalu jatuh di kolom yang sama walaupun panjang angkanya berbeda. Lebar ini adalah lebar minimal. Teks yang lebih panjang dari lebarnya tidak dipotong, melainkan mendorong kolom berikutnya ke kanan, jadi pilih lebar yang cukup untuk nama menu terpanjang.',
      ),
      p(
        'Baris pertama memakai fill. `{:-^26}` berarti rata tengah dengan lebar 26 dan isi ruang kosong dengan tanda minus, sehingga tulisan KOPI PAGI berada di tengah garis. Baris garis pemisah memakai trik yang sama dengan teks kosong, `{:-<26}` diisi `""`, sehingga hasilnya 26 tanda minus. Dokumentasi `std::fmt` mencatat aturan bawaannya. Teks rata kiri dan angka rata kanan bila arah perataan tidak ditulis, dan karakter pengisi harus ditulis sebelum tanda arah.',
      ),

      h2('4. Angka nol di depan dan angka di belakang koma'),
      p(
        'Nomor antrean Kopi Pagi selalu tiga digit, dan berat biji kopi dicetak dengan dua angka di belakang koma.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("Antrean {:03}", 7);
            println!("Berat: {:.2} kg", 0.125);
            println!("Berat: {:.2} kg", 0.375);
            println!("{:.0} dan {:.0}", 2.5, 3.5);
            println!("[{:>8.2}]", 3.14159);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/menu\`
        Antrean 007
        Berat: 0.12 kg
        Berat: 0.38 kg
        2 dan 4
        [    3.14]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`{:03}` berarti lebar 3 dengan angka nol sebagai pengisi di depan, sehingga 7 menjadi 007. `{:.2}` berarti dua angka di belakang koma. Baris terakhir menggabungkan keduanya, rata kanan lebar 8 dengan dua angka di belakang koma. Kurung siku di sekelilingnya hanya supaya spasi di depan terlihat.',
      ),
      p(
        'Perhatikan baris kedua sampai keempat. Di sekolah, angka 5 di posisi terakhir selalu dibulatkan ke atas, sehingga 0,125 menjadi 0,13 dan 2,5 menjadi 3. Rust tidak begitu. Dokumentasi `std::fmt` menjelaskan bahwa Rust membulatkan angka yang tepat di tengah ke genap terdekat, aturan bawaan standar IEEE 754. Karena itu 0,125 menjadi 0,12, karena 2 genap, sedangkan 0,375 menjadi 0,38, karena 8 genap. Begitu juga 2,5 menjadi 2 dan 3,5 menjadi 4. Aturan ini mengurangi bias saat banyak angka dibulatkan, tetapi bisa mengejutkan bila kamu mencocokkan struk dengan kalkulator.',
      ),

      h2('5. Rupiah, kurung kurawal, dan teman-teman println!'),
      p(
        'Dokumentasi `std::fmt` menegaskan bahwa format Rust tidak mengenal pengaturan bahasa atau negara, sehingga hasilnya sama di semua komputer. Akibatnya tidak ada pengaturan bawaan untuk titik ribuan gaya Indonesia. Untuk angka di bawah sejuta, pasangan bagi dan sisa bagi dari sub-bab 2.2 bisa membantu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64_050;
            println!("Tanpa nol: Rp{}.{}", total / 1000, total % 1000);
            println!("Dengan nol: Rp{}.{:03}", total / 1000, total % 1000);
            let besar = 1_250_000;
            println!("Sejuta lebih: Rp{}.{:03}", besar / 1000, besar % 1000);
            print!("Terima kasih, ");
            print!("sampai jumpa");
            println!();
            println!("Tulis {{nama}} untuk placeholder");
            let baris = format!("Kasir: {}", "Dimas");
            println!("{baris}");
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
        Tanpa nol: Rp64.50
        Dengan nol: Rp64.050
        Sejuta lebih: Rp1250.000
        Terima kasih, sampai jumpa
        Tulis {nama} untuk placeholder
        Kasir: Dimas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '64.050 dibagi 1.000 menghasilkan 64, dan sisanya 50. Tanpa pengaturan, sisa itu tercetak `50`, sehingga hasilnya Rp64.50, yang dibaca orang sebagai enam puluh empat koma lima. `{:03}` memaksa tiga digit dengan nol di depan, sehingga hasilnya benar, Rp64.050. Baris ketiga memperlihatkan batas trik ini. Satu juta dua ratus lima puluh ribu tercetak Rp1250.000, karena hanya satu titik yang disisipkan. Bab 3 membangun fungsi rupiah yang benar untuk angka sebesar apa pun.',
      ),
      p(
        'Sisanya adalah teman-teman `println!`. `print!` mencetak tanpa pindah baris, sehingga dua `print!` berturut-turut menyambung di satu baris, dan `println!()` tanpa isi hanya memindah baris. Untuk mencetak kurung kurawal sungguhan, tulis dua kali, `{{` dan `}}`, karena satu kurung kurawal selalu dianggap awal placeholder. `format!` bekerja persis seperti `println!` tetapi tidak mencetak. Hasilnya disimpan sebagai `String` di variabel `baris`, lalu dicetak di baris berikutnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Cetak papan menu Kopi Pagi dengan tiga konstanta harga. Judul MENU berada di tengah garis tanda sama dengan selebar 24, nama menu rata kiri, harga rata kanan, dan ditutup garis tanda sama dengan. Tebak dulu berapa spasi di antara Latte dan harganya.',
      ),
      code(
        'rust',
        `
        const HARGA_LATTE: u32 = 22_000;
        const HARGA_KOPI_SUSU: u32 = 18_000;
        const HARGA_TEH_TARIK: u32 = 15_000;

        fn main() {
            println!("{:=^24}", " MENU ");
            println!("{:<16}{:>8}", "Latte", HARGA_LATTE);
            println!("{:<16}{:>8}", "Kopi susu", HARGA_KOPI_SUSU);
            println!("{:<16}{:>8}", "Teh tarik", HARGA_TEH_TARIK);
            println!("{:=<24}", "");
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
        ========= MENU =========
        Latte              22000
        Kopi susu          18000
        Teh tarik          15000
        ========================
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Latte mengisi 5 dari 16 karakter kolom kiri, jadi ada 11 spasi sesudahnya. Harga lima digit di kolom kanan selebar 8 mendapat 3 spasi di depan. Totalnya 14 spasi di antara Latte dan 22000. Karena semua harga punya digit yang sama, kolomnya rata. Coba ubah salah satu harga menjadi 9.000 dan perhatikan bahwa angkanya tetap rata kanan.',
      ),

      h2('Rangkuman'),
      ul(
        '`const` menyimpan nilai yang tidak pernah berubah, dengan tipe yang wajib ditulis dan nama huruf besar seperti `HARGA_LATTE`. Konstanta boleh ditulis di luar fungsi dan hanya boleh diisi hitungan yang bisa dikerjakan saat compile.',
        'Placeholder bisa kosong dan diisi argumen sesuai urutan, berisi nama variabel, atau berisi nomor argumen seperti `{0}`. Hitungan ditaruh sebagai argumen, tidak di dalam kurung kurawal.',
        'Sesudah titik dua di placeholder, atur lebar, arah rata `<`, `>`, atau `^`, dan karakter pengisi, misalnya `{:-^26}` atau `{:>9}`.',
        '`{:03}` mengisi nol di depan, dan `{:.2}` mengatur dua angka di belakang koma dengan pembulatan ke genap terdekat, bukan selalu ke atas.',
        'Format Rust tidak mengenal titik ribuan. `print!` mencetak tanpa pindah baris, `{{` mencetak kurung kurawal, dan `format!` menghasilkan `String` tanpa mencetak.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis ulang struk pesanan member dari sub-bab 1.1, kali ini dengan konstanta untuk harga dan persen diskon, dan dengan kolom yang rata.',
      ),
      code(
        'rust',
        `
        const HARGA_LATTE: u32 = 22_000;
        const HARGA_CROISSANT: u32 = 20_000;
        const DISKON_MEMBER_PERSEN: u32 = 5;

        fn main() {
            let latte = 2;
            let croissant = 1;
            let subtotal_latte = latte * HARGA_LATTE;
            let subtotal_croissant = croissant * HARGA_CROISSANT;
            let total = subtotal_latte + subtotal_croissant;
            let diskon = total * DISKON_MEMBER_PERSEN / 100;
            let bayar = total - diskon;
            println!("{:-^30}", " KOPI PAGI ");
            println!("{:<12}{:>4}{:>14}", "Latte", latte, subtotal_latte);
            println!(
                "{:<12}{:>4}{:>14}",
                "Croissant", croissant, subtotal_croissant
            );
            println!("{:-<30}", "");
            println!("{:<16}{:>14}", "Total", total);
            println!("{:<16}{:>14}", "Diskon member", diskon);
            println!("{:<16}{:>14}", "Bayar", bayar);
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
        --------- KOPI PAGI ----------
        Latte          2         44000
        Croissant      1         20000
        ------------------------------
        Total                    64000
        Diskon member             3200
        Bayar                    60800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Angkanya sama dengan sub-bab 1.1, 64.000 dikurangi diskon 3.200 menjadi 60.800, tetapi kini tersusun rapi. Satu `println!` ditulis bersusun karena begitulah `rustfmt` merapikan baris yang terlalu panjang, dan susunan itu tidak mengubah hasilnya. Perhatikan juga bahwa angka 5 untuk diskon tidak muncul lagi di tengah hitungan. Pembaca langsung tahu bahwa `DISKON_MEMBER_PERSEN` adalah persen diskon member, bukan jumlah gelas atau nomor meja.',
      ),
      p(
        'Senin tiba, dan harga Latte naik. Dimas cukup mengubah satu baris di bagian atas file, `const HARGA_LATTE: u32 = 23_000;`, lalu menjalankan ulang.',
      ),
      code(
        'rust',
        `
        const HARGA_LATTE: u32 = 23_000;
        const HARGA_CROISSANT: u32 = 20_000;
        const DISKON_MEMBER_PERSEN: u32 = 5;

        fn main() {
            let latte = 2;
            let croissant = 1;
            let subtotal_latte = latte * HARGA_LATTE;
            let subtotal_croissant = croissant * HARGA_CROISSANT;
            let total = subtotal_latte + subtotal_croissant;
            let diskon = total * DISKON_MEMBER_PERSEN / 100;
            let bayar = total - diskon;
            println!("{:-^30}", " KOPI PAGI ");
            println!("{:<12}{:>4}{:>14}", "Latte", latte, subtotal_latte);
            println!(
                "{:<12}{:>4}{:>14}",
                "Croissant", croissant, subtotal_croissant
            );
            println!("{:-<30}", "");
            println!("{:<16}{:>14}", "Total", total);
            println!("{:<16}{:>14}", "Diskon member", diskon);
            println!("{:<16}{:>14}", "Bayar", bayar);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/menu\`
        --------- KOPI PAGI ----------
        Latte          2         46000
        Croissant      1         20000
        ------------------------------
        Total                    66000
        Diskon member             3300
        Bayar                    62700
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Subtotal Latte, total, diskon, dan jumlah bayar ikut berubah dengan sendirinya, karena semuanya dihitung dari konstanta yang sama. Tidak ada tempat yang terlewat, karena memang hanya ada satu tempat. Ini persis manfaat yang dijanjikan Rust Book. Kalau nilai yang dipakai di banyak tempat perlu diubah, cukup ubah di satu tempat.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error yang paling sering adalah menaruh hitungan di dalam placeholder bernama, karena bentuk `{total}` terasa seperti bisa diisi apa saja.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let diskon = 3200;
            println!("Bayar: {total - diskon}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error: invalid format string: expected \`}\`, found \`-\`
         --> src/main.rs:4:29
          |
        4 |     println!("Bayar: {total - diskon}");
          |                      -      ^ expected \`}\` in format string
          |                      |
          |                      because of this opening brace
          |
          = note: if you intended to print \`{\`, you can escape it using \`{{\`

        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler membaca `{total` sebagai awal placeholder bernama, lalu menemukan tanda minus padahal ia menunggu kurung kurawal penutup. Label tanda minus menunjuk kurung kurawal pembuka, dan label tanda topi menunjuk tempat ia menyerah. Baris `note` menebak kemungkinan lain, yaitu bahwa kamu ingin mencetak kurung kurawal sungguhan, yang di sini bukan maksudmu. Perbaikannya, pindahkan hitungan ke argumen, `println!("Bayar: {}", total - diskon);`.',
      ),
      p('Error kedua terjadi saat jumlah placeholder dan argumen tidak sama.'),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            println!("Total: {} Diskon: {}", total);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error: 2 positional arguments in format string, but there is 1 argument
         --> src/main.rs:3:22
          |
        3 |     println!("Total: {} Diskon: {}", total);
          |                      ^^         ^^   -----

        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya lugas, ada dua placeholder tetapi hanya satu argumen. Label tanda topi menunjuk kedua placeholder, dan label tanda minus menunjuk satu-satunya argumen. Pemeriksaan ini dimungkinkan karena format string harus ditulis langsung, sehingga compiler bisa menghitung placeholder-nya sebelum program berjalan. Kebalikannya, argumen yang lebih banyak daripada placeholder, ditolak dengan pesan `argument never used`.',
      ),
      p('Error ketiga datang dari konstanta yang ditulis seperti variabel.'),
      code(
        'rust',
        `
        const HARGA_LATTE = 22_000;

        fn main() {
            println!("{HARGA_LATTE}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error: missing type for \`const\` item
         --> src/main.rs:1:18
          |
        1 | const HARGA_LATTE = 22_000;
          |                  ^ help: provide a type for the constant: \`: i32\`

        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Konstanta wajib bertipe. Saran `help` mengusulkan `i32`, tipe integer bawaan. Saran itu ter-compile, tetapi untuk harga yang tidak pernah negatif, `u32` lebih tepat. Sekali lagi, baca saran `help` sebagai usulan, bukan keputusan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`invalid format string: expected` `}`',
            'Hitungan ditulis di dalam placeholder bernama',
            'Pindahkan hitungan ke argumen, `println!("{}", total - diskon)`',
          ],
          [
            '`2 positional arguments in format string, but there is 1 argument`',
            'Placeholder lebih banyak daripada argumen',
            'Tambahkan argumen yang kurang',
          ],
          [
            '`argument never used`',
            'Argumen lebih banyak daripada placeholder',
            'Tambahkan placeholder atau buang argumen',
          ],
          [
            '`missing type for` `const` `item`',
            'Konstanta ditulis tanpa tipe',
            'Tulis tipenya, `const HARGA_LATTE: u32 = 22_000;`',
          ],
          [
            '`const globals cannot be mutable`',
            '`mut` ditulis di konstanta',
            'Pakai `let mut` di dalam fungsi untuk nilai yang berubah',
          ],
          [
            '`attempt to use a non-constant value in a constant`',
            'Konstanta diisi dari variabel `let`',
            'Konstanta hanya boleh diisi hitungan dari angka atau konstanta lain',
          ],
          [
            '`constant` `harga_latte` `should have an upper case name`',
            'Nama konstanta ditulis huruf kecil',
            'Pakai huruf besar, `HARGA_LATTE`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis angka harga langsung di setiap hitungan',
            'Lebih cepat daripada membuat konstanta',
            'Saat harga berubah, satu tempat yang terlewat membuat struk dan papan menu berbeda',
          ],
          [
            'Menulis hitungan di placeholder, `{total - diskon}`',
            'Placeholder bernama terlihat seperti tempat menulis apa saja',
            'Placeholder bernama hanya menerima nama variabel. Hitungan harus menjadi argumen',
          ],
          [
            'Mengira `{:.2}` selalu membulatkan 5 ke atas',
            'Begitulah pembulatan yang diajarkan di sekolah',
            'Rust membulatkan ke genap terdekat, sehingga 0,125 menjadi 0,12',
          ],
          [
            'Mencetak sisa bagi rupiah tanpa `{:03}`',
            'Untuk total bulat seperti 64.000 hasilnya terlihat benar',
            'Sisa 50 tercetak 50, bukan 050, sehingga Rp64.050 menjadi Rp64.50',
          ],
          [
            'Memilih lebar kolom dari menu yang sedang diuji',
            'Struk uji terlihat rata',
            'Nama menu yang lebih panjang dari lebar kolom mendorong kolom berikutnya ke kanan',
          ],
        ],
      ),
      p(
        'Kesalahan pertama tidak menghasilkan error apa pun, dan baru terasa saat nilainya berubah, berbulan-bulan sesudah kode ditulis. Kebiasaan yang mencegahnya sederhana. Setiap kali kamu menulis angka yang punya arti di dunia nyata untuk kedua kalinya, jadikan konstanta.',
      ),
      callout(
        'info',
        'Kenapa format string harus ditulis langsung',
        'Dokumentasi `std::fmt` menjelaskan bahwa argumen pertama `println!` wajib berupa literal teks, tidak boleh variabel. Batasan ini yang membuat compiler bisa memeriksa jumlah placeholder dan argumen saat compile. Di bahasa lain, kesalahan seperti itu baru ketahuan saat program berjalan, atau tidak ketahuan sama sekali.',
      ),

      references(
        {
          label: 'Variables and Mutability',
          href: 'https://doc.rust-lang.org/stable/book/ch03-01-variables-and-mutability.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Declaring Constants dan alasan memberi nama pada nilai tetap',
        },
        {
          label: 'std::fmt',
          href: 'https://doc.rust-lang.org/std/fmt/index.html',
          source: 'The Rust Standard Library',
          note: 'Placeholder bernama dan berurutan, width, fill, alignment, precision, dan escaping',
        },
        {
          label: 'Constant items',
          href: 'https://doc.rust-lang.org/stable/reference/items/constant-items.html',
          source: 'The Rust Reference',
        },
        {
          label: 'Macro println',
          href: 'https://doc.rust-lang.org/std/macro.println.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Macro format',
          href: 'https://doc.rust-lang.org/std/macro.format.html',
          source: 'The Rust Standard Library',
        },
      ),
    ],
  ),
  written(
    'input-dan-parse',
    'Membaca Input dan parse',
    21,
    'Membaca ketikan kasir dari keyboard dengan read_line, membuang baris baru dengan trim, mengubah teks menjadi angka dengan parse, membaca pesan panic saat ketikan tidak sesuai, lalu menyusun kasir interaktif pertama yang mencetak struk.',
    [
      p(
        'Semua program sejauh ini punya satu kelemahan yang sama, seperti yang sudah diakui di studi kasus sub-bab 1.1. Pesanan ditulis langsung di dalam kode. Untuk menghitung pesanan pelanggan berikutnya, Dimas harus membuka `src/main.rs`, mengganti angkanya, lalu meng-compile ulang. Itu bukan program kasir, itu kalkulator yang harus dibongkar setiap kali dipakai.',
      ),
      p(
        'Program kasir sungguhan bertanya, lalu menunggu jawaban. Atas nama siapa? Berapa gelas? Sub-bab ini mengajarkan cara membaca ketikan dari keyboard, mengikuti langkah yang sama dengan permainan tebak angka di Rust Book bab 2. Di akhir sub-bab, semua yang kamu pelajari di Bab 2 bergabung menjadi satu program kasir interaktif.',
      ),

      terms(
        {
          term: 'standard input (stdin)',
          meaning:
            'Saluran tempat program menerima ketikan dari terminal, disingkat stdin dan dibaca "es-te-de-in". Setiap program punya satu saluran ini. Saat program membaca dari stdin, ia berhenti dan menunggu sampai kamu mengetik sesuatu lalu menekan Enter.',
        },
        {
          term: '`use` dan `std::io`',
          meaning:
            '`std::io` adalah bagian standard library yang mengurus input dan output. Baris `use std::io;` di awal file membawa bagian itu masuk, sehingga cukup ditulis `io::stdin()`. Tanpa `use`, kamu harus menulis nama lengkapnya, `std::io::stdin()`, setiap kali.',
        },
        {
          term: '`String` dan `String::new()`',
          meaning:
            '`String` adalah tipe teks dari standard library yang isinya bisa bertambah, berbeda dengan teks literal `&str` yang tetap. `String::new()` membuat `String` kosong. Rust Book menjelaskan bahwa banyak tipe punya fungsi bernama `new` untuk membuat nilai baru.',
        },
        {
          term: '`read_line`',
          meaning:
            'Method yang membaca satu baris ketikan dari stdin, lalu menambahkannya ke ujung sebuah `String`. Ketikan ditambahkan, bukan menggantikan isi lama, dan tombol Enter yang kamu tekan ikut tersimpan sebagai karakter baris baru di ujungnya.',
        },
        {
          term: '`&mut` (mutable reference)',
          meaning:
            'Tanda di depan nama variabel yang meminjamkan variabel itu ke bagian lain program, lengkap dengan izin mengubahnya. `read_line(&mut nama)` berarti "pinjam `nama` dan isilah". Rust Book menyebut reference sebagai fitur yang rumit, dan cara kerjanya dibahas tuntas di Bab 4. Untuk sekarang, ikuti saja bentuk penulisannya.',
        },
        {
          term: '`Result`',
          meaning:
            'Tipe hasil untuk pekerjaan yang bisa gagal. Isinya salah satu dari dua kemungkinan, `Ok` berisi hasil bila berhasil, atau `Err` berisi keterangan bila gagal. `read_line` dan `parse` sama-sama mengembalikan `Result`, karena membaca keyboard dan mengubah teks menjadi angka sama-sama bisa gagal.',
        },
        {
          term: '`expect`',
          meaning:
            'Method milik `Result`. Bila hasilnya `Ok`, `expect` mengeluarkan isinya supaya bisa dipakai. Bila hasilnya `Err`, `expect` menghentikan program dengan panic dan mencetak pesan yang kamu tulis di dalam kurungnya, diikuti keterangan error-nya.',
        },
        {
          term: '`trim`',
          meaning:
            'Method teks yang membuang spasi, tab, dan baris baru di awal dan akhir teks. Rust Book menjelaskan bahwa tanpa `trim`, ketikan 5 lalu Enter tersimpan sebagai lima diikuti karakter baris baru, sehingga tidak bisa diubah menjadi angka.',
        },
        {
          term: '`parse`',
          meaning:
            'Method yang mengubah teks menjadi tipe lain, misalnya angka. Karena satu teks bisa diubah ke banyak tipe, `u32`, `i32`, `f64`, dan seterusnya, kamu wajib memberi tahu tipe tujuannya lewat annotation, seperti `let jumlah: u32 = ...`.',
        },
        {
          term: 'baris baru (`\\n`)',
          meaning:
            'Karakter tak terlihat yang menandai akhir sebuah baris, ditulis `\\n` di kode. Tombol Enter menghasilkan karakter ini. Di Windows, Enter menghasilkan dua karakter, `\\r\\n`. `trim` membuang keduanya.',
        },
      ),

      h2('1. Membaca satu baris ketikan'),
      p(
        'Buat project baru bernama `pesan`. Program pertamanya bertanya nama pemesan, lalu mengulanginya.',
      ),
      code(
        'text',
        `
        $ cargo new pesan
            Creating binary (application) \`pesan\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd pesan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            println!("Atas nama siapa?");
            let mut nama = String::new();
            io::stdin()
                .read_line(&mut nama)
                .expect("Gagal membaca ketikan");
            println!("Pesanan untuk {nama}, segera dibuat.");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Jalankan, ketik Dimas, lalu tekan Enter. Di transkrip di bawah, baris Dimas adalah ketikanmu sendiri, yang ditampilkan terminal saat kamu mengetik.',
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/pesan\`
        Atas nama siapa?
        Dimas
        Pesanan untuk Dimas
        , segera dibuat.
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya bekerja, tetapi kalimatnya patah di tengah. Sebelum membahas penyebabnya, bedah dulu setiap barisnya. Baris `use std::io;` membawa bagian input dan output dari standard library. Baris `let mut nama = String::new();` membuat `String` kosong yang akan diisi ketikan. Variabel ini harus `mut`, karena `read_line` akan mengubah isinya.',
      ),
      p(
        'Tiga baris berikutnya sebenarnya satu perintah yang ditulis bersusun, seperti anjuran Rust Book supaya mudah dibaca. `io::stdin()` mengambil saluran stdin. `.read_line(&mut nama)` membaca satu baris ketikan dan menambahkannya ke `nama`. Tanda dan dengan `mut` di depan `nama` meminjamkan variabel itu kepada `read_line` dengan izin mengubah. `.expect("Gagal membaca ketikan")` memeriksa apakah pembacaan berhasil. Rust Book menjelaskan bahwa `read_line` hampir hanya gagal bila sistem operasi bermasalah, dan untuk saat itu, `expect` menghentikan program dengan pesan yang kamu tulis.',
      ),

      h2('2. Membuang baris baru dengan trim'),
      p(
        'Kembali ke kalimat yang patah. `read_line` menyimpan semua yang kamu ketik, termasuk tombol Enter di akhir. Isi `nama` sebenarnya Dimas diikuti karakter baris baru, sehingga saat dicetak, tulisan sesudah nama pindah ke baris berikutnya. `trim` membuang karakter itu.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            println!("Atas nama siapa?");
            let mut nama = String::new();
            io::stdin()
                .read_line(&mut nama)
                .expect("Gagal membaca ketikan");
            let nama = nama.trim();
            println!("Pesanan untuk {nama}, segera dibuat.");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pesan\`
        Atas nama siapa?
        Dimas
        Pesanan untuk Dimas, segera dibuat.
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `let nama = nama.trim();` adalah shadowing dari sub-bab 2.1. `nama` yang baru berisi teks yang sudah dibersihkan, dan karena ia bukan `mut`, isinya tidak akan berubah lagi. `trim` juga membuang spasi di awal dan akhir, jadi kasir yang tidak sengaja mengetik spasi sebelum nama tidak merusak struk.',
      ),

      h2('3. Mengubah ketikan menjadi angka dengan parse'),
      p(
        'Ketikan selalu berupa teks. Walaupun kasir mengetik 3, yang diterima program adalah teks berisi karakter 3 dan baris baru, bukan angka tiga. Untuk menghitung, teks itu harus diubah dengan `parse`.',
      ),
      code(
        'rust',
        `
        use std::io;

        const HARGA_LATTE: u32 = 22_000;

        fn main() {
            println!("Berapa gelas Latte?");
            let mut jumlah = String::new();
            io::stdin()
                .read_line(&mut jumlah)
                .expect("Gagal membaca ketikan");
            let jumlah: u32 = jumlah.trim().parse().expect("Jumlah harus angka");
            println!("Total: {}", jumlah * HARGA_LATTE);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pesan\`
        Berapa gelas Latte?
        3
        Total: 66000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris kuncinya `let jumlah: u32 = jumlah.trim().parse().expect("Jumlah harus angka");`. Baca dari kiri ke kanan. `jumlah.trim()` membuang baris baru. `.parse()` mencoba mengubah teks sisanya menjadi angka. `.expect(...)` mengeluarkan angkanya bila berhasil. Hasil akhirnya disimpan di `jumlah` yang baru lewat shadowing, kali ini dengan tipe `u32`. Rust Book menyebut pola ini sangat umum, karena shadowing memungkinkan nama yang sama dipakai untuk teks ketikan dan angka hasilnya, tanpa perlu nama seperti `jumlah_teks` dan `jumlah_angka`.',
      ),
      p(
        'Annotation `u32` di baris itu bukan hiasan. `parse` bisa menghasilkan banyak tipe, dan annotation itulah yang memberi tahu tipe mana yang diminta. Tanpa annotation, compiler menolak dengan pesan yang kamu lihat di bagian error di bawah.',
      ),

      h2('4. Saat ketikan bukan angka'),
      p(
        'Kasir yang sedang terburu-buru mengetik dua dengan huruf. Jalankan ulang program yang sama.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.01s
             Running \`target/debug/pesan\`
        Berapa gelas Latte?
        dua

        thread 'main' (85) panicked at src/main.rs:11:45:
        Jumlah harus angka: ParseIntError { kind: InvalidDigit }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada baris `Compiling`, karena kodenya tidak berubah sejak terakhir di-compile. Program berjalan, menerima dua, lalu berhenti dengan panic. Baca pesannya baris demi baris. Baris pertama menyebut thread `main`, nomor di dalam kurung yang berubah setiap kali program dijalankan, dan lokasinya, baris 11 kolom 45, tepat di `expect`. Baris kedua dimulai dengan pesan yang kamu tulis sendiri di `expect`, Jumlah harus angka, lalu keterangan error dari `parse`. `ParseIntError` berarti gagal mengubah teks menjadi integer, dan `InvalidDigit` berarti ada karakter yang bukan angka. Baris `note` menawarkan informasi lebih rinci, yang belum kamu butuhkan.',
      ),
      p(
        'Inilah alasan pesan di `expect` sebaiknya ditulis untuk manusia yang membacanya nanti. Pesan seperti Jumlah harus angka langsung menjelaskan apa yang salah, sedangkan pesan seperti gagal tidak menjelaskan apa pun. Sekarang coba tekan Enter tanpa mengetik apa pun.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/pesan\`
        Berapa gelas Latte?


        thread 'main' (92) panicked at src/main.rs:11:45:
        Jumlah harus angka: ParseIntError { kind: Empty }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini jenisnya `Empty`. Sesudah `trim` membuang baris baru, tidak ada yang tersisa untuk diubah menjadi angka. Dua baris kosong di atas pesan panic adalah Enter yang kamu tekan, lalu baris kosong yang mengawali pesan panic, seperti di setiap contoh panic di bab ini. Kedua percobaan ini memperlihatkan bahwa `expect` adalah cara paling sederhana menangani kegagalan, yaitu berhenti. Rust Book memakainya di awal, lalu mengajarkan cara memulihkan diri dari error di bab yang lebih lanjut. Di jalur ini, cara itu dibahas di Rust Menengah, dan Bab 3 sudah memberi cara meminta kasir mengetik ulang.',
      ),
      table(
        ['Ketikan untuk `u32`', 'Hasil `parse`', 'Kenapa'],
        [
          ['`3`', 'Berhasil, 3', 'Angka biasa'],
          ['`  3  `', 'Berhasil, 3', '`trim` membuang spasi di awal dan akhir'],
          ['`dua`', '`InvalidDigit`', 'Huruf bukan angka'],
          ['`3.5`', '`InvalidDigit`', 'Titik bukan angka, dan `u32` tidak punya pecahan'],
          ['`-2`', '`InvalidDigit`', 'Tanda minus tidak diterima tipe unsigned'],
          ['Enter saja', '`Empty`', 'Tidak ada yang tersisa sesudah `trim`'],
          ['`300` untuk `u8`', '`PosOverflow`', 'Melewati batas `u8`, yaitu 255'],
        ],
      ),

      h2('5. Index dan hitungan dari keyboard'),
      p(
        'Di sub-bab 2.4 kamu melihat compiler menolak index yang pasti salah. Dengan index dari keyboard, compiler tidak bisa memeriksanya lebih dulu. Program berikut meminta kasir memilih menu dengan nomor 1 sampai 3, lalu mengambil elemen array dengan index nomor dikurangi satu.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            let menu = [("Latte", 22000), ("Kopi susu", 18000), ("Teh tarik", 15000)];
            println!("Pilih menu nomor 1 sampai 3:");
            let mut pilihan = String::new();
            io::stdin()
                .read_line(&mut pilihan)
                .expect("Gagal membaca ketikan");
            let pilihan: usize = pilihan.trim().parse().expect("Nomor harus angka");
            let (nama, harga) = menu[pilihan - 1];
            println!("{nama}, harga {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pesan\`
        Pilih menu nomor 1 sampai 3:
        2
        Kopi susu, harga 18000
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/pesan\`
        Pilih menu nomor 1 sampai 3:
        4

        thread 'main' (120) panicked at src/main.rs:11:25:
        index out of bounds: the len is 3 but the index is 3
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/pesan\`
        Pilih menu nomor 1 sampai 3:
        0

        thread 'main' (127) panicked at src/main.rs:11:30:
        attempt to subtract with overflow
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Index bertipe `usize`, tipe yang dipakai Rust untuk posisi, jadi `parse` diminta menghasilkan `usize`. Pilihan 2 menjadi index 1, yaitu kopi susu. Pilihan 4 menjadi index 3, dan array tiga elemen tidak punya index 3. Rust memeriksanya saat program berjalan dan berhenti dengan panic sebelum sempat membaca memori di luar array, persis seperti yang dijelaskan Rust Book. Pilihan 0 lebih menarik. Program bahkan belum sampai mengambil elemen. Pengurangan `0 - 1` untuk `usize`, yang tidak bisa negatif, sudah overflow lebih dulu. Ini panic overflow yang sama dengan studi kasus omzet di sub-bab 2.2, kali ini dipicu ketikan.',
      ),
      p(
        'Kedua panic ini tidak bisa dicegah compiler, karena nilainya baru ada saat kasir mengetik. Yang dijamin Rust adalah program tidak pernah melanjutkan dengan nilai yang salah tanpa suara. Mencegahnya sama sekali, dengan memeriksa bahwa nomor berada di antara 1 dan 3 sebelum dipakai, membutuhkan `if` dari Bab 3.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis program yang menanyakan berat biji kopi dalam kilogram, lalu mencetak berapa kantong 250 gram yang bisa dibuat. Beratnya berkoma, jadi `parse` diminta menghasilkan `f64`. Jalankan dua kali, sekali dengan 2.5 dan sekali dengan 2,5 seperti kebiasaan menulis di Indonesia.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            println!("Berat biji kopi dalam kg?");
            let mut berat = String::new();
            io::stdin()
                .read_line(&mut berat)
                .expect("Gagal membaca ketikan");
            let berat: f64 = berat.trim().parse().expect("Berat harus angka");
            let kantong = (berat * 1000.0 / 250.0) as u32;
            println!("Cukup untuk {kantong} kantong 250 gram");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pesan\`
        Berat biji kopi dalam kg?
        2.5
        Cukup untuk 10 kantong 250 gram
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/pesan\`
        Berat biji kopi dalam kg?
        2,5

        thread 'main' (151) panicked at src/main.rs:9:43:
        Berat harus angka: ParseFloatError { kind: Invalid }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dengan titik, 2,5 kg menjadi 2.500 gram, cukup untuk 10 kantong. Dengan koma, `parse` menolak, dan kali ini jenis error-nya `ParseFloatError`, gagal mengubah teks menjadi float. Rust tidak mengenal koma desimal, sama seperti di kode. Untuk program yang dipakai orang Indonesia, ini masalah sungguhan. Cara sederhana menanganinya adalah mengganti koma dengan titik sebelum `parse`, dan teks punya method `replace` untuk itu, yang dibahas bersama teks di Rust Menengah.',
      ),

      h2('Rangkuman'),
      ul(
        'Ketikan dibaca dengan `io::stdin().read_line(&mut teks)`, ke dalam `String` kosong yang dibuat dengan `String::new()` dan harus `mut`. Baris `use std::io;` membawa `io` masuk.',
        '`read_line` dan `parse` mengembalikan `Result`. `expect` mengeluarkan hasilnya bila berhasil, dan menghentikan program dengan panic berisi pesanmu bila gagal.',
        'Ketikan selalu menyertakan baris baru dari tombol Enter. `trim` membuangnya, bersama spasi di awal dan akhir.',
        '`parse` mengubah teks menjadi angka, dengan tipe tujuan yang wajib ditulis, seperti `let jumlah: u32 = jumlah.trim().parse().expect("...");`. Shadowing memakai nama yang sama untuk teks dan angkanya.',
        'Pesan panic menyebut lokasi, pesan `expect`, dan jenis kegagalan seperti `InvalidDigit`, `Empty`, atau `PosOverflow`. Index di luar batas dan overflow dari ketikan juga berakhir dengan panic.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menggabungkan semua yang ia pelajari di Bab 2 menjadi kasir interaktif pertama. Program bertanya nama, jumlah Latte, jumlah Croissant, dan status member, lalu mencetak struk dengan format dari sub-bab 2.5.',
      ),
      code(
        'rust',
        `
        use std::io;

        const HARGA_LATTE: u32 = 22_000;
        const HARGA_CROISSANT: u32 = 20_000;
        const DISKON_MEMBER_PERSEN: u32 = 5;

        fn main() {
            println!("Atas nama?");
            let mut nama = String::new();
            io::stdin()
                .read_line(&mut nama)
                .expect("Gagal membaca ketikan");
            let nama = nama.trim();

            println!("Jumlah Latte?");
            let mut latte = String::new();
            io::stdin()
                .read_line(&mut latte)
                .expect("Gagal membaca ketikan");
            let latte: u32 = latte.trim().parse().expect("Jumlah harus angka");

            println!("Jumlah Croissant?");
            let mut croissant = String::new();
            io::stdin()
                .read_line(&mut croissant)
                .expect("Gagal membaca ketikan");
            let croissant: u32 = croissant.trim().parse().expect("Jumlah harus angka");

            println!("Member? Ketik y atau n");
            let mut member = String::new();
            io::stdin()
                .read_line(&mut member)
                .expect("Gagal membaca ketikan");
            let member = member.trim() == "y";

            let total = latte * HARGA_LATTE + croissant * HARGA_CROISSANT;
            let diskon = total * DISKON_MEMBER_PERSEN / 100 * member as u32;
            println!("{:-^30}", " KOPI PAGI ");
            println!("{:<16}{:>14}", "Atas nama", nama);
            println!("{:<12}{:>4}{:>14}", "Latte", latte, latte * HARGA_LATTE);
            println!(
                "{:<12}{:>4}{:>14}",
                "Croissant",
                croissant,
                croissant * HARGA_CROISSANT
            );
            println!("{:-<30}", "");
            println!("{:<16}{:>14}", "Total", total);
            println!("{:<16}{:>14}", "Diskon member", diskon);
            println!("{:<16}{:>14}", "Bayar", total - diskon);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pesan\`
        Atas nama?
        Bu Rina
        Jumlah Latte?
        2
        Jumlah Croissant?
        1
        Member? Ketik y atau n
        y
        --------- KOPI PAGI ----------
        Atas nama              Bu Rina
        Latte          2         44000
        Croissant      1         20000
        ------------------------------
        Total                    64000
        Diskon member             3200
        Bayar                    60800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap bagian Bab 2 punya peran di sini. Konstanta menyimpan harga dan persen diskon. Shadowing mengubah setiap ketikan menjadi nilai yang siap pakai. Baris `let member = member.trim() == "y";` membandingkan teks ketikan dengan `"y"` dan menyimpan hasilnya sebagai `bool`. Hitungan diskon memakai trik kecil dari sub-bab 2.2, `member as u32`, yang bernilai 1 untuk `true` dan 0 untuk `false`, sehingga diskon menjadi nol untuk bukan member. Trik ini bekerja, tetapi pembaca harus berpikir dua kali untuk memahaminya, dan Bab 3 menggantinya dengan `if` yang terbaca seperti kalimat.',
      ),
      p(
        'Hasilnya sama dengan struk sub-bab 2.5, dan kali ini Dimas tidak perlu menyentuh kode untuk pesanan berikutnya. Tetapi coba lihat yang terjadi saat kasir mengetik jumlah dengan kebiasaan bicara sehari-hari.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/pesan\`
        Atas nama?
        Bu Rina
        Jumlah Latte?
        2 gelas

        thread 'main' (170) panicked at src/main.rs:20:43:
        Jumlah harus angka: ParseIntError { kind: InvalidDigit }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu ketikan yang salah, dan seluruh pesanan hilang. Program berhenti, kasir harus menjalankannya dari awal, dan pelanggan di belakang ikut menunggu. Ini bukan bug di hitungan, melainkan batas dari `expect`, yang hanya bisa berhenti. Program kasir yang layak dipakai seharusnya berkata "ketik angka saja" lalu bertanya lagi. Untuk itu dibutuhkan dua hal yang belum kamu pelajari, perulangan untuk bertanya ulang di Bab 3, dan penanganan `Result` tanpa berhenti di Rust Menengah. Program ini adalah titik awal yang baik, dan bab-bab berikutnya akan terus memperbaikinya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama adalah yang paling membingungkan, karena ketikannya terlihat benar. Dimas lupa `trim` sebelum `parse`.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            println!("Berapa gelas?");
            let mut jumlah = String::new();
            io::stdin()
                .read_line(&mut jumlah)
                .expect("Gagal membaca ketikan");
            let jumlah: u32 = jumlah.parse().expect("Jumlah harus angka");
            println!("{jumlah} gelas");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pesan\`
        Berapa gelas?
        3

        thread 'main' (181) panicked at src/main.rs:9:38:
        Jumlah harus angka: ParseIntError { kind: InvalidDigit }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kasir mengetik 3, angka yang sempurna, tetapi `parse` menyebutnya `InvalidDigit`. Karakter yang tidak valid itu tidak terlihat, yaitu baris baru dari tombol Enter. Setiap kali `parse` menolak ketikan yang tampak benar, periksa dulu apakah `trim` terlupa.',
      ),
      p('Error kedua muncul saat annotation tipe dilupakan.'),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            println!("Berapa gelas?");
            let mut jumlah = String::new();
            io::stdin()
                .read_line(&mut jumlah)
                .expect("Gagal membaca ketikan");
            let jumlah = jumlah.trim().parse().expect("Jumlah harus angka");
            println!("Total: {}", jumlah * 22000);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
        error[E0284]: type annotations needed
         --> src/main.rs:9:9
          |
        9 |     let jumlah = jumlah.trim().parse().expect("Jumlah harus angka");
          |         ^^^^^^                 ----- type must be known at this point
          |
          = note: cannot satisfy \`<_ as FromStr>::Err == _\`
          = note: the type must also implement \`FromStr\`
        note: required by a bound in \`core::str::<impl str>::parse\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/str/mod.rs:2776:4
        help: consider giving \`jumlah\` an explicit type
          |
        9 |     let jumlah: /* Type */ = jumlah.trim().parse().expect("Jumlah harus angka");
          |               ++++++++++++

        For more information about this error, try \`rustc --explain E0284\`.
        error: could not compile \`pesan\` (bin "pesan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya sama dengan sub-bab 2.1, compiler butuh keterangan tipe. Label tanda minus menunjuk `parse` sebagai tempat tipe harus sudah diketahui. Baris-baris `note` berbicara tentang `FromStr`, mekanisme di balik `parse`, yang boleh kamu lewati untuk sekarang. Bagian `help` di akhir memberi jawabannya, tulis tipe sesudah nama `jumlah`. Perhatikan juga bahwa perkalian `jumlah * 22000` tidak cukup menjadi petunjuk, karena banyak tipe angka yang bisa dikalikan dengan 22000.',
      ),
      p(
        'Error ketiga datang dari baris `use` yang terlupa, dan menunjukkan sekali lagi bahwa saran `help` harus dipilih dengan kepala dingin.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut nama = String::new();
            io::stdin()
                .read_line(&mut nama)
                .expect("Gagal membaca ketikan");
            println!("{nama}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesan v0.1.0 (/home/dimas/belajar-rust/pesan)
        error[E0433]: cannot find module or crate \`io\` in this scope
         --> src/main.rs:3:5
          |
        3 |     io::stdin()
          |     ^^ use of unresolved module or unlinked crate \`io\`
          |
          = help: if you wanted to use a crate named \`io\`, use \`cargo add io\` to add it to your \`Cargo.toml\`
        help: a builtin type with a similar name exists
          |
        3 -     io::stdin()
        3 +     i8::stdin()
          |
        help: consider importing this module
          |
        1 + use std::io;
          |

        For more information about this error, try \`rustc --explain E0433\`.
        error: could not compile \`pesan\` (bin "pesan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler tidak mengenal `io` dan menawarkan tiga kemungkinan. Yang pertama, memasang crate dari internet bernama `io` dengan `cargo add`, yang jelas bukan maksudmu dan bisa memasang crate orang lain yang tidak kamu kenal. Yang kedua, mengganti `io` dengan `i8` karena namanya mirip, padahal `i8` adalah tipe integer yang tidak punya `stdin`. Yang ketiga, menambahkan `use std::io;` di baris 1, dan inilah yang benar. Compiler menyusun saran dari kemiripan nama, bukan dari pemahaman programmu, jadi pilih saran yang masuk akal, bukan saran yang muncul pertama.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ParseIntError { kind: InvalidDigit }` padahal ketikannya angka',
            '`trim` terlupa, baris baru ikut di-`parse`',
            '`jumlah.trim().parse()`',
          ],
          [
            '`type annotations needed` di baris `parse`',
            'Tipe tujuan `parse` tidak ditulis',
            '`let jumlah: u32 = ...`',
          ],
          [
            '`cannot find module or crate` `io`',
            'Baris `use std::io;` terlupa',
            'Tambahkan `use std::io;` di baris pertama. Jangan pakai saran `cargo add` atau `i8`',
          ],
          [
            '`cannot borrow` `nama` `as mutable, as it is not declared as mutable`',
            '`String` untuk ketikan dibuat tanpa `mut`',
            '`let mut nama = String::new();`',
          ],
          [
            '`expected` `&mut String`, `found` `String`',
            'Tanda dan dengan `mut` terlupa di `read_line(nama)`',
            '`read_line(&mut nama)`',
          ],
          [
            '`unused` `Result` `that must be used`',
            '`expect` terlupa sesudah `read_line`',
            'Tambahkan `.expect("...")`',
          ],
          [
            '`ParseFloatError { kind: Invalid }`',
            'Angka desimal diketik dengan koma',
            'Ketik dengan titik, `2.5`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung `parse` tanpa `trim`',
            'Ketikannya hanya angka, tidak ada yang perlu dibersihkan',
            'Enter ikut tersimpan sebagai baris baru, sehingga `parse` selalu gagal',
          ],
          [
            'Hanya menguji program dengan ketikan yang benar',
            'Kasir sudah diberi tahu cara mengetik',
            'Ketikan seperti dua, 2 gelas, atau Enter kosong membuat program berhenti dan pesanan hilang',
          ],
          [
            'Menulis pesan `expect` seadanya, misalnya "error"',
            'Pesan itu hanya muncul saat ada masalah',
            'Saat masalah datang, pesan itulah satu-satunya petunjuk bagi orang yang membacanya',
          ],
          [
            'Membuat `String` baru untuk ketikan tanpa `mut`',
            'Variabelnya tidak tampak diubah di baris mana pun',
            '`read_line` mengubahnya lewat pinjaman `&mut`, dan compiler menolak meminjamkan variabel immutable',
          ],
          [
            'Memakai satu `String` untuk dua ketikan berturut-turut',
            'Hemat variabel',
            '`read_line` menambahkan ke ujung isi lama, sehingga ketikan kedua tersambung dengan yang pertama',
          ],
        ],
      ),
      p(
        'Kesalahan kedua adalah yang membedakan program latihan dari program yang dipakai orang lain. Sebelum menyerahkan program kepada kasir, coba sendiri semua ketikan aneh yang terpikir olehmu. Setiap panic yang kamu temukan sendiri adalah panic yang tidak akan dialami pelanggan.',
      ),
      callout(
        'info',
        'Kenapa Rust memaksa menangani kegagalan',
        'Di beberapa bahasa, mengubah teks tidak valid menjadi angka diam-diam menghasilkan 0 atau nilai kosong, dan program terus berjalan dengan angka yang salah. Rust menolak cara itu. `parse` mengembalikan `Result`, dan kamu harus memutuskan sendiri apa yang terjadi saat gagal. `expect` adalah keputusan paling sederhana, berhenti dengan pesan yang jelas. Bab-bab berikutnya mengajarkan keputusan yang lebih baik.',
      ),

      references(
        {
          label: 'Programming a Guessing Game',
          href: 'https://doc.rust-lang.org/stable/book/ch02-00-guessing-game-tutorial.html',
          source: 'The Rust Programming Language',
          note: 'read_line, expect dengan Result, serta trim dan parse dengan shadowing',
        },
        {
          label: 'Function stdin',
          href: 'https://doc.rust-lang.org/std/io/fn.stdin.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Stdin',
          href: 'https://doc.rust-lang.org/std/io/struct.Stdin.html',
          source: 'The Rust Standard Library',
          note: 'Method read_line yang menambahkan ketikan ke ujung String',
        },
        {
          label: 'Primitive Type str',
          href: 'https://doc.rust-lang.org/std/primitive.str.html',
          source: 'The Rust Standard Library',
          note: 'Method trim dan parse',
        },
        {
          label: 'Data Types',
          href: 'https://doc.rust-lang.org/stable/book/ch03-02-data-types.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Invalid Array Element Access tentang panic index dari ketikan',
        },
      ),
    ],
  ),
];
