import type { CategorySlug } from '@/lib/curriculum/types';

/**
 * Domain glossary.
 *
 * One agreed definition per term, so that lessons, notes, and conversation use the same word for
 * the same thing. `lesson` points at where the term is actually taught; the integrity test fails
 * if that target does not exist.
 */

export type GlossaryEntry = {
  term: string;
  category: CategorySlug;
  definition: string;
  /** `category/chapter/lesson` — where this term is explained. */
  lesson?: string;
  aliases?: string[];
};

export const glossary: GlossaryEntry[] = [
  {
    term: 'Runtime',
    category: 'frontend-basic',
    definition:
      'Lingkungan tempat kode dijalankan beserta API yang tersedia di sana. Bahasanya sama, tapi browser punya `document` dan Node.js punya `fs`.',
    lesson: 'frontend-basic/javascript-dari-nol/apa-itu-javascript',
  },
  {
    term: 'Hoisting',
    category: 'frontend-basic',
    definition:
      'Pengangkatan deklarasi ke atas scope sebelum kode dijalankan. `var` menjadi `undefined`; `let` dan `const` melempar error sampai barisnya tercapai.',
    lesson: 'frontend-basic/javascript-dari-nol/variabel-let-const-var',
  },
  {
    term: 'Temporal Dead Zone',
    category: 'frontend-basic',
    aliases: ['TDZ'],
    definition:
      'Rentang antara awal blok dan baris deklarasi `let`/`const`. Mengakses variabel di rentang ini melempar error alih-alih memberi `undefined` diam-diam.',
    lesson: 'frontend-basic/javascript-dari-nol/variabel-let-const-var',
  },
  {
    term: 'Primitif vs Reference',
    category: 'frontend-basic',
    definition:
      'Nilai primitif disalin apa adanya; object dan array disalin alamatnya, sehingga dua variabel bisa menunjuk data yang sama.',
    lesson: 'frontend-basic/javascript-dari-nol/tipe-data',
  },
  {
    term: 'Closure',
    category: 'frontend-basic',
    definition:
      'Fungsi yang tetap mengingat lingkungan tempat ia dibuat, meski dipanggil dari tempat lain.',
    lesson: 'frontend-basic/javascript-dari-nol/scope-hoisting-closure',
  },
  {
    term: 'Type Coercion',
    category: 'frontend-basic',
    aliases: ['Coercion', 'Konversi tipe otomatis'],
    definition:
      'Perilaku JavaScript diam-diam mengubah tipe sebuah nilai agar operasinya tetap bisa dijalankan. `"5" - 2` menghasilkan `3` karena teks `"5"` dipaksa menjadi angka.',
    lesson: 'frontend-basic/javascript-dari-nol/operator-dan-coercion',
  },
  {
    term: 'Truthy & Falsy',
    category: 'frontend-basic',
    definition:
      'Sifat sebuah nilai saat dipakai sebagai kondisi. Hanya delapan nilai yang falsy (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`); sisanya truthy — termasuk `[]` dan `{}`.',
    lesson: 'frontend-basic/javascript-dari-nol/operator-dan-coercion',
  },
  {
    term: 'Short-circuit',
    category: 'frontend-basic',
    definition:
      'Sifat `&&` dan `||` yang berhenti mengevaluasi begitu hasilnya sudah pasti, sehingga sisi kanan tidak pernah dijalankan. Dasar dari pola `pengguna && kirimEmail(pengguna)`.',
    lesson: 'frontend-basic/javascript-dari-nol/operator-dan-coercion',
  },
  {
    term: 'Nullish Coalescing',
    category: 'frontend-basic',
    aliases: ['??'],
    definition:
      'Operator `??` yang memakai nilai cadangan hanya untuk `null` dan `undefined`. Berbeda dari `||`, ia menghormati `0` dan string kosong sebagai nilai yang sah.',
    lesson: 'frontend-basic/javascript-dari-nol/operator-dan-coercion',
  },
  {
    term: 'Optional Chaining',
    category: 'frontend-basic',
    aliases: ['?.'],
    definition:
      'Operator `?.` yang menghentikan pembacaan dengan aman dan menghasilkan `undefined` bila bagian sebelumnya kosong, alih-alih melempar `TypeError`.',
    lesson: 'frontend-basic/javascript-dari-nol/object',
  },
  {
    term: 'Callback',
    category: 'frontend-basic',
    definition:
      'Fungsi yang diserahkan ke fungsi lain untuk dipanggil nanti — pada tiap elemen array, saat tombol diklik, atau saat data selesai datang.',
    lesson: 'frontend-basic/javascript-dari-nol/fungsi',
  },
  {
    term: 'Lexical Scoping',
    category: 'frontend-basic',
    definition:
      'Aturan bahwa scope ditentukan oleh tempat kode **ditulis**, bukan tempat fungsinya dipanggil. Karena itu scope bisa dibaca tanpa menjalankan program.',
    lesson: 'frontend-basic/javascript-dari-nol/scope-hoisting-closure',
  },
  {
    term: 'Mutasi',
    category: 'frontend-basic',
    aliases: ['Mutation', 'Mutable'],
    definition:
      'Perubahan langsung pada data asli, bukan pada salinan baru. `push` dan `sort` melakukannya; `map`, `filter`, dan `toSorted` tidak. Pembedaan ini menentukan benar-tidaknya render ulang di React.',
    lesson: 'frontend-basic/javascript-dari-nol/array-dan-method',
  },
  {
    term: 'Immutable',
    category: 'frontend-basic',
    definition:
      'Tidak bisa diubah isinya. String di JavaScript immutable — setiap method string menghasilkan string baru dan tidak pernah mengubah yang lama.',
    lesson: 'frontend-basic/javascript-dari-nol/string-dan-template-literal',
  },
  {
    term: 'Destructuring',
    category: 'frontend-basic',
    definition:
      'Mengambil beberapa nilai sekaligus dari dalam object atau array lalu memberi masing-masing nama sendiri. Object berbasis nama, array berbasis posisi.',
    lesson: 'frontend-basic/javascript-dari-nol/destructuring-spread',
  },
  {
    term: 'Spread & Rest',
    category: 'frontend-basic',
    definition:
      'Tanda `...` yang menyebar isi bila berada di sisi kanan atau di pemanggilan fungsi, dan mengumpulkan sisa bila berada di sisi kiri atau di daftar parameter.',
    lesson: 'frontend-basic/javascript-dari-nol/destructuring-spread',
  },
  {
    term: 'Fungsi Murni',
    category: 'frontend-basic',
    aliases: ['Pure Function'],
    definition:
      'Fungsi yang hasilnya hanya bergantung pada argumennya dan tidak mengubah apa pun di luar dirinya. Paling mudah diuji, dan disyaratkan React untuk komponennya.',
    lesson: 'frontend-basic/javascript-dari-nol/praktik-todo-logic',
  },
  {
    term: 'ESM',
    category: 'frontend-basic',
    aliases: ['ECMAScript Modules', 'Modul ES'],
    definition:
      'Sistem modul resmi JavaScript yang memakai `import`/`export`. Berjalan di browser maupun Node modern, dan memungkinkan tree-shaking — tidak seperti CommonJS.',
    lesson: 'frontend-basic/javascript-dari-nol/modul-es',
  },
  {
    term: 'Tree-shaking',
    category: 'frontend-basic',
    definition:
      'Pembuangan kode yang tidak pernah diimpor siapa pun oleh bundler, sehingga file yang dikirim ke browser lebih kecil. Hanya mungkin pada modul ESM.',
    lesson: 'frontend-basic/javascript-dari-nol/modul-es',
  },
  {
    term: 'Code Splitting',
    category: 'frontend-basic',
    definition:
      'Memecah aplikasi menjadi beberapa file yang baru diunduh saat benar-benar dipakai, lewat `import()` dinamis. Dipakai website ini untuk memuat editor playground.',
    lesson: 'frontend-basic/javascript-dari-nol/modul-es',
  },
  {
    term: 'Strict Mode',
    category: 'frontend-basic',
    aliases: ['use strict', 'Mode ketat'],
    definition:
      'Mode yang mengubah beberapa kesalahan diam-diam menjadi error yang terlihat, misalnya salah ketik nama variabel. Modul ES selalu berjalan dalam mode ini.',
    lesson: 'frontend-basic/javascript-dari-nol/debugging',
  },
  {
    term: 'Stack Trace',
    category: 'frontend-basic',
    aliases: ['Jejak tumpukan'],
    definition:
      'Daftar siapa memanggil siapa yang dicetak bersama sebuah error, dari pemanggilan terbaru ke terlama. Baris pertama adalah tempat kejadiannya.',
    lesson: 'frontend-basic/javascript-dari-nol/error-handling',
  },
  {
    term: 'Prototype Chain',
    category: 'frontend-basic',
    definition:
      'Rantai objek yang ditelusuri JavaScript saat mencari property yang tidak ada di objek itu sendiri. Ini mekanisme pewarisan asli JavaScript.',
    lesson: 'frontend-basic/oop-javascript/prototype-chain',
  },
  {
    term: 'Encapsulation',
    category: 'frontend-basic',
    aliases: ['Enkapsulasi'],
    definition:
      'Menyembunyikan keadaan internal sehingga hanya bisa diubah lewat pintu yang kamu sediakan. Nilainya bukan kerahasiaan, melainkan jaminan bahwa aturan seperti "saldo tidak boleh negatif" mustahil dilanggar dari luar.',
    lesson: 'frontend-basic/oop-javascript/encapsulation',
  },
  {
    term: 'Private Field',
    category: 'frontend-basic',
    aliases: ['#field'],
    definition:
      'Property yang namanya diawali `#` dan dijaga bahasa — mengaksesnya dari luar class adalah `SyntaxError`, bukan sekadar tidak sopan. Berbeda dari konvensi `_nama` yang hanya kesepakatan.',
    lesson: 'frontend-basic/oop-javascript/encapsulation',
  },
  {
    term: 'this Binding',
    category: 'frontend-basic',
    aliases: ['Binding'],
    definition:
      'Penentuan nilai `this` untuk sebuah pemanggilan, dengan empat aturan berprioritas: `new` > explicit (`call`/`bind`) > implicit (`o.fn()`) > default. Ditentukan oleh call-site, bukan tempat fungsi ditulis.',
    lesson: 'frontend-basic/oop-javascript/this-binding',
  },
  {
    term: 'Gula Sintaks',
    category: 'frontend-basic',
    aliases: ['Syntactic Sugar'],
    definition:
      'Sintaks yang membuat sesuatu lebih enak ditulis tanpa menambah kemampuan baru. `class` adalah contohnya — `typeof Pengguna` tetap menjawab `"function"`.',
    lesson: 'frontend-basic/oop-javascript/class-dasar',
  },
  {
    term: 'Duck Typing',
    category: 'frontend-basic',
    definition:
      '"Kalau ia berjalan dan bersuara seperti bebek, ia bebek." JavaScript tidak peduli sebuah objek bertipe apa — yang penting ia punya method yang dipanggil. Object literal, factory, dan class bisa bercampur bebas.',
    lesson: 'frontend-basic/oop-javascript/polymorphism',
  },
  {
    term: 'Composition over Inheritance',
    category: 'frontend-basic',
    aliases: ['Composition'],
    definition:
      'Menyusun kemampuan dari bagian kecil yang berdiri sendiri, alih-alih mewarisi pohon yang kaku. Tes kalimatnya: "X adalah Y" → inheritance, "X punya Y" → composition.',
    lesson: 'frontend-basic/oop-javascript/composition-over-inheritance',
  },
  {
    term: 'Liskov Substitution',
    category: 'frontend-basic',
    aliases: ['LSP'],
    definition:
      'Objek turunan harus bisa menggantikan induknya tanpa mengejutkan pemanggil. Pinguin yang mewarisi `terbang()` lalu melempar error melanggarnya — tanda hierarkinya salah pilih.',
    lesson: 'frontend-basic/oop-javascript/solid-ringkas',
  },
  {
    term: 'Dependency Inversion',
    category: 'frontend-basic',
    aliases: ['Dependency Injection'],
    definition:
      'Bergantung pada kemampuan yang diserahkan dari luar, bukan mengambil sendiri implementasi konkret dari dalam. Inilah yang membuat test tidak perlu menambal `fetch` global.',
    lesson: 'frontend-basic/oop-javascript/solid-ringkas',
  },
  {
    term: 'Factory Method',
    category: 'frontend-basic',
    definition:
      'Method `static` yang membuat instance dengan cara tertentu dan punya nama yang menjelaskan asal datanya — `Pengguna.dariJSON(...)`. Tidak seperti `new`, ia boleh mengembalikan objek yang sudah ada.',
    lesson: 'frontend-basic/oop-javascript/static-factory',
  },
  {
    term: 'Event Loop',
    category: 'frontend-basic',
    definition:
      'Mekanisme yang memindahkan tugas dari antrean ke call stack saat stack kosong — yang membuat bahasa bertugas-tunggal bisa menangani banyak hal sekaligus.',
    lesson: 'frontend-basic/asynchronous-javascript/event-loop',
  },
  {
    term: 'Microtask',
    category: 'frontend-basic',
    definition:
      'Antrean berprioritas tinggi tempat callback Promise berada. Dikuras habis sebelum macrotask seperti `setTimeout` dijalankan.',
    lesson: 'frontend-basic/asynchronous-javascript/microtask-macrotask',
  },
  {
    term: 'Blocking',
    category: 'frontend-basic',
    definition:
      'Pekerjaan yang menahan call stack begitu lama sehingga event loop tidak sempat memasukkan apa pun. Akibatnya halaman tidak bisa di-scroll atau diklik, karena tampilan dan JavaScript berbagi satu thread.',
    lesson: 'frontend-basic/asynchronous-javascript/event-loop',
  },
  {
    term: 'Promise',
    category: 'frontend-basic',
    definition:
      'Objek yang mewakili hasil operasi yang belum selesai. Punya tiga keadaan — `pending`, `fulfilled`, `rejected` — dan sekali berpindah dari `pending`, keadaannya tidak bisa berubah lagi.',
    lesson: 'frontend-basic/asynchronous-javascript/promise',
  },
  {
    term: 'Unhandled Rejection',
    category: 'frontend-basic',
    definition:
      'Promise yang gagal tanpa satu pun `.catch()` atau `try`/`catch` yang menangkapnya. Di browser muncul sebagai peringatan console; di Node.js modern ia menghentikan proses.',
    lesson: 'frontend-basic/asynchronous-javascript/promise',
  },
  {
    term: 'Callback Hell',
    category: 'frontend-basic',
    aliases: ['Pyramid of Doom'],
    definition:
      'Callback bersarang berlapis-lapis karena tiap operasi menunggu hasil sebelumnya. Masalahnya bukan estetika: penanganan error terduplikasi di tiap tingkat dan alur bacanya berlawanan dengan urutan kejadian.',
    lesson: 'frontend-basic/asynchronous-javascript/callback',
  },
  {
    term: 'Inversion of Control',
    category: 'frontend-basic',
    definition:
      'Menyerahkan fungsimu ke pihak lain sehingga pihak itu yang memutuskan kapan dan berapa kali ia dipanggil. Promise mengembalikan kendali itu — ia hanya bisa selesai sekali.',
    lesson: 'frontend-basic/asynchronous-javascript/callback',
  },
  {
    term: 'Exponential Backoff',
    category: 'frontend-basic',
    aliases: ['Backoff', 'Jitter'],
    definition:
      'Menunda percobaan ulang dengan jeda berlipat (1s, 2s, 4s) ditambah keacakan, supaya klien tidak mengulang serempak dan memperparah server yang sedang pulih.',
    lesson: 'frontend-basic/asynchronous-javascript/retry-backoff',
  },
  {
    term: 'AbortController',
    category: 'frontend-basic',
    aliases: ['AbortSignal', 'AbortError'],
    definition:
      'Cara standar membatalkan operasi yang sedang berjalan. `AbortError` yang dihasilkannya adalah pembatalan yang disengaja — jangan pernah ditampilkan sebagai pesan error ke pengguna.',
    lesson: 'frontend-basic/asynchronous-javascript/abort-timeout',
  },
  {
    term: 'Race Condition',
    category: 'frontend-basic',
    definition:
      'Dua operasi selesai dalam urutan yang tidak bisa dipastikan, sehingga hasilnya kadang benar kadang salah. Berbahaya karena hampir tidak pernah muncul di mesin pengembang yang jaringannya cepat.',
    lesson: 'frontend-basic/asynchronous-javascript/jebakan-async',
  },
  {
    term: 'Floating Promise',
    category: 'frontend-basic',
    definition:
      'Fungsi async yang dipanggil tanpa `await` dan tanpa `.catch()`, sehingga kegagalannya tidak pernah terlihat. Setiap promise harus di-`await` atau di-`catch` — tidak ada opsi ketiga.',
    lesson: 'frontend-basic/asynchronous-javascript/jebakan-async',
  },
  {
    term: 'Async Generator',
    category: 'frontend-basic',
    aliases: ['for await...of'],
    definition:
      'Fungsi `async function*` yang menghasilkan nilai bertahap dengan `yield`, dikonsumsi `for await...of`. Membuat paginasi jadi detail internal — pemanggil cukup melihat satu aliran item.',
    lesson: 'frontend-basic/asynchronous-javascript/async-iterator',
  },
  {
    term: 'Event Delegation',
    category: 'frontend-basic',
    definition:
      'Memasang satu listener di elemen induk untuk menangani event dari seluruh anaknya, termasuk anak yang ditambahkan kemudian.',
    lesson: 'frontend-basic/manipulasi-dom/bubbling-delegation',
  },
  {
    term: 'Reflow',
    category: 'frontend-basic',
    aliases: ['Layout', 'Layout Thrashing'],
    definition:
      'Perhitungan ulang posisi dan ukuran elemen — langkah render paling mahal. Membaca property layout (`offsetWidth`, `getBoundingClientRect`) di sela penulisan memaksanya berulang kali; obatnya baca semua dulu, baru tulis semua.',
    lesson: 'frontend-basic/manipulasi-dom/performa-dom',
  },
  {
    term: 'Koleksi Hidup',
    category: 'frontend-basic',
    aliases: ['Live Collection', 'HTMLCollection'],
    definition:
      'Kumpulan yang ikut berubah otomatis saat DOM berubah, hasil `getElementsBy*`. Berbahaya di dalam loop yang menghapus elemen — indeksnya bergeser. `querySelectorAll` menghasilkan koleksi statis yang aman.',
    lesson: 'frontend-basic/manipulasi-dom/seleksi-elemen',
  },
  {
    term: 'Atribut vs Property',
    category: 'frontend-basic',
    definition:
      'Atribut adalah yang tertulis di HTML (keadaan awal, selalu teks); property adalah yang ada di objek DOM (keadaan sekarang). Untuk `value`, `checked`, dan `selected` keduanya berhenti saling mencerminkan setelah pengguna berinteraksi.',
    lesson: 'frontend-basic/manipulasi-dom/atribut-property-dataset',
  },
  {
    term: 'DocumentFragment',
    category: 'frontend-basic',
    definition:
      'Wadah sementara di luar pohon DOM untuk merakit banyak elemen sebelum disisipkan sekaligus, sehingga hanya memicu satu kali perhitungan ulang alih-alih sekali per elemen.',
    lesson: 'frontend-basic/manipulasi-dom/membuat-menghapus-node',
  },
  {
    term: 'Bubbling & Capturing',
    category: 'frontend-basic',
    definition:
      'Perjalanan event: turun dari `document` ke elemen sasaran (capturing), tiba (target), lalu naik kembali (bubbling). Listener berjalan pada fase bubbling secara bawaan.',
    lesson: 'frontend-basic/manipulasi-dom/bubbling-delegation',
  },
  {
    term: 'IntersectionObserver',
    category: 'frontend-basic',
    aliases: ['Observer API'],
    definition:
      'Observer yang memberi tahu saat elemen masuk atau keluar layar, menggantikan listener `scroll` yang berjalan ratusan kali per detik dan memaksa pembacaan layout.',
    lesson: 'frontend-basic/manipulasi-dom/observer-api',
  },
  {
    term: 'Constraint Validation',
    category: 'frontend-basic',
    definition:
      'Validasi bawaan HTML lewat `required`, `type`, `pattern`, dan `minlength` — pesannya otomatis mengikuti bahasa perangkat. Tetap hanya UX: kontrol keamanannya wajib ada di server.',
    lesson: 'frontend-basic/manipulasi-dom/form-input',
  },
  {
    term: 'XSS',
    category: 'frontend-basic',
    aliases: ['Cross-Site Scripting'],
    definition:
      'Kerentanan ketika data dari pengguna dirender sebagai HTML atau skrip, sehingga penyerang bisa menjalankan kode di browser korban.',
    lesson: 'frontend-basic/manipulasi-dom/mengubah-konten',
  },
  {
    term: 'CORS',
    category: 'frontend-basic',
    definition:
      'Aturan yang ditegakkan browser tentang siapa boleh membaca respons lintas origin. CORS bukan kontrol akses — `curl` tidak terpengaruh sama sekali.',
    lesson: 'frontend-basic/ajax-web-api/cors',
  },
  {
    term: 'Preflight',
    category: 'frontend-basic',
    definition:
      'Permintaan `OPTIONS` yang dikirim browser lebih dulu untuk bertanya apakah permintaan sebenarnya diizinkan. Terpicu oleh method selain GET/POST/HEAD atau header tidak baku seperti `Authorization`.',
    lesson: 'frontend-basic/ajax-web-api/cors',
  },
  {
    term: 'Same-origin Policy',
    category: 'frontend-basic',
    aliases: ['Origin'],
    definition:
      'Aturan browser yang melarang halaman membaca jawaban dari origin lain. Origin = protokol + host + port, sehingga subdomain pun dihitung berbeda. Inilah yang memblokir — CORS adalah cara server memberi pengecualian.',
    lesson: 'frontend-basic/ajax-web-api/cors',
  },
  {
    term: 'Idempoten',
    category: 'frontend-basic',
    aliases: ['Safe Method'],
    definition:
      'Operasi yang hasil akhirnya sama meski dijalankan berkali-kali. `GET`, `PUT`, dan `DELETE` idempoten; `POST` tidak. Ini yang menentukan boleh-tidaknya sebuah permintaan diulang otomatis saat gagal.',
    lesson: 'frontend-basic/ajax-web-api/http-dasar',
  },
  {
    term: 'Bearer Token',
    category: 'frontend-basic',
    definition:
      'Token yang dikirim di header `Authorization`. Namanya menjelaskan risikonya: siapa pun yang membawanya diperlakukan sebagai pemiliknya. Rentan XSS — berbeda dari cookie `HttpOnly` yang rentan CSRF.',
    lesson: 'frontend-basic/ajax-web-api/auth-klien',
  },
  {
    term: 'HttpOnly',
    category: 'frontend-basic',
    aliases: ['SameSite', 'Secure'],
    definition:
      'Penanda cookie yang membuatnya tidak bisa dibaca JavaScript sama sekali, sehingga celah XSS tidak bisa mencurinya. Dipasangkan dengan `Secure` (hanya HTTPS) dan `SameSite` (pertahanan CSRF).',
    lesson: 'frontend-basic/ajax-web-api/auth-klien',
  },
  {
    term: 'Secure Context',
    category: 'frontend-basic',
    definition:
      'Syarat bahwa halaman dimuat lewat HTTPS atau `localhost`. Banyak API modern — Clipboard, Geolocation, Notification — menolak bekerja di luar itu.',
    lesson: 'frontend-basic/ajax-web-api/web-api-lain',
  },
  {
    term: 'Server-Sent Events',
    category: 'frontend-basic',
    aliases: ['SSE', 'EventSource'],
    definition:
      'Aliran satu arah dari server ke klien lewat HTTP biasa, dengan penyambungan ulang otomatis. Lebih sederhana daripada WebSocket, dan cukup untuk sebagian besar kebutuhan realtime.',
    lesson: 'frontend-basic/ajax-web-api/realtime',
  },
  {
    term: 'Empat Keadaan UI',
    category: 'frontend-basic',
    definition:
      'Setiap tampilan yang mengambil data punya empat keadaan — memuat, kosong, gagal, berhasil. Melewatkan tiga di antaranya adalah cacat yang paling sering sampai produksi.',
    lesson: 'frontend-basic/ajax-web-api/praktik-konsumsi-api',
  },
  {
    term: 'TypeScript',
    category: 'frontend-basic',
    definition:
      'JavaScript ditambah tulisan tipe yang diperiksa sebelum kode dijalankan. Tipe dibuang saat program berjalan, jadi ia tidak mengubah perilaku program dan tidak memeriksa data yang datang saat berjalan.',
    lesson: 'frontend-basic/fondasi-typescript/kenapa-typescript',
  },
  {
    term: 'tsc',
    category: 'frontend-basic',
    aliases: ['TypeScript Compiler'],
    definition:
      'Program pemeriksa dan compiler TypeScript, dijalankan dengan `npx tsc`. Ia melaporkan type error, dan bila diminta, menulis file `.js` hasil build.',
    lesson: 'frontend-basic/fondasi-typescript/kenapa-typescript',
  },
  {
    term: 'Type Stripping',
    category: 'frontend-basic',
    definition:
      'Cara Node menjalankan file `.ts` langsung dengan mengganti tulisan tipe menjadi spasi, tanpa memeriksanya. Sintaks yang punya efek saat berjalan, seperti `enum`, ditolak.',
    lesson: 'frontend-basic/fondasi-typescript/memasang-dan-menjalankan',
  },
  {
    term: 'Type Annotation',
    category: 'frontend-basic',
    aliases: ['Anotasi Tipe'],
    definition:
      'Tulisan tipe setelah sebuah nama, seperti `judul: string`. Paling berguna di batas, yaitu parameter function dan data dari luar, karena sisanya bisa disimpulkan sendiri oleh TypeScript.',
    lesson: 'frontend-basic/fondasi-typescript/tipe-dasar-dan-inference',
  },
  {
    term: 'Inferensi Tipe',
    category: 'frontend-basic',
    aliases: ['Type Inference'],
    definition:
      'Kemampuan TypeScript menyimpulkan tipe dari nilainya sendiri, sehingga sebagian besar anotasi tidak perlu ditulis. Ini yang membuat TypeScript jauh tidak seberat kelihatannya.',
    lesson: 'frontend-basic/fondasi-typescript/tipe-dasar-dan-inference',
  },
  {
    term: 'Literal Type',
    category: 'frontend-basic',
    definition:
      "Tipe yang hanya menerima satu nilai tertentu, seperti `'aktif'`. Digabung dengan union, ia membatasi pilihan menjadi daftar nilai yang sah, seperti `'semua' | 'aktif' | 'selesai'`.",
    lesson: 'frontend-basic/fondasi-typescript/tipe-dasar-dan-inference',
  },
  {
    term: 'Union Type',
    category: 'frontend-basic',
    definition:
      'Tipe yang boleh berisi salah satu dari beberapa tipe, ditulis dengan `|`, seperti `string | null`. Sebelum dipakai, nilainya dipersempit lebih dulu dengan narrowing.',
    lesson: 'frontend-basic/fondasi-typescript/union-dan-narrowing',
  },
  {
    term: 'Narrowing',
    category: 'frontend-basic',
    definition:
      'Cara TypeScript mempersempit tipe sebuah nilai berdasarkan pemeriksaan di kode, seperti `typeof`, perbandingan, atau `instanceof`. Di dalam cabang `if` itu, tipenya menjadi lebih pasti.',
    lesson: 'frontend-basic/fondasi-typescript/union-dan-narrowing',
  },
  {
    term: 'Type Assertion',
    category: 'frontend-basic',
    aliases: ['as'],
    definition:
      '`nilai as Tipe` berarti "percaya saja", bukan konversi dan bukan pemeriksaan. TypeScript berhenti memeriksa nilai itu, jadi data dari luar tetap wajib divalidasi saat berjalan.',
    lesson: 'frontend-basic/fondasi-typescript/union-dan-narrowing',
  },
  {
    term: 'any',
    category: 'frontend-basic',
    definition:
      'Tipe yang mematikan pemeriksaan. Nilai `any` boleh dipakai dengan cara apa pun, dan kesalahannya baru terlihat saat program berjalan.',
    lesson: 'frontend-basic/fondasi-typescript/any-unknown-never-dan-membaca-error',
  },
  {
    term: 'unknown',
    category: 'frontend-basic',
    definition:
      'Tipe untuk nilai yang belum diketahui bentuknya. Berbeda dari `any`, nilai `unknown` tidak bisa dipakai sebelum dipersempit, sehingga cocok untuk data dari luar.',
    lesson: 'frontend-basic/fondasi-typescript/any-unknown-never-dan-membaca-error',
  },
  {
    term: 'never',
    category: 'frontend-basic',
    aliases: ['Exhaustiveness Check'],
    definition:
      'Tipe tanpa satu pun nilai. Dipakai sebagai pengaman di cabang `default` sebuah `switch`, supaya TypeScript menunjuk tempat yang lupa diperbarui saat sebuah union bertambah anggota.',
    lesson: 'frontend-basic/fondasi-typescript/any-unknown-never-dan-membaca-error',
  },
  {
    term: 'Interface',
    category: 'frontend-basic',
    definition:
      'Cara menulis bentuk object yang bisa diperluas dengan `extends` dan digabung bila dideklarasikan dua kali dengan nama yang sama. Untuk object biasa hampir setara dengan `type`, dan yang terpenting konsisten dalam satu project.',
    lesson: 'frontend-basic/memodelkan-data-typescript/type-dan-interface',
  },
  {
    term: 'as const',
    category: 'frontend-basic',
    definition:
      'Penanda yang membuat nilai literal tetap sempit dan `readonly`, sehingga sebuah object berisi daftar status bisa dipakai sebagai pengganti `enum`.',
    lesson: 'frontend-basic/memodelkan-data-typescript/opsional-readonly-dan-as-const',
  },
  {
    term: 'Discriminated Union',
    category: 'frontend-basic',
    definition:
      'Union yang tiap anggotanya punya property penanda bernilai tetap. Membuat kombinasi props yang mustahil menjadi tidak bisa ditulis, sekaligus menghapus ledakan boolean prop.',
    lesson: 'frontend-basic/memodelkan-data-typescript/discriminated-union',
  },
  {
    term: 'Generic',
    category: 'frontend-basic',
    aliases: ['Type Parameter'],
    definition:
      'Tipe yang menerima tipe lain sebagai parameter, seperti `Array<T>` atau `Promise<T>`. Membuat satu function atau komponen bekerja untuk banyak tipe tanpa kehilangan pemeriksaan.',
    lesson: 'frontend-basic/memodelkan-data-typescript/generic',
  },
  {
    term: 'Utility Type',
    category: 'frontend-basic',
    definition:
      'Tipe bawaan yang membuat tipe baru dari tipe lain, seperti `Partial`, `Pick`, `Omit`, dan `Record`. Ia hanya mengubah pemeriksaan, tidak menyaring data saat program berjalan.',
    lesson: 'frontend-basic/memodelkan-data-typescript/utility-types',
  },
  {
    term: 'keyof',
    category: 'frontend-basic',
    definition:
      'Operator tipe yang menghasilkan union nama field sebuah tipe. Dipakai supaya sebuah nilai, misalnya nama kolom tabel, hanya boleh berisi nama field yang benar-benar ada.',
    lesson: 'frontend-basic/memodelkan-data-typescript/keyof-typeof-indexed-access',
  },
  {
    term: 'tsconfig.json',
    category: 'frontend-basic',
    definition:
      'File konfigurasi TypeScript di akar project. Isinya menentukan file mana yang diperiksa dan aturan apa yang menyala, termasuk `strict` yang menyalakan sekumpulan pemeriksaan sekaligus.',
    lesson: 'frontend-basic/typescript-dalam-project/tsconfig-dan-strict',
  },
  {
    term: 'import type',
    category: 'frontend-basic',
    definition:
      'Bentuk `import` yang hanya mengambil tipe dan dibuang seluruhnya saat program berjalan. Diwajibkan `verbatimModuleSyntax`, karena `import` biasa untuk tipe akan gagal di Node.',
    lesson: 'frontend-basic/typescript-dalam-project/modul-dan-import-type',
  },
  {
    term: 'Declaration File',
    category: 'frontend-basic',
    aliases: ['.d.ts', '@types'],
    definition:
      'File berakhiran `.d.ts` yang hanya berisi tipe, tanpa kode yang dijalankan. Dipakai untuk memberi tipe pada kode JavaScript atau fitur Node, misalnya lewat paket `@types/node`.',
    lesson: 'frontend-basic/typescript-dalam-project/types-dan-declaration-file',
  },
  {
    term: 'Type Guard',
    category: 'frontend-basic',
    aliases: ['Type Predicate'],
    definition:
      'Pemeriksaan yang membuat TypeScript yakin akan tipe sebuah nilai. Bisa berupa `typeof` biasa, atau function yang mengembalikan `x is Tipe` sehingga pemeriksaannya bisa dipakai ulang untuk data dari luar.',
    lesson: 'frontend-basic/typescript-dalam-project/data-dari-luar-dan-type-guard',
  },
  {
    term: 'Source Map',
    category: 'frontend-basic',
    definition:
      'File `.map` yang memetakan baris di file `.js` hasil build ke baris di file `.ts` aslinya, sehingga DevTools dan Node bisa menunjuk lokasi error di kode yang kamu tulis.',
    lesson: 'frontend-basic/typescript-dalam-project/dari-typescript-ke-browser',
  },
  {
    term: '@ts-check',
    category: 'frontend-basic',
    aliases: ['checkJs', 'allowJs'],
    definition:
      'Komentar di baris pertama file `.js` yang meminta TypeScript memeriksa file itu, dengan tipe yang ditulis lewat JSDoc. Dipakai untuk memindahkan project JavaScript ke TypeScript satu file demi satu file.',
    lesson: 'frontend-basic/typescript-dalam-project/migrasi-bertahap-dan-typescript-7',
  },
  {
    term: 'JSX',
    category: 'frontend-basic',
    definition:
      'Sintaks mirip HTML di dalam JavaScript yang dikompilasi menjadi pemanggilan fungsi biasa. Bukan HTML, bukan template engine.',
    lesson: 'frontend-basic/jsx-dan-tsx/kenapa-jsx',
  },
  {
    term: 'Deklaratif vs Imperatif',
    category: 'frontend-basic',
    definition:
      'Imperatif menuliskan langkah demi langkah cara mencapai hasil (gaya DOM manual); deklaratif menggambarkan hasil yang diinginkan dan membiarkan sistem menentukan langkahnya (gaya JSX).',
    lesson: 'frontend-basic/jsx-dan-tsx/kenapa-jsx',
  },
  {
    term: 'Virtual DOM',
    category: 'frontend-basic',
    definition:
      'Gambaran ringan struktur tampilan sebagai object biasa. React membandingkan gambaran baru dengan lama, lalu hanya menyentuh bagian DOM yang benar-benar berubah.',
    lesson: 'frontend-basic/jsx-dan-tsx/kenapa-jsx',
  },
  {
    term: 'Jebakan Angka Nol',
    category: 'frontend-basic',
    definition:
      '`{items.length && <Daftar />}` menampilkan angka `0` saat daftar kosong, karena `0` falsy tapi tetap dirender — berbeda dari `false` yang diabaikan. Pakai `length > 0 &&`.',
    lesson: 'frontend-basic/jsx-dan-tsx/ekspresi-di-jsx',
  },
  {
    term: 'React Element',
    category: 'frontend-basic',
    aliases: ['createElement', 'jsx-runtime'],
    definition:
      'Hasil kompilasi JSX: object JavaScript biasa berisi `type`, `props`, dan `key`. Bukan elemen DOM, dan belum menyentuh layar sama sekali.',
    lesson: 'frontend-basic/jsx-dan-tsx/kompilasi-jsx',
  },
  {
    term: 'ReactNode',
    category: 'frontend-basic',
    definition:
      'Tipe untuk apa pun yang bisa dirender React — teks, angka, elemen, array, `null`. Tipe yang hampir selalu benar untuk `children`.',
    lesson: 'frontend-basic/jsx-dan-tsx/tipe-props-children',
  },
  {
    term: 'Utility-First',
    category: 'frontend-intermediate',
    definition:
      'Pendekatan CSS yang menyusun tampilan dari banyak class kecil bertugas tunggal, alih-alih membuat class bernama per komponen.',
    lesson: 'frontend-intermediate/tailwind-css/filosofi-utility-first',
  },
  {
    term: 'Design Token',
    category: 'frontend-intermediate',
    definition:
      'Nilai desain (warna, spacing, radius) yang disimpan sebagai variabel bernama dan menjadi satu-satunya source of truth untuk seluruh antarmuka.',
    lesson: 'frontend-intermediate/tailwind-css/design-token-theme',
  },
  {
    term: 'Utility Class',
    category: 'frontend-intermediate',
    definition:
      'Class CSS yang mengerjakan satu hal dan namanya menyebutkan hal itu — `p-4`, `flex`, `text-sm`. Artinya tidak pernah berubah di mana pun ia dipakai, sehingga mengubahnya tidak bisa merusak apa pun di tempat lain.',
    lesson: 'frontend-intermediate/tailwind-css/filosofi-utility-first',
  },
  {
    term: '@theme',
    category: 'frontend-intermediate',
    aliases: ['CSS-first'],
    definition:
      'Arahan Tailwind v4 untuk mendefinisikan design token di dalam CSS. Tiap token otomatis menghasilkan utility class, dan nilainya benar-benar menjadi CSS variable asli.',
    lesson: 'frontend-intermediate/tailwind-css/design-token-theme',
  },
  {
    term: 'group & peer',
    category: 'frontend-intermediate',
    definition:
      'Penanda Tailwind agar anak bereaksi pada state induk (`group`) atau pada saudara sebelumnya (`peer`). `peer` hanya bekerja untuk elemen sesudahnya — CSS tidak bisa memilih ke belakang.',
    lesson: 'frontend-intermediate/tailwind-css/variant-status',
  },
  {
    term: 'Mobile-first',
    category: 'frontend-intermediate',
    definition:
      'Class tanpa awalan berlaku untuk semua ukuran; `md:` berarti "mulai dari sedang ke atas". Mobile-first menambah kemampuan saat ruang tersedia, sementara desktop-first membatalkannya.',
    lesson: 'frontend-intermediate/tailwind-css/responsif',
  },
  {
    term: 'UI = f(state)',
    category: 'frontend-intermediate',
    definition:
      'Rumus yang merangkum React: tampilan adalah hasil perhitungan dari keadaan. Kamu menulis "kalau keadaannya begini, tampilannya begini" — bukan memerintahkan perubahan satu per satu.',
    lesson: 'frontend-intermediate/fundamental-reactjs/kenapa-react',
  },
  {
    term: 'Render & Commit',
    category: 'frontend-intermediate',
    definition:
      'Dua tahap React: **render** memanggil fungsi komponen untuk mendapat gambaran terbaru, **commit** menerapkannya ke DOM. Render ulang tidak selalu berarti DOM ikut berubah.',
    lesson: 'frontend-intermediate/fundamental-reactjs/komponen-pertama',
  },
  {
    term: 'Prop Drilling',
    category: 'frontend-intermediate',
    definition:
      'Data yang dioper melewati banyak lapisan yang tidak memakainya. Sering selesai dengan composition — oper komponennya, bukan datanya — tanpa perlu Context.',
    lesson: 'frontend-intermediate/fundamental-reactjs/composition-children',
  },
  {
    term: 'React Compiler',
    category: 'frontend-intermediate',
    aliases: ['Memoization'],
    definition:
      'Alat React 19 yang menganalisis komponen saat build lalu menyisipkan memoisasi otomatis, sehingga `useMemo` dan `useCallback` manual jauh berkurang. Ia melewati komponen yang melanggar Rules of React.',
    lesson: 'frontend-intermediate/fundamental-reactjs/react-compiler',
  },
  {
    term: 'Reconciliation',
    category: 'frontend-intermediate',
    definition:
      'Proses React membandingkan pohon elemen baru dengan yang lama untuk menentukan perubahan minimum di DOM.',
    lesson: 'frontend-intermediate/fundamental-reactjs/virtual-dom',
  },
  {
    term: 'API Komponen',
    category: 'frontend-intermediate',
    aliases: ['API Surface'],
    definition:
      'Daftar props sebuah komponen — janji kepada siapa pun yang memakainya. Mengubahnya merusak semua pemakai yang sudah ada, jadi merancangnya sadar sejak awal jauh lebih murah daripada memperbaikinya belakangan.',
    lesson: 'frontend-intermediate/pembuatan-komponen-react/anatomi-komponen',
  },
  {
    term: 'Focus Trap',
    category: 'frontend-intermediate',
    definition:
      'Menahan Tab agar tidak keluar dari dialog selama terbuka. Tanpa itu pengguna keyboard tersesat di halaman belakang — masih bisa mengklik tombol yang seharusnya tidak terjangkau.',
    lesson: 'frontend-intermediate/pembuatan-komponen-react/studi-dialog',
  },
  {
    term: 'Roving Tabindex',
    category: 'frontend-intermediate',
    definition:
      'Hanya satu item dalam kelompok yang bisa dijangkau Tab; sisanya `-1` dan diakses lewat tombol panah. Mencegah daftar sepuluh tab memaksa sepuluh tekanan Tab untuk melewatinya.',
    lesson: 'frontend-intermediate/pembuatan-komponen-react/studi-tabs',
  },
  {
    term: 'Snapshot State',
    category: 'frontend-intermediate',
    aliases: ['Stale Closure'],
    definition:
      'Nilai state di dalam satu render tidak pernah berubah — ia potret, bukan variabel hidup. Inilah kenapa `setJumlah(jumlah + 1)` tiga kali hanya menambah satu.',
    lesson: 'frontend-intermediate/state-dan-event-handler/state-snapshot',
  },
  {
    term: 'Updater Function',
    category: 'frontend-intermediate',
    aliases: ['Batching'],
    definition:
      'Bentuk `setJumlah(n => n + 1)` yang membaca nilai terbaru dari antrean, bukan dari potret render. Wajib saat beberapa pembaruan berurutan atau saat memperbarui di kode asinkron.',
    lesson: 'frontend-intermediate/state-dan-event-handler/batching-updater',
  },
  {
    term: 'State Turunan',
    category: 'frontend-intermediate',
    aliases: ['Derived State'],
    definition:
      'Nilai yang bisa dihitung dari state lain — jangan disimpan. Menyimpannya menciptakan dua sumber yang pasti berselisih, dan bugnya muncul jauh dari penyebabnya.',
    lesson: 'frontend-intermediate/state-dan-event-handler/derived-state',
  },
  {
    term: 'Reducer',
    category: 'frontend-intermediate',
    aliases: ['useReducer', 'Action', 'Dispatch'],
    definition:
      'Fungsi murni `(state, action) => stateBaru` yang memisahkan apa yang terjadi dari bagaimana state berubah. Dipakai saat beberapa nilai berubah bersama atau transisinya punya aturan.',
    lesson: 'frontend-intermediate/state-dan-event-handler/usereducer',
  },
  {
    term: 'Controlled vs Uncontrolled',
    category: 'frontend-intermediate',
    definition:
      'Controlled: React memegang nilai input lewat `value`, render tiap ketikan. Uncontrolled: DOM yang memegang, dibaca saat dibutuhkan. Mencampur keduanya berarti dua sumber yang pasti berselisih.',
    lesson: 'frontend-intermediate/state-dan-event-handler/controlled-uncontrolled',
  },
  {
    term: 'Server Component',
    category: 'frontend-intermediate',
    aliases: ['RSC'],
    definition:
      'Komponen React yang dirender di server dan kodenya tidak dikirim ke browser. Tidak bisa memakai state atau event handler.',
    lesson: 'frontend-intermediate/jenis-komponen-react/server-vs-client-component',
  },
  {
    term: 'Server State',
    category: 'frontend-intermediate',
    definition:
      'Data yang source of truth-nya ada di server. Ia punya kebasian, revalidasi, dan mode gagal sendiri — beda dari state klien biasa.',
    lesson: 'frontend-intermediate/state-management/tanstack-query',
  },
  {
    term: 'Compound Component',
    category: 'frontend-intermediate',
    definition:
      'Beberapa komponen yang bekerja sama lewat context bersama, sehingga struktur pemakaiannya terbaca langsung dari markup.',
    lesson: 'frontend-intermediate/jenis-komponen-react/compound-component',
  },
  {
    term: 'Hydration',
    category: 'frontend-intermediate',
    definition:
      'Proses React menempelkan interaktivitas ke HTML yang sudah dirender server. Ketidakcocokan antara keduanya menghasilkan peringatan hidrasi.',
    lesson: 'frontend-intermediate/nextjs/kenapa-nextjs',
  },
  {
    term: 'Client State',
    category: 'frontend-intermediate',
    definition:
      'Data yang dimiliki browser dan tidak punya versi "benar" di tempat lain — tema, sidebar terbuka, isi keranjang. Tidak perlu disinkronkan dengan siapa pun.',
    lesson: 'frontend-intermediate/state-management/peta-kategori-state',
  },
  {
    term: 'URL State',
    category: 'frontend-intermediate',
    definition:
      'State yang disimpan di query string — filter, urutan, halaman, kata kunci. Ujinya: kalau alamatnya disalin dan dikirim, penerimanya harus melihat hal yang sama.',
    lesson: 'frontend-intermediate/state-management/url-state',
  },
  {
    term: 'Selector',
    category: 'frontend-intermediate',
    definition:
      'Fungsi yang memilih sepotong state dari sebuah store, sehingga komponen hanya dirender ulang saat potongan itu berubah. Context tidak punya ini.',
    lesson: 'frontend-intermediate/state-management/zustand',
  },
  {
    term: 'Query Key',
    category: 'frontend-intermediate',
    definition:
      'Array yang menjadi identitas satu entri cache di TanStack Query. Aturannya: kalau sebuah nilai dipakai di `queryFn`, ia harus ada di `queryKey`.',
    lesson: 'frontend-intermediate/state-management/tanstack-query',
  },
  {
    term: 'staleTime vs gcTime',
    category: 'frontend-intermediate',
    definition:
      '`staleTime` mengatur kapan data dianggap basi sehingga perlu diambil ulang; `gcTime` mengatur kapan entri cache dibuang dari memori. Dua hal berbeda yang sering tertukar.',
    lesson: 'frontend-intermediate/state-management/tanstack-query',
  },
  {
    term: 'Optimistic Update',
    category: 'frontend-intermediate',
    definition:
      'Mengubah tampilan seolah operasinya sudah berhasil sebelum server menjawab, lalu membatalkannya kalau gagal. Cocok hanya jika kegagalannya jarang, murah, dan bisa ditarik.',
    lesson: 'frontend-intermediate/state-management/optimistic-update',
  },
  {
    term: 'Slice',
    category: 'frontend-intermediate',
    definition:
      'Satu potongan state Redux beserta reducer, action, dan tipenya dalam satu file. `createSlice` menghasilkan ketiganya sekaligus.',
    lesson: 'frontend-intermediate/state-management/redux-toolkit',
  },
  {
    term: 'Immer',
    category: 'frontend-intermediate',
    definition:
      'Library yang membuat `state.push()` boleh ditulis di dalam reducer Redux Toolkit. Yang diubah sebenarnya objek draft; hasilnya tetap objek baru yang immutable.',
    lesson: 'frontend-intermediate/state-management/redux-toolkit',
  },
  {
    term: 'Atom',
    category: 'frontend-intermediate',
    definition:
      'Potongan state terkecil pada Jotai. Sebuah atom bisa berisi nilai biasa, atau berisi rumus yang membaca atom lain — itulah derived atom.',
    lesson: 'frontend-intermediate/state-management/jotai',
  },
  {
    term: 'Rules of Hooks',
    category: 'frontend-intermediate',
    definition:
      'Dua aturan: hook hanya dipanggil di level teratas komponen, dan hanya dari komponen atau hook lain. Keduanya konsekuensi dari React mencocokkan state berdasarkan urutan pemanggilan.',
    lesson: 'frontend-intermediate/react-hooks/aturan-hooks',
  },
  {
    term: 'Lazy Initializer',
    category: 'frontend-intermediate',
    definition:
      'Bentuk `useState(() => hitung())` yang membuat perhitungan awal hanya dijalankan sekali saat inisialisasi, bukan di setiap render.',
    lesson: 'frontend-intermediate/react-hooks/usestate-mendalam',
  },
  {
    term: 'Effect',
    category: 'frontend-intermediate',
    aliases: ['useEffect'],
    definition:
      'Blok kode yang menyinkronkan komponen dengan sistem di luar React. Bukan lifecycle: kalimat ujinya "selaraskan ___ dengan ___", dan tanpa sistem luar biasanya Effect tidak dibutuhkan.',
    lesson: 'frontend-intermediate/react-hooks/useeffect-sinkronisasi',
  },
  {
    term: 'Cleanup',
    category: 'frontend-intermediate',
    definition:
      'Fungsi yang dikembalikan dari dalam Effect untuk membatalkan sinkronisasi sebelumnya. Ia berjalan setiap kali Effect dijalankan ulang, bukan hanya saat komponen hilang.',
    lesson: 'frontend-intermediate/react-hooks/dependency-cleanup',
  },
  {
    term: 'Dependency Array',
    category: 'frontend-intermediate',
    definition:
      'Array kedua pada `useEffect` berisi nilai yang Effect itu selaraskan. Dibandingkan dengan `Object.is`, sehingga objek dan fungsi yang dibuat ulang tiap render selalu dianggap berubah.',
    lesson: 'frontend-intermediate/react-hooks/dependency-cleanup',
  },
  {
    term: 'Layout Effect',
    category: 'frontend-intermediate',
    aliases: ['useLayoutEffect'],
    definition:
      'Effect yang berjalan setelah DOM diperbarui tapi sebelum browser menggambar layar. Dipakai saat mengukur lalu memposisikan, agar pengguna tidak melihat kedipan.',
    lesson: 'frontend-intermediate/react-hooks/uselayouteffect',
  },
  {
    term: 'Ref',
    category: 'frontend-intermediate',
    definition:
      'Kotak `.current` yang bertahan antar render tanpa memicu render saat isinya berubah. Dua kegunaannya: memegang elemen DOM, dan menyimpan nilai yang tidak ditampilkan.',
    lesson: 'frontend-intermediate/react-hooks/useref',
  },
  {
    term: 'Memoisasi',
    category: 'frontend-intermediate',
    definition:
      'Menyimpan hasil perhitungan agar tidak dihitung ulang selama masukannya sama. Dengan React Compiler aktif, memoisasi manual yang tidak perlu justru menjadi error lint.',
    lesson: 'frontend-intermediate/react-hooks/usememo-usecallback',
  },
  {
    term: 'Transisi',
    category: 'frontend-intermediate',
    aliases: ['Transition'],
    definition:
      'Pembaruan yang ditandai tidak mendesak, sehingga React boleh menundanya demi yang mendesak. Konten lama tetap terlihat sampai yang baru siap, bukan dikosongkan lebih dulu.',
    lesson: 'frontend-intermediate/react-hooks/usetransition-usedeferred',
  },
  {
    term: 'Store Eksternal',
    category: 'frontend-intermediate',
    definition:
      'Sumber data di luar pohon komponen React — `localStorage`, `matchMedia`, atau store buatan library. Disambungkan lewat `useSyncExternalStore`, yang menuntut snapshot stabil.',
    lesson: 'frontend-intermediate/react-hooks/hook-lain',
  },
  {
    term: 'Custom Hook',
    category: 'frontend-intermediate',
    definition:
      'Fungsi buatan sendiri berawalan `use` yang memanggil hook lain. Awalannya bukan gaya penamaan — itu yang membuat linter menegakkan aturan hooks di dalamnya.',
    lesson: 'frontend-intermediate/react-hooks/custom-hook',
  },
  {
    term: 'Presentational vs Container',
    category: 'frontend-intermediate',
    definition:
      'Pemisahan klasik antara komponen penampil dan komponen pengambil data. Bukan lagi anjuran umum: hooks memisahkan logika dari tampilan tanpa memaksa membuat komponen kedua.',
    lesson: 'frontend-intermediate/jenis-komponen-react/presentational-container',
  },
  {
    term: '"use client"',
    category: 'frontend-intermediate',
    definition:
      'Penanda **batas**, bukan penanda "berjalan di browser". Semua modul yang diimpor dari file bertanda ini ikut ke bundle klien, sedalam apa pun rantainya.',
    lesson: 'frontend-intermediate/jenis-komponen-react/use-client-boundary',
  },
  {
    term: 'Serialisasi Props',
    category: 'frontend-intermediate',
    definition:
      'Props dari Server ke Client Component melewati jaringan, jadi isinya terbatas pada nilai yang bisa diubah menjadi format serial. Fungsi, class instance, dan `Symbol` tidak bisa.',
    lesson: 'frontend-intermediate/jenis-komponen-react/server-vs-client-component',
  },
  {
    term: 'Render Props',
    category: 'frontend-intermediate',
    definition:
      'Komponen menerima fungsi yang mengembalikan JSX: ia menyediakan datanya, pemanggil memutuskan bentuknya. Masih unggul saat komponennya juga merender struktur, bukan sekadar menghitung nilai.',
    lesson: 'frontend-intermediate/jenis-komponen-react/render-props',
  },
  {
    term: 'Higher-Order Component',
    category: 'frontend-intermediate',
    aliases: ['HOC'],
    definition:
      'Fungsi yang menerima komponen dan mengembalikan komponen terbungkus, biasanya bernama `withSesuatu`. Pola lama — dikenali saat membaca kode warisan, digantikan custom hook untuk kode baru.',
    lesson: 'frontend-intermediate/jenis-komponen-react/hoc',
  },
  {
    term: 'Polymorphic Component',
    category: 'frontend-intermediate',
    definition:
      'Komponen yang elemen keluarannya ditentukan pemanggil lewat prop `as`. Ia mengubah semantik, bukan cuma tampilan — jadi yang bisa diklik tetap wajib `<button>` atau `<a>`.',
    lesson: 'frontend-intermediate/jenis-komponen-react/polymorphic-component',
  },
  {
    term: 'Error Boundary',
    category: 'frontend-intermediate',
    definition:
      'Komponen yang menangkap error saat render dari pohon di bawahnya. Sampai kini hanya bisa ditulis sebagai class — satu-satunya alasan tersisa untuk menulis class di React modern.',
    lesson: 'frontend-intermediate/jenis-komponen-react/error-suspense-boundary',
  },
  {
    term: 'Suspense',
    category: 'frontend-intermediate',
    definition:
      'Batas yang menampilkan `fallback` selama anak-anaknya belum siap. Ia hanya bekerja kalau penantiannya terjadi **di dalamnya**, bukan sudah di-`await` di induknya.',
    lesson: 'frontend-intermediate/nextjs/loading-streaming',
  },
  {
    term: 'Portal',
    category: 'frontend-intermediate',
    definition:
      'Merender anak ke node DOM di luar hierarki induknya, tapi tetap di posisi yang sama pada pohon React — jadi event, context, dan Error Boundary tetap mengalir seperti biasa.',
    lesson: 'frontend-intermediate/jenis-komponen-react/portal-layering',
  },
  {
    term: 'Containing Block',
    category: 'frontend-intermediate',
    definition:
      'Kotak acuan posisi sebuah elemen. `transform` dan `filter` pada induk membuat containing block baru, sehingga `position: fixed` berhenti mengacu ke viewport.',
    lesson: 'frontend-intermediate/jenis-komponen-react/portal-layering',
  },
  {
    term: 'App Router',
    category: 'frontend-intermediate',
    definition:
      'Sistem routing Next.js berbasis folder `app/`: struktur folder adalah routing. Nama folder menjadi URL, nama file menentukan perannya.',
    lesson: 'frontend-intermediate/nextjs/struktur-app-router',
  },
  {
    term: 'Route Group',
    category: 'frontend-intermediate',
    definition:
      'Folder bertanda kurung seperti `(pemasaran)` yang tidak muncul di URL. Dipakai memberi dua kelompok halaman layout berbeda tanpa prefiks alamat yang tidak berarti.',
    lesson: 'frontend-intermediate/nextjs/struktur-app-router',
  },
  {
    term: 'generateStaticParams',
    category: 'frontend-intermediate',
    definition:
      'Memberi tahu Next.js semua kombinasi `params` yang harus dibuat saat build. Inilah yang mengubah satu file rute menjadi ratusan halaman statis.',
    lesson: 'frontend-intermediate/nextjs/routing-lanjutan',
  },
  {
    term: 'Parallel Route',
    category: 'frontend-intermediate',
    definition:
      'Folder berawalan `@` yang menjadi prop pada layout. Manfaat sebenarnya bukan tata letak: setiap slot punya batas loading dan error sendiri.',
    lesson: 'frontend-intermediate/nextjs/routing-lanjutan',
  },
  {
    term: 'Intercepting Route',
    category: 'frontend-intermediate',
    definition:
      'Rute yang mencegat navigasi dan menampilkannya dengan cara berbeda — modal saat diklik dari daftar, halaman penuh saat alamatnya dibuka langsung.',
    lesson: 'frontend-intermediate/nextjs/routing-lanjutan',
  },
  {
    term: 'Waterfall',
    category: 'frontend-intermediate',
    definition:
      'Permintaan yang berangkat berurutan padahal tidak saling membutuhkan, sehingga totalnya menjadi jumlah semuanya. Obatnya `Promise.all`.',
    lesson: 'frontend-intermediate/nextjs/server-component-fetching',
  },
  {
    term: 'ISR',
    category: 'frontend-intermediate',
    definition:
      'Incremental Static Regeneration — halaman statis yang dibuat ulang di latar belakang setelah masa berlakunya lewat. Titik tengah antara SSG dan SSR.',
    lesson: 'frontend-intermediate/nextjs/rendering-caching',
  },
  {
    term: 'Cache Tag',
    category: 'frontend-intermediate',
    definition:
      'Label pada sebuah `fetch` yang membuat `revalidateTag` bisa menandai semua pemakaiannya sebagai basi sekaligus — tanpa perlu tahu di halaman mana saja ia dipakai.',
    lesson: 'frontend-intermediate/nextjs/rendering-caching',
  },
  {
    term: 'Server Action',
    category: 'frontend-intermediate',
    definition:
      'Fungsi server yang bisa dipanggil langsung dari komponen. Ia **endpoint publik**: wajib memvalidasi input dan memeriksa otorisasinya sendiri, persis seperti route handler.',
    lesson: 'frontend-intermediate/nextjs/server-action',
  },
  {
    term: 'Route Handler',
    category: 'frontend-intermediate',
    definition:
      'File `route.ts` yang mengekspor fungsi bernama metode HTTP-nya. Dipakai untuk API publik dan webhook — URL-nya bagian dari kontrak yang kamu janjikan.',
    lesson: 'frontend-intermediate/nextjs/route-handler',
  },
  {
    term: 'Mass Assignment',
    category: 'frontend-intermediate',
    definition:
      'Menyebar body permintaan langsung ke query (`data: { ...isi }`), sehingga klien bisa mengirim `{ peran: "admin" }` dan tersimpan. Ambil field satu per satu dari hasil validasi.',
    lesson: 'frontend-intermediate/nextjs/route-handler',
  },
  {
    term: 'Open Graph',
    category: 'frontend-intermediate',
    definition:
      'Standar tag yang dipakai WhatsApp, Slack, dan LinkedIn untuk membuat pratinjau link. Perayapnya membaca HTML, bukan hasil render JavaScript.',
    lesson: 'frontend-intermediate/nextjs/metadata-seo',
  },
  {
    term: 'Streaming',
    category: 'frontend-intermediate',
    definition:
      'Mengirim HTML bertahap: bagian yang siap tampil duluan, yang lambat menyusul. Pengguna melihat kerangka halaman seketika, bukan layar kosong sampai query terlambat selesai.',
    lesson: 'frontend-intermediate/nextjs/loading-streaming',
  },
  {
    term: 'First Load JS',
    category: 'frontend-intermediate',
    definition:
      'Total JavaScript yang harus diunduh sebelum sebuah rute bisa dipakai, tercetak di keluaran `next build`. Lonjakan di satu rute hampir selalu satu impor yang menarik sesuatu besar.',
    lesson: 'frontend-intermediate/nextjs/produksi',
  },
  {
    term: 'NEXT_PUBLIC_',
    category: 'frontend-intermediate',
    definition:
      'Prefiks yang menanam nilai ke bundle browser. Ia berarti **publik tanpa pengecualian** — tidak ada "rahasia yang cuma dipakai memanggil API".',
    lesson: 'frontend-intermediate/nextjs/env-batas-server-klien',
  },
  {
    term: 'server-only',
    category: 'frontend-intermediate',
    definition:
      'Paket yang menggagalkan build kalau sebuah modul terimpor dari komponen klien. Ia mengubah kebocoran yang diam menjadi kegagalan yang terlihat.',
    lesson: 'frontend-intermediate/nextjs/env-batas-server-klien',
  },
  {
    term: 'Idempoten',
    category: 'backend-basic',
    definition:
      'Operasi yang memberi hasil akhir sama meski dijalankan berkali-kali. `PUT` dan `DELETE` idempoten; `POST` biasanya tidak.',
    lesson: 'backend-basic/fondasi-backend/http-mendalam',
  },
  {
    term: 'Stateless',
    category: 'backend-basic',
    definition:
      'HTTP tidak mengingat apa pun antar permintaan. Setiap permintaan harus membawa buktinya sendiri — dan itulah yang membuat server bisa ditambah jumlahnya tanpa ada yang kehilangan sesinya.',
    lesson: 'backend-basic/fondasi-backend/client-server',
  },
  {
    term: 'Masukan Tak Tepercaya',
    category: 'backend-basic',
    definition:
      'Semua yang datang dari klien — body, query, header, cookie. Bukan sebagian: siapa pun bisa memakai `curl`, jadi validasi di browser adalah kenyamanan, bukan kontrol keamanan.',
    lesson: 'backend-basic/fondasi-backend/client-server',
  },
  {
    term: 'Aman vs Idempoten',
    category: 'backend-basic',
    definition:
      '**Aman** berarti tidak mengubah apa pun (`GET`). **Idempoten** berarti hasil akhirnya sama meski diulang (`DELETE`). Sering dikira sama — `DELETE` idempoten tapi jelas tidak aman.',
    lesson: 'backend-basic/fondasi-backend/http-mendalam',
  },
  {
    term: '401 vs 403',
    category: 'backend-basic',
    definition:
      '`401` berarti "aku tidak tahu kamu siapa" — soal autentikasi. `403` berarti "aku tahu, dan kamu tidak boleh". Untuk data privat, `404` sering lebih aman daripada keduanya.',
    lesson: 'backend-basic/fondasi-backend/http-mendalam',
  },
  {
    term: 'REST',
    category: 'backend-basic',
    definition:
      'Gaya arsitektur, bukan protokol. Intinya: kata benda di URL, kata kerja di method HTTP — sehingga perilaku endpoint bisa ditebak tanpa dokumentasi.',
    lesson: 'backend-basic/fondasi-backend/rest',
  },
  {
    term: '12-Factor App',
    category: 'backend-basic',
    definition:
      'Dua belas prinsip aplikasi yang mudah di-deploy. Tiga yang paling menentukan: config di environment, proses stateless, dan log ke stdout.',
    lesson: 'backend-basic/fondasi-backend/environment-12factor',
  },
  {
    term: 'Log Terstruktur',
    category: 'backend-basic',
    definition:
      'Log berupa JSON dengan field bernama, bukan kalimat bebas. Bedanya praktis: ia bisa disaring dan dicari, sementara kalimat bebas hanya bisa dibaca satu per satu.',
    lesson: 'backend-basic/nodejs-express-basic/logging',
  },
  {
    term: 'Constraint',
    category: 'backend-basic',
    definition:
      'Aturan yang ditegakkan database sendiri — `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`. Berbeda dari validasi di kode: ia tidak bisa dilewati jalur penulisan mana pun.',
    lesson: 'backend-basic/database-sql-dasar/konsep-tabel',
  },
  {
    term: 'Index',
    category: 'backend-basic',
    definition:
      'Struktur yang membuat baris bisa ditemukan tanpa memindai seluruh tabel. Tidak gratis: setiap index memperlambat tulis. PostgreSQL tidak membuatnya otomatis untuk foreign key.',
    lesson: 'backend-basic/database-sql-dasar/key-index',
  },
  {
    term: 'EXPLAIN ANALYZE',
    category: 'backend-basic',
    definition:
      'Menampilkan rencana eksekusi yang benar-benar dijalankan beserta waktunya. `Seq Scan` pada tabel besar berarti index tidak dipakai.',
    lesson: 'backend-basic/database-sql-dasar/key-index',
  },
  {
    term: 'Paginasi Keyset',
    category: 'backend-basic',
    definition:
      'Paginasi memakai nilai baris terakhir sebagai penanda, bukan `OFFSET`. Kecepatannya tetap di halaman mana pun, dan hasilnya tidak bergeser saat ada data baru.',
    lesson: 'backend-basic/database-sql-dasar/select-dasar',
  },
  {
    term: 'Prepared Statement',
    category: 'backend-basic',
    definition:
      'Mengirim perintah dan nilainya terpisah ke database. Strukturnya tidak bisa lagi berubah — ini bukan penyaringan karakter, melainkan penutupan celahnya.',
    lesson: 'backend-basic/database-sql-dasar/sql-injection',
  },
  {
    term: 'Normalisasi',
    category: 'backend-basic',
    definition:
      'Menyusun tabel supaya satu fakta hanya tersimpan di satu tempat. Tujuannya menghilangkan anomali update, insert, dan delete.',
    lesson: 'backend-basic/database-sql-dasar/normalisasi',
  },
  {
    term: 'Tabel Pivot',
    category: 'backend-basic',
    definition:
      'Tabel ketiga yang mewujudkan relasi N-N, berisi hanya pasangan id kedua sisi. Begitu ia menyimpan data lain, ia sudah menjadi entitas tersendiri.',
    lesson: 'backend-basic/database-sql-dasar/relasi',
  },
  {
    term: 'Event Loop',
    category: 'backend-basic',
    definition:
      'Putaran yang menjalankan callback saat call stack kosong. Node satu thread: satu perhitungan berat memblokir **semua** pengguna, bukan hanya pemicunya.',
    lesson: 'backend-basic/nodejs-express-basic/nodejs-runtime',
  },
  {
    term: 'ESM vs CommonJS',
    category: 'backend-basic',
    definition:
      'Dua sistem modul Node. ESM (`import`) untuk kode baru; CommonJS (`require`) di kode lama. Di ESM, ekstensi file wajib ditulis — Node tidak menebaknya seperti bundler.',
    lesson: 'backend-basic/nodejs-express-basic/modul-node',
  },
  {
    term: 'Graceful Shutdown',
    category: 'backend-basic',
    definition:
      'Menutup server dengan menyelesaikan permintaan yang sedang berjalan. Tanpanya, setiap deploy memutus permintaan di tengah jalan — termasuk yang sedang menulis ke database.',
    lesson: 'backend-basic/nodejs-express-basic/express-setup',
  },
  {
    term: 'Kebocoran Lapisan',
    category: 'backend-basic',
    definition:
      'Ketika satu lapisan menyentuh urusan lapisan lain — misalnya service yang memanggil `res.status()`. Begitu terjadi, logikanya tidak bisa lagi dipakai dari CLI, job, maupun tes.',
    lesson: 'backend-basic/nodejs-express-basic/struktur-folder',
  },
  {
    term: 'Trust Proxy',
    category: 'backend-basic',
    definition:
      'Setelan yang menentukan seberapa jauh header `X-Forwarded-*` dipercaya. Beri angka, jangan `true` — `true` membuat klien bisa memalsukan IP-nya dan melewati rate limit.',
    lesson: 'backend-basic/nodejs-express-basic/praktik-crud-express',
  },
  {
    term: 'Service Container',
    category: 'backend-basic',
    definition:
      'Tempat Laravel menyimpan cara membuat objek. Kelas cukup menyebutkan tipe yang ia butuhkan di konstruktor — container yang menyediakannya, dan tes bisa menggantinya.',
    lesson: 'backend-basic/php-laravel-basic/siklus-request-laravel',
  },
  {
    term: 'Route Model Binding',
    category: 'backend-basic',
    definition:
      'Laravel mengambil model dari database berdasarkan parameter rute dan otomatis 404. Ia mengambil datanya, **tidak** memeriksa kewenangannya — itu tetap tugasmu.',
    lesson: 'backend-basic/php-laravel-basic/routing-laravel',
  },
  {
    term: 'Eloquent',
    category: 'backend-basic',
    definition:
      'ORM Laravel dengan pola Active Record — model sendiri yang tahu cara menyimpan dirinya. Ia menyembunyikan query, tapi tidak pernah menyembunyikan biayanya.',
    lesson: 'backend-basic/php-laravel-basic/eloquent-dasar',
  },
  {
    term: 'Eager Loading',
    category: 'backend-basic',
    definition:
      'Mengambil relasi di depan dengan `with()`, sehingga jumlah query tetap dua berapa pun barisnya. Obat langsung untuk N+1.',
    lesson: 'backend-basic/php-laravel-basic/relasi-eloquent',
  },
  {
    term: 'Form Request',
    category: 'backend-basic',
    definition:
      'Kelas Laravel yang memuat aturan validasi **dan** otorisasi untuk satu jenis permintaan. `validated()` hanya mengembalikan field yang punya aturan — itulah perlindungan mass assignment-nya.',
    lesson: 'backend-basic/php-laravel-basic/form-request',
  },
  {
    term: 'API Resource',
    category: 'backend-basic',
    definition:
      'Kelas yang menentukan bentuk JSON secara eksplisit. Allow-list, bukan blocklist: kolom baru otomatis tersembunyi sampai kamu menyebutnya.',
    lesson: 'backend-basic/php-laravel-basic/api-resource',
  },
  {
    term: 'Autentikasi vs Otorisasi',
    category: 'backend-basic',
    definition:
      '"Siapa kamu" versus "kamu boleh apa". Yang pertama terjadi sekali saat masuk; yang kedua di **setiap** permintaan, untuk **setiap** objek.',
    lesson: 'backend-basic/auth-dasar/auth-vs-authz',
  },
  {
    term: 'Default Deny',
    category: 'backend-basic',
    definition:
      'Menolak semuanya, lalu membuka akses secara eksplisit. Dengan pola sebaliknya, setiap endpoint baru terbuka sampai seseorang ingat mendaftarkannya.',
    lesson: 'backend-basic/auth-dasar/auth-vs-authz',
  },
  {
    term: 'Hashing Adaptif',
    category: 'backend-basic',
    definition:
      'argon2id, bcrypt, atau scrypt — algoritma yang biayanya bisa dinaikkan seiring perangkat keras. Untuk password, **cepat adalah kelemahan**, bukan keunggulan.',
    lesson: 'backend-basic/auth-dasar/hashing-password',
  },
  {
    term: 'Salt',
    category: 'backend-basic',
    definition:
      'Nilai acak unik per password yang ikut di-hash, sehingga dua password identik menghasilkan hash berbeda. Sudah ditangani algoritmanya — jangan membuatnya sendiri.',
    lesson: 'backend-basic/auth-dasar/hashing-password',
  },
  {
    term: 'Session Fixation',
    category: 'backend-basic',
    definition:
      'Penyerang menentukan id sesi korban lebih dulu. Kalau id tidak berubah setelah login, ia kini memegang sesi yang sudah terautentikasi. Regenerasi setelah login menutupnya.',
    lesson: 'backend-basic/auth-dasar/session-cookie',
  },
  {
    term: 'Rotasi Refresh Token',
    category: 'backend-basic',
    definition:
      'Setiap pemakaian mencabut token lama dan menerbitkan yang baru. Nilainya ada pada **deteksi pemakaian ulang**: token yang muncul dua kali berarti dicuri, dan seluruh keluarganya dicabut.',
    lesson: 'backend-basic/auth-dasar/refresh-token',
  },
  {
    term: 'Enumerasi Akun',
    category: 'backend-basic',
    definition:
      'Memetakan email mana yang terdaftar dari beda pesan atau beda waktu respons. Langkah pertama serangan — ditutup dengan pesan identik dan waktu yang seragam.',
    lesson: 'backend-basic/auth-dasar/rate-limit-login',
  },
  {
    term: 'Middleware',
    category: 'backend-basic',
    definition:
      'Fungsi yang berjalan di antara permintaan masuk dan penanganannya. Urutan pendaftarannya menentukan urutan eksekusinya.',
    lesson: 'backend-basic/nodejs-express-basic/middleware',
  },
  {
    term: 'ACID',
    category: 'backend-basic',
    definition: 'Empat jaminan transaksi database: Atomicity, Consistency, Isolation, Durability.',
    lesson: 'backend-basic/database-sql-dasar/transaksi-acid',
  },
  {
    term: 'SQL Injection',
    category: 'backend-basic',
    definition:
      'Kerentanan ketika input pengguna ikut menjadi bagian perintah SQL. Dicegah dengan prepared statement, bukan dengan penyaringan karakter.',
    lesson: 'backend-basic/database-sql-dasar/sql-injection',
  },
  {
    term: 'IDOR',
    category: 'backend-basic',
    aliases: ['Insecure Direct Object Reference'],
    definition:
      'Mengakses data milik orang lain hanya dengan mengganti ID pada permintaan, karena server tidak memeriksa kepemilikan.',
    lesson: 'backend-basic/auth-dasar/idor',
  },
  {
    term: 'JWT',
    category: 'backend-basic',
    aliases: ['JSON Web Token'],
    definition:
      'Token bertanda tangan yang bisa diverifikasi tanpa query database. Payload-nya base64, bukan enkripsi — siapa pun bisa membacanya.',
    lesson: 'backend-basic/auth-dasar/jwt',
  },
  {
    term: 'N+1 Query',
    category: 'backend-intermediate',
    definition:
      'Mengambil N baris lalu menjalankan satu query tambahan per baris untuk relasinya. Diperbaiki dengan eager loading.',
    lesson: 'backend-intermediate/laravel-intermediate/n-plus-one',
  },
  {
    term: 'Idempotency Key',
    category: 'backend-intermediate',
    definition:
      'Kunci unik per operasi yang dikirim klien, supaya permintaan yang diulang tidak menghasilkan efek ganda.',
    lesson: 'backend-intermediate/desain-api/idempotency',
  },
  {
    term: 'At-least-once Delivery',
    category: 'backend-intermediate',
    definition:
      'Jaminan antrean bahwa sebuah job akan dijalankan minimal sekali — dan karenanya bisa dijalankan lebih dari sekali. Handler harus idempoten.',
    lesson: 'backend-intermediate/express-intermediate/queue-bullmq',
  },
  {
    term: 'SSRF',
    category: 'backend-intermediate',
    aliases: ['Server-Side Request Forgery'],
    definition:
      'Memaksa server memanggil alamat pilihan penyerang, termasuk layanan internal dan endpoint metadata cloud yang tidak terjangkau dari luar.',
    lesson: 'backend-intermediate/keamanan-backend/ssrf',
  },
  {
    term: 'Zero Trust',
    category: 'backend-intermediate',
    definition:
      'Prinsip bahwa posisi di dalam jaringan bukan bukti kewenangan. Setiap permintaan diverifikasi, termasuk lalu lintas antar-layanan.',
    lesson: 'backend-intermediate/keamanan-backend/insecure-design',
  },
  {
    term: 'IDOR',
    category: 'backend-intermediate',
    aliases: ['Insecure Direct Object Reference'],
    definition:
      'Id sumber daya dipakai langsung dari input pengguna tanpa memeriksa kepemilikan, sehingga menaikkan angka di URL sudah cukup untuk membaca data orang lain.',
    lesson: 'backend-intermediate/keamanan-backend/broken-access-control',
  },
  {
    term: 'Mass Assignment',
    category: 'backend-intermediate',
    definition:
      'Menyalin seluruh isi body permintaan ke objek yang disimpan, sehingga field seperti `peran` atau `status` bisa diselipkan penyerang.',
    lesson: 'backend-intermediate/keamanan-backend/broken-access-control',
  },
  {
    term: 'Credential Stuffing',
    category: 'backend-intermediate',
    definition:
      'Mencoba pasangan email–password yang bocor dari situs lain. Berhasil karena password dipakai ulang, bukan karena sistem ditembus.',
    lesson: 'backend-intermediate/keamanan-backend/auth-failures',
  },
  {
    term: 'Timing Attack',
    category: 'backend-intermediate',
    definition:
      'Menyimpulkan rahasia dari selisih waktu respons. Ditutup dengan perbandingan waktu-konstan dan verifikasi terhadap hash palsu.',
    lesson: 'backend-intermediate/keamanan-backend/auth-failures',
  },
  {
    term: 'Session Fixation',
    category: 'backend-intermediate',
    definition:
      'Penyerang menanamkan ID sesi lebih dulu lalu menunggu korban login memakainya. Dicegah dengan meregenerasi ID sesi setelah login berhasil.',
    lesson: 'backend-intermediate/keamanan-backend/auth-failures',
  },
  {
    term: 'HMAC',
    category: 'backend-intermediate',
    aliases: ['Hash-based Message Authentication Code'],
    definition:
      'Sidik jari pesan yang hanya bisa dibuat pemegang secret bersama. Dasar verifikasi tanda tangan webhook, dihitung dari body mentah.',
    lesson: 'backend-intermediate/keamanan-backend/integrity-failures',
  },
  {
    term: 'Replay Attack',
    category: 'backend-intermediate',
    definition:
      'Mengirim ulang permintaan sah yang direkam sebelumnya. Tanda tangannya tetap valid, jadi yang menutupnya adalah timestamp dengan masa berlaku pendek.',
    lesson: 'backend-intermediate/keamanan-backend/integrity-failures',
  },
  {
    term: 'DNS Rebinding',
    category: 'backend-intermediate',
    definition:
      'Nama domain yang saat diperiksa menunjuk IP publik lalu berubah menunjuk alamat internal sebelum permintaan dikirim. Ditutup dengan allow-list host.',
    lesson: 'backend-intermediate/keamanan-backend/ssrf',
  },
  {
    term: 'Content-Security-Policy',
    category: 'backend-intermediate',
    aliases: ['CSP'],
    definition:
      'Header yang membatasi sumber skrip dan gaya yang boleh dimuat halaman. Lapisan kedua terhadap XSS — bukan pengganti escaping keluaran.',
    lesson: 'backend-intermediate/keamanan-backend/security-misconfiguration',
  },
  {
    term: 'Typosquatting',
    category: 'backend-intermediate',
    definition:
      'Menerbitkan paket berbahaya dengan nama mirip paket populer, menunggu seseorang salah ketik saat memasang.',
    lesson: 'backend-intermediate/keamanan-backend/vulnerable-components',
  },
  {
    term: 'Lockfile',
    category: 'backend-intermediate',
    definition:
      'File yang mengunci versi persis setiap paket. `npm ci` mematuhinya dan gagal bila tidak cocok; `npm install` boleh menulisnya ulang.',
    lesson: 'backend-intermediate/keamanan-backend/vulnerable-components',
  },
  {
    term: 'Alert Fatigue',
    category: 'backend-intermediate',
    definition:
      'Kelelahan akibat terlalu banyak alert palsu sampai yang sungguhan ikut diabaikan. Cara paling umum pemantauan mahal menjadi tidak berguna.',
    lesson: 'backend-intermediate/keamanan-backend/logging-monitoring-failures',
  },
  {
    term: 'Optimistic Concurrency',
    category: 'backend-intermediate',
    aliases: ['ETag', 'If-Match'],
    definition:
      'Klien mengirim versi yang ia baca; server menolak dengan `412` bila sudah berubah. Ini yang mencegah lost update tanpa mengunci baris.',
    lesson: 'backend-intermediate/menyambung-frontend-backend/optimistic-sinkronisasi',
  },
  {
    term: 'Lost Update',
    category: 'backend-intermediate',
    definition:
      'Penyimpan kedua menghapus pekerjaan penyimpan pertama pada data yang sama. Berbahaya karena tidak menimbulkan error apa pun.',
    lesson: 'backend-intermediate/menyambung-frontend-backend/optimistic-sinkronisasi',
  },
  {
    term: 'Optimistic Update',
    category: 'backend-intermediate',
    definition:
      'Mengubah tampilan sebelum server menjawab, dengan kewajiban mengembalikan keadaan bila permintaannya ternyata gagal.',
    lesson: 'backend-intermediate/menyambung-frontend-backend/optimistic-sinkronisasi',
  },
  {
    term: 'Server-Sent Events',
    category: 'backend-intermediate',
    aliases: ['SSE'],
    definition:
      'Aliran satu arah dari server ke klien di atas HTTP biasa. Browser menyambung ulang sendiri, dan autentikasinya sama dengan permintaan HTTP lain.',
    lesson: 'backend-intermediate/menyambung-frontend-backend/realtime-frontend',
  },
  {
    term: 'Presigned URL',
    category: 'backend-intermediate',
    definition:
      'URL berumur pendek yang memberi izin sekali pakai mengunggah langsung ke storage, sehingga byte file tidak melewati server aplikasi.',
    lesson: 'backend-intermediate/menyambung-frontend-backend/upload-frontend',
  },
  {
    term: 'Preflight Request',
    category: 'backend-intermediate',
    definition:
      'Permintaan `OPTIONS` yang dikirim browser sebelum permintaan lintas-origin tertentu, untuk menanyakan apakah ia diizinkan.',
    lesson: 'backend-intermediate/menyambung-frontend-backend/cors-praktik',
  },
  {
    term: 'Egress Firewall',
    category: 'backend-intermediate',
    definition:
      'Pembatasan lalu lintas keluar dari server. Membuat SSRF yang lolos validasi tetap tidak bisa menjangkau tujuan yang berharga.',
    lesson: 'backend-intermediate/keamanan-backend/ssrf',
  },
  {
    term: 'Threat Modeling',
    category: 'backend-intermediate',
    definition:
      'Menelaah sebuah fitur untuk menemukan apa yang bisa disalahgunakan sebelum ia dibangun, lewat empat pertanyaan dan daftar ancaman STRIDE.',
    lesson: 'backend-intermediate/keamanan-backend/insecure-design',
  },
  {
    term: 'Expand–Migrate–Contract',
    category: 'deployment',
    definition:
      'Pola migrasi tanpa waktu henti: tambah bentuk baru, pindahkan data dan kode, baru hapus bentuk lama di rilis berikutnya.',
    lesson: 'deployment/deploy-backend/migrasi-saat-deploy',
  },
  {
    term: 'Reverse Proxy',
    category: 'deployment',
    definition:
      'Server di depan aplikasi yang menerima permintaan dari internet, lalu meneruskannya ke aplikasi. Menangani TLS, kompresi, dan file statis.',
    lesson: 'deployment/fondasi-deployment/reverse-proxy',
  },
  {
    term: 'CI/CD',
    category: 'deployment',
    definition:
      'Continuous Integration menjalankan pemeriksaan otomatis pada setiap perubahan; Continuous Delivery/Deployment mengotomatiskan rilisnya.',
    lesson: 'deployment/ci-cd/konsep-ci-cd',
  },
  {
    term: 'Correlation ID',
    category: 'deployment',
    definition:
      'Identifier yang menempel pada satu permintaan dan muncul di semua baris log yang dihasilkannya, sehingga satu perjalanan bisa ditelusuri utuh.',
    lesson: 'deployment/setelah-rilis/logging-terpusat',
  },
  {
    term: 'Core Web Vitals',
    category: 'deployment',
    definition:
      'Tiga metrik pengalaman pengguna: LCP (kapan konten utama muncul), INP (seberapa cepat respons interaksi), CLS (seberapa banyak layout bergeser).',
    lesson: 'deployment/setelah-rilis/analytics-web-vitals',
  },
  {
    term: 'devDependency',
    category: 'qa-automation',
    definition:
      'Paket yang hanya dibutuhkan selama mengembangkan dan menguji, bukan saat aplikasi dipakai pengguna. Alat test seperti Playwright, Cypress, dan TypeScript dipasang dengan `--save-dev --save-exact` supaya versinya sama persis di semua komputer.',
    lesson: 'qa-automation/bekal-kode/node-dan-npm',
  },
  {
    term: 'npx',
    category: 'qa-automation',
    definition:
      'Perintah untuk menjalankan program yang dibawa sebuah paket dari `node_modules` folder itu, misalnya `npx playwright test`. Kalau paketnya tidak terpasang, npx mengunduh paket bernama sama dari internet, jadi salah ketik nama bisa menjalankan paket asing.',
    lesson: 'qa-automation/bekal-kode/node-dan-npm',
  },
  {
    term: 'Test Automation',
    category: 'qa-automation',
    aliases: ['Test Otomatis'],
    definition:
      'Menjalankan test dengan program yang melaksanakan langkahnya dan membandingkan hasilnya dengan harapan. Yang diotomasi adalah pelaksanaan dan pemeriksaan, sedangkan memilih apa yang diuji tetap pekerjaan tester.',
    lesson: 'qa-automation/playwright-pertama/kapan-otomatisasi-layak',
  },
  {
    term: 'Test Pyramid',
    category: 'qa-automation',
    definition:
      'Gambaran pembagian test berbentuk piramida. Banyak test kecil yang cepat di bawah, test API di tengah, dan sedikit test end-to-end di puncak, karena makin ke atas test makin lambat dan makin mahal dirawat.',
    lesson: 'qa-automation/playwright-pertama/kapan-otomatisasi-layak',
  },
  {
    term: 'Test Oracle',
    category: 'qa-automation',
    aliases: ['Oracle'],
    definition:
      'Sumber yang menentukan hasil yang benar untuk sebuah test. Untuk Kedai Buku, oracle-nya requirement versi 1.3. Aplikasi yang sedang diuji tidak boleh menjadi oracle bagi dirinya sendiri.',
    lesson: 'qa-automation/playwright-pertama/kapan-otomatisasi-layak',
  },
  {
    term: 'End-to-End Test',
    category: 'qa-automation',
    aliases: ['E2E'],
    definition:
      'Test yang menjalankan aplikasi utuh seperti pengguna, dari halaman di browser sampai server dan database. Paling mirip pengalaman pengguna, tetapi paling lambat dan paling banyak bagian yang bisa bermasalah.',
    lesson: 'qa-automation/playwright-pertama/kapan-otomatisasi-layak',
  },
  {
    term: 'Chrome for Testing',
    category: 'qa-automation',
    definition:
      'Varian Chrome yang dibuat khusus untuk pengujian otomatis dan tidak memperbarui dirinya sendiri, sehingga versinya tetap selama alat test-nya sama. Playwright 1.64.0 memakai Chrome for Testing 156, dan dokumentasi Cypress menganjurkannya untuk CI.',
    lesson: 'qa-automation/playwright-pertama/memasang-playwright',
  },
  {
    term: 'Headless',
    category: 'qa-automation',
    definition:
      'Browser yang berjalan tanpa jendela yang terlihat. Halaman tetap dimuat dan di-render seperti biasa, hanya tidak ditampilkan. Ini cara bawaan Playwright dan `cypress run`, dan satu-satunya cara di server tanpa layar.',
    lesson: 'qa-automation/playwright-pertama/memasang-playwright',
  },
  {
    term: 'Locator',
    category: 'qa-automation',
    definition:
      'Cara Playwright menunjuk elemen di halaman, misalnya `getByRole` atau `getByLabel`. Locator baru mencari elemen saat dipakai, sehingga selalu membaca halaman dalam keadaan terbaru.',
    lesson: 'qa-automation/playwright-pertama/locator-berbasis-peran',
  },
  {
    term: 'Accessible Name',
    category: 'qa-automation',
    definition:
      'Nama yang dibacakan pembaca layar untuk sebuah elemen, yaitu teks tombol atau teks `label` yang terhubung dengan sebuah kolom. `getByRole` mencari elemen lewat peran dan nama ini.',
    lesson: 'qa-automation/playwright-pertama/locator-berbasis-peran',
  },
  {
    term: 'Strict Mode Violation',
    category: 'qa-automation',
    definition:
      'Error Playwright saat locator yang dipakai untuk aksi menunjuk lebih dari satu elemen. Playwright menolak menebak elemen mana yang dimaksud, dan locator-nya perlu dipersempit, misalnya ke satu bagian halaman.',
    lesson: 'qa-automation/playwright-pertama/locator-berbasis-peran',
  },
  {
    term: 'Auto-wait',
    category: 'qa-automation',
    aliases: ['Actionability Check'],
    definition:
      'Kebiasaan Playwright menunggu elemen siap sebelum aksi. Sebelum `click`, elemennya dipastikan ada, terlihat, diam, menerima klik, dan aktif.',
    lesson: 'qa-automation/playwright-pertama/assertion-dan-auto-wait',
  },
  {
    term: 'Web-first Assertion',
    category: 'qa-automation',
    definition:
      'Assertion Playwright yang menerima locator dan mengulang pemeriksaannya sampai cocok atau waktunya habis, misalnya `await expect(locator).toHaveText(...)`. Ia menggantikan jeda tetap seperti `waitForTimeout`.',
    lesson: 'qa-automation/playwright-pertama/assertion-dan-auto-wait',
  },
  {
    term: 'Trace Viewer',
    category: 'qa-automation',
    aliases: ['Trace'],
    definition:
      'Aplikasi Playwright untuk membuka rekaman sebuah test, lengkap dengan langkah, snapshot DOM, permintaan jaringan, dan konsol. Dibuka dengan `npx playwright show-trace` atau dari laporan HTML.',
    lesson: 'qa-automation/playwright-pertama/trace-viewer',
  },
  {
    term: 'Confirmation Test',
    category: 'qa-automation',
    definition:
      'Test yang membuktikan sebuah bug sudah diperbaiki. Ia gagal di versi yang masih membawa bug, lulus setelah diperbaiki, lalu menjadi bagian regression suite.',
    lesson: 'qa-automation/playwright-pertama/praktik-playwright-pertama',
  },
  {
    term: 'Expected Failure',
    category: 'qa-automation',
    aliases: ['test.fail'],
    definition:
      'Kegagalan yang sudah diketahui dan sengaja dicatat, biasanya untuk bug yang perbaikannya ditunda. Di Playwright ditandai `test.fail`, yang dilaporkan gagal begitu bug-nya ternyata sudah diperbaiki. Cypress tidak punya padanannya.',
    lesson: 'qa-automation/uji-ui-kedai-buku/menguji-masuk',
  },
  {
    term: 'storageState',
    category: 'qa-automation',
    definition:
      'Keadaan penyimpanan browser yang disimpan ke file lalu dipakai lagi oleh test lain, berisi cookie, local storage, dan IndexedDB. Session storage tidak termasuk, sehingga token Kedai Buku disuntikkan dengan `addInitScript`.',
    lesson: 'qa-automation/uji-ui-kedai-buku/masuk-sekali',
  },
  {
    term: 'Setup Project',
    category: 'qa-automation',
    definition:
      'Project di konfigurasi Playwright yang menyiapkan sesuatu sebelum test lain berjalan, misalnya login sekali lalu menyimpan token. Project lain bergantung padanya lewat `dependencies`.',
    lesson: 'qa-automation/uji-ui-kedai-buku/masuk-sekali',
  },
  {
    term: 'Fixture',
    category: 'qa-automation',
    definition:
      'Sesuatu yang disiapkan Playwright untuk test sebelum test dimulai, seperti `page` dan `request`. Fixture buatan sendiri dibuat dengan `test.extend`, dan kode sesudah `await use(...)` menjadi teardown-nya.',
    lesson: 'qa-automation/uji-ui-kedai-buku/fixture-dan-page-object',
  },
  {
    term: 'Page Object Model',
    category: 'qa-automation',
    aliases: ['POM', 'Page Object'],
    definition:
      'Pola menulis class yang mewakili sebuah halaman, berisi locator dan method untuk aksi pengguna seperti `tambah` dan `pesan`. Test menjadi lebih pendek, dan perubahan halaman cukup diperbaiki di satu tempat.',
    lesson: 'qa-automation/uji-ui-kedai-buku/fixture-dan-page-object',
  },
  {
    term: 'Isolasi Test',
    category: 'qa-automation',
    aliases: ['Test Isolation'],
    definition:
      'Sifat test yang tidak bergantung pada test lain atau sisa putaran sebelumnya, sehingga bisa dijalankan sendirian, diulang, dan diacak urutannya tanpa mengubah hasil. `--repeat-each` adalah cara cepat membuktikannya.',
    lesson: 'qa-automation/uji-ui-kedai-buku/data-test-dan-isolasi',
  },
  {
    term: 'Teardown',
    category: 'qa-automation',
    definition:
      'Langkah pembersihan setelah test selesai, misalnya membatalkan pesanan yang dibuat test. Ia tetap berjalan walau test-nya gagal, sehingga data bersama seperti stok tidak terkuras.',
    lesson: 'qa-automation/uji-ui-kedai-buku/data-test-dan-isolasi',
  },
  {
    term: 'Matriks Bug',
    category: 'qa-automation',
    definition:
      'Tabel yang menyandingkan setiap bug dengan test yang memeriksanya dan hasilnya di setiap versi. Dipakai untuk menjawab bug mana yang sudah diperbaiki, mana yang masih ada, dan mana yang belum punya test.',
    lesson: 'qa-automation/uji-ui-kedai-buku/praktik-menangkap-bug-ui',
  },
  {
    term: 'Otorisasi Negatif',
    category: 'qa-automation',
    definition:
      'Test yang memastikan pengguna yang tidak berhak benar-benar ditolak server, misalnya Ayu yang meminta pesanan milik Budi. Tombol yang disembunyikan di halaman tidak membuktikan apa pun.',
    lesson: 'qa-automation/uji-api/pesanan-dan-otorisasi',
  },
  {
    term: 'Kontrak Respons',
    category: 'qa-automation',
    definition:
      'Kesepakatan tentang bentuk jawaban API, yaitu property apa saja yang ada dan apa jenisnya. Diperiksa dengan `toEqual`, `toMatchObject`, dan `expect.any`, karena status 200 saja tidak membuktikan isinya benar.',
    lesson: 'qa-automation/uji-api/memeriksa-bentuk-respons',
  },
  {
    term: 'Test Gabungan',
    category: 'qa-automation',
    definition:
      'Test yang menyiapkan prasyarat lewat API lalu melakukan langkah dan pemeriksaannya lewat browser. Lebih cepat dan lebih fokus daripada melewati seluruh alur lewat halaman.',
    lesson: 'qa-automation/uji-api/menyiapkan-data-lewat-api',
  },
  {
    term: 'Mock Jaringan',
    category: 'qa-automation',
    aliases: ['page.route', 'cy.intercept'],
    definition:
      'Jawaban palsu yang menggantikan jawaban server selama test, untuk menguji keadaan yang sulit dibuat di server, seperti katalog kosong atau error 500. Playwright memakai `page.route`, Cypress memakai `cy.intercept`.',
    lesson: 'qa-automation/uji-api/mock-jaringan',
  },
  {
    term: 'Data-driven Test',
    category: 'qa-automation',
    aliases: ['Test Berbasis Data'],
    definition:
      'Satu bentuk test yang dijalankan untuk banyak baris data, masing-masing berisi masukan dan harapan. Dipakai untuk regression suite Kedai Buku yang dijalankan di tiga versi.',
    lesson: 'qa-automation/uji-api/regresi-antar-versi',
  },
  {
    term: 'Flaky Test',
    category: 'qa-automation',
    definition:
      'Test yang kadang lulus kadang gagal tanpa perubahan kode, biasanya karena data bersama, waktu, atau urutan. Dibuktikan dengan `--repeat-each`, dan diperbaiki di penyebabnya, bukan dengan menambah retry.',
    lesson: 'qa-automation/andal-dan-ci/flaky-test',
  },
  {
    term: 'Retry',
    category: 'qa-automation',
    aliases: ['retries'],
    definition:
      'Menjalankan ulang test yang gagal. Test yang lulus setelah diulang berstatus flaky, bukan lulus, dan `failOnFlakyTests` membuat status itu menggagalkan putaran CI.',
    lesson: 'qa-automation/andal-dan-ci/retry-dan-trace',
  },
  {
    term: 'webServer',
    category: 'qa-automation',
    definition:
      'Bagian konfigurasi Playwright yang menyalakan aplikasi sebelum test dan mematikannya sesudahnya, setelah menunggu alamat di `url` menjawab. `cwd` menentukan folder tempat aplikasi dijalankan.',
    lesson: 'qa-automation/andal-dan-ci/paralel-dan-isolasi',
  },
  {
    term: 'Worker',
    category: 'qa-automation',
    definition:
      'Proses yang menjalankan test bersamaan dengan proses lain. Secara bawaan Playwright memakai setengah jumlah inti prosesor, dan `workers: 1` di CI mencegah test yang memakai data bersama saling bentrok.',
    lesson: 'qa-automation/andal-dan-ci/paralel-dan-isolasi',
  },
  {
    term: 'Visual Comparison',
    category: 'qa-automation',
    aliases: ['Visual Regression', 'Baseline'],
    definition:
      'Membandingkan screenshot hasil test dengan screenshot acuan yang sudah disetujui. Acuan hanya berlaku di lingkungan tempat ia dibuat, karena font dan rendering berbeda antar sistem operasi.',
    lesson: 'qa-automation/andal-dan-ci/visual-comparison',
  },
  {
    term: 'Container Job',
    category: 'qa-automation',
    definition:
      'Job GitHub Actions yang semua step-nya berjalan di dalam Docker image tertentu. Dengan image resmi Playwright, Node, browser, dan font di CI sama dengan di komputer yang menjalankan image yang sama.',
    lesson: 'qa-automation/andal-dan-ci/github-actions',
  },
  {
    term: 'Annotation',
    category: 'qa-automation',
    definition:
      'Pesan GitHub Actions yang dikaitkan ke file dan baris tertentu. Reporter `github` milik Playwright membuatnya dari setiap kegagalan, sehingga developer melihat baris yang gagal tanpa membuka log.',
    lesson: 'qa-automation/andal-dan-ci/laporan-untuk-tim',
  },
  {
    term: 'JUnit XML',
    category: 'qa-automation',
    definition:
      'Format file XML untuk hasil test yang dibaca banyak layanan CI dan alat pelaporan, apa pun bahasa test-nya. Playwright menulisnya lewat reporter `junit`.',
    lesson: 'qa-automation/andal-dan-ci/laporan-untuk-tim',
  },
  {
    term: 'Command Queue',
    category: 'qa-automation',
    definition:
      'Antrean command Cypress. Setiap `cy.` hanya dimasukkan ke antrean saat fungsi test dibaca, lalu dijalankan berurutan sesudahnya, sehingga test Cypress tidak memakai `await` dan nilai dari halaman dipakai di dalam `.then`.',
    lesson: 'qa-automation/cypress/arsitektur-yang-berbeda',
  },
  {
    term: 'Retry-ability',
    category: 'qa-automation',
    definition:
      'Cara Cypress mengulang query dan assertion sampai lulus atau 4 detik habis. Hanya query yang diulang, dan callback `.then` dijalankan sekali, jadi assertion yang membaca halaman ditaruh di `.should`.',
    lesson: 'qa-automation/cypress/retry-ability-dan-command',
  },
  {
    term: 'cy.session',
    category: 'qa-automation',
    definition:
      'Command Cypress yang menjalankan langkah login sekali, menyimpan cookie, localStorage, dan sessionStorage, lalu memulihkannya di test berikutnya. Halaman dikosongkan saat sesi dipulihkan, jadi `cy.visit` dipanggil sesudahnya.',
    lesson: 'qa-automation/cypress/test-kedai-buku-cypress',
  },
  {
    term: 'allowScripts',
    category: 'qa-automation',
    aliases: ['Install Script'],
    definition:
      'Daftar di `package.json` berisi paket yang boleh menjalankan install script. npm 11.16 memperingatkan paket yang belum disetujui, dan npm 12 memblokirnya, sehingga binary Cypress tidak pernah terunduh.',
    lesson: 'qa-automation/cypress/memasang-cypress',
  },
  {
    term: 'Workbook',
    category: 'spreadsheet-dasar',
    aliases: ['Spreadsheet document'],
    definition:
      'Nama yang dipakai Excel untuk satu file spreadsheet, dibaca "werk-buk". Satu workbook berisi satu atau banyak sheet, seperti buku yang berisi banyak halaman. LibreOffice menyebutnya spreadsheet document dan Google menyebutnya spreadsheet, tetapi ketiganya menunjuk hal yang sama, yaitu satu file.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/mengenal-spreadsheet',
  },
  {
    term: 'Range',
    category: 'spreadsheet-dasar',
    definition:
      'Sekelompok sel berbentuk persegi panjang, ditulis dengan alamat sel kiri atas dan kanan bawah, misalnya `A1:C5` yang dibaca "A1 sampai C5". Range `A1:C5` berisi tiga kolom kali lima baris, yaitu 15 sel, dan dipakai hampir di setiap fungsi seperti `=SUM(F2:F11)`.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/mengenal-spreadsheet',
  },
  {
    term: 'Locale',
    category: 'spreadsheet-dasar',
    aliases: ['Pengaturan regional', 'Regional settings'],
    definition:
      'Aturan penulisan angka, tanggal, dan mata uang yang mengikuti sebuah negara, dibaca "lo-kal" dan ditulis seperti `id-ID` atau `en-US`. Locale Indonesia menulis satu juta dua ratus ribu koma lima sebagai `1.200.000,5`, sedangkan locale Amerika menulis `1,200,000.5`. Locale juga menentukan pemisah argumen di dalam rumus.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/pengaturan-regional',
  },
  {
    term: 'Pemisah Argumen',
    category: 'spreadsheet-dasar',
    aliases: ['List separator'],
    definition:
      'Tanda yang memisahkan argumen di dalam fungsi, seperti antara `B2` dan `2` di `=ROUND(B2;2)`. Microsoft menyebut koma sebagai bawaan locale Inggris Amerika, dan locale yang memakai koma sebagai pemisah desimal memaksa titik koma. Seluruh materi Spreadsheet ditulis dengan titik koma.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/pengaturan-regional',
  },
  {
    term: 'Format Angka',
    category: 'spreadsheet-dasar',
    aliases: ['Number format'],
    definition:
      'Aturan tampilan isi sel yang tidak mengubah nilai yang tersimpan. Angka 54000 dengan kode format `#.##0` tampil 54.000, dan dengan `"Rp "#.##0` tampil Rp 54.000, tetapi rumus tetap menghitung 54000. Kode format mengikuti locale, sehingga locale Amerika menulis `#,##0`.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/format-angka',
  },
  {
    term: 'Fill Handle',
    category: 'spreadsheet-dasar',
    aliases: ['AutoFill'],
    definition:
      'Kotak kecil di pojok kanan bawah sel atau range yang dipilih. Menyeretnya menyalin isi sel atau meneruskan polanya, misalnya 1 dan 2 menjadi 3, 4, 5, dan nama hari Senin menjadi Selasa. Di LibreOffice, satu sel berisi angka diteruskan sebagai deret, dan menahan `Ctrl` saat menyeret membuatnya disalin.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/navigasi-dan-isi-cepat',
  },
  {
    term: 'CSV',
    category: 'spreadsheet-dasar',
    aliases: ['Comma-separated values'],
    definition:
      'Singkatan dari comma-separated values, file teks polos yang menyimpan satu baris data per baris teks dengan pemisah di antara kolomnya. CSV hanya menyimpan isi sel, tanpa rumus, format, dan sheet kedua. Saat dibuka, angka seperti 001 bisa berubah menjadi 1 kecuali kolomnya diimpor sebagai teks.',
    lesson: 'spreadsheet-dasar/fondasi-spreadsheet/file-dan-format',
  },
  {
    term: 'Referensi Relatif',
    category: 'spreadsheet-dasar',
    aliases: ['Relative reference'],
    definition:
      'Alamat sel tanpa tanda dolar, seperti `A1`, yang ikut bergeser saat rumus disalin. Rumus `=B2*E2` yang disalin satu baris ke bawah menjadi `=B3*E3`. Itu yang membuat satu rumus bisa dipakai untuk ribuan baris, sekaligus sumber salah hitung bila sel pengaturan ikut bergeser.',
    lesson: 'spreadsheet-dasar/rumus-dan-referensi/referensi-relatif-absolut',
  },
  {
    term: 'Referensi Absolut',
    category: 'spreadsheet-dasar',
    aliases: ['Absolute reference', 'Referensi campuran'],
    definition:
      'Alamat sel yang dikunci dengan tanda dolar sehingga tidak bergeser saat disalin, seperti `$E$2`. Tanda dolar di sini tidak ada hubungannya dengan mata uang. Bentuk campuran `$A1` mengunci kolom saja dan `A$1` mengunci baris saja. Tombol `F4` mengganti bentuknya saat mengedit rumus.',
    lesson: 'spreadsheet-dasar/rumus-dan-referensi/referensi-relatif-absolut',
  },
  {
    term: 'Named Range',
    category: 'spreadsheet-dasar',
    aliases: ['Range bernama'],
    definition:
      'Range yang diberi nama sehingga rumus bisa ditulis `=SUM(TotalPenjualan)`, bukan `=SUM(D2:D5)`. Nama membuat rumus lebih mudah dibaca, tetapi dalam percobaan LibreOffice, baris yang diketik di bawah range bernama tidak ikut terhitung. Baris harus disisipkan di dalam range.',
    lesson: 'spreadsheet-dasar/rumus-dan-referensi/named-range-dan-tabel',
  },
  {
    term: 'Tabel Spreadsheet',
    category: 'spreadsheet-dasar',
    aliases: ['Excel table', 'Database range', 'Structured reference'],
    definition:
      'Range data berjudul yang diperlakukan sebagai satu kesatuan, sehingga kolomnya bisa dirujuk dengan bentuk `NamaTabel[NamaKolom]`. Excel membuatnya dengan `Ctrl+T`, Google Sheets lewat Convert to table, dan LibreOffice punya database range. Dokumentasi Microsoft menyarankan tabel sebagai sumber pivot karena baris barunya ikut terbaca.',
    lesson: 'spreadsheet-dasar/rumus-dan-referensi/named-range-dan-tabel',
  },
  {
    term: 'Nilai Error',
    category: 'spreadsheet-dasar',
    aliases: ['Error value'],
    definition:
      'Hasil khusus yang menandakan rumus tidak bisa dihitung, seperti `#DIV/0!` untuk pembagian dengan nol, `#N/A` untuk nilai yang tidak ditemukan, dan `#NAME?` untuk nama fungsi yang tidak dikenal. LibreOffice menambahkan kode seperti `Err:502`. Error menular ke setiap rumus yang memakai sel itu, jadi telusuri sampai ke sumbernya.',
    lesson: 'spreadsheet-dasar/rumus-dan-referensi/membaca-nilai-error',
  },
  {
    term: 'Referensi Sirkular',
    category: 'spreadsheet-dasar',
    aliases: ['Circular reference'],
    definition:
      'Rumus yang merujuk dirinya sendiri, langsung atau lewat sel lain, seperti `=A1+B1` yang ditulis di B1. Spreadsheet tidak pernah selesai menghitungnya. LibreOffice menampilkan `Err:522`, dan halaman Microsoft menyebut status bar Excel menampilkan Circular References.',
    lesson: 'spreadsheet-dasar/rumus-dan-referensi/membaca-nilai-error',
  },
  {
    term: 'Kriteria',
    category: 'spreadsheet-dasar',
    aliases: ['Criteria'],
    definition:
      'Syarat untuk fungsi seperti `COUNTIF` dan `SUMIFS`, ditulis sebagai teks seperti `"Bogor"` atau `">=50000"`. Operator perbandingan ikut ditulis di dalam tanda kutip, dan untuk memakai nilai dari sel, operatornya disambung memakai `&`, seperti `">="&M4`.',
    lesson: 'spreadsheet-dasar/logika-dan-rekap/countif-countifs',
  },
  {
    term: 'Wildcard',
    category: 'spreadsheet-dasar',
    definition:
      'Karakter pengganti di kriteria teks. Tanda `*` mewakili berapa pun karakter, `?` mewakili tepat satu karakter, dan `~` membuat keduanya dibaca apa adanya. `=COUNTIF(C2:C11;"Kopi*")` menghitung Kopi susu, dan pada data Kopi Pagi hasilnya 2.',
    lesson: 'spreadsheet-dasar/logika-dan-rekap/countif-countifs',
  },
  {
    term: 'Non-breaking Space',
    category: 'spreadsheet-dasar',
    aliases: ['Spasi tak terputus', 'CHAR 160'],
    definition:
      'Karakter spasi khusus berkode 160 yang sering ikut tersalin dari halaman web. Tampak sama dengan spasi biasa berkode 32, tetapi `TRIM` tidak menghapusnya, sehingga nama yang tampak sama tidak cocok saat dicari. Ganti dulu dengan spasi biasa, seperti `=TRIM(SUBSTITUTE(A5;UNICHAR(160);" "))`.',
    lesson: 'spreadsheet-dasar/teks-dan-tanggal/membersihkan-teks',
  },
  {
    term: 'Nomor Seri Tanggal',
    category: 'spreadsheet-dasar',
    aliases: ['Serial number', 'Date serial'],
    definition:
      'Angka yang sebenarnya disimpan untuk sebuah tanggal, yaitu jumlah hari sejak titik nol tertentu. 17 Agustus 2026 disimpan sebagai 46251, dan format tanggal hanya mengubah tampilannya. Karena itu dua tanggal bisa dikurangkan untuk mendapat selisih hari, dan jam disimpan sebagai pecahan dari satu hari.',
    lesson: 'spreadsheet-dasar/teks-dan-tanggal/tanggal-sebagai-angka',
  },
  {
    term: 'Exact Match dan Approximate Match',
    category: 'spreadsheet-mahir',
    aliases: ['Kecocokan persis', 'Kecocokan perkiraan'],
    definition:
      'Dua cara lookup mencari. Exact match hanya menerima nilai yang persis sama dan memberi `#N/A` bila tidak ada. Approximate match mengambil nilai terbesar yang tidak melebihi nilai yang dicari, dan kolom pertamanya harus urut naik. `VLOOKUP` tanpa argumen keempat memakai approximate match, sehingga untuk kode produk tulis `FALSE()`.',
    lesson: 'spreadsheet-mahir/lookup/approximate-match-hlookup',
  },
  {
    term: 'INDEX dan MATCH',
    category: 'spreadsheet-mahir',
    definition:
      'Pasangan fungsi lookup yang berjalan di semua versi ketiga aplikasi. `MATCH` mencari posisi sebuah nilai, lalu `INDEX` mengambil isi pada posisi itu dari kolom lain. Karena kolom kunci dan kolom hasil dipilih terpisah, pasangan ini bisa mencari ke kiri dan tidak rusak saat kolom disisipkan.',
    lesson: 'spreadsheet-mahir/lookup/index-dan-match',
  },
  {
    term: 'XLOOKUP',
    category: 'spreadsheet-mahir',
    aliases: ['XMATCH'],
    definition:
      'Fungsi lookup modern dengan kecocokan persis sebagai bawaan dan argumen untuk hasil yang tidak ditemukan, seperti `=XLOOKUP("Latte";B2:B4;C2:C4;"tidak ada")`. Ada di Excel 2021 ke atas, Google Sheets, dan LibreOffice 24.8 ke atas. Di Excel 2019 dan LibreOffice 24.2 hasilnya `#NAME?`.',
    lesson: 'spreadsheet-mahir/lookup/xlookup-dan-xmatch',
  },
  {
    term: 'Data Validation',
    category: 'spreadsheet-mahir',
    aliases: ['Validity', 'Validasi data'],
    definition:
      'Aturan yang membatasi isi sel, misalnya hanya nama cabang dari daftar dropdown. Validasi hanya memeriksa isi yang diketik langsung, bukan data yang ditempel atau diisi dengan fill, sehingga isi lama perlu ditandai dengan Circle Invalid Data di Excel atau Mark Invalid Data di LibreOffice.',
    lesson: 'spreadsheet-mahir/mengelola-data/data-validation',
  },
  {
    term: 'Conditional Formatting',
    category: 'spreadsheet-mahir',
    definition:
      'Format yang hanya berlaku bila syaratnya terpenuhi, misalnya mewarnai baris dengan total minimal 50000. Dengan aturan rumus, referensi ditulis seperti di sel kiri atas range, sehingga `$F2` mengunci kolom dan membiarkan barisnya bergeser. Teks yang tampak angka bisa ikut terwarnai, jadi tambahkan `ISNUMBER` bila perlu.',
    lesson: 'spreadsheet-mahir/mengelola-data/conditional-formatting',
  },
  {
    term: 'Freeze Panes',
    category: 'spreadsheet-mahir',
    aliases: ['Freeze Rows and Columns'],
    definition:
      'Pengaturan yang menahan baris atau kolom tetap terlihat saat menggulir, biasanya baris judul. Freeze hanya mengatur tampilan di layar. Di LibreOffice, freeze tidak ikut tercetak, sedangkan Google Sheets memakainya untuk mengulang baris judul saat mencetak lewat Repeat frozen rows.',
    lesson: 'spreadsheet-mahir/mengelola-data/freeze-group-protect',
  },
  {
    term: 'Spill',
    category: 'spreadsheet-mahir',
    aliases: ['Dynamic array', '#SPILL!'],
    definition:
      'Cara Excel modern menumpahkan hasil rumus yang berisi banyak nilai ke sel di bawah dan di kanannya. Google Sheets melebarkannya dengan cara serupa. Bila sel tujuannya tidak kosong, Excel menampilkan `#SPILL!`. LibreOffice tidak menumpahkan hasil, tetapi memintanya dimasukkan sebagai array formula.',
    lesson: 'spreadsheet-mahir/dynamic-array/spill-dan-array',
  },
  {
    term: 'Array Formula',
    category: 'spreadsheet-mahir',
    aliases: ['ARRAYFORMULA'],
    definition:
      'Rumus yang dimasukkan ke sebuah range sekaligus. Di LibreOffice, pilih range hasil, ketik rumus, lalu tekan `Ctrl+Shift+Enter`, dan rumusnya tampil di antara kurung kurawal. Tanpa itu, rumus seperti `=SORT(C2:C11)` hanya menampilkan nilai pertama. Google Sheets punya fungsi `ARRAYFORMULA` untuk keperluan serupa.',
    lesson: 'spreadsheet-mahir/dynamic-array/spill-dan-array',
  },
  {
    term: 'LET',
    category: 'spreadsheet-mahir',
    definition:
      'Fungsi untuk memberi nama pada nilai di dalam satu rumus, lalu memakai nama itu di bagian akhir. `=LET(total;SUMIFS(F2:F11;B2:B11;"Bandung");jumlah;COUNTIFS(B2:B11;"Bandung");total/jumlah)` menghasilkan 38250. Nilai yang diberi nama dihitung sekali. LibreOffice baru mengenalnya sejak 24.8.',
    lesson: 'spreadsheet-mahir/dynamic-array/let',
  },
  {
    term: 'LAMBDA',
    category: 'spreadsheet-mahir',
    aliases: ['Named function'],
    definition:
      'Fungsi untuk membuat fungsi sendiri dari rumus, lalu menyimpannya dengan nama di Name Manager Excel atau sebagai named function di Google Sheets. LibreOffice belum mendukungnya, dan dalam percobaan `LAMBDA` menghasilkan `Err:509`. Untuk file yang dipakai bersama LibreOffice, pakai sel bernama dan rumus biasa.',
    lesson: 'spreadsheet-mahir/dynamic-array/lambda',
  },
  {
    term: 'PivotTable',
    category: 'spreadsheet-mahir',
    aliases: ['Pivot table'],
    definition:
      'Tabel rekap yang dibuat dari tabel data dengan menaruh kolom di empat area, yaitu Rows, Columns, Values, dan Filters. Cabang di Rows dan jumlah Total di Values menghasilkan omzet per cabang tanpa satu rumus pun. Data aslinya tidak berubah, dan pivot hanya seakurat datanya, termasuk spasi di nama cabang.',
    lesson: 'spreadsheet-mahir/pivot-grafik-laporan/konsep-pivottable',
  },
  {
    term: 'Refresh Pivot',
    category: 'spreadsheet-mahir',
    aliases: ['Auto Refresh'],
    definition:
      'Menghitung ulang pivot dari data sumbernya. Di LibreOffice dan Excel versi lama, pivot tidak berubah saat data berubah sampai di-refresh, lewat Data, Pivot Table, Refresh atau `Alt+F5` di Excel. Google Sheets memperbaruinya sendiri, dan Excel punya Auto Refresh yang saat ini baru untuk peserta Microsoft 365 Insider.',
    lesson: 'spreadsheet-mahir/pivot-grafik-laporan/membuat-pivottable',
  },
  {
    term: 'Print Area dan Print Titles',
    category: 'spreadsheet-mahir',
    aliases: ['Print range', 'Rows to repeat'],
    definition:
      'Dua pengaturan cetak. Print area membatasi range yang dicetak, sehingga kolom bantu tidak ikut. Print titles mengulang baris judul di setiap halaman. Dalam percobaan, laporan 120 baris tercetak tiga halaman dengan judul kolom hanya di halaman pertama, dan baru muncul di ketiga halaman setelah baris 1 diatur sebagai baris yang diulang.',
    lesson: 'spreadsheet-mahir/pivot-grafik-laporan/laporan-siap-cetak',
  },
  {
    term: 'Data Science',
    category: 'data-science-dasar',
    definition:
      'Bidang yang mengubah data menjadi jawaban dan keputusan dengan gabungan pemrograman, statistika, dan pemahaman bidangnya. Alurnya enam langkah, yaitu merumuskan pertanyaan, mengumpulkan, membersihkan, menjelajahi data, membuat model bila perlu, lalu menyampaikan hasil. Menghitung omzet per cabang sudah termasuk pekerjaan data science.',
    lesson: 'data-science-dasar/memulai-data-science/apa-itu-data-science',
  },
  {
    term: 'Dataset',
    category: 'data-science-dasar',
    definition:
      'Sekumpulan data yang diolah bersama, biasanya berbentuk tabel. Satu baris mewakili satu kejadian dan satu kolom mewakili satu keterangan. Di transaksi Kopi Pagi satu baris adalah satu menu di dalam satu struk, sehingga 27.108 baris berasal dari 18.121 struk.',
    lesson: 'data-science-dasar/memulai-data-science/apa-itu-data-science',
  },
  {
    term: 'EDA',
    category: 'data-science-dasar',
    aliases: ['Exploratory Data Analysis'],
    definition:
      'Tahap menjelajahi data sebelum menarik kesimpulan, yaitu melihat ringkasan angka, menggambar grafik, dan mencari keanehan. Di sinilah biasanya ketahuan kolom angka yang tersimpan sebagai teks atau nama cabang yang ditulis tidak seragam.',
    lesson: 'data-science-dasar/memulai-data-science/apa-itu-data-science',
  },
  {
    term: 'Virtual Environment',
    category: 'data-science-dasar',
    aliases: ['venv'],
    definition:
      'Folder berisi Python dan library khusus untuk satu project, biasanya bernama `.venv`, dibuat dengan `python3 -m venv .venv`. Setiap project memegang versinya sendiri sehingga tidak saling merusak. Folder ini tidak dikirim atau dimasukkan ke Git. Yang dikirim adalah `requirements.txt`.',
    lesson: 'data-science-dasar/memulai-data-science/memasang-python',
  },
  {
    term: 'pip dan PyPI',
    category: 'data-science-dasar',
    definition:
      'pip adalah program pemasang library Python, dan PyPI adalah gudang resmi tempat pip mengambilnya. Siapa pun bisa mengunggah ke PyPI, sehingga `pip install panda` yang salah ketik berhasil memasang library lain tanpa peringatan. Salin nama library dari dokumentasi resminya.',
    lesson: 'data-science-dasar/memulai-data-science/memasang-python',
  },
  {
    term: 'requirements.txt',
    category: 'data-science-dasar',
    definition:
      'File teks berisi daftar library beserta versinya, misalnya `pandas==3.1.0`, dibuat dengan `pip freeze` dan dipasang ulang dengan `pip install -r requirements.txt`. Inilah cara membawa lingkungan kerja yang sama ke komputer lain, sehingga angka di laporan pun sama.',
    lesson: 'data-science-dasar/memulai-data-science/memasang-python',
  },
  {
    term: 'Notebook Jupyter',
    category: 'data-science-dasar',
    aliases: ['.ipynb', 'JupyterLab'],
    definition:
      'Dokumen berakhiran `.ipynb` yang mencampur kode, hasilnya, dan tulisan dalam sel-sel. Hasil setiap sel ikut tersimpan di file, termasuk tabel data yang ditampilkan, sehingga bersihkan hasilnya sebelum notebook dibagikan. Dibuka dengan JupyterLab yang dijalankan lewat `jupyter lab`.',
    lesson: 'data-science-dasar/memulai-data-science/jupyterlab-dan-notebook',
  },
  {
    term: 'Kernel',
    category: 'data-science-dasar',
    definition:
      'Program terpisah yang benar-benar menjalankan kode notebook dan mengingat semua nama serta nilainya. Kernel mengingat urutan sel dijalankan, bukan urutan sel di layar. Restart Kernel mengosongkan ingatannya, sedangkan Interrupt Kernel hanya menghentikan sel yang sedang berjalan.',
    lesson: 'data-science-dasar/memulai-data-science/kernel-dan-urutan-sel',
  },
  {
    term: 'Hidden State',
    category: 'data-science-dasar',
    definition:
      'Isi kernel yang tidak terlihat dari notebook, misalnya nilai dari sel yang sudah dihapus atau nilai yang berubah karena satu sel dijalankan dua kali. Penyebab utama notebook yang jalan di satu laptop tetapi gagal di laptop lain. Ditangkap dengan Restart Kernel and Run All Cells.',
    lesson: 'data-science-dasar/memulai-data-science/kernel-dan-urutan-sel',
  },
  {
    term: 'Traceback',
    category: 'data-science-dasar',
    definition:
      'Laporan yang dicetak Python saat terjadi error, dibaca dari bawah. Baris terakhir menyebut jenis error dan pesannya, lalu baris `Cell In[...]` menunjuk kodemu sendiri. Baris yang menunjuk file di dalam library seperti pandas hampir tidak pernah tempat kesalahanmu.',
    lesson: 'data-science-dasar/memulai-data-science/membaca-traceback',
  },
  {
    term: 'int dan float',
    category: 'data-science-dasar',
    definition:
      'Dua jenis angka Python. int untuk bilangan bulat seperti harga rupiah, float untuk pecahan yang ditulis dengan titik desimal. Float tidak selalu tepat, `0.1 + 0.2` menghasilkan `0.30000000000000004`, sehingga simpan rupiah sebagai int dan jangan membandingkan float dengan `==`.',
    lesson: 'data-science-dasar/dasar-python/angka-dan-operasi',
  },
  {
    term: 'Floor Division dan Modulo',
    category: 'data-science-dasar',
    aliases: ['//', '%'],
    definition:
      'Operator `//` membagi lalu membuang pecahannya, dan `%` memberi sisa bagi. Untuk bonus 205.000 bagi tiga orang, `205000 // 3` memberi 68.333 per orang dan `205000 % 3` memberi sisa 1 rupiah, sehingga tidak ada uang yang hilang karena pembulatan.',
    lesson: 'data-science-dasar/dasar-python/angka-dan-operasi',
  },
  {
    term: 'f-string',
    category: 'data-science-dasar',
    definition:
      'Teks berawalan `f` tempat nilai disisipkan di dalam kurung kurawal, misalnya `f"{menu} harganya {harga}"`. Setelah titik dua di dalam kurung bisa ditulis aturan tampilan, seperti `{harga:,}` untuk pemisah ribuan atau `{x:.2f}` untuk dua angka di belakang titik.',
    lesson: 'data-science-dasar/dasar-python/teks-dan-f-string',
  },
  {
    term: 'List',
    category: 'data-science-dasar',
    definition:
      'Deretan nilai berurutan di dalam kurung siku, misalnya harga ketujuh menu. List bisa diubah, sehingga `b = a` membuat dua nama untuk list yang sama dan perubahan lewat satu nama terlihat lewat nama lain. Pakai `a.copy()` untuk salinan terpisah.',
    lesson: 'data-science-dasar/dasar-python/list',
  },
  {
    term: 'Dict',
    category: 'data-science-dasar',
    definition:
      'Pasangan kunci dan nilai di dalam kurung kurawal, misalnya harga per kode menu. Nilai dicari lewat kunci, bukan posisi, padanan `VLOOKUP` di spreadsheet. Kunci yang tidak ada memunculkan `KeyError`, sedangkan `get` dengan nilai cadangan bisa menyembunyikan data yang hilang.',
    lesson: 'data-science-dasar/dasar-python/dict',
  },
  {
    term: 'List Comprehension',
    category: 'data-science-dasar',
    definition:
      'Cara ringkas membuat list baru dari list lain dalam satu baris, misalnya `[h * 1.1 for h in harga]`. Bisa ditambah saringan di ujungnya, seperti `if h >= 18000`. Untuk kolom tabel, pandas melakukan hal yang sama tanpa perulangan sama sekali.',
    lesson: 'data-science-dasar/dasar-python/perulangan',
  },
  {
    term: 'return dan None',
    category: 'data-science-dasar',
    definition:
      '`return` mengirim hasil keluar dari fungsi dan mengakhirinya. Fungsi tanpa `return` mengembalikan `None`, walau `print` di dalamnya menampilkan angka. Error baru muncul belakangan saat hasilnya dipakai, dengan pesan yang menyebut `NoneType`.',
    lesson: 'data-science-dasar/dasar-python/fungsi',
  },
  {
    term: 'Modul dan Standard Library',
    category: 'data-science-dasar',
    definition:
      'Modul adalah file berisi kode yang bisa dipakai ulang lewat `import`. Standard library adalah modul yang ikut terpasang bersama Python, seperti `math`, `statistics`, dan `datetime`, sedangkan pandas dan NumPy dipasang dengan pip. File milikmu bernama `pandas.py` menutupi pandas yang asli.',
    lesson: 'data-science-dasar/dasar-python/modul-dan-import',
  },
  {
    term: 'Array NumPy',
    category: 'data-science-dasar',
    aliases: ['ndarray'],
    definition:
      'Wadah NumPy berisi elemen yang semuanya sejenis, satu dimensi seperti deretan harga atau dua dimensi seperti penjualan per hari dan per cabang. Berbeda dengan list, `arr * 2` menggandakan setiap angka, bukan mengulang isinya. Setiap kolom angka pandas adalah array NumPy.',
    lesson: 'data-science-dasar/numpy/kenapa-numpy',
  },
  {
    term: 'Vektorisasi',
    category: 'data-science-dasar',
    aliases: ['Vectorization'],
    definition:
      'Menulis perhitungan untuk seluruh array sekaligus tanpa `for`, misalnya `harga * 1.1`. Perulangannya tetap ada, tetapi dijalankan kode C yang sudah dikompilasi. Di mesin uji, mengalikan sejuta angka sekitar 47 kali lebih cepat daripada list comprehension.',
    lesson: 'data-science-dasar/numpy/kenapa-numpy',
  },
  {
    term: 'dtype',
    category: 'data-science-dasar',
    definition:
      'Jenis semua elemen di sebuah array atau kolom, misalnya `int64`, `float64`, atau `str`. Satu teks di antara angka membuat seluruh array menjadi teks. Periksa dtype setiap kali membuat array atau membaca file, dengan `arr.dtype` atau `df.info()`.',
    lesson: 'data-science-dasar/numpy/array-dan-dtype',
  },
  {
    term: 'Overflow',
    category: 'data-science-dasar',
    definition:
      'Hasil hitungan yang tidak muat di dtype-nya. Pada bilangan bulat NumPy, overflow tidak menghentikan program, melainkan berputar menjadi negatif, misalnya int8 berisi 100 ditambah 50 menjadi minus 106. Tetap pakai int64 kecuali ada alasan kuat.',
    lesson: 'data-science-dasar/numpy/array-dan-dtype',
  },
  {
    term: 'Boolean Mask',
    category: 'data-science-dasar',
    definition:
      'Array atau Series berisi `True` dan `False`, hasil perbandingan seperti `harga > 16000`, yang dipakai di dalam kurung siku untuk memilih elemen atau baris. Syarat gabungan memakai `&`, `|`, dan `~` dengan setiap syarat di dalam kurung, bukan `and` dan `or`.',
    lesson: 'data-science-dasar/numpy/indexing-dan-mask',
  },
  {
    term: 'View dan Copy',
    category: 'data-science-dasar',
    definition:
      'Slicing array NumPy menghasilkan view, jendela ke memori yang sama, sehingga mengubah potongan ikut mengubah array asli. Copy, dibuat dengan `.copy()`, punya memorinya sendiri. Di pandas 3, Copy-on-Write membuat setiap potongan berperilaku seperti copy.',
    lesson: 'data-science-dasar/numpy/indexing-dan-mask',
  },
  {
    term: 'Broadcasting',
    category: 'data-science-dasar',
    definition:
      'Aturan NumPy untuk menghitung dua array berbeda shape dengan merentangkan yang lebih kecil. Shape dicocokkan dari kanan, dan dua dimensi cocok bila sama atau salah satunya 1. Nilai per baris harus ditulis sebagai kolom dengan `reshape(7, 1)`, karena data persegi bisa salah arah tanpa error.',
    lesson: 'data-science-dasar/numpy/operasi-dan-broadcasting',
  },
  {
    term: 'Axis',
    category: 'data-science-dasar',
    definition:
      'Nomor dimensi array. `axis` yang disebut dalam rangkuman adalah dimensi yang dilalui lalu hilang, sehingga `omzet.sum(axis=0)` pada tabel 7 hari kali 3 cabang menghasilkan tiga angka, satu per cabang. Periksa panjang hasil untuk memastikan axis tidak tertukar.',
    lesson: 'data-science-dasar/numpy/agregasi-dan-axis',
  },
  {
    term: 'NaN',
    category: 'data-science-dasar',
    aliases: ['Not a Number'],
    definition:
      'Nilai float khusus untuk data yang hilang atau tidak diketahui. Satu NaN membuat `sum` dan `mean` menjadi NaN, sedangkan `nansum` dan `nanmean` menghitung dari data yang ada. NaN tidak sama dengan apa pun, sehingga dicari dengan `np.isnan` atau `isna`, bukan `== np.nan`.',
    lesson: 'data-science-dasar/numpy/nan-dan-angka-acak',
  },
  {
    term: 'Seed',
    category: 'data-science-dasar',
    definition:
      'Titik awal pembuat angka acak. Dengan `np.random.default_rng(2026)`, urutan angkanya sama setiap kali, sehingga data latihan dan simulasi bisa diulang. Kebijakan NumPy hanya menjaminnya untuk build NumPy yang sama, dan dokumentasinya menyarankan seed berupa bilangan besar yang unik.',
    lesson: 'data-science-dasar/numpy/nan-dan-angka-acak',
  },
  {
    term: 'Series',
    category: 'data-science-dasar',
    definition:
      'Satu kolom data pandas, yaitu array NumPy beserta label untuk setiap elemen yang disebut index. Di pandas 3 kurung siku pada Series selalu membaca isinya sebagai label, sehingga `harga[0]` pada Series berlabel teks adalah `KeyError` dan posisi diambil dengan `iloc`.',
    lesson: 'data-science-dasar/pandas-dasar/series-dan-dataframe',
  },
  {
    term: 'DataFrame',
    category: 'data-science-dasar',
    definition:
      'Tabel pandas berisi beberapa kolom bernama yang berbagi satu index, dan setiap kolomnya sebuah Series dengan dtype sendiri. Dibaca dari CSV dengan `pd.read_csv`, lalu dikenali dengan `shape`, `info`, dan `describe` sebelum menghitung apa pun.',
    lesson: 'data-science-dasar/pandas-dasar/series-dan-dataframe',
  },
  {
    term: 'loc dan iloc',
    category: 'data-science-dasar',
    definition:
      '`loc` memilih baris dan kolom menurut label dan menyertakan label akhir, sedangkan `iloc` memilih menurut posisi dan tidak menyertakan posisi akhir. Setelah menyaring, label dan posisi tidak lagi sama, sehingga `depok.loc[0]` bisa menjadi `KeyError`.',
    lesson: 'data-science-dasar/pandas-dasar/memilih-kolom-dan-baris',
  },
  {
    term: 'Copy-on-Write',
    category: 'data-science-dasar',
    aliases: ['CoW'],
    definition:
      'Aturan bawaan pandas 3 yang membuat setiap DataFrame atau Series turunan selalu berperilaku seperti salinan, dengan penyalinan ditunda sampai salah satunya diubah. Mengubah potongan tidak pernah mengubah aslinya. Untuk mengubah data asli, tulis dalam satu langkah `df.loc[mask, "kolom"] = nilai`.',
    lesson: 'data-science-dasar/pandas-dasar/memilih-kolom-dan-baris',
  },
  {
    term: 'Chained Assignment',
    category: 'data-science-dasar',
    definition:
      'Mengubah data lewat dua kurung siku berderet, misalnya `df[df["cabang"] == "Bogor"]["jumlah"] = 0`. Di pandas 3 cara ini tidak pernah berhasil, memunculkan `ChainedAssignmentError`, dan `df` tetap tidak berubah. Banyak tutorial lama masih memakainya.',
    lesson: 'data-science-dasar/pandas-dasar/memilih-kolom-dan-baris',
  },
  {
    term: 'Round Trip',
    category: 'data-science-dasar',
    definition:
      'Menyimpan data lalu membacanya ulang untuk memeriksa apakah hasilnya sama. Menangkap kolom `Unnamed: 0` dari index yang ikut tersimpan, serta dtype yang hilang karena CSV hanya menyimpan teks, misalnya tanggal yang kembali menjadi teks.',
    lesson: 'data-science-dasar/pandas-dasar/menyimpan-hasil',
  },
  {
    term: 'Data Cleaning',
    category: 'analisis-data',
    aliases: ['Pembersihan data'],
    definition:
      'Proses menemukan dan memperbaiki data kotor sebelum dianalisis, ditulis sebagai kode di notebook supaya bisa diulang untuk ekspor berikutnya dan diperiksa orang lain. Ekspor kasir Depok bulan Maret berisi 1.248 baris dengan baris ganda, harga bertuliskan Rp, dua format tanggal, dan ejaan cabang yang tidak seragam. Setelah dibersihkan tersisa 1.233 baris, sama dengan data resmi kecuali 12 jumlah dan 8 cara bayar yang memang tidak bisa dipulihkan dari file itu.',
    lesson: 'analisis-data/membersihkan-data/mengenali-data-kotor',
  },
  {
    term: 'Data Profiling',
    category: 'analisis-data',
    definition:
      'Memeriksa isi data secara sistematis sebelum memperbaikinya, yaitu jenis setiap kolom, banyaknya nilai kosong, nilai apa saja yang muncul, dan rentang angkanya. Hasilnya daftar kerusakan beserta banyaknya, yang nanti menjadi pembanding apakah pembersihan sudah tuntas. Di ekspor Depok, `value_counts` kolom menu menemukan 15 nilai, padahal Kopi Pagi hanya punya tujuh menu.',
    lesson: 'analisis-data/membersihkan-data/mengenali-data-kotor',
  },
  {
    term: 'Imputasi',
    category: 'analisis-data',
    aliases: ['Imputation'],
    definition:
      'Mengisi nilai kosong dengan tebakan, misalnya median kolom itu. Kadang memang perlu, terutama di machine learning karena banyak model scikit-learn tidak menerima nilai kosong, tetapi hasilnya tetap tebakan. Di ekspor Depok, mengisi lima jumlah kosong dengan 1 akan salah di dua baris, karena struk kertasnya menunjukkan struk 6245 dan 7522 berjumlah 2.',
    lesson: 'analisis-data/membersihkan-data/nilai-kosong',
  },
  {
    term: 'Int64 dan pd.NA',
    category: 'analisis-data',
    definition:
      '`Int64` berhuruf I kapital adalah dtype bilangan bulat pandas yang boleh kosong, dan kosongnya ditampilkan `<NA>`, nilai `pd.NA` milik pandas yang berbeda dari `NaN` milik NumPy. Dipakai supaya kolom seperti `jumlah` tetap bilangan bulat walau ada yang kosong, bukan float yang membuat hasil `sum` tertulis `1518.0`. `int64` biasa menolak nilai kosong dengan `IntCastingNaNError`.',
    lesson: 'analisis-data/membersihkan-data/nilai-kosong',
  },
  {
    term: 'Grain',
    category: 'analisis-data',
    definition:
      'Arti satu baris di sebuah tabel, istilah dari dunia data warehouse yang jarang diterjemahkan. Grain menentukan kolom mana yang tidak boleh berulang bersama, sehingga menentukan cara mencari baris ganda. Di transaksi Kopi Pagi satu baris adalah satu menu di dalam satu struk, sehingga kuncinya gabungan `no_struk` dan `kode`. Membuang baris dengan `subset=["no_struk"]` saja memangkas ekspor Depok dari 1.248 menjadi 841 baris.',
    lesson: 'analisis-data/membersihkan-data/baris-ganda',
  },
  {
    term: 'Coerce',
    category: 'analisis-data',
    aliases: ['errors="coerce"'],
    definition:
      'Pilihan `errors="coerce"` yang memaksa konversi tetap jalan dengan mengganti nilai yang gagal menjadi kosong. Berguna asalkan banyaknya nilai yang menjadi kosong selalu dihitung. Di ekspor Depok, `pd.to_numeric` dengan coerce mengubah 85 harga bertuliskan Rp menjadi NaN tanpa error, dan omzet Maret keluar 19.017.000, kehilangan 85 baris transaksi tanpa ada yang tahu.',
    lesson: 'analisis-data/membersihkan-data/tipe-data',
  },
  {
    term: 'Accessor str',
    category: 'analisis-data',
    aliases: ['.str'],
    definition:
      'Pintu ke method teks pandas, ditulis `.str` sesudah nama kolom, misalnya `.str.strip()` untuk membuang spasi di tepi. Method di baliknya diterapkan ke setiap nilai di kolom sekaligus, tanpa perulangan. Di ekspor Depok, satu cabang ditulis tiga cara, `DEPOK`, ` Depok` berspasi, dan `depok`, dan kolom menu punya 15 ejaan untuk tujuh menu.',
    lesson: 'analisis-data/membersihkan-data/teks-tidak-seragam',
  },
  {
    term: 'NaT',
    category: 'analisis-data',
    aliases: ['Not a Time'],
    definition:
      'Singkatan Not a Time, penanda kosong untuk kolom datetime, padanan NaN untuk angka. Muncul saat `to_datetime` dengan `errors="coerce"` gagal membaca sebuah teks. Di ekspor Depok setiap tanggal dibaca dua kali, sekali dengan format ISO dan sekali dengan format Indonesia, lalu NaT dari hasil pertama diisi dari hasil kedua. 1.163 baris ISO ditambah 70 baris Indonesia sama dengan 1.233, sehingga setiap baris terbaca tepat sekali.',
    lesson: 'analisis-data/membersihkan-data/tanggal',
  },
  {
    term: 'format mixed dan dayfirst',
    category: 'analisis-data',
    definition:
      'Dua pilihan `to_datetime` yang disarankan pesan error pandas untuk kolom berformat campuran, dan keduanya berbahaya. `format="mixed"` menebak format setiap nilai, dan `dayfirst=True` hanya mengutamakan hari di depan, tidak memaksanya. Bersama-sama, `2026-03-05` yang ISO dan tidak ambigu terbaca 3 Mei. Tanpa `dayfirst`, giliran `05/03/2026` yang terbaca 3 Mei. Cara yang aman, dua format eksplisit lalu digabung.',
    lesson: 'analisis-data/membersihkan-data/tanggal',
  },
  {
    term: 'Logika Tiga Nilai',
    category: 'analisis-data',
    aliases: ['Kleene logic'],
    definition:
      'Aturan pandas untuk `pd.NA` dalam operasi logika, jawabannya benar, salah, atau tidak diketahui. Syarat apa pun pada nilai kosong menghasilkan `<NA>`, dan di dalam saringan ia diperlakukan tidak terpilih. Aturan rentang 1 sampai 5 untuk jumlah di ekspor Depok menghasilkan 1.221 benar, 7 salah, dan 5 tidak diketahui, sehingga lima jumlah kosong lolos dari kedua sisi tanpa suara sampai artinya diputuskan dengan `fillna(False)`.',
    lesson: 'analisis-data/membersihkan-data/nilai-tidak-masuk-akal-dan-bukti',
  },
  {
    term: 'Split-Apply-Combine',
    category: 'analisis-data',
    aliases: ['groupby'],
    definition:
      'Tiga langkah di balik `groupby` menurut panduan pengguna pandas. Split memecah baris menjadi kelompok, apply menghitung sesuatu untuk setiap kelompok, dan combine menyatukan hasilnya menjadi satu tabel. `df.groupby("cabang")["total"].sum()` memecah 27.108 baris transaksi menjadi tiga cabang dan memberi omzet enam bulan Bandung 214.402.000, Bogor 190.544.000, dan Depok 150.894.000.',
    lesson: 'analisis-data/mengolah-data/groupby-dasar',
  },
  {
    term: 'Agregasi Bernama',
    category: 'analisis-data',
    aliases: ['Named aggregation'],
    definition:
      'Bentuk `agg(nama_hasil=("kolom", "fungsi"))`, di mana setiap argumen menjadi satu kolom hasil dengan nama yang dipilih sendiri. Lebih cocok untuk tabel yang dilaporkan daripada bentuk list, karena nama kolomnya langsung jelas. `agg(struk=("no_struk", "nunique"))` menghitung banyaknya struk per hari per cabang, tabel yang dipakai di bab grafik dan statistika.',
    lesson: 'analisis-data/mengolah-data/agregasi-lanjut',
  },
  {
    term: 'transform',
    category: 'analisis-data',
    definition:
      'Method objek kelompok yang menghitung angka per kelompok lalu mengembalikannya untuk setiap baris asli, sehingga panjangnya sama dengan tabel semula. `df.groupby("cabang")["total"].transform("sum")` menghasilkan 27.108 nilai, dan setiap baris Bogor berisi 190.544.000. Cocok untuk porsi, misalnya omzet satu menu dibagi omzet cabangnya, dan untuk membuang selisih antar kelompok sebelum menghitung korelasi.',
    lesson: 'analisis-data/mengolah-data/agregasi-lanjut',
  },
  {
    term: 'pivot_table dan crosstab',
    category: 'analisis-data',
    definition:
      'Dua cara membuat tabel dua arah di pandas. `pivot_table` meringkas kolom `values` menurut `index` dan `columns`, dan bawaan `aggfunc`-nya rata-rata, sehingga tabel omzet tanpa `aggfunc="sum"` diam-diam berisi rata-rata baris menu, bukan total. `crosstab` menghitung kemunculan setiap pasangan nilai, dan `normalize` mengubahnya menjadi porsi. Gagasannya sama dengan PivotTable di jalur Spreadsheet.',
    lesson: 'analisis-data/mengolah-data/pivot-dan-crosstab',
  },
  {
    term: 'Left Join dan Inner Join',
    category: 'analisis-data',
    definition:
      'Dua jenis penggabungan `merge` yang dipilih dengan `how`. Left join menyimpan semua baris tabel kiri, sedangkan inner join hanya menyimpan baris yang punya pasangan di kedua tabel, dan inner join adalah bawaannya. Menggabung transaksi dengan data pelanggan tanpa menulis `how` menghilangkan 21.027 transaksi bukan member tanpa error, dan omzet turun dari 555,8 juta menjadi 124,8 juta.',
    lesson: 'analisis-data/mengolah-data/merge',
  },
  {
    term: 'validate dan indicator',
    category: 'analisis-data',
    definition:
      'Dua argumen `merge` untuk memeriksa hasil penggabungan. `validate="many_to_one"` memastikan kunci di tabel kanan unik dan berhenti dengan `MergeError` bila tidak, sehingga baris tidak berlipat diam-diam. `indicator=True` menambah kolom `_merge` berisi asal setiap baris. Untuk transaksi dan pelanggan Kopi Pagi, hasilnya tetap 27.108 baris, 6.081 berlabel `both` dan 21.027 berlabel `left_only`.',
    lesson: 'analisis-data/mengolah-data/merge',
  },
  {
    term: 'Tabel Lebar dan Tabel Panjang',
    category: 'analisis-data',
    aliases: ['Wide dan long', 'melt'],
    definition:
      'Dua bentuk untuk data yang sama. Tabel lebar menyimpan kelompok sebagai kolom, misalnya satu kolom per cabang, enak dibaca manusia. Tabel panjang menyimpannya sebagai nilai di satu kolom, sehingga satu baris berisi satu pengamatan, praktis untuk dihitung dan digambar. `melt` mengubah tabel omzet enam bulan kali tiga cabang menjadi 18 baris berisi bulan, cabang, dan omzet, dan `pivot` mengembalikannya.',
    lesson: 'analisis-data/mengolah-data/concat-dan-melt',
  },
  {
    term: 'resample dan Kode Frekuensi',
    category: 'analisis-data',
    aliases: ['Offset alias'],
    definition:
      '`resample` meringkas deret waktu ke periode lain, misalnya `resample("W").sum()` untuk total per minggu yang berakhir hari Minggu. Kode periodenya disebut offset alias di dokumentasi pandas, dan di pandas 3 akhir bulan ditulis `"ME"` karena `"M"` ditolak. Minggu pertama data Kopi Pagi hanya 4 hari dan minggu terakhir 2 hari, sehingga keduanya dibuang sebelum minggu-minggu dibandingkan.',
    lesson: 'analisis-data/mengolah-data/data-waktu',
  },
  {
    term: 'Moving Average',
    category: 'analisis-data',
    aliases: ['Rata-rata bergerak', 'rolling'],
    definition:
      'Rata-rata dari sekelompok hari yang bergeser satu hari setiap kali, misalnya `rolling(7).mean()` untuk tujuh hari terakhir yang dihitung ulang setiap hari. Menghaluskan naik turun akhir pekan sehingga tren terlihat. Rata-rata tujuh hari omzet Kopi Pagi naik dari 2.323.286 di awal Januari menjadi 3.642.143 di 30 Juni. Enam nilai pertamanya kosong, karena belum ada tujuh hari untuk dirata-rata.',
    lesson: 'analisis-data/mengolah-data/data-waktu',
  },
  {
    term: 'Binning',
    category: 'analisis-data',
    aliases: ['cut', 'qcut'],
    definition:
      'Mengubah angka menjadi kelompok rentang, dari kata bin yang berarti wadah. `cut` memakai batas yang ditentukan dan bawaannya batas kanan termasuk, sehingga `bins=[7, 11, 15, 22]` membuat 2.244 transaksi pukul 7 menjadi NaN tanpa error. `qcut` membuat kelompok berisi kira-kira sama banyak nilai, misalnya 285 member menjadi empat kelompok berisi 72, 72, 70, dan 71.',
    lesson: 'analisis-data/mengolah-data/cut-dan-kategori',
  },
  {
    term: 'dtype category',
    category: 'analisis-data',
    aliases: ['Categorical'],
    definition:
      'dtype pandas untuk kolom yang nilainya terbatas pada daftar tertentu, dibuat misalnya dengan `pd.Categorical`. Dengan `ordered=True`, urutan daftar itu yang dipakai untuk mengurutkan dan membandingkan, bukan abjad. Inilah yang membuat tabel rata-rata omzet per hari Kopi Pagi tampil Senin sampai Minggu, bukan Friday lebih dulu seperti urutan abjad nama hari bahasa Inggris.',
    lesson: 'analisis-data/mengolah-data/cut-dan-kategori',
  },
  {
    term: 'Figure dan Axes',
    category: 'analisis-data',
    definition:
      'Dua lapis grafik matplotlib. Figure adalah kanvasnya, dan Axes adalah satu grafik di dalamnya lengkap dengan sumbu, judul, dan label. `fig, ax = plt.subplots()` membuat keduanya dan memberinya nama, sehingga `fig.savefig` selalu menyimpan grafik yang benar. `plt.savefig` di sel berikutnya justru menyimpan kanvas putih 640 kali 480 piksel tanpa error.',
    lesson: 'analisis-data/visualisasi/figure-dan-axes',
  },
  {
    term: 'Bins',
    category: 'analisis-data',
    definition:
      'Wadah rentang yang membagi sumbu histogram, dan setiap batang menghitung nilai yang jatuh di wadahnya. Lebar wadah mengubah bentuk yang terlihat, jadi coba beberapa lebar. Bila daftar tepi berhenti sebelum nilai terbesar, nilai di luar tepi hilang tanpa peringatan. Histogram belanja per struk dengan tepi terakhir 130 hanya memuat 18.119 dari 18.121 struk, sehingga jumlah isinya selalu dicocokkan dengan banyaknya data.',
    lesson: 'analisis-data/visualisasi/histogram-dan-boxplot',
  },
  {
    term: 'Boxplot',
    category: 'analisis-data',
    aliases: ['Box plot'],
    definition:
      'Grafik ringkasan sebaran. Kotaknya dari kuartil pertama sampai ketiga, garis di dalamnya median, garis whisker di atas dan di bawahnya berakhir di nilai terjauh yang masih di dalam batas Tukey, kuartil ditambah atau dikurangi 1,5 kali IQR, dan lingkaran di luarnya outlier. Untuk belanja per struk Kopi Pagi batas atasnya 74,5 ribu, dan 493 struk di atasnya tergambar sebagai lingkaran. Di matplotlib 3.11 nama setiap kotak diberikan lewat `tick_labels`, karena `labels` ditolak.',
    lesson: 'analisis-data/visualisasi/histogram-dan-boxplot',
  },
  {
    term: 'Overplotting',
    category: 'analisis-data',
    definition:
      'Titik scatter yang saling menutupi sehingga banyaknya tidak terlihat. Di scatter hujan dan struk harian, kolom curah hujan 0 berisi 228 titik tetapi tampak seperti garis tipis yang tidak lebih tebal dari wilayah lain. Diatasi dengan titik yang lebih kecil lewat `s` dan setengah transparan lewat `alpha`, sehingga tempat yang dipenuhi banyak titik terlihat lebih pekat.',
    lesson: 'analisis-data/visualisasi/scatter',
  },
  {
    term: 'Small Multiples',
    category: 'analisis-data',
    definition:
      'Beberapa grafik kecil berdampingan dengan skala yang sama, satu per kelompok, sebagai pengganti satu grafik yang dijejali banyak garis atau dua sumbu tegak. Dibuat dengan `plt.subplots` beberapa baris dan kolom ditambah `sharey=True` supaya tinggi bisa dibandingkan. Memanggil `set_ylim` di dalam perulangan bersama `sharey` memotong grafik kopi susu tanpa peringatan, jadi panggil sekali sesudah semua tergambar.',
    lesson: 'analisis-data/visualisasi/beberapa-grafik',
  },
  {
    term: 'Sumbu Terpotong',
    category: 'analisis-data',
    definition:
      'Sumbu tegak grafik batang yang tidak dimulai dari nol. Panjang batang hanya sebanding dengan nilainya bila diukur dari nol. Omzet Bandung 1,42 kali Depok, tetapi dengan sumbu yang dimulai dari 140 juta batangnya tampak 6,8 kali lebih tinggi. Grafik garis berbeda, sumbunya boleh tidak dari nol karena yang dibaca bentuk perubahannya, asalkan pembaca tidak diajak membandingkan tinggi.',
    lesson: 'analisis-data/visualisasi/grafik-yang-jujur',
  },
  {
    term: 'Sumbu Ganda',
    category: 'analisis-data',
    aliases: ['twinx', 'Dual axis'],
    definition:
      'Dua sumbu tegak berbeda skala di satu grafik, dibuat dengan `ax.twinx()`. Kedua skala dipilih terpisah, sehingga mengubah satu batas sumbu kanan saja bisa membuat omzet dan struk tampak tumbuh sangat erat atau seolah struk hampir tidak bergerak. Pertemuan dan jarak kedua garis tidak berarti apa pun, padahal itulah yang dibaca orang. Penggantinya dua grafik bertumpuk dengan `sharex=True`.',
    lesson: 'analisis-data/visualisasi/grafik-yang-jujur',
  },
  {
    term: 'Palet Aman Buta Warna',
    category: 'analisis-data',
    aliases: ['petroff8'],
    definition:
      'Urutan warna yang tetap bisa dibedakan oleh pembaca buta warna. Diperiksa dengan menghitung jarak antar warna di simulasi buta warna, bukan dengan mata. Hijau dan oranye bawaan matplotlib hanya berjarak 0,7 untuk protanopia, padahal targetnya minimal 8. Gaya bawaan `petroff8` lulus pemeriksaan itu dan dipasang sekali dengan `plt.style.use("petroff8")`, sehingga Bandung, Bogor, dan Depok selalu biru, oranye, dan merah.',
    lesson: 'analisis-data/visualisasi/grafik-yang-jujur',
  },
  {
    term: 'Standard Deviation dan ddof',
    category: 'analisis-data',
    aliases: ['Simpangan baku', 'std', 'ddof'],
    definition:
      'Standard deviation mengukur seberapa jauh nilai biasanya tersebar dari rata-ratanya. Pembaginya N dikurangi `ddof`, dan bawaannya berbeda, 1 di pandas dan 0 di NumPy. Untuk tujuh angka gelas harian, `Series.std()` memberi 11,05 dan `np.std` memberi 10,23. `ddof=1` dipakai saat data adalah sampel, karena varians sampel dengan `ddof=0` rata-rata terlalu kecil, 253,0 dibanding 316,2 di simulasi sampel lima struk.',
    lesson: 'analisis-data/statistika-eda/pusat-dan-sebaran',
  },
  {
    term: 'IQR',
    category: 'analisis-data',
    aliases: ['Interquartile range', 'Jarak antarkuartil'],
    definition:
      'Singkatan interquartile range, kuartil ketiga dikurangi kuartil pertama, yaitu lebar separuh data di tengah. Lebih tahan terhadap nilai ekstrem daripada rentang, sama seperti median dibanding rata-rata. Untuk belanja per struk Kopi Pagi IQR-nya 23 ribu, sedangkan rentangnya 138 ribu karena ditentukan dua nilai paling ujung saja. `quantile` memakai pecahan 0 sampai 1, jadi kuartil pertama ditulis `0.25`.',
    lesson: 'analisis-data/statistika-eda/pusat-dan-sebaran',
  },
  {
    term: 'Skew',
    category: 'analisis-data',
    aliases: ['Kemiringan', 'Skewness'],
    definition:
      'Ukuran seberapa miring sebuah sebaran. Positif berarti ekor panjang ke kanan, dan mendekati nol berarti hampir simetris. Omzet harian Bandung punya skew 0,48, berpuncak di tengah. Belanja per struk punya skew 1,32, menumpuk di kiri dan berekor panjang ke kanan, sehingga rata-ratanya 30,67 ribu sedangkan mediannya hanya 25 ribu.',
    lesson: 'analisis-data/statistika-eda/distribusi-dan-pencilan',
  },
  {
    term: 'Z-score',
    category: 'analisis-data',
    aliases: ['Skor z'],
    definition:
      'Jarak sebuah nilai dari rata-rata, diukur dalam satuan standard deviation, sehingga nilai dari data bersatuan berbeda bisa dibandingkan. Aturan yang sering dipakai menandai z-score di atas 3 atau di bawah -3 sebagai outlier. Di belanja per struk yang miring, aturan itu menandai 211 struk, semuanya di sisi kanan, dan di sisi itu ia menandai ekor yang memang wajar ada.',
    lesson: 'analisis-data/statistika-eda/distribusi-dan-pencilan',
  },
  {
    term: 'Outlier',
    category: 'analisis-data',
    aliases: ['Pencilan'],
    definition:
      'Nilai yang jauh dari sebagian besar data. Aturan statistik seperti z-score dan aturan IQR hanya memberi daftar yang perlu diperiksa, bukan daftar yang dibuang. Untuk belanja per struk, aturan IQR menandai 493 struk di atas 74,5 ribu. Struk terbesar, 150 ribu, ternyata pesanan dua kopi susu, tiga roti bakar, dan tiga latte yang sah. Untuk kolom dengan sedikit nilai seperti `jumlah`, batas dunia nyata lebih bisa dipercaya.',
    lesson: 'analisis-data/statistika-eda/distribusi-dan-pencilan',
  },
  {
    term: 'Korelasi Pearson dan Spearman',
    category: 'analisis-data',
    aliases: ['Korelasi', 'Correlation'],
    definition:
      'Ukuran seberapa erat dua besaran bergerak bersama, dari -1 sampai 1, dihitung dengan `corr()`. Pearson mengukur kedekatan ke garis lurus, Spearman bekerja dengan urutan dan lebih tahan terhadap nilai ekstrem. Hujan dan struk harian Kopi Pagi berkorelasi -0,168 dengan Pearson dan -0,182 dengan Spearman. Korelasi lemah belum berarti pengaruh kecil, karena hari hujan lebat di Bogor 14 sampai 21 persen lebih sepi.',
    lesson: 'analisis-data/statistika-eda/korelasi',
  },
  {
    term: 'Confounder',
    category: 'analisis-data',
    aliases: ['Variabel ketiga', 'Variabel pengganggu'],
    definition:
      'Besaran lain yang mempengaruhi kedua besaran yang dikorelasikan, sehingga keduanya tampak berhubungan walau tidak saling mempengaruhi. Suhu dan struk harian Kopi Pagi berkorelasi -0,368, tetapi di dalam setiap cabang hanya 0,04 sampai 0,07. Bandung paling sejuk dan paling ramai, Depok paling panas dan paling sepi, sehingga suhu hanya mewakili cabang. Periksa selalu korelasi di dalam setiap kelompok.',
    lesson: 'analisis-data/statistika-eda/korelasi',
  },
  {
    term: 'Standard Error',
    category: 'analisis-data',
    aliases: ['sem'],
    definition:
      'Ukuran seberapa jauh angka dari sampel biasanya meleset dari angka populasi. Untuk rata-rata, standard deviation dibagi akar banyaknya data, `sem()` di pandas. Rata-rata 50 struk Kopi Pagi biasanya meleset sekitar 2,5 ribu, dan dengan 200 struk sekitar 1,2 ribu. Data empat kali lipat hanya membuat ketelitian dua kali lipat, karena pembaginya akar banyaknya data.',
    lesson: 'analisis-data/statistika-eda/sampel-dan-ketidakpastian',
  },
  {
    term: 'Confidence Interval',
    category: 'analisis-data',
    aliases: ['Selang kepercayaan', 'CI'],
    definition:
      'Rentang yang dihitung dari sampel dengan cara yang, bila diulang pada banyak sampel, memuat angka sebenarnya kira-kira 95 kali dari 100. Yang 95 persen adalah caranya, bukan satu interval tertentu. Dari 50 struk pertama, interval-nya 23,30 sampai 30,24 ribu dan tidak memuat rata-rata sebenarnya 30,67, sedangkan dari 200 sampel baru, 191 interval memuatnya.',
    lesson: 'analisis-data/statistika-eda/sampel-dan-ketidakpastian',
  },
  {
    term: 'Bootstrap',
    category: 'analisis-data',
    definition:
      'Cara menaksir ketidakpastian dari satu sampel dengan mengambil ulang sampel itu sendiri ribuan kali, dengan pengembalian, lalu memakai persentil 2,5 dan 97,5 dari hasilnya sebagai confidence interval. Bekerja untuk hampir semua angka, termasuk perbandingan dua rata-rata. Kenaikan omzet hari sekitar gajian 10,94 persen punya confidence interval 3,51 sampai 18,79 persen. `Series.sample` tanpa `replace=True` membuat interval selebar nol tanpa error.',
    lesson: 'analisis-data/statistika-eda/sampel-dan-ketidakpastian',
  },
  {
    term: 'Hipotesis Nol dan p-value',
    category: 'analisis-data',
    aliases: ['Null hypothesis', 'p-value'],
    definition:
      'Hipotesis nol menganggap tidak ada pengaruh. p-value adalah peluang mendapat hasil sebesar yang teramati atau lebih ekstrem seandainya anggapan itu benar. Untuk hari gajian, p-value sekitar 0,003. Ia bukan peluang hipotesis nol benar, dan bukan ukuran besarnya pengaruh. Porsi kopi susu yang turun hanya 1,5 poin pun signifikan, karena datanya 33.380 gelas.',
    lesson: 'analisis-data/statistika-eda/uji-hipotesis',
  },
  {
    term: 'Permutation Test',
    category: 'analisis-data',
    aliases: ['Uji permutasi'],
    definition:
      'Uji yang mengacak label kelompok ribuan kali untuk melihat selisih apa saja yang muncul karena kebetulan, lalu membandingkannya dengan selisih asli. Dari 10.000 pengacakan label gajian, hanya 31 yang menghasilkan selisih omzet sebesar 326.292 rupiah atau lebih. Di SciPy tersedia sebagai `stats.permutation_test`, dengan seed lewat `rng` sejak versi 1.15.',
    lesson: 'analisis-data/statistika-eda/uji-hipotesis',
  },
  {
    term: 'Koreksi Bonferroni',
    category: 'analisis-data',
    aliases: ['Multiple testing'],
    definition:
      'Membagi batas p-value dengan banyaknya dugaan yang diuji, karena bila tidak ada apa-apa, satu dari dua puluh uji tetap tampak signifikan. Dari 1.000 pengacakan label tanpa pengaruh apa pun, 47 memberi p-value di bawah 0,05. Dengan empat dugaan di bab statistika, batasnya 0,0125, dan pengaruh hujan April sampai Juni, 0,0342, belum cukup terbukti.',
    lesson: 'analisis-data/statistika-eda/uji-hipotesis',
  },
  {
    term: 'Open Question',
    category: 'analisis-data',
    aliases: ['Temuan terbuka'],
    definition:
      'Pola yang sudah diperiksa tetapi belum bisa dijelaskan atau dipastikan, dilaporkan sebagai pertanyaan beserta data yang dibutuhkan untuk menjawabnya. Lonjakan porsi kopi susu di akhir Maret menjadi open question, karena penjelasan memborong sebelum harga naik tidak cocok dengan data dan buktinya melemah setelah pemilihan dari tujuh menu dihitung. Yang dilarang adalah membuangnya atau mengisinya dengan sebab karangan.',
    lesson: 'analisis-data/statistika-eda/eda-dari-awal-sampai-akhir',
  },
  {
    term: 'Machine Learning',
    category: 'machine-learning',
    definition:
      'Cara membuat program yang aturannya ditemukan dari contoh data, bukan ditulis tangan. Program belajar dari data yang jawabannya sudah diketahui, lalu dipakai menebak data yang jawabannya belum ada. Di kategori ini, model menebak banyaknya struk harian per cabang, member yang tidak akan kembali dalam dua bulan, dan segmen member, semuanya dari data Kopi Pagi.',
    lesson: 'machine-learning/konsep-ml/apa-itu-machine-learning',
  },
  {
    term: 'Supervised dan Unsupervised Learning',
    category: 'machine-learning',
    aliases: ['Supervised learning', 'Unsupervised learning'],
    definition:
      'Supervised learning belajar dari contoh yang punya jawaban, misalnya banyaknya struk yang benar-benar terjadi atau member yang benar-benar tidak kembali. Regresi menebak angka dan klasifikasi menebak kelompok, keduanya supervised. Unsupervised learning tidak punya jawaban sama sekali, seperti clustering yang mencari sendiri member mana yang mirip.',
    lesson: 'machine-learning/konsep-ml/apa-itu-machine-learning',
  },
  {
    term: 'Fitur dan Target',
    category: 'machine-learning',
    aliases: ['Feature', 'Target', 'X dan y'],
    definition:
      'Fitur adalah keterangan yang dipakai model untuk menebak, satu kolom di tabel, misalnya hari, hari gajian, curah hujan, dan cabang. Target adalah yang ditebak, misalnya banyaknya struk. Setiap fitur harus sudah diketahui saat tebakan dibutuhkan. Jadwal Kopi Pagi disusun Jumat untuk tujuh hari ke depan, sehingga omzet kemarin tidak boleh menjadi fitur.',
    lesson: 'machine-learning/konsep-ml/fitur-dan-target',
  },
  {
    term: 'Training Set dan Test Set',
    category: 'machine-learning',
    aliases: ['Data latih', 'Data uji'],
    definition:
      'Training set dipakai `fit` untuk menemukan aturan, test set disimpan untuk mengukur model di data yang belum pernah ia lihat, seperti soal ujian yang belum pernah dilihat murid. Untuk data harian Kopi Pagi, training set Januari sampai April, 360 baris, dan test set Mei dan Juni, 183 baris. Data bertren dipisah menurut tanggal, karena pemisahan acak membiarkan model belajar dari masa depan.',
    lesson: 'machine-learning/konsep-ml/data-latih-dan-uji',
  },
  {
    term: 'Data Leakage',
    category: 'machine-learning',
    aliases: ['Kebocoran data'],
    definition:
      'Keterangan yang ikut dipakai melatih atau mengukur model padahal tidak tersedia saat model dipakai, sehingga angkanya terlalu bagus. Fitur item terjual hari itu menurunkan MAE cross-validation dari 5,32 ke 2,73, dan test set ikut tertipu, 2,44, karena kolom itu juga ada di sana. Satu-satunya pemeriksa adalah pertanyaan kapan setiap angka diketahui, dibanding saat tebakan dibutuhkan.',
    lesson: 'machine-learning/workflow-ml/data-leakage',
  },
  {
    term: 'Baseline',
    category: 'machine-learning',
    aliases: ['Model pembanding', 'DummyRegressor', 'DummyClassifier'],
    definition:
      'Model paling sederhana yang menjadi patokan. `DummyRegressor` menebak rata-rata training set dan meleset 9,83 struk sehari di Mei dan Juni, dibanding 5,93 untuk regresi linear. `DummyClassifier` yang selalu menebak member tetap datang mendapat akurasi 0,809 tanpa menemukan satu pun member yang berhenti. Model yang tidak jelas lebih baik dari baseline tidak layak dipakai.',
    lesson: 'machine-learning/konsep-ml/mengukur-kesalahan',
  },
  {
    term: 'Regresi Linear',
    category: 'machine-learning',
    aliases: ['Linear regression', 'LinearRegression'],
    definition:
      'Model yang menebak angka dengan menjumlahkan setiap fitur dikali koefisiennya, ditambah satu angka dasar. Setiap koefisien dibaca sebagai perubahan tebakan bila satu fitur naik satu dan fitur lain tetap. Untuk struk harian Kopi Pagi, hari gajian menambah sekitar 3 struk, hujan lebat mengurangi 4,91, dan Sabtu 10,56 lebih ramai dari Senin.',
    lesson: 'machine-learning/konsep-ml/regresi-linear',
  },
  {
    term: 'Reference Category',
    category: 'machine-learning',
    aliases: ['Kolom pembanding', 'drop_first'],
    definition:
      'Satu nilai kategori yang kolomnya sengaja dibuang, sehingga koefisien nilai lain dibaca sebagai selisih terhadapnya. Dengan `drop_first=True`, Bandung menjadi reference category untuk cabang, sehingga koefisien Bogor -2,66 dan Depok -7,82 berarti sekian struk lebih sepi dari Bandung. Baris yang semua kolom cabangnya 0 dibaca sebagai Bandung, jebakan yang membuat `reindex` diam-diam menebak Bandung.',
    lesson: 'machine-learning/konsep-ml/regresi-linear',
  },
  {
    term: 'MAE',
    category: 'machine-learning',
    aliases: ['Mean absolute error', 'mean_absolute_error'],
    definition:
      'Singkatan mean absolute error, rata-rata selisih antara tebakan dan nilai sebenarnya tanpa memedulikan tanda. Satuannya sama dengan targetnya, sehingga langsung bisa dibaca. Regresi linear Kopi Pagi meleset rata-rata 5,93 struk per cabang per hari di Mei dan Juni. Di scikit-learn hasilnya float Python biasa, dibulatkan dengan `round`.',
    lesson: 'machine-learning/konsep-ml/mengukur-kesalahan',
  },
  {
    term: 'RMSE',
    category: 'machine-learning',
    aliases: ['Root mean squared error', 'root_mean_squared_error'],
    definition:
      'Singkatan root mean squared error. Selisih dikuadratkan dulu, dirata-ratakan, lalu diakarkan, sehingga kesalahan besar mendapat bobot lebih. Untuk model yang sama, RMSE 7,22 lebih besar dari MAE 5,93 karena beberapa hari meleset jauh. Di scikit-learn 1.9.1 dihitung dengan `root_mean_squared_error`, karena `mean_squared_error(squared=False)` ditolak dengan `TypeError`.',
    lesson: 'machine-learning/konsep-ml/mengukur-kesalahan',
  },
  {
    term: 'R Kuadrat',
    category: 'machine-learning',
    aliases: ['R2', 'R squared', 'r2_score'],
    definition:
      'Ukuran seberapa banyak naik turun target yang dijelaskan model, dibanding menebak rata-rata data itu sendiri. Nilai 1 berarti sempurna, 0 sama dengan menebak rata-rata, dan nilainya bisa negatif. Baseline yang menebak rata-rata Januari sampai April mendapat -0,535 di Mei dan Juni, karena Kopi Pagi tumbuh dan rata-rata lama tertinggal.',
    lesson: 'machine-learning/konsep-ml/mengukur-kesalahan',
  },
  {
    term: 'Residual',
    category: 'machine-learning',
    aliases: ['Sisa kesalahan'],
    definition:
      'Nilai sebenarnya dikurangi tebakan untuk setiap baris, bagian yang tidak berhasil ditebak model. Positif berarti tebakan terlalu rendah, negatif terlalu tinggi. Rata-rata residual regresi linear Kopi Pagi -0,19 di Mei tetapi -3,63 di Juni, tanda bahwa model terus menaikkan tebakan saat pertumbuhan member berhenti karena pendaftaran ditutup akhir Mei.',
    lesson: 'machine-learning/konsep-ml/mengukur-kesalahan',
  },
  {
    term: 'Overfitting dan Underfitting',
    category: 'machine-learning',
    aliases: ['Overfitting', 'Underfitting'],
    definition:
      'Overfitting adalah model yang menghafal training set, training error-nya kecil tetapi test error-nya tidak membaik. Decision tree tanpa batas kedalaman punya 325 daun untuk 360 baris training set dan training error nol, tetapi meleset 6,67 di Mei dan Juni. Underfitting kebalikannya, model terlalu sederhana sehingga keduanya besar, seperti decision tree kedalaman 1 dengan 6,74 dan 8,42.',
    lesson: 'machine-learning/konsep-ml/overfitting-dan-underfitting',
  },
  {
    term: 'Decision Tree',
    category: 'machine-learning',
    aliases: ['Pohon keputusan', 'DecisionTreeRegressor', 'DecisionTreeClassifier'],
    definition:
      'Model yang menebak dengan serangkaian pertanyaan ya atau tidak tentang fitur, bentuknya seperti pohon terbalik. Setiap ujung jalan disebut daun dan berisi tebakannya. Decision tree kedalaman 2 untuk churn memberi aturan yang bisa dibaca, lebih dari 17,5 hari tidak datang dan belanja paling banyak 125 ribu, dan di test snapshot 17 dari 27 member yang memenuhinya memang berhenti.',
    lesson: 'machine-learning/klasifikasi/pohon-keputusan-klasifikasi',
  },
  {
    term: 'Hyperparameter',
    category: 'machine-learning',
    aliases: ['max_depth'],
    definition:
      'Pengaturan model yang ditentukan manusia sebelum `fit`, bukan dipelajari dari data, misalnya kedalaman decision tree. Hyperparameter dipilih dengan cross-validation di training set, bukan dengan melihat test set. Memilih kedalaman dari test set memberi kedalaman 5 dengan 6,21, angka yang tidak lagi jujur, sedangkan `GridSearchCV` memilih kedalaman 3 dengan perkiraan 6,61 dan test set 6,66.',
    lesson: 'machine-learning/workflow-ml/hyperparameter-tuning',
  },
  {
    term: 'Churn',
    category: 'machine-learning',
    definition:
      'Pelanggan yang berhenti memakai sebuah layanan, dibaca cern. Churn tidak pernah diumumkan, sehingga artinya harus ditetapkan sendiri. Di Kopi Pagi, member dianggap berhenti bila tidak datang sekali pun dalam 61 hari sesudah cut-off date. Di snapshot 30 April, 41 dari 215 member berhenti, 19,1 persen.',
    lesson: 'machine-learning/klasifikasi/merumuskan-churn',
  },
  {
    term: 'Snapshot',
    category: 'machine-learning',
    aliases: ['Potret'],
    definition:
      'Satu tabel berisi semua member pada satu cut-off date, satu baris per member, dengan fitur dari masa lalu dan label dari label window sesudahnya. Arti harfiahnya foto sekejap. Training snapshot 31 Maret berisi 147 member dengan 24 berhenti, dan test snapshot 30 April berisi 215 member dengan 41 berhenti.',
    lesson: 'machine-learning/klasifikasi/merumuskan-churn',
  },
  {
    term: 'Cut-off Date dan Label Window',
    category: 'machine-learning',
    aliases: ['Tanggal potong', 'Jendela label', 'Cut-off date', 'Label window'],
    definition:
      'Cut-off date memisahkan masa lalu dan masa depan di dalam data. Fitur hanya dihitung sampai tanggal itu, dan label dari label window sesudahnya, 61 hari di Kopi Pagi. Label window harus sudah selesai pada tanggal keputusan. Untuk keputusan 30 Juni, snapshot yang sah adalah 30 April, sedangkan snapshot 30 Juni berlabel berhenti untuk semua member karena masa depannya belum terjadi.',
    lesson: 'machine-learning/klasifikasi/merumuskan-churn',
  },
  {
    term: 'Regresi Logistik',
    category: 'machine-learning',
    aliases: ['Logistic regression', 'LogisticRegression'],
    definition:
      'Model klasifikasi yang menjumlahkan fitur dikali koefisien seperti regresi linear, lalu mengubah jumlahnya menjadi peluang antara 0 dan 1. `predict_proba` memberi peluang setiap kelas, dan `predict` memakai threshold 0,5. Untuk churn Kopi Pagi, AUC-nya 0,868 di test snapshot setelah fitur distandardisasi.',
    lesson: 'machine-learning/klasifikasi/regresi-logistik',
  },
  {
    term: 'ConvergenceWarning',
    category: 'machine-learning',
    definition:
      'Peringatan bahwa model belum selesai mencari koefisien terbaik saat batas langkahnya habis. Regresi logistik churn dengan belanja dalam rupiah berhenti di batas 100 langkah. Dengan belanja dalam ribu rupiah cukup 63 langkah, dan dengan `StandardScaler` hanya 11 langkah. Sebabnya skala fitur yang jauh berbeda, sehingga menaikkan `max_iter` hanya mengobati gejala.',
    lesson: 'machine-learning/klasifikasi/regresi-logistik',
  },
  {
    term: 'Confusion Matrix',
    category: 'machine-learning',
    aliases: ['confusion_matrix'],
    definition:
      'Tabel dua kali dua yang menghitung setiap pasangan kelas sebenarnya dan kelas tebakan. Di scikit-learn, baris adalah kelas sebenarnya dan kolom adalah tebakan. Baseline churn yang selalu menebak tetap datang punya 174 tebakan benar dan 41 member berhenti yang terlewat semuanya, kenyataan yang tidak terlihat dari akurasinya.',
    lesson: 'machine-learning/klasifikasi/akurasi-yang-menipu',
  },
  {
    term: 'Balanced Accuracy',
    category: 'machine-learning',
    aliases: ['balanced_accuracy_score'],
    definition:
      'Rata-rata bagian yang benar di setiap kelas, sehingga kelas yang sedikit mendapat bobot yang sama dengan kelas yang banyak. Baseline churn mendapat akurasi 0,809 tetapi balanced accuracy hanya 0,5, sedangkan regresi logistik 0,856 dan 0,715. Dipakai saat satu kelas jauh lebih sedikit dari yang lain.',
    lesson: 'machine-learning/klasifikasi/akurasi-yang-menipu',
  },
  {
    term: 'Precision dan Recall',
    category: 'machine-learning',
    aliases: ['Precision', 'Recall', 'F1'],
    definition:
      'Precision adalah bagian tebakan berhenti yang memang berhenti, recall adalah bagian member berhenti yang berhasil ditemukan. Dengan 60 voucher untuk peluang tertinggi di test snapshot, 30 dari 41 member berhenti tertangkap, precision 0,5 dan recall sekitar 0,73. Menaikkan yang satu biasanya menurunkan yang lain.',
    lesson: 'machine-learning/klasifikasi/precision-recall-dan-ambang',
  },
  {
    term: 'Threshold',
    category: 'machine-learning',
    aliases: ['Ambang', 'Ambang batas'],
    definition:
      'Batas peluang yang mengubah peluang menjadi tebakan kelas. `predict` memakai 0,5, sehingga hanya member dengan peluang di atasnya yang ditebak berhenti. Untuk anggaran 60 voucher, threshold dipilih dari urutan peluang tanpa melihat label, 0,225. Memilih threshold yang membuat recall atau F1 test set paling bagus adalah data leakage.',
    lesson: 'machine-learning/klasifikasi/precision-recall-dan-ambang',
  },
  {
    term: 'Kurva ROC dan AUC',
    category: 'machine-learning',
    aliases: ['ROC', 'AUC', 'roc_auc_score'],
    definition:
      'Kurva ROC menggambar bagian member berhenti yang tertangkap terhadap bagian member yang tetap datang yang ikut tertebak, untuk setiap threshold. AUC adalah luas di bawahnya, sama dengan bagian pasangan berhenti dan tetap datang yang diurutkan benar, dari 7.134 pasangan di test snapshot. Regresi logistik 0,869. Mengirim kolom peluang yang salah memberi 0,131, tepat 1 dikurangi 0,869.',
    lesson: 'machine-learning/klasifikasi/kurva-roc-dan-auc',
  },
  {
    term: 'Preprocessing',
    category: 'machine-learning',
    definition:
      'Semua langkah yang mengubah data mentah menjadi angka yang siap dipakai model, dibaca pri-prosesing. Aturannya satu, `fit` hanya di training set dan `transform` di mana saja dengan objek yang sama. Test set Mei dan Juni sengaja tidak menjadi rata-rata 0 setelah standardization, karena Mei dan Juni memang lebih kering dari Januari sampai April.',
    lesson: 'machine-learning/workflow-ml/preprocessing',
  },
  {
    term: 'StandardScaler',
    category: 'machine-learning',
    aliases: ['Standardization'],
    definition:
      'Transformer yang mengurangi setiap nilai dengan rata-rata kolomnya lalu membaginya dengan standard deviation kolom itu, sehingga hasilnya z-score. Di training set Kopi Pagi, rata-rata hujan 9,25 mm dan standard deviation-nya 11,14, sehingga hujan 28 mm menjadi 1,683. Wajib sebelum k-means dan PCA, dan membantu regresi logistik selesai belajar.',
    lesson: 'machine-learning/workflow-ml/preprocessing',
  },
  {
    term: 'OneHotEncoder',
    category: 'machine-learning',
    aliases: ['One-hot encoding', 'get_dummies'],
    definition:
      'Transformer yang mengubah satu kolom kategori menjadi beberapa kolom 0 dan 1, satu per kategori, dan mengingat daftar kategorinya sejak `fit`. Data Juli yang hanya berisi Bogor tetap mendapat kolom yang sama dengan training set. Kategori baru seperti cabang Cibubur memunculkan `ValueError`, kecuali `handle_unknown="ignore"` yang mengubahnya menjadi 0 di semua kolom tanpa pesan.',
    lesson: 'machine-learning/workflow-ml/preprocessing',
  },
  {
    term: 'Pipeline',
    category: 'machine-learning',
    aliases: ['make_pipeline'],
    definition:
      'Objek scikit-learn yang menyatukan preprocessing dan model, sehingga melatihnya cukup satu `fit` dan memakainya satu `predict`. Pipeline regresi linear Kopi Pagi memberi MAE 5,93 dan menebak Juli untuk Bogor dari kolom mentah tanpa jebakan `reindex`. Pengaturan sebuah langkah disebut nama langkah, dua garis bawah, lalu nama parameternya, misalnya `model__max_depth`.',
    lesson: 'machine-learning/workflow-ml/pipeline',
  },
  {
    term: 'Cross-Validation',
    category: 'machine-learning',
    aliases: ['Validasi silang', 'cross_val_score', 'KFold'],
    definition:
      'Cara mengukur model dengan membagi training set menjadi beberapa fold, bergiliran memakai satu sebagai validation set dan sisanya untuk melatih. Untuk data harian Kopi Pagi, KFold acak memberi 4,75 dan KFold urut 4,85, terlalu optimis karena model belajar dari masa depan. `TimeSeriesSplit` memberi 5,32, paling dekat dengan test set 5,93.',
    lesson: 'machine-learning/workflow-ml/cross-validation',
  },
  {
    term: 'TimeSeriesSplit',
    category: 'machine-learning',
    definition:
      'Cara membagi untuk data berurutan waktu. Setiap fold melatih dengan baris-baris awal dan mengukur di baris sesudahnya, sehingga validation set selalu terletak setelah tanggal terakhir yang dipakai melatih. Di Kopi Pagi, fold pertama melatih dengan 20 hari pertama Januari dan mengukur di 21 Januari sampai 9 Februari. Baris harus sudah urut tanggal.',
    lesson: 'machine-learning/workflow-ml/cross-validation',
  },
  {
    term: 'GridSearchCV',
    category: 'machine-learning',
    aliases: ['Hyperparameter tuning', 'best_params_', 'cv_results_'],
    definition:
      'Alat scikit-learn yang mencoba setiap kombinasi hyperparameter dengan cross-validation, memilih yang terbaik, lalu melatih ulang dengan seluruh training set. Tujuh kedalaman decision tree dengan lima fold berarti 35 kali melatih ditambah satu refit. Kata test di `cv_results_` berarti validation set di setiap fold, bukan test set.',
    lesson: 'machine-learning/workflow-ml/hyperparameter-tuning',
  },
  {
    term: 'Nested Cross-Validation',
    category: 'machine-learning',
    aliases: ['cross_validate'],
    definition:
      'Cross-validation berlapis dua. Lapisan dalam memilih hyperparameter, lapisan luar mengukur seluruh proses memilih itu. Decision tree yang di-tuning mendapat 6,67, sedikit lebih buruk dari `best_score_` 6,61, dan kedalaman pilihannya berbeda antar fold. Fold dalam yang kecil bisa tidak berisi semua hari, sehingga daftar kategori `OneHotEncoder` disebut langsung.',
    lesson: 'machine-learning/workflow-ml/memilih-model',
  },
  {
    term: 'Ensemble',
    category: 'machine-learning',
    definition:
      'Model yang menggabungkan tebakan banyak model kecil menjadi satu, dibaca on-som-bel. Random forest dan gradient boosting adalah ensemble dari decision tree. Di data harian Kopi Pagi, ketiga ensemble meleset sekitar 6,13 di cross-validation, lebih baik dari satu decision tree, 6,61, tetapi kalah dari regresi linear, 5,32.',
    lesson: 'machine-learning/ml-lanjutan/random-forest-dan-boosting',
  },
  {
    term: 'Random Forest',
    category: 'machine-learning',
    aliases: ['RandomForestRegressor', 'RandomForestClassifier'],
    definition:
      'Ensemble berisi banyak decision tree yang masing-masing dilatih dengan sampel bootstrap dari training set, lalu tebakannya dirata-ratakan. Untuk Bandung pada 1 Mei, lima pohon pertama menebak 44, 33, 47, 33, dan 33, dan rata-rata 300 pohon 40,6, dekat dengan 41 struk sebenarnya. Menambah pohon tidak membuatnya menghafal, sesudah sekitar 50 pohon hasilnya datar.',
    lesson: 'machine-learning/ml-lanjutan/random-forest-dan-boosting',
  },
  {
    term: 'Gradient Boosting',
    category: 'machine-learning',
    aliases: ['GradientBoostingRegressor', 'HistGradientBoostingRegressor'],
    definition:
      'Ensemble yang membuat decision tree kecil satu per satu, setiap pohon baru belajar dari residual pohon-pohon sebelumnya. Training error-nya turun dari 7,06 setelah 1 pohon menjadi 3,07 setelah 100 pohon. Versi histogramnya mengelompokkan setiap fitur ke paling banyak 255 bin supaya cepat untuk data besar.',
    lesson: 'machine-learning/ml-lanjutan/random-forest-dan-boosting',
  },
  {
    term: 'Extrapolation',
    category: 'machine-learning',
    definition:
      'Menebak di luar rentang yang pernah dilihat di training set. Regresi linear bisa, karena garisnya terus memanjang. Decision tree dan ensemble-nya tidak, karena tebakannya disusun dari nilai di daun, rata-rata di random forest dan jumlah koreksi kecil di gradient boosting. Struk terbanyak di training set Kopi Pagi 56, tebakan tertinggi random forest 49, dan di test set sampai 65.',
    lesson: 'machine-learning/ml-lanjutan/random-forest-dan-boosting',
  },
  {
    term: 'Impurity Importance',
    category: 'machine-learning',
    aliases: ['feature_importances_', 'MDI', 'Mean decrease in impurity'],
    definition:
      'Feature importance bawaan decision tree dan random forest, dihitung saat melatih dari seberapa banyak pertanyaan tentang sebuah fitur memurnikan daun. Dihitung dari training set dan condong ke fitur dengan banyak nilai berbeda. Kolom berisi angka acak murni mendapat 0,183, urutan ketiga di model churn, padahal tidak berguna sama sekali.',
    lesson: 'machine-learning/ml-lanjutan/feature-importance',
  },
  {
    term: 'Permutation Importance',
    category: 'machine-learning',
    aliases: ['permutation_importance'],
    definition:
      'Feature importance yang diukur dengan mengacak urutan nilai satu kolom di data yang tidak dipakai melatih, lalu melihat seberapa besar skor turun. Di test snapshot churn, mengacak hari sejak kunjungan terakhir menurunkan AUC 0,181, sedangkan kolom acak -0,012. Fitur kembar berbagi importance, seperti kunjungan dan belanja yang berkorelasi 0,98.',
    lesson: 'machine-learning/ml-lanjutan/feature-importance',
  },
  {
    term: 'K-Means',
    category: 'machine-learning',
    aliases: ['KMeans', 'Clustering', 'Centroid'],
    definition:
      'Cara clustering yang menaruh k titik pusat, memasukkan setiap baris ke pusat terdekat, lalu memindahkan pusat ke rata-rata anggotanya sampai stabil. Pada fitur RFM member per 30 Juni yang sudah distandardisasi, ia memberi segmen aktif 91, sedang 151, dan menghilang 43. Tanpa standardization, kelompoknya hanya terbelah oleh belanja dalam rupiah.',
    lesson: 'machine-learning/ml-lanjutan/clustering-k-means',
  },
  {
    term: 'Silhouette Score',
    category: 'machine-learning',
    aliases: ['silhouette_score'],
    definition:
      'Ukuran seberapa jelas kelompok-kelompok terpisah, dari -1 sampai 1. Member Kopi Pagi mendapat 0,399 untuk dua kelompok dan 0,324 untuk tiga, sedangkan data acak seragam tanpa kelompok apa pun mendapat 0,26 sampai 0,30. Artinya segmen member adalah potongan dari sebaran yang bersambung, bukan tipe yang terpisah jelas.',
    lesson: 'machine-learning/ml-lanjutan/clustering-k-means',
  },
  {
    term: 'RFM',
    category: 'machine-learning',
    aliases: ['Recency', 'Frequency', 'Monetary'],
    definition:
      'Singkatan recency, frequency, monetary, tiga keterangan klasik untuk mengenali pelanggan, sudah berapa lama sejak kunjungan terakhir, seberapa sering datang, dan seberapa banyak berbelanja. Segmen member Kopi Pagi berbeda dalam recency dan frequency, sedangkan belanja per struk ketiganya hampir sama, sekitar 30 ribu.',
    lesson: 'machine-learning/ml-lanjutan/clustering-k-means',
  },
  {
    term: 'PCA',
    category: 'machine-learning',
    aliases: ['Principal component analysis', 'Principal component'],
    definition:
      'Singkatan principal component analysis, cara membuat sumbu baru dari kombinasi fitur asli, diurutkan dari sebaran terbesar. Untuk tujuh fitur member, dua komponen pertama hanya membawa 49,7 persen sebaran. Komponen pertama adalah teh lawan kopi, lahir dari porsi menu yang jumlahnya selalu 1, dan segmen member berbeda di komponen kedua.',
    lesson: 'machine-learning/ml-lanjutan/pca',
  },
  {
    term: 'Explained Variance Ratio',
    category: 'machine-learning',
    aliases: ['explained_variance_ratio_', 'Loading', 'components_'],
    definition:
      'Bagian sebaran data yang dibawa setiap komponen PCA, jumlah semuanya 1. Bila fitur saling berkorelasi kuat, satu komponen sudah membawa hampir semuanya, seperti kunjungan dan total belanja member yang menjadi satu komponen dengan 99,4 persen. Tanpa standardization, PC1 membawa praktis seluruh sebaran dan hanya berisi rata-rata belanja dalam rupiah.',
    lesson: 'machine-learning/ml-lanjutan/pca',
  },
  {
    term: 'Model Persistence dan joblib',
    category: 'machine-learning',
    aliases: ['joblib', 'Menyimpan model', 'pickle'],
    definition:
      'Menyimpan model yang sudah dilatih ke file supaya bisa dimuat lagi persis sama tanpa melatih ulang. Pipeline regresi linear Kopi Pagi tersimpan 3.857 byte, random forest 300 pohon 13,5 megabyte. File joblib dan pickle bisa menjalankan kode apa pun saat dimuat, sehingga hanya file buatan sendiri atau dari sumber yang benar-benar dipercaya yang boleh dimuat. Versi scikit-learn dicatat di metadata dan harus sama saat memuat.',
    lesson: 'machine-learning/ml-lanjutan/menyimpan-model',
  },
  {
    term: 'Backtest',
    category: 'machine-learning',
    aliases: ['Tanggal keputusan', 'Baseline aturan'],
    definition:
      'Menjalankan seluruh prosedur seolah-olah pada tanggal yang sudah lewat, dengan data saat itu saja, lalu membandingkannya dengan yang benar-benar terjadi. Diuji seolah-olah pada 30 April, aturan urutkan member dari yang paling lama tidak datang menangkap 32 dari 41 member berhenti dengan 60 voucher, dan regresi logistik 31. Karena sama baiknya, daftar voucher Juli dibuat dari aturan yang lebih sederhana.',
    lesson: 'machine-learning/ml-lanjutan/proyek-akhir',
  },

  /* Python Dasar (plans/jalur-python/). Every number and message below is copied from a lesson
     transcript that ran with Python 3.14.10, so the glossary cannot drift from what a reader sees. */
  {
    term: 'Interpreter',
    category: 'python-dasar',
    aliases: ['CPython', 'python3'],
    definition:
      'Program yang membaca source code Python lalu menjalankannya. Perintah `python3 struk.py` meminta interpreter menjalankan isi file `struk.py` dari baris pertama sampai terakhir. Interpreter resmi yang dipakai materi ini adalah CPython 3.14.10.',
    lesson: 'python-dasar/memulai-python/apa-itu-python',
  },
  {
    term: 'PATH',
    category: 'python-dasar',
    aliases: ['which', 'where'],
    definition:
      'Daftar folder yang diperiksa terminal saat sebuah perintah diketik. Bila komputer punya dua Python, folder yang lebih dulu di PATH menentukan mana yang terpanggil oleh `python3`. Periksa dengan `which python3` di Linux dan macOS, atau `where python` di Windows.',
    lesson: 'python-dasar/memulai-python/memasang-python',
  },
  {
    term: 'REPL',
    category: 'python-dasar',
    aliases: ['Mode interaktif', 'Interactive interpreter'],
    definition:
      'Singkatan read, eval, print, loop, yaitu mode interaktif yang terbuka saat `python3` diketik tanpa nama file. Python membaca satu masukan, menghitungnya, menampilkan hasilnya, lalu menunggu lagi di prompt `>>>`. Cocok untuk mencoba, sedangkan hitungan yang akan diulang sebaiknya ditulis di file `.py`.',
    lesson: 'python-dasar/memulai-python/mode-interaktif',
  },
  {
    term: 'Script',
    category: 'python-dasar',
    aliases: ['File .py'],
    definition:
      'File berisi kode Python yang dijalankan dari baris pertama sampai terakhir dengan `python3 nama_file.py`. Terminal harus berada di folder tempat file itu disimpan, atau path file-nya ditulis lengkap.',
    lesson: 'python-dasar/memulai-python/script-pertama',
  },
  {
    term: 'Traceback',
    category: 'python-dasar',
    aliases: ['most recent call last'],
    definition:
      'Laporan yang dicetak Python saat sebuah exception menghentikan program. Bacanya dari baris terakhir, yaitu jenis dan pesan error-nya, lalu naik ke pasangan baris `File` yang menunjuk lokasinya. Bila error terjadi di dalam fungsi, traceback berisi satu pasang baris `File` untuk setiap tingkat pemanggilan, dari `<module>` sampai fungsi tempat kejadian.',
    lesson: 'python-dasar/memulai-python/membaca-traceback',
  },
  {
    term: 'Variabel',
    category: 'python-dasar',
    aliases: ['Assignment', 'Variable'],
    definition:
      'Nama yang ditempelkan pada sebuah nilai lewat assignment, misalnya `harga_kopi_susu = 18000`. Tanda sama dengan berarti simpan dengan nama ini, dan sisi kanannya selalu dihitung lebih dulu. Nama ditulis snake_case, dan konstanta ditulis huruf besar semua seperti `HARGA_LATTE`.',
    lesson: 'python-dasar/nilai-dan-tipe/variabel',
  },
  {
    term: 'Floor Division dan Modulo',
    category: 'python-dasar',
    aliases: ['//', '%'],
    definition:
      '`//` membagi lalu membulatkan ke bawah, dan `%` memberi sisanya. `86000 // 3` menghasilkan 28666 dan `86000 % 3` menghasilkan 2. Pembulatan `//` selalu ke arah minus tak hingga, sehingga untuk bilangan negatif hasilnya berbeda dari sekadar membuang pecahan.',
    lesson: 'python-dasar/nilai-dan-tipe/angka',
  },
  {
    term: 'Immutable dan Mutable',
    category: 'python-dasar',
    aliases: ['Immutable', 'Mutable'],
    definition:
      'Immutable berarti tidak bisa diubah setelah dibuat. String, angka, dan tuple immutable, sehingga method seperti `strip` membuat string baru yang harus disimpan dengan nama. List, dict, dan set mutable, sehingga `append` dan kawan-kawannya mengubah objek itu sendiri.',
    lesson: 'python-dasar/nilai-dan-tipe/string',
  },
  {
    term: 'Slicing',
    category: 'python-dasar',
    aliases: ['Indeks', 'Index'],
    definition:
      'Mengambil potongan string atau list dengan bentuk `teks[awal:akhir]`, dan posisi akhirnya tidak ikut. `"KP-01"[:2]` menghasilkan `"KP"`. Indeks dimulai dari 0, dan indeks negatif dihitung dari belakang, sehingga `[-1]` adalah isi terakhir.',
    lesson: 'python-dasar/nilai-dan-tipe/string',
  },
  {
    term: 'f-string',
    category: 'python-dasar',
    aliases: ['Format specifier', 'formatted string literal'],
    definition:
      'String berawalan `f` yang menghitung isi kurung kurawal lalu menyisipkan hasilnya. Sesudah titik dua bisa ditulis format specifier, misalnya `{harga:>8,}` untuk lebar 8, rata kanan, dan koma ribuan. Kopi Pagi mengganti koma menjadi titik dengan `replace`, dan Bab 5 memindahkannya ke fungsi `format_rupiah` supaya koma di nama menu tidak ikut berubah.',
    lesson: 'python-dasar/nilai-dan-tipe/f-string',
  },
  {
    term: 'Truthy dan Falsy',
    category: 'python-dasar',
    aliases: ['Truth value testing'],
    definition:
      'Sebutan untuk nilai yang dianggap benar atau salah saat dipakai sebagai syarat. Yang dianggap salah antara lain `None`, `False`, angka nol, teks kosong, dan wadah kosong. Semua nilai lain dianggap benar, termasuk teks `"0"`.',
    lesson: 'python-dasar/nilai-dan-tipe/boolean-dan-none',
  },
  {
    term: 'Short-circuit',
    category: 'python-dasar',
    aliases: ['and', 'or'],
    definition:
      'Sifat `and` dan `or` yang berhenti menghitung begitu jawabannya pasti. Kasir Kopi Pagi memanfaatkannya di `not teks.isdigit() or int(teks) == 0`, sehingga `int` tidak pernah menerima teks yang bukan angka. Bila urutannya dibalik, `int("dua")` dijalankan lebih dulu dan gagal dengan `ValueError`.',
    lesson: 'python-dasar/nilai-dan-tipe/boolean-dan-none',
  },
  {
    term: 'None',
    category: 'python-dasar',
    aliases: ['NoneType', 'is None'],
    definition:
      'Nilai khusus yang berarti tidak ada nilai, jenisnya `NoneType`. Fungsi yang selesai tanpa `return`, termasuk `print` dan method seperti `.sort()`, mengembalikan `None`. Periksa dengan `is None` seperti anjuran PEP 8, dan curigai `NoneType` di pesan error sebagai hasil fungsi yang lupa menulis `return`.',
    lesson: 'python-dasar/nilai-dan-tipe/boolean-dan-none',
  },
  {
    term: 'Konversi Tipe',
    category: 'python-dasar',
    aliases: ['int()', 'input()', 'ValueError'],
    definition:
      'Mengubah nilai ke jenis lain dengan memanggil nama jenisnya, seperti `int("3")`. Penting karena `input` selalu mengembalikan teks. Teks yang bukan angka ditolak, misalnya `int("dua")` gagal dengan `ValueError: invalid literal for int() with base 10`.',
    lesson: 'python-dasar/nilai-dan-tipe/input-dan-konversi',
  },
  {
    term: 'Indentasi',
    category: 'python-dasar',
    aliases: ['IndentationError', 'TabError', 'Blok'],
    definition:
      'Spasi di awal baris yang menentukan isi sebuah blok, bukan sekadar hiasan. PEP 8 menetapkan empat spasi per tingkat. Blok yang mencampur tab dan spasi ditolak dengan `TabError: inconsistent use of tabs and spaces in indentation`.',
    lesson: 'python-dasar/alur-program/if-elif-else',
  },
  {
    term: 'Conditional Expression',
    category: 'python-dasar',
    aliases: ['Ternary'],
    definition:
      'Bentuk satu baris untuk memilih antara dua nilai, `nilai_a if syarat else nilai_b`, misalnya `"member" if member else "umum"`. Cocok untuk pilihan sederhana, bukan pengganti `if` yang berisi beberapa langkah.',
    lesson: 'python-dasar/alur-program/if-elif-else',
  },
  {
    term: 'Sentinel',
    category: 'python-dasar',
    aliases: ['while True'],
    definition:
      'Ketikan yang disepakati sebagai tanda selesai, misalnya kata selesai di kasir Kopi Pagi. Polanya `while True` yang terus meminta masukan, lalu `break` saat sentinel muncul. Tanpa `break` yang pasti tercapai, perulangan tidak pernah berhenti.',
    lesson: 'python-dasar/alur-program/while',
  },
  {
    term: 'range',
    category: 'python-dasar',
    aliases: ['range()', 'enumerate', 'zip'],
    definition:
      'Fungsi bawaan yang menghasilkan deretan bilangan bulat untuk perulangan `for`. `range(5)` memberi 0 sampai 4 dan `range(1, 6)` memberi 1 sampai 5, karena batas akhirnya tidak pernah ikut. Untuk nomor urut pakai `enumerate`, dan untuk dua list sejajar pakai `zip`.',
    lesson: 'python-dasar/alur-program/for-dan-range',
  },
  {
    term: 'break dan continue',
    category: 'python-dasar',
    aliases: ['break', 'continue'],
    definition:
      '`break` menghentikan perulangan terdalam, dan `continue` melewati sisa putaran ini lalu lanjut ke putaran berikutnya. Untuk menghentikan dua perulangan bersarang sekaligus, pindahkan perulangannya ke dalam fungsi dan pakai `return`.',
    lesson: 'python-dasar/alur-program/pola-perulangan',
  },
  {
    term: 'match dan case',
    category: 'python-dasar',
    aliases: ['Pattern matching', 'Capture pattern', 'Wildcard'],
    definition:
      'Pernyataan yang membandingkan satu nilai dengan pola di setiap `case` dari atas ke bawah, dan hanya pola cocok pertama yang dijalankan. `case _` menangkap semua yang tidak cocok. Nama biasa seperti `case HARGA_LATTE:` adalah pola penangkap yang selalu cocok, dan bila masih ada `case` sesudahnya, Python menolaknya dengan pesan `makes remaining patterns unreachable`.',
    lesson: 'python-dasar/alur-program/match-case',
  },
  {
    term: 'Edge Case',
    category: 'python-dasar',
    aliases: ['Happy path'],
    definition:
      'Keadaan di pinggir aturan yang jarang terjadi tetapi mungkin, seperti jumlah nol, kode huruf kecil, atau total tepat 100.000. Uji setiap edge case, bukan hanya happy path ketika semua ketikan benar, karena sebagian besar bug bersembunyi di sini.',
    lesson: 'python-dasar/alur-program/praktik-kasir',
  },
  {
    term: 'List',
    category: 'python-dasar',
    aliases: ['append', 'sort', 'sorted'],
    definition:
      'Deretan nilai berurutan di dalam kurung siku yang bisa bertambah, berkurang, dan diganti. `append` menambah di akhir, `pop` mengambil dan membuang, dan `sorted` membuat list baru yang terurut. `.sort()` mengurutkan list itu sendiri dan mengembalikan `None`, sehingga `urut = hargas.sort()` membuat `urut` berisi `None`.',
    lesson: 'python-dasar/struktur-data/list',
  },
  {
    term: 'Tuple dan Unpacking',
    category: 'python-dasar',
    aliases: ['Tuple', 'Unpacking', 'Star unpacking'],
    definition:
      'Tuple adalah deretan immutable untuk catatan tetap, misalnya `("KP-01", "Kopi susu", 18000)`. Unpacking membongkarnya ke beberapa nama sekaligus, `kode, nama, harga = menu`, dan jumlah nama harus sama dengan jumlah isinya. Nama berbintang seperti `*sisanya` menampung isi yang tersisa.',
    lesson: 'python-dasar/struktur-data/tuple-dan-unpacking',
  },
  {
    term: 'Dict',
    category: 'python-dasar',
    aliases: ['Dictionary', 'get', 'KeyError'],
    definition:
      'Kumpulan pasangan kunci dan nilai, misalnya `{"KP-01": 18000}`, yang diambil lewat kunci, bukan posisi. Kunci yang tidak ada memunculkan `KeyError`, sedangkan `get("XX-99", 0)` memberi nilai cadangan. `in` pada dict memeriksa kunci, bukan nilai, dan urutan pasangannya mengikuti urutan saat ditambahkan.',
    lesson: 'python-dasar/struktur-data/dict',
  },
  {
    term: 'Set',
    category: 'python-dasar',
    aliases: ['PYTHONHASHSEED', 'Union', 'Intersection'],
    definition:
      'Kumpulan nilai tanpa duplikat dan tanpa urutan, untuk pertanyaan keunikan dan tumpang tindih dengan `|`, `&`, dan `-`. Urutan tampil set berisi teks bisa berubah setiap kali program dijalankan karena `PYTHONHASHSEED` acak, sehingga tampilkan lewat `sorted`. Set kosong dibuat dengan `set()`, karena `{}` adalah dict kosong.',
    lesson: 'python-dasar/struktur-data/set',
  },
  {
    term: 'Comprehension',
    category: 'python-dasar',
    aliases: ['List comprehension', 'Generator expression'],
    definition:
      'Bentuk satu baris untuk membuat list, dict, atau set baru dari deretan lain, misalnya `[h for h in hargas if h >= 18000]`. Dengan kurung biasa di dalam fungsi seperti `sum`, bentuk yang sama menjadi generator expression yang tidak membuat list utuh. Bila sebuah comprehension tidak bisa dibaca dalam satu tarikan napas, perulangan biasa lebih baik.',
    lesson: 'python-dasar/struktur-data/comprehension',
  },
  {
    term: 'Aliasing',
    category: 'python-dasar',
    aliases: ['Referensi', 'is'],
    definition:
      'Keadaan ketika dua nama menunjuk objek yang sama. Setelah `b = a`, mengubah list lewat `b` terlihat lewat `a`, dan `a is b` bernilai `True`. Assignment tidak pernah menyalin, sehingga `[[]] * 3` pun berisi tiga rujukan ke satu list yang sama.',
    lesson: 'python-dasar/struktur-data/referensi-dan-salinan',
  },
  {
    term: 'Shallow Copy dan Deep Copy',
    category: 'python-dasar',
    aliases: ['copy()', 'copy.deepcopy'],
    definition:
      'Shallow copy, seperti `a.copy()`, `list(a)`, dan `a[:]`, membuat wadah luar yang baru tetapi isinya tetap rujukan ke objek yang sama. Deep copy dengan `copy.deepcopy` menyalin sampai ke dalam. Dict cetakan berisi list yang disalin dengan `copy()` membuat pesanan satu cabang bocor ke cabang lain.',
    lesson: 'python-dasar/struktur-data/referensi-dan-salinan',
  },
  {
    term: 'Fungsi',
    category: 'python-dasar',
    aliases: ['def', 'return', 'Function'],
    definition:
      'Sekumpulan baris bernama yang dibuat dengan `def` dan dijalankan dengan menulis namanya diikuti kurung. `return` mengirim hasil ke pemanggil dan langsung mengakhiri fungsi, termasuk dari dalam perulangan bersarang. Fungsi yang hanya memakai `print` mengembalikan `None`, sehingga hasilnya tidak bisa dihitung lagi.',
    lesson: 'python-dasar/fungsi/mendefinisikan-fungsi',
  },
  {
    term: 'Parameter dan Argumen',
    category: 'python-dasar',
    aliases: ['Keyword argument', 'Positional argument', 'Nilai default'],
    definition:
      'Parameter adalah nama di baris `def`, dan argumen adalah nilai yang dikirim saat memanggil. Argumen dipasangkan menurut posisi atau menurut nama, seperti `subtotal(jumlah=3, harga=18000)`, dan keyword argument selalu ditulis sesudah positional argument. Parameter dengan nilai default seperti `persen=0` boleh tidak diisi.',
    lesson: 'python-dasar/fungsi/parameter-dan-argumen',
  },
  {
    term: 'Mutable Default Argument',
    category: 'python-dasar',
    aliases: ['Default mutable', 'pesanan=None'],
    definition:
      'Jebakan nilai default berupa list atau dict. Nilai default dihitung sekali saat `def` dijalankan, sehingga `def tambah_pesanan(menu, pesanan=[])` membuat Latte dari pemanggilan pertama ikut muncul di pemanggilan kedua. Pakai default `None`, lalu buat wadah baru di dalam fungsi.',
    lesson: 'python-dasar/fungsi/parameter-dan-argumen',
  },
  {
    term: 'args dan kwargs',
    category: 'python-dasar',
    aliases: ['*args', '**kwargs', 'Keyword-only', 'Positional-only'],
    definition:
      'Parameter berbintang satu menampung positional argument sisa sebagai tuple, dan parameter berbintang dua menampung keyword argument sisa sebagai dict. Nama args dan kwargs hanya kebiasaan. Tanda `*` yang berdiri sendiri di baris `def` membuat parameter sesudahnya keyword-only, dan tanda `/` membuat parameter sebelumnya positional-only.',
    lesson: 'python-dasar/fungsi/parameter-dan-argumen',
  },
  {
    term: 'Scope',
    category: 'python-dasar',
    aliases: ['LEGB', 'global', 'nonlocal', 'Shadowing'],
    definition:
      'Bagian program tempat sebuah nama berlaku. Python mencari nama di scope lokal, lalu di fungsi yang melingkupi, lalu di tingkat global, dan terakhir di nama bawaan, urutan yang mudah diingat sebagai LEGB. Karena itu `sum = 0` di tingkat file menutupi fungsi bawaan `sum`, dan `sum(hargas)` sesudahnya gagal dengan `TypeError`.',
    lesson: 'python-dasar/fungsi/scope',
  },
  {
    term: 'UnboundLocalError',
    category: 'python-dasar',
    aliases: ['cannot access local variable'],
    definition:
      'Error saat variabel lokal dibaca sebelum diberi nilai. Paling sering muncul dari `total = total + harga` di dalam fungsi, karena assignment di mana pun di isi fungsi membuat `total` lokal untuk seluruh fungsi. Kirim nilainya lewat parameter dan kembalikan dengan `return`, atau pakai `global` bila tidak ada jalan lain.',
    lesson: 'python-dasar/fungsi/scope',
  },
  {
    term: 'Lambda',
    category: 'python-dasar',
    aliases: ['Key function', 'map', 'filter'],
    definition:
      'Fungsi tanpa nama yang ditulis sebagai satu ekspresi, misalnya `lambda t: t[1]` untuk argumen `key` milik `sorted`, `max`, dan `min`. PEP 8 meminta `def` bila fungsinya hendak diberi nama, karena lambda bernama tampil sebagai `<lambda>`. Untuk mengirim fungsi yang sudah ada, tulis namanya tanpa kurung, seperti `key=len`.',
    lesson: 'python-dasar/fungsi/fungsi-sebagai-nilai',
  },
  {
    term: 'Closure',
    category: 'python-dasar',
    aliases: ['Fungsi pembuat fungsi'],
    definition:
      'Fungsi dalam yang tetap mengingat variabel milik fungsi pembuatnya setelah fungsi pembuat itu selesai. `buat_diskon(10)` mengembalikan fungsi yang mengingat angka 10. Lambda yang dibuat langsung di dalam perulangan justru membaca variabelnya saat dipanggil, sehingga tiga promo Kopi Pagi sama-sama memberi 17000.',
    lesson: 'python-dasar/fungsi/fungsi-sebagai-nilai',
  },
  {
    term: 'Rekursi',
    category: 'python-dasar',
    aliases: ['Base case', 'RecursionError', 'Recursion limit'],
    definition:
      'Fungsi yang memanggil dirinya sendiri untuk versi masalah yang lebih kecil, dan wajib punya base case yang pasti tercapai. Cocok untuk data bersarang seperti paket keluarga Kopi Pagi senilai 117.000. Kedalamannya dibatasi 1000 di Python 3.14.10, dan melewatinya memunculkan `RecursionError: maximum recursion depth exceeded`.',
    lesson: 'python-dasar/fungsi/rekursi',
  },
  {
    term: 'import dan __name__',
    category: 'python-dasar',
    aliases: ['Modul', '__main__', '__pycache__'],
    definition:
      'Setiap file `.py` adalah modul, dan `from kasir_fungsi import persen_diskon` mengambil fungsinya untuk program lain. Isi modul dijalankan saat pertama kali di-import, sehingga kode yang hanya untuk dijalankan langsung ditaruh di bawah `if __name__ == "__main__":`. `__name__` berisi `__main__` untuk file yang dijalankan langsung, dan nama modulnya untuk file yang di-import.',
    lesson: 'python-dasar/fungsi/praktik-fungsi',
  },
  {
    term: 'assert',
    category: 'python-dasar',
    aliases: ['AssertionError', 'Uji'],
    definition:
      'Pernyataan yang memeriksa sebuah syarat dan berhenti dengan `AssertionError` bila syaratnya salah. Dipakai untuk menguji fungsi terhadap hitungan tangan, terutama tepat di batas aturan seperti 49.999 dan 50.000. Python yang dijalankan dengan `-O` membuang semua `assert`, sehingga jangan pernah memakainya untuk menolak ketikan pengguna.',
    lesson: 'python-dasar/fungsi/praktik-fungsi',
  },

  /* Python Menengah (plans/jalur-python/). Same rule as Python Dasar: every number and message is
     copied from a lesson transcript that ran with Python 3.14.10. */
  {
    term: 'Modul',
    category: 'python-menengah',
    aliases: ['import', 'sys.path', 'Shadowing modul'],
    definition:
      "File `.py` yang isinya dipakai file lain lewat `import`, dengan nama file tanpa `.py` sebagai nama modulnya. Python mencari modul di folder-folder `sys.path`, dimulai dari folder script, sehingga file buatan sendiri bernama `statistics.py` menutupi modul aslinya. Python 3.14 lalu menjawab `AttributeError: module 'statistics' has no attribute 'mean'` dan menyarankan file itu diganti namanya.",
    lesson: 'python-menengah/modul-dan-lingkungan/import-dan-modul',
  },
  {
    term: 'Package',
    category: 'python-menengah',
    aliases: ['__init__.py', 'python -m', '__main__.py', 'Relative import'],
    definition:
      'Folder berisi modul dan file `__init__.py`, yang di-import dengan nama bertitik seperti `kopi_pagi.rupiah`. Modul di dalam package dijalankan dengan `python3 -m kopi_pagi.cetak`, bukan dengan path file-nya. Menjalankan langsung file yang memakai relative import berhenti dengan `ImportError: attempted relative import with no known parent package`.',
    lesson: 'python-menengah/modul-dan-lingkungan/package',
  },
  {
    term: 'Virtual environment',
    category: 'python-menengah',
    aliases: ['venv', '.venv', 'activate', 'site-packages'],
    definition:
      'Folder berisi Python dan `site-packages` sendiri untuk satu project, dibuat dengan `python3 -m venv .venv` lalu diaktifkan dengan `source .venv/bin/activate`. Prompt berubah menjadi `(.venv) $`, dan `python` serta `pip` menunjuk ke venv itu sampai `deactivate`. Sejak Python 3.13 venv membuat `.gitignore` berisi satu bintang di dalam foldernya, karena venv tidak untuk disimpan ke Git dan cukup dibuat ulang.',
    lesson: 'python-menengah/modul-dan-lingkungan/virtual-environment',
  },
  {
    term: 'pip dan PyPI',
    category: 'python-menengah',
    aliases: ['pip', 'PyPI', 'Dependency', 'Wheel'],
    definition:
      'pip memasang library dari PyPI, gudang library Python di pypi.org, dan dijalankan sebagai `python -m pip` supaya yang terpakai adalah pip milik Python yang sedang aktif. Di dalam venv, `pip install pytest==9.2.0` ikut memasang empat dependency dan ditutup `Successfully installed iniconfig-2.3.1 packaging-26.3 pluggy-1.7.0 pygments-2.21.0 pytest-9.2.0`. Di luar venv, Python bawaan sistem operasi menolaknya dengan `error: externally-managed-environment`.',
    lesson: 'python-menengah/modul-dan-lingkungan/pip-dan-pypi',
  },
  {
    term: 'requirements.txt',
    category: 'python-menengah',
    aliases: ['pip freeze', 'Version specifier'],
    definition:
      'File berisi daftar library beserta versi tepatnya, dibuat dengan `python -m pip freeze > requirements.txt` lalu disimpan bersama kode project. Di komputer lain, venv baru diisi dengan `python -m pip install -r requirements.txt` sehingga versinya sama persis. Tanpa `-r`, pip mencari library bernama requirements.txt di PyPI dan menyarankan pilihan `-r` di baris HINT.',
    lesson: 'python-menengah/modul-dan-lingkungan/pip-dan-pypi',
  },
  {
    term: 'Standard library',
    category: 'python-menengah',
    aliases: ['Batteries included', 'math', 'statistics', 'secrets'],
    definition:
      'Kumpulan modul yang ikut terpasang bersama Python, sehingga bisa di-import tanpa pip. Tur di materi ini memakai `math` untuk pembulatan, `statistics` untuk rata-rata dan median, `random.seed(2026)` supaya urutan acak bisa diulang, dan `secrets.token_hex(8)` untuk kode voucher. Dokumentasi `random` sendiri melarang modul itu dipakai untuk keperluan keamanan.',
    lesson: 'python-menengah/modul-dan-lingkungan/standard-library',
  },
  {
    term: 'try dan except',
    category: 'python-menengah',
    aliases: ['Exception', 'Handler', 'else', 'EAFP'],
    definition:
      "Pasangan pernyataan untuk menangkap exception. Kode yang mungkin gagal ditulis di `try`, dan `except ValueError as err` menangani pesan seperti `invalid literal for int() with base 10: '156.000'` tanpa menghentikan program. `except:` tanpa jenis ikut menangkap `KeyboardInterrupt`, sehingga Ctrl-C tidak lagi menghentikan program. Python 3.14 menerima `except ValueError, ZeroDivisionError:` tanpa kurung, tetapi kurung tetap wajib bila baris itu memakai `as`.",
    lesson: 'python-menengah/exception/try-except',
  },
  {
    term: 'raise dan exception chaining',
    category: 'python-menengah',
    aliases: ['Re-raise', 'raise from', 'from None', 'add_note'],
    definition:
      '`raise` memunculkan exception dengan sengaja, dan `raise` tanpa apa pun di dalam `except` meneruskan exception yang sedang ditangani. Exception yang muncul saat menangani exception lain tercetak dengan kalimat `During handling of the above exception, another exception occurred`, sedangkan `raise ... from err` memberi kalimat `The above exception was the direct cause of the following exception`. `from None` menyembunyikan yang lama, dan `add_note` menempelkan keterangan tambahan.',
    lesson: 'python-menengah/exception/raise-dan-chaining',
  },
  {
    term: 'Exception buatan sendiri',
    category: 'python-menengah',
    aliases: ['StokHabisError', 'Hierarki exception', 'BaseException', 'issubclass'],
    definition:
      'Jenis exception yang dibuat dengan `class StokHabisError(Exception)`, supaya program bisa menamai kesalahannya sendiri dan pemanggil bisa menangkapnya secara khusus. `except` dengan jenis induk ikut menangkap semua turunannya, seperti `issubclass(KeyError, LookupError)` yang bernilai True. Turunkan dari `Exception`, bukan `BaseException`, karena `BaseException` juga induk tanda berhenti seperti `KeyboardInterrupt`.',
    lesson: 'python-menengah/exception/exception-sendiri',
  },
  {
    term: 'finally',
    category: 'python-menengah',
    aliases: ['with', 'Clean-up action', 'SyntaxWarning'],
    definition:
      "Blok di akhir `try` yang selalu dijalankan, baik `try` berhasil, gagal, maupun keluar lewat `return`, sehingga cocok untuk pembersihan. `return` di dalam `finally` menelan exception yang sedang menjalar, dan Python 3.14 memperingatkannya dengan `SyntaxWarning: 'return' in a 'finally' block`. Untuk file, `with` sudah membawa pembersihannya sendiri.",
    lesson: 'python-menengah/exception/finally-dan-exceptiongroup',
  },
  {
    term: 'ExceptionGroup',
    category: 'python-menengah',
    aliases: ['except*', 'Sub-exception'],
    definition:
      'Exception yang membungkus beberapa exception sekaligus, misalnya semua kesalahan dalam satu pesanan rombongan, sehingga tidak ada yang hilang. Traceback-nya memuat baris seperti `ExceptionGroup: pesanan rombongan tidak sah (2 sub-exceptions)`, lalu setiap sub-exception tampil di bawahnya. `except* KeyError` mengambil sub-exception yang jenisnya cocok dan meneruskan sisanya.',
    lesson: 'python-menengah/exception/finally-dan-exceptiongroup',
  },
  {
    term: 'logging',
    category: 'python-menengah',
    aliases: ['Logger', 'Level', 'basicConfig', 'stderr'],
    definition:
      'Modul standard library untuk catatan program yang levelnya bisa diatur, dari DEBUG, INFO, WARNING, ERROR, sampai CRITICAL. Level bawaannya WARNING, sehingga tanpa pengaturan hanya catatan seperti `WARNING:root:Stok croissant tinggal 2` yang tampil. Buat satu logger per modul dengan `logging.getLogger(__name__)`, atur sekali dengan `basicConfig`, dan ingat catatannya ditulis ke stderr, bukan stdout.',
    lesson: 'python-menengah/exception/logging',
  },
  {
    term: 'open() dan mode file',
    category: 'python-menengah',
    aliases: ['File object', 'Encoding', 'UTF-8'],
    definition:
      'Fungsi bawaan untuk membuka file teks dengan mode `"r"` untuk membaca, `"w"` untuk menulis dari kosong, `"a"` untuk menambah di akhir, dan `"x"` untuk file baru saja. Mode `"x"` menolak file yang sudah ada dengan `FileExistsError: [Errno 17] File exists: \'setoran.txt\'`. Selalu tulis `encoding="utf-8"` dan buka lewat `with`, supaya file tertutup walaupun terjadi error.',
    lesson: 'python-menengah/file-dan-data/file-teks',
  },
  {
    term: 'Folder kerja',
    category: 'python-menengah',
    aliases: ['Current working directory', '__file__', 'Path relatif'],
    definition:
      'Folder tempat perintah dijalankan di terminal. Nama file tanpa folder, seperti `setoran.txt`, dicari di folder ini, sehingga script yang dijalankan dari folder lain gagal dengan `FileNotFoundError: [Errno 2] No such file or directory`. Rangkai path dari `Path(__file__).parent` supaya file data selalu dicari di samping script.',
    lesson: 'python-menengah/file-dan-data/pathlib',
  },
  {
    term: 'pathlib',
    category: 'python-menengah',
    aliases: ['Path', 'PosixPath', 'glob'],
    definition:
      'Modul standard library yang mewakili path sebagai objek `Path`. Operator `/` merangkai path, seperti `Path("data") / "2026-11-21"`, dengan pemisah folder yang benar untuk sistem operasinya, dan objeknya tampil sebagai `PosixPath` di Linux dan macOS. Method seperti `mkdir`, `read_text`, dan `glob("*/setoran.txt")` membuat folder, membaca file, dan mencari file berpola.',
    lesson: 'python-menengah/file-dan-data/pathlib',
  },
  {
    term: 'csv.DictReader',
    category: 'python-menengah',
    aliases: ['CSV', 'csv.reader', 'Delimiter', 'Quoting', 'BOM'],
    definition:
      'Pembaca CSV dari modul `csv` yang menghasilkan setiap baris sebagai dict, dengan nama kolom dari header sebagai kunci. Modul `csv` mengerti quoting, sehingga `"Roti bakar, keju"` tetap satu kolom, sedangkan `baris.split(",")` memecahnya. File dibuka dengan `newline=""`, dan file dari program yang menambahkan BOM dibaca dengan `encoding="utf-8-sig"` supaya kunci pertamanya tidak menjadi `\\ufeffid`.',
    lesson: 'python-menengah/file-dan-data/csv',
  },
  {
    term: 'JSON',
    category: 'python-menengah',
    aliases: ['json.dumps', 'json.loads', 'JSONDecodeError'],
    definition:
      "Format teks untuk data bertingkat yang dibaca dan ditulis modul `json`, dengan object menjadi dict dan array menjadi list. Kunci object selalu string, sehingga `json.loads(json.dumps({1: (\"Kopi susu\", 18000)}))` kembali sebagai `{'1': ['Kopi susu', 18000]}`. Teks yang tidak sah memunculkan `JSONDecodeError`, dan Python 3.14 menyebut koma berlebih dengan pesan `Illegal trailing comma before end of object`.",
    lesson: 'python-menengah/file-dan-data/json',
  },
  {
    term: 'datetime aware dan naive',
    category: 'python-menengah',
    aliases: ['ZoneInfo', 'timedelta', 'ISO 8601'],
    definition:
      "`datetime` aware membawa zona waktu dan menunjuk satu saat yang pasti, sedangkan yang naive tidak. Pesanan pukul 00.05 UTC diubah dengan `astimezone` menjadi 07.05 di `Asia/Jakarta`, dan saat yang sama tertulis 08.05 di `Asia/Makassar`. Membandingkan `datetime` naive dengan yang aware berhenti dengan `TypeError: can't compare offset-naive and offset-aware datetimes`.",
    lesson: 'python-menengah/file-dan-data/datetime-dan-zoneinfo',
  },
  {
    term: 'Idempoten',
    category: 'python-menengah',
    aliases: ['Validasi', 'Ekspor'],
    definition:
      'Sifat program yang memberi hasil sama walaupun dijalankan berulang kali dengan masukan yang sama. Laporan harian Kopi Pagi ditulis ulang utuh setiap kali dijalankan, sehingga menjalankannya dua kali tidak menggandakan isinya, berbeda dengan catatan setoran yang memakai mode `"a"`.',
    lesson: 'python-menengah/file-dan-data/praktik-laporan-harian',
  },
  {
    term: 'Class dan instance',
    category: 'python-menengah',
    aliases: ['self', '__init__', 'Atribut instance', 'Method'],
    definition:
      'Class adalah cetakan, dan instance adalah satu objek yang dibuat darinya, seperti `Menu("KP-01", "Kopi susu", 18000)`. `__init__` mengisi atribut awal setiap instance lewat `self`, parameter pertama setiap method. Lupa menulis `self.` di dalam method memunculkan `NameError: name \'harga\' is not defined. Did you mean: \'self.harga\'?`',
    lesson: 'python-menengah/class-dan-objek/class-dan-instance',
  },
  {
    term: 'Class variable',
    category: 'python-menengah',
    aliases: ['Atribut class'],
    definition:
      'Nilai yang ditulis langsung di badan class, di luar method, dan dipakai bersama semua instance. List sebagai class variable dibuat sekali, sehingga `meja2.item` ikut berisi Kopi susu milik `meja1`. Data milik setiap instance dibuat di `__init__` dengan `self.item = []`.',
    lesson: 'python-menengah/class-dan-objek/class-dan-instance',
  },
  {
    term: 'Property',
    category: 'python-menengah',
    aliases: ['@property', 'Getter', 'Setter'],
    definition:
      "Atribut yang dibaca dan diubah lewat method, sehingga nilainya bisa diperiksa tetapi tetap ditulis seperti atribut biasa, `kopi.harga`. Getter dibuat dengan `@property` dan setter dengan `@harga.setter`, dan tanpa setter penugasan berhenti dengan `AttributeError: property 'harga' of 'Menu' object has no setter`. Getter harus membaca `self._harga`, karena membaca `self.harga` memanggil dirinya sendiri sampai `RecursionError`.",
    lesson: 'python-menengah/class-dan-objek/property-dan-method',
  },
  {
    term: 'classmethod dan staticmethod',
    category: 'python-menengah',
    aliases: ['@classmethod', '@staticmethod', 'cls'],
    definition:
      '`@classmethod` menerima class sebagai argumen pertama bernama `cls`, sehingga cocok sebagai cara lain membuat instance, seperti `Menu.dari_dict` untuk data dari file JSON. `@staticmethod` tidak menerima argumen otomatis apa pun dan berperilaku seperti fungsi biasa yang tinggal di class, seperti `Menu.format_rupiah`.',
    lesson: 'python-menengah/class-dan-objek/property-dan-method',
  },
  {
    term: 'Special method',
    category: 'python-menengah',
    aliases: ['Dunder method', '__repr__', '__str__', '__len__', '__contains__'],
    definition:
      'Method berapit dua garis bawah yang dipanggil Python sendiri untuk fungsi dan operator bawaan, seperti `__len__` untuk `len()` dan `__contains__` untuk `in`. `__repr__` dipakai `repr()` dan tampilan REPL, sedangkan `__str__` dipakai `print()` dan `str()`. Tanpa `__repr__`, objek tampil sebagai nama class dan alamat memori yang berubah setiap kali program dijalankan.',
    lesson: 'python-menengah/class-dan-objek/special-method',
  },
  {
    term: '__eq__ dan __hash__',
    category: 'python-menengah',
    aliases: ['__lt__', 'NotImplemented', 'Hashable'],
    definition:
      "`__eq__` menentukan arti `==`, dan `__hash__` memberi angka hash untuk set dan kunci dict. Class yang menulis `__eq__` tanpa `__hash__` otomatis tidak bisa di-hash, sehingga `{kopi}` berhenti dengan `TypeError: cannot use 'Menu' as a set element (unhashable type: 'Menu')`. Objek yang sama menurut `__eq__` wajib punya hash yang sama.",
    lesson: 'python-menengah/class-dan-objek/special-method',
  },
  {
    term: 'Inheritance',
    category: 'python-menengah',
    aliases: ['super()', 'Override', 'MRO', 'Base class'],
    definition:
      "Membuat class baru dari class yang sudah ada, seperti `class Minuman(Menu)`, sehingga semua atribut dan method induknya ikut diwarisi. Method yang ditulis ulang di turunan meng-override milik induk, dan `super().__init__(...)` menjalankan versi induknya. Urutan pencarian method tersimpan di `Minuman.__mro__`, yang nama-namanya tercetak sebagai `['Minuman', 'Menu', 'object']`.",
    lesson: 'python-menengah/class-dan-objek/inheritance-dan-komposisi',
  },
  {
    term: 'Komposisi',
    category: 'python-menengah',
    aliases: ['Hubungan punya'],
    definition:
      'Membangun class dari objek lain yang disimpan sebagai atribut, seperti `Pesanan` yang menyimpan list item miliknya, alih-alih menjadi turunan list. Inheritance cocok untuk hubungan adalah, seperti minuman adalah menu, sedangkan komposisi cocok untuk hubungan punya, seperti pesanan punya item.',
    lesson: 'python-menengah/class-dan-objek/inheritance-dan-komposisi',
  },
  {
    term: 'Dataclass',
    category: 'python-menengah',
    aliases: ['@dataclass', 'Field', '__post_init__', 'default_factory'],
    definition:
      'Class yang diberi decorator `@dataclass`, sehingga `__init__`, `__repr__`, dan `__eq__` dibuat otomatis dari field beranotasi seperti `harga: int`. Anotasi tidak diperiksa, sehingga `Menu("KP-09", "Teh tarik", "lima belas ribu")` tetap jadi, dan validasi ditaruh di `__post_init__`. Nama tanpa anotasi diam-diam menjadi class variable, bukan field.',
    lesson: 'python-menengah/class-dan-objek/dataclass',
  },
  {
    term: 'Frozen dataclass',
    category: 'python-menengah',
    aliases: ['frozen', 'FrozenInstanceError'],
    definition:
      "Dataclass yang dibuat dengan `@dataclass(frozen=True)`, sehingga field-nya tidak bisa diubah sesudah instance dibuat. Penugasan berhenti dengan `FrozenInstanceError: cannot assign to field 'harga'`, dan karena `__hash__` ikut dibuat, instance-nya bisa dimasukkan ke set. Perlindungannya dangkal, karena isi list di dalam field tetap bisa diubah.",
    lesson: 'python-menengah/class-dan-objek/dataclass',
  },
  {
    term: 'Enum',
    category: 'python-menengah',
    aliases: ['StrEnum', 'Member', 'auto()'],
    definition:
      'Class turunan `Enum` untuk sekumpulan pilihan tetap, seperti tahap `StatusPesanan`, dengan `name` dan `value` di setiap member. Member `Enum` biasa tidak sama dengan nilainya, sehingga `StatusPesanan.BARU == 1` bernilai False, dan `StatusPesanan(5)` ditolak dengan `ValueError: 5 is not a valid StatusPesanan`. `StrEnum` dipakai bila member memang harus sama dengan teks.',
    lesson: 'python-menengah/class-dan-objek/enum',
  },
  {
    term: 'Counter',
    category: 'python-menengah',
    aliases: ['most_common', 'collections'],
    definition:
      "Dict khusus dari modul `collections` untuk menghitung. `Counter` dari enam pesanan memberi `Counter({'KP-01': 3, 'MK-05': 2, 'KP-03': 1})`, kunci yang tidak ada bernilai 0 tanpa `KeyError`, dan `total()` memberi 6. `most_common(2)` mengambil dua teratas, dan hitungan yang sama diurutkan menurut urutan pertama kali muncul.",
    lesson: 'python-menengah/alat-sehari-hari/collections',
  },
  {
    term: 'defaultdict dan deque',
    category: 'python-menengah',
    aliases: ['defaultdict', 'deque', 'maxlen', 'Antrean'],
    definition:
      "`defaultdict(list)` membuat list kosong otomatis untuk kunci baru, sehingga pengelompokan tidak perlu memeriksa kunci lebih dulu. Argumennya harus fungsi, dan `defaultdict(list())` berhenti dengan `TypeError: first argument must be callable or None`. `deque(maxlen=3)` menyimpan tiga isi terakhir dan membuang yang terlama, tetapi menolak slice dengan `TypeError: sequence index must be integer, not 'slice'`.",
    lesson: 'python-menengah/alat-sehari-hari/collections',
  },
  {
    term: 'Regular expression',
    category: 'python-menengah',
    aliases: ['re', 'Regex', 'fullmatch', 'Raw string'],
    definition:
      'Pola untuk mencari dan memeriksa teks lewat modul `re`, seperti `r"[A-Z]{2}-\\d{2}"` untuk kode menu. `re.fullmatch` mengharuskan seluruh teks cocok, sedangkan `re.match` hanya memeriksa awalnya, sehingga `KP-012` tetap cocok sebagai `KP-01`. Tulis pola sebagai raw string, karena `"\\d+"` biasa memunculkan `SyntaxWarning: "\\d" is an invalid escape sequence`.',
    lesson: 'python-menengah/alat-sehari-hari/regular-expression',
  },
  {
    term: 'Group (regex)',
    category: 'python-menengah',
    aliases: ['Named group', 'findall', 're.sub'],
    definition:
      'Bagian pola di dalam kurung yang potongannya bisa diambil sendiri lewat `group(1)`, atau lewat nama bila ditulis `(?P<meja>...)`. `findall` mengembalikan semua yang cocok, dan `re.sub` mengganti bagian yang cocok, seperti menyeragamkan `0812-3456-7890` dan `+62 812 3456 7890` menjadi `081234567890`. `re.search` mengembalikan None bila tidak cocok, sehingga periksa hasilnya sebelum memanggil `group`.',
    lesson: 'python-menengah/alat-sehari-hari/regular-expression',
  },
  {
    term: 'argparse',
    category: 'python-menengah',
    aliases: ['CLI', 'Positional argument', 'Optional argument', 'Namespace'],
    definition:
      "Modul standard library untuk membaca argumen command line, pengganti `sys.argv` yang menyediakan pesan help, konversi tipe, dan pesan error. `type=date.fromisoformat` menolak `21-11-2026` dengan `invalid fromisoformat value`, dan Python 3.14 menebak pilihan yang salah ketik dengan `maybe you meant 'Bogor'?`. Option `--batas-stok` dibaca sebagai `args.batas_stok`, dengan garis bawah.",
    lesson: 'python-menengah/alat-sehari-hari/argparse',
  },
  {
    term: 'Status keluar',
    category: 'python-menengah',
    aliases: ['Exit status', 'sys.exit'],
    definition:
      'Angka yang dikembalikan program kepada sistem saat selesai, dengan 0 berarti berhasil dan angka lain berarti gagal. Program laporan Kopi Pagi mengembalikan 1 lewat `sys.exit(main())` saat file transaksi tidak ditemukan, dan argparse sendiri keluar dengan 2 untuk kesalahan pemakaian. Scheduler yang menjalankan laporan setiap malam membaca angka ini untuk tahu laporan gagal dibuat.',
    lesson: 'python-menengah/alat-sehari-hari/praktik-cli',
  },

  /* Python Mahir (plans/jalur-python/). Same rule as Python Dasar and Menengah: every number and
     message is copied from a lesson transcript that ran with Python 3.14.10, and CPU timings are
     the recording machine's, as the lessons say. */
  {
    term: 'Iterator',
    category: 'python-mahir',
    aliases: ['Iterable', 'iter', 'next', 'StopIteration'],
    definition:
      "Objek yang memberi isinya satu per satu lewat `next()`, lalu memunculkan `StopIteration` saat habis. List adalah iterable, bukan iterator, sehingga `next` langsung pada list ditolak dengan `TypeError: 'list' object is not an iterator`, dan `iter()` yang mengubahnya. Iterator yang sudah habis terlihat seperti wadah kosong, sehingga hasil `zip` atau `map` yang dipakai dua kali kosong pada kali kedua.",
    lesson: 'python-mahir/iterator-dan-generator/iterable-dan-iterator',
  },
  {
    term: 'Generator',
    category: 'python-mahir',
    aliases: ['yield', 'Generator function', 'Generator expression', 'yield from', 'Lazy'],
    definition:
      'Iterator yang dibuat fungsi berisi `yield`. Memanggil fungsinya tidak menjalankan isinya, dan setiap `yield` menghentikan fungsi sementara sambil mengingat variabel lokalnya, sehingga nilai dihitung hanya saat diminta. `StopIteration` yang lolos di dalam generator diubah Python menjadi `RuntimeError: generator raised StopIteration`.',
    lesson: 'python-mahir/iterator-dan-generator/generator',
  },
  {
    term: 'itertools',
    category: 'python-mahir',
    aliases: ['islice', 'groupby', 'batched', 'accumulate', 'product'],
    definition:
      'Modul standard library berisi fungsi pembuat iterator yang lazy dan habis sekali jalan. `groupby` hanya mengelompokkan isi yang berurutan, sehingga data diurutkan dulu dengan kunci yang sama, dan `batched` dengan `strict=True` menolak potongan terakhir yang kurang dengan `ValueError: batched(): incomplete batch`.',
    lesson: 'python-mahir/iterator-dan-generator/itertools',
  },
  {
    term: 'Pipeline generator',
    category: 'python-mahir',
    aliases: ['Pipeline', 'tracemalloc', 'Puncak memori'],
    definition:
      'Rangkaian generator yang masing-masing menerima aliran data dari tahap sebelumnya, sehingga file dibaca sekali dan hanya sedikit baris berada di memori pada satu waktu. `tracemalloc` mengukur puncak memorinya, dan satu `list()` atau `sorted()` yang disisipkan di tengah pipeline menghapus keuntungan itu.',
    lesson: 'python-mahir/iterator-dan-generator/praktik-pipeline',
  },
  {
    term: 'Decorator',
    category: 'python-mahir',
    aliases: ['@', 'Wrapper', 'functools.wraps', '*args dan **kwargs'],
    definition:
      'Fungsi yang menerima fungsi lalu mengembalikan fungsi lain, dipakai dengan `@` di atas definisi. Glosarium resmi menyebut sintaks itu hanya cara singkat untuk `f = decorator(f)`. Wrapper-nya menerima `*args` dan `**kwargs` supaya cocok untuk fungsi apa pun, dan `@wraps` menyalin nama serta docstring fungsi asli.',
    lesson: 'python-mahir/decorator-dan-context-manager/decorator',
  },
  {
    term: 'Decorator factory',
    category: 'python-mahir',
    aliases: ['Decorator berargumen', 'Retry', 'Registry'],
    definition:
      'Fungsi yang menerima argumen lalu mengembalikan decorator, seperti `@coba_lagi(3)`. Memakainya tanpa kurung membuat fungsinya diterima sebagai argumen, sehingga yang dihasilkan `<function ...decorator.<locals>.wrapper ...>`, bukan hasil fungsinya.',
    lesson: 'python-mahir/decorator-dan-context-manager/decorator-berargumen',
  },
  {
    term: 'functools.cache',
    category: 'python-mahir',
    aliases: ['lru_cache', 'cache_info', 'partial', 'cached_property', 'Cache'],
    definition:
      "Decorator yang menyimpan hasil fungsi per argumen, sehingga panggilan berikutnya dengan argumen yang sama tidak dihitung ulang. Di sub-bab 2.3, `lru_cache` menurunkan waktu menghitung ongkir dari 1,6 detik menjadi 0,6 detik. Argumennya harus hashable, karena list ditolak dengan `TypeError: unhashable type: 'list'`, dan hasilnya bisa basi bila data aslinya berubah.",
    lesson: 'python-mahir/decorator-dan-context-manager/functools',
  },
  {
    term: 'Context manager',
    category: 'python-mahir',
    aliases: ['with', '__enter__', '__exit__'],
    definition:
      "Objek yang mengatur keadaan sebelum dan sesudah blok `with` lewat `__enter__` dan `__exit__`. `__exit__` selalu dipanggil, termasuk saat ada exception, dan nilai benar yang dikembalikannya meredam exception itu. Memberikan class ke `with`, bukan objeknya, ditolak dengan `TypeError: 'type' object does not support the context manager protocol`.",
    lesson: 'python-mahir/decorator-dan-context-manager/context-manager',
  },
  {
    term: 'contextlib.contextmanager',
    category: 'python-mahir',
    aliases: ['ExitStack', 'suppress', 'redirect_stdout', 'contextlib.chdir'],
    definition:
      "Decorator yang membuat context manager dari generator. Kode sebelum `yield` berperan sebagai `__enter__` dan kode sesudahnya sebagai `__exit__`, sehingga pembersihan ditaruh di `finally` supaya tetap berjalan saat ada exception. Generator yang berhenti di `yield` kedua ditolak dengan `RuntimeError: generator didn't stop`.",
    lesson: 'python-mahir/decorator-dan-context-manager/contextlib',
  },
  {
    term: 'Anotasi tipe',
    category: 'python-mahir',
    aliases: ['Type hint', 'Union', 'Forward reference', 'annotationlib'],
    definition:
      'Keterangan jenis data seperti `harga: int` dan `-> int`. Python tidak memaksakannya saat program berjalan, sehingga fungsi beranotasi int tetap menerima teks tanpa error. Sejak Python 3.14 anotasi baru dievaluasi saat dibutuhkan, sehingga forward reference tidak perlu ditulis sebagai string, sedangkan Python 3.12 menolak bentuk yang sama dengan `NameError`.',
    lesson: 'python-mahir/type-hints/anotasi-tipe',
  },
  {
    term: 'mypy',
    category: 'python-mahir',
    aliases: ['Type checker', '--strict', 'reveal_type', 'Kode error'],
    definition:
      'Type checker yang membaca kode tanpa menjalankannya, dipasang dari PyPI di sub-bab 3.2 dengan versi 2.4.1. Setiap pesannya diakhiri kode error seperti `[arg-type]`. Fungsi tanpa anotasi tidak diperiksa secara bawaan, dan `--strict` mewajibkan anotasi lewat `[no-untyped-def]`.',
    lesson: 'python-mahir/type-hints/mypy',
  },
  {
    term: 'Type narrowing',
    category: 'python-mahir',
    aliases: ['int | None', 'is None'],
    definition:
      'Penyempitan tipe oleh type checker setelah sebuah pemeriksaan. mypy menolak `harga * 2` saat `harga` bertipe `int | None` dengan `Unsupported operand types for * ("None" and "int")  [operator]`, lalu menerimanya setelah cabang `if harga is None` ditangani.',
    lesson: 'python-mahir/type-hints/mypy',
  },
  {
    term: 'Tipe abstrak',
    category: 'python-mahir',
    aliases: ['collections.abc', 'Iterable', 'Sequence', 'Mapping', 'Callable'],
    definition:
      'Tipe yang menyebut kemampuan, bukan class tertentu, diambil dari `collections.abc`. `Iterable[int]` menerima list, tuple, maupun generator, dan `Mapping[str, int]` menyatakan dict yang hanya dibaca, sehingga mypy menolak penugasan ke dalamnya dengan `Unsupported target for indexed assignment`.',
    lesson: 'python-mahir/type-hints/tipe-koleksi-dan-callable',
  },
  {
    term: 'Literal dan alias tipe',
    category: 'python-mahir',
    aliases: ['Literal', 'type', 'Type alias'],
    definition:
      'Pernyataan `type` sejak Python 3.12 memberi nama pendek untuk tipe panjang, seperti `type AturanDiskon = Callable[[int], int]`. `Literal` hanya menerima nilai yang ditulis langsung, sehingga `Literal["teks", "json", "semua"]` menolak pilihan format lain sebelum program dijalankan.',
    lesson: 'python-mahir/type-hints/tipe-koleksi-dan-callable',
  },
  {
    term: 'Protocol',
    category: 'python-mahir',
    aliases: ['Duck typing', 'runtime_checkable', 'Static duck typing'],
    definition:
      'Class dari `typing` yang mendaftar method yang dibutuhkan, sehingga class lain cukup punya method itu tanpa menjadi turunannya. Dokumentasinya menyebutnya static duck typing. `isinstance` dengan Protocol biasa ditolak dengan `TypeError: Instance and class checks can only be used with @runtime_checkable protocols`.',
    lesson: 'python-mahir/type-hints/generic-dan-protocol',
  },
  {
    term: 'Generic',
    category: 'python-mahir',
    aliases: ['Type parameter', 'TypeVar', '[T]'],
    definition:
      'Fungsi atau class yang ditulis sekali untuk banyak tipe, dengan tipe parameter di kurung siku sesudah namanya seperti `[T]`. Language reference menyebut sintaks ini ada sejak Python 3.12, dan mypy mengganti `T` dengan tipe yang sebenarnya setiap kali fungsi itu dipakai.',
    lesson: 'python-mahir/type-hints/generic-dan-protocol',
  },
  {
    term: 'TypedDict',
    category: 'python-mahir',
    aliases: ['Ringkasan bertipe'],
    definition:
      'Tipe untuk dict dengan kunci tertentu dan tipe nilai untuk setiap kunci, seperti `Ringkasan` di program laporan. Saat program berjalan isinya hanya dict biasa, sehingga data JSON dari luar tetap harus diperiksa sendiri. mypy menolak kunci yang tidak terdaftar dengan pesan has no key.',
    lesson: 'python-mahir/type-hints/generic-dan-protocol',
  },
  {
    term: 'pytest',
    category: 'python-mahir',
    aliases: ['Test discovery', 'test_*.py', 'Exit code', 'Node id'],
    definition:
      'Alat uji yang dipakai mulai Bab 4 dengan versi 9.2.0. Ia hanya mencari file `test_*.py` atau `*_test.py` dan fungsi berawalan `test`, sehingga `uji_kasir.py` berakhir dengan no tests ran dan exit code 5. Uji yang gagal ditampilkan lengkap dengan nilai setiap bagian ekspresi `assert`-nya.',
    lesson: 'python-mahir/testing-pytest/pytest-pertama',
  },
  {
    term: 'Fixture',
    category: 'python-mahir',
    aliases: ['conftest.py', 'tmp_path', 'Fixture dengan yield', 'scope'],
    definition:
      'Fungsi bertanda `@pytest.fixture` yang menyiapkan sesuatu untuk uji, diminta dengan menulis namanya sebagai parameter. Setiap uji mendapat hasil fixture yang baru, `tmp_path` memberi folder sementara yang unik, dan memanggil fixture langsung ditolak dengan `Fixture "menu" called directly`.',
    lesson: 'python-mahir/testing-pytest/fixture',
  },
  {
    term: 'parametrize',
    category: 'python-mahir',
    aliases: ['pytest.mark.parametrize', 'pytest.param', 'Id uji'],
    definition:
      'Decorator pytest yang menjalankan satu fungsi uji untuk setiap kumpulan data, masing-masing dilaporkan sebagai uji tersendiri dengan id seperti `[50000-5000]`. `pytest.param(..., id="tepat-di-batas")` mengganti id itu dengan alasan yang mudah dibaca.',
    lesson: 'python-mahir/testing-pytest/parametrize-dan-raises',
  },
  {
    term: 'pytest.raises',
    category: 'python-mahir',
    aliases: ['match', 'pytest.approx', 'DID NOT RAISE'],
    definition:
      'Context manager untuk memeriksa bahwa sebuah exception muncul. Bila tidak muncul, uji gagal dengan `Failed: DID NOT RAISE ValueError`, pesan yang menemukan bug jumlah nol di `Transaksi.dari_baris` di sub-bab 4.3. `match` memeriksa pesannya, dan `pytest.approx` membandingkan float dengan toleransi.',
    lesson: 'python-mahir/testing-pytest/parametrize-dan-raises',
  },
  {
    term: 'monkeypatch',
    category: 'python-mahir',
    aliases: ['capsys', 'caplog', 'setenv', 'monkeypatch.chdir'],
    definition:
      'Fixture untuk mengganti sesuatu sementara selama satu uji, lalu mengembalikannya sendiri. Penggantian dilakukan di modul yang memakai nama itu, karena `from struk import harga_dari_server` membuat nama sendiri di modul pemakainya. Praktik 5.5 memakai `monkeypatch.chdir` untuk mengganti folder aktif.',
    lesson: 'python-mahir/testing-pytest/monkeypatch-dan-capture',
  },
  {
    term: 'xfail',
    category: 'python-mahir',
    aliases: ['strict', 'XPASS(strict)', 'Uji unit', 'Uji integrasi'],
    definition:
      'Penanda pytest untuk uji yang diketahui gagal karena bug yang ditunda. `raises=KeyError` membatasi kegagalan yang diterima, dan `strict=True` membuat suite gagal dengan `[XPASS(strict)]` begitu bug-nya diperbaiki, seperti uji kolom hilang yang penandanya dilepas di praktik 5.5.',
    lesson: 'python-mahir/testing-pytest/praktik-uji-laporan',
  },
  {
    term: 'pyproject.toml',
    category: 'python-mahir',
    aliases: ['TOML', 'tomllib', 'build-system', 'Metadata'],
    definition:
      'File konfigurasi di folder teratas project yang dibaca pip, build, dan alat lain. `tomllib.load` membacanya dari file yang dibuka dengan `"rb"`, karena mode teks ditolak dengan `TypeError: File must be opened in binary mode`. Versi yang ditulis tanpa tanda kutip, `version = 0.10`, dibaca sebagai bilangan pecahan 0.1 dan ditolak Hatchling.',
    lesson: 'python-mahir/membuat-package/pyproject-toml',
  },
  {
    term: 'Distribution package',
    category: 'python-mahir',
    aliases: ['Import package', 'sdist', 'Wheel', 'build'],
    definition:
      'Arsip berversi yang dipasang pip, berbeda dari import package yang di-import. `python -m build` membuat sdist `.tar.gz` berisi hampir seluruh project dan wheel `.whl` yang hanya berisi import package serta `dist-info`. Nama `kopi_laporan-0.1.0-py3-none-any.whl` berarti pure Python untuk platform apa pun.',
    lesson: 'python-mahir/membuat-package/build-dan-wheel',
  },
  {
    term: 'src layout',
    category: 'python-mahir',
    aliases: ['Build backend', 'Hatchling'],
    definition:
      'Susunan project yang menaruh import package di `src`, sehingga `import kopi_laporan` dari folder project gagal dengan `ModuleNotFoundError` sampai package dipasang. Hatchling 1.33.0, build backend yang dipakai, mengirim seluruh isi folder package ke wheel, termasuk file percobaan yang tidak di-import.',
    lesson: 'python-mahir/membuat-package/pyproject-toml',
  },
  {
    term: 'Entry point',
    category: 'python-mahir',
    aliases: ['project.scripts', 'console_scripts', 'Perintah command line'],
    definition:
      'Perintah yang didaftarkan di tabel `[project.scripts]` dengan bentuk `nama = "modul:fungsi"`, lalu ditulis pip sebagai script di folder `bin` milik venv. Fungsinya dipanggil tanpa argumen, sehingga `main(argv)` tanpa nilai bawaan gagal dengan `TypeError: main() missing 1 required positional argument: \'argv\'`.',
    lesson: 'python-mahir/membuat-package/install-dan-entry-point',
  },
  {
    term: 'Editable install',
    category: 'python-mahir',
    aliases: ['pip install -e', '.pth'],
    definition:
      'Pemasangan dengan `pip install -e .` yang tidak menyalin kode, melainkan menaruh file `.pth` berisi path ke `src`, sehingga perubahan kode langsung terasa. Metadata baru diperbarui setelah dipasang ulang, sehingga `importlib.metadata.version` tetap 0.1.0 walaupun `pyproject.toml` sudah ditulis 0.2.0.',
    lesson: 'python-mahir/membuat-package/install-dan-entry-point',
  },
  {
    term: 'Environment marker',
    category: 'python-mahir',
    aliases: ['Dependency', 'Version specifier', 'Compatible release', 'tzdata'],
    definition:
      'Syarat sesudah titik koma di sebuah dependency, seperti `tzdata; sys_platform == \'win32\'`, yang membuatnya hanya dipasang di Windows. Di sana `zoneinfo` tidak punya data zona waktu dan gagal dengan `ZoneInfoNotFoundError`. Syarat versi `~=9.2` berarti `>=9.2` dan `==9.*`, dan versi dibandingkan dengan `packaging.version.Version`, karena teks `"0.10.0" > "0.9.0"` bernilai False.',
    lesson: 'python-mahir/membuat-package/dependency-dan-versi',
  },
  {
    term: 'Dependency group',
    category: 'python-mahir',
    aliases: ['dependency-groups', 'pip install --group', 'include-group'],
    definition:
      'Daftar package bernama di tabel `[dependency-groups]` untuk alat pengembang seperti pytest dan mypy, dipasang dengan `pip install --group dev` sejak pip 25.1. Spesifikasinya melarang build backend memasukkannya ke metadata, sehingga pengguna package tidak ikut mengunduhnya.',
    lesson: 'python-mahir/membuat-package/dependency-dan-versi',
  },
  {
    term: 'Profiling',
    category: 'python-mahir',
    aliases: ['cProfile', 'pstats', 'timeit', 'tottime', 'cumtime', 'Bottleneck'],
    definition:
      'Mencatat berapa kali dan berapa lama setiap fungsi berjalan. Di sub-bab 6.1, `cProfile` menunjuk `cari_ganda` versi list dengan `tottime` 0,128 dari 0,130 detik di komputer perekaman. `python -m timeit` mengambil hasil terbaik dari lima pengulangan, dan profiler dipakai untuk mencari letak, bukan untuk benchmark.',
    lesson: 'python-mahir/concurrency-dan-performa/mengukur-performa',
  },
  {
    term: 'GIL',
    category: 'python-mahir',
    aliases: ['Global interpreter lock', 'Free-threaded build', 'I/O-bound', 'CPU-bound'],
    definition:
      'Mekanisme CPython yang hanya mengizinkan satu thread menjalankan bytecode Python pada satu waktu. Thread tetap mempercepat pekerjaan menunggu, empat pengiriman 0,3 detik selesai dalam 0,3 detik, tetapi tidak mempercepat hitungan murni. `sys._is_gil_enabled()` bernilai True di build bawaan.',
    lesson: 'python-mahir/concurrency-dan-performa/thread',
  },
  {
    term: 'Race condition',
    category: 'python-mahir',
    aliases: ['threading.Lock', 'Lock', 'ThreadPoolExecutor'],
    definition:
      'Hasil program bergantung pada urutan kerja thread. Sepuluh thread yang membaca lalu menulis `stok` tanpa kunci menghasilkan 1, bukan 10. `with kunci:` memakai `threading.Lock` sebagai context manager dan membuat hasilnya 10, dengan harga bagian yang dikunci berjalan bergantian selama 1,0 detik.',
    lesson: 'python-mahir/concurrency-dan-performa/thread',
  },
  {
    term: 'ProcessPoolExecutor',
    category: 'python-mahir',
    aliases: ['InterpreterPoolExecutor', 'Pickle', '__main__'],
    definition:
      'Executor yang membagi pekerjaan ke proses lain, sehingga hitungan murni memakai banyak inti prosesor. Modul utamanya wajib dilindungi `if __name__ == "__main__":`, dan fungsinya harus bisa di-pickle, karena `lambda` ditolak dengan `PicklingError`. `InterpreterPoolExecutor` yang baru di Python 3.14 mencapai hal yang sama dengan interpreter terpisah di dalam satu proses.',
    lesson: 'python-mahir/concurrency-dan-performa/proses',
  },
  {
    term: 'Coroutine',
    category: 'python-mahir',
    aliases: ['async def', 'await', 'asyncio.run', 'asyncio.gather', 'Event loop'],
    definition:
      "Fungsi `async def` yang dijalankan event loop asyncio di satu thread, bergantian hanya di titik `await`. `asyncio.gather` membuat empat pengiriman selesai dalam 0,3 detik, tetapi satu `time.sleep` di dalam coroutine menahan seluruh event loop sehingga hasilnya kembali 1,2 detik. Coroutine yang lupa di-await memberi `RuntimeWarning: coroutine 'kirim_laporan' was never awaited`.",
    lesson: 'python-mahir/concurrency-dan-performa/asyncio',
  },
  {
    term: 'TaskGroup',
    category: 'python-mahir',
    aliases: ['asyncio.TaskGroup', 'ExceptionGroup', 'except*', 'pytest.RaisesGroup'],
    definition:
      'Async context manager yang menunggu semua task-nya selesai. Saat satu task gagal, task lain dibatalkan dan kegagalannya dimunculkan sebagai `ExceptionGroup: unhandled errors in a TaskGroup`, yang ditangkap dengan `except*`. `pytest.raises(ConnectionError)` tidak menangkap grup itu, sehingga ujinya memakai `pytest.RaisesGroup`.',
    lesson: 'python-mahir/concurrency-dan-performa/asyncio-taskgroup',
  },
];
