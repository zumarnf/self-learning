import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsAsync } from './rust-mahir/async/lessons';
import { lessons as lessonsCargoPraktik } from './rust-mahir/cargo-praktik/lessons';
import { lessons as lessonsConcurrency } from './rust-mahir/concurrency/lessons';
import { lessons as lessonsFiturLanjutan } from './rust-mahir/fitur-lanjutan/lessons';
import { lessons as lessonsSmartPointer } from './rust-mahir/smart-pointer/lessons';
import { lessons as lessonsTraitObjectPattern } from './rust-mahir/trait-object-pattern/lessons';

/**
 * Rust Mahir — the third and last category of the Rust track.
 *
 * For a reader who finished Rust Menengah and now needs the tools of larger programs: smart
 * pointers, concurrency, async, trait objects and patterns, the advanced features, and Cargo beyond
 * a single package, closed by a final project (plans/jalur-rust/planning.md, K1). The chapter list
 * was fixed when the category started, on 2026-12-06. Chapters are registered one at a time as each
 * is written and verified (K8).
 *
 * Every code block and transcript is replayed exactly as shown with Rust 1.100.1 by
 * plans/jalur-rust/alat/periksa.sh, and every block of output is compared whole with what the
 * terminal printed (K5).
 */

const smartPointer = defineChapter({
  slug: 'smart-pointer',
  number: 1,
  title: 'Smart Pointer',
  summary:
    'Struktur data yang bertindak seperti pointer dan memiliki datanya. Box untuk tipe rekursif, trait Deref dan Drop yang membuat smart pointer terasa seperti reference dan membersihkan dirinya sendiri, Rc untuk banyak pemilik, RefCell untuk mengubah isi lewat reference immutable, dan Weak untuk memutus reference cycle.',
  objectives: [
    'Memakai Box untuk tipe rekursif dan menjelaskan kapan Vec lebih tepat daripada struktur berantai',
    'Mengimplementasikan Deref dan Drop untuk tipe sendiri, serta menjelaskan deref coercion dan urutan pelepasan nilai',
    'Membagikan satu nilai ke banyak pemilik dengan Rc dan membaca hitungannya',
    'Mengubah isi lewat reference immutable dengan RefCell, termasuk mock object di test dan gabungan Rc dengan RefCell',
    'Mengenali reference cycle dan memutusnya dengan Weak, termasuk pohon induk dan anak',
  ],
  prerequisites: [{ category: 'rust-menengah', chapter: 'closure-iterator' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-06: bab baru, bab pertama Rust Mahir (plans/jalur-rust/). Tanpa crate pihak ketiga.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 35 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - stack overflow saat rantai Box sejuta orang dilepas, dengan nomor thread yang disamarkan
  //     runner seperti baris panic, dibuktikan kasus baru di alat/uji-runner.py
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/smart-pointer/, 30 file blok
  //     lolos rustfmt --check
  //   - 12 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - let _ = Struk { .. } langsung menjalankan Drop, sedangkan let _kedua hidup sampai akhir scope
  //   - field struct dilepas sesuai urutan deklarasi, kebalikan dari variabel
  //   - Rust 1.100 dan Book sama-sama menulis RefCell already borrowed
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - klaim Book menyebut String dan Vec sebagai smart pointer, ternyata tidak ada di Book sekarang
  //   - klaim any diajarkan di Rust Menengah 6.2, ternyata tidak
  //   - judul kolom tabel kosong di sub-bab 1.4
  reviewedAt: '2026-12-06',
  lessons: lessonsSmartPointer,
  quiz: [
    q(
      'rsl1-q1',
      '`enum Antrean { Orang(String, Antrean), Habis }` ditolak `E0072`. Kenapa `Orang(String, Box<Antrean>)` diterima?',
      [
        'Karena Box menyalin antreannya',
        'Karena Box berukuran tetap seukuran pointer, sehingga ukuran Antrean bisa dihitung',
        'Karena Box membuat enum menjadi struct',
        'Karena Box mematikan pemeriksaan ukuran',
      ],
      1,
      'Tanpa perantara, setiap antrean berisi antrean lain tanpa ujung. Box hanya menyimpan pointer, jadi Antrean cukup seukuran String ditambah satu pointer, dan sisanya di heap.',
    ),
    q(
      'rsl1-q2',
      '`let _ = Struk { nomor: 1 };` ditulis di awal `main`, dan `Struk` punya `Drop` yang mencetak pesan. Kapan pesan itu tercetak?',
      [
        'Di akhir main',
        'Seketika, di akhir pernyataan itu, karena _ tidak membuat variabel',
        'Tidak pernah',
        'Saat program menerima ketikan',
      ],
      1,
      'Garis bawah sendirian adalah pola yang berarti abaikan, jadi nilainya tidak punya pemilik dan langsung dilepas. `let _struk` membuat variabel sungguhan yang hidup sampai akhir scope.',
    ),
    q(
      'rsl1-q3',
      'Menu dibungkus `Rc`, lalu `Rc::clone` dipanggil dua kali untuk dua pesanan. Variabel menu pertama di-drop. Apakah menunya dilepas?',
      [
        'Ya, karena variabel pertama yang membuatnya',
        'Tidak, karena masih ada dua pemilik dan strong count baru turun menjadi 2',
        'Ya, karena `Rc::clone` tidak menambah pemilik',
        'Program panic',
      ],
      1,
      'Nilai di dalam Rc baru dilepas saat pemilik terakhir selesai, saat strong count menjadi nol. Tidak ada pemilik yang istimewa.',
    ),
    q(
      'rsl1-q4',
      'Pengirim palsu di test perlu mencatat pesan, padahal method `kirim(&self, pesan: &str)` hanya menerima `&self`. Apa solusi yang dipilih Rust Book?',
      [
        'Mengubah trait menjadi &mut self',
        'Membungkus Vec pencatatnya dengan RefCell dan memakai borrow_mut',
        'Memakai static mut',
        'Mengganti Vec dengan array',
      ],
      1,
      'Mengubah trait hanya demi test merusak semua implementasi sungguhan. RefCell membiarkan isi diubah lewat reference immutable, dengan aturan pinjam yang diperiksa saat berjalan.',
    ),
    q(
      'rsl1-q5',
      'Di dalam `for baris in catatan.borrow().iter()`, sebuah fungsi memanggil `catatan.borrow_mut()`. Apa yang terjadi?',
      [
        'Error compile E0502',
        'Program berjalan normal',
        'Panic RefCell already borrowed saat program berjalan',
        'Isi catatan disalin otomatis',
      ],
      2,
      'Pinjaman baca dari kepala for hidup sepanjang perulangan. Pada RefCell, pelanggaran aturan pinjam tidak ditolak compiler, melainkan menjadi panic saat kode itu dijalankan.',
    ),
    q(
      'rsl1-q6',
      'Kategori memiliki daftar anak, dan setiap anak perlu tahu induknya. Tipe apa yang tepat untuk field induk di anak?',
      [
        '`Rc<Kategori>`, supaya induk tidak hilang',
        '`RefCell<Weak<Kategori>>`, rujukan yang tidak ikut memiliki',
        '`Box<Kategori>`',
        '`Kategori` langsung',
      ],
      1,
      'Bila anak memiliki induk dengan Rc, induk dan anak saling memiliki dan tidak pernah dilepas. Induk memiliki anak dengan Rc, anak merujuk induk dengan Weak, dan upgrade memberi None bila induk sudah dilepas.',
    ),
  ],
  practice: {
    id: 'rust-mahir/smart-pointer',
    title: 'Praktik bab ini',
    items: [
      'Tulis antrean berantai dengan Box, ukur dengan size_of, lalu bandingkan dengan Vec untuk sejuta nomor',
      'Buat Kantong dengan Deref, panggil fungsi yang menerima str dengan Kantong berisi String',
      'Beri Struk implementasi Drop, lalu bandingkan let _ dengan let _struk dan drop lebih awal',
      'Bagikan satu menu ke dua pesanan dengan Rc dan cetak strong_count di setiap langkah',
      'Uji pengingat stok dengan pengirim palsu berisi RefCell, lalu buat stok bersama dengan Rc dan RefCell',
      'Buat gabung meja yang saling merujuk, lihat Drop tidak berjalan, lalu perbaiki dengan Weak',
    ],
  },
});

const concurrency = defineChapter({
  slug: 'concurrency',
  number: 2,
  title: 'Concurrency',
  summary:
    'Menjalankan beberapa bagian program bersamaan dengan thread. Membuat dan menunggu thread, memindahkan data ke thread dengan move, mengirim pesan lewat channel, berbagi data yang diubah dengan Mutex dan Arc, dua trait Send dan Sync yang dipakai compiler untuk menjaganya, lalu dapur kasir dengan tiga barista.',
  objectives: [
    'Membuat thread dengan fungsi spawn, menunggunya dengan join, dan menangani thread yang panic',
    'Memindahkan data ke thread dengan move dan meminjamkannya dengan fungsi scope',
    'Mengirim data antar thread dengan channel, termasuk beberapa pengirim dan channel yang tertutup',
    'Berbagi data yang diubah banyak thread dengan Arc dan Mutex, termasuk Mutex yang tercemar',
    'Menjelaskan Send dan Sync dari pesan compiler dan menyusun hasil thread supaya keluarannya tetap',
  ],
  prerequisites: [{ category: 'rust-mahir', chapter: 'smart-pointer' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-07: bab baru (plans/jalur-rust/). Tanpa crate pihak ketiga.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 34 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - transkrip yang memperlihatkan urutan thread memakai kapsi urutan bebas, dan runner
  //     mencocokkan barisnya sebagai himpunan, dibuktikan tiga kasus baru di alat/uji-runner.py
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/concurrency/, 29 file blok
  //     lolos rustfmt --check
  //   - 11 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - dua kasir di satu channel menghasilkan tiga urutan dalam enam jalan, dan log tiga barista
  //     enam urutan dalam enam jalan
  //   - recv_timeout memberi Err(Timeout) selagi tx asli hidup dan Err(Disconnected) sesudah drop
  //   - Mutex tercemar memberi PoisonError, dan into_inner tetap memberikan angka 80000
  //   - error RefCell di Arc menyarankan RwLock
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - while let dipakai sebelum diajarkan, diganti perulangan biasa
  //   - satu program mencetak angka pemilik yang ditulis tangan, bukan dihitung
  //   - klaim lock dua kali pasti diam, padahal dokumentasi menyebut bisa panic atau deadlock
  reviewedAt: '2026-12-07',
  lessons: lessonsConcurrency,
  quiz: [
    q(
      'rsl2-q1',
      'Thread barista tidur setengah detik lalu mencetak, sedangkan `main` hanya mencetak satu baris tanpa `join`. Apa yang terjadi?',
      [
        'Kedua baris tercetak',
        'Hanya baris main yang tercetak, karena thread lain dihentikan saat main selesai',
        'Program menunggu barista selesai',
        'Error compile karena JoinHandle tidak dipakai',
      ],
      1,
      'Saat thread utama selesai, semua thread yang dibuatnya ikut dihentikan. Simpan JoinHandle dan panggil join untuk menunggunya.',
    ),
    q(
      'rsl2-q2',
      'Closure di `thread::spawn` mencetak vector milik `main` tanpa `move`. Kenapa ditolak `E0373`?',
      [
        'Karena vector tidak bisa dicetak di thread',
        'Karena thread bisa hidup lebih lama dari main, sehingga pinjaman itu tidak bisa dijamin sah',
        'Karena closure tidak boleh dipakai di thread',
        'Karena join tidak dipanggil',
      ],
      1,
      'Compiler hanya membaca signature fungsi spawn, yang mensyaratkan closure memiliki datanya. move memindahkan vector ke thread, atau fungsi scope membiarkan meminjam.',
    ),
    q(
      'rsl2-q3',
      'Dua kasir masing-masing memegang salinan `tx`, dan `main` memegang `tx` asli. `main` menerima dengan `for p in rx`. Apa yang terjadi sesudah kedua kasir selesai?',
      [
        'Perulangan berhenti',
        'Perulangan menunggu selamanya, karena tx asli masih hidup sehingga channel belum tertutup',
        'Program panic',
        'rx mengembalikan None',
      ],
      1,
      'Channel tertutup saat semua pengirim dilepas. Lepas tx asli dengan drop sesudah salinannya dibagikan.',
    ),
    q(
      'rsl2-q4',
      'Kenapa `Rc<Mutex<i32>>` ditolak saat dipindahkan ke thread lain, sedangkan `Arc<Mutex<i32>>` diterima?',
      [
        'Karena Rc lebih lambat',
        'Karena hitungan Rc tidak dilindungi, sehingga Rc tidak Send, sedangkan Arc memakai operasi atomic',
        'Karena Mutex hanya bisa dibungkus Arc',
        'Karena Rc tidak bisa di-clone',
      ],
      1,
      'Dua thread yang mengubah hitungan Rc bersamaan bisa merusaknya. Arc melakukan hal yang sama dengan operasi atomic, dengan sedikit biaya kecepatan.',
    ),
    q(
      'rsl2-q5',
      'Thread barista panic selagi memegang kunci `Mutex` kas. Apa hasil `kas.lock()` di thread utama sesudahnya?',
      [
        'Ok berisi angka kas seperti biasa',
        'Err berisi PoisonError, karena Mutex tercemar, dan into_inner tetap bisa memberikan isinya',
        'Thread utama menunggu selamanya',
        'Kas otomatis dikembalikan ke angka awal',
      ],
      1,
      'Mutex menandai dirinya tercemar karena isinya mungkin setengah diubah. unwrap mengubah Err menjadi panic, match dengan into_inner membiarkan kasir memeriksa datanya.',
    ),
    q(
      'rsl2-q6',
      'Tiga barista mencetak hasilnya langsung dari dalam thread. Kenapa urutan struknya berubah-ubah, dan bagaimana memperbaikinya?',
      [
        'Karena println lambat, ganti dengan print',
        'Karena urutan thread ditentukan sistem operasi, jadi kirim hasil lewat channel, kumpulkan, urutkan, lalu cetak dari satu thread',
        'Karena Arc mengacak urutan',
        'Karena BTreeMap tidak urut',
      ],
      1,
      'Thread pekerja selesai dengan urutan yang tidak bisa ditebak. Hasil yang harus tetap disusun di satu tempat sesudah semua terkumpul.',
    ),
  ],
  practice: {
    id: 'rust-mahir/concurrency',
    title: 'Praktik bab ini',
    items: [
      'Buat thread barista dan kasir, lalu pindahkan join dan perhatikan apakah keduanya masih bersamaan',
      'Tangani thread yang panic dengan match pada hasil join',
      'Kirim daftar pesanan ke thread dengan move, lalu pinjamkan dengan fungsi scope',
      'Kirim pesanan dari dua kasir lewat channel, lalu kumpulkan dan urutkan hasilnya',
      'Hitung gelas terjual dari sepuluh thread dengan Arc dan Mutex, lalu tangani Mutex yang tercemar',
      'Bangun dapur tiga barista dengan menu di Arc dan hasil lewat channel, dengan struk yang urutannya tetap',
    ],
  },
});

const asyncAwait = defineChapter({
  slug: 'async',
  number: 3,
  title: 'Async',
  summary:
    'Menjalankan banyak pekerjaan yang menunggu di satu thread dengan async dan await. Future yang malas dan runtime tokio, task dan sleep yang menyerahkan giliran, menunggu banyak future dengan join, select, dan timeout, channel async dengan kapasitas, lalu memilih async atau thread untuk dapur kasir.',
  objectives: [
    'Menjelaskan future yang malas, menulis async fn dan await, serta menyiapkan runtime tokio current_thread',
    'Menjalankan task dengan spawn milik tokio dan menunggu tanpa memblokir dengan sleep milik tokio',
    'Menggabungkan future dengan join, select, dan timeout, termasuk akibat pembatalan',
    'Mengirim pesan antar task dengan channel async, while let, dan kapasitas antrean',
    'Memilih async atau thread dan memindahkan pekerjaan berat ke spawn_blocking',
  ],
  prerequisites: [{ category: 'rust-mahir', chapter: 'concurrency' }],
  stackVersions: ['Rust 1.100.1', 'tokio 1.54.1'],
  // 2026-12-08: bab baru (plans/jalur-rust/). tokio 1.54.1 dipilih user lewat Dependency Version
  // Gate, bersama keputusan merekam unduhan pertama sekali dengan jaringan (planning.md K16).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 33 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan, dengan tokio dari cache registry di luar repository
  //   - dua transkrip unduhan pertama direkam sekali oleh kasus/unduh/rekam.sh tokio ke
  //     bukti/unduh-tokio-hasil.txt, dan runner kini menerima beberapa file bukti, dibuktikan dua
  //     kasus baru di alat/uji-runner.py
  //   - build pertama tokio di setiap sub-bab memakai kapsi urutan Compiling bebas, dibuktikan dua
  //     kasus baru di alat/uji-runner.py
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/async/, 24 file blok lolos
  //     rustfmt --check
  //   - 11 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book serta dokumentasi tokio
  //     dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - tokio::main tanpa pilihan ditolak karena fitur rt-multi-thread tidak dipasang
  //   - runtime current_thread memberi urutan task yang sama di setiap jalan
  //   - send tanpa await hanya warning dan pesannya tidak pernah terkirim
  //   - perhitungan tiga ratus juta langkah membekukan detak layar sampai dipindah ke spawn_blocking
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - build pertama di setiap sub-bab akan gagal dicocokkan karena urutan Compiling, ditangani
  //     dengan kapsi baru
  //   - klaim unbounded_channel bisa menghabiskan memori tidak ada di dokumentasi tokio
  //   - kalimat timeout adalah select terlalu tegas untuk implementasi tokio
  reviewedAt: '2026-12-08',
  lessons: lessonsAsync,
  quiz: [
    q(
      'rsl3-q1',
      '`let pesanan = buat_kopi();` lalu `println!("dicatat");` lalu `pesanan.await;`. Kapan isi `buat_kopi` mulai berjalan?',
      [
        'Saat buat_kopi() dipanggil',
        'Saat pesanan.await, karena future malas',
        'Saat println dijalankan',
        'Tidak pernah',
      ],
      1,
      'Memanggil fungsi async hanya membuat future. Isinya baru berjalan saat di-await, mirip iterator yang baru bekerja saat dihabiskan.',
    ),
    q(
      'rsl3-q2',
      'Dengan tokio berfitur rt, macros, time, dan sync saja, `#[tokio::main]` tanpa pilihan ditolak. Kenapa?',
      [
        'Karena tokio tidak mendukung main',
        'Karena runtime bawaannya multi_thread, yang butuh fitur rt-multi-thread',
        'Karena main harus mengembalikan Result',
        'Karena fitur time belum dipasang',
      ],
      1,
      'Pilih `flavor = "current_thread"` atau pasang fitur `rt-multi-thread`. Jalur ini memilih runtime satu thread.',
    ),
    q(
      'rsl3-q3',
      'Dua task barista memakai `std::thread::sleep` di runtime current_thread. Apa yang terjadi?',
      [
        'Keduanya tetap bergantian',
        'Task berjalan satu per satu, karena `std::thread::sleep` memblokir seluruh thread dan runtime',
        'Program panic',
        'Error compile',
      ],
      1,
      'Di kode async, menunggu ditulis dengan `tokio::time::sleep(...).await`, yang menyerahkan giliran ke task lain.',
    ),
    q(
      'rsl3-q4',
      'Latte butuh 100 milidetik dan americano 50. Apa beda `tokio::join!` dengan dua `await` berurutan?',
      [
        'Tidak ada beda',
        'join menjalankan keduanya bersamaan sehingga total sekitar 100 milidetik, await berurutan totalnya sekitar 150',
        'join selalu lebih lambat',
        'await berurutan menjalankan keduanya bersamaan',
      ],
      1,
      'Future malas, jadi await berurutan baru memulai americano sesudah latte selesai. join berpindah di antara keduanya setiap kali salah satunya menunggu.',
    ),
    q(
      'rsl3-q5',
      'Channel tokio berkapasitas 2 sudah berisi dua pesan. Apa yang terjadi saat kasir mengirim pesan ketiga?',
      [
        'Pesan ketiga dibuang',
        'send menunggu sampai penerima mengambil pesan, yang disebut backpressure',
        'Program panic',
        'Kapasitas otomatis bertambah',
      ],
      1,
      'Antrean berkapasitas memaksa pengirim menunggu penerima, sehingga antrean tidak tumbuh tanpa batas.',
    ),
    q(
      'rsl3-q6',
      'Perhitungan omzet setahun di dalam main async membuat detak layar kasir berhenti. Apa perbaikan yang tepat?',
      [
        'Mengubah fungsi perhitungan menjadi async fn',
        'Menjalankan perhitungan dengan spawn_blocking lalu me-await hasilnya',
        'Menambah sleep sebelum perhitungan',
        'Memakai unbounded_channel',
      ],
      1,
      'Perhitungan tanpa await tidak pernah menyerahkan giliran. spawn_blocking menjalankannya di thread khusus, dan await atas hasilnya menyerahkan giliran ke task lain.',
    ),
  ],
  practice: {
    id: 'rust-mahir/async',
    title: 'Praktik bab ini',
    items: [
      'Tambahkan tokio 1.54.1, tulis async fn, lalu buktikan future malas dengan mencetak sebelum dan sesudah await',
      'Jalankan dua barista sebagai task, lalu ganti sleep tokio dengan sleep std dan bandingkan urutannya',
      'Bandingkan dua await berurutan dengan join milik tokio, lalu pilih latte tercepat dengan select milik tokio',
      'Batasi waktu pembuatan kopi tubruk dengan timeout dan tangani Err-nya',
      'Kirim pesanan lewat channel async berkapasitas kecil dan amati backpressure',
      'Bangun dapur async dengan timeout per pesanan dan struk berurutan, lalu pindahkan perhitungan berat ke spawn_blocking',
    ],
  },
});

const traitObjectPattern = defineChapter({
  slug: 'trait-object-pattern',
  number: 4,
  title: 'Trait Object dan Pattern',
  summary:
    'Dua alat untuk kode yang lentur. Trait object dengan dyn untuk menyimpan bermacam tipe di balik satu trait, state pattern untuk status pesanan beserta versi yang menjadikan setiap status tipe sendiri, lalu pattern di semua tempatnya, refutability, dan seluruh sintaks pattern termasuk match guard dan pengikatan dengan tanda at.',
  objectives: [
    'Menyimpan nilai dari tipe yang berbeda dalam satu koleksi dengan Box berisi dyn Trait, dan memilih antara trait object dan generic',
    'Mengenali trait yang tidak dyn compatible dari E0038 dan memperbaikinya dengan where Self Sized',
    'Membangun state pattern dengan trait object di dalam Option, lalu menulis ulang setiap status sebagai tipe sendiri',
    'Menyebut semua tempat pattern bisa muncul, termasuk let chain di edition 2024',
    'Membedakan pattern refutable dan irrefutable serta memperbaiki E0005 dengan let else',
    'Membongkar struct dan enum bersarang, mengabaikan bagian nilai, dan memakai match guard serta pengikatan dengan tanda at',
  ],
  prerequisites: [{ category: 'rust-mahir', chapter: 'async' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-09: bab baru (plans/jalur-rust/), mengikuti bab 18 dan 19 Rust Book tanpa crate dari
  // crates.io.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 45 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/trait-object-pattern/, 45 file
  //     blok lolos rustfmt --check
  //   - 10 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book serta Rust Reference dicari
  //     di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Rust Book menulis if let dan kondisi lain tidak bisa digabung dengan &&, tetapi edition 2024
  //     menerimanya sebagai let chain, sesuai Rust Reference
  //   - pesan E0005 untuk let memberi alamat halaman refutability di Rust Book
  //   - nama berawalan garis bawah di pattern tetap memindahkan String dan memicu E0382
  //   - arm dengan match guard tidak dihitung untuk kelengkapan, dan compiler menyebutnya di note
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - studi kasus let else yang tidak keluar ternyata sudah dibahas Rust Dasar 5.5, diganti E0005
  //     di perulangan for
  //   - contoh match guard poin minimal 300 bisa ditulis sebagai range, diganti perbandingan dengan
  //     variabel
  //   - default method struk memberi warning unused variable sampai parameternya diberi garis bawah
  //   - istilah lengan match diganti arm, istilah yang sudah dipakai Rust Dasar
  reviewedAt: '2026-12-09',
  lessons: lessonsTraitObjectPattern,
  quiz: [
    q(
      'rsl4-q1',
      'Fungsi `menu_hari_ini` mengembalikan `Minuman` saat hujan dan `Kue` saat cerah. Tipe hasil mana yang diterima compiler?',
      ['impl Ringkas', 'Box berisi dyn Ringkas', 'Ringkas saja tanpa dyn', 'dyn Ringkas tanpa Box'],
      1,
      '`impl Ringkas` hanya boleh mewakili satu tipe konkret. `Box<dyn Ringkas>` adalah satu tipe yang isinya boleh berbeda di setiap cabang, dan trait object selalu di balik pointer.',
    ),
    q(
      'rsl4-q2',
      'Trait `Ringkas` diberi method `fn gandakan(&self) -> Self;`, lalu dipakai sebagai `Box<dyn Ringkas>`. Apa yang terjadi?',
      [
        'Berjalan biasa',
        'Ditolak E0038 karena trait tidak dyn compatible, method itu mengembalikan Self',
        'Panic saat gandakan dipanggil',
        'Warning dead code saja',
      ],
      1,
      'Lewat trait object, ukuran `Self` tidak diketahui. Tambahkan `where Self: Sized` pada method itu, atau pindahkan ke trait lain.',
    ),
    q(
      'rsl4-q3',
      'Di state pattern, kenapa field `status` bertipe `Option<Box<dyn Status>>`, bukan `Box<dyn Status>` saja?',
      [
        'Supaya status boleh kosong selamanya',
        'Supaya status bisa dipindah keluar dengan take saat berubah, karena field struct tidak boleh kosong',
        'Karena trait object wajib di dalam Option',
        'Supaya lebih cepat',
      ],
      1,
      'Tanpa Option, `self.status = self.status.minta_bayar();` ditolak `E0507`. `take` meninggalkan `None` selama status lama dihabiskan.',
    ),
    q(
      'rsl4-q4',
      '`let Some(harga) = cari_harga("Latte");` ditolak E0005. Apa artinya?',
      [
        'Fungsi cari_harga tidak ada',
        'Pattern refutable ditulis di let, yang hanya menerima pattern irrefutable',
        'Harga belum dideklarasikan',
        'Tipe harga salah',
      ],
      1,
      'Hasilnya `Option` dan bisa `None`. Pakai `let else`, `if let`, atau `match` supaya ada tempat untuk kasus gagal.',
    ),
    q(
      'rsl4-q5',
      '`let meja_vip = 7;` lalu `match meja { Some(meja_vip) => ..., Some(nomor) => ..., None => ... }` dengan meja `Some(3)`. Arm mana yang dipilih?',
      [
        'Some(nomor), karena 3 bukan 7',
        'Some(meja_vip), karena nama di pattern membuat variabel baru yang cocok dengan apa saja',
        'None',
        'Error compile',
      ],
      1,
      'Nama di pattern tidak membandingkan. Pakai `Some(nomor) if nomor == meja_vip`. Warning unreachable pattern menunjuk bug ini.',
    ),
    q(
      'rsl4-q6',
      '`match gelas { 4 | 5 | 6 if member => ..., _ => ... }` dengan gelas 4 dan member false. Arm mana yang dipilih?',
      [
        'Arm pertama, karena syarat hanya berlaku untuk 6',
        'Arm kedua, karena syarat if berlaku untuk seluruh 4 | 5 | 6',
        'Error compile',
        'Keduanya',
      ],
      1,
      'Match guard berlaku untuk seluruh pattern garis tegak, seolah ditulis `(4 | 5 | 6) if member`.',
    ),
  ],
  practice: {
    id: 'rust-mahir/trait-object-pattern',
    title: 'Praktik bab ini',
    items: [
      'Buat layar kasir dengan Vec berisi Box dyn Ringkas, lalu tambahkan tipe item baru dari main tanpa mengubah library',
      'Tambahkan method yang mengembalikan Self ke trait, amati E0038, lalu perbaiki dengan where Self Sized',
      'Bangun status pesanan dengan state pattern, lalu tulis ulang dengan setiap status sebagai tipe sendiri dan tambahkan method tolak',
      'Rangkai if let, else if, dan else if let untuk memilih promo, lalu ringkas dengan let chain',
      'Jumlahkan harga dari daftar Option dengan let else dan continue sesudah melihat E0005 di perulangan for',
      'Tulis match untuk pembayaran bersarang, harga rombongan dengan tanda at, dan diskon meja VIP dengan match guard',
    ],
  },
});

const fiturLanjutan = defineChapter({
  slug: 'fitur-lanjutan',
  number: 5,
  title: 'Fitur Lanjutan',
  summary:
    'Fitur Rust yang jarang dibutuhkan tetapi perlu dikenali saat bertemu. Unsafe Rust dengan raw pointer dan abstraksi aman, trait lanjutan seperti associated type, operator tambah, dan newtype, tipe lanjutan seperti type alias, tipe never, dan dynamically sized type, pointer fungsi serta closure yang dikembalikan dari fungsi, dan macro deklaratif.',
  objectives: [
    'Menjelaskan lima kemampuan blok unsafe, membaca raw pointer, dan mengurung kode unsafe di dalam fungsi yang aman dipakai',
    'Membuat iterator sendiri dengan associated type dan memberi arti operator tambah dengan trait Add',
    'Memilih fungsi yang namanya bentrok dengan fully qualified syntax dan melewati orphan rule dengan newtype',
    'Membedakan type alias dari newtype, mengenali tipe never, dan menjelaskan kenapa str dan dyn Trait harus di balik pointer',
    'Mengirim fungsi sebagai pointer fungsi dan mengembalikan closure dengan impl Fn atau Box berisi dyn Fn',
    'Menulis macro_rules dengan beberapa arm dan pengulangan, serta membaca error dan warning dari macro',
  ],
  prerequisites: [{ category: 'rust-mahir', chapter: 'trait-object-pattern' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-09: bab baru (plans/jalur-rust/), mengikuti bab 20 Rust Book tanpa crate dari
  // crates.io. Procedural macro hanya digambarkan, tidak dibuat, sesuai tabel Rust Mahir di rencana.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 46 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan, termasuk fungsi abs dari library C di dalam image itu
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/fitur-lanjutan/, 41 file
  //     blok lolos rustfmt --check
  //   - 10 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //   - Miri TIDAK dijalankan, karena butuh toolchain nightly, dan materi menyebutnya terus terang
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - println dengan static mut ditolak lint static_mut_refs walau sudah di dalam unsafe
  //   - E0308 untuk dua impl Fn menyebut tipe yang tulisannya sama persis
  //   - menu kosong memicu warning unused mut dari dalam hasil ekspansi macro
  //   - E0308 untuk argumen newtype yang tertukar menyarankan swap these arguments
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - rujukan ke Rust Dasar 2.6 untuk continue, padahal bentuk itu ada di Rust Dasar 3.5
  //   - RefCell disebut cocok untuk static, padahal static butuh tipe yang aman dibagi antar thread
  //   - klaim E0369 dan E0373 yang belum dijalankan, kini dibuktikan dulu dan E0369 ditampilkan
  //   - kata membungkus dan dibungkus di beberapa kalimat
  reviewedAt: '2026-12-09',
  lessons: lessonsFiturLanjutan,
  quiz: [
    q(
      'rsl5-q1',
      'Apa yang tetap diperiksa compiler di dalam blok `unsafe`?',
      [
        'Tidak ada, semua pemeriksaan dimatikan',
        'Semua aturan biasa, termasuk borrow checker, kecuali lima kemampuan unsafe',
        'Hanya tipe data',
        'Hanya raw pointer',
      ],
      1,
      'Blok `unsafe` hanya membuka lima kemampuan, seperti membaca raw pointer dan memanggil fungsi unsafe. Reference tetap diperiksa seperti biasa.',
    ),
    q(
      'rsl5-q2',
      '`bagi_dua` memakai `slice::from_raw_parts_mut` di dalam blok `unsafe`. Apakah `main` harus memanggil `bagi_dua` di dalam `unsafe` juga?',
      [
        'Ya, karena isinya unsafe',
        'Tidak, karena bagi_dua adalah abstraksi aman yang tidak ditandai unsafe fn',
        'Ya, kecuali dijalankan dengan Miri',
        'Tergantung jumlah elemen',
      ],
      1,
      'Kode unsafe terkurung di dalam fungsi yang dijaga `assert!`. Pemanggil cukup memanggil fungsi biasa, seperti `split_at_mut` di standard library.',
    ),
    q(
      'rsl5-q3',
      'Kenapa trait `Iterator` memakai associated type `Item`, bukan parameter generic?',
      [
        'Karena generic lebih lambat',
        'Supaya trait hanya bisa diimplementasikan sekali per tipe dan Item tidak perlu disebut di setiap pemanggilan next',
        'Karena Iterator tidak boleh generic',
        'Supaya bisa memakai unsafe',
      ],
      1,
      'Dengan generic, satu tipe bisa punya banyak implementasi, dan pemanggil harus memilih. Associated type memilih tipe Item sekali saja.',
    ),
    q(
      'rsl5-q4',
      '`type Gram = u32;` dan `type Mililiter = u32;`. Fungsi `takar_kopi(bubuk: Gram, air: Mililiter)` dipanggil dengan urutan tertukar. Apa yang terjadi?',
      [
        'Error E0308',
        'Program ter-compile tanpa peringatan dan takarannya tertukar',
        'Warning saja',
        'Panic saat berjalan',
      ],
      1,
      'Type alias bukan tipe baru. Untuk mencegah nilai tertukar, pakai newtype seperti `struct Gram(u32);`.',
    ),
    q(
      'rsl5-q5',
      'Closure `|harga| harga - harga * persen / 100` dengan `persen` dari luar dikirim ke parameter bertipe `fn(u32) -> u32`. Kenapa ditolak?',
      [
        'Karena closure tidak bisa dikirim ke fungsi',
        'Karena closure yang menangkap variabel tidak bisa diubah menjadi pointer fungsi',
        'Karena tipe u32 salah',
        'Karena lupa move',
      ],
      1,
      'Pointer fungsi hanya alamat kode, tanpa tempat untuk nilai tangkapan. Ubah parameternya menjadi `impl Fn(u32) -> u32`.',
    ),
    q(
      'rsl5-q6',
      'Macro `menu!` berpola `$( $nama:expr => $harga:expr ),*` dipanggil dengan koma di akhir daftar. Apa yang terjadi?',
      [
        'Koma diabaikan',
        'Ditolak unexpected end of macro invocation, karena koma hanya boleh di antara pasangan',
        'Warning saja',
        'Macro menambah satu item kosong',
      ],
      1,
      'Tambahkan `$(,)?` di akhir pola supaya koma terakhir menjadi pilihan, seperti `vec!` di standard library.',
    ),
  ],
  practice: {
    id: 'rust-mahir/fitur-lanjutan',
    title: 'Praktik bab ini',
    items: [
      'Buat raw pointer ke sebuah variabel, baca isinya di dalam unsafe, lalu tulis fungsi bagi_dua yang aman dengan komentar SAFETY',
      'Panggil fungsi abs dari library C, lalu tandai dengan safe dan bandingkan cara memanggilnya',
      'Buat iterator nomor antrean dengan associated type dan tipe Rupiah yang bisa dijumlahkan dengan tanda tambah',
      'Tulis Display untuk daftar pesanan lewat newtype sesudah melihat E0117',
      'Ganti type alias Gram dan Mililiter dengan newtype, lalu buktikan argumen yang tertukar ditolak compiler',
      'Buat macro menu yang menerima pasangan nama dan harga sebanyak apa pun, termasuk koma di akhir daftar',
    ],
  },
});

const cargoPraktik = defineChapter({
  slug: 'cargo-praktik',
  number: 6,
  title: 'Cargo dan Praktik Akhir',
  summary:
    'Bab terakhir jalur Rust. Profile build dan documentation comment beserta doc test, workspace berisi beberapa package, lalu praktik akhir mengikuti proyek akhir Rust Book, server web Kopi Pagi yang melayani satu pelanggan, lalu banyak pelanggan dengan thread pool, dan akhirnya berhenti dengan rapi.',
  objectives: [
    'Mengubah pengaturan profile di Cargo.toml dan membaca akibatnya di baris Finished',
    'Menulis documentation comment dengan bagian Examples dan Panics, membuat HTML dengan cargo doc, dan menjaga contoh dengan doc test',
    'Menyusun workspace berisi beberapa package dengan path dependency dan memakai pilihan p',
    'Membangun server web satu thread dengan TcpListener dan menangani permintaan rusak tanpa panic',
    'Membangun thread pool dengan channel dan Arc berisi Mutex, serta menjelaskan kenapa while let menahan lock',
    'Menghentikan server dengan rapi lewat Drop, Option take untuk sender, dan Vec drain untuk worker',
  ],
  prerequisites: [{ category: 'rust-mahir', chapter: 'fitur-lanjutan' }],
  stackVersions: ['Rust 1.100.1'],
  // 2026-12-09: bab baru (plans/jalur-rust/), mengikuti bab 14 dan 21 Rust Book tanpa crate dari
  // crates.io. cargo publish, cargo doc --open, dan cargo install hanya dijelaskan, tidak dijalankan.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 32 transkrip lewat alat/periksa.sh di image uji-rust:1.100, dua
  //     putaran, tanpa jaringan
  //   - server sungguhan di src/main.rs hanya di-build, karena runner tidak bisa membiarkan server
  //     menyala dan tidak punya browser, sedangkan perilakunya dibuktikan contoh Cargo di examples/
  //     yang menyalakan kode server yang sama di thread dan mengirim permintaan HTTP lewat loopback
  //   - runner kini menyamarkan waktu doc test dan nama folder sementara rustdoc, serta menganggap
  //     urutan baris doc test bebas, dibuktikan enam kasus baru di alat/uji-runner.py (37 lulus)
  //   - alat/gen-templat.py kini meng-escape backslash dan backtick untuk template literal
  //   - semua program disalin oleh alat/gen-templat.py dari kasus/cargo-praktik/, 26 file blok
  //     lolos rustfmt --check
  //   - 10 URL rujukan dibuka dan judulnya dicocokkan, dan kutipan Book dicari di halamannya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - opt-level 1 di profile dev mengubah keterangan Finished menjadi optimized, dan profile test
  //     ikut mewarisinya
  //   - satu permintaan berisi byte bukan UTF-8 mematikan server versi Book, pelanggan berikutnya
  //     ditolak Connection refused
  //   - versi while let memang membuat antrean berurutan, tetapi dua pelanggan selesai hampir
  //     bersamaan sehingga urutan cetaknya acak, jadi contoh disusun agar main yang mencetak
  //   - teks Book merekomendasikan Vec drain untuk worker, sedangkan kode lengkap di akhir halaman
  //     yang sama masih memakai Option take
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - pool pertama mengikuti potongan kode lama yang memakai Option untuk thread
  //   - BufReader disebut sudah dibahas di Rust Menengah Bab 6, padahal belum pernah
  //   - nomor baris doc test kedua ditulis 16, padahal 17
  //   - klaim urutan Kedai tutup yang ternyata hanya terjadi pada satu jalan
  reviewedAt: '2026-12-09',
  lessons: lessonsCargoPraktik,
  quiz: [
    q(
      'rsl6-q1',
      'Sesudah `[profile.dev]` diberi `opt-level = 1`, apa yang berubah pada baris Finished milik `cargo build`?',
      [
        'Tidak ada',
        'Keterangannya menjadi optimized, bukan unoptimized',
        'Profile berubah menjadi release',
        'Build gagal',
      ],
      1,
      'Cargo memakai bawaan profile dev ditambah perubahan kita. Hasilnya lebih teroptimisasi daripada dev biasa, tetapi tidak sebanyak release.',
    ),
    q(
      'rsl6-q2',
      'Contoh di documentation comment masih memakai angka lama sesudah fungsinya diubah. Apa yang menangkapnya?',
      ['cargo doc', 'cargo build', 'Doc test yang dijalankan cargo test', 'Tidak ada'],
      2,
      'Setiap blok kode di documentation comment dijalankan sebagai doc test, sehingga contoh yang tertinggal dari kodenya gagal.',
    ),
    q(
      'rsl6-q3',
      'Package `laporan` di workspace memakai `use hitung::tambah_pajak;` tanpa mengubah Cargo.toml miliknya. Apa yang terjadi?',
      [
        'Berhasil, karena satu workspace',
        'Ditolak E0432, karena anggota workspace tidak otomatis saling bergantung',
        'Cargo mengunduh hitung dari crates.io',
        'Warning saja',
      ],
      1,
      'Tambahkan path dependency `hitung = { path = "../hitung" }` di Cargo.toml milik laporan.',
    ),
    q(
      'rsl6-q4',
      'Kenapa server versi Book mati total sesudah menerima satu permintaan berisi byte yang bukan teks?',
      [
        'Karena port tertutup otomatis',
        'Karena unwrap pada baris yang tidak bisa dibaca membuat thread server panic dan listener ikut dilepas',
        'Karena BufReader rusak',
        'Karena HTTP tidak mendukung byte',
      ],
      1,
      'Data dari jaringan bisa salah. Tangani `None` dan `Err` dengan `let else`, lalu abaikan permintaan itu.',
    ),
    q(
      'rsl6-q5',
      'Worker menulis `while let Ok(job) = receiver.lock().unwrap().recv() { job(); }`. Kenapa permintaan lain ikut menunggu?',
      [
        'Karena while let lebih lambat dari loop',
        'Karena MutexGuard baru di-drop di akhir blok, jadi lock dipegang selama job berjalan',
        'Karena channel hanya bisa dibaca sekali',
        'Karena jumlah worker terlalu sedikit',
      ],
      1,
      'Dengan `let job = receiver.lock().unwrap().recv().unwrap();`, guard di-drop begitu pernyataan selesai, sebelum `job()` dijalankan.',
    ),
    q(
      'rsl6-q6',
      'Di `Drop` milik ThreadPool, apa yang harus dilakukan sebelum memanggil `join` pada setiap worker?',
      [
        'Mencetak pesan',
        'Melepas pengirim channel supaya recv di setiap worker menghasilkan Err dan perulangannya berhenti',
        'Mengosongkan vector worker',
        'Tidak ada',
      ],
      1,
      'Tanpa melepas pengirim dengan `drop(self.sender.take())`, worker menunggu job selamanya dan `join` pertama tidak pernah selesai.',
    ),
  ],
  practice: {
    id: 'rust-mahir/cargo-praktik',
    title: 'Praktik bab ini',
    items: [
      'Ubah opt-level profile dev lalu bandingkan baris Finished sebelum dan sesudahnya',
      'Tulis documentation comment dengan dua blok contoh, jalankan cargo test --doc, lalu buat satu contoh gagal dan perbaiki',
      'Susun workspace berisi kasir, hitung, dan laporan, lalu hubungkan dengan path dependency',
      'Bangun server web satu thread dan contoh pelanggan di examples, lalu buat server tahan terhadap permintaan rusak',
      'Bangun thread pool, buktikan pelanggan kedua langsung dilayani saat ada permintaan lambat, lalu coba versi while let',
      'Tambahkan Drop pada ThreadPool dan buktikan server berhenti dengan rapi sesudah dua permintaan',
    ],
  },
});

export const rustMahir = defineCategory({
  slug: 'rust-mahir',
  track: 'rust',
  order: 3,
  title: 'Rust Mahir',
  tagline: 'Alat untuk program yang besar dan bersamaan',
  description:
    'Kategori terakhir jalur Rust untuk menulis program yang lebih besar dan berjalan bersamaan. Kategori ini membahas smart pointer seperti Box, Rc, dan RefCell, concurrency dengan thread dan channel, async, trait object dan pattern lanjutan, unsafe dan fitur lanjutan lain, serta Cargo di luar satu package, ditutup dengan praktik akhir, semuanya dengan contoh dari kasir Kopi Pagi.',
  chapters: [
    smartPointer,
    concurrency,
    asyncAwait,
    traitObjectPattern,
    fiturLanjutan,
    cargoPraktik,
  ],
});
