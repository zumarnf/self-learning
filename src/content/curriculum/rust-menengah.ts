import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsClosure } from './rust-menengah/closure-iterator/lessons';
import { lessons as lessonsError } from './rust-menengah/error/lessons';
import { lessons as lessonsGeneric } from './rust-menengah/generic-trait/lessons';
import { lessons as lessonsKoleksi } from './rust-menengah/koleksi/lessons';
import { lessons as lessonsModule } from './rust-menengah/module/lessons';
import { lessons as lessonsTesting } from './rust-menengah/testing/lessons';

/**
 * Rust Menengah — the second category of the Rust track.
 *
 * For a reader who finished Rust Dasar and now writes programs whose data grows while they run,
 * whose errors must be reported instead of panicking, and whose code no longer fits in one file
 * (plans/jalur-rust/planning.md, K1). The chapter list was fixed when the category started:
 * collections, error handling, packages and modules, generics with traits and lifetimes, testing,
 * then closures and iterators with a command line project. Chapters are registered one at a time
 * as each is written and verified (K8).
 *
 * Every code block and transcript is replayed exactly as shown with Rust 1.100.1 by
 * plans/jalur-rust/alat/periksa.sh, and every block of output is compared whole with what the
 * terminal printed (K5).
 */

const koleksi = defineChapter({
  slug: 'koleksi',
  number: 1,
  title: 'Koleksi',
  summary:
    'Menyimpan data yang jumlahnya baru diketahui saat program berjalan. Vec untuk daftar berurutan, cara mengulang dan mengubah isinya, String sebagai koleksi byte UTF-8, HashMap untuk mencari dengan kunci beserta BTreeMap untuk urutan yang pasti, lalu program rekap penjualan harian yang memakai ketiganya.',
  objectives: [
    'Membuat dan mengubah Vec dengan vec!, push, pop, insert, dan remove, serta memilih antara kurung siku dan get',
    'Mengulang vector dengan &v, &mut v, dan v, dan menjelaskan apa yang terjadi pada vector sesudahnya',
    'Menyusun teks dengan push_str, tanda plus, dan format!, serta menjelaskan kenapa String tidak bisa diberi index angka',
    'Menyimpan dan memperbarui pasangan kunci dan nilai dengan HashMap, insert, dan entry, serta memilih BTreeMap saat urutan penting',
    'Memilih koleksi dari pertanyaan yang diajukan pada data dan memeriksa ketikan di satu pintu masuk',
  ],
  prerequisites: [{ category: 'rust-dasar', chapter: 'struct-dan-enum' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-04: bab baru, bab pertama Rust Menengah (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 54 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, termasuk satu sesi rekap interaktif berisi delapan ketikan di sub-bab 1.5
  //   - 49 file Rust diperiksa rustfmt --check, semuanya bersih. Program rekap 1.5 dan tiga
  //     program pendeknya disalin ke materi oleh alat/gen-praktik-m1-5.py dari file di
  //     kasus/rekap/, dan setiap transkrip ditulis ulang dari keluaran runner oleh
  //     alat/isi-transkrip.py, bukan diketik tangan
  //   - 11 URL rujukan dibuka, judul halamannya dicocokkan dengan label, dan setiap kalimat yang
  //     menyebut isi Rust Book atau dokumentasi standard library dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - index 10 pada Vec tidak ditolak compiler seperti pada array, programnya panic saat jalan
  //   - E0382 untuk for tanpa tanda dan menyebut pemanggilan tersembunyi into_iter
  //   - E0502 untuk push di dalam for atas vector yang sama memberi help dengan dua jalan keluar,
  //     dan jalan kedua (kumpulkan di vector lain) dipakai sebagai perbaikan
  //   - huruf e ditambah tanda aksen terpisah tampak sama dengan é, tetapi 7 byte dan 6 char,
  //     dan == menghasilkan false
  //   - split(' ') dengan spasi ganda menghasilkan potongan kosong yang ditolak parse
  //   - E0597 untuk Vec<&str> yang menyimpan pinjaman dari teks per putaran membawa note khusus
  //     koleksi, collection that stores borrowed references
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - rujukan ke Menu::baru di sub-bab 5.2, padahal yang ada Pesanan::baru
  //   - klaim bahwa Rust API Guidelines memilih slice, tidak dicek dan berada di luar host yang
  //     diizinkan, diganti alasan dari sub-bab 4.6
  //   - sel tabel E0308 menulis Option<&{integer}>, padahal map bertipe u32 mencetak Option<&u32>
  //   - baris Total rekap kurang satu kolom dari baris menu
  //   - rujukan latihan bab 8 ditaruh di halaman Common Collections, padahal ada di halaman hash map
  reviewedAt: '2026-12-04',
  lessons: lessonsKoleksi,
  quiz: [
    q(
      'rsm1-q1',
      'Kenapa program berikut ditolak compiler? `let pertama = &antrean[0]; antrean.push(25_000); println!("{pertama}");`',
      [
        'Karena `antrean` tidak punya elemen pertama',
        'Karena `push` bisa memindahkan seluruh isi vector ke ruang baru, sehingga `pertama` bisa menunjuk memori yang sudah dilepas',
        'Karena reference ke elemen vector tidak pernah diizinkan',
        'Karena `push` hanya boleh dipanggil sebelum vector dibaca',
      ],
      1,
      'Bila kapasitas tidak cukup, `push` memesan ruang baru dan menyalin semua elemen ke sana. Compiler tidak tahu apakah itu akan terjadi, jadi ia menolak pinjaman baca yang masih dipakai sesudah pinjaman ubah, dengan `E0502`. Reference ke elemen boleh dipakai selama tidak ada `push` di tengahnya.',
    ),
    q(
      'rsm1-q2',
      '`menu` bertipe `Vec<String>`. Sesudah `for nama in menu { ... }`, baris `println!("{}", menu.len());` ditolak. Perbaikan mana yang paling tepat bila perulangan hanya mencetak nama?',
      [
        '`for nama in menu.clone()`',
        '`for nama in &menu`',
        '`for nama in &mut menu`',
        'Pindahkan `println!` ke dalam perulangan',
      ],
      1,
      'Tanpa tanda dan, `for` memanggil `into_iter` dan mengambil alih vector. `&menu` meminjam untuk dibaca, sehingga vector tetap utuh. `clone` juga berjalan, tetapi menyalin semua teks tanpa alasan, dan `&mut` meminta izin mengubah yang tidak dibutuhkan.',
    ),
    q(
      'rsm1-q3',
      'Apa hasil `"André".len()` dan `"André".chars().count()` bila é ditulis sebagai satu karakter?',
      ['5 dan 5', '6 dan 5', '5 dan 6', '6 dan 6'],
      1,
      '`len` menghitung byte UTF-8, dan é memakai dua byte, 195 dan 169. `chars` menghitung Unicode scalar value, dan é adalah satu `char`. Bila é ditulis sebagai e ditambah tanda aksen terpisah, hasilnya menjadi 7 dan 6, walaupun tampilannya sama.',
    ),
    q(
      'rsm1-q4',
      'Sesudah `let pesanan = menu + &ukuran;` dengan `menu` dan `ukuran` bertipe `String`, variabel mana yang masih bisa dipakai?',
      ['Keduanya', 'Hanya `menu`', 'Hanya `ukuran`', 'Tidak ada, keduanya berpindah ke `pesanan`'],
      2,
      'Tanda plus memanggil `add(self, s: &str)`. Parameter pertama `self` mengambil alih `menu`, sedangkan parameter kedua hanya meminjam `ukuran`. `format!("{menu}{ukuran}")` meminjam keduanya bila `menu` masih dibutuhkan.',
    ),
    q(
      'rsm1-q5',
      'Stok LT di `HashMap` bernilai 15, lalu datang 10 lagi. Baris mana yang membuat stok menjadi 25?',
      [
        '`stok.insert(String::from("LT"), 10);`',
        '`stok.entry(String::from("LT")).or_insert(10);`',
        '`*stok.entry(String::from("LT")).or_insert(0) += 10;`',
        '`stok.get("LT").copied().unwrap_or(0) + 10;`',
      ],
      2,
      '`insert` menimpa nilai lama menjadi 10. `or_insert(10)` tidak melakukan apa pun karena LT sudah ada. Pilihan terakhir menghitung 25 tetapi tidak menyimpannya. Hanya `entry` dengan `or_insert(0)` lalu tambah lewat tanda bintang yang memperbarui nilai berdasarkan nilai lama.',
    ),
    q(
      'rsm1-q6',
      'Laporan harian dicetak dengan mengulang `HashMap` berisi jumlah gelas per kode. Kenapa laporan ini bermasalah walaupun angkanya benar?',
      [
        'Karena `HashMap` tidak bisa diulang dengan `for`',
        'Karena urutan `HashMap` sembarang dan bisa berubah setiap program dijalankan',
        'Karena `HashMap` selalu mengurutkan dari angka terbesar',
        'Karena `HashMap` menghapus kunci yang sudah dicetak',
      ],
      1,
      'Rust Book dan dokumentasi `HashMap` menyebut urutan iterasinya sembarang, dan cara `HashMap` menyusun isinya diacak untuk setiap program. Untuk laporan yang dicetak, pakai `BTreeMap`, yang selalu urut berdasarkan kunci, atau cari kunci dengan urutan yang ditulis sendiri.',
    ),
  ],
  practice: {
    id: 'rust-menengah/koleksi',
    title: 'Praktik bab ini',
    items: [
      'Ganti array jumlah gelas di kasir sub-bab 3.5 dengan Vec yang bertambah setiap ada pesanan, lalu ambil pesanan dengan get dan tangani None',
      'Tulis harga_nomor untuk nomor antrean yang dimulai dari 1, lalu uji dengan nomor 0 dan nomor sesudah pesanan terakhir',
      'Simpan struk sebagai Vec berisi enum Baris, cetak dengan match, lalu tambahkan varian baru dan ikuti pesan compiler',
      'Pecah ketikan dengan split dan dengan split_whitespace, lalu bandingkan hasilnya untuk spasi ganda',
      'Hitung penjualan per kode dengan entry dan or_insert, lalu cetak dengan BTreeMap',
      'Jalankan rekap sub-bab 1.5, tambahkan menu Matcha di daftar_menu, dan pastikan tidak ada kode lain yang perlu diubah',
    ],
  },
});

const errorHandling = defineChapter({
  slug: 'error-handling',
  number: 2,
  title: 'Error Handling',
  summary:
    'Membedakan error yang menandakan bug dari kegagalan yang bisa diharapkan. panic! dan backtrace untuk yang pertama, Result, operator tanda tanya, dan tipe error buatan sendiri untuk yang kedua, lalu program rekap ditulis ulang supaya menu dibaca dari file dan setiap penolakan membawa alasannya.',
  objectives: [
    'Membaca pesan panic dan menelusuri asalnya dengan RUST_BACKTRACE',
    'Menangani Result dari read_to_string dan parse dengan match, termasuk membedakan ErrorKind',
    'Meneruskan error dengan operator tanda tanya, memakai Box dyn Error, dan mengubah Option menjadi Result dengan ok_or',
    'Membuat tipe error berbentuk enum beserta impl Display, From, dan Error',
    'Memilih panic atau Result untuk setiap kegagalan, dan menulis pesan error yang menyebut file, baris, dan alasannya',
  ],
  prerequisites: [{ category: 'rust-menengah', chapter: 'koleksi' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-04: bab baru (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 49 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, termasuk sesi rekap interaktif sembilan ketikan di sub-bab 2.5, backtrace dengan
  //     RUST_BACKTRACE=1, dan file menu yang hilang lewat mv di dalam transkrip
  //   - 38 file Rust diperiksa rustfmt --check, semuanya bersih. Program 2.4 dan 2.5 disalin dari
  //     kasus/error-sendiri/ dan kasus/praktik-error/ oleh alat/gen-templat.py, dan setiap
  //     transkrip ditulis ulang dari keluaran runner oleh alat/isi-transkrip.py
  //   - 13 URL rujukan dibuka dan judulnya dicocokkan, dan setiap kalimat yang menyebut isi Rust
  //     Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - let jumlah: u32 = parse()? tanpa From memberi E0271 yang membingungkan, sedangkan
  //     parse::<u32>()? memberi E0277 yang menyebut From, sehingga materi memakai bentuk kedua
  //   - panic = "abort" tidak mengubah apa pun yang terlihat di terminal, sehingga hanya disebut
  //     dari Book tanpa transkrip
  //   - fs::write yang hasilnya diabaikan hanya memicu warning unused Result, programnya tetap
  //     mencetak Catatan disimpan
  //   - insert pada HashMap diam-diam menimpa kode menu ganda, dipakai sebagai studi kasus 2.5
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - judul halaman Book bab 12 sudah berganti menjadi Redirecting Errors to Standard Error
  //   - dua program belum sesuai rustfmt, dan pesan harga rusak berbunyi harga 22rb invalid digit
  //   - dua ringkasan memuat dua titik dua di tengah kalimat
  //   - transkrip studi kasus folder kerja berpindah folder tanpa kembali, sehingga contoh
  //     berikutnya akan berjalan di luar project
  reviewedAt: '2026-12-04',
  lessons: lessonsError,
  quiz: [
    q(
      'rsm2-q1',
      'Panic terjadi di `src/main.rs:2:5` di dalam fungsi `ambil`, yang dipanggil dari banyak tempat. Bagaimana cara mengetahui pemanggil mana yang mengirim index salah?',
      [
        'Membaca baris kedua pesan panic',
        'Menjalankan ulang dengan `env RUST_BACKTRACE=1 cargo run` dan membaca backtrace dari atas sampai file sendiri, lalu ke bawah',
        'Mengganti `cargo run` dengan `cargo build --release`',
        'Menambahkan `panic = "abort"` di `Cargo.toml`',
      ],
      1,
      'Lokasi panic hanya menyebut tempat panic terjadi. Backtrace mendaftar setiap fungsi yang sedang berjalan, dan baris sesudah `ambil` menyebut fungsi pemanggilnya beserta nomor barisnya. Build release tidak menyertakan debug symbols, dan abort tidak menambah informasi.',
    ),
    q(
      'rsm2-q2',
      'Program membaca `menu.txt` yang mungkin belum dibuat di komputer kasir. Penanganan mana yang paling tepat?',
      [
        '`fs::read_to_string("menu.txt").unwrap()`',
        '`fs::read_to_string("menu.txt").expect("menu.txt ada")`',
        '`match` atas hasilnya, dengan pesan yang menyebut file dan saran bila `ErrorKind::NotFound`',
        'Mengembalikan teks kosong bila gagal',
      ],
      2,
      'File yang belum dibuat adalah kegagalan yang bisa diharapkan, jadi ditangani dengan `Result`, bukan panic. Teks kosong menyamarkan kegagalan sebagai menu tanpa isi. `match` memberi kesempatan menulis pesan yang bisa ditindaklanjuti.',
    ),
    q(
      'rsm2-q3',
      'Fungsi bertipe `Result<u32, io::Error>` memakai `baris.parse::<u32>()?`. Kenapa compiler menolak?',
      [
        'Karena tanda tanya tidak boleh dipakai dua kali dalam satu fungsi',
        'Karena tanda tanya mengubah error lewat `From`, dan tidak ada `From<ParseIntError>` untuk `io::Error`',
        'Karena `parse` tidak mengembalikan `Result`',
        'Karena tanda tanya hanya untuk `Option`',
      ],
      1,
      'Tanda tanya memanggil `From` untuk mengubah error ke tipe error milik fungsi. `io::Error` tidak punya konversi dari `ParseIntError`. Ganti tipe error fungsi dengan `Box<dyn Error>`, atau buat tipe error sendiri yang mengimplementasikan `From<ParseIntError>`.',
    ),
    q(
      'rsm2-q4',
      'Di fungsi bertipe `Result<u32, String>`, `cari_harga(kode)?` ditolak karena `cari_harga` mengembalikan `Option<u32>`. Perbaikan mana yang benar?',
      [
        '`cari_harga(kode).unwrap()`',
        '`cari_harga(kode).ok_or(format!("kode {kode} tidak ada"))?`',
        'Mengubah tipe fungsi menjadi `Option<u32>` lalu memanggil `Ok`',
        '`Some(cari_harga(kode))?`',
      ],
      1,
      'Tanda tanya tidak mengubah `Option` menjadi `Result` sendiri. `ok_or` mengubah `None` menjadi `Err` berisi alasan yang kamu berikan, lalu tanda tanya meneruskannya. `unwrap` membuat kode yang tidak ada menjadi panic.',
    ),
    q(
      'rsm2-q5',
      'Kenapa Bu Rina bisa menghitung kode yang tidak dikenal dengan `if let ErrorPesanan::KodeTidakAda(_) = error`, tetapi tidak dengan aman bila error-nya bertipe `String`?',
      [
        'Karena `String` tidak bisa dicetak',
        'Karena enum dibedakan dari jenisnya, sedangkan `String` hanya bisa dibandingkan isinya, dan mengubah satu kata pesan merusak perbandingan',
        'Karena `if let` hanya bekerja untuk tipe buatan sendiri',
        'Karena `String` tidak bisa disimpan di `Vec`',
      ],
      1,
      'Varian enum adalah bagian dari tipe dan diperiksa compiler. Pesan `String` bisa berubah kapan saja tanpa ada yang memperingatkan, sehingga perbandingan teks gagal diam-diam. Kalimat untuk manusia tetap ada lewat `impl Display`.',
    ),
    q(
      'rsm2-q6',
      'Saat membaca `menu.txt`, kode KS muncul dua kali dengan harga berbeda. Menurut panduan bab ini, apa yang sebaiknya dilakukan program?',
      [
        'Memakai harga terakhir, karena `insert` memang menimpa',
        'Panic, karena data rusak berarti bug di program',
        'Mengembalikan error yang menyebut file dan baris kode ganda itu, lalu berhenti sebelum kasir mulai',
        'Melewati baris kedua dengan `continue` tanpa laporan',
      ],
      2,
      'File menu adalah data dari luar, jadi kesalahannya bisa diharapkan dan ditangani dengan `Result`. Menimpa atau melewati diam-diam membuat harga salah tanpa ada yang tahu. Pesan yang menyebut baris membuat Bu Rina bisa langsung memperbaikinya.',
    ),
  ],
  practice: {
    id: 'rust-menengah/error-handling',
    title: 'Praktik bab ini',
    items: [
      'Buat panic dari fungsi yang dipanggil dua fungsi lain, lalu temukan pemanggilnya lewat backtrace',
      'Baca file dengan read_to_string, ganti nama file-nya dengan mv, dan tangani NotFound dengan pesan yang menyarankan tindakan',
      'Tulis fungsi penjumlah setoran dengan match, lalu ganti dengan tanda tanya dan Box dyn Error',
      'Tambahkan nomor baris dan isi baris ke pesan error parse, lalu bandingkan dengan pesan aslinya',
      'Buat enum ErrorPesanan dengan impl Display, From, dan Error, lalu tambahkan varian baru dan ikuti pesan compiler',
      'Jalankan rekap sub-bab 2.5 dengan menu yang hilang, harga yang rusak, dan kode ganda, lalu baca setiap pesannya',
    ],
  },
});

const packageModule = defineChapter({
  slug: 'module',
  number: 3,
  title: 'Package, Crate, dan Module',
  summary:
    'Menyusun kode yang mulai besar. Package berisi library dan beberapa program, module dan path beserta aturan privasinya, field privat yang menjaga invariant, use dan pub use, module yang dipecah ke file, lalu crate pertama dari crates.io, rand 0.10.4, dengan Cargo.lock yang mengunci versinya.',
  objectives: [
    'Membedakan package, binary crate, dan library crate, lalu memakai library dari beberapa program di package yang sama',
    'Menyusun module dengan mod, menulis path absolut dan relatif, serta membuka item dengan pub di setiap tingkat',
    'Menjaga invariant dengan field privat dan fungsi pembuat, serta memakai use, as, dan pub use secara idiomatis',
    'Memecah module ke file dan menjelaskan kenapa sebuah file cukup dideklarasikan sekali',
    'Menambahkan crate dari crates.io, membaca arti versinya, dan memakai Cargo.lock serta cargo tree',
  ],
  prerequisites: [{ category: 'rust-menengah', chapter: 'error-handling' }],
  stackVersions: ['Rust 1.100.1', 'rand 0.10.4'],
  // 2026-12-04: bab baru (plans/jalur-rust/). rand 0.10.4 dipilih user lewat Dependency Version
  // Gate, bersama keputusan merekam unduhan pertama sekali dengan jaringan.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 39 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan, dengan rand dari cache registry di luar repository
  //   - dua transkrip unduhan pertama direkam sekali dengan jaringan oleh kasus/unduh/rekam.sh ke
  //     bukti/unduh-rand-hasil.txt, karena urutan baris Downloaded dan Compiling berubah tiap
  //     dijalankan. Runner tetap menjalankan perintahnya offline lalu mencocokkan teksnya ke bukti,
  //     dibuktikan tiga kasus baru di alat/uji-runner.py
  //   - 46 file Rust diperiksa rustfmt --check, 45 bersih. Satu sengaja salah, kopi-pagi:: yang
  //     dibaca compiler sebagai pengurangan
  //   - 13 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Cargo 1.100 memberi warning unused dependency sebelum rand dipakai kode
  //   - mod menu; di main.rs dan lib.rs membuat note menyesatkan, multiple different versions of
  //     crate kasir, dan menyarankan cargo tree yang tidak menemukan apa pun
  //   - glob import yang tertutup fungsi lokal hanya memberi warning unused import
  //   - kode rand 0.8 dari tutorial lama ditolak dengan E0425 untuk thread_rng
  //   - angka dari rand::rng() tidak dicetak, karena berubah tiap jalan. Contoh mencetak sifat
  //     hasilnya, dan contoh seed mencetak angka pasti
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - isi-transkrip.py menimpa transkrip bukti dengan layar offline, kini melewati kapsi bukti
  //   - kapsi bukti tertolak sebelum perintahnya jalan, sehingga Cargo.toml tanpa rand
  //   - dua judul Book berganti, perumpamaan restoran tidak persis seperti Book, dan klaim alasan
  //     Book memilih rand tidak ada di Book, diganti data crates.io
  reviewedAt: '2026-12-04',
  lessons: lessonsModule,
  quiz: [
    q(
      'rsm3-q1',
      'Package `kopi-pagi` berisi `src/lib.rs`, `src/main.rs`, dan `src/bin/laporan.rs`. Berapa crate di dalamnya, dan bagaimana `main.rs` memanggil fungsi `pub fn rupiah` di `lib.rs`?',
      [
        'Satu crate, dengan `rupiah` langsung',
        'Tiga crate, dengan `kopi_pagi::rupiah`',
        'Tiga crate, dengan `kopi-pagi::rupiah`',
        'Dua crate, dengan `crate::rupiah`',
      ],
      1,
      'Ada satu library crate dan dua binary crate. Bagi `main.rs`, library adalah crate lain yang dipanggil lewat namanya, dengan tanda hubung diganti garis bawah. `kopi-pagi` dibaca compiler sebagai pengurangan.',
    ),
    q(
      'rsm3-q2',
      '`mod menu { pub fn harga() {} }` ditulis di `lib.rs`. Kenapa `kasir::menu::harga()` dari `main.rs` ditolak?',
      [
        'Karena `harga` tidak `pub`',
        'Karena module `menu` sendiri privat, dan setiap tingkat path harus `pub`',
        'Karena `main.rs` harus menulis `mod menu;` lebih dulu',
        'Karena fungsi dari library tidak bisa dipanggil dari program',
      ],
      1,
      '`pub fn` hanya membuka fungsi bagi yang bisa melihat `menu`. Module `menu` masih privat, sehingga `main.rs` tidak bisa melihatnya. `pub mod menu` membuka tingkat itu. Menulis `mod menu;` di `main.rs` justru membuat module kedua.',
    ),
    q(
      'rsm3-q3',
      '`pub struct Jumlah { gelas: u32 }` punya `pub fn baru` yang menolak 0. Apa yang terjadi bila program lain menulis `Jumlah { gelas: 0 }`?',
      [
        'Berhasil, karena struct-nya `pub`',
        'Panic saat program berjalan',
        'Ditolak compiler dengan `E0451`, karena field `gelas` privat',
        'Berhasil, tetapi nilainya diganti menjadi 1',
      ],
      2,
      '`pub struct` tidak membuat field-nya publik. Field privat tidak bisa diisi dari luar module, sehingga satu-satunya jalan adalah `Jumlah::baru` yang memeriksa angkanya. Inilah cara field privat menjaga invariant.',
    ),
    q(
      'rsm3-q4',
      'Program menulis `use kasir::*;` dan juga punya fungsi lokal `rupiah`, sedangkan library juga punya `rupiah`. Apa yang terjadi?',
      [
        'Compiler menolak karena ada dua `rupiah`',
        'Fungsi library yang dipakai',
        'Fungsi lokal yang dipakai tanpa error, dan satu-satunya petunjuk adalah warning unused import',
        'Program panic saat memanggil `rupiah`',
      ],
      2,
      'Nama yang ditulis langsung di file menutupi nama dari glob import tanpa error. Itulah alasan Rust Book mengingatkan bahaya glob. `use kasir::rupiah;` dengan nama yang jelas membuat compiler menolak dua `rupiah` di scope yang sama.',
    ),
    q(
      'rsm3-q5',
      'Di `Cargo.toml` tertulis `rand = "0.10.4"`. Versi mana yang boleh dipakai Cargo?',
      [
        'Hanya 0.10.4',
        'Dari 0.10.4 sampai sebelum 0.11.0',
        'Dari 0.10.4 sampai sebelum 1.0.0',
        'Versi terbaru apa pun',
      ],
      1,
      'Cargo Book menjelaskan bahwa untuk crate berawalan 0, angka kedua menandai perubahan yang tidak kompatibel. Versi persis yang dipakai dikunci `Cargo.lock`, dan baru berubah saat `cargo update` dijalankan.',
    ),
    q(
      'rsm3-q6',
      'Undian pelanggan harus bisa diperiksa ulang oleh siapa pun. Pembuat angka acak mana yang tepat?',
      [
        '`rand::rng()`, karena diisi seed oleh sistem operasi',
        '`StdRng::seed_from_u64` dengan seed yang diumumkan lebih dulu, dengan `Cargo.lock` yang mengunci versi `rand`',
        'Angka dari jam komputer saat undian',
        'Tidak bisa, angka acak memang tidak bisa diulang',
      ],
      1,
      'Seed yang sama memberi urutan yang sama, sehingga hasilnya bisa diulang. Dokumentasi `StdRng` menyebut algoritmanya bisa berganti di versi `rand` mendatang, jadi versinya perlu dikunci, atau pakai generator yang dinamai menurut algoritmanya.',
    ),
  ],
  practice: {
    id: 'rust-menengah/module',
    title: 'Praktik bab ini',
    items: [
      'Pindahkan rupiah ke lib.rs, lalu pakai dari main.rs dan dari program kedua di folder bin',
      'Susun library kasir menjadi module menu dan struk, lalu panggil harga dengan path absolut, relatif, dan super',
      'Buat Jumlah dengan field privat dan fungsi baru, lalu coba isi field-nya dari main.rs dan baca pesan compiler',
      'Buka ulang Jumlah dari akar crate dengan pub use, lalu ganti use di main.rs',
      'Pecah module menu ke menu.rs dan folder menu, lalu tambahkan module makanan',
      'Tambahkan rand 0.10.4, baca Cargo.lock dan cargo tree, lalu buat undian dengan seed yang bisa diulang',
    ],
  },
});

const genericTrait = defineChapter({
  slug: 'generic-trait',
  number: 4,
  title: 'Generic, Trait, dan Lifetime',
  summary:
    'Menulis kode sekali untuk banyak tipe dengan generic, menyatakan kemampuan bersama dengan trait, mensyaratkan kemampuan itu dengan trait bound, mengenali trait standar yang di-derive atau ditulis sendiri, lalu lifetime annotation untuk fungsi dan struct yang meminjam data.',
  objectives: [
    'Menarik fungsi kembar menjadi satu fungsi generic, lalu menulis struct dan method generic beserta method untuk satu tipe konkret',
    'Mendefinisikan trait dengan default implementation, membawanya ke scope dengan use, dan menjelaskan orphan rule',
    'Memilih antara impl Trait, trait bound, dan klausa where, serta mengenali batas mengembalikan impl Trait',
    'Memakai derive untuk Debug, Clone, PartialEq, PartialOrd, dan Default, menjelaskan urutan PartialOrd, dan menulis Display yang menghormati lebar kolom',
    'Menulis lifetime annotation pada fungsi dan struct, membaca tiga aturan elision, dan memilih antara meminjam dan memiliki data',
  ],
  prerequisites: [{ category: 'rust-menengah', chapter: 'module' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-04: bab baru (plans/jalur-rust/). Tanpa crate pihak ketiga.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 61 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - program sub-bab 4.3 sampai 4.5 disalin ke materi oleh alat/gen-templat.py dari file di
  //     kasus/generic-trait/, dan 59 file blok semuanya lolos rustfmt --check
  //   - 10 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - PartialOrd hasil derive membandingkan nama sebelum harga, sehingga americano 30000 lebih
  //     kecil dari latte 22000
  //   - write! di dalam Display mengabaikan lebar {:>12} tanpa warning, dan f.pad memperbaikinya
  //   - Rust 1.100 memberi warning mismatched_lifetime_syntaxes untuk fn urai(teks: &str) -> Baris
  //   - E0308 untuk -> impl Ringkas menyarankan Box<dyn Ringkas>, trait object di Rust Mahir
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - baris format! milik Kue tidak lolos rustfmt, dipecah dengan let total
  //   - rujukan silang ke sub-bab 1.5 untuk tempat baca yang dikosongkan ternyata tidak ada di sana
  //   - judul halaman vector di Book bukan judul bagian enum-nya
  reviewedAt: '2026-12-04',
  lessons: lessonsGeneric,
  quiz: [
    q(
      'rsm4-q1',
      '`fn terbesar<T>(daftar: &[T]) -> &T` membandingkan `item > besar` di dalamnya. Kenapa compiler menolak?',
      [
        'Karena slice tidak bisa diberi type parameter',
        'Karena `T` boleh tipe apa saja, termasuk yang tidak bisa dibandingkan, sehingga butuh `T: PartialOrd`',
        'Karena fungsi generic tidak boleh mengembalikan reference',
        'Karena `T` harus ditulis `t` dengan huruf kecil',
      ],
      1,
      'Compiler memeriksa fungsi generic untuk semua tipe yang mungkin. Operasi lebih besar hanya ada pada tipe yang mengimplementasikan `PartialOrd`, jadi syarat itu harus ditulis sebagai trait bound.',
    ),
    q(
      'rsm4-q2',
      'Trait `Ringkas` ada di `kasir::struk`, dan `main.rs` hanya menulis `use kasir::menu::Minuman;`. Apa yang terjadi pada `latte.ringkas()`?',
      [
        'Berjalan, karena `Minuman` mengimplementasikan `Ringkas`',
        'Ditolak dengan `E0599`, karena method trait hanya bisa dipakai bila trait-nya ada di scope',
        'Ditolak dengan `E0117`, karena orphan rule',
        'Panic saat program berjalan',
      ],
      1,
      'Implementasinya ada, tetapi method dari trait hanya terlihat bila trait-nya dibawa ke scope. Baris `help` menyarankan `use kasir::struk::Ringkas;`.',
    ),
    q(
      'rsm4-q3',
      'Mana yang diterima compiler di crate `kasir` milikmu?',
      [
        '`impl fmt::Display for Vec<u32>`',
        '`impl Ringkas for u32`, dengan `Ringkas` trait buatanmu',
        '`impl fmt::Display for Option<u32>`',
        'Ketiganya diterima',
      ],
      1,
      'Orphan rule mengizinkan implementasi bila trait atau tipenya milik crate-mu. `Display`, `Vec`, dan `Option` semuanya dari standard library, jadi dua pilihan lain ditolak dengan `E0117`.',
    ),
    q(
      'rsm4-q4',
      '`fn cetak_dua<T: Ringkas>(a: &T, b: &T)` dipanggil dengan `&latte` dan `&brownies`, minuman dan kue. Apa hasilnya?',
      [
        'Keduanya tercetak, karena keduanya `Ringkas`',
        '`E0308`, karena satu `T` berarti kedua parameter harus bertipe sama',
        '`E0277`, karena `Kue` tidak mengimplementasikan `Ringkas`',
        'Hanya `latte` yang tercetak',
      ],
      1,
      'Saat `a` diisi `&Minuman`, `T` ditetapkan menjadi `Minuman`. Agar tipe boleh berbeda, tulis `a: &impl Ringkas, b: &impl Ringkas`.',
    ),
    q(
      'rsm4-q5',
      '`#[derive(PartialEq, PartialOrd)] struct Menu { nama: String, harga: u32 }`. Americano 30.000 dibandingkan dengan latte 22.000. Berapa nilai `americano < latte`?',
      [
        '`false`, karena 30.000 lebih besar',
        '`true`, karena field pertama, `nama`, dibandingkan lebih dulu',
        'Ditolak compiler, karena struct tidak bisa dibandingkan',
        'Panic, karena `String` tidak bisa dibandingkan',
      ],
      1,
      '`PartialOrd` hasil derive membandingkan field sesuai urutan di definisi struct. Americano datang sebelum Latte menurut abjad, jadi harga tidak pernah dilihat.',
    ),
    q(
      'rsm4-q6',
      "`fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str`. Apa arti `'a` saat fungsi dipanggil?",
      [
        'Kedua masukan diperpanjang umurnya sampai akhir program',
        'Hasilnya sah selama masukan yang lebih pendek umurnya masih hidup',
        'Hasilnya sah selama masukan yang lebih panjang teksnya masih hidup',
        'Hasilnya selalu `static`',
      ],
      1,
      "Annotation tidak mengubah umur apa pun. `'a` menjadi lifetime yang sama-sama dimiliki kedua masukan, yaitu yang lebih pendek, dan compiler tidak melihat teks mana yang akan terpilih.",
    ),
  ],
  practice: {
    id: 'rust-menengah/generic-trait',
    title: 'Praktik bab ini',
    items: [
      'Tarik terbesar_harga dan terbesar_suhu menjadi satu fungsi generic, lalu ubah hasilnya menjadi Option untuk daftar kosong',
      'Buat struct Rentang yang generic dengan method memuat untuk semua tipe dan method lebar khusus rentang f64',
      'Tulis trait Ringkas dengan default implementation, pindahkan ke library, lalu tambah method catatan tanpa merusak implementasi lama',
      'Tulis cetak dengan impl Ringkas, cetak_dua dengan satu T, dan catat dengan klausa where, lalu bandingkan pesan compiler-nya',
      'Beri Rupiah impl Display yang menghormati lebar kolom dengan f.pad, lalu bandingkan dengan write!',
      'Tulis struct Baris yang meminjam dari teks pesanan, lalu ubah menjadi struct yang memiliki datanya saat hasilnya perlu disimpan',
    ],
  },
});

const testing = defineChapter({
  slug: 'testing',
  number: 5,
  title: 'Testing',
  summary:
    'Memeriksa kode secara otomatis dengan cargo test. Menulis dan membaca test dengan assert, assert_eq, dan assert_ne, menguji Result dan panic dengan should_panic, membedakan unit test dan integration test serta memilih test yang dijalankan, lalu menulis test lebih dulu dengan siklus merah, hijau, refactor.',
  objectives: [
    'Menulis test dengan #[test], assert, assert_eq, dan assert_ne, lalu membaca laporan cargo test termasuk left dan right saat gagal',
    'Menguji fungsi yang mengembalikan Result di jalur mulus dan jalur gagal, termasuk test yang mengembalikan Result',
    'Memastikan kode panic karena alasan yang benar dengan should_panic dan expected',
    'Menempatkan unit test dan integration test di tempatnya, lalu memilih test dengan filter nama, --lib, --test, ignore, dan --show-output',
    'Menulis fungsi baru dengan siklus test-first dan mereproduksi laporan bug dengan test sebelum memperbaikinya',
  ],
  prerequisites: [{ category: 'rust-menengah', chapter: 'generic-trait' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-05: bab baru (plans/jalur-rust/). Tanpa crate pihak ketiga.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 43 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - semua program disalin ke materi oleh alat/gen-templat.py dari file di kasus/testing/, dan
  //     38 file blok lolos rustfmt --check
  //   - 9 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - urutan baris test berubah antar jalan (6 urutan dalam 20 jalan), sehingga runner kini
  //     membandingkan baris test berurutan sebagai himpunan, dibuktikan kasus baru di uji-runner.py
  //   - baris warning build failed, waiting for other jobs muncul atau tidak tergantung waktu build,
  //     sehingga runner mengabaikannya
  //   - Rust 1.100 menaruh program test di target/debug/build/kasir/<hash>/out/
  //   - bug rupiah di dalam while lolos tiga test dan baru tertangkap angka 1.005.000
  //   - pajak f64 22000 kali 1,1 menjadi 24200.000000000004, sedangkan 18000 dan 35000 tepat
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - bug pertama yang dipilih untuk sub-bab 5.1 menggagalkan dua test sekaligus, bukan satu
  //   - map_err memakai closure yang baru diajarkan di Bab 6, diganti match
  //   - jumlah test pada dua kalimat sub-bab 5.4 salah hitung
  reviewedAt: '2026-12-05',
  lessons: lessonsTesting,
  quiz: [
    q(
      'rsm5-q1',
      'Sebuah fungsi di module `tests` lupa diberi `#[test]`. Apa yang dilaporkan `cargo test`?',
      [
        'Error compile, karena fungsi test wajib diberi atribut',
        'Test itu gagal',
        '`running 0 tests` dan ringkasan ok, dengan warning fungsi tidak pernah dipakai',
        'Test itu tetap dijalankan seperti biasa',
      ],
      2,
      'Tanpa `#[test]`, fungsi itu hanya fungsi biasa yang tidak pernah dipanggil. Ringkasannya tetap ok, jadi selalu periksa angka di baris `running`.',
    ),
    q(
      'rsm5-q2',
      '`assert_eq!(rupiah(1_005_000), "Rp1.005.000")` gagal dengan `left: "Rp1.5.000"`. Apa arti left?',
      [
        'Nilai yang diharapkan',
        'Argumen pertama, di sini hasil fungsi `rupiah`',
        'Nilai yang selalu salah',
        'Nama test yang gagal',
      ],
      1,
      'left adalah argumen pertama dan right argumen kedua. Rust Book menyebut urutannya bebas di Rust, jadi kebiasaan yang konsisten, hasil fungsi lebih dulu, membuat laporan mudah dibaca.',
    ),
    q(
      'rsm5-q3',
      'Test `#[should_panic]` untuk 25 gelas lolos, padahal pesan panic-nya jumlah gelas minimal 1. Apa yang terjadi?',
      [
        'Test-nya benar, karena kodenya memang panic',
        'should_panic tanpa expected lolos untuk panic apa pun, jadi alasan yang salah tidak tertangkap',
        'Rust otomatis memeriksa pesan panic',
        'Test itu sebenarnya gagal tetapi dilaporkan lolos',
      ],
      1,
      'Rust Book menyebut test should_panic lolos walaupun kodenya panic karena alasan lain. `#[should_panic(expected = "maksimal 20")]` memeriksa bahwa pesan panic memuat teks itu.',
    ),
    q(
      'rsm5-q4',
      'Fungsi privat `tiga_digit` di `src/lib.rs` dipanggil dari `tests/struk.rs`. Apa hasilnya?',
      [
        'Berjalan, karena keduanya test',
        'Ditolak dengan `E0603`, karena setiap file di folder tests adalah crate tersendiri yang hanya melihat bagian publik',
        'Berjalan bila diberi `use super::*;`',
        'Test itu di-ignore otomatis',
      ],
      1,
      'Integration test memakai library seperti crate lain. Fungsi privat diuji dengan unit test di module `tests` di file yang sama, yang boleh melihat item leluhurnya.',
    ),
    q(
      'rsm5-q5',
      'Kamu ingin melihat `println!` dari test yang lolos. Perintah mana yang benar?',
      [
        '`cargo test --show-output`',
        '`cargo test -- --show-output`',
        '`cargo run --show-output`',
        '`cargo test --lib --nocapture-all`',
      ],
      1,
      'Opsi untuk program test ditulis sesudah dua tanda minus. Tanpa itu, Cargo menolak `--show-output` dan menyarankan `-- --show-output`.',
    ),
    q(
      'rsm5-q6',
      'Bu Rina melaporkan kembalian 4.000 ditolak. Dalam test-first, apa langkah pertama?',
      [
        'Langsung mengganti `if` menjadi `while`',
        'Menulis test yang mereproduksi laporan itu dan memastikan test itu merah',
        'Menghapus test lama yang lolos',
        'Menambahkan `#[ignore]` pada test kembalian',
      ],
      1,
      'Test yang merah membuktikan bug-nya bisa diulang, lalu hijau sesudah perbaikan membuktikan bug-nya hilang. Test itu disimpan sebagai regression test.',
    ),
  ],
  practice: {
    id: 'rust-menengah/testing',
    title: 'Praktik bab ini',
    items: [
      'Tulis test rupiah untuk ratusan, ribuan, jutaan, dan nol di tengah, lalu rusak format di dalam while dan baca laporannya',
      'Ubah fungsi pajak dari f64 ke u32 dan bandingkan hasil test-nya',
      'Uji urai_jumlah di jalur mulus dan jalur gagal, termasuk test yang mengembalikan Result',
      'Tulis test should_panic dengan expected untuk batas 20 gelas, lalu tukar pesan panic dan lihat test-nya merah',
      'Pindahkan test struk ke folder tests, lalu jalankan dengan filter nama, --test, dan --show-output',
      'Tulis fungsi kembalian test-first sampai lima test hijau, lalu reproduksi bug kembalian 4.000 dengan test sebelum memperbaikinya',
    ],
  },
});

const closureIterator = defineChapter({
  slug: 'closure-iterator',
  number: 6,
  title: 'Closure, Iterator, dan Proyek CLI',
  summary:
    'Closure yang menangkap nilai di sekitarnya, iterator dengan adaptor dan method yang menghabiskannya, lalu program command line cari yang mencari kata di catatan kasir, dibangun dengan argumen, file, library yang teruji, environment variable, dan stderr, kemudian ditulis ulang dengan iterator.',
  objectives: [
    'Menulis closure, menjelaskan tiga cara menangkap nilai dan move, serta memilih FnOnce, FnMut, atau Fn dari cara closure dipakai',
    'Mengolah koleksi dengan iterator, map, filter, sum, dan collect, serta menjelaskan kenapa iterator malas',
    'Membaca argumen dan file, lalu melaporkan error pemakai dengan build milik Config, run, dan exit dari process',
    'Memisahkan logika ke library yang diuji, membaca environment variable, dan menulis error ke stderr',
    'Menulis ulang kode dengan iterator tanpa mengubah perilakunya, dibuktikan oleh test',
  ],
  prerequisites: [{ category: 'rust-menengah', chapter: 'testing' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-05: bab baru dan bab terakhir Rust Menengah (plans/jalur-rust/). Tanpa crate pihak ketiga.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 46 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - IGNORE_CASE=1 cargo run dan cargo run > hasil.txt dijalankan runner seperti shell, variabel
  //     hanya untuk satu perintah dan stdout ke file, dibuktikan empat kasus baru di uji-runner.py
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/closure-iterator/, 38 file
  //     blok lolos rustfmt --check
  //   - 13 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - total_cmp gagal E0599 pada vec literal {float}, dan saran help ke partial_cmp menyesatkan
  //   - map dengan println memberi dua warning, map_unit_fn dan unused Map
  //   - cargo run tanpa dua tanda minus tetap meneruskan argumen biasa, jadi dua tanda minus hanya
  //     wajib untuk argumen berawalan minus
  //   - Cargo tidak mencetak apa pun tambahan saat program keluar dengan process::exit(1)
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - klaim lupa dua tanda minus membuat Cargo mengambil argumen, ternyata salah
  //   - klaim semua test tetap hijau di studi kasus 6.5, padahal test argumen_kurang ikut merah
  //   - kalimat pembuka 6.1 yang tidak bisa dibuktikan
  reviewedAt: '2026-12-05',
  lessons: lessonsClosure,
  quiz: [
    q(
      'rsm6-q1',
      '`let diskon = 15;` lalu `fn potong(h: u32) -> u32 { h * diskon / 100 }` ditulis di dalam `main`. Kenapa ditolak?',
      [
        'Karena fungsi tidak boleh ditulis di dalam fungsi lain',
        'Karena fungsi `fn` tidak bisa menangkap variabel lokal, sedangkan closure bisa',
        'Karena `diskon` harus `mut`',
        'Karena tipe `diskon` tidak disebut',
      ],
      1,
      "Pesannya `E0434`, can't capture dynamic environment in a fn item. Closure `|h: u32| h * diskon / 100` boleh memakai `diskon` dari scope tempat ia dibuat.",
    ),
    q(
      'rsm6-q2',
      'Closure yang memanggil `catatan.push(keterangan)` dengan `keterangan` bertipe `String` dikirim ke `sort_by_key`. Apa hasilnya?',
      [
        'Berjalan, `keterangan` disalin otomatis',
        '`E0507`, karena closure itu memindahkan nilai tangkapan sehingga hanya `FnOnce`, padahal `sort_by_key` meminta `FnMut`',
        'Panic saat pengurutan',
        'Berjalan, tetapi urutannya acak',
      ],
      1,
      '`sort_by_key` memanggil closure berulang kali. Closure yang memindahkan nilai keluar hanya bisa dipanggil sekali.',
    ),
    q(
      'rsm6-q3',
      '`harga.iter().map(|h| h + 1_000);` ditulis sendirian dalam satu baris. Apa yang terjadi?',
      [
        'Setiap harga di `harga` naik 1.000',
        'Tidak terjadi apa pun, karena iterator malas, dan compiler memberi warning',
        'Error compile',
        'Harga baru dicetak',
      ],
      1,
      'Adaptor seperti `map` hanya menyiapkan iterator baru. Tanpa consuming adapter seperti `collect` atau `sum`, closure-nya tidak pernah dijalankan.',
    ),
    q(
      'rsm6-q4',
      'Kenapa `Config::build` mengembalikan `Result` alih-alih panic saat argumen kurang?',
      [
        'Karena panic tidak bisa dipakai di program command line',
        'Karena argumen yang kurang adalah kesalahan pemakai, yang harus dilaporkan dengan pesan yang jelas, bukan bug',
        'Karena `Result` lebih cepat dari panic',
        'Karena `env::args` tidak bisa panic',
      ],
      1,
      'Panic menampilkan pesan dan nomor baris untuk programmer. `Result` membiarkan `main` mencetak kalimat untuk pemakai lalu keluar dengan `process::exit(1)`.',
    ),
    q(
      'rsm6-q5',
      'Pesan error dicetak dengan `println!`, lalu program dijalankan dengan `cargo run > hasil.txt`. Di mana pesan itu?',
      [
        'Di layar',
        'Di `hasil.txt`, karena `println!` menulis ke stdout yang dialihkan',
        'Hilang sama sekali',
        'Di layar dan di file',
      ],
      1,
      'Pesan error sebaiknya ditulis dengan `eprintln!` ke stderr, yang tetap tampil di layar saat stdout dialihkan.',
    ),
    q(
      'rsm6-q6',
      'Baris `args.next();` di awal `Config::build` dihapus karena hasilnya tidak disimpan. Apa akibatnya pada `cargo run -- latte catatan.txt`?',
      [
        'Tidak ada, baris itu memang tidak berguna',
        'Kata yang dicari menjadi nama program dan nama file menjadi latte, sehingga file tidak ditemukan',
        'Program panic',
        'Program mencari kata catatan.txt',
      ],
      1,
      'Elemen pertama argumen adalah nama program. Tanpa membuangnya, semua argumen tergeser satu posisi. Test untuk `Config::build` menangkapnya.',
    ),
  ],
  practice: {
    id: 'rust-menengah/closure-iterator',
    title: 'Praktik bab ini',
    items: [
      'Tulis closure diskon yang memakai variabel dari main, lalu coba tulis ulang sebagai fn dan baca pesan compiler',
      'Urutkan menu dengan sort_by_key dan suhu f64 dengan sort_by dan total_cmp',
      'Hitung omzet dan jumlah gelas satu menu dengan filter, map, dan sum',
      'Bangun program cari yang membaca argumen dan file, dengan build milik Config dan run yang mengembalikan Result',
      'Pindahkan logika ke library, tulis test cari_baris lebih dulu, lalu tambahkan IGNORE_CASE dan eprintln',
      'Tulis ulang build milik Config dan pencarian dengan iterator, lalu tambahkan test untuk build milik Config',
    ],
  },
});

export const rustMenengah = defineCategory({
  slug: 'rust-menengah',
  track: 'rust',
  order: 2,
  title: 'Rust Menengah',
  tagline: 'Dari satu file sampai program yang teruji',
  description:
    'Lanjutan Rust Dasar untuk menulis program yang lebih besar. Kategori ini membahas koleksi seperti Vec, String, dan HashMap, penanganan error dengan Result dan tanda tanya, package, crate, dan module, generic, trait, dan lifetime, testing dengan cargo test, sampai closure dan iterator yang ditutup dengan proyek program command line, semuanya dengan contoh dari kasir Kopi Pagi.',
  chapters: [koleksi, errorHandling, packageModule, genericTrait, testing, closureIterator],
});
