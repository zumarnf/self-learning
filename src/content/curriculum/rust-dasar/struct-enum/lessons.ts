import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Dasar — Chapter 5, six lessons, the last chapter of the category.
 *
 * Structs, methods and impl blocks, enums together with match, Option, the shorter pattern forms
 * if let and let else, and a practice lesson that rebuilds the lesson 3.5 cashier around a struct
 * and an enum. match comes with enums, one place earlier than the plan's first draft, because an
 * enum can do almost nothing useful without it (plans/jalur-rust/planning.md, section 7).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, and every file block passes
 * `rustfmt --check` unless it is deliberately broken for an error section. Programs that compile
 * read every struct field outside `Debug`, because a field read only by a derived `Debug` impl
 * still triggers the dead_code warning, which would clutter transcripts that are about something
 * else.
 */
export const lessons: LessonDraft[] = [
  written(
    'struct',
    'Struct, Data dengan Nama',
    17,
    'Mengelompokkan data yang saling berkaitan dengan struct, membuat dan mengubah instance, mencetaknya dengan derive Debug, fungsi pembuat dengan field init shorthand, struct update syntax beserta partial move, dan tuple struct yang membuat satuan tidak tertukar.',
    [
      p(
        'Dua bug di bab-bab sebelumnya punya akar yang sama. Di sub-bab 2.4, urutan tuple pesanan tertukar dan struk mencetak 22.000 gelas Latte seharga 2 rupiah. Di sub-bab 3.1, dua argumen bertipe sama tertukar dan program panic. Dalam kedua kasus, compiler diam saja, karena bagi Rust, posisi pertama, kedua, dan ketiga hanyalah posisi. Tidak ada yang memberi tahu bahwa angka di posisi kedua adalah harga, bukan jumlah.',
      ),
      p(
        'Struct menyelesaikan masalah ini dengan memberi nama pada setiap bagian data. Rust Book menyebut struct mirip tuple, sama-sama mengelompokkan beberapa nilai yang berkaitan, tetapi setiap bagiannya punya nama, sehingga kamu tidak perlu bergantung pada urutan untuk menentukan atau mengambil nilainya. Bab 5 adalah bab terakhir Rust Dasar, dan dimulai dari sini.',
      ),

      terms(
        {
          term: 'struct',
          meaning:
            'Tipe buatanmu sendiri yang mengelompokkan beberapa nilai bernama, dibaca "strak", kependekan dari structure. Didefinisikan dengan kata kunci `struct`, nama tipe, lalu daftar field di antara kurung kurawal. Nama struct ditulis dengan huruf besar di awal setiap kata, misalnya `Pesanan`, sesuai Rust Style Guide.',
        },
        {
          term: 'field',
          meaning:
            'Satu bagian bernama di dalam struct, lengkap dengan tipenya, misalnya `harga: u32`. Field diambil dengan titik dan namanya, misalnya `pesanan.harga`, sama seperti `pesanan.1` pada tuple, tetapi dengan nama yang menjelaskan isinya.',
        },
        {
          term: 'instance',
          meaning:
            'Satu nilai konkret dari sebuah struct, dibuat dengan menulis nama struct lalu mengisi setiap field. Rust Book mengibaratkan definisi struct sebagai templat umum, dan setiap instance mengisi templat itu dengan data tertentu. Satu definisi `Pesanan` bisa punya banyak instance.',
        },
        {
          term: '`#[derive(Debug)]`',
          meaning:
            'Baris yang ditulis tepat di atas definisi struct, yang meminta compiler membuatkan kemampuan dicetak dengan `{:?}`. Bentuk `#[...]` disebut attribute, keterangan tambahan untuk compiler. Tanpa baris ini, struct tidak bisa dicetak utuh, karena Rust tidak tahu bagaimana struct buatanmu seharusnya ditampilkan.',
        },
        {
          term: 'field init shorthand',
          meaning:
            'Bentuk singkat saat nama variabel sama dengan nama field. Alih-alih menulis `harga: harga`, cukup tulis `harga`. Rust Book menyebut bentuk ini menghilangkan pengulangan yang membosankan di fungsi pembuat struct.',
        },
        {
          term: 'struct update syntax',
          meaning:
            'Bentuk `..pertama` di akhir pembuatan instance, yang berarti "field lain yang tidak disebut ambil dari `pertama`". Rust Book mengingatkan bahwa bentuk ini memindahkan data seperti `let`, sehingga field bertipe `String` ikut berpindah.',
        },
        {
          term: 'tuple struct',
          meaning:
            'Struct yang field-nya tidak bernama, hanya bertipe, misalnya `struct Rupiah(u32);`. Rust Book menjelaskan bahwa setiap tuple struct adalah tipe tersendiri, sehingga `Rupiah` dan `Gram` tidak bisa tertukar walaupun keduanya hanya berisi satu `u32`.',
        },
      ),

      h2('1. Struct pertama'),
      p(
        'Buat project baru bernama `pesanan`, lalu ganti tuple pesanan dari sub-bab 2.4 dengan struct.',
      ),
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
      code(
        'rust',
        `
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn main() {
            let pesanan = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
                jumlah: 2,
            };
            println!("{} x {} @ {}", pesanan.jumlah, pesanan.menu, pesanan.harga);
            println!("Subtotal: {}", pesanan.harga * pesanan.jumlah);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/pesanan\`
        2 x Latte @ 22000
        Subtotal: 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Definisi struct ditulis di luar `main`, seperti fungsi dan konstanta. Ia hanya menyatakan bentuk datanya, yaitu sebuah `Pesanan` punya `menu` berupa `String`, `harga` berupa `u32`, dan `jumlah` berupa `u32`. Belum ada pesanan apa pun yang dibuat. Di dalam `main`, `Pesanan { ... }` membuat instance, satu pesanan sungguhan, dengan setiap field diisi pasangan nama dan nilai. Rust Book menjelaskan bahwa urutan pengisian field tidak harus sama dengan urutan di definisi, karena setiap nilai sudah ditempelkan ke namanya.',
      ),
      p(
        'Field diambil dengan titik dan nama, `pesanan.harga`, bukan `pesanan.1`. Itu satu-satunya perbedaan dalam cara membaca, tetapi akibatnya besar. Kode yang menulis `pesanan.harga * pesanan.jumlah` menjelaskan dirinya sendiri, dan tidak mungkin harga tertukar dengan jumlah, karena keduanya dipanggil dengan nama. Perhatikan juga bahwa field `menu` bertipe `String`. Rust Book memilih tipe yang memiliki datanya untuk field struct, supaya setiap instance memiliki seluruh datanya dan data itu sah selama struct-nya sah.',
      ),

      h2('2. Mencetak dan mengubah struct'),
      p(
        'Mencetak setiap field satu per satu melelahkan. Dimas mencoba mencetak seluruh pesanan sekaligus.',
      ),
      code(
        'rust',
        `
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn main() {
            let pesanan = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
                jumlah: 2,
            };
            println!("{pesanan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0277]: \`Pesanan\` doesn't implement \`Debug\`
          --> src/main.rs:13:15
           |
        13 |     println!("{pesanan:?}");
           |               ^^^^^^^^^^^ \`Pesanan\` cannot be formatted using \`{:?}\` because it doesn't implement \`Debug\`
           |
           = help: the trait \`Debug\` is not implemented for \`Pesanan\`
        help: consider annotating \`Pesanan\` with \`#[derive(Debug)]\`
           |
         1 + #[derive(Debug)]
         2 | struct Pesanan {
           |

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tuple dan array bisa dicetak dengan `{:?}` sejak sub-bab 2.4, karena Rust tahu cara menampilkannya. Struct buatanmu belum punya kemampuan itu. Rust Book menjelaskan bahwa kemampuan ini harus diminta secara tegas, dan saran `help` menunjukkan caranya, menambahkan `#[derive(Debug)]` tepat di atas definisi struct. Kata derive berarti compiler menurunkan, membuatkan, kemampuan itu secara otomatis.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn main() {
            let mut pesanan = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
                jumlah: 2,
            };
            println!("{pesanan:?}");
            pesanan.jumlah += 1;
            println!("{pesanan:#?}");
            let subtotal = pesanan.harga * pesanan.jumlah;
            let jumlah = pesanan.jumlah;
            println!("{jumlah} gelas {}, subtotal {subtotal}", pesanan.menu);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pesanan\`
        Pesanan { menu: "Latte", harga: 22000, jumlah: 2 }
        Pesanan {
            menu: "Latte",
            harga: 22000,
            jumlah: 3,
        }
        3 gelas Latte, subtotal 66000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini `{:?}` mencetak nama struct beserta setiap field dan nilainya, dan `{:#?}` mencetaknya bersusun. Program ini juga mengubah satu field, `pesanan.jumlah += 1;`. Rust Book menegaskan bahwa yang dibuat `mut` adalah seluruh instance, karena Rust tidak mengizinkan hanya sebagian field yang `mut`. Tanpa `mut` di `let mut pesanan`, perubahan itu ditolak, dan pesannya ada di bagian error di bawah.',
      ),

      h2('3. Fungsi pembuat dan field init shorthand'),
      p(
        'Membuat pesanan dengan menulis setiap field di setiap tempat cepat menjadi berulang. Rust Book menyarankan fungsi pembuat yang mengembalikan instance baru. Bila nama parameter sama dengan nama field, ada bentuk singkatnya.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn buat_pesanan(menu: &str, harga: u32, jumlah: u32) -> Pesanan {
            Pesanan {
                menu: menu.to_string(),
                harga,
                jumlah,
            }
        }

        fn main() {
            let pertama = buat_pesanan("Latte", 22_000, 2);
            let kedua = Pesanan {
                menu: String::from("Latte panas"),
                ..pertama
            };
            println!("{pertama:?}");
            println!("{kedua:?}");
            let total = pertama.harga * pertama.jumlah + kedua.harga * kedua.jumlah;
            println!("Total {} dan {}: {total}", pertama.menu, kedua.menu);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pesanan\`
        Pesanan { menu: "Latte", harga: 22000, jumlah: 2 }
        Pesanan { menu: "Latte panas", harga: 22000, jumlah: 2 }
        Total Latte dan Latte panas: 88000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di `buat_pesanan`, field `harga` dan `jumlah` ditulis tanpa titik dua dan nilai, karena nilainya diambil dari parameter bernama sama. Itulah field init shorthand. Field `menu` tetap ditulis lengkap, karena nilainya bukan parameter apa adanya, melainkan `menu.to_string()`, yang mengubah `&str` menjadi `String` sesuai pedoman sub-bab 4.6. Fungsi ini menerima `&str` supaya pemanggil bisa mengirim teks literal, lalu membuat `String` yang dimiliki struct.',
      ),
      p(
        'Pembuatan `kedua` memakai struct update syntax. `..pertama` di akhir berarti field yang tidak disebut, yaitu `harga` dan `jumlah`, diambil dari `pertama`. Hanya `menu` yang diisi baru. Rust Book menyebut `..` harus ditulis paling akhir. Bentuk ini menyimpan banyak ketikan untuk struct dengan banyak field, tetapi ada satu jebakan ownership yang dibahas di bagian error.',
      ),

      h2('4. Tuple struct, satuan yang tidak tertukar'),
      p(
        'Kadang memberi nama setiap field terasa berlebihan, tetapi kamu tetap ingin nilai itu punya tipe sendiri. Harga dalam rupiah dan berat dalam gram sama-sama `u32`, dan di sub-bab 3.1 kamu melihat betapa mudahnya dua `u32` tertukar. Rust Book memperkenalkan tuple struct untuk kebutuhan ini.',
      ),
      code(
        'rust',
        `
        struct Rupiah(u32);
        struct Gram(u32);

        fn main() {
            let harga = Rupiah(22_000);
            let berat = Gram(250);
            cetak_harga(harga);
            println!("Berat: {} gram", berat.0);
        }

        fn cetak_harga(harga: Rupiah) {
            println!("Harga: Rp{}", harga.0);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/pesanan\`
        Harga: Rp22000
        Berat: 250 gram
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`struct Rupiah(u32);` mendefinisikan tipe baru yang isinya satu `u32` tanpa nama, diambil dengan `.0` seperti tuple. Yang penting adalah tipenya. `Rupiah` dan `Gram` adalah dua tipe berbeda, walaupun isinya sama. Rust Book menegaskan bahwa fungsi yang meminta `Color` tidak bisa menerima `Point`, walaupun keduanya terdiri dari nilai yang sama. Di program ini, `cetak_harga` hanya menerima `Rupiah`. Kirim `Gram` ke sana, dan compiler menolak dengan `expected` `Rupiah`, `found` `Gram`. Kesalahan yang di sub-bab 3.1 baru ketahuan saat panic, kini ditolak saat compile.',
      ),

      h2('5. Field String, bukan &str'),
      p(
        'Kenapa field `menu` bertipe `String`, padahal sub-bab 4.6 menganjurkan `&str` untuk parameter? Karena struct menyimpan datanya, bukan sekadar membaca sebentar. Rust Book menjelaskan bahwa struct boleh menyimpan reference, tetapi butuh lifetime annotation untuk menjamin data yang dipinjam hidup selama struct-nya hidup. Tanpa annotation, compiler menolak dengan `E0106` `missing lifetime specifier`, sama seperti fungsi `lebih_panjang` di sub-bab 4.6. Rust Book menyarankan memakai tipe yang memiliki datanya, seperti `String`, sampai lifetime dipelajari, dan jalur ini mengikuti saran itu.',
      ),
      table(
        ['Sifat', 'Tuple', 'Struct', 'Tuple struct'],
        [
          ['Bagian punya nama', 'Tidak', 'Ya', 'Tidak'],
          ['Diambil dengan', '`.0`, `.1`', '`.harga`, `.jumlah`', '`.0`'],
          ['Punya nama tipe sendiri', 'Tidak', 'Ya', 'Ya'],
          [
            'Cocok untuk',
            'Dua tiga nilai yang dipakai berdekatan',
            'Data dengan banyak bagian bermakna',
            'Satu nilai yang perlu tipe sendiri, seperti satuan',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Buat struct `Menu` dengan field `nama`, `harga`, dan `stok`, beserta fungsi pembuat `buat_menu` yang memakai field init shorthand. Buat menu Croissant seharga 20.000 dengan stok 12, kurangi stoknya 3, cetak dengan `{:#?}`, lalu hitung nilai stok yang tersisa.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Menu {
            nama: String,
            harga: u32,
            stok: u32,
        }

        fn buat_menu(nama: &str, harga: u32, stok: u32) -> Menu {
            Menu {
                nama: nama.to_string(),
                harga,
                stok,
            }
        }

        fn main() {
            let mut croissant = buat_menu("Croissant", 20_000, 12);
            croissant.stok -= 3;
            println!("{croissant:#?}");
            let nilai_stok = croissant.harga * croissant.stok;
            println!("Nilai stok {}: {nilai_stok}", croissant.nama);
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
        Menu {
            nama: "Croissant",
            harga: 20000,
            stok: 9,
        }
        Nilai stok Croissant: 180000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Stok 12 dikurangi 3 menjadi 9, dan nilai stoknya 9 kali 20.000. Instance dibuat dengan `let mut`, karena salah satu field-nya diubah. Program ini sengaja memakai setiap field di luar `{:#?}`. Bila sebuah field hanya pernah dicetak lewat format debug, compiler memberi warning field yang tidak pernah dibaca, karena kemampuan cetak yang dibuat otomatis oleh `derive` tidak dihitung sebagai pemakaian.',
      ),

      h2('Rangkuman'),
      ul(
        'Struct mengelompokkan nilai yang berkaitan dengan nama untuk setiap bagian. Definisinya menyatakan bentuk data, dan setiap instance mengisi bentuk itu dengan nilai.',
        'Field diambil dan diubah dengan titik dan nama. Untuk mengubah satu field pun, seluruh instance harus `mut`.',
        '`#[derive(Debug)]` di atas definisi membuat struct bisa dicetak dengan `{:?}` dan `{:#?}`.',
        'Fungsi pembuat dan field init shorthand mengurangi pengulangan. Struct update syntax `..pertama` mengambil field sisanya, dan ikut memindahkan field yang bukan `Copy`.',
        'Tuple struct seperti `Rupiah(u32)` memberi tipe tersendiri pada nilai sederhana, sehingga satuan yang berbeda tidak bisa tertukar. Field struct memakai `String`, bukan `&str`, sampai lifetime dipelajari.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Ingat bug tuple di sub-bab 2.4. Tuple pesanan dibuat dengan urutan menu, harga, jumlah, tetapi dibongkar dengan urutan menu, jumlah, harga.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = ("Latte", 22000, 2);
            let (menu, jumlah, harga) = pesanan;
            println!("{jumlah} x {menu} @ {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pesanan\`
        22000 x Latte @ 2
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk masih mengaku 22.000 gelas seharga 2 rupiah. Dengan struct, struk itu tidak bisa terjadi lagi, karena pembongkaran struct juga memakai nama. Dimas menulis urutan yang sama persis seperti kesalahannya dulu, menu, jumlah, harga.',
      ),
      code(
        'rust',
        `
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn main() {
            let pesanan = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
                jumlah: 2,
            };
            let Pesanan {
                menu,
                jumlah,
                harga,
            } = pesanan;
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
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pesanan\`
        2 x Latte @ 22000
        Subtotal: 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasilnya benar walaupun urutannya berbeda dari definisi. `let Pesanan { menu, jumlah, harga } = pesanan;` mencocokkan setiap variabel dengan field bernama sama, bukan dengan posisinya, sehingga urutan penulisan tidak berpengaruh sama sekali. Inilah perbedaan paling penting antara tuple dan struct. Pada tuple, makna sebuah nilai tersimpan di posisinya, dan posisi mudah dilupakan. Pada struct, makna tersimpan di nama, dan nama ikut ke mana pun datanya pergi.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat satu field terlupa ketika membuat instance.'),
      code(
        'rust',
        `
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn main() {
            let pesanan = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
            };
            println!("{}", pesanan.menu);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0063]: missing field \`jumlah\` in initializer of \`Pesanan\`
         --> src/main.rs:8:19
          |
        8 |     let pesanan = Pesanan {
          |                   ^^^^^^^ missing \`jumlah\`

        For more information about this error, try \`rustc --explain E0063\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap field wajib diisi. Rust tidak punya nilai kosong otomatis seperti nol atau null untuk field yang terlupa, karena nilai seperti itu hanya memindahkan bug ke tempat lain. Bila suatu field memang bisa tidak ada, tipenya harus menyatakannya, dan sub-bab 5.4 membahas caranya.',
      ),
      p('Error kedua adalah jebakan struct update syntax yang dijanjikan di bagian 3.'),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn buat_pesanan(menu: &str, harga: u32, jumlah: u32) -> Pesanan {
            Pesanan {
                menu: menu.to_string(),
                harga,
                jumlah,
            }
        }

        fn main() {
            let pertama = buat_pesanan("Latte", 22_000, 2);
            let kedua = Pesanan {
                jumlah: 1,
                ..pertama
            };
            println!("{kedua:?}");
            println!("Harga pesanan pertama: {}", pertama.harga);
            println!("{pertama:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0382]: borrow of partially moved value: \`pertama\`
          --> src/main.rs:24:16
           |
        18 |       let kedua = Pesanan {
           |  _________________-
        19 | |         jumlah: 1,
        20 | |         ..pertama
        21 | |     };
           | |_____- value partially moved here
        ...
        24 |       println!("{pertama:?}");
           |                  ^^^^^^^ value borrowed here after partial move
           |
           = note: partial move occurs because \`pertama.menu\` has type \`String\`, which does not implement the \`Copy\` trait

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini hanya `jumlah` yang diisi baru, jadi `..pertama` mengambil `harga` dan `menu`. `harga` bertipe `u32`, `Copy`, jadi disalin. `menu` bertipe `String`, jadi berpindah ke `kedua`. Rust Book menyebut keadaan ini partial move, sebagian `pertama` sudah berpindah. Perhatikan bahwa baris 23, yang membaca `pertama.harga`, tidak dikeluhkan, karena field itu masih ada. Yang ditolak hanya baris 24, yang memakai `pertama` utuh. Perbaikannya seperti program di bagian 3, isi `menu` untuk `kedua` sendiri, atau salin dengan `pertama.menu.clone()` bila memang butuh teks yang sama.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`missing field` `jumlah` `in initializer of` `Pesanan`',
            'Satu field tidak diisi saat membuat instance',
            'Isi semua field',
          ],
          [
            '`struct` `Pesanan` `has no field named` `catatan`',
            'Mengisi field yang tidak ada di definisi',
            'Tambahkan field itu ke definisi struct, atau buang dari instance',
          ],
          [
            "`Pesanan` `doesn't implement` `Debug`",
            'Struct dicetak dengan `{:?}` tanpa `derive`',
            'Tambahkan `#[derive(Debug)]` di atas definisi',
          ],
          [
            '`cannot assign to` `pesanan.jumlah`, `as` `pesanan` `is not declared as mutable`',
            'Field diubah padahal instance dibuat tanpa `mut`',
            '`let mut pesanan`',
          ],
          [
            '`borrow of partially moved value`',
            'Struct update syntax memindahkan field `String`',
            'Isi field `String` sendiri, atau `clone` bila butuh teks yang sama',
          ],
          [
            '`missing lifetime specifier` di field',
            'Field struct bertipe `&str`',
            'Pakai `String`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Tetap memakai tuple untuk data dengan banyak bagian',
            'Tuple lebih cepat ditulis',
            'Urutan menjadi kesepakatan yang mudah dilupakan, dan compiler tidak bisa membantu bila tipenya sama',
          ],
          [
            'Mencoba membuat hanya satu field yang `mut`',
            'Hanya field itu yang perlu diubah',
            'Rust hanya mengenal `mut` untuk seluruh instance',
          ],
          [
            'Memakai `&str` untuk field teks',
            'Sub-bab 4.6 menganjurkan `&str`',
            'Anjuran itu untuk parameter yang hanya membaca. Struct menyimpan data, jadi butuh `String`',
          ],
          [
            'Memakai `pertama` utuh sesudah `..pertama`',
            'Struct update terasa seperti menyalin',
            'Field yang bukan `Copy` berpindah, dan `pertama` hanya tersisa sebagian',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah alasan struct ada. Patokannya sederhana. Bila sebuah tuple berisi lebih dari dua nilai, atau berisi dua nilai bertipe sama yang maknanya berbeda, atau dikirim ke bagian program yang jauh dari tempat ia dibuat, jadikan struct.',
      ),
      callout(
        'tip',
        'Cetak struct dengan dbg!',
        'Rust Book memperkenalkan macro `dbg!`, yang mencetak nilai beserta nama file dan nomor baris tempat ia dipanggil, misalnya `dbg!(&pesanan);`. Struct-nya tetap butuh `#[derive(Debug)]`. `dbg!` mencetak ke saluran error, bukan keluaran biasa, sehingga cocok untuk memeriksa isi variabel sementara, lalu dihapus sesudahnya.',
      ),

      references(
        {
          label: 'Defining and Instantiating Structs',
          href: 'https://doc.rust-lang.org/stable/book/ch05-01-defining-structs.html',
          source: 'The Rust Programming Language',
          note: 'Field init shorthand, struct update syntax, tuple struct, dan field yang memiliki datanya',
        },
        {
          label: 'An Example Program Using Structs',
          href: 'https://doc.rust-lang.org/stable/book/ch05-02-example-structs.html',
          source: 'The Rust Programming Language',
          note: 'derive Debug dan macro dbg!',
        },
        {
          label: 'Structs',
          href: 'https://doc.rust-lang.org/stable/reference/items/structs.html',
          source: 'The Rust Reference',
        },
        {
          label: 'E0063',
          href: 'https://doc.rust-lang.org/error_codes/E0063.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'method-dan-impl',
    'Method dan impl',
    16,
    'Memberi struct kemampuan sendiri lewat method di blok impl, membaca dengan &self, mengubah dengan &mut self, mengambil alih dengan self, membuat instance dengan associated function seperti baru, serta beda pemanggilan dengan titik dan dengan dua titik dua.',
    [
      p(
        'Struct `Pesanan` di sub-bab 5.1 menyimpan data dengan rapi, tetapi semua yang bisa dilakukan terhadapnya tersebar di mana-mana. Hitungan subtotal ditulis di `main`, fungsi pembuat berdiri sendiri, dan format baris struk ada di fungsi lain lagi. Programmer yang baru membuka kode harus mencari sendiri apa saja yang bisa dikerjakan dengan sebuah pesanan.',
      ),
      p(
        'Rust Book menyebut alasan utama memakai method adalah keteraturan. Semua yang bisa dilakukan dengan sebuah tipe dikumpulkan di satu blok `impl`, sehingga pembaca tidak perlu mencarinya di berbagai tempat. Sub-bab ini juga memperlihatkan bahwa method adalah tempat ownership, reference, dan mutable reference dari Bab 4 dipakai paling sering.',
      ),

      terms(
        {
          term: 'method',
          meaning:
            'Fungsi milik sebuah tipe, yang parameter pertamanya selalu `self`, instance tempat method itu dipanggil. Dipanggil dengan titik sesudah instance, misalnya `latte.subtotal()`. Kamu sudah memakai banyak method milik standard library, seperti `len`, `push_str`, dan `trim`. Kini kamu menulisnya sendiri.',
        },
        {
          term: '`impl`',
          meaning:
            'Blok tempat method dan associated function sebuah tipe ditulis, kependekan dari implementation. Bentuknya `impl Pesanan { ... }`. Semua yang ada di dalamnya terikat ke tipe `Pesanan`. Rust Book menyebut satu tipe boleh punya beberapa blok `impl`, walaupun biasanya satu sudah cukup.',
        },
        {
          term: '`self`, `&self`, `&mut self`',
          meaning:
            'Tiga bentuk parameter pertama method. `&self` meminjam instance untuk dibaca, `&mut self` meminjamnya untuk diubah, dan `self` mengambil alih kepemilikannya. Rust Book menjelaskan bahwa `&self` adalah singkatan dari `self: &Self`, dan aturan pinjam dari Bab 4 berlaku penuh.',
        },
        {
          term: '`Self`',
          meaning:
            'Dengan S besar, nama lain untuk tipe yang sedang diberi `impl`. Di dalam `impl Pesanan`, `Self` berarti `Pesanan`. Dipakai sebagai tipe hasil dan saat membuat instance, sehingga nama struct tidak perlu ditulis berulang.',
        },
        {
          term: 'associated function',
          meaning:
            'Fungsi di dalam blok `impl` yang tidak punya parameter `self`, sehingga tidak butuh instance untuk dipanggil. Dipanggil dengan nama tipe dan dua titik dua, misalnya `Pesanan::baru(...)`, sama seperti `String::from` yang sudah kamu kenal. Rust Book menyebut fungsi seperti ini sering dipakai sebagai pembuat instance dan sering dinamai `new`.',
        },
        {
          term: 'automatic referencing',
          meaning:
            'Saat method dipanggil dengan titik, Rust otomatis menambahkan tanda dan, `&mut`, atau tanda bintang supaya instance cocok dengan jenis `self` di signature. Rust Book menjelaskan bahwa inilah sebabnya Rust tidak butuh operator panah seperti C dan C++, dan menyebutnya bagian besar yang membuat ownership nyaman dipakai.',
        },
      ),

      h2('1. Blok impl dan method pertama'),
      p(
        'Buat project baru bernama `kasir`, lalu pindahkan semua yang bisa dilakukan sebuah pesanan ke dalam blok `impl`.',
      ),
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
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        impl Pesanan {
            fn baru(menu: &str, harga: u32, jumlah: u32) -> Self {
                Self {
                    menu: menu.to_string(),
                    harga,
                    jumlah,
                }
            }

            fn subtotal(&self) -> u32 {
                self.harga * self.jumlah
            }

            fn tambah(&mut self, gelas: u32) {
                self.jumlah += gelas;
            }

            fn baris_struk(&self) -> String {
                format!("{:<12}{:>4}{:>10}", self.menu, self.jumlah, self.subtotal())
            }
        }

        fn main() {
            let mut latte = Pesanan::baru("Latte", 22_000, 2);
            println!("{}", latte.baris_struk());
            latte.tambah(1);
            println!("{}", latte.baris_struk());
            println!("Subtotal sekarang: {}", latte.subtotal());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/kasir\`
        Latte          2     44000
        Latte          3     66000
        Subtotal sekarang: 66000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Semua yang bisa dilakukan sebuah `Pesanan` kini ada di satu tempat, blok `impl Pesanan`. Mulai dari method paling sederhana.',
      ),
      code(
        'rust',
        `
        fn subtotal(&self) -> u32 {
            self.harga * self.jumlah
        }
        `,
      ),
      p(
        'Parameter pertamanya `&self`, pinjaman baca ke instance tempat method ini dipanggil. Di dalam badannya, field diambil lewat `self`, yaitu `self.harga` dan `self.jumlah`. Saat `main` menulis `latte.subtotal()`, Rust mengirim pinjaman ke `latte` sebagai `self`. Rust Book menjelaskan kenapa `&self` dipilih di sini, alasannya sama dengan memilih `&String` di Bab 4. Method ini hanya membaca, tidak perlu memiliki atau mengubah pesanannya.',
      ),
      p(
        'Method juga boleh memanggil method lain lewat `self`. `baris_struk` memanggil `self.subtotal()` alih-alih menghitung ulang harga kali jumlah. Rumus subtotal kini hanya ada di satu tempat, persis manfaat fungsi di sub-bab 3.1, dengan tambahan bahwa rumus itu melekat pada tipe yang memilikinya.',
      ),

      h2('2. Mengubah dengan &mut self'),
      code(
        'rust',
        `
        fn tambah(&mut self, gelas: u32) {
            self.jumlah += gelas;
        }
        `,
      ),
      p(
        'Method yang mengubah instance memakai `&mut self`, pinjaman ubah. Di `main`, `latte` dibuat dengan `let mut`, karena pemilik yang tidak `mut` tidak bisa meminjamkan izin mengubah, aturan yang sama dengan sub-bab 4.4. Perhatikan juga bahwa pemanggilnya cukup menulis `latte.tambah(1)`, bukan `(&mut latte).tambah(1)`. Rust Book menyebut ini automatic referencing. Karena signature menyatakan `&mut self`, Rust menambahkan pinjaman ubah sendiri.',
      ),
      p(
        'Dari signature saja, pembaca sudah tahu apa yang dilakukan setiap method terhadap pesanan. `subtotal(&self)` dan `baris_struk(&self)` hanya membaca, `tambah(&mut self, ...)` mengubah. Rust Book menyebut bahwa dengan melihat jenis `self`, Rust tahu pasti apakah sebuah method membaca, mengubah, atau mengambil alih, dan pembaca kode pun bisa tahu hal yang sama.',
      ),

      h2('3. Associated function dan Self'),
      code(
        'rust',
        `
        fn baru(menu: &str, harga: u32, jumlah: u32) -> Self {
            Self {
                menu: menu.to_string(),
                harga,
                jumlah,
            }
        }
        `,
      ),
      p(
        '`baru` tidak punya parameter `self`, jadi ia bukan method, melainkan associated function. Ia tidak butuh pesanan yang sudah ada, karena tugasnya justru membuat pesanan baru. Itu sebabnya ia dipanggil dengan nama tipe dan dua titik dua, `Pesanan::baru(...)`, persis seperti `String::from` dan `String::new`. Rust Book menyebut fungsi pembuat seperti ini sering dinamai `new`, tetapi nama itu tidak istimewa bagi bahasa Rust. Jalur ini memakai nama Indonesia, `baru`, sesuai nama lain di program Kopi Pagi.',
      ),
      p(
        'Tipe hasilnya `Self`, dan instance-nya dibuat dengan `Self { ... }`. Di dalam `impl Pesanan`, `Self` adalah nama lain untuk `Pesanan`. Bila suatu saat struct ini diganti nama, `Self` di dalam blok `impl` tidak perlu ikut diubah.',
      ),
      table(
        ['Ditulis', 'Artinya', 'Contoh'],
        [
          [
            '`Tipe::nama(...)`',
            'Associated function, tanpa instance',
            '`Pesanan::baru("Latte", 22_000, 2)`, `String::from("Latte")`',
          ],
          [
            '`instance.nama(...)`',
            'Method, dengan instance sebagai `self`',
            '`latte.subtotal()`, `catatan.push_str(", tanpa gula")`',
          ],
        ],
      ),

      h2('4. Method dengan parameter lain'),
      p(
        'Selain `self`, method boleh menerima parameter lain seperti fungsi biasa. Rust Book memberi contoh method yang membandingkan satu persegi panjang dengan yang lain. Dimas membuat versi Kopi Pagi, membandingkan nilai dua pesanan.',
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
            fn subtotal(&self) -> u32 {
                self.harga * self.jumlah
            }

            fn lebih_besar_dari(&self, lain: &Pesanan) -> bool {
                self.subtotal() > lain.subtotal()
            }
        }

        fn main() {
            let latte = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
                jumlah: 2,
            };
            let teh = Pesanan {
                menu: String::from("Teh tarik"),
                harga: 15_000,
                jumlah: 3,
            };
            let hasil = latte.lebih_besar_dari(&teh);
            println!("{} lebih besar dari {}? {hasil}", latte.menu, teh.menu);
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
        Latte lebih besar dari Teh tarik? false
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua Latte bernilai 44.000, tiga teh tarik bernilai 45.000, jadi hasilnya `false`, mungkin berlawanan dengan dugaan karena harga satuan Latte lebih mahal. Parameter `lain: &Pesanan` adalah pinjaman baca, sehingga `main` tetap memiliki `teh` dan bisa mencetak namanya sesudahnya. Di pemanggilan, `&teh` ditulis dengan tanda dan, karena automatic referencing hanya berlaku untuk `self`, bukan untuk parameter lain.',
      ),

      h2('5. Tiga jenis self'),
      p(
        'Rust Book menjelaskan bahwa method bisa mengambil alih `self`, meminjamnya untuk dibaca, atau meminjamnya untuk diubah, sama seperti parameter lain. Ketiganya mengikuti aturan Bab 4 apa adanya.',
      ),
      table(
        ['Parameter pertama', 'Artinya', 'Instance sesudah dipanggil', 'Dipakai untuk'],
        [
          [
            '`&self`',
            'Pinjaman baca',
            'Tetap bisa dipakai',
            'Menghitung, membaca, membuat teks, pilihan pertama',
          ],
          [
            '`&mut self`',
            'Pinjaman ubah, instance harus `mut`',
            'Tetap bisa dipakai, isinya berubah',
            'Menambah jumlah, mengganti field',
          ],
          [
            '`self`',
            'Mengambil alih kepemilikan',
            'Tidak bisa dipakai lagi',
            'Mengubah instance menjadi sesuatu yang lain, jarang dipakai',
          ],
        ],
      ),
      p(
        'Rust Book menyebut method yang mengambil alih `self` jarang dipakai, biasanya hanya saat method mengubah instance menjadi sesuatu yang lain dan pemanggil memang tidak boleh memakai instance aslinya lagi. Studi kasus di bawah memperlihatkan apa yang terjadi bila `self` dipilih tanpa alasan seperti itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Tambahkan method `diskon_member` yang mengembalikan potongan 5 persen dari subtotal, dan method `bayar` yang menerima `bool` member lalu mengembalikan jumlah yang harus dibayar. Tentukan jenis `self` untuk keduanya.',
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
                Self {
                    menu: menu.to_string(),
                    harga,
                    jumlah,
                }
            }

            fn subtotal(&self) -> u32 {
                self.harga * self.jumlah
            }

            fn diskon_member(&self) -> u32 {
                self.subtotal() * 5 / 100
            }

            fn bayar(&self, member: bool) -> u32 {
                if member {
                    self.subtotal() - self.diskon_member()
                } else {
                    self.subtotal()
                }
            }
        }

        fn main() {
            let latte = Pesanan::baru("Latte", 22_000, 2);
            println!("{} untuk member: {}", latte.menu, latte.bayar(true));
            println!("{} bukan member: {}", latte.menu, latte.bayar(false));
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
        Latte untuk member: 41800
        Latte bukan member: 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keduanya `&self`, karena hanya membaca. 44.000 dikurangi diskon 2.200 menjadi 41.800 untuk member. Perhatikan bahwa `bayar` memakai `if` sebagai expression dari sub-bab 3.3, dan setiap cabangnya memanggil method lain. Satu `latte` dipakai untuk dua pemanggilan `bayar`, karena pinjaman baca tidak mengambil apa pun darinya.',
      ),

      h2('Rangkuman'),
      ul(
        'Method ditulis di blok `impl` dan parameter pertamanya `self`. Dipanggil dengan titik, `latte.subtotal()`, dan field diambil lewat `self.harga`.',
        '`&self` untuk membaca, `&mut self` untuk mengubah, dan `self` untuk mengambil alih. Aturan ownership dan pinjam dari Bab 4 berlaku penuh.',
        'Associated function tidak punya `self` dan dipanggil dengan dua titik dua, `Pesanan::baru(...)`. `Self` adalah nama lain untuk tipe yang sedang diberi `impl`.',
        'Rust otomatis menambahkan pinjaman untuk `self` saat method dipanggil dengan titik, tetapi parameter lain tetap perlu ditulis dengan tanda dan.',
        'Mengumpulkan semua kemampuan sebuah tipe di satu blok `impl` membuat kode mudah dijelajahi, dan setiap rumus cukup ditulis sekali.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis method `selesai` yang menyusun teks penutup pesanan. Karena method itu dipanggil di akhir, saat pesanan sudah selesai, ia memilih `self`.',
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
                Self {
                    menu: menu.to_string(),
                    harga,
                    jumlah,
                }
            }

            fn selesai(self) -> String {
                let bayar = self.harga * self.jumlah;
                format!("{} x {} selesai, bayar {bayar}", self.jumlah, self.menu)
            }
        }

        fn main() {
            let latte = Pesanan::baru("Latte", 22_000, 2);
            println!("{}", latte.selesai());
            println!("{}", latte.selesai());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0382]: use of moved value: \`latte\`
          --> src/main.rs:25:20
           |
        23 |     let latte = Pesanan::baru("Latte", 22_000, 2);
           |         ----- move occurs because \`latte\` has type \`Pesanan\`, which does not implement the \`Copy\` trait
        24 |     println!("{}", latte.selesai());
           |                          --------- \`latte\` moved due to this method call
        25 |     println!("{}", latte.selesai());
           |                    ^^^^^ value used here after move
           |
        note: \`Pesanan::selesai\` takes ownership of the receiver \`self\`, which moves \`latte\`
          --> src/main.rs:16:16
           |
        16 |     fn selesai(self) -> String {
           |                ^^^^

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk perlu dicetak dua kali, satu untuk pelanggan dan satu untuk arsip, dan pemanggilan kedua ditolak. `E0382` dari Bab 4 muncul dalam bentuk baru. Label di baris 24 berbunyi `latte` moved due to this method call, dipindahkan karena pemanggilan method ini, dan `note` menunjuk tepat ke `self` di signature `selesai`. Pemanggilan dengan titik terlihat seperti meminjam, padahal di sini kepemilikan `latte` berpindah ke method.',
      ),
      p(
        '`selesai` hanya membaca field untuk menyusun teks, jadi ia tidak butuh kepemilikan. Mengganti `self` menjadi `&self` cukup untuk membuat kedua pemanggilan berjalan, dan isi badannya tidak perlu diubah sama sekali, karena `self.harga` bekerja sama untuk pinjaman maupun pemilik. Pelajarannya, `self` adalah janji bahwa instance tidak akan dipakai lagi. Pilih `self` hanya bila janji itu memang yang kamu maksud, misalnya method yang mengubah pesanan menjadi struk akhir yang tidak boleh diubah lagi. Selain itu, mulai dari `&self`.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama hampir pasti dialami di method pertamamu, yaitu memakai nama field tanpa `self`.',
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
            fn subtotal(&self) -> u32 {
                harga * jumlah
            }
        }

        fn main() {
            let latte = Pesanan {
                menu: String::from("Latte"),
                harga: 22_000,
                jumlah: 2,
            };
            println!("{} {}", latte.menu, latte.subtotal());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0425]: cannot find value \`harga\` in this scope
         --> src/main.rs:9:9
          |
        9 |         harga * jumlah
          |         ^^^^^
          |
        help: you might have meant to use the available field
          |
        9 |         self.harga * jumlah
          |         +++++

        error[E0425]: cannot find value \`jumlah\` in this scope
         --> src/main.rs:9:17
          |
        9 |         harga * jumlah
          |                 ^^^^^^
          |
        help: you might have meant to use the available field
          |
        9 |         harga * self.jumlah
          |                 +++++

        For more information about this error, try \`rustc --explain E0425\`.
        error: could not compile \`kasir\` (bin "kasir") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di beberapa bahasa, field bisa dipakai di dalam method tanpa awalan. Di Rust, field selalu diambil lewat `self`, karena `self` hanyalah parameter seperti yang lain. Compiler mengenali kebiasaan ini dan memberi saran yang tepat untuk setiap nama, tambahkan `self.` di depannya.',
      ),
      p('Error kedua terjadi saat associated function dipanggil dengan titik, seolah-olah method.'),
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
                Self {
                    menu: menu.to_string(),
                    harga,
                    jumlah,
                }
            }
        }

        fn main() {
            let latte = Pesanan::baru("Latte", 22_000, 2);
            let teh = latte.baru("Teh tarik", 15_000, 1);
            println!("{} {} {}", teh.menu, teh.harga, teh.jumlah);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0599]: no method named \`baru\` found for struct \`Pesanan\` in the current scope
          --> src/main.rs:19:21
           |
         1 | struct Pesanan {
           | -------------- method \`baru\` not found for this struct
        ...
        19 |     let teh = latte.baru("Teh tarik", 15_000, 1);
           |                     ^^^^ this is an associated function, not a method
           |
           = note: found the following associated functions; to be used as methods, functions must have a \`self\` parameter
        note: the candidate is defined in an impl for the type \`Pesanan\`
          --> src/main.rs:8:5
           |
         8 |     fn baru(menu: &str, harga: u32, jumlah: u32) -> Self {
           |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        help: use associated function syntax instead
           |
        19 -     let teh = latte.baru("Teh tarik", 15_000, 1);
        19 +     let teh = Pesanan::baru("Teh tarik", 15_000, 1);
           |

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Label tanda topi menjelaskan masalahnya dalam satu kalimat, ini associated function, bukan method. `note` pertama menambahkan aturannya, fungsi baru bisa dipakai sebagai method bila punya parameter `self`. Saran `help` mengganti `latte.` dengan `Pesanan::`. Membuat teh tarik memang tidak ada hubungannya dengan Latte yang sudah ada.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot find value` `harga` `in this scope` di dalam method',
            'Field dipakai tanpa `self.`',
            '`self.harga`',
          ],
          [
            '`this is an associated function, not a method`',
            'Fungsi tanpa `self` dipanggil dengan titik',
            '`Pesanan::baru(...)`',
          ],
          [
            '`cannot borrow` `latte` `as mutable, as it is not declared as mutable`',
            'Method `&mut self` dipanggil pada instance yang tidak `mut`',
            '`let mut latte`',
          ],
          [
            '`latte` `moved due to this method call`',
            'Method mengambil alih `self`, lalu instance dipakai lagi',
            'Ganti `self` menjadi `&self` bila method hanya membaca',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `self` untuk method yang hanya membaca',
            'Tulisannya lebih pendek daripada `&self`',
            'Instance berpindah ke method dan tidak bisa dipakai lagi',
          ],
          [
            'Memakai `&mut self` untuk semua method supaya fleksibel',
            'Method bisa mengubah bila suatu saat perlu',
            'Pemanggil harus membuat instance `mut`, dan pinjaman ubah tidak bisa berdampingan dengan pembaca lain',
          ],
          [
            'Menulis field tanpa `self.` di dalam method',
            'Kebiasaan dari bahasa lain',
            'Rust tidak mengenal field tanpa `self`, dan compiler menolak',
          ],
          [
            'Menyebar fungsi yang bekerja pada sebuah struct di luar `impl`',
            'Fungsi biasa juga bisa menerima `&Pesanan`',
            'Berjalan, tetapi kemampuan tipe itu tersebar dan sulit ditemukan',
          ],
        ],
      ),
      p(
        'Kesalahan pertama dan kedua adalah pilihan `self` yang terlalu berat. Urutan pertimbangannya sama dengan parameter teks di sub-bab 4.6. Mulai dari `&self`, naik ke `&mut self` bila method memang mengubah, dan pakai `self` hanya bila instance memang tidak boleh dipakai lagi sesudahnya.',
      ),
      callout(
        'info',
        'Method juga untuk enum',
        'Blok `impl` tidak hanya untuk struct. Rust Book menunjukkan bahwa enum, tipe di sub-bab berikutnya, juga bisa punya method dengan cara yang persis sama.',
      ),

      references(
        {
          label: 'Methods',
          href: 'https://doc.rust-lang.org/stable/book/ch05-03-method-syntax.html',
          source: 'The Rust Programming Language',
          note: 'Method, tiga jenis self, automatic referencing, associated function, dan Self',
        },
        {
          label: 'Implementations',
          href: 'https://doc.rust-lang.org/stable/reference/items/implementations.html',
          source: 'The Rust Reference',
        },
        {
          label: 'E0599',
          href: 'https://doc.rust-lang.org/error_codes/E0599.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'enum-dan-match',
    'Enum dan match',
    17,
    'Menyatakan nilai yang hanya boleh salah satu dari beberapa pilihan dengan enum, memeriksa setiap pilihan dengan match yang wajib lengkap, varian yang membawa data sendiri, pola penampung garis bawah, dan method milik enum.',
    [
      p(
        "Di Coba sendiri sub-bab 3.3, ukuran gelas disimpan sebagai `char`, `'S'`, `'M'`, atau `'L'`. Fungsi `tambahan_ukuran` memeriksa hurufnya dengan `else if`, dan kode yang tidak dikenal, seperti `'X'`, jatuh ke `else` dan mendapat tambahan 0. Tidak ada error, tidak ada warning. Waktu itu sudah dicatat bahwa salah ketik tidak akan ketahuan.",
      ),
      p(
        'Masalah sebenarnya adalah tipenya. `char` bisa berisi lebih dari seratus ribu karakter berbeda, padahal ukuran gelas Kopi Pagi hanya tiga. Rust Book menjelaskan bahwa enum memberi cara untuk menyatakan bahwa sebuah nilai adalah salah satu dari sekumpulan pilihan yang mungkin, dan tidak bisa berisi yang lain. Bersama `match`, enum membuat compiler memeriksa bahwa setiap pilihan sudah ditangani.',
      ),

      terms(
        {
          term: 'enum',
          meaning:
            'Tipe buatanmu sendiri yang nilainya pasti salah satu dari daftar pilihan yang ditulis, kependekan dari enumeration, pendaftaran. Didefinisikan dengan kata kunci `enum`, misalnya `enum Ukuran { Kecil, Sedang, Besar }`. Rust Book memberi contoh alamat IP yang selalu versi empat atau versi enam, tidak pernah keduanya sekaligus.',
        },
        {
          term: 'varian (variant)',
          meaning:
            'Satu pilihan di dalam enum, misalnya `Kecil`. Ditulis dengan nama enum dan dua titik dua, `Ukuran::Kecil`. Rust Book menjelaskan bahwa semua varian bertipe sama, yaitu tipe enum-nya, sehingga satu fungsi bisa menerima varian mana pun.',
        },
        {
          term: '`match`',
          meaning:
            'Expression yang membandingkan sebuah nilai dengan beberapa pola, lalu menjalankan kode milik pola pertama yang cocok. Rust Book mengibaratkannya dengan mesin pemilah koin, tempat setiap koin jatuh ke lubang pertama yang pas dengan ukurannya. Berbeda dengan `if`, yang diperiksa bukan hanya `bool`, melainkan nilai bertipe apa pun.',
        },
        {
          term: 'arm',
          meaning:
            'Satu cabang di dalam `match`, terdiri dari pola, tanda `=>`, dan kode yang dijalankan bila pola itu cocok. Antar arm dipisah koma. Kode di arm adalah expression, dan nilainya menjadi nilai seluruh `match`.',
        },
        {
          term: 'exhaustive',
          meaning:
            'Lengkap, mencakup setiap kemungkinan. Rust Book menegaskan bahwa `match` di Rust wajib exhaustive. Bila satu varian saja tidak punya arm, compiler menolak dengan `E0004` dan menyebut varian yang terlupa.',
        },
        {
          term: 'pola penampung `_`',
          meaning:
            'Pola garis bawah yang cocok dengan nilai apa pun tanpa menyimpannya, ditulis sebagai arm terakhir untuk menangani semua sisa pilihan sekaligus. Rust Book juga menyebut versi bernama, misalnya `lainnya`, yang cocok dengan apa pun sambil menyimpan nilainya.',
        },
      ),

      h2('1. Enum pertama dan match'),
      p('Buat project baru bernama `menu`, lalu ganti kode ukuran berupa huruf dengan enum.'),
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
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        fn tambahan_harga(ukuran: Ukuran) -> u32 {
            match ukuran {
                Ukuran::Kecil => 0,
                Ukuran::Sedang => 3_000,
                Ukuran::Besar => 5_000,
            }
        }

        fn main() {
            for ukuran in [Ukuran::Kecil, Ukuran::Sedang, Ukuran::Besar] {
                let tambahan = tambahan_harga(ukuran);
                println!("{ukuran:?}: tambah {tambahan}");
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
        error[E0382]: borrow of moved value: \`ukuran\`
          --> src/main.rs:19:20
           |
        17 |     for ukuran in [Ukuran::Kecil, Ukuran::Sedang, Ukuran::Besar] {
           |         ------ move occurs because \`ukuran\` has type \`Ukuran\`, which does not implement the \`Copy\` trait
        18 |         let tambahan = tambahan_harga(ukuran);
           |                                       ------ value moved here
        19 |         println!("{ukuran:?}: tambah {tambahan}");
           |                    ^^^^^^ value borrowed here after move
           |
        note: consider changing this parameter type in function \`tambahan_harga\` to borrow instead if owning the value isn't necessary
          --> src/main.rs:8:27
           |
         8 | fn tambahan_harga(ukuran: Ukuran) -> u32 {
           |    --------------         ^^^^^^ this parameter takes ownership of the value
           |    |
           |    in this function
        note: if \`Ukuran\` implemented \`Clone\`, you could clone the value
          --> src/main.rs:2:1
           |
         2 | enum Ukuran {
           | ^^^^^^^^^^^ consider implementing \`Clone\` for this type
        ...
        18 |         let tambahan = tambahan_harga(ukuran);
           |                                       ------ you could clone this value

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sebelum membahas enum, ada pelajaran Bab 4 yang muncul lagi. Enum buatanmu, seperti struct, tidak otomatis `Copy`. Mengirim `ukuran` ke `tambahan_harga` memindahkannya, sehingga `println!` sesudahnya tidak bisa memakainya. Pesan ini sudah kamu kenal, dan `note` pertama menyarankan perbaikan yang sama dengan sub-bab 4.6, ubah parameter menjadi pinjaman, karena fungsi ini hanya membaca ukurannya.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        fn tambahan_harga(ukuran: &Ukuran) -> u32 {
            match ukuran {
                Ukuran::Kecil => 0,
                Ukuran::Sedang => 3_000,
                Ukuran::Besar => 5_000,
            }
        }

        fn main() {
            for ukuran in [Ukuran::Kecil, Ukuran::Sedang, Ukuran::Besar] {
                let tambahan = tambahan_harga(&ukuran);
                println!("{ukuran:?}: tambah {tambahan}");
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/menu\`
        Kecil: tambah 0
        Sedang: tambah 3000
        Besar: tambah 5000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Kini bedah programnya. `enum Ukuran { Kecil, Sedang, Besar }` mendefinisikan tipe baru dengan tepat tiga kemungkinan nilai. Sebuah `Ukuran` tidak mungkin berisi apa pun selain tiga varian itu, jadi kode salah seperti `'X'` tidak bisa terjadi lagi. Setiap varian ditulis dengan nama enum di depannya, `Ukuran::Kecil`. Atribut `#[derive(Debug)]` bekerja sama seperti untuk struct, sehingga varian bisa dicetak dengan `{:?}` dan tampil sebagai namanya.",
      ),
      p(
        '`match ukuran { ... }` memeriksa nilai `ukuran` terhadap setiap arm dari atas ke bawah. Arm `Ukuran::Kecil => 0,` berarti bila nilainya `Kecil`, hasilnya 0. Begitu satu arm cocok, kodenya dijalankan dan arm lain tidak diperiksa lagi, persis seperti `else if` di sub-bab 3.3. Seperti `if`, `match` adalah expression, jadi nilainya menjadi nilai kembalian fungsi. Walaupun yang dicocokkan adalah pinjaman `&Ukuran`, pola tetap ditulis `Ukuran::Kecil`, karena Rust otomatis mengikuti pinjaman saat mencocokkan pola.',
      ),

      h2('2. match wajib lengkap'),
      p(
        'Perbedaan terbesar antara `match` dan rangkaian `else if` adalah satu aturan. Rust Book menjelaskan bahwa pola di `match` harus mencakup semua kemungkinan. Bila satu varian terlewat, program tidak di-compile. Studi kasus di bawah memperlihatkan betapa berharganya aturan ini saat menu berubah.',
      ),
      p(
        'Kadang kamu memang hanya peduli pada satu atau dua varian, dan sisanya diperlakukan sama. Untuk itu ada pola penampung, garis bawah, yang cocok dengan apa pun.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        fn nama_gelas(ukuran: &Ukuran) -> &str {
            match ukuran {
                Ukuran::Besar => "gelas 16 oz",
                _ => "gelas 12 oz",
            }
        }

        fn main() {
            for ukuran in [Ukuran::Kecil, Ukuran::Sedang, Ukuran::Besar] {
                println!("{ukuran:?} memakai {}", nama_gelas(&ukuran));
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
        Kecil memakai gelas 12 oz
        Sedang memakai gelas 12 oz
        Besar memakai gelas 16 oz
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya ukuran besar yang memakai gelas 16 oz, dan semua ukuran lain memakai gelas 12 oz. Arm `_ =>` menampung semua sisa, sehingga `match` tetap lengkap. Rust Book mengingatkan bahwa arm penampung harus ditulis paling akhir, karena pola diperiksa berurutan. Arm sesudahnya tidak akan pernah dijalankan, dan compiler memberi warning untuk itu. Pakai penampung dengan hemat, karena ia juga menampung varian baru yang ditambahkan kelak tanpa peringatan apa pun.',
      ),

      h2('3. Varian yang membawa data'),
      p(
        'Varian enum bisa membawa data sendiri, dan setiap varian boleh membawa data yang berbeda. Rust Book menyebut ini keunggulan enum dibandingkan struct. Cara bayar di Kopi Pagi adalah contoh yang pas. Bayar tunai membawa jumlah uang yang diterima, QRIS tidak membawa apa pun, dan kartu debit membawa nama banknya.',
      ),
      code(
        'rust',
        `
        enum Pembayaran {
            Tunai(u32),
            Qris,
            Debit(String),
        }

        fn proses(pembayaran: Pembayaran, total: u32) {
            match pembayaran {
                Pembayaran::Tunai(uang) => {
                    println!("Tunai {uang}, kembalian {}", uang - total);
                }
                Pembayaran::Qris => println!("Tunjukkan kode QRIS untuk {total}"),
                Pembayaran::Debit(bank) => println!("Gesek kartu debit {bank} sebesar {total}"),
            }
        }

        fn main() {
            proses(Pembayaran::Tunai(100_000), 64_000);
            proses(Pembayaran::Qris, 64_000);
            proses(Pembayaran::Debit(String::from("BRI")), 64_000);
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
        Tunai 100000, kembalian 36000
        Tunjukkan kode QRIS untuk 64000
        Gesek kartu debit BRI sebesar 64000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Tunai(u32)` berarti varian `Tunai` membawa satu `u32`. Rust Book menjelaskan bahwa nama varian sekaligus menjadi fungsi pembuat, jadi `Pembayaran::Tunai(100_000)` membuat nilai `Pembayaran` yang membawa 100.000. Ketiga nilai di `main` berbeda bentuknya, tetapi semuanya bertipe `Pembayaran`, sehingga satu fungsi `proses` bisa menerima ketiganya.',
      ),
      p(
        'Di `match`, pola `Pembayaran::Tunai(uang)` tidak hanya mencocokkan varian, tetapi juga mengeluarkan data di dalamnya ke variabel `uang`. Rust Book menyebut ini pola yang mengikat nilai. Variabel `uang` hanya ada di arm itu, dan isinya 100.000. Pola `Pembayaran::Debit(bank)` mengeluarkan `String` nama bank dengan cara yang sama. Arm pertama memakai kurung kurawal, bentuk yang dipakai bila kode sebuah arm lebih dari satu baris, dan koma sesudahnya boleh dihilangkan.',
      ),
      p(
        'Dengan struct dari sub-bab 5.1, kamu harus membuat struct berisi jenis pembayaran dan semua kemungkinan datanya, lalu mengingat field mana yang berlaku untuk jenis mana. Dengan enum, data hanya ada untuk varian yang memang membutuhkannya. Uang tunai tidak mungkin terbaca di pembayaran QRIS, karena varian itu tidak punya tempat untuknya.',
      ),

      h2('4. Method milik enum'),
      p(
        'Rust Book menunjukkan bahwa enum juga bisa punya blok `impl`, sama seperti struct. Kemampuan sebuah ukuran sebaiknya melekat pada `Ukuran` sendiri.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        impl Ukuran {
            fn tambahan_harga(&self) -> u32 {
                match self {
                    Ukuran::Kecil => 0,
                    Ukuran::Sedang => 3_000,
                    Ukuran::Besar => 5_000,
                }
            }

            fn mililiter(&self) -> u32 {
                match self {
                    Ukuran::Kecil => 240,
                    Ukuran::Sedang => 360,
                    Ukuran::Besar => 480,
                }
            }
        }

        fn main() {
            for pilihan in [Ukuran::Kecil, Ukuran::Sedang, Ukuran::Besar] {
                let harga = 22_000 + pilihan.tambahan_harga();
                let ml = pilihan.mililiter();
                println!("Latte {pilihan:?}, {ml} ml, harga {harga}");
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/menu\`
        Latte Kecil, 240 ml, harga 22000
        Latte Sedang, 360 ml, harga 25000
        Latte Besar, 480 ml, harga 27000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di dalam method, yang dicocokkan adalah `self`, varian tempat method itu dipanggil. `pilihan.tambahan_harga()` membaca tambahan untuk ukuran itu, dan `pilihan.mililiter()` membaca volumenya. Semua yang bergantung pada ukuran kini ada di satu blok `impl Ukuran`. Bila nanti ukuran baru ditambahkan, compiler akan menunjuk kedua `match` ini sekaligus, karena keduanya menjadi tidak lengkap.',
      ),

      h2('Coba sendiri'),
      p(
        'Tambahkan varian `Kartu` ke `Pembayaran` yang membawa dua data, nama bank dan biaya administrasi dalam rupiah, ditulis `Kartu(String, u32)`. Ubah `proses` supaya mencetak total ditambah biaya itu. Tebak apa yang terjadi bila kamu menambahkan varian tanpa mengubah `match`, lalu buktikan.',
      ),
      p(
        'Jawabannya, compiler menolak dengan `E0004`, non-exhaustive patterns, dan menyebut pola `Pembayaran::Kartu(_, _)` yang belum tercakup. Garis bawah di dalam kurung berarti "data apa pun". Setelah arm untuk `Kartu` ditambahkan, misalnya `Pembayaran::Kartu(bank, biaya) => println!("Kartu {bank}, total {}", total + biaya),`, program kembali ter-compile, dan kartu BCA dengan biaya 2.500 untuk pesanan 64.000 tercetak dengan total 66500. Aturan inilah yang diperlihatkan studi kasus berikut dengan contoh nyata.',
      ),

      h2('Rangkuman'),
      ul(
        'Enum menyatakan bahwa sebuah nilai pasti salah satu dari daftar varian yang ditulis, seperti `Ukuran::Kecil`, dan tidak bisa berisi apa pun di luar daftar itu.',
        '`match` membandingkan nilai dengan setiap arm berurutan dan menjalankan arm pertama yang cocok. Ia expression, jadi bisa menghasilkan nilai.',
        '`match` wajib exhaustive. Varian yang terlewat membuat compiler menolak dengan `E0004`. Pola `_` menampung semua sisa dan harus ditulis paling akhir.',
        'Varian boleh membawa data berbeda-beda, seperti `Tunai(u32)` dan `Debit(String)`, dan pola seperti `Pembayaran::Tunai(uang)` mengeluarkan data itu ke variabel.',
        'Enum bisa punya method di blok `impl`, dan enum buatanmu tidak otomatis `Copy`, jadi pinjamkan dengan `&` bila hanya dibaca.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menambahkan ukuran baru, Jumbo, dengan tambahan 7.000. Di program lama yang memakai `char`, Dimas memutuskan kode J untuk Jumbo, lalu lupa memperbarui fungsinya.',
      ),
      code(
        'rust',
        `
        fn tambahan_harga(kode: char) -> u32 {
            if kode == 'L' {
                5_000
            } else if kode == 'M' {
                3_000
            } else {
                0
            }
        }

        fn main() {
            println!("Jumbo: tambah {}", tambahan_harga('J'));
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
        Jumbo: tambah 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap Latte Jumbo terjual dengan harga Latte kecil. Program berjalan normal, karena bagi compiler, huruf J hanyalah satu dari sekian banyak `char` yang jatuh ke `else`. Kesalahan ini baru ketahuan saat Bu Rina menghitung uang di akhir minggu. Di program yang memakai enum, Dimas menambahkan varian `Jumbo` ke definisi, dan melupakan fungsinya dengan cara yang persis sama.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
            Jumbo,
        }

        fn tambahan_harga(ukuran: &Ukuran) -> u32 {
            match ukuran {
                Ukuran::Kecil => 0,
                Ukuran::Sedang => 3_000,
                Ukuran::Besar => 5_000,
            }
        }

        fn main() {
            let ukuran = Ukuran::Jumbo;
            let tambahan = tambahan_harga(&ukuran);
            println!("{ukuran:?}: tambah {tambahan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0004]: non-exhaustive patterns: \`&Ukuran::Jumbo\` not covered
          --> src/main.rs:10:11
           |
        10 |     match ukuran {
           |           ^^^^^^ pattern \`&Ukuran::Jumbo\` not covered
           |
        note: \`Ukuran\` defined here
          --> src/main.rs:2:6
           |
         2 | enum Ukuran {
           |      ^^^^^^
        ...
         6 |     Jumbo,
           |     ----- not covered
           = note: the matched value is of type \`&Ukuran\`
        help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
           |
        13 ~         Ukuran::Besar => 5_000,
        14 ~         &Ukuran::Jumbo => todo!(),
           |

        For more information about this error, try \`rustc --explain E0004\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kesalahan yang sama kini tidak bisa lolos. Compiler menyebut varian yang terlupa, `Jumbo`, menunjuk `match` yang tidak lengkap, dan bahkan menandai baris definisi `Jumbo` di enum dengan label not covered. Tanda dan di depan `Ukuran::Jumbo` muncul karena yang dicocokkan adalah pinjaman, dan arm yang ditulis tanpa tanda dan tetap diterima. Saran `help` mengisi kodenya dengan `todo!()`, macro yang membuat program panic bila arm itu dijalankan. Itu tempat penanda sementara, bukan perbaikan, jadi ganti dengan angka sebenarnya.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
            Jumbo,
        }

        fn tambahan_harga(ukuran: &Ukuran) -> u32 {
            match ukuran {
                Ukuran::Kecil => 0,
                Ukuran::Sedang => 3_000,
                Ukuran::Besar => 5_000,
                Ukuran::Jumbo => 7_000,
            }
        }

        fn main() {
            for ukuran in [Ukuran::Kecil, Ukuran::Sedang, Ukuran::Besar, Ukuran::Jumbo] {
                let tambahan = tambahan_harga(&ukuran);
                println!("{ukuran:?}: tambah {tambahan}");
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
        Kecil: tambah 0
        Sedang: tambah 3000
        Besar: tambah 5000
        Jumbo: tambah 7000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di program yang lebih besar, satu enum bisa diperiksa di puluhan `match` yang tersebar. Menambahkan satu varian membuat compiler mendaftar setiap tempat yang perlu diperbarui, tidak ada yang terlewat. Inilah alasan developer Rust sering menghindari pola `_` untuk enum yang mungkin bertambah. Penampung menyerap varian baru dengan diam-diam, persis seperti `else` di versi `char`.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat mencoba membandingkan dua nilai enum dengan `==`.'),
      code(
        'rust',
        `
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        fn main() {
            let ukuran = Ukuran::Besar;
            if ukuran == Ukuran::Besar {
                println!("Pakai gelas besar");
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
        error[E0369]: binary operation \`==\` cannot be applied to type \`Ukuran\`
         --> src/main.rs:9:15
          |
        9 |     if ukuran == Ukuran::Besar {
          |        ------ ^^ ------------- Ukuran
          |        |
          |        Ukuran
          |
        note: an implementation of \`PartialEq\` might be missing for \`Ukuran\`
         --> src/main.rs:1:1
          |
        1 | enum Ukuran {
          | ^^^^^^^^^^^ must implement \`PartialEq\`
        help: consider annotating \`Ukuran\` with \`#[derive(PartialEq)]\`
          |
        1 + #[derive(PartialEq)]
        2 | enum Ukuran {
          |

        For more information about this error, try \`rustc --explain E0369\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Seperti mencetak dengan `{:?}`, membandingkan dengan `==` juga kemampuan yang harus diminta. Saran `help` menambahkan `#[derive(PartialEq)]`, dan itu memang bekerja. Tetapi pikirkan dulu apakah `==` yang kamu butuhkan. Untuk memilih tindakan berdasarkan varian, `match` biasanya lebih baik, karena ia memaksa setiap varian ditangani, sedangkan `==` hanya memeriksa satu.',
      ),
      p(
        'Error kedua muncul saat varian ditulis tanpa nama enum di depannya, misalnya `let ukuran = Besar;`. Compiler menolak dengan `cannot find value` `Besar` `in this scope`, dan `help` menyarankan `use crate::Ukuran::Besar;`, cara mengimpor varian langsung ke scope. Saran itu benar, tetapi tulisan lengkap `Ukuran::Besar` lebih umum dipakai, karena pembaca langsung tahu enum mana yang dimaksud.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`non-exhaustive patterns:` `Ukuran::Jumbo` `not covered`',
            'Satu varian tidak punya arm',
            'Tambahkan arm untuk varian itu dengan nilai sebenarnya, bukan `todo!()`',
          ],
          [
            '`binary operation` `==` `cannot be applied to type` `Ukuran`',
            'Enum dibandingkan tanpa `PartialEq`',
            'Pakai `match`, atau tambahkan `#[derive(PartialEq)]`',
          ],
          [
            '`cannot find value` `Besar` `in this scope`',
            'Varian ditulis tanpa nama enum',
            '`Ukuran::Besar`',
          ],
          [
            '`cannot subtract` `{integer}` `from` `Pembayaran`',
            'Enum dipakai seperti angka padahal datanya ada di dalam varian',
            'Keluarkan datanya dengan `match`, misalnya `Pembayaran::Tunai(uang) => uang - total`',
          ],
          [
            '`borrow of moved value` sesudah mengirim enum ke fungsi',
            'Enum buatanmu tidak `Copy`',
            'Pinjamkan dengan `&ukuran` dan parameter `&Ukuran`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan pilihan terbatas sebagai teks atau huruf',
            'Teks mudah dicetak dan dibandingkan',
            'Nilai salah ketik diterima tanpa protes dan diam-diam jatuh ke cabang lain',
          ],
          [
            'Selalu menambahkan `_ =>` di setiap `match`',
            'Supaya compiler tidak protes',
            'Varian baru diam-diam ditangani penampung, dan pemeriksaan lengkap hilang',
          ],
          [
            'Menerima `todo!()` dari saran `help` dan lupa menggantinya',
            'Program kembali ter-compile',
            '`todo!()` membuat program panic saat arm itu dijalankan',
          ],
          [
            'Membuat struct dengan field yang hanya berlaku untuk jenis tertentu',
            'Struct sudah dikenal dari sub-bab 5.1',
            'Field yang tidak berlaku tetap harus diisi. Varian enum dengan data lebih tepat',
          ],
        ],
      ),
      p(
        'Kesalahan kedua menghapus manfaat terbesar enum. Pola `_` cocok untuk nilai yang memang tidak terbatas, seperti angka atau teks, dan untuk kasus yang memang sengaja diperlakukan sama. Untuk enum buatanmu sendiri, tulis setiap varian, supaya compiler bisa mengingatkanmu saat daftarnya berubah.',
      ),
      callout(
        'info',
        'Enum yang sudah kamu pakai tanpa sadar',
        'Sub-bab 3.5 memakai `match` atas hasil `parse`, dengan arm `Ok(angka)` dan `Err(_)`. `Result` adalah enum dari standard library dengan dua varian yang membawa data. Sub-bab berikutnya membahas enum standard library lain yang sangat sering dipakai, `Option`.',
      ),

      references(
        {
          label: 'Defining an Enum',
          href: 'https://doc.rust-lang.org/stable/book/ch06-01-defining-an-enum.html',
          source: 'The Rust Programming Language',
          note: 'Varian, varian yang membawa data, dan method milik enum',
        },
        {
          label: 'The match Control Flow Construct',
          href: 'https://doc.rust-lang.org/stable/book/ch06-02-match.html',
          source: 'The Rust Programming Language',
          note: 'Arm, pola yang mengikat nilai, match yang wajib lengkap, dan pola penampung',
        },
        {
          label: 'Enumerations',
          href: 'https://doc.rust-lang.org/stable/reference/items/enumerations.html',
          source: 'The Rust Reference',
        },
        {
          label: 'E0004',
          href: 'https://doc.rust-lang.org/error_codes/E0004.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'option',
    'Option, Nilai yang Mungkin Tidak Ada',
    14,
    'Kenapa Rust tidak punya null, enum Option dengan varian Some dan None, fungsi yang mengembalikan Option saat hasilnya bisa tidak ditemukan, method standard library seperti checked_sub dan get, serta unwrap, expect, dan unwrap_or beserta risikonya.',
    [
      p(
        'Kasir mengetik kode menu, dan program mencari harganya. Untuk kode LT, harganya 22.000. Untuk kode XX, tidak ada menu dengan kode itu. Apa yang seharusnya dikembalikan fungsi pencari harga? Angka 0 terdengar masuk akal, sampai seseorang memesan tiga menu berkode salah dan struknya mencetak total 0 tanpa keluhan, sama seperti ukuran X di sub-bab 3.3.',
      ),
      p(
        'Banyak bahasa menjawab pertanyaan ini dengan null, nilai khusus yang berarti "tidak ada nilai". Rust sengaja tidak memilikinya. Rust Book menjelaskan alasannya, lalu memperkenalkan enum dari standard library yang menggantikannya, `Option`. Sub-bab ini juga menepati janji sub-bab 2.2, yaitu method `checked_*` yang mengembalikan `None` saat overflow.',
      ),

      terms(
        {
          term: 'null',
          meaning:
            'Nilai khusus di banyak bahasa yang berarti "tidak ada nilai di sini". Rust Book mengutip Tony Hoare, penciptanya, yang menyebut null sebagai kesalahan miliaran dolar, karena memakai null seolah-olah nilai sungguhan menyebabkan error, celah keamanan, dan program yang mogok tak terhitung jumlahnya. Rust tidak punya null.',
        },
        {
          term: '`Option<T>`',
          meaning:
            'Enum dari standard library untuk nilai yang mungkin ada dan mungkin tidak. Rust Book menuliskan definisinya, `enum Option<T> { None, Some(T) }`. `Option<u32>` berarti "mungkin ada sebuah `u32`". Tulisan `<T>` adalah generic, tempat tipe isinya, dan dibahas di Rust Menengah.',
        },
        {
          term: '`Some` dan `None`',
          meaning:
            'Dua varian `Option`. `Some(22_000)` berarti ada nilai, yaitu 22.000. `None` berarti tidak ada nilai. Rust Book menjelaskan bahwa keduanya begitu sering dipakai sehingga sudah tersedia di setiap program tanpa perlu ditulis `Option::Some`.',
        },
        {
          term: 'prelude',
          meaning:
            'Sekumpulan nama dari standard library yang otomatis tersedia di setiap program Rust tanpa perlu `use`. `Option`, `Some`, `None`, `String`, dan `Result` termasuk di dalamnya, itulah sebabnya kamu bisa langsung memakainya.',
        },
        {
          term: '`unwrap` dan `expect`',
          meaning:
            'Method yang mengeluarkan nilai dari `Some`, dan menghentikan program dengan panic bila isinya `None`. `expect` sama dengan `unwrap`, tetapi dengan pesan buatanmu sendiri, seperti `expect` pada `Result` di sub-bab 2.6.',
        },
        {
          term: '`unwrap_or`',
          meaning:
            'Method yang mengeluarkan nilai dari `Some`, atau mengembalikan nilai cadangan yang kamu tentukan bila isinya `None`, misalnya `harga.unwrap_or(0)`. Tidak pernah panic, tetapi nilai cadangan bisa menyembunyikan masalah bila dipilih sembarangan.',
        },
      ),

      h2('1. Fungsi yang mungkin tidak menemukan'),
      p(
        'Buat project baru bernama `cari`, lalu tulis pencari harga yang jujur tentang kemungkinan gagal.',
      ),
      code(
        'text',
        `
        $ cargo new cari
            Creating binary (application) \`cari\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd cari
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            match kode {
                "LT" => Some(22_000),
                "KS" => Some(18_000),
                "CR" => Some(20_000),
                _ => None,
            }
        }

        fn main() {
            for kode in ["LT", "CR", "XX"] {
                match cari_harga(kode) {
                    Some(harga) => println!("{kode}: {harga}"),
                    None => println!("{kode}: kode menu tidak dikenal"),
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
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/cari\`
        LT: 22000
        CR: 20000
        XX: kode menu tidak dikenal
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tipe hasil `Option<u32>` adalah pengumuman di signature. Fungsi ini mungkin mengembalikan harga, mungkin tidak. Di dalamnya, `match` mencocokkan teks kode dengan pola teks literal, sesuatu yang belum kamu lihat di sub-bab 5.3. `match` tidak hanya untuk enum, tetapi juga untuk teks, angka, dan `char`. Karena jumlah teks yang mungkin tidak terbatas, arm penampung `_ => None` wajib ada, dan di sinilah penampung memang pada tempatnya.',
      ),
      p(
        'Di `main`, hasilnya dibongkar dengan `match` juga. Pola `Some(harga)` mengeluarkan angka di dalam `Some`, persis seperti `Pembayaran::Tunai(uang)` di sub-bab 5.3, karena `Option` memang enum biasa. Arm `None` menangani kode yang tidak dikenal dengan pesan yang jelas, bukan dengan angka 0 yang menyesatkan.',
      ),

      h2('2. Option bukan angka'),
      p(
        'Kenapa ini lebih baik daripada null? Rust Book menjawab dengan satu kalimat. Karena `Option<u32>` dan `u32` adalah tipe yang berbeda, compiler tidak akan membiarkanmu memakai `Option<u32>` seolah-olah pasti berisi angka.',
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

        fn main() {
            let harga = cari_harga("LT");
            let total = harga * 2;
            println!("{total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
        error[E0369]: cannot multiply \`Option<u32>\` by \`{integer}\`
          --> src/main.rs:10:23
           |
        10 |     let total = harga * 2;
           |                 ----- ^ - {integer}
           |                 |
           |                 Option<u32>
           |
        note: \`Option<u32>\` does not implement \`Mul<{integer}>\`
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/option.rs:598:0
           |
           = note: \`Option<u32>\` is defined in another crate

        For more information about this error, try \`rustc --explain E0369\`.
        error: could not compile \`cari\` (bin "cari") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kita tahu kode LT pasti ditemukan, tetapi tipe `harga` tetap `Option<u32>`, dan `Option` tidak bisa dikalikan. Rust Book menjelaskan bahwa inilah inti keamanannya. Di bahasa dengan null, kesalahan paling umum adalah menganggap sesuatu bukan null padahal null. Di Rust, setiap nilai yang mungkin kosong ditandai `Option` di tipenya, dan kamu harus mengeluarkan nilainya dulu sebelum bisa memakainya. Sebaliknya, nilai yang tipenya bukan `Option` dijamin selalu ada, dan kamu tidak perlu memeriksanya.',
      ),

      h2('3. Option dari standard library'),
      p(
        'Banyak method standard library mengembalikan `Option` untuk pekerjaan yang bisa gagal. Sub-bab 2.2 menjanjikan salah satunya, `checked_sub`, pengurangan yang mengembalikan `None` alih-alih overflow.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_cup: u32 = 3;
            for pesanan in [2, 5] {
                match stok_cup.checked_sub(pesanan) {
                    Some(sisa) => println!("Pesan {pesanan}: sisa stok {sisa}"),
                    None => println!("Pesan {pesanan}: stok tidak cukup, hanya ada {stok_cup}"),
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
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cari\`
        Pesan 2: sisa stok 1
        Pesan 5: stok tidak cukup, hanya ada 3
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '3 dikurangi 2 berhasil, jadi hasilnya `Some(1)`. 3 dikurangi 5 tidak muat di `u32`, jadi hasilnya `None`, bukan panic seperti `-` biasa di mode debug, bukan juga angka berputar seperti di mode release. `checked_sub` memaksa pemanggilnya memutuskan apa yang terjadi saat stok tidak cukup, karena `Option` tidak bisa dipakai sebelum dibongkar. Bandingkan dengan `saturating_sub` di sub-bab 2.2, yang diam-diam mengembalikan 0.',
      ),
      p(
        'Method lain yang sangat berguna adalah `get` pada array dan slice. Sub-bab 2.4 dan 2.6 memperlihatkan bahwa index di luar batas menyebabkan panic. `get` mengambil elemen dengan cara yang tidak pernah panic.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            println!("{:?}", penjualan.get(6));
            println!("{:?}", penjualan.get(7));
            let kosong: Option<u32> = None;
            println!("{}", kosong.unwrap_or(0));
            println!("{}", Some(5).is_some());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cari\`
        Some(92)
        None
        0
        true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`penjualan.get(6)` mengembalikan `Some(92)`, elemen ketujuh. `penjualan.get(7)` mengembalikan `None`, karena index 7 tidak ada, dan program tetap berjalan. Untuk index yang datang dari ketikan kasir, seperti sub-bab 2.6, `get` adalah pilihan yang lebih aman daripada kurung siku. Dua baris terakhir memperlihatkan dua method lain. `unwrap_or(0)` mengeluarkan isi `Some`, atau 0 bila `None`. `is_some` hanya bertanya apakah ada isinya, dan menghasilkan `bool`.',
      ),
      table(
        ['Pekerjaan', 'Versi yang bisa panic', 'Versi yang mengembalikan Option'],
        [
          ['Mengurangi angka', '`stok - pesanan`', '`stok.checked_sub(pesanan)`'],
          ['Mengambil elemen', '`penjualan[i]`', '`penjualan.get(i)`'],
          ['Menambah angka', '`total + biaya`', '`total.checked_add(biaya)`'],
        ],
      ),

      h2('4. unwrap, expect, dan unwrap_or'),
      p(
        'Membongkar `Option` dengan `match` setiap kali terasa panjang. Standard library menyediakan jalan pintas, dan masing-masing punya harga.',
      ),
      table(
        ['Method', 'Bila `Some(x)`', 'Bila `None`', 'Kapan masuk akal'],
        [
          [
            '`unwrap()`',
            'Mengembalikan `x`',
            'Panic dengan pesan umum',
            'Hampir tidak pernah di program yang dipakai orang lain',
          ],
          [
            '`expect("pesan")`',
            'Mengembalikan `x`',
            'Panic dengan pesanmu',
            'Bila `None` berarti ada bug, dan pesannya menjelaskan bug itu',
          ],
          [
            '`unwrap_or(cadangan)`',
            'Mengembalikan `x`',
            'Mengembalikan `cadangan`',
            'Bila ada nilai cadangan yang benar-benar masuk akal',
          ],
          [
            '`match`',
            'Arm `Some(x)`',
            'Arm `None`',
            'Bila kedua kemungkinan perlu ditangani dengan cara berbeda',
          ],
        ],
      ),
      p(
        'Rust Book mengakui bahwa `Option` punya banyak method dan menyarankan membiasakan diri dengannya. Sub-bab berikutnya menambahkan dua bentuk yang lebih ringkas dari `match`, yaitu `if let` dan `let else`. Untuk sekarang, perhatikan apa yang terjadi bila `unwrap` dipakai pada nilai yang ternyata `None`, di studi kasus di bawah.',
      ),

      h2('Coba sendiri'),
      p(
        'Selesaikan masalah kode ukuran dari sub-bab 3.3 dengan alat bab ini. Tulis fungsi `ukuran_dari_kode` yang menerima `char` dan mengembalikan `Option<Ukuran>`, dengan huruf kecil diterima juga, dan kode yang tidak dikenal menghasilkan `None`.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        fn ukuran_dari_kode(kode: char) -> Option<Ukuran> {
            match kode.to_ascii_uppercase() {
                'S' => Some(Ukuran::Kecil),
                'M' => Some(Ukuran::Sedang),
                'L' => Some(Ukuran::Besar),
                _ => None,
            }
        }

        fn main() {
            for kode in ['s', 'M', 'L', 'X'] {
                match ukuran_dari_kode(kode) {
                    Some(ukuran) => println!("{kode} berarti {ukuran:?}"),
                    None => println!("{kode} bukan kode ukuran"),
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
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/cari\`
        s berarti Kecil
        M berarti Sedang
        L berarti Besar
        X bukan kode ukuran
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kode X kini menghasilkan `None` dan pesan yang jelas, bukan tambahan 0 diam-diam seperti di sub-bab 3.3. Fungsi ini menggabungkan tiga hal yang sudah kamu pelajari. `to_ascii_uppercase` dari sub-bab 2.3 menyamakan huruf, `match` atas `char` memilih varian, dan `Option` menyatakan bahwa tidak setiap huruf adalah kode ukuran. Batas antara teks bebas dari dunia luar dan tipe `Ukuran` yang pasti benar kini ada di satu fungsi. Sesudah melewatinya, sisa program tidak perlu memeriksa apa pun lagi.',
      ),

      h2('Rangkuman'),
      ul(
        'Rust tidak punya null. Nilai yang mungkin tidak ada dinyatakan dengan `Option<T>`, enum dengan varian `Some(T)` dan `None`, yang tersedia di setiap program lewat prelude.',
        'Fungsi yang mungkin tidak menemukan hasil mengembalikan `Option`, dan `match` dengan arm `Some(x)` dan `None` membongkarnya.',
        '`Option<u32>` bukan `u32`. Compiler menolak memakainya sebagai angka sebelum isinya dikeluarkan, sehingga kasus kosong tidak bisa terlupa.',
        'Standard library mengembalikan `Option` untuk pekerjaan yang bisa gagal, seperti `checked_sub` dan `get`, sebagai pengganti versi yang bisa panic.',
        '`unwrap` dan `expect` panic bila isinya `None`, `unwrap_or` memakai nilai cadangan. Pakai `match` bila kedua kemungkinan perlu ditangani berbeda.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas sudah memakai `cari_harga`, tetapi merasa `match` terlalu panjang untuk setiap pemanggilan. Ia menemukan `unwrap` dan memakainya di mana-mana, karena kode menu yang dipakai di program selalu benar.',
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

        fn main() {
            println!("{}", cari_harga("LT").unwrap());
            println!("{}", cari_harga("lt").unwrap());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cari\`
        22000

        thread 'main' (119) panicked at src/main.rs:11:37:
        called \`Option::unwrap()\` on a \`None\` value
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kode lt berhuruf kecil, yang di dunia nyata datang dari ketikan kasir, tidak ditemukan, dan `unwrap` menghentikan program. Pesannya, called `Option::unwrap()` on a `None` value, menjelaskan apa yang terjadi tetapi tidak menjelaskan kenapa, dan seluruh pesanan hilang seperti panic di sub-bab 2.6. Dimas telah menukar pemeriksaan yang dijamin compiler dengan anggapan bahwa kodenya selalu benar, padahal `Option` diciptakan justru supaya anggapan seperti itu tidak perlu dibuat.',
      ),
      p(
        'Perbaikannya ada di dua tempat. Di sisi data, kode bisa disamakan dulu dengan `to_uppercase()` sebelum dicari, sehingga lt dan LT diperlakukan sama. Di sisi pemanggil, kasus `None` ditangani dengan `match` seperti di bagian 1, sehingga kode yang memang salah menghasilkan pesan untuk kasir, bukan panic. Sisakan `unwrap` hanya untuk nilai yang benar-benar dijamin ada oleh logika program, dan untuk kasus itu, `expect` dengan pesan yang menjelaskan alasannya lebih baik. Sub-bab 5.5 menunjukkan cara menulis penanganan `None` dengan lebih ringkas daripada `match`.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul saat fungsi bertipe hasil `Option` lupa membungkus nilainya dengan `Some`.',
      ),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            if kode == "LT" { 22_000 } else { None }
        }

        fn main() {
            println!("{:?}", cari_harga("LT"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
        error[E0308]: mismatched types
         --> src/main.rs:2:23
          |
        1 | fn cari_harga(kode: &str) -> Option<u32> {
          |                              ----------- expected \`Option<u32>\` because of return type
        2 |     if kode == "LT" { 22_000 } else { None }
          |                       ^^^^^^ expected \`Option<u32>\`, found integer
          |
          = note: expected enum \`Option<u32>\`
                     found type \`{integer}\`
        help: try wrapping the expression in \`Some\`
          |
        2 |     if kode == "LT" { Some(22_000) } else { None }
          |                       +++++      +

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`cari\` (bin "cari") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Arah sebaliknya dari error di bagian 2 juga ditolak. Angka tidak otomatis menjadi `Option`, sama seperti `Option` tidak otomatis menjadi angka. Saran `help` membungkusnya dengan `Some`, dan kali ini sarannya tepat.',
      ),
      p('Error kedua muncul saat `None` ditulis tanpa petunjuk tipe isinya.'),
      code(
        'rust',
        `
        fn main() {
            let harga = None;
            println!("{harga:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
        error[E0282]: type annotations needed for \`Option<_>\`
         --> src/main.rs:2:9
          |
        2 |     let harga = None;
          |         ^^^^^   ---- type must be known at this point
          |
        help: consider giving \`harga\` an explicit type, where the type for type parameter \`T\` is specified
          |
        2 |     let harga: Option<T> = None;
          |              +++++++++++

        For more information about this error, try \`rustc --explain E0282\`.
        error: could not compile \`cari\` (bin "cari") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book menjelaskan bahwa dari `Some(5)` compiler bisa menebak tipenya, tetapi dari `None` saja tidak, karena tidak ada isi yang bisa dilihat. Saran `help` menulis `Option<T>`, dan T harus kamu ganti dengan tipe sebenarnya, misalnya `let harga: Option<u32> = None;`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot multiply` `Option<u32>` `by` `{integer}`',
            '`Option` dipakai sebagai angka',
            'Keluarkan isinya dulu dengan `match`, `unwrap_or`, atau `if let`',
          ],
          [
            '`expected` `Option<u32>`, `found integer`',
            'Nilai kembalian tidak dibungkus `Some`',
            '`Some(22_000)`',
          ],
          [
            '`type annotations needed for` `Option<_>`',
            '`None` tanpa petunjuk tipe isinya',
            '`let harga: Option<u32> = None;`',
          ],
          [
            '`non-exhaustive patterns:` `None` `not covered`',
            '`match` atas `Option` hanya punya arm `Some`',
            'Tambahkan arm `None`',
          ],
          [
            '`called` `Option::unwrap()` `on a` `None` `value`',
            '`unwrap` dipakai pada nilai yang ternyata kosong',
            'Tangani `None` dengan `match` atau `unwrap_or`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengembalikan 0 atau teks kosong untuk "tidak ditemukan"',
            'Tidak perlu belajar `Option`',
            'Nilai itu terlihat sah dan diam-diam ikut dihitung, seperti total 0 untuk kode salah',
          ],
          [
            'Memakai `unwrap` di mana-mana',
            'Lebih pendek daripada `match`',
            'Setiap `unwrap` adalah titik panic yang menunggu data tak terduga',
          ],
          [
            'Memilih `unwrap_or(0)` tanpa berpikir',
            'Programnya tidak pernah panic',
            'Nilai cadangan bisa menyembunyikan kesalahan, persis seperti mengembalikan 0',
          ],
          [
            'Memakai kurung siku untuk index dari ketikan pengguna',
            'Begitu cara mengambil elemen sejak Bab 2',
            'Index di luar batas membuat panic. `get` mengembalikan `None`',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah kebiasaan dari bahasa dengan null yang paling perlu ditinggalkan. Saat sebuah fungsi mungkin tidak punya jawaban, katakan itu di tipenya dengan `Option`. Pemanggil yang membaca signature langsung tahu ada kemungkinan kosong, dan compiler memastikan kemungkinan itu ditangani.',
      ),
      callout(
        'info',
        'Option dan Result bersaudara',
        '`Option` menyatakan nilai yang mungkin tidak ada. `Result` dari sub-bab 2.6 menyatakan pekerjaan yang mungkin gagal, dengan keterangan kegagalannya di varian `Err`. Keduanya enum, keduanya dibongkar dengan cara yang sama, dan keduanya punya `unwrap` dan `expect`. Rust Menengah membahas `Result` secara tuntas.',
      ),

      references(
        {
          label: 'Defining an Enum',
          href: 'https://doc.rust-lang.org/stable/book/ch06-01-defining-an-enum.html',
          source: 'The Rust Programming Language',
          note: 'Bagian The Option Enum, alasan Rust tidak punya null',
        },
        {
          label: 'Enum Option',
          href: 'https://doc.rust-lang.org/std/option/enum.Option.html',
          source: 'The Rust Standard Library',
          note: 'Method unwrap, expect, unwrap_or, dan is_some',
        },
        {
          label: 'Primitive Type u32',
          href: 'https://doc.rust-lang.org/std/primitive.u32.html',
          source: 'The Rust Standard Library',
          note: 'Method checked_sub dan checked_add',
        },
        {
          label: 'Primitive Type slice',
          href: 'https://doc.rust-lang.org/std/primitive.slice.html',
          source: 'The Rust Standard Library',
          note: 'Method get yang mengembalikan Option',
        },
      ),
    ],
  ),
  written(
    'if-let-dan-let-else',
    'if let, let else, dan Pola di match',
    17,
    'Menangani satu pola saja dengan if let, keluar lebih awal saat pola tidak cocok dengan let else, pola atau dengan garis tegak dan pola range di match yang juga diperiksa kelengkapannya, urutan arm, dan kapan memilih match daripada if let.',
    [
      p(
        'Di sub-bab 5.4, setiap pemakaian `cari_harga` dibongkar dengan `match` dua arm, `Some` dan `None`. Sering kali arm `None` hanya berisi satu baris, atau malah kosong. Menulis `match` lengkap untuk itu terasa seperti mengisi formulir panjang untuk pertanyaan ya atau tidak. Dimas tergoda kembali ke `unwrap`, dan studi kasus sub-bab 5.4 sudah memperlihatkan akibatnya.',
      ),
      p(
        'Rust Book menyediakan dua bentuk yang lebih ringkas, `if let` dan `let else`, untuk situasi saat kamu hanya peduli pada satu pola. Sub-bab ini juga memperlihatkan pola yang lebih kaya di `match`, termasuk range angka, yang bisa menggantikan rangkaian `else if` di sub-bab 3.3 dengan pemeriksaan kelengkapan dari compiler.',
      ),

      terms(
        {
          term: '`if let`',
          meaning:
            'Gabungan `if` dan `let` yang menjalankan sebuah blok hanya bila nilainya cocok dengan satu pola, misalnya `if let Some(harga) = cari_harga(kode) { ... }`. Rust Book menyebutnya syntax sugar, bentuk singkat, untuk `match` yang hanya menangani satu pola dan mengabaikan sisanya.',
        },
        {
          term: '`let else`',
          meaning:
            'Bentuk `let` dengan pola yang boleh gagal, diikuti blok `else` yang dijalankan bila pola tidak cocok. Blok `else` wajib keluar, dengan `return`, `continue`, `break`, atau panic. Bila pola cocok, variabelnya tersedia di sisa kode sesudahnya. Rust Book menyebut bentuk ini menjaga kode tetap di jalur bahagia, happy path.',
        },
        {
          term: 'pola atau (`|`)',
          meaning:
            "Garis tegak di antara dua pola dalam satu arm, yang berarti cocok bila salah satunya cocok, misalnya `'L' | 'l' => ...`. Dibaca \"atau\", tetapi berbeda dengan `||` di sub-bab 2.3, yang menggabungkan dua `bool`.",
        },
        {
          term: 'pola range',
          meaning:
            'Pola yang cocok dengan semua nilai dalam sebuah rentang, misalnya `50_000..=99_999` untuk 50.000 sampai 99.999, atau `100_000..` untuk 100.000 ke atas. Compiler memeriksa bahwa range-range di sebuah `match` angka menutup semua kemungkinan, tanpa celah.',
        },
        {
          term: 'diverge',
          meaning:
            'Sifat kode yang tidak pernah selesai dengan normal, karena selalu keluar ke tempat lain, misalnya `return`, `continue`, `break`, atau panic. Blok `else` di `let else` wajib diverge, karena sesudahnya tidak ada nilai yang bisa diisikan ke variabelnya.',
        },
      ),

      h2('1. if let untuk satu pola'),
      p(
        'Buat project baru bernama `pola`, lalu tulis ulang pemakaian `cari_harga` dengan `if let`.',
      ),
      code(
        'text',
        `
        $ cargo new pola
            Creating binary (application) \`pola\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd pola
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            match kode {
                "LT" => Some(22_000),
                "KS" => Some(18_000),
                "CR" => Some(20_000),
                _ => None,
            }
        }

        fn main() {
            if let Some(harga) = cari_harga("LT") {
                println!("Latte: {harga}");
            }
            if let Some(harga) = cari_harga("XX") {
                println!("XX: {harga}");
            } else {
                println!("XX tidak ada di menu");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/pola\`
        Latte: 22000
        XX tidak ada di menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca `if let Some(harga) = cari_harga("LT") {` sebagai "bila hasil `cari_harga` cocok dengan pola `Some(harga)`". Rust Book menjelaskan cara kerjanya. Pola di kiri tanda sama dengan dicocokkan dengan nilai di kanannya, persis seperti arm pertama sebuah `match`. Bila cocok, `harga` berisi angka di dalam `Some` dan blok dijalankan. Bila tidak, blok dilewati. `if let` pertama tidak punya `else`, jadi kode yang tidak ditemukan diam saja. `if let` kedua punya `else`, yang berperan seperti arm `_` di `match`.',
      ),
      p(
        'Rust Book juga mencatat harganya. `if let` lebih ringkas dan lebih sedikit indentasi, tetapi kehilangan pemeriksaan kelengkapan yang dimiliki `match`. Pilihan antara keduanya adalah pertukaran antara ringkas dan diperiksa compiler, dan studi kasus di bawah memperlihatkan kapan pertukaran itu merugikan.',
      ),

      h2('2. let else, keluar lebih awal'),
      p(
        'Pola yang sangat sering muncul adalah ini. Ambil nilainya bila ada, dan bila tidak ada, berhenti di sini. Dengan `if let`, seluruh sisa pekerjaan harus ditulis di dalam blok. Dengan `let else`, kasus gagal ditangani di depan, dan sisa kode tetap rata kiri.',
      ),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            match kode {
                "LT" => Some(22_000),
                "KS" => Some(18_000),
                "CR" => Some(20_000),
                _ => None,
            }
        }

        fn main() {
            let mut total = 0;
            for (kode, jumlah) in [("LT", 2), ("XX", 1), ("CR", 1)] {
                let Some(harga) = cari_harga(kode) else {
                    println!("{kode}: dilewati, kode tidak dikenal");
                    continue;
                };
                let subtotal = harga * jumlah;
                total += subtotal;
                println!("{kode} x {jumlah}: {subtotal}");
            }
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pola\`
        LT x 2: 44000
        XX: dilewati, kode tidak dikenal
        CR x 1: 20000
        Total: 64000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perulangan ini menelusuri array tuple, dan pola `(kode, jumlah)` di `for` membongkar setiap tuple seperti destructuring di sub-bab 2.4. Baris `let Some(harga) = cari_harga(kode) else { ... };` dibaca "ambil `harga` dari `Some`, dan bila hasilnya bukan `Some`, jalankan blok `else`". Blok itu mencetak pesan lalu `continue`, melompat ke pesanan berikutnya. Bila cocok, `harga` tersedia untuk tiga baris sesudahnya, tanpa indentasi tambahan.',
      ),
      p(
        'Rust Book menyebut gaya ini menjaga kode di happy path, jalur bahagia. Kasus gagal ditangani dan disingkirkan di awal, lalu sisa kode hanya memikirkan kasus berhasil. Ini mirip `return` lebih awal di fungsi ongkos kirim sub-bab 3.3. Bedanya, `let else` sekaligus mengeluarkan nilai dari pola. Ada satu syarat yang tidak bisa ditawar. Blok `else` wajib keluar dari alur, dan bagian error di bawah memperlihatkan apa yang terjadi bila syarat itu dilupakan.',
      ),

      h2('3. Pola atau dan pola range'),
      p(
        'Pola di `match` bisa lebih dari satu nilai. Garis tegak menggabungkan beberapa pola dalam satu arm. Fungsi tambahan ukuran dari sub-bab 3.3 bisa ditulis tanpa `to_ascii_uppercase`.',
      ),
      code(
        'rust',
        `
        fn tambahan_harga(kode: char) -> u32 {
            match kode {
                'L' | 'l' => 5_000,
                'M' | 'm' => 3_000,
                _ => 0,
            }
        }

        fn main() {
            for kode in ['l', 'M', 'S'] {
                println!("{kode}: tambah {}", tambahan_harga(kode));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pola\`
        l: tambah 5000
        M: tambah 3000
        S: tambah 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pola range menulis rentang angka. Ingat bug di studi kasus sub-bab 3.3, aturan diskon bertingkat yang urutannya terbalik sehingga cabang 10 persen tidak pernah tercapai. Dengan pola range, setiap tingkat menyebut batasnya sendiri.',
      ),
      code(
        'rust',
        `
        fn persen_diskon(total: u32) -> u32 {
            match total {
                100_000.. => 10,
                50_000..=99_999 => 5,
                0..=49_999 => 0,
            }
        }

        fn main() {
            for total in [120_000, 100_000, 99_999, 64_000, 30_000] {
                println!("{total}: diskon {} persen", persen_diskon(total));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pola\`
        120000: diskon 10 persen
        100000: diskon 10 persen
        99999: diskon 5 persen
        64000: diskon 5 persen
        30000: diskon 0 persen
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`100_000..` berarti 100.000 ke atas tanpa batas, dan `50_000..=99_999` berarti 50.000 sampai 99.999, termasuk keduanya, dengan bentuk tanda sama dengan yang sama seperti range di `for`. Karena setiap arm menyebut batas bawah dan atasnya, urutan arm tidak lagi menentukan hasil seperti di rangkaian `else if`. Uji di `main` memakai nilai tepat di batas, 100.000 dan 99.999, seperti saran di sub-bab 3.3.',
      ),
      p(
        'Lebih dari itu, compiler memeriksa bahwa range-range itu menutup semua nilai `u32`. Ganti `0..=49_999` menjadi `0..=49_998`, satu angka terlalu pendek, dan compiler menolak dengan `E0004` yang menyebut `49999_u32` not covered, angka yang tidak tercakup. Celah satu rupiah yang di rangkaian `else if` akan lolos diam-diam, kini ditunjuk persis angkanya.',
      ),

      h2('4. Urutan arm dan penampung'),
      p(
        'Arm diperiksa dari atas ke bawah, dan arm pertama yang cocok menang. Rust Book mengingatkan bahwa arm penampung harus paling akhir. Bila penampung ditaruh di atas, semua arm sesudahnya tidak akan pernah dicapai.',
      ),
      code(
        'rust',
        `
        fn persen_diskon(total: u32) -> u32 {
            match total {
                _ => 0,
                100_000.. => 10,
                50_000..=99_999 => 5,
            }
        }

        fn main() {
            println!("{}", persen_diskon(120_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        warning: unreachable pattern
         --> src/main.rs:4:9
          |
        3 |         _ => 0,
          |         - matches any value
        4 |         100_000.. => 10,
          |         ^^^^^^^^^ no value can reach this
          |
          = note: \`#[warn(unreachable_patterns)]\` (part of \`#[warn(unused)]\`) on by default

        warning: unreachable pattern
         --> src/main.rs:5:9
          |
        3 |         _ => 0,
          |         - matches any value
        4 |         100_000.. => 10,
        5 |         50_000..=99_999 => 5,
          |         ^^^^^^^^^^^^^^^ no value can reach this

        warning: \`pola\` (bin "pola") generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/pola\`
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya warning, programnya tetap berjalan dan memberi diskon 0 untuk belanja 120.000. Label tanda minus menunjuk penampung yang cocok dengan nilai apa pun, dan label tanda topi menunjuk dua arm yang tidak bisa dicapai. Berbeda dengan bug urutan `else if` di sub-bab 3.3 yang sama sekali tanpa pesan, compiler kini memperingatkanmu. Jangan abaikan warning seperti ini.',
      ),
      table(
        ['Bentuk', 'Pola yang ditangani', 'Diperiksa lengkap?', 'Cocok untuk'],
        [
          [
            '`match`',
            'Semua, satu arm per pola',
            'Ya',
            'Setiap kemungkinan perlu keputusan sendiri',
          ],
          ['`if let`', 'Satu pola, sisanya diabaikan', 'Tidak', 'Hanya satu kasus yang penting'],
          [
            '`if let` dengan `else`',
            'Satu pola, sisanya satu cara',
            'Tidak',
            'Dua jalur, satu pola dan selain itu',
          ],
          [
            '`let else`',
            'Satu pola, sisanya keluar',
            'Tidak',
            'Ambil nilainya atau berhenti di sini',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `cetak_sapaan` yang menerima jam, lalu mencetak sapaan sesuai jam buka Kopi Pagi dengan pola range dan pola atau. Pagi 6 sampai 10, siang 11 sampai 14, sore 15 sampai 21, tutup 0 sampai 5 dan 22 sampai 23, dan selain itu jam tidak sah.',
      ),
      code(
        'rust',
        `
        fn cetak_sapaan(jam: u32) {
            match jam {
                6..=10 => println!("{jam}.00: Selamat pagi, menu sarapan tersedia"),
                11..=14 => println!("{jam}.00: Selamat siang"),
                15..=21 => println!("{jam}.00: Selamat sore, ada promo kopi susu"),
                0..=5 | 22..=23 => println!("{jam}.00: Kopi Pagi sedang tutup"),
                _ => println!("{jam}.00: jam tidak sah"),
            }
        }

        fn main() {
            for jam in [7, 13, 22, 25] {
                cetak_sapaan(jam);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pola\`
        7.00: Selamat pagi, menu sarapan tersedia
        13.00: Selamat siang
        22.00: Kopi Pagi sedang tutup
        25.00: jam tidak sah
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Arm tutup menggabungkan dua range dengan garis tegak, karena jam tutup ada di dua ujung hari. Penampung `_` di sini memang pada tempatnya, karena `u32` bisa berisi angka jauh di atas 23, dan semuanya tidak sah. Coba hapus arm penampung, dan compiler menolak dengan `E0004` yang menyebut rentang yang tidak tercakup, `24_u32..=u32::MAX`, yaitu 24 sampai angka `u32` terbesar.',
      ),

      h2('Rangkuman'),
      ul(
        '`if let Pola = nilai { ... }` menjalankan blok hanya bila pola cocok, dan boleh diikuti `else`. Ringkas, tetapi tanpa pemeriksaan kelengkapan.',
        '`let Pola = nilai else { ... };` mengeluarkan nilai dari pola, dan blok `else` wajib keluar dengan `return`, `continue`, `break`, atau panic.',
        'Garis tegak menggabungkan beberapa pola dalam satu arm, dan pola range seperti `50_000..=99_999` dan `100_000..` mencocokkan rentang angka.',
        'Compiler memeriksa bahwa pola range menutup semua nilai, dan menyebut angka yang tercelah. Arm penampung harus paling akhir, atau arm sesudahnya mendapat warning unreachable pattern.',
        'Pakai `match` bila setiap kemungkinan perlu keputusan sendiri, dan `if let` atau `let else` bila hanya satu pola yang penting.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setiap malam, Dimas mencocokkan dua angka. Uang tunai di laci, dan jumlah transaksi non tunai, yang harus sama dengan jumlah mutasi di rekening bank. Ia menulisnya dengan `if let`, karena hanya pembayaran tunai yang perlu dibongkar. Bulan ini Bu Rina menambahkan cara bayar baru, voucher hadiah, dan Dimas menambahkannya ke enum.',
      ),
      code(
        'rust',
        `
        enum Pembayaran {
            Tunai(u32),
            Qris,
            Debit,
            Voucher,
        }

        fn main() {
            let transaksi = [
                Pembayaran::Tunai(64_000),
                Pembayaran::Qris,
                Pembayaran::Debit,
                Pembayaran::Voucher,
                Pembayaran::Tunai(22_000),
            ];
            let mut uang_di_laci = 0;
            let mut non_tunai = 0;
            for bayar in &transaksi {
                if let Pembayaran::Tunai(uang) = bayar {
                    uang_di_laci += uang;
                } else {
                    non_tunai += 1;
                }
            }
            println!("Uang tunai di laci: {uang_di_laci}");
            println!("Transaksi non tunai, cocokkan dengan mutasi bank: {non_tunai}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pola\`
        Uang tunai di laci: 86000
        Transaksi non tunai, cocokkan dengan mutasi bank: 3
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rekening bank hanya mencatat dua mutasi, QRIS dan debit, tetapi program melaporkan tiga. Voucher tidak membawa uang ke rekening, tetapi blok `else` menampungnya sebagai transaksi non tunai, persis seperti penampung `_` menyerap varian baru di sub-bab 5.3. Program ter-compile tanpa warning, dan Dimas menghabiskan satu malam mencari mutasi bank yang hilang. Dengan `match`, varian baru tidak bisa diam-diam masuk ke kelompok mana pun.',
      ),
      code(
        'rust',
        `
        enum Pembayaran {
            Tunai(u32),
            Qris,
            Debit,
            Voucher,
        }

        fn main() {
            let transaksi = [
                Pembayaran::Tunai(64_000),
                Pembayaran::Qris,
                Pembayaran::Debit,
                Pembayaran::Voucher,
                Pembayaran::Tunai(22_000),
            ];
            let mut uang_di_laci = 0;
            let mut non_tunai = 0;
            for bayar in &transaksi {
                match bayar {
                    Pembayaran::Tunai(uang) => uang_di_laci += uang,
                    Pembayaran::Qris | Pembayaran::Debit => non_tunai += 1,
                }
            }
            println!("Uang tunai di laci: {uang_di_laci}");
            println!("Transaksi non tunai, cocokkan dengan mutasi bank: {non_tunai}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        error[E0004]: non-exhaustive patterns: \`&Pembayaran::Voucher\` not covered
          --> src/main.rs:19:15
           |
        19 |         match bayar {
           |               ^^^^^ pattern \`&Pembayaran::Voucher\` not covered
           |
        note: \`Pembayaran\` defined here
          --> src/main.rs:1:6
           |
         1 | enum Pembayaran {
           |      ^^^^^^^^^^
        ...
         5 |     Voucher,
           |     ------- not covered
           = note: the matched value is of type \`&Pembayaran\`
        help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
           |
        21 ~             Pembayaran::Qris | Pembayaran::Debit => non_tunai += 1,
        22 ~             &Pembayaran::Voucher => todo!(),
           |

        For more information about this error, try \`rustc --explain E0004\`.
        error: could not compile \`pola\` (bin "pola") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler memaksa Dimas memutuskan, voucher masuk kelompok mana. Jawabannya bukan laci dan bukan bank, jadi voucher mendapat hitungan sendiri.',
      ),
      code(
        'rust',
        `
        enum Pembayaran {
            Tunai(u32),
            Qris,
            Debit,
            Voucher,
        }

        fn main() {
            let transaksi = [
                Pembayaran::Tunai(64_000),
                Pembayaran::Qris,
                Pembayaran::Debit,
                Pembayaran::Voucher,
                Pembayaran::Tunai(22_000),
            ];
            let mut uang_di_laci = 0;
            let mut non_tunai = 0;
            let mut voucher = 0;
            for bayar in &transaksi {
                match bayar {
                    Pembayaran::Tunai(uang) => uang_di_laci += uang,
                    Pembayaran::Qris | Pembayaran::Debit => non_tunai += 1,
                    Pembayaran::Voucher => voucher += 1,
                }
            }
            println!("Uang tunai di laci: {uang_di_laci}");
            println!("Transaksi non tunai, cocokkan dengan mutasi bank: {non_tunai}");
            println!("Voucher dipakai: {voucher}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/pola\`
        Uang tunai di laci: 86000
        Transaksi non tunai, cocokkan dengan mutasi bank: 2
        Voucher dipakai: 1
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini angka non tunai cocok dengan rekening, dan voucher tercatat terpisah. Pelajarannya mengikuti peringatan Rust Book tentang pertukaran antara ringkas dan diperiksa. `if let` dengan `else` adalah penampung yang tersembunyi. Ia aman bila "selain pola ini" memang berarti satu hal yang sama untuk selamanya, misalnya ada atau tidak ada di `Option`. Untuk enum buatanmu yang mungkin bertambah varian, `match` membuat compiler ikut menjaga setiap keputusan.',
      ),

      h2('Saat error-nya muncul'),
      p('Error yang khas untuk `let else` adalah blok `else` yang tidak keluar dari alur.'),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            match kode {
                "LT" => Some(22_000),
                _ => None,
            }
        }

        fn main() {
            let Some(harga) = cari_harga("XX") else {
                println!("Kode tidak dikenal");
            };
            println!("{harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        error[E0308]: \`else\` clause of \`let...else\` does not diverge
          --> src/main.rs:9:45
           |
         9 |       let Some(harga) = cari_harga("XX") else {
           |  _____________________________________________^
        10 | |         println!("Kode tidak dikenal");
        11 | |     };
           | |_____^ expected \`!\`, found \`()\`
           |
           = note:   expected type \`!\`
                   found unit type \`()\`
           = help: try adding a diverging expression, such as \`return\` or \`panic!(..)\`
           = help: ...or use \`match\` instead of \`let...else\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`pola\` (bin "pola") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Blok `else` hanya mencetak pesan lalu selesai dengan normal. Bila Rust mengizinkannya, baris sesudahnya akan memakai `harga` yang tidak pernah diisi. Label menyebut tipe `!`, dibaca never, tipe untuk kode yang tidak pernah selesai dengan normal, dan blok ini justru menghasilkan unit. Dua baris `help` memberi dua jalan, tambahkan `return`, `continue`, `break`, atau panic di akhir blok, atau pakai `match` bila memang ingin melanjutkan dengan nilai cadangan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`else` `clause of` `let...else` `does not diverge`',
            'Blok `else` selesai dengan normal',
            'Akhiri dengan `return`, `continue`, `break`, atau panic',
          ],
          [
            '`non-exhaustive patterns:` `49999_u32` `not covered`',
            'Pola range meninggalkan celah',
            'Perbaiki batas range sampai bersambung',
          ],
          [
            '`unreachable pattern`',
            'Arm penampung atau arm yang lebih luas ditulis di atas',
            'Pindahkan penampung ke paling akhir',
          ],
          [
            '`non-exhaustive patterns:` `&Pembayaran::Voucher` `not covered`',
            'Varian baru belum punya arm',
            'Putuskan arm untuk varian itu, jangan sekadar `todo!()` atau `_`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `if let` dengan `else` untuk enum buatan sendiri',
            'Lebih ringkas daripada `match`',
            'Varian baru diam-diam masuk ke `else`, dan compiler tidak bisa memperingatkan',
          ],
          [
            'Menulis blok `else` di `let else` yang hanya mencetak pesan',
            'Pesannya sudah memberi tahu kasir',
            'Compiler menolak, karena sesudah blok itu tidak ada nilai untuk variabelnya',
          ],
          [
            'Tetap memakai rangkaian `else if` untuk tingkatan angka',
            'Sudah dipelajari di sub-bab 3.3',
            'Urutan yang salah lolos tanpa pesan. Pola range diperiksa celah dan urutannya',
          ],
          [
            'Memakai `||` di antara dua pola',
            '`||` berarti atau sejak sub-bab 2.3',
            'Di pola, atau ditulis satu garis tegak `|`',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah inti studi kasus di atas. Patokan yang bisa dipegang, `if let` untuk `Option` dan untuk satu pola yang memang satu-satunya yang penting, `match` untuk enum yang setiap variannya punya arti sendiri.',
      ),
      callout(
        'info',
        'Pola ada di mana-mana',
        'Sejak Bab 2 kamu sudah memakai pola tanpa menyebutnya begitu, `let (menu, harga, jumlah) = pesanan;` di sub-bab 2.4, `for (kode, jumlah) in ...` di sub-bab ini, dan parameter fungsi. `match`, `if let`, dan `let else` hanyalah tempat lain untuk pola yang sama. Rust Book membahas semua bentuk pola di bab tersendiri, yang di jalur ini menjadi bagian Rust Mahir.',
      ),

      references(
        {
          label: 'Concise Control Flow with if let and let...else',
          href: 'https://doc.rust-lang.org/stable/book/ch06-03-if-let.html',
          source: 'The Rust Programming Language',
          note: 'if let, else, dan let else yang menjaga happy path',
        },
        {
          label: 'The match Control Flow Construct',
          href: 'https://doc.rust-lang.org/stable/book/ch06-02-match.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Catch-All Patterns and the _ Placeholder',
        },
        {
          label: 'Patterns',
          href: 'https://doc.rust-lang.org/stable/reference/patterns.html',
          source: 'The Rust Reference',
          note: 'Pola range dan pola atau',
        },
        {
          label: 'Statements',
          href: 'https://doc.rust-lang.org/stable/reference/statements.html',
          source: 'The Rust Reference',
          note: 'Aturan blok else pada let else',
        },
      ),
    ],
  ),
  written(
    'praktik-kasir-struct-enum',
    'Praktik: Kasir dengan Struct dan Enum',
    20,
    'Menyusun ulang kasir interaktif sub-bab 3.5 dengan struct untuk menu dan pesanan, method untuk total dan diskon, enum untuk cara bayar, Option untuk nomor menu dan kembalian, lalu melihat compiler menunjuk setiap tempat yang perlu diubah saat cara bayar baru ditambahkan.',
    [
      p(
        'Program kasir sub-bab 3.5 bekerja, tetapi strukturnya masih bergantung pada kesepakatan yang tidak tertulis. Menu disimpan sebagai array tuple, sehingga `MENU[i].0` adalah nama dan `MENU[i].1` adalah harga. Jumlah pesanan dan status member adalah dua variabel terpisah yang dikirim ke `cetak_struk` sebagai dua argumen. Cara bayar tidak ada sama sekali, padahal Kopi Pagi menerima tunai dan QRIS.',
      ),
      p(
        'Bab 5 memberi alat untuk menuliskan semua kesepakatan itu di tipe. Sub-bab ini menyusun ulang kasir dengan struct, method, enum, dan `Option`, lalu menguji satu janji yang terus diulang di bab ini, yaitu bahwa compiler akan menunjuk setiap tempat yang harus diubah saat data berubah. Seperti sub-bab 3.5, tidak ada konsep besar baru di sini, yang ada adalah cara menyusun.',
      ),

      terms(
        {
          term: 'pemodelan data',
          meaning:
            'Memutuskan tipe apa yang mewakili setiap hal di dunia nyata sebelum menulis logika. Menu menjadi struct `Menu`, pesanan menjadi struct `Pesanan`, dan cara bayar menjadi enum `Pembayaran`. Bila pemodelannya tepat, banyak kesalahan menjadi mustahil ditulis.',
        },
        {
          term: 'varian berbentuk struct',
          meaning:
            'Varian enum yang membawa data dengan nama, seperti field struct, misalnya `Tunai { diterima: u32, kembalian: u32 }`. Rust Book memberi contoh `Move { x: i32, y: i32 }`. Cocok saat data sebuah varian lebih dari satu dan butuh nama supaya tidak tertukar.',
        },
        {
          term: 'parameter slice `&[Menu]`',
          meaning:
            'Pinjaman ke deretan `Menu` sepanjang berapa pun, dari sub-bab 4.5. Method `total` menerima daftar menu sebagai `&[Menu]`, sehingga tidak perlu tahu panjang array-nya.',
        },
        {
          term: 'pola yang meminjam',
          meaning:
            'Saat `match` mencocokkan sebuah pinjaman, misalnya `&Pembayaran`, variabel di dalam pola ikut menjadi pinjaman. `diterima` di arm `Tunai` bertipe `&u32`, sehingga dibaca dengan tanda bintang, `*diterima`, seperti dereference di sub-bab 4.4.',
        },
      ),

      h2('1. Model data lebih dulu'),
      p(
        'Rencana program di sub-bab 3.5 berupa daftar langkah. Kali ini, mulai dari pertanyaan lain, hal apa saja yang ada di meja kasir, dan apa bentuk datanya. Ada menu, yang punya nama dan harga. Ada pesanan, yang punya jumlah gelas untuk setiap menu dan status member. Ada pembayaran, yang bisa tunai dengan uang diterima dan kembalian, atau QRIS tanpa data tambahan. Tiga hal, tiga tipe.',
      ),
      code(
        'rust',
        `
        struct Menu {
            nama: String,
            harga: u32,
        }

        impl Menu {
            fn baru(nama: &str, harga: u32) -> Self {
                Self {
                    nama: nama.to_string(),
                    harga,
                }
            }
        }

        struct Pesanan {
            jumlah: [u32; JUMLAH_MENU],
            member: bool,
        }
        `,
      ),
      p(
        '`Menu` menyimpan nama sebagai `String`, sesuai pedoman sub-bab 5.1, dan punya associated function `baru` seperti di sub-bab 5.2. `Pesanan` menyimpan array jumlah, satu angka untuk setiap menu, dan `member` sebagai `bool`. Status member kini melekat pada pesanan, bukan variabel yang berdiri sendiri dan harus diingat untuk dikirim ke mana-mana.',
      ),
      code(
        'rust',
        `
        enum Pembayaran {
            Tunai { diterima: u32, kembalian: u32 },
            Qris,
        }
        `,
      ),
      p(
        'Pembayaran adalah enum, karena sebuah pembayaran pasti tunai atau QRIS, tidak pernah keduanya. Varian `Tunai` membawa dua angka yang bertipe sama, dan di sub-bab 3.1 serta 5.1 kamu sudah melihat betapa mudahnya dua `u32` tertukar. Karena itu varian ini ditulis berbentuk struct, dengan nama untuk setiap angka. `Qris` tidak membawa apa pun, karena struk hanya perlu tahu bahwa pembayarannya lewat QRIS.',
      ),

      h2('2. Method untuk hitungan'),
      code(
        'rust',
        `
        impl Pesanan {
            fn total(&self, daftar: &[Menu]) -> u32 {
                let mut total = 0;
                for i in 0..daftar.len() {
                    total += daftar[i].harga * self.jumlah[i];
                }
                total
            }

            fn diskon(&self, daftar: &[Menu]) -> u32 {
                if self.member {
                    self.total(daftar) * DISKON_MEMBER_PERSEN / 100
                } else {
                    0
                }
            }

            fn bayar(&self, daftar: &[Menu]) -> u32 {
                self.total(daftar) - self.diskon(daftar)
            }
        }
        `,
      ),
      p(
        'Semua hitungan pesanan kini ada di blok `impl Pesanan`, dan ketiganya meminjam dengan `&self` karena hanya membaca. Daftar menu dikirim sebagai parameter slice `&[Menu]`, sehingga `total` menjumlahkan harga kali jumlah untuk setiap menu tanpa tahu panjang daftarnya. `diskon` memakai `if` yang menghasilkan nilai, dan `bayar` memakai kedua method lainnya. Rumus jumlah bayar kini hanya ada di satu tempat. Di sub-bab 3.5, rumus yang sama ditulis langsung di dalam `cetak_struk`.',
      ),

      h2('3. Option untuk nomor menu dan kembalian'),
      code(
        'rust',
        `
            loop {
                let nomor = baca_angka("Nomor menu, 0 untuk selesai:");
                if nomor == 0 {
                    break;
                }
                let Some(menu) = daftar.get(nomor as usize - 1) else {
                    println!("Menu nomor {nomor} tidak ada");
                    continue;
                };
                let banyak = baca_angka("Berapa gelas?");
                if banyak > MAKS_GELAS {
                    println!("Maksimal {MAKS_GELAS} gelas per pesanan");
                    continue;
                }
                pesanan.jumlah[nomor as usize - 1] += banyak;
                println!("Dicatat {banyak} {}", menu.nama);
            }
        `,
      ),
      p(
        'Nomor menu dari kasir kini diperiksa dengan `daftar.get(...)` dari sub-bab 5.4, yang mengembalikan `Option<&Menu>`. `let else` dari sub-bab 5.5 mengambil menunya, atau mencetak teguran dan lanjut ke putaran berikutnya bila nomornya tidak ada. Pemeriksaan `nomor as usize > JUMLAH_MENU` di sub-bab 3.5 tidak diperlukan lagi, karena `get` sendiri tahu panjang daftarnya. Nomor 0 tetap ditangani lebih dulu dengan `break`, karena 0 dikurangi 1 untuk `usize` adalah overflow, seperti yang kamu lihat di sub-bab 2.6.',
      ),
      code(
        'rust',
        `
        fn terima_pembayaran(bayar: u32) -> Pembayaran {
            loop {
                let cara = baca_angka("Bayar dengan 1 tunai atau 2 QRIS:");
                match cara {
                    1 => {
                        let diterima = baca_angka("Uang diterima?");
                        let Some(kembalian) = diterima.checked_sub(bayar) else {
                            println!("Uang kurang {}", rupiah(bayar - diterima));
                            continue;
                        };
                        return Pembayaran::Tunai {
                            diterima,
                            kembalian,
                        };
                    }
                    2 => return Pembayaran::Qris,
                    _ => println!("Pilih 1 atau 2"),
                }
            }
        }
        `,
      ),
      p(
        '`terima_pembayaran` mengulang pertanyaan sampai pembayaran sah. `match` atas angka pilihan memakai pola `_` untuk semua angka selain 1 dan 2, karena angka memang tidak terbatas. Untuk tunai, `checked_sub` dari sub-bab 5.4 menghitung kembalian. Bila uangnya kurang, hasilnya `None`, `let else` mencetak kekurangannya, dan `continue` kembali ke pertanyaan cara bayar. Pengurangan `bayar - diterima` di dalam blok itu aman, karena blok itu hanya dijalankan saat uang yang diterima lebih kecil dari jumlah bayar. Bila sah, fungsi mengembalikan varian `Tunai` lengkap dengan kedua angkanya, memakai field init shorthand dari sub-bab 5.1.',
      ),

      h2('4. Program lengkap'),
      p(
        'Ganti seluruh isi `src/main.rs` dengan program berikut. Fungsi `baca_baris`, `baca_angka`, dan `rupiah` di bagian bawah disalin apa adanya dari sub-bab 3.5.',
      ),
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
        use std::io;

        const JUMLAH_MENU: usize = 3;
        const DISKON_MEMBER_PERSEN: u32 = 5;
        const MAKS_GELAS: u32 = 50;

        struct Menu {
            nama: String,
            harga: u32,
        }

        impl Menu {
            fn baru(nama: &str, harga: u32) -> Self {
                Self {
                    nama: nama.to_string(),
                    harga,
                }
            }
        }

        struct Pesanan {
            jumlah: [u32; JUMLAH_MENU],
            member: bool,
        }

        impl Pesanan {
            fn total(&self, daftar: &[Menu]) -> u32 {
                let mut total = 0;
                for i in 0..daftar.len() {
                    total += daftar[i].harga * self.jumlah[i];
                }
                total
            }

            fn diskon(&self, daftar: &[Menu]) -> u32 {
                if self.member {
                    self.total(daftar) * DISKON_MEMBER_PERSEN / 100
                } else {
                    0
                }
            }

            fn bayar(&self, daftar: &[Menu]) -> u32 {
                self.total(daftar) - self.diskon(daftar)
            }
        }

        enum Pembayaran {
            Tunai { diterima: u32, kembalian: u32 },
            Qris,
        }

        fn main() {
            let daftar = [
                Menu::baru("Latte", 22_000),
                Menu::baru("Kopi susu", 18_000),
                Menu::baru("Croissant", 20_000),
            ];
            for i in 0..daftar.len() {
                let harga = rupiah(daftar[i].harga);
                println!("{}. {:<12}{:>12}", i + 1, daftar[i].nama, harga);
            }
            let mut pesanan = Pesanan {
                jumlah: [0; JUMLAH_MENU],
                member: false,
            };
            loop {
                let nomor = baca_angka("Nomor menu, 0 untuk selesai:");
                if nomor == 0 {
                    break;
                }
                let Some(menu) = daftar.get(nomor as usize - 1) else {
                    println!("Menu nomor {nomor} tidak ada");
                    continue;
                };
                let banyak = baca_angka("Berapa gelas?");
                if banyak > MAKS_GELAS {
                    println!("Maksimal {MAKS_GELAS} gelas per pesanan");
                    continue;
                }
                pesanan.jumlah[nomor as usize - 1] += banyak;
                println!("Dicatat {banyak} {}", menu.nama);
            }
            pesanan.member = baca_baris("Member? Ketik y atau n").trim() == "y";
            let pembayaran = terima_pembayaran(pesanan.bayar(&daftar));
            cetak_struk(&daftar, &pesanan, &pembayaran);
        }

        fn terima_pembayaran(bayar: u32) -> Pembayaran {
            loop {
                let cara = baca_angka("Bayar dengan 1 tunai atau 2 QRIS:");
                match cara {
                    1 => {
                        let diterima = baca_angka("Uang diterima?");
                        let Some(kembalian) = diterima.checked_sub(bayar) else {
                            println!("Uang kurang {}", rupiah(bayar - diterima));
                            continue;
                        };
                        return Pembayaran::Tunai {
                            diterima,
                            kembalian,
                        };
                    }
                    2 => return Pembayaran::Qris,
                    _ => println!("Pilih 1 atau 2"),
                }
            }
        }

        fn cetak_struk(daftar: &[Menu], pesanan: &Pesanan, pembayaran: &Pembayaran) {
            println!("{:-^32}", " KOPI PAGI ");
            for i in 0..daftar.len() {
                let jumlah = pesanan.jumlah[i];
                if jumlah == 0 {
                    continue;
                }
                let menu = &daftar[i];
                let subtotal = rupiah(menu.harga * jumlah);
                println!("{:<12}{:>4}{:>16}", menu.nama, jumlah, subtotal);
            }
            println!("{:-<32}", "");
            println!("{:<16}{:>16}", "Total", rupiah(pesanan.total(daftar)));
            let diskon = rupiah(pesanan.diskon(daftar));
            println!("{:<16}{:>16}", "Diskon member", diskon);
            println!("{:<16}{:>16}", "Bayar", rupiah(pesanan.bayar(daftar)));
            match pembayaran {
                Pembayaran::Tunai {
                    diterima,
                    kembalian,
                } => {
                    println!("{:<16}{:>16}", "Tunai", rupiah(*diterima));
                    println!("{:<16}{:>16}", "Kembalian", rupiah(*kembalian));
                }
                Pembayaran::Qris => println!("{:<16}{:>16}", "Dibayar", "QRIS"),
            }
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }

        fn baca_angka(pertanyaan: &str) -> u32 {
            loop {
                let teks = baca_baris(pertanyaan);
                match teks.trim().parse() {
                    Ok(angka) => return angka,
                    Err(_) => println!("Ketik angka saja, misalnya 2"),
                }
            }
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
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Jalankan untuk pesanan member, dua Latte dan satu Croissant. Kasir salah mengetik nomor menu 5, dan pelanggan pertama kali menyerahkan uang 50.000 yang ternyata kurang.',
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/kasir\`
        1. Latte           Rp22.000
        2. Kopi susu       Rp18.000
        3. Croissant       Rp20.000
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        2
        Dicatat 2 Latte
        Nomor menu, 0 untuk selesai:
        5
        Menu nomor 5 tidak ada
        Nomor menu, 0 untuk selesai:
        3
        Berapa gelas?
        1
        Dicatat 1 Croissant
        Nomor menu, 0 untuk selesai:
        0
        Member? Ketik y atau n
        y
        Bayar dengan 1 tunai atau 2 QRIS:
        1
        Uang diterima?
        50000
        Uang kurang Rp10.800
        Bayar dengan 1 tunai atau 2 QRIS:
        1
        Uang diterima?
        100000
        ---------- KOPI PAGI -----------
        Latte          2        Rp44.000
        Croissant      1        Rp20.000
        --------------------------------
        Total                   Rp64.000
        Diskon member            Rp3.200
        Bayar                   Rp60.800
        Tunai                  Rp100.000
        Kembalian               Rp39.200
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Angkanya sama dengan pesanan member yang menemani jalur ini sejak sub-bab 1.1, total 64.000, diskon 3.200, bayar 60.800. Nomor 5 ditolak oleh `get`, uang 50.000 ditolak oleh `checked_sub` dengan kekurangan yang tepat, 10.800, dan kembalian 39.200 tercetak di struk. Tidak satu pun dari ketiga kejadian itu menghentikan program.',
      ),
      code(
        'rust',
        `
            match pembayaran {
                Pembayaran::Tunai {
                    diterima,
                    kembalian,
                } => {
                    println!("{:<16}{:>16}", "Tunai", rupiah(*diterima));
                    println!("{:<16}{:>16}", "Kembalian", rupiah(*kembalian));
                }
                Pembayaran::Qris => println!("{:<16}{:>16}", "Dibayar", "QRIS"),
            }
        `,
      ),
      p(
        'Bagian akhir `cetak_struk` memakai `match` atas `&Pembayaran`. Karena yang dicocokkan adalah pinjaman, `diterima` dan `kembalian` di arm `Tunai` juga pinjaman, bertipe `&u32`. `rupiah` meminta `u32`, jadi nilainya dikeluarkan dengan tanda bintang, `*diterima`. `rustfmt` menulis pola varian berbentuk struct itu bersusun karena barisnya panjang.',
      ),
      p(
        'Sekarang bandingkan dengan sub-bab 3.5. Tidak ada lagi `MENU[i].0`, tidak ada `member as u32`, tidak ada pemeriksaan batas nomor buatan sendiri, dan setiap rumus punya satu tempat. Yang lebih penting tidak terlihat di keluaran. Beberapa kesalahan kini mustahil ditulis, misalnya mencetak kembalian untuk pembayaran QRIS, karena varian `Qris` tidak punya tempat untuk kembalian.',
      ),
      table(
        ['Bagian program', 'Yang dipakai', 'Dipelajari di'],
        [
          ['`Menu`, `Pesanan`', 'Struct, `String` sebagai field', 'Sub-bab 5.1'],
          ['`Menu::baru`, `impl Pesanan`', 'Associated function, method `&self`', 'Sub-bab 5.2'],
          ['`Pembayaran`', 'Enum dengan varian berbentuk struct', 'Sub-bab 5.3'],
          ['`daftar.get(...)`, `checked_sub`', '`Option` dari standard library', 'Sub-bab 5.4'],
          ['`let Some(...) = ... else`', '`let else` dengan `continue`', 'Sub-bab 5.5'],
          ['`total(&self, daftar: &[Menu])`', 'Parameter slice', 'Sub-bab 4.5'],
          ['`rupiah(*diterima)`', 'Dereference pinjaman', 'Sub-bab 4.4'],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Jalankan program yang sama untuk pelanggan bukan member yang memesan tiga kopi susu lalu satu Latte, dan membayar dengan QRIS. Tebak dulu baris terakhir struk.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/kasir\`
        1. Latte           Rp22.000
        2. Kopi susu       Rp18.000
        3. Croissant       Rp20.000
        Nomor menu, 0 untuk selesai:
        2
        Berapa gelas?
        3
        Dicatat 3 Kopi susu
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        1
        Dicatat 1 Latte
        Nomor menu, 0 untuk selesai:
        0
        Member? Ketik y atau n
        n
        Bayar dengan 1 tunai atau 2 QRIS:
        2
        ---------- KOPI PAGI -----------
        Latte          1        Rp22.000
        Kopi susu      3        Rp54.000
        --------------------------------
        Total                   Rp76.000
        Diskon member                Rp0
        Bayar                   Rp76.000
        Dibayar                     QRIS
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris terakhir berbunyi Dibayar QRIS, tanpa baris tunai dan kembalian, karena arm `Qris` di `cetak_struk` hanya mencetak satu baris. Struk tetap mengikuti urutan menu seperti di sub-bab 3.5, jadi Latte tercetak di atas kopi susu. Sebagai latihan lanjutan, tambahkan method `subtotal(&self, daftar: &[Menu], indeks: usize) -> u32` ke `Pesanan`, lalu pakai di `total` dan di `cetak_struk`, sehingga rumus harga kali jumlah benar-benar hanya ada di satu tempat.',
      ),

      h2('Rangkuman'),
      ul(
        'Mulai dari model data. Tentukan hal apa yang ada di dunia nyata dan bentuk datanya, lalu jadikan struct untuk hal yang punya beberapa bagian dan enum untuk hal yang berupa pilihan.',
        'Method di blok `impl` menyimpan setiap rumus di satu tempat. Parameter slice `&[Menu]` membuat method tidak bergantung pada panjang daftar.',
        'Varian enum berbentuk struct, seperti `Tunai { diterima, kembalian }`, memberi nama pada data varian yang lebih dari satu.',
        '`get` dan `checked_sub` mengembalikan `Option` sebagai pengganti index dan pengurangan yang bisa panic, dan `let else` menangani kasus gagal di depan.',
        '`match` atas pinjaman menghasilkan variabel pinjaman, yang dibaca dengan tanda bintang saat dibutuhkan nilai.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi mulai menerima kartu debit, dan struk harus mencatat nama banknya. Dimas menambahkan varian `Debit { bank: String }` ke enum, lalu menambahkan pilihan 3 di `terima_pembayaran`. Ia lupa bahwa `cetak_struk` juga memeriksa cara bayar.',
      ),
      code(
        'rust',
        `
        use std::io;

        const JUMLAH_MENU: usize = 3;
        const DISKON_MEMBER_PERSEN: u32 = 5;
        const MAKS_GELAS: u32 = 50;

        struct Menu {
            nama: String,
            harga: u32,
        }

        impl Menu {
            fn baru(nama: &str, harga: u32) -> Self {
                Self {
                    nama: nama.to_string(),
                    harga,
                }
            }
        }

        struct Pesanan {
            jumlah: [u32; JUMLAH_MENU],
            member: bool,
        }

        impl Pesanan {
            fn total(&self, daftar: &[Menu]) -> u32 {
                let mut total = 0;
                for i in 0..daftar.len() {
                    total += daftar[i].harga * self.jumlah[i];
                }
                total
            }

            fn diskon(&self, daftar: &[Menu]) -> u32 {
                if self.member {
                    self.total(daftar) * DISKON_MEMBER_PERSEN / 100
                } else {
                    0
                }
            }

            fn bayar(&self, daftar: &[Menu]) -> u32 {
                self.total(daftar) - self.diskon(daftar)
            }
        }

        enum Pembayaran {
            Tunai { diterima: u32, kembalian: u32 },
            Qris,
            Debit { bank: String },
        }

        fn main() {
            let daftar = [
                Menu::baru("Latte", 22_000),
                Menu::baru("Kopi susu", 18_000),
                Menu::baru("Croissant", 20_000),
            ];
            for i in 0..daftar.len() {
                let harga = rupiah(daftar[i].harga);
                println!("{}. {:<12}{:>12}", i + 1, daftar[i].nama, harga);
            }
            let mut pesanan = Pesanan {
                jumlah: [0; JUMLAH_MENU],
                member: false,
            };
            loop {
                let nomor = baca_angka("Nomor menu, 0 untuk selesai:");
                if nomor == 0 {
                    break;
                }
                let Some(menu) = daftar.get(nomor as usize - 1) else {
                    println!("Menu nomor {nomor} tidak ada");
                    continue;
                };
                let banyak = baca_angka("Berapa gelas?");
                if banyak > MAKS_GELAS {
                    println!("Maksimal {MAKS_GELAS} gelas per pesanan");
                    continue;
                }
                pesanan.jumlah[nomor as usize - 1] += banyak;
                println!("Dicatat {banyak} {}", menu.nama);
            }
            pesanan.member = baca_baris("Member? Ketik y atau n").trim() == "y";
            let pembayaran = terima_pembayaran(pesanan.bayar(&daftar));
            cetak_struk(&daftar, &pesanan, &pembayaran);
        }

        fn terima_pembayaran(bayar: u32) -> Pembayaran {
            loop {
                let cara = baca_angka("Bayar dengan 1 tunai, 2 QRIS, atau 3 debit:");
                match cara {
                    1 => {
                        let diterima = baca_angka("Uang diterima?");
                        let Some(kembalian) = diterima.checked_sub(bayar) else {
                            println!("Uang kurang {}", rupiah(bayar - diterima));
                            continue;
                        };
                        return Pembayaran::Tunai {
                            diterima,
                            kembalian,
                        };
                    }
                    2 => return Pembayaran::Qris,
                    3 => {
                        let bank = baca_baris("Bank kartu debit?").trim().to_string();
                        return Pembayaran::Debit { bank };
                    }
                    _ => println!("Pilih 1, 2, atau 3"),
                }
            }
        }

        fn cetak_struk(daftar: &[Menu], pesanan: &Pesanan, pembayaran: &Pembayaran) {
            println!("{:-^32}", " KOPI PAGI ");
            for i in 0..daftar.len() {
                let jumlah = pesanan.jumlah[i];
                if jumlah == 0 {
                    continue;
                }
                let menu = &daftar[i];
                let subtotal = rupiah(menu.harga * jumlah);
                println!("{:<12}{:>4}{:>16}", menu.nama, jumlah, subtotal);
            }
            println!("{:-<32}", "");
            println!("{:<16}{:>16}", "Total", rupiah(pesanan.total(daftar)));
            let diskon = rupiah(pesanan.diskon(daftar));
            println!("{:<16}{:>16}", "Diskon member", diskon);
            println!("{:<16}{:>16}", "Bayar", rupiah(pesanan.bayar(daftar)));
            match pembayaran {
                Pembayaran::Tunai {
                    diterima,
                    kembalian,
                } => {
                    println!("{:<16}{:>16}", "Tunai", rupiah(*diterima));
                    println!("{:<16}{:>16}", "Kembalian", rupiah(*kembalian));
                }
                Pembayaran::Qris => println!("{:<16}{:>16}", "Dibayar", "QRIS"),
            }
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }

        fn baca_angka(pertanyaan: &str) -> u32 {
            loop {
                let teks = baca_baris(pertanyaan);
                match teks.trim().parse() {
                    Ok(angka) => return angka,
                    Err(_) => println!("Ketik angka saja, misalnya 2"),
                }
            }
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
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0004]: non-exhaustive patterns: \`&Pembayaran::Debit { .. }\` not covered
           --> src/main.rs:131:11
            |
        131 |     match pembayaran {
            |           ^^^^^^^^^^ pattern \`&Pembayaran::Debit { .. }\` not covered
            |
        note: \`Pembayaran\` defined here
           --> src/main.rs:48:6
            |
         48 | enum Pembayaran {
            |      ^^^^^^^^^^
        ...
         51 |     Debit { bank: String },
            |     ----- not covered
            = note: the matched value is of type \`&Pembayaran\`
        help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
            |
        139 ~         Pembayaran::Qris => println!("{:<16}{:>16}", "Dibayar", "QRIS"),
        140 ~         &Pembayaran::Debit { .. } => todo!(),
            |

        For more information about this error, try \`rustc --explain E0004\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler menemukan satu-satunya tempat yang terlupa, `match` di `cetak_struk` baris 131, dan menyebut varian yang belum ditangani. `{ .. }` di dalam pesan berarti "dengan field apa pun". Tanpa pemeriksaan ini, pembayaran debit akan lolos ke struk tanpa baris pembayaran sama sekali, dan kasir baru menyadarinya saat pelanggan bertanya. Perbaikannya satu baris di `cetak_struk`, sesudah arm `Qris`, yaitu `Pembayaran::Debit { bank } => println!("{:<16}{:>16}", "Debit", bank),`. Sesudah ditambahkan, program ter-compile, dan pesanan tiga kopi susu yang dibayar dengan debit BCA mencetak baris terakhir Debit BCA.',
      ),
      p(
        'Perhatikan juga apa yang tidak diperiksa compiler. `match` atas angka pilihan di `terima_pembayaran` punya arm `_`, sehingga bila Dimas lupa menambahkan pilihan 3 di sana, tidak ada error. Kasir hanya akan melihat teguran Pilih 1 atau 2 setiap kali mengetik 3. Pemeriksaan kelengkapan hanya bekerja untuk enum yang tidak ditampung `_`. Batas antara teks bebas dari kasir dan enum yang pasti benar, di sini `terima_pembayaran`, adalah tempat yang paling perlu diuji dengan tangan.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Sebagian besar pesan yang muncul saat menyusun program ini sudah kamu kenal dari sub-bab sebelumnya. Tabel di bawah mengumpulkan yang paling mungkin kamu temui, dengan sub-bab tempat pesan itu dibahas lengkap.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`non-exhaustive patterns:` `&Pembayaran::Debit { .. }` `not covered`',
            'Varian baru belum punya arm di salah satu `match`',
            'Tambahkan arm dengan perlakuan sebenarnya, sub-bab 5.3',
          ],
          [
            '`expected` `u32`, `found` `&u32`',
            'Variabel dari pola atas pinjaman dikirim ke fungsi yang meminta nilai',
            'Dereference dengan `*diterima`, sub-bab 4.4',
          ],
          [
            '`missing field` `member` `in initializer of` `Pesanan`',
            'Satu field tidak diisi saat membuat pesanan',
            'Isi semua field, sub-bab 5.1',
          ],
          [
            '`cannot assign to` `pesanan.member`',
            'Pesanan dibuat tanpa `mut`',
            '`let mut pesanan`, sub-bab 5.1',
          ],
          [
            '`else` `clause of` `let...else` `does not diverge`',
            'Blok `else` lupa `continue`',
            'Akhiri dengan `continue` atau `return`, sub-bab 5.5',
          ],
          [
            '`attempt to subtract with overflow` saat nomor 0',
            'Nomor 0 dikurangi 1 sebelum diperiksa',
            'Tangani 0 dengan `break` sebelum `get`, sub-bab 2.6',
          ],
        ],
      ),
      p(
        'Baris kedua patut diperhatikan, karena belum muncul sebagai pesan sungguhan di bab ini. Bila tanda bintang di `rupiah(*diterima)` dihapus, compiler menolak dengan `E0308`, expected `u32`, found `&u32`, dan menyarankan dereference. Pesannya sama dengan kasus pinjaman lain yang sudah kamu lihat, hanya asalnya yang berbeda, yaitu pola `match` atas pinjaman.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung menulis logika sebelum menentukan tipe data',
            'Alurnya sudah jelas di kepala',
            'Kesepakatan seperti posisi tuple tersebar di seluruh program dan sulit diubah',
          ],
          [
            'Menyimpan pilihan sebagai angka di seluruh program, misalnya 1 untuk tunai',
            'Kasir memang mengetik angka',
            'Ubah angka menjadi enum di satu tempat, lalu sisa program bekerja dengan enum yang diperiksa compiler',
          ],
          [
            'Menambahkan varian baru lalu menambal setiap `match` dengan `_`',
            'Compiler berhenti protes',
            'Pemeriksaan kelengkapan hilang untuk varian berikutnya',
          ],
          [
            'Menaruh status member di variabel terpisah dari pesanan',
            'Status member hanya dipakai di satu tempat',
            'Begitu program tumbuh, nilai yang berkaitan harus dikirim bersama-sama ke mana-mana',
          ],
        ],
      ),

      p(
        'Kesalahan kedua adalah inti desain program ini. Teks dan angka dari kasir diubah menjadi tipe yang tepat sedekat mungkin dengan tempat ia masuk, di `baca_angka`, `get`, dan `terima_pembayaran`. Sesudah melewati pintu itu, sisa program hanya bekerja dengan `Menu`, `Pesanan`, dan `Pembayaran`, yang bentuknya dijamin compiler.',
      ),
      callout(
        'info',
        'Rust Dasar selesai',
        'Lima bab Rust Dasar membawamu dari memasang Rust sampai menyusun program kasir dengan struct dan enum. Rust Menengah melanjutkan dari sini, yaitu daftar pesanan yang bisa tumbuh dengan `Vec`, penanganan error dengan `Result` dan tanda tanya, module, generic, trait, dan testing. Program kasir ini akan terus menemanimu di sana.',
      ),

      references(
        {
          label: 'Defining an Enum',
          href: 'https://doc.rust-lang.org/stable/book/ch06-01-defining-an-enum.html',
          source: 'The Rust Programming Language',
          note: 'Varian berbentuk struct seperti Move { x, y }',
        },
        {
          label: 'Methods',
          href: 'https://doc.rust-lang.org/stable/book/ch05-03-method-syntax.html',
          source: 'The Rust Programming Language',
        },
        {
          label: 'Concise Control Flow with if let and let...else',
          href: 'https://doc.rust-lang.org/stable/book/ch06-03-if-let.html',
          source: 'The Rust Programming Language',
        },
        {
          label: 'Enum Option',
          href: 'https://doc.rust-lang.org/std/option/enum.Option.html',
          source: 'The Rust Standard Library',
        },
      ),
    ],
  ),
];
