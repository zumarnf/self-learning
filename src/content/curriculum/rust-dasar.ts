import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsMemulai } from './rust-dasar/memulai/lessons';
import { lessons as lessonsNilaiTipe } from './rust-dasar/nilai-tipe/lessons';
import { lessons as lessonsFungsiAlur } from './rust-dasar/fungsi-alur/lessons';
import { lessons as lessonsOwnership } from './rust-dasar/ownership/lessons';
import { lessons as lessonsStructEnum } from './rust-dasar/struct-enum/lessons';

/**
 * Rust Dasar — the first category of the Rust track.
 *
 * Written for a reader who has never programmed in Rust and may never have programmed at all
 * (plans/jalur-rust/planning.md, K1 and K3). It follows The Rust Programming Language book and the
 * official tool documentation, explained in our own words, with examples from the same Kopi Pagi
 * world used by the Python and Data Science tracks. No third-party crate is used in this category
 * (K14), so every example builds offline with the standard library only.
 *
 * Every code block and transcript is replayed exactly as shown with Rust 1.100.1 by
 * plans/jalur-rust/alat/periksa.sh, and every block of output is compared whole with what the
 * terminal printed (K5). States the runner cannot recreate, such as a machine without a C compiler
 * or before Rust is installed, are recorded once in plans/jalur-rust/bukti/ and checked against
 * the lesson text instead.
 */

const memulai = defineChapter({
  slug: 'memulai-rust',
  number: 1,
  title: 'Memulai Rust',
  summary:
    'Apa itu Rust dan kenapa compiler-nya teliti, memasang Rust dengan rustup di Linux, macOS, dan Windows, menulis dan meng-compile program pertama dengan rustc, membuat project dengan Cargo, lalu membaca pesan error dan warning compiler bagian demi bagian.',
  objectives: [
    'Menjelaskan arti compile sebelum jalan, membedakan source code dari executable, serta membedakan versi compiler, channel, dan edition',
    'Memasang Rust lewat rustup beserta linker-nya, lalu memastikan terminal memanggil rustc dari folder yang benar dengan --version dan which',
    'Menulis file .rs pertama, meng-compile-nya dengan rustc, menjalankan executable hasilnya, dan merapikan kode dengan rustfmt',
    'Membuat project dengan cargo new, membaca Cargo.toml, serta memilih antara cargo build, cargo run, cargo check, dan cargo build --release',
    'Membaca pesan error dan warning dari judul, lokasi, label, dan help, memperbaiki dari pesan paling atas, dan memakai rustc --explain',
  ],
  prerequisites: [],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-02: bab baru, bab pertama jalur Rust (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 53 transkrip lewat alat/periksa.sh, di image uji-rust:1.100
  //     (rust:1.100.1-slim, toolchain dinamai ulang menjadi stable-x86_64-unknown-linux-gnu
  //     dan diletakkan di /home/dimas/.cargo serta /home/dimas/.rustup), dua putaran, di folder
  //     /home/dimas/belajar-rust. Perintah dijalankan di pseudo-terminal lalu dirender pyte,
  //     sehingga yang dibandingkan adalah teks yang dilihat pembaca di layar
  //   - layar installer rustup asli untuk pengguna dimas di ubuntu:24.04
  //     (bukti/installer-rustup-hasil.txt)
  //   - rustc tanpa C compiler (bukti/tanpa-cc-hasil.txt) dan terminal sebelum Rust dipasang
  //     (bukti/rustc-tidak-ada-hasil.txt), dicocokkan utuh oleh runner lewat kapsinya
  //   - rustc --explain E0308 dengan less terpasang (bukti/explain-pager-hasil.txt)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - urutan pesan bukan urutan baris: E0425 di baris 3 dilaporkan sebelum E0308 di baris 2
  //   - cargo run yang memakai hasil lama tetap menampilkan ulang warning
  //   - parser pulih dari titik koma yang hilang, sehingga warning di baris lain tetap muncul
  //     bersama error-nya
  //   - E0425 menekan warning unused untuk nama yang salah ketik
  //   - rustc --explain membuka less, bukan mencetak langsung ke terminal
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - lokasi unclosed delimiter ditulis 4:2, runner menunjukkan 3:33
  //   - tanda kutip melengkung ditulis menghasilkan satu error, kenyataannya tiga
  //   - klaim ukuran unduhan dan perilaku sudo tanpa bukti dihapus
  reviewedAt: '2026-12-02',
  lessons: lessonsMemulai,
  quiz: [
    q(
      'rsd1-q1',
      'Dimas meng-compile `struk.rs` menjadi `struk`, lalu mengubah harga di `struk.rs` dan menyimpannya. Tanpa compile ulang, ia menjalankan `./struk`. Apa yang terjadi?',
      [
        'Program mencetak total dengan harga baru',
        'Program mencetak total dengan harga lama',
        'Terminal menolak karena `struk.rs` lebih baru daripada `struk`',
        'Rust otomatis meng-compile ulang sebelum menjalankan',
      ],
      1,
      'Yang dijalankan adalah executable hasil compile terakhir, bukan source code. Selama `rustc struk.rs` belum dijalankan lagi, `struk` masih berisi program lama. Tidak ada peringatan yang memberi tahu bahwa keduanya sudah berbeda, sehingga kesalahan ini sering membuat pemula mengira perubahannya tidak berpengaruh.',
    ),
    q(
      'rsd1-q2',
      'Sebuah project berisi `edition = "2024"` di `Cargo.toml`, dan `rustc --version` menjawab `rustc 1.100.1`. Pernyataan mana yang benar?',
      [
        'Edition 2024 berarti project ini butuh compiler versi 2024',
        'Edition dan versi compiler adalah dua penomoran berbeda, dan compiler 1.100.1 bisa meng-compile edition 2015 sampai 2024',
        'Baris edition boleh dihapus karena compiler selalu memakai edition terbaru',
        'Edition naik setiap enam minggu bersama versi compiler',
      ],
      1,
      'Versi compiler naik setiap enam minggu, sedangkan edition keluar sekitar tiga tahun sekali sebagai paket perubahan. Compiler yang sama bisa meng-compile semua edition. Baris edition jangan dihapus, karena tanpa baris itu Rust memakai edition 2015 demi kecocokan dengan kode lama.',
    ),
    q(
      'rsd1-q3',
      'Kamu sedang menulis kode dan hanya ingin tahu apakah compiler menerimanya, tanpa perlu menjalankannya. Perintah Cargo mana yang paling cocok?',
      ['`cargo run`', '`cargo build --release`', '`cargo check`', '`cargo new`'],
      2,
      '`cargo check` menjalankan seluruh pemeriksaan compiler tetapi melewati langkah membuat executable, sehingga sering jauh lebih cepat. `cargo run` membangun lalu menjalankan, `cargo build --release` membangun versi teroptimasi yang compile-nya lebih lama, dan `cargo new` membuat project baru.',
    ),
    q(
      'rsd1-q4',
      '`cargo run` menampilkan `warning: unused variable` untuk nama `diskon`, lalu program mencetak `Total: 54000`. Padahal pelanggan member seharusnya mendapat potongan. Apa tindakan yang paling tepat?',
      [
        'Membiarkannya, karena warning tidak menghentikan program',
        'Mengganti nama menjadi `_diskon` sesuai saran help',
        'Memakai `diskon` dalam hitungan total, karena warning ini menandai langkah yang terlupa',
        'Menjalankan `cargo build --release` supaya warning hilang',
      ],
      2,
      'Warning memang tidak menghentikan program, tetapi di sini ia menunjuk kesalahan sungguhan, yaitu potongan yang dihitung lalu tidak pernah dikurangkan. Awalan garis bawah hanya cocok bila nama itu memang sengaja tidak dipakai, dan di kasus ini justru menyembunyikan bug-nya. Build rilis tidak mengubah hasil pemeriksaan.',
    ),
    q(
      'rsd1-q5',
      'Compiler melaporkan dua error. Yang pertama `E0425` untuk nama `totl` di baris 3, yang kedua `E0308` untuk teks di baris 2. Cara kerja mana yang paling tepat?',
      [
        'Memperbaiki baris 2 dulu karena nomor barisnya lebih kecil',
        'Memperbaiki pesan paling atas, menjalankan `cargo check` lagi, lalu lanjut ke pesan berikutnya',
        'Menghapus kedua baris supaya program bisa di-compile',
        'Langsung menjalankan `rustc --explain` untuk setiap kode sebelum membaca pesannya',
      ],
      1,
      'Urutan pesan bukan urutan baris. Nama yang tidak dikenal ketahuan di tahap pemeriksaan yang lebih awal, sehingga baris 3 dilaporkan lebih dulu. Error compiler sering saling berkaitan, jadi perbaiki satu, periksa ulang, lalu lanjutkan. Penjelasan lengkap dari `rustc --explain` baru perlu bila judul, label, dan help belum cukup.',
    ),
  ],
  practice: {
    id: 'rust-dasar/memulai-rust',
    title: 'Praktik bab ini',
    items: [
      'Pasang Rust lewat rustup sesuai sistem operasimu, buka terminal baru, lalu pastikan `rustc --version`, `cargo --version`, dan `rustup --version` menjawab dengan nomor versi',
      'Jalankan `which rustc`, atau `where rustc` di Windows, dan pastikan alamatnya berada di folder `.cargo/bin`',
      'Buat folder `belajar-rust`, tulis `menu_saya.rs` yang mencetak nama kedai dan tiga baris menu, compile dengan `rustc`, lalu jalankan executable-nya',
      'Acak indentasi `menu_saya.rs`, jalankan `rustfmt menu_saya.rs`, dan bandingkan hasilnya dengan sebelum dirapikan',
      'Buat project dengan `cargo new kasir`, baca isi `Cargo.toml`, lalu coba `cargo check`, `cargo run`, dan `cargo build --release` dan perhatikan baris `Finished` dari masing-masing',
      'Sengaja buat empat kesalahan dari sub-bab 1.5, yaitu teks untuk `u32`, nama salah ketik, titik koma hilang, dan kurung kurawal tidak ditutup. Untuk masing-masing, catat judul, lokasi, dan label yang menunjuk perbaikannya',
    ],
  },
});

const nilaiTipe = defineChapter({
  slug: 'nilai-dan-tipe',
  number: 2,
  title: 'Nilai dan Tipe Data',
  summary:
    'Variabel yang immutable secara bawaan, mut, dan shadowing, integer dan float beserta pembagian bulat dan overflow, bool dan char, tuple dan array, konstanta dan format println!, lalu membaca ketikan kasir dengan read_line dan parse untuk kasir interaktif pertama.',
  objectives: [
    'Membuat variabel dengan let, memilih antara let, let mut, dan shadowing, serta membedakan membuat variabel baru dari mengubah variabel lama',
    'Memilih tipe integer dan float yang sesuai, menghitung persen dengan pembagian bulat dalam urutan yang benar, dan menjelaskan overflow di mode debug dan release',
    'Menyusun syarat dengan operator perbandingan dan operator logika beserta kurungnya, serta membedakan char dari teks dan byte dari karakter',
    'Mengelompokkan nilai dengan tuple dan array, membongkarnya dengan destructuring, mencetaknya dengan format debug, dan menghindari index di luar batas',
    'Menyimpan nilai tetap sebagai konstanta dan mencetak struk berkolom rata dengan lebar, perataan, isian, dan presisi di println!',
    'Membaca ketikan dengan read_line, membersihkannya dengan trim, mengubahnya dengan parse, dan membaca pesan panic saat ketikan tidak sesuai',
  ],
  prerequisites: [{ category: 'rust-dasar', chapter: 'memulai-rust' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-03: bab baru (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 78 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, termasuk ketikan kasir di sub-bab 2.6 yang diketik runner ke pseudo-terminal
  //   - 68 file Rust di materi diperiksa rustfmt --check, 64 bersih dan 4 sisanya memang sengaja
  //     salah tata bahasa untuk bagian error
  //   - klaim di luar transkrip dijalankan terpisah, misalnya -7 / 2, 'Z' < 'a', empat E0384
  //     bila mut dihapus dari latihan saldo, dan ketikan -2, 3.5, serta 300 untuk parse
  //   - 21 URL rujukan dibuka dan judul serta bagian yang disebut dicocokkan
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - lint arithmetic_overflow menangkap stok + 10, tetapi tidak menangkap omzet harian dikali
  //     365 lalu dikali 3, sehingga program panic saat berjalan dan --release mencetak 632532704
  //   - help untuk array campuran menyarankan ["Latte"; 22000], dan help untuk use std::io yang
  //     terlupa menyarankan i8::stdin() dan cargo add io
  //   - {:.2} membulatkan 0.125 menjadi 0.12, ke genap terdekat
  //   - -3.5 as u32 menjadi 0, 300 as u8 menjadi 44
  //   - "★★★★".len() bernilai 12, sehingga program rating sub-bab 2.1 salah untuk simbol bintang
  //   - baris panic Rust 1.100 memuat nomor thread yang berubah tiap jalan, sehingga runner
  //     menyamarkannya (uji-runner.py dua kasus baru), dan pesan panic diawali baris kosong
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - baris format! disalin sebagai Kepada: Dimas, runner menunjukkan Kasir: Dimas
  //   - kolom panic ParseFloatError ditulis 44, runner menunjukkan 43
  //   - rujukan Rust API Guidelines berada di rust-lang.github.io di luar /rustup/, diganti
  //     Rust Style Guide di doc.rust-lang.org
  reviewedAt: '2026-12-03',
  lessons: lessonsNilaiTipe,
  quiz: [
    q(
      'rsd2-q1',
      'Total pesanan member 64000. Berapa hasil `5 / 100 * total` di Rust?',
      ['`3200`', '`0`', '`3200.0`', 'Error compile karena hasilnya pecahan'],
      1,
      'Kali dan bagi dikerjakan dari kiri ke kanan, jadi yang pertama dihitung adalah `5 / 100`. Pembagian dua integer membuang pecahan, sehingga 0,05 menjadi 0, dan 0 dikali berapa pun tetap 0. Program ter-compile dan berjalan tanpa warning. Urutan yang benar untuk persen dengan integer adalah kalikan dulu, `total * 5 / 100`.',
    ),
    q(
      'rsd2-q2',
      'Variabel `bintang` berisi teks `"****"` dan ingin diganti dengan jumlah bintangnya, `bintang.len()`. Cara mana yang diterima compiler?',
      [
        '`let mut bintang = "****";` lalu `bintang = bintang.len();`',
        '`let bintang = "****";` lalu `bintang = bintang.len();`',
        '`let bintang = "****";` lalu `let bintang = bintang.len();`',
        'Tidak ada, tipe variabel tidak pernah bisa berganti',
      ],
      2,
      'Shadowing dengan `let` membuat variabel baru, sehingga tipenya boleh berbeda dari variabel lama. Variabel `mut` boleh berganti nilai tetapi tidak berganti tipe, jadi pilihan pertama ditolak dengan `E0308`. Pilihan kedua juga ditolak. Compiler melaporkan `E0308` lebih dulu karena tipenya berganti, padahal tanpa `mut` variabel itu memang tidak boleh diberi nilai baru sama sekali.',
    ),
    q(
      'rsd2-q3',
      'Program menghitung omzet tiga cabang dengan `u32`, dan hasilnya 4.927.500.000, lebih besar dari `u32::MAX`. Compiler tidak menolak. Apa yang terjadi saat dijalankan dengan `cargo run --release`?',
      [
        'Program berhenti dengan panic attempt to multiply with overflow',
        'Program mencetak angka yang salah tanpa peringatan apa pun',
        'Rust otomatis mengubah tipenya menjadi `u64`',
        'Program mencetak `u32::MAX`, yaitu 4294967295',
      ],
      1,
      'Mode release tidak memeriksa overflow demi kecepatan, sehingga angkanya berputar ke awal dan program mencetak 632.532.704 tanpa pesan apa pun. Panic hanya terjadi di mode debug, yaitu `cargo run` biasa. Rust tidak pernah mengganti tipe diam-diam, dan berhenti di batas atas hanya terjadi bila kamu memakai `saturating_mul`.',
    ),
    q(
      'rsd2-q4',
      'Ulasan pelanggan tersimpan sebagai `"★★★★"`. Berapa hasil `.len()` untuk teks itu?',
      ['`4`', '`12`', '`16`', '`1`'],
      1,
      '`.len()` pada teks menghitung byte, bukan karakter. Simbol bintang padat memakai tiga byte dalam UTF-8, sehingga empat bintang menjadi 12 byte. Untuk menghitung karakter, pakai `.chars().count()`, yang menghasilkan 4. Nilai 16 adalah ukuran empat `char` yang berdiri sendiri, bukan panjang teks.',
    ),
    q(
      'rsd2-q5',
      'Kasir mengetik `3` lalu Enter, tetapi program berhenti dengan `ParseIntError { kind: InvalidDigit }`. Kodenya `let jumlah: u32 = jumlah.parse().expect("Jumlah harus angka");`. Apa penyebabnya?',
      [
        'Tipe `u32` tidak bisa menerima angka 3',
        '`trim` terlupa, sehingga baris baru dari tombol Enter ikut diubah dan bukan angka',
        '`read_line` tidak menyimpan angka, hanya huruf',
        'Pesan di `expect` harus berbahasa Inggris',
      ],
      1,
      '`read_line` menyimpan semua yang diketik, termasuk karakter baris baru dari tombol Enter. Karakter itulah yang dianggap bukan angka oleh `parse`. Tambahkan `trim` sebelum `parse`, `jumlah.trim().parse()`. Pesan di `expect` boleh berbahasa apa saja.',
    ),
    q(
      'rsd2-q6',
      'Apa yang dicetak `println!("{:.2}", 0.125);`?',
      ['`0.13`', '`0.12`', '`0.125`', '`0.1`'],
      1,
      'Precision `.2` meminta dua angka di belakang koma. Dokumentasi `std::fmt` menjelaskan bahwa angka yang tepat di tengah dibulatkan ke genap terdekat, bukan selalu ke atas seperti di sekolah. 0,125 berada tepat di tengah antara 0,12 dan 0,13, dan 2 adalah angka genap, sehingga hasilnya 0,12.',
    ),
  ],
  practice: {
    id: 'rust-dasar/nilai-dan-tipe',
    title: 'Praktik bab ini',
    items: [
      'Buat project `stok`, tulis program yang mengurangi stok cup dengan `-=`, lalu hapus `mut` dan baca pesan `E0384` beserta saran perbaikannya',
      'Cetak batas `u8`, `u32`, dan `u64` dengan `MIN` dan `MAX`, lalu hitung diskon 5 persen untuk total 64.050 dengan urutan kali dulu dan bagi dulu, dan jelaskan selisihnya',
      'Tulis aturan promo pagi dengan dan tanpa kurung, lalu uji dengan member dan bukan member sampai kamu menemukan kombinasi yang membuat keduanya berbeda',
      'Simpan penjualan seminggu dalam array `[u32; 7]`, hitung total dan rata-ratanya, lalu coba ambil `penjualan[7]` dan baca pesan compiler-nya',
      'Cetak papan menu dengan tiga konstanta harga, judul di tengah garis, nama rata kiri, dan harga rata kanan',
      'Jalankan kasir interaktif dari studi kasus sub-bab 2.6, lalu coba ketikan dua, Enter kosong, `2 gelas`, dan `300`, dan catat jenis kegagalan untuk masing-masing',
    ],
  },
});

const fungsiAlur = defineChapter({
  slug: 'fungsi-dan-alur',
  number: 3,
  title: 'Fungsi dan Alur Program',
  summary:
    'Memecah program menjadi fungsi berparameter dan bernilai kembalian, beda statement dan expression beserta titik koma yang menghapus nilai, if sebagai expression, perulangan loop, while, dan for, lalu kasir interaktif yang mencetak rupiah bertitik ribuan dan bertanya ulang saat ketikan salah.',
  objectives: [
    'Mendefinisikan dan memanggil fungsi dengan parameter bertipe dan nilai kembalian, serta menjelaskan kenapa variabel tidak terlihat dari fungsi lain',
    'Membedakan statement dari expression, memakai blok sebagai expression, dan menemukan titik koma atau tipe hasil yang membuat nilai menjadi unit',
    'Menulis if, else if, dan else dengan syarat bool, memakai if untuk mengisi variabel, dan keluar lebih awal dari fungsi dengan return',
    'Memilih antara for, while, dan loop, memakai range, break, break bernilai, dan continue, serta menghindari index yang meleset satu',
    'Menyusun program kasir dari fungsi-fungsi kecil, termasuk fungsi rupiah bertitik ribuan dan pembacaan angka yang bertanya ulang lewat match',
  ],
  prerequisites: [{ category: 'rust-dasar', chapter: 'nilai-dan-tipe' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-03: bab baru (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 54 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, termasuk lima sesi kasir interaktif yang diketik runner ke pseudo-terminal
  //   - 47 file Rust diperiksa rustfmt --check, 44 bersih. Tiga sisanya contoh error yang sengaja
  //     salah, dua karena tata bahasa dan satu if tanpa else yang ditulis satu baris (E0317)
  //   - klaim di luar transkrip dijalankan terpisah, misalnya E0308 bila JUMLAH_MENU diubah
  //     tanpa menambah menu, E0004 bila match tanpa cabang Err, dan E0106 yang ternyata tidak
  //     muncul untuk fungsi yang mengembalikan teks.trim()
  //   - 16 URL rujukan dibuka dan judul halamannya dicocokkan dengan label
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - harga_setelah_diskon(5, total) lolos compile lalu panic overflow di dalam fungsi
  //   - titik koma di akhir blok membuat error muncul di println, bukan di titik koma, dan saran
  //     {:?} dari note membuat program mencetak Bayar: () dengan warning yang menyarankan let _
  //   - annotation let bayar: u32 membuat compiler menunjuk langsung ke titik koma itu
  //   - fungsi tanpa tipe hasil menghasilkan E0277 panjang lebih dulu, akarnya di E0308 kedua
  //   - let hasil = stok = 120 diterima dan hasil bernilai unit
  //   - help untuk for gelas in stok menyarankan for mut gelas, yang ter-compile tetapi tidak
  //     mengubah array
  //   - else if dengan urutan naik tidak memberi warning walaupun satu cabang mustahil tercapai
  //   - 200000 gelas diterima baca_angka lalu panic overflow saat mencetak struk
  //   - help untuk u32 dibanding usize menyarankan try_into().unwrap()
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - baris terakhir transkrip parameter tanpa tipe salah salin, dan baris penutupnya terlewat
  //   - baris ringkasan warning Cargo terlewat karena eksperimen awal memakai cargo run -q
  //   - kalimat "JUMLAH_MENU dipakai di empat tempat", padahal lebih
  //   - label rujukan Reference untuk loop tidak sama dengan judul halamannya
  reviewedAt: '2026-12-03',
  lessons: lessonsFungsiAlur,
  quiz: [
    q(
      'rsd3-q1',
      'Fungsi `fn diskon_member(total: u32) -> u32 { total * 5 / 100; }` ditolak compiler. Apa penyebabnya?',
      [
        'Fungsi yang mengembalikan nilai wajib memakai kata `return`',
        'Titik koma mengubah baris terakhir menjadi statement, sehingga fungsi menghasilkan unit, bukan `u32`',
        'Parameter `total` tidak boleh bernama sama dengan variabel di `main`',
        '`u32` tidak bisa dikalikan dengan 5',
      ],
      1,
      'Nilai kembalian fungsi adalah expression terakhir di badannya. Titik koma mengubah expression itu menjadi statement, dan fungsi yang tidak punya expression terakhir menghasilkan unit. Compiler menolaknya dengan `expected` `u32`, `found` `()` dan menyarankan membuang titik koma. `return` boleh dipakai, tetapi tidak wajib.',
    ),
    q(
      'rsd3-q2',
      'Fungsi diskon bertingkat ditulis `if total >= 50_000 { 5 } else if total >= 100_000 { 10 } else { 0 }`. Berapa hasilnya untuk total 120000?',
      ['`10`', '`5`', '`0`', 'Error compile karena dua syarat tumpang tindih'],
      1,
      'Rust memeriksa syarat dari atas dan hanya menjalankan blok pertama yang syaratnya benar. 120.000 sudah memenuhi `total >= 50_000`, jadi hasilnya 5, dan cabang 10 tidak pernah tercapai untuk angka berapa pun. Compiler tidak memberi warning. Urutkan syarat `>=` dari angka terbesar.',
    ),
    q(
      'rsd3-q3',
      'Apa yang dicetak `let diskon = if member { total * 5 / 100 } else { "tidak ada" };` bila `member` bernilai `false`?',
      [
        '`tidak ada`',
        '`0`',
        'Tidak ada, kode ini ditolak compiler karena kedua cabang bertipe berbeda',
        'Program panic saat berjalan',
      ],
      2,
      '`if` yang mengisi variabel harus menghasilkan satu tipe di semua cabangnya, karena compiler harus tahu tipe `diskon` sebelum tahu cabang mana yang dijalankan. Cabang pertama integer dan cabang kedua teks, jadi compiler menolak dengan `if` `and` `else` `have incompatible types`, apa pun nilai `member`.',
    ),
    q(
      'rsd3-q4',
      'Berapa baris yang dicetak `for meja in 1..4 { println!("Meja {meja}"); }`?',
      ['`3`', '`4`', '`5`', '`1`'],
      0,
      'Range `1..4` dimulai dari 1 dan berhenti sebelum 4, jadi berisi 1, 2, dan 3. Untuk menyertakan 4, tulis `1..=4`. Bentuk tanpa tanda sama dengan justru cocok untuk index, karena array empat elemen punya index 0 sampai 3, yaitu `0..4`.',
    ),
    q(
      'rsd3-q5',
      'Dimas mengikuti saran `help` dan menulis `for mut gelas in stok { gelas -= 1; }` untuk `stok` berisi `[10, 8, 12]`. Apa isi `stok` sesudahnya?',
      [
        '`[9, 7, 11]`',
        '`[10, 8, 12]`, karena `gelas` hanya salinan elemen',
        '`[9, 8, 12]`, hanya elemen pertama yang berubah',
        'Program tidak ter-compile',
      ],
      1,
      'Pada setiap iterasi, `gelas` berisi salinan elemen array, bukan elemen itu sendiri. Mengurangi salinan tidak mengubah array. Program ter-compile dengan warning bahwa `gelas` tidak terpakai. Untuk mengubah isi array, buat array dengan `mut` lalu ubah lewat index, `stok[i] -= 1`.',
    ),
    q(
      'rsd3-q6',
      'Di program kasir sub-bab 3.5, kasir mengetik `2 gelas` saat ditanya Berapa gelas. Apa yang terjadi?',
      [
        'Program berhenti dengan panic `InvalidDigit` seperti di sub-bab 2.6',
        'Jumlah tercatat 2, karena kata gelas diabaikan',
        'Program mencetak teguran Ketik angka saja, lalu bertanya lagi',
        'Jumlah tercatat 0',
      ],
      2,
      '`baca_angka` memakai `match` atas hasil `parse`. Ketikan 2 gelas gagal di-`parse`, sehingga cabang `Err(_)` dijalankan dan mencetak teguran. Karena cabang itu tidak keluar dari `loop`, pertanyaan yang sama muncul lagi sampai kasir mengetik angka yang sah.',
    ),
  ],
  practice: {
    id: 'rust-dasar/fungsi-dan-alur',
    title: 'Praktik bab ini',
    items: [
      'Pindahkan hitungan subtotal, total, dan diskon dari program struk Bab 2 ke tiga fungsi bernilai kembalian, lalu pastikan angkanya tetap sama',
      'Tambahkan titik koma di baris terakhir salah satu fungsi itu, baca pesan compiler-nya, lalu ulangi dengan menghapus tipe hasilnya dan bandingkan kedua pesan',
      'Tulis fungsi ongkos kirim dengan return lebih awal untuk belanja besar, lalu uji dengan nilai tepat di setiap batas',
      'Hitung total, rata-rata, hari terlaris, dan jumlah hari di atas rata-rata dari array penjualan seminggu dengan for',
      'Tulis ulang fungsi rupiah tanpa melihat materi, lalu uji dengan 0, 999, 1000, 64050, dan 1250000',
      'Jalankan kasir sub-bab 3.5, tambahkan menu Teh tarik, dan coba ketikan nomor 0, nomor 9, huruf, Enter kosong, dan jumlah 200000',
    ],
  },
});

const ownership = defineChapter({
  slug: 'ownership',
  number: 4,
  title: 'Ownership dan Borrowing',
  summary:
    'Cara Rust mengelola memori tanpa garbage collector, yaitu ownership dan move, salinan dengan clone dan Copy, meminjam dengan reference, aturan satu pengubah atau banyak pembaca, slice dan arti sebenarnya dari &str, serta memilih antara String dan &str di signature fungsi.',
  objectives: [
    'Menjelaskan stack dan heap, tiga aturan ownership, dan kapan sebuah String berpindah atau dilepas',
    'Membedakan tipe Copy dari tipe yang berpindah, dan memutuskan kapan clone memang dibutuhkan',
    'Meminjamkan nilai dengan reference dan &mut, menerapkan aturan pinjam, serta membaca pesan E0382, E0499, E0502, dan E0597',
    'Memotong teks dan array dengan slice, menulis fungsi yang mengembalikan potongan masukannya, dan menghindari potongan di tengah karakter',
    'Memilih tipe parameter dan tipe hasil teks yang tepat, yaitu &str, &mut String, atau String',
  ],
  prerequisites: [{ category: 'rust-dasar', chapter: 'fungsi-dan-alur' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-03: bab baru (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 66 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran
  //   - 60 file Rust diperiksa rustfmt --check, semuanya bersih
  //   - klaim di luar transkrip dijalankan terpisah, yaitu gandakan dengan clone lebih dulu yang
  //     mencetak Latte dan Latte, dan lebih_panjang yang mengembalikan String
  //   - 17 URL rujukan dibuka dan judul halamannya dicocokkan dengan label
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - E0382 di dalam perulangan menyebut value moved here, in previous iteration of loop
  //   - E0382 untuk parameter String memberi note yang menyarankan pinjaman, selain help clone
  //   - help untuk E0508 menyarankan ref, kata kunci yang tidak dibahas jalur ini
  //   - clone adalah potret, sehingga keterangan yang ditambahkan sesudahnya tidak sampai ke dapur
  //   - pinjaman yang disimpan sebagai catatan nilai lama ditolak dengan E0506, sekaligus
  //     menangkap bug laporan sebelum 8 sesudah 8
  //   - angka posisi kode menu yang basi mencetak CR C tanpa error, versi slice ditolak E0502
  //   - slice teks di tengah huruf é panic dengan end byte index 4 is not a char boundary
  //   - fungsi dengan dua masukan &str yang mengembalikan &str ditolak E0106 dan menyarankan 'a
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - nama package di satu transkrip E0502 tertulis pesanan, seharusnya potong
  //   - judul kolom tabel kosong di dua tabel perbandingan
  //   - terjemahan harfiah salinan dangkal dan sumber kebenaran, ditangkap test istilah
  reviewedAt: '2026-12-03',
  lessons: lessonsOwnership,
  quiz: [
    q(
      'rsd4-q1',
      'Sesudah `let antrean = pesanan;` dengan `pesanan` bertipe `String`, Dimas menulis `println!("{pesanan}");`. Apa yang terjadi?',
      [
        'Mencetak isi pesanan, karena `antrean` hanya salinan',
        'Ditolak compiler dengan `E0382`, karena kepemilikan `pesanan` sudah berpindah ke `antrean`',
        'Mencetak teks kosong',
        'Program panic saat berjalan',
      ],
      1,
      '`String` tidak `Copy`, sehingga `let antrean = pesanan;` memindahkan kepemilikan. Yang disalin hanya pointer, panjang, dan kapasitas di stack, dan `pesanan` dinyatakan tidak sah supaya memori yang sama tidak dilepas dua kali. Compiler menolak pemakaian sesudahnya dengan `borrow of moved value`.',
    ),
    q(
      'rsd4-q2',
      'Variabel `a` berisi nilai berikut. Pada pilihan mana `a` masih sah dipakai sesudah `let b = a;`?',
      [
        '`String::from("Latte")`',
        '`(String::from("Latte"), 22_000)`',
        '`("Latte", 22_000)`',
        '`[String::from("Latte"), String::from("Teh tarik")]`',
      ],
      2,
      'Tuple dan array hanya `Copy` bila semua isinya `Copy`. `("Latte", 22_000)` berisi `&str` dan integer, keduanya `Copy`, jadi tuple itu disalin. Tiga pilihan lain berisi `String`, sehingga seluruh nilainya berpindah.',
    ),
    q(
      'rsd4-q3',
      'Dimas menulis `let untuk_dapur = catatan.clone();` lalu `catatan.push_str(", tanpa gula");`. Apa isi `untuk_dapur`?',
      [
        '`Latte, tanpa gula`',
        '`Latte`',
        'Kosong, karena sudah berpindah',
        'Program tidak ter-compile',
      ],
      1,
      '`clone` membuat salinan penuh pada saat itu, dengan isi di tempat berbeda di heap. Perubahan pada `catatan` sesudahnya tidak ikut ke salinan. Bila dapur perlu selalu membaca versi terbaru, pinjamkan catatan yang sama alih-alih membuat salinan.',
    ),
    q(
      'rsd4-q4',
      'Kenapa kode berikut ditolak? `let dibaca = &catatan; let diubah = &mut catatan; diubah.push_str("!"); println!("{dibaca}");`',
      [
        'Variabel tidak boleh dipinjam lebih dari sekali',
        'Pinjaman baca `dibaca` masih dipakai sesudah pinjaman ubah dibuat, dan keduanya tidak boleh bertumpang tindih',
        '`push_str` tidak bisa dipanggil lewat reference',
        '`println!` tidak bisa mencetak reference',
      ],
      1,
      'Pada satu waktu boleh ada satu pinjaman ubah atau banyak pinjaman baca, tidak keduanya. Masalahnya ada di pemakaian terakhir `dibaca` di `println!`, sesudah `diubah` dibuat. Bila `println!("{dibaca}")` dipindah ke sebelum `let diubah`, kode diterima, karena pinjaman berakhir di pemakaian terakhirnya.',
    ),
    q(
      'rsd4-q5',
      'Apa yang terjadi saat menjalankan `let awal = &ulasan[0..4];` dengan `ulasan` berisi `Café enak`?',
      [
        '`awal` berisi `Café`',
        '`awal` berisi `Caf`',
        'Program panic, karena posisi 4 berada di tengah huruf é yang memakai dua byte',
        'Ditolak compiler karena huruf é tidak boleh dipotong',
      ],
      2,
      'Posisi slice teks dihitung dalam byte. C, a, dan f memakai byte 0 sampai 2, dan é memakai byte 3 dan 4. Potongan yang berakhir di byte 4 jatuh di tengah é, dan Rust berhenti dengan panic `is not a char boundary` saat program berjalan, bukan saat compile.',
    ),
    q(
      'rsd4-q6',
      'Fungsi `sapa` hanya membaca nama untuk dicetak. Tipe parameter mana yang paling tepat?',
      ['`String`', '`&String`', '`&str`', '`&mut String`'],
      2,
      '`&str` hanya meminjam untuk dibaca, dan menerima teks literal, potongan, maupun pinjaman `String` berkat deref coercion. `String` memaksa pemanggil menyerahkan atau menyalin teksnya, `&String` menolak teks literal, dan `&mut String` meminta izin mengubah yang tidak dibutuhkan.',
    ),
  ],
  practice: {
    id: 'rust-dasar/ownership',
    title: 'Praktik bab ini',
    items: [
      'Buat sebuah String, pindahkan ke variabel lain, lalu coba pakai variabel asalnya dan baca ketiga label pada pesan E0382',
      'Kirim String ke fungsi di dalam perulangan dua putaran, baca pesan in previous iteration of loop, lalu perbaiki dengan pinjaman',
      'Buat tuple berisi &str dan angka, lalu tuple berisi String dan angka, dan buktikan mana yang disalin dan mana yang berpindah',
      'Tulis fungsi tambah_keterangan dengan &mut String dan fungsi kurangi_stok dengan &mut u32, lalu jelaskan kenapa hanya yang kedua butuh tanda bintang',
      'Tulis kata_pertama dan kata_terakhir yang mengembalikan &str, lalu panggil dengan String, potongan, dan teks literal',
      'Ambil fungsi baca_baris dari program kasir sub-bab 3.5 dan tulis fungsi bersihkan terpisah yang mengembalikan potongan tanpa spasi dan baris baru',
    ],
  },
});

const structEnum = defineChapter({
  slug: 'struct-dan-enum',
  number: 5,
  title: 'Struct, Enum, dan match',
  summary:
    'Membuat tipe sendiri dengan struct dan memberinya method di blok impl, menyatakan pilihan dengan enum dan memeriksanya dengan match yang wajib lengkap, mengganti null dengan Option, memakai if let dan let else, lalu menyusun ulang kasir interaktif dengan struct dan enum.',
  objectives: [
    'Mendefinisikan struct, membuat dan mengubah instance, mencetaknya dengan derive Debug, dan memakai tuple struct supaya satuan tidak tertukar',
    'Menulis method dengan &self, &mut self, dan self, serta associated function yang membuat instance',
    'Menyatakan pilihan dengan enum, termasuk varian yang membawa data, dan menanganinya dengan match yang lengkap',
    'Memakai Option untuk nilai yang mungkin tidak ada, termasuk checked_sub dan get, dan memilih antara match, unwrap_or, dan unwrap',
    'Menulis if let, let else, pola atau, dan pola range, serta memilih match bila setiap varian perlu keputusan sendiri',
  ],
  prerequisites: [{ category: 'rust-dasar', chapter: 'ownership' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-03: bab baru, bab terakhir Rust Dasar (plans/jalur-rust/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 52 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, termasuk dua sesi kasir interaktif di sub-bab 5.6
  //   - 45 file Rust diperiksa rustfmt --check, semuanya bersih. Program kasir 5.6 disalin ke
  //     materi oleh skrip dari file hasil rustfmt, bukan diketik ulang
  //   - klaim di luar transkrip dijalankan terpisah, yaitu E0004 untuk varian Kartu(_, _),
  //     E0004 24_u32..=u32::MAX bila penampung jam dihapus, method selesai(&self) yang bisa
  //     dipanggil dua kali, to_uppercase untuk kode lt, arm Debit yang membuat program kembali
  //     ter-compile, dan E0308 bila tanda bintang di rupiah(*diterima) dihapus
  //   - 17 URL rujukan dibuka dan judul halamannya dicocokkan dengan label
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - field yang hanya dibaca lewat derive Debug tetap memicu warning dead_code, begitu juga
  //     varian enum yang tidak pernah dibuat, sehingga program contoh membaca setiap field dan
  //     membuat setiap varian
  //   - enum buatan sendiri tidak Copy, sehingga mengirim Ukuran ke fungsi lalu mencetaknya
  //     ditolak E0382
  //   - E0004 untuk pinjaman menulis pola &Ukuran::Jumbo dengan tanda dan
  //   - pola range di match diperiksa celahnya, 0..=49_998 ditolak dengan 49999_u32 not covered
  //   - if let dengan else menyerap varian Voucher baru tanpa warning
  //   - E0369 untuk Option dikali angka, berbeda dengan contoh E0277 di Rust Book
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - nomor baris note di studi kasus method selesai salah hitung, 17 seharusnya 16
  //   - dua program belum sesuai rustfmt, lalu transkrip E0308 diperbarui dari runner
  //   - label rujukan Reference tidak sama dengan judul halamannya
  //   - judul kolom tabel kosong dan titik dua di tengah kalimat
  reviewedAt: '2026-12-03',
  lessons: lessonsStructEnum,
  quiz: [
    q(
      'rsd5-q1',
      'Struct `Pesanan` punya field `menu`, `harga`, dan `jumlah` dengan urutan itu. Apa hasil `let Pesanan { menu, jumlah, harga } = pesanan;` untuk Latte seharga 22000 sebanyak 2?',
      [
        '`jumlah` berisi 22000 dan `harga` berisi 2, karena urutannya tertukar',
        '`jumlah` berisi 2 dan `harga` berisi 22000, karena pembongkaran struct memakai nama',
        'Ditolak compiler karena urutan berbeda dengan definisi',
        'Hanya `menu` yang terisi',
      ],
      1,
      'Berbeda dengan tuple, pembongkaran struct mencocokkan variabel dengan field bernama sama, bukan dengan posisinya. Urutan penulisan tidak berpengaruh, sehingga bug tuple tertukar di sub-bab 2.4 tidak bisa terjadi dengan struct.',
    ),
    q(
      'rsd5-q2',
      'Method `selesai` hanya membaca field untuk menyusun teks, dan perlu dipanggil dua kali pada pesanan yang sama. Parameter pertama mana yang tepat?',
      ['`self`', '`&self`', '`&mut self`', 'Tidak perlu parameter `self`'],
      1,
      '`&self` meminjam untuk dibaca, sehingga pesanan tetap bisa dipakai sesudahnya. `self` mengambil alih kepemilikan dan membuat pemanggilan kedua ditolak dengan `E0382`. `&mut self` meminta izin mengubah yang tidak dibutuhkan, dan fungsi tanpa `self` adalah associated function yang dipanggil dengan dua titik dua.',
    ),
    q(
      'rsd5-q3',
      'Enum `Ukuran` mendapat varian baru `Jumbo`, tetapi `match` di fungsi `tambahan_harga` belum diperbarui dan tidak punya arm `_`. Apa yang terjadi?',
      [
        'Program berjalan dan Jumbo mendapat tambahan 0',
        'Program panic saat menerima Jumbo',
        'Compiler menolak dengan `E0004` dan menyebut `Jumbo` yang belum tercakup',
        'Compiler memilih arm terakhir untuk Jumbo',
      ],
      2,
      '`match` wajib lengkap. Varian yang tidak punya arm membuat program tidak di-compile, dan pesan `E0004` menyebut variannya serta menandai definisinya. Inilah keunggulan enum dibandingkan `char` dengan `else`, yang diam-diam memberi 0.',
    ),
    q(
      'rsd5-q4',
      'Fungsi `cari_harga` mengembalikan `Option<u32>`. Kenapa `cari_harga("LT") * 2` ditolak walaupun LT pasti ada di menu?',
      [
        'Karena LT tidak ditemukan',
        'Karena tipe hasilnya `Option<u32>`, bukan `u32`, dan isinya harus dikeluarkan dulu',
        'Karena perkalian harus memakai `checked_mul`',
        'Karena `Option` hanya bisa dipakai di dalam `if let`',
      ],
      1,
      'Compiler menilai tipe, bukan nilai yang kebetulan kita tahu. `Option<u32>` dan `u32` adalah tipe berbeda, sehingga kemungkinan `None` tidak bisa terlupa. Keluarkan isinya dengan `match`, `if let`, `let else`, atau `unwrap_or` sebelum dikalikan.',
    ),
    q(
      'rsd5-q5',
      'Apa yang terjadi saat menjalankan `cari_harga("lt").unwrap()` bila menu hanya mengenal kode berhuruf besar?',
      [
        'Mengembalikan 0',
        'Ditolak compiler',
        'Program panic dengan called `Option::unwrap()` on a `None` value',
        'Mengembalikan harga LT, karena huruf diabaikan',
      ],
      2,
      '`unwrap` mengeluarkan isi `Some` dan menghentikan program bila isinya `None`. Kode lt tidak cocok dengan pola `"LT"`, jadi hasilnya `None`. Pakai `match` atau `unwrap_or` untuk nilai yang datang dari ketikan pengguna.',
    ),
    q(
      'rsd5-q6',
      'Laporan kas memakai `if let Pembayaran::Tunai(uang) = bayar { ... } else { non_tunai += 1; }`. Lalu varian `Voucher` ditambahkan ke enum. Apa yang terjadi?',
      [
        'Compiler menolak karena `Voucher` tidak tercakup',
        'Voucher diam-diam dihitung sebagai non tunai tanpa warning',
        'Voucher diabaikan sepenuhnya',
        'Program panic saat bertemu voucher',
      ],
      1,
      '`if let` dengan `else` tidak diperiksa kelengkapannya. Blok `else` menampung semua varian selain `Tunai`, termasuk varian baru. Dengan `match` tanpa `_`, compiler akan menolak dan memaksa keputusan untuk `Voucher`.',
    ),
  ],
  practice: {
    id: 'rust-dasar/struct-dan-enum',
    title: 'Praktik bab ini',
    items: [
      'Ganti tuple pesanan dari sub-bab 2.4 dengan struct Pesanan, cetak dengan derive Debug, lalu buktikan bahwa pembongkaran dengan urutan nama berbeda tetap benar',
      'Tambahkan blok impl berisi baru, subtotal dengan &self, dan tambah dengan &mut self, lalu coba ubah satu method menjadi self dan baca pesan compiler-nya',
      'Buat enum Ukuran dengan method tambahan_harga dan mililiter, lalu tambahkan varian Jumbo dan perbaiki setiap match yang ditunjuk compiler',
      'Tulis cari_harga yang mengembalikan Option, lalu bongkar hasilnya dengan match, if let, let else, dan unwrap_or',
      'Tulis ulang aturan diskon bertingkat dengan pola range, lalu buat celah satu angka dan baca angka yang disebut compiler',
      'Jalankan kasir sub-bab 5.6, tambahkan cara bayar debit, dan ikuti pesan E0004 sampai program kembali ter-compile',
    ],
  },
});

export const rustDasar = defineCategory({
  slug: 'rust-dasar',
  track: 'rust',
  order: 1,
  title: 'Rust Dasar',
  tagline: 'Dari rustup sampai program pertama yang lolos compiler',
  description:
    'Fondasi bahasa Rust untuk pemula. Dimulai dari memasang Rust, menulis program pertama, memakai Cargo, dan membaca pesan error compiler, lalu nilai dan tipe data, fungsi dan alur program, ownership dan borrowing, sampai struct dan enum, semuanya dengan contoh dari kasir Kopi Pagi.',
  chapters: [memulai, nilaiTipe, fungsiAlur, ownership, structEnum],
});
