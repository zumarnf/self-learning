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

  /* Pengantar Ekonomi (plans/jalur-ekonomi/). Every number in these definitions appears in the
     lesson the entry points to, checked by hitung/ringkasan.py, and the Kopi Pagi figures stay
     illustrations exactly as the lessons label them. Official figures carry their source and period
     here as in the lessons, because a glossary line read alone must not look like a current fact. */
  {
    term: 'Kelangkaan',
    category: 'pengantar-ekonomi',
    aliases: ['Scarcity', 'Ilmu ekonomi'],
    definition:
      'Keadaan ketika keinginan manusia akan barang, jasa, dan sumber daya lebih besar daripada yang tersedia. Dalam ilmu ekonomi kelangkaan tidak berarti barangnya hilang dari pasar. Rak minimarket yang penuh tetap berarti kelangkaan, karena uang, waktu, dan tenaga untuk membeli semuanya terbatas. Ilmu ekonomi adalah ilmu tentang cara manusia mengambil keputusan saat menghadapi kelangkaan.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/kelangkaan',
  },
  {
    term: 'Faktor produksi',
    category: 'pengantar-ekonomi',
    aliases: ['Sumber daya', 'Modal', 'Factors of production'],
    definition:
      'Sumber daya yang dipakai untuk menghasilkan barang dan jasa, yang di jalur ini dikelompokkan menjadi tenaga kerja, tanah dan sumber daya alam, modal, dan bahan baku. Modal dalam ilmu ekonomi berarti barang buatan manusia yang dipakai untuk menghasilkan barang lain, seperti mesin espresso dan gerinda kopi, bukan uang di rekening.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/kelangkaan',
  },
  {
    term: 'Biaya peluang',
    category: 'pengantar-ekonomi',
    aliases: ['Opportunity cost', 'Trade-off'],
    definition:
      'Nilai pilihan terbaik berikutnya yang dilepas saat memilih sesuatu, dan tidak selalu berupa uang. Dengan anggaran Rp90.000, kopi Rp18.000, dan tiket Rp4.500, satu gelas kopi bagi Dimas berarti melepas 4 tiket, dan satu tiket berarti melepas 0,25 gelas kopi. Biaya peluang sebuah barang adalah harganya dibagi harga barang lain.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/biaya-peluang',
  },
  {
    term: 'Garis anggaran',
    category: 'pengantar-ekonomi',
    aliases: ['Budget constraint', 'Kemiringan'],
    definition:
      'Gambaran semua kombinasi dua barang yang bisa dibeli dengan uang tertentu pada harga tertentu. Untuk Dimas persamaannya `90.000 = 18.000 × K + 4.500 × T`. Kemiringannya, yaitu harga barang di sumbu datar dibagi harga barang di sumbu tegak, sama dengan biaya peluang barang di sumbu datar. Saat harga tiket naik ke Rp6.000, garisnya berputar dan biaya peluang satu kopi turun menjadi 3 tiket.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/biaya-peluang',
  },
  {
    term: 'Analisis marginal',
    category: 'pengantar-ekonomi',
    aliases: ['Marginal', 'Manfaat marginal', 'Biaya marginal', 'Marginal analysis'],
    definition:
      'Cara memutuskan dengan membandingkan manfaat dan biaya dari satu langkah tambahan, bukan dari semua atau tidak sama sekali. Marginal di sini berarti tambahan satu unit, bukan pinggiran. Jam buka tambahan pertama Kopi Pagi memberi pendapatan tambahan Rp200.000 dengan biaya tambahan Rp185.000, jadi jam itu layak dibuka.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/berpikir-di-margin',
  },
  {
    term: 'Sunk cost',
    category: 'pengantar-ekonomi',
    aliases: ['Biaya tertanam'],
    definition:
      'Biaya yang sudah dikeluarkan dan tidak bisa diambil kembali, apa pun keputusan berikutnya, sehingga tidak boleh ikut menentukan keputusan. Bu Rina sudah menghabiskan Rp8.000.000 untuk menu Kopi Pandan. Yang menentukan apakah menu itu diteruskan adalah pendapatan Rp1.500.000 sebulan lawan biaya Rp2.100.000 sebulan, bukan uang yang sudah terlanjur keluar.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/berpikir-di-margin',
  },
  {
    term: 'Utilitas marginal yang menurun',
    category: 'pengantar-ekonomi',
    aliases: ['Law of diminishing marginal utility', 'Utilitas', 'Utility'],
    definition:
      'Pola bahwa semakin banyak seseorang memakai satu barang, semakin kecil tambahan kepuasan dari setiap unit berikutnya. Kepuasan Dimas dari gelas kopi pertama pagi hari jauh lebih besar daripada dari gelas ketiganya. Utilitas, yaitu kepuasan dari memakai barang, bersifat subjektif tetapi tetap nyata.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/berpikir-di-margin',
  },
  {
    term: 'Tarif marginal',
    category: 'pengantar-ekonomi',
    aliases: ['Tarif rata-rata', 'Penghasilan Kena Pajak', 'PKP'],
    definition:
      'Tarif yang dikenakan pada rupiah tambahan dari penghasilan, berbeda dari tarif rata-rata, yaitu seluruh pajak dibagi seluruh penghasilan kena pajak. Penghasilan kena pajak Rp70.000.000 setahun punya tarif marginal 15 persen, tetapi tarif rata-ratanya hanya 6,43 persen, karena lapisan pertamanya dikenai tarif yang lebih rendah. Lapisan dan tarifnya diatur Pasal 17 UU Pajak Penghasilan sebagaimana diubah UU Nomor 7 Tahun 2021.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/berpikir-di-margin',
  },
  {
    term: 'Insentif',
    category: 'pengantar-ekonomi',
    aliases: ['Disinsentif', 'Incentive'],
    definition:
      'Imbalan atau beban yang membuat sebuah pilihan lebih menarik atau kurang menarik, sehingga orang cenderung mengubah perilakunya. Bonus hanya salah satu bentuknya. Disinsentif adalah insentif yang membuat pilihan kurang menarik, seperti denda, pajak tambahan, atau antrean panjang. Insentif juga bisa membelokkan perilaku ke arah yang tidak dibayangkan pembuat aturannya.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/insentif',
  },
  {
    term: 'Cukai',
    category: 'pengantar-ekonomi',
    aliases: ['Harga jual eceran', 'HJE', 'Barang kena cukai'],
    definition:
      'Pungutan negara atas barang yang menurut Pasal 2 UU Nomor 39 Tahun 2007 antara lain konsumsinya perlu dikendalikan atau pemakaiannya dapat menimbulkan dampak negatif. Tarifnya ditulis per batang, misalnya Rp1.231 untuk sigaret kretek mesin golongan I pada 2024 dan 2025. Harga jual eceran di pita cukai adalah dasar penghitungan cukai, bukan harga di warung.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/insentif',
  },
  {
    term: 'Moral hazard',
    category: 'pengantar-ekonomi',
    definition:
      'Kecenderungan menjadi kurang berhati-hati setelah risikonya ditanggung pihak lain. Kata moral di sini tidak menuduh orangnya jahat. Penjelasan Hadiah Nobel Ekonomi 2016 memakai contoh asuransi kendaraan, dan itulah alasan polis biasanya tidak mengganti seluruh kerugian.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/insentif',
  },
  {
    term: 'Ceteris paribus',
    category: 'pengantar-ekonomi',
    aliases: ['Hal lain tetap sama', 'Asumsi'],
    definition:
      'Frasa Latin yang berarti hal lain tetap sama, dibaca keteris paribus. Setiap kurva permintaan dan penawaran dibangun di atas asumsi ini, sehingga ramalan bahwa harga yang naik menurunkan jumlah yang dibeli hanya berlaku bila faktor lain tidak ikut berubah. Ekonom memakainya apa adanya, termasuk dalam buku berbahasa Indonesia.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/model-dan-ceteris-paribus',
  },
  {
    term: 'Diagram aliran melingkar',
    category: 'pengantar-ekonomi',
    aliases: ['Circular flow diagram', 'Rumah tangga', 'Perusahaan'],
    definition:
      'Model perekonomian berisi rumah tangga dan perusahaan yang bertemu di pasar barang dan jasa serta di pasar faktor produksi. Barang dan tenaga kerja mengalir ke satu arah, uang mengalir ke arah sebaliknya. Satu orang bisa berperan sebagai keduanya, misalnya Bu Rina yang menjadi rumah tangga saat berbelanja dan menjadi perusahaan saat menjalankan kedainya.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/model-dan-ceteris-paribus',
  },
  {
    term: 'Korelasi dan kausalitas',
    category: 'pengantar-ekonomi',
    aliases: ['Correlation', 'Causation'],
    definition:
      'Korelasi berarti dua hal cenderung bergerak bersama, kausalitas berarti satu hal benar-benar menyebabkan yang lain. Penjualan es kopi dan penjualan kipas angin sama-sama naik di musim panas, padahal es kopi tidak menyebabkan orang membeli kipas angin. Keduanya digerakkan hal ketiga, yaitu cuaca.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/model-dan-ceteris-paribus',
  },
  {
    term: 'Pernyataan positif dan normatif',
    category: 'pengantar-ekonomi',
    aliases: ['Positive statement', 'Normative statement'],
    definition:
      'Pernyataan positif menggambarkan dunia apa adanya dan bisa diuji benar atau salahnya, sedangkan pernyataan normatif menyatakan bagaimana dunia seharusnya, berdasarkan nilai. Kata positif tidak berarti benar. Pernyataan bahwa TPT Agustus 2026 sebesar 6 persen tetap pernyataan positif walaupun salah, karena rilis BPS menyebut 4,75 persen dan pernyataan itu bisa diperiksa.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/positif-normatif-mikro-makro',
  },
  {
    term: 'Mikroekonomi dan makroekonomi',
    category: 'pengantar-ekonomi',
    aliases: ['Mikroekonomi', 'Makroekonomi', 'Kebijakan moneter', 'Kebijakan fiskal'],
    definition:
      'Mikroekonomi memusatkan perhatian pada pelaku satu per satu, seperti rumah tangga, pekerja, dan perusahaan. Makroekonomi melihat perekonomian secara keseluruhan, seperti pertumbuhan produksi, pengangguran, kenaikan harga umum, anggaran negara, serta ekspor dan impor. Yang kecil dan besar adalah sudut pandangnya, bukan pentingnya.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/positif-normatif-mikro-makro',
  },
  {
    term: 'Poin persentase',
    category: 'pengantar-ekonomi',
    aliases: ['Persen poin', 'Basis poin', 'bps', 'Percentage point'],
    definition:
      'Satuan untuk selisih dua angka yang sama-sama berbentuk persen. Suku bunga dari 6 persen ke 6,5 persen naik 0,5 poin persentase, padahal sebagai persen perubahan kenaikannya 8,33 persen. Basis poin adalah seperseratus poin persentase, sehingga naik 25 bps berarti naik 0,25 poin persentase.',
    lesson: 'pengantar-ekonomi/berpikir-seperti-ekonom/positif-normatif-mikro-makro',
  },
  {
    term: 'Kurva kemungkinan produksi',
    category: 'pengantar-ekonomi',
    aliases: ['PPF', 'Production possibilities frontier', 'Batas kemungkinan produksi'],
    definition:
      'Gambar semua kombinasi terbanyak dua barang yang bisa dihasilkan dengan sumber daya dan teknologi yang ada. Untuk Kopi Pagi dalam satu jam, kombinasinya bergerak dari 100 gelas tanpa roti sampai 60 porsi roti tanpa gelas. Titik di dalam kurva bisa dibuat tetapi boros, sedangkan titik di luar kurva tidak bisa dibuat dengan sumber daya yang ada.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/kurva-kemungkinan-produksi',
  },
  {
    term: 'Hukum biaya peluang yang meningkat',
    category: 'pengantar-ekonomi',
    aliases: ['Law of increasing opportunity cost'],
    definition:
      'Pola bahwa semakin banyak sebuah barang diproduksi, semakin besar biaya peluang untuk menambah satu unit lagi, karena sumber daya tidak sama cocoknya untuk semua pekerjaan. Di Kopi Pagi, biaya peluang satu porsi roti naik dari 0,25 gelas pada langkah pertama sampai 8,75 gelas pada langkah terakhir. Itulah sebabnya kurvanya melengkung keluar.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/kurva-kemungkinan-produksi',
  },
  {
    term: 'Efisiensi produktif dan alokatif',
    category: 'pengantar-ekonomi',
    aliases: [
      'Efisiensi produktif',
      'Efisiensi alokatif',
      'Productive efficiency',
      'Allocative efficiency',
    ],
    definition:
      'Efisiensi produktif berarti tidak mungkin menambah satu barang tanpa mengurangi barang lain, yaitu semua titik di atas kurva kemungkinan produksi. Efisiensi alokatif berarti dari titik-titik itu dipilih kombinasi yang paling diinginkan masyarakat. Titik C Kopi Pagi, 36 roti dan 85 gelas, efisien secara produktif, sedangkan titik R dengan 36 roti dan 65 gelas tidak, karena 20 gelas bisa ditambah tanpa mengurangi roti.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/kurva-kemungkinan-produksi',
  },
  {
    term: 'Spesialisasi',
    category: 'pengantar-ekonomi',
    aliases: ['Pembagian kerja', 'Division of labor', 'Skala ekonomi', 'Economies of scale'],
    definition:
      'Memusatkan diri pada satu jenis pekerjaan atau barang, berlaku untuk orang, usaha, sampai negara. Pembagian kerja memecah pekerjaan menjadi tugas yang dikerjakan orang berbeda, seperti kasir, barista, dan pengantar di Kopi Pagi. Skala ekonomi adalah biaya rata-rata per unit yang turun saat jumlah produksi naik.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/spesialisasi',
  },
  {
    term: 'Keunggulan absolut',
    category: 'pengantar-ekonomi',
    aliases: ['Absolute advantage'],
    definition:
      'Kemampuan menghasilkan lebih banyak barang dengan sumber daya yang sama. Dalam satu jam Bu Rina bisa membuat 30 gelas atau 60 catatan, sedangkan Dimas 20 gelas atau 20 catatan, sehingga Bu Rina unggul secara absolut dalam keduanya. Keunggulan absolut tidak menentukan siapa sebaiknya mengerjakan apa. Yang menentukan adalah keunggulan komparatif.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/keunggulan-absolut-dan-komparatif',
  },
  {
    term: 'Keunggulan komparatif',
    category: 'pengantar-ekonomi',
    aliases: ['Comparative advantage', 'David Ricardo'],
    definition:
      'Kemampuan menghasilkan sebuah barang dengan biaya peluang lebih rendah daripada pihak lain. Satu gelas racikan Dimas hanya mengorbankan satu catatan, sedangkan satu gelas racikan Bu Rina mengorbankan dua catatan, sehingga Dimas sebaiknya meracik walaupun Bu Rina lebih cepat dalam keduanya. David Ricardo menulis gagasan ini pada 1817.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/keunggulan-absolut-dan-komparatif',
  },
  {
    term: 'Keuntungan dari perdagangan',
    category: 'pengantar-ekonomi',
    aliases: ['Gains from trade', 'Harga tukar', 'Terms of trade'],
    definition:
      'Tambahan barang yang dinikmati dua pihak karena masing-masing berspesialisasi lalu berdagang, dibanding membuat semuanya sendiri. Kopi Pagi mendapat 5 gelas dan 10 catatan lebih banyak setelah pekerjaan dibagi menurut keunggulan komparatif. Perdagangan menguntungkan kedua pihak hanya bila harga tukarnya berada di antara biaya peluang keduanya.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/perdagangan-saling-menguntungkan',
  },
  {
    term: 'Neraca perdagangan',
    category: 'pengantar-ekonomi',
    aliases: ['Ekspor', 'Impor', 'Migas dan nonmigas', 'Surplus perdagangan'],
    definition:
      'Selisih nilai ekspor dan impor barang dalam satu periode, disebut surplus bila ekspor lebih besar dan defisit bila impor lebih besar. Menurut BPS, neraca perdagangan Indonesia Januari sampai September 2026 surplus 10,61 miliar dolar AS, dengan sektor nonmigas surplus 34,21 miliar dolar AS dan sektor migas defisit 23,60 miliar dolar AS.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/perdagangan-saling-menguntungkan',
  },
  {
    term: 'Sistem ekonomi',
    category: 'pengantar-ekonomi',
    aliases: ['Ekonomi pasar', 'Ekonomi komando', 'Ekonomi campuran', 'Market economy'],
    definition:
      'Cara sebuah masyarakat mengatur keputusan tentang barang apa yang dibuat, berapa banyak, dengan cara apa, dan siapa yang mengerjakannya. Ekonomi pasar menyerahkan keputusan itu kepada banyak pembeli dan penjual, ekonomi komando kepada pemerintah. Kebanyakan perekonomian nyata adalah ekonomi campuran yang hanya berbeda seberapa jauh posisinya ke arah pasar atau ke arah komando.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/sistem-ekonomi-dunia',
  },
  {
    term: 'Pasal 33 UUD 1945',
    category: 'pengantar-ekonomi',
    aliases: [
      'Demokrasi ekonomi',
      'Dikuasai oleh negara',
      'Asas kekeluargaan',
      'Hajat hidup orang banyak',
    ],
    definition:
      'Pasal dasar susunan perekonomian Indonesia. Ayat (1) menyusun perekonomian sebagai usaha bersama berdasar atas asas kekeluargaan. Ayat (2) dan (3) menyebut cabang produksi penting serta bumi, air, dan kekayaan alam dikuasai oleh negara, yang ditafsirkan Mahkamah Konstitusi sebagai penguasaan dalam arti luas. Ayat (4) tentang demokrasi ekonomi dan ayat (5) ditambahkan Perubahan Keempat pada 10 Agustus 2002.',
    lesson: 'pengantar-ekonomi/pilihan-produksi-pertukaran/sistem-ekonomi-indonesia',
  },
  {
    term: 'Permintaan',
    category: 'pengantar-ekonomi',
    aliases: ['Demand', 'Jumlah yang diminta', 'Hukum permintaan', 'Kurva permintaan'],
    definition:
      'Hubungan antara harga dan jumlah yang mau dan mampu dibeli pada setiap harga, bukan satu angka. Jumlah yang diminta adalah satu titik di hubungan itu. Di pasar ilustrasi kopi susu, `Qd = 1.120 - 40P` memberi 400 gelas pada Rp18.000. Hukum permintaan menyatakan bahwa harga yang naik hampir selalu menurunkan jumlah yang diminta, ceteris paribus.',
    lesson: 'pengantar-ekonomi/permintaan-dan-penawaran/permintaan',
  },
  {
    term: 'Pergeseran permintaan',
    category: 'pengantar-ekonomi',
    aliases: ['Shift in demand', 'Barang substitusi', 'Barang komplemen', 'Harapan'],
    definition:
      'Perubahan jumlah yang diminta pada setiap harga karena faktor selain harga barang itu berubah, terlihat sebagai kurva yang berpindah. Pada awal semester permintaan kopi susu naik dari `Qd = 1.120 - 40P` menjadi `Qd = 1.200 - 40P`, sehingga pada Rp18.000 jumlahnya naik dari 400 menjadi 480 gelas. Penggesernya antara lain pendapatan, harga substitusi dan komplemen, selera, penduduk, dan harapan.',
    lesson: 'pengantar-ekonomi/permintaan-dan-penawaran/penggeser-permintaan',
  },
  {
    term: 'Penawaran',
    category: 'pengantar-ekonomi',
    aliases: ['Supply', 'Jumlah yang ditawarkan', 'Hukum penawaran', 'Kurva penawaran'],
    definition:
      'Hubungan antara harga dan jumlah yang mau dijual pada setiap harga. Di pasar ilustrasi kopi susu, `Qs = 40P - 320` memberi 400 gelas pada Rp18.000, dan tidak ada yang mau menjual pada Rp8.000. Hukum penawaran menyatakan bahwa harga yang naik hampir selalu menaikkan jumlah yang ditawarkan, ceteris paribus.',
    lesson: 'pengantar-ekonomi/permintaan-dan-penawaran/penawaran',
  },
  {
    term: 'Pergeseran penawaran',
    category: 'pengantar-ekonomi',
    aliases: ['Shift in supply', 'Input'],
    definition:
      'Perubahan jumlah yang ditawarkan pada setiap harga, misalnya karena harga input, teknologi, atau cuaca berubah. Setelah harga susu naik, penawaran kopi susu berubah dari `Qs = 40P - 320` menjadi `Qs = 40P - 400`, sehingga pada Rp18.000 jumlah yang ditawarkan turun dari 400 menjadi 320 gelas.',
    lesson: 'pengantar-ekonomi/permintaan-dan-penawaran/penggeser-penawaran',
  },
  {
    term: 'Keseimbangan',
    category: 'pengantar-ekonomi',
    aliases: ['Equilibrium', 'Kekurangan', 'Shortage', 'Excess supply'],
    definition:
      'Titik ketika jumlah yang diminta sama dengan jumlah yang ditawarkan. Pasar kopi susu seimbang pada Rp18.000 dan 400 gelas. Di atas harga itu terjadi surplus, misalnya 240 gelas pada Rp21.000, dan di bawahnya terjadi kekurangan, misalnya 240 gelas pada Rp15.000. Surplus pasar ini berbeda dari surplus konsumen dan surplus produsen di Bab 5.',
    lesson: 'pengantar-ekonomi/permintaan-dan-penawaran/keseimbangan',
  },
  {
    term: 'Proses empat langkah',
    category: 'pengantar-ekonomi',
    aliases: ['Four-step process', 'Pergeseran ganda', 'Keseimbangan baru'],
    definition:
      'Cara menganalisis akibat sebuah kejadian. Gambar keadaan awal, tentukan kurva yang terkena, tentukan arah pergeserannya, lalu bandingkan keseimbangan lama dan baru. Saat permintaan dan penawaran bergeser bersamaan, arah salah satu dari harga atau jumlah selalu pasti, sedangkan yang lain bergantung pada pergeseran mana yang lebih besar.',
    lesson: 'pengantar-ekonomi/permintaan-dan-penawaran/perubahan-keseimbangan',
  },
  {
    term: 'Elastisitas harga permintaan',
    category: 'pengantar-ekonomi',
    aliases: [
      'Price elasticity of demand',
      'Metode titik tengah',
      'Midpoint method',
      'Nilai mutlak',
    ],
    definition:
      'Persen perubahan jumlah yang diminta dibagi persen perubahan harga, dihitung dengan metode titik tengah supaya hasilnya sama untuk kenaikan maupun penurunan harga. Kopi susu dari Rp18.000 ke Rp20.000 memberi 22,22 persen dibagi 10,53 persen, yaitu 2,11. Hasilnya selalu negatif dan ditulis sebagai nilai mutlak.',
    lesson: 'pengantar-ekonomi/elastisitas/elastisitas-harga-permintaan',
  },
  {
    term: 'Elastis dan inelastis',
    category: 'pengantar-ekonomi',
    aliases: ['Elastis', 'Inelastis', 'Uniter', 'Elastic', 'Inelastic', 'Unitary elasticity'],
    definition:
      'Permintaan elastis bila elastisitasnya lebih dari 1, inelastis bila kurang dari 1, dan uniter bila tepat 1. Pada garis permintaan lurus kemiringannya tetap tetapi elastisitasnya berubah, dari 2,11 di bagian atas sampai 0,47 di bagian bawah. Inelastis tidak berarti tidak berubah. Rokok kretek dengan elastisitas sekitar 0,52 tetap turun sekitar 5,2 persen saat harganya naik 10 persen.',
    lesson: 'pengantar-ekonomi/elastisitas/elastisitas-harga-permintaan',
  },
  {
    term: 'Pendapatan total',
    category: 'pengantar-ekonomi',
    aliases: ['Total revenue', 'Efek harga', 'Efek jumlah'],
    definition:
      'Harga dikali jumlah yang terjual. Saat permintaan elastis, harga yang naik menurunkan pendapatan total, dan saat inelastis menaikkannya. Di pasar kopi susu pendapatan total memuncak Rp7.840.000 pada Rp14.000, titik dengan elastisitas tepat 1. Panen raya menurunkan pendapatan petani sebagai kelompok hanya bila permintaan berasnya inelastis.',
    lesson: 'pengantar-ekonomi/elastisitas/elastisitas-dan-pendapatan-total',
  },
  {
    term: 'Elastisitas penawaran',
    category: 'pengantar-ekonomi',
    aliases: ['Price elasticity of supply', 'Jangka pendek', 'Jangka panjang'],
    definition:
      'Persen perubahan jumlah yang ditawarkan dibagi persen perubahan harga, dan waktu adalah penentu terpentingnya. Penawaran kopi susu dari Rp18.000 ke Rp20.000 berelastisitas 1,73 bila penjual punya waktu, tetapi hanya 0,46 dalam sehari. Produksi padi April 2025 sebanyak 9.089.488 ton GKG, lebih dari empat kali Januari, karena mengikuti kalender tanam, bukan harga.',
    lesson: 'pengantar-ekonomi/elastisitas/elastisitas-penawaran',
  },
  {
    term: 'Elastisitas pendapatan',
    category: 'pengantar-ekonomi',
    aliases: ['Income elasticity of demand', 'Barang kebutuhan', 'Barang mewah', 'Hukum Engel'],
    definition:
      'Persen perubahan jumlah yang diminta dibagi persen perubahan pendapatan, dengan harga tetap. Negatif berarti barang inferior, antara 0 dan 1 barang kebutuhan, lebih dari 1 barang mewah. Hukum Engel terlihat di tabel BPS perkotaan 2025, porsi belanja makanan turun dari 66,83 persen di golongan pengeluaran terbawah yang terisi ke 40,57 persen di golongan teratas.',
    lesson: 'pengantar-ekonomi/elastisitas/elastisitas-pendapatan-dan-silang',
  },
  {
    term: 'Elastisitas silang',
    category: 'pengantar-ekonomi',
    aliases: ['Cross-price elasticity of demand', 'Barang pengganti', 'Barang pelengkap'],
    definition:
      'Persen perubahan jumlah yang diminta sebuah barang dibagi persen perubahan harga barang lain. Hasilnya positif untuk barang pengganti, seperti teh manis dan kopi susu dengan 0,33, dan negatif untuk barang pelengkap, seperti kopi susu dan roti bakar dengan minus 0,79. Tandanya tidak dibuang, karena tanda itulah informasinya.',
    lesson: 'pengantar-ekonomi/elastisitas/elastisitas-pendapatan-dan-silang',
  },
  {
    term: 'Beban pajak',
    category: 'pengantar-ekonomi',
    aliases: ['Tax incidence', 'Statutory incidence', 'Pajak per unit'],
    definition:
      'Pembagian beban pajak yang sebenarnya antara pembeli dan penjual, dilihat dari perubahan harga yang dibayar pembeli dan harga yang diterima penjual. Pihak yang kurang elastis menanggung bagian lebih besar. Dengan pajak Rp2.000 per gelas, pembeli menanggung 80 persen bila permintaannya kurang peka dan 25 persen bila peka. Siapa yang menyetor ke negara tidak menentukan siapa yang menanggung.',
    lesson: 'pengantar-ekonomi/elastisitas/siapa-yang-menanggung-pajak',
  },
  {
    term: 'Surplus konsumen',
    category: 'pengantar-ekonomi',
    aliases: ['Consumer surplus', 'Kesediaan membayar', 'Willingness to pay'],
    definition:
      'Selisih antara kesediaan membayar dan harga yang benar-benar dibayar, dijumlahkan untuk semua pembeli dan digambar sebagai segitiga di bawah permintaan dan di atas harga. Dimas rela membayar Rp22.000 dan membayar Rp18.000, sehingga surplusnya Rp4.000. Seluruh pembeli kopi susu mendapat Rp2.000.000 sehari.',
    lesson: 'pengantar-ekonomi/campur-tangan-pemerintah/surplus-konsumen-dan-produsen',
  },
  {
    term: 'Surplus produsen',
    category: 'pengantar-ekonomi',
    aliases: ['Producer surplus', 'Surplus total', 'Efisien'],
    definition:
      'Selisih antara harga yang diterima penjual dan harga terendah yang masih mau mereka terima, digambar sebagai segitiga di atas penawaran dan di bawah harga. Di pasar kopi susu besarnya Rp2.000.000 sehari, sehingga surplus totalnya Rp4.000.000. Keseimbangan memberi surplus total terbesar, dan keadaan itu disebut efisien.',
    lesson: 'pengantar-ekonomi/campur-tangan-pemerintah/surplus-konsumen-dan-produsen',
  },
  {
    term: 'Deadweight loss',
    category: 'pengantar-ekonomi',
    aliases: ['Beban berlebih', 'Excess burden'],
    definition:
      'Surplus total yang hilang karena jumlah yang terjual menjauh dari keseimbangan dan tidak menjadi milik siapa pun. Pajak Rp2.000 per gelas membuat pembeli dan penjual kehilangan Rp760.000, sedangkan pemerintah menerima Rp720.000, sehingga deadweight loss-nya Rp40.000. Pajak dua kali lipat membuatnya empat kali lipat, yaitu Rp160.000.',
    lesson: 'pengantar-ekonomi/campur-tangan-pemerintah/pajak-dan-deadweight-loss',
  },
  {
    term: 'Harga maksimum',
    category: 'pengantar-ekonomi',
    aliases: ['Price ceiling', 'Harga eceran tertinggi', 'HET'],
    definition:
      'Batas harga tertinggi yang ditetapkan pemerintah, yang mengikat hanya bila letaknya di bawah keseimbangan, dan saat mengikat menimbulkan kekurangan. Batas Rp16.000 di pasar kopi susu menimbulkan kekurangan 160 gelas dan deadweight loss Rp160.000. HET beras adalah harga maksimum di tingkat konsumen, misalnya Rp12.500 per kg untuk beras medium di Jawa, Lampung, dan Sumatera Selatan dalam Peraturan Badan Pangan Nasional Nomor 5 Tahun 2024.',
    lesson: 'pengantar-ekonomi/campur-tangan-pemerintah/harga-maksimum',
  },
  {
    term: 'Harga minimum',
    category: 'pengantar-ekonomi',
    aliases: ['Price floor', 'Harga pembelian pemerintah', 'HPP', 'Upah minimum'],
    definition:
      'Batas harga terendah yang mengikat hanya bila letaknya di atas keseimbangan, dan saat mengikat menimbulkan kelebihan penawaran. Untuk hasil pertanian biasanya dijaga dengan pembelian pemerintah, seperti HPP gabah kering panen Rp6.500 per kg di tingkat petani menurut Keputusan Kepala Badan Pangan Nasional Nomor 14 Tahun 2025. Upah minimum adalah harga minimum di pasar tenaga kerja.',
    lesson: 'pengantar-ekonomi/campur-tangan-pemerintah/harga-minimum',
  },
  {
    term: 'Subsidi per unit',
    category: 'pengantar-ekonomi',
    aliases: ['Subsidi harga', 'Bantuan langsung', 'Per-unit subsidy'],
    definition:
      'Pembayaran pemerintah dengan jumlah tetap untuk setiap unit yang terjual, yang menggeser penawaran ke bawah. Biayanya selalu lebih besar daripada tambahan surplus, misalnya Rp880.000 untuk tambahan surplus Rp840.000 di pasar kopi susu. Subsidi harga paling banyak dinikmati yang membeli paling banyak. Pada 3 September 2022 harga Pertalite disesuaikan dari Rp7.650 ke Rp10.000 per liter.',
    lesson: 'pengantar-ekonomi/campur-tangan-pemerintah/subsidi-bbm',
  },
  /* Mikroekonomi (plans/jalur-ekonomi/). Same rules as Pengantar Ekonomi above: every number in a
     definition appears in the lesson the entry points to, checked by hitung/ringkasan.py, and terms
     already defined for Pengantar Ekonomi (Deadweight loss, Moral hazard, Surplus konsumen) are not
     repeated here. */
  {
    term: 'Utilitas marginal per rupiah',
    category: 'mikroekonomi',
    aliases: ['Pilihan optimal', 'Consumer equilibrium', 'Marginal utility per rupiah'],
    definition:
      'Utilitas marginal dibagi harga, yaitu tambahan kepuasan dari setiap rupiah yang dibelanjakan untuk unit berikutnya. Gelas pertama kopi susu memberi 180 util seharga Rp18.000, yaitu 10 util per ribu rupiah. Pada pilihan optimal, utilitas marginal per rupiah dari unit terakhir setiap barang sama besar, misalnya gelas ketiga dan tiket kedelapan Dimas sama-sama 4 util per ribu rupiah. Untuk barang yang dibeli per satuan utuh, aturan ini menjadi pemandu, dan pilihan terbaiknya dicek dengan membandingkan kombinasi.',
    lesson: 'mikroekonomi/pilihan-konsumen/memilih-dengan-anggaran',
  },
  {
    term: 'Efek substitusi dan efek pendapatan',
    category: 'mikroekonomi',
    aliases: ['Substitution effect', 'Income effect', 'Harga relatif', 'Daya beli'],
    definition:
      'Dua perubahan yang terjadi sekaligus saat harga sebuah barang naik. Efek substitusi muncul karena harga relatif berubah, misalnya kopi susu Rp22.500 setara 5 tiket bus, bukan 4 tiket seperti pada Rp18.000, sehingga pembeli beralih ke barang yang relatif lebih murah. Efek pendapatan muncul karena daya beli turun walaupun uang yang dipegang tetap. Untuk barang normal kedua efek searah, sehingga kurva permintaannya menurun.',
    lesson: 'mikroekonomi/pilihan-konsumen/efek-substitusi-dan-pendapatan',
  },
  {
    term: 'Barang Giffen',
    category: 'mikroekonomi',
    aliases: ['Giffen good'],
    definition:
      'Barang inferior yang efek pendapatannya begitu kuat sampai jumlah yang dibeli naik ketika harganya naik. Contohnya bahan makanan paling murah yang menghabiskan sebagian besar anggaran keluarga yang sangat miskin, sehingga kenaikan harganya memaksa keluarga itu melepas makanan lain yang lebih mahal. Buku teks membahasnya sebagai kemungkinan teoretis yang jarang, bukan pola yang biasa.',
    lesson: 'mikroekonomi/pilihan-konsumen/efek-substitusi-dan-pendapatan',
  },
  {
    term: 'Penjumlahan mendatar',
    category: 'mikroekonomi',
    aliases: ['Permintaan pasar', 'Permintaan individu', 'Horizontal summation'],
    definition:
      'Cara membuat kurva permintaan pasar, yaitu menjumlahkan jumlah yang dibeli semua orang pada harga yang sama. Disebut mendatar karena yang dijumlahkan adalah angka di sumbu datar, bukan harga di sumbu tegak. Permintaan satu orang untuk barang yang dibeli per satuan utuh berbentuk tangga, tetapi dengan ribuan pembeli yang tangganya tersebar di banyak harga, permintaan pasar menjadi hampir mulus, sehingga garis lurus menjadi penyederhanaan yang wajar.',
    lesson: 'mikroekonomi/pilihan-konsumen/dari-pilihan-ke-permintaan',
  },
  {
    term: 'Ekonomi perilaku',
    category: 'mikroekonomi',
    aliases: ['Behavioral economics', 'Rasionalitas terbatas', 'Richard Thaler'],
    definition:
      'Cabang ilmu ekonomi yang memasukkan temuan psikologi tentang cara manusia sungguhan mengambil keputusan. Richard Thaler, penerima Nobel Ekonomi 2017, menunjukkan tiga penyimpangan yang sistematis dari model tradisional, yaitu rasionalitas terbatas, rasa keadilan, dan kurangnya kendali diri. Ekonomi perilaku tidak membatalkan model pilihan konsumen, tetapi menunjukkan kapan model itu meleset dari perilaku sungguhan.',
    lesson: 'mikroekonomi/pilihan-konsumen/ekonomi-perilaku',
  },
  {
    term: 'Mental accounting',
    category: 'mikroekonomi',
    aliases: ['Titik acuan', 'Reference point'],
    definition:
      'Teori Thaler bahwa orang mengatur keuangannya dalam akun-akun terpisah di kepala, lalu memutuskan menurut akibatnya pada setiap akun, bukan pada seluruh hartanya, seperti amplop kopi dan amplop bus Dimas. Titik acuan termasuk di dalamnya. Pembeli dalam contoh Komite Nobel mau pindah toko untuk hemat 100 krona pada jam seharga 1.000 krona, tetapi tidak pada jam seharga 10.000 krona, karena yang ia nilai persen penghematannya.',
    lesson: 'mikroekonomi/pilihan-konsumen/ekonomi-perilaku',
  },
  {
    term: 'Endowment effect',
    category: 'mikroekonomi',
    aliases: ['Loss aversion'],
    definition:
      'Kecenderungan meminta harga lebih tinggi untuk menjual barang yang sudah dimiliki daripada harga yang rela dibayar untuk membeli barang yang sama. Thaler menjelaskannya dengan loss aversion, yaitu rasa rugi yang terasa lebih kuat daripada rasa untung yang sama besar. Contoh terkenalnya percobaan mug tahun 1990.',
    lesson: 'mikroekonomi/pilihan-konsumen/ekonomi-perilaku',
  },
  {
    term: 'Nudge',
    category: 'mikroekonomi',
    aliases: ['Pilihan bawaan', 'Default option', 'Save More Tomorrow'],
    definition:
      'Dorongan halus yang mengarahkan pilihan tanpa melarang apa pun. Alat paling sederhananya pilihan bawaan, yaitu hasil yang terjadi bila orang tidak aktif memilih, seperti program menabung Save More Tomorrow yang berjalan otomatis kecuali pesertanya memilih keluar. Kebebasan memilih tetap terjaga karena peserta bebas keluar kapan saja.',
    lesson: 'mikroekonomi/pilihan-konsumen/ekonomi-perilaku',
  },
  {
    term: 'Laba ekonomi',
    category: 'mikroekonomi',
    aliases: ['Laba akuntansi', 'Laba normal', 'Economic profit', 'Accounting profit'],
    definition:
      'Pendapatan dikurangi biaya eksplisit dan biaya implisit, sedangkan laba akuntansi hanya mengurangkan biaya eksplisit. Gerai Bu Rina berpendapatan Rp108.000.000 dengan biaya eksplisit Rp88.500.000, sehingga laba akuntansinya Rp19.500.000, dan setelah dikurangi biaya implisit Rp10.500.000 laba ekonominya Rp9.000.000. Laba ekonomi nol disebut laba normal, artinya usaha itu sama baiknya dengan pilihan terbaik lain pemiliknya.',
    lesson: 'mikroekonomi/produksi-dan-biaya/biaya-dan-laba-ekonomi',
  },
  {
    term: 'Biaya implisit',
    category: 'mikroekonomi',
    aliases: ['Biaya eksplisit', 'Implicit cost', 'Explicit cost'],
    definition:
      'Biaya peluang dari sumber daya milik pemilik sendiri yang dipakai usaha, tanpa ada uang yang berpindah tangan. Contohnya gaji Rp10.000.000 sebulan yang dilepas Bu Rina karena mengurus gerai, dan bunga deposito yang hilang karena modalnya dibelikan peralatan. Biaya ini tidak tercatat di laporan keuangan, sehingga laba akuntansi lebih besar daripada laba ekonomi selama ada biaya implisit.',
    lesson: 'mikroekonomi/produksi-dan-biaya/biaya-dan-laba-ekonomi',
  },
  {
    term: 'Hukum hasil yang semakin berkurang',
    category: 'mikroekonomi',
    aliases: ['Produk marginal', 'Law of diminishing marginal returns', 'Marginal product'],
    definition:
      'Pola bahwa bila satu input terus ditambah sementara input lain tetap, suatu saat produk marginal input itu menurun. Produk marginal adalah tambahan output dari satu tambahan input, misalnya barista ketiga menaikkan produksi dari 100 ke 150 gelas, jadi produk marginalnya 50 gelas. Karena semua barista berbagi satu mesin, produk marginalnya turun dari 60 ke 50, 30, lalu 20 gelas. Hukum ini berlaku dalam jangka pendek, ketika ada input yang tetap.',
    lesson: 'mikroekonomi/produksi-dan-biaya/produksi-jangka-pendek',
  },
  {
    term: 'Biaya marginal',
    category: 'mikroekonomi',
    aliases: ['Marginal cost', 'MC'],
    definition:
      'Tambahan biaya total untuk menghasilkan satu unit tambahan. Barista ketiga menambah biaya Rp580.000 dan menambah 50 gelas, jadi biaya marginalnya Rp11.600 per gelas. Biaya marginal naik ketika produk marginal turun, karena setiap tambahan upah menghasilkan lebih sedikit gelas, dan kurva biaya marginal memotong kurva biaya total rata-rata di titik terendahnya.',
    lesson: 'mikroekonomi/produksi-dan-biaya/biaya-jangka-pendek',
  },
  {
    term: 'Biaya total rata-rata',
    category: 'mikroekonomi',
    aliases: ['ATC', 'AFC', 'AVC', 'Biaya per unit', 'Average total cost'],
    definition:
      'Biaya total dibagi jumlah produksi, sama dengan biaya tetap rata-rata ditambah biaya variabel rata-rata, dan sehari-hari disebut biaya per unit. Contohnya Rp2.190.000 dibagi 150 gelas, yaitu Rp14.600 per gelas. Biaya tetap rata-rata selalu turun saat produksi naik karena biaya tetap dibagi ke lebih banyak gelas, sedangkan biaya variabel rata-rata akhirnya naik karena hasil yang semakin berkurang, sehingga kurvanya berbentuk huruf U.',
    lesson: 'mikroekonomi/produksi-dan-biaya/biaya-jangka-pendek',
  },
  {
    term: 'Skala ekonomi',
    category: 'mikroekonomi',
    aliases: ['Disekonomi skala', 'Economies of scale', 'Biaya rata-rata jangka panjang'],
    definition:
      'Keadaan ketika biaya rata-rata jangka panjang turun saat ukuran usaha membesar. Dalam ilustrasi tiga ukuran gerai, biaya per gelas terendah turun dari Rp14.500 di kios satu mesin ke Rp13.100 di kedai dua mesin. Kebalikannya disekonomi skala, ketika ukuran yang lebih besar justru lebih mahal per unit, seperti kedai empat mesin yang butuh manajer dengan biaya terendah Rp14.000 per gelas.',
    lesson: 'mikroekonomi/produksi-dan-biaya/biaya-jangka-panjang',
  },
  {
    term: 'Skala efisien minimum',
    category: 'mikroekonomi',
    aliases: ['Minimum efficient scale'],
    definition:
      'Jumlah produksi terkecil saat biaya rata-rata jangka panjang mencapai titik terendahnya, sekitar 360 gelas sehari dalam ilustrasi tiga ukuran gerai. Ukuran ini menentukan berapa banyak penjual yang bisa bertahan di sebuah pasar. Bila kecil dibandingkan permintaan, banyak penjual bisa hidup berdampingan, dan bila hampir sebesar seluruh permintaan, pasarnya cenderung dilayani sedikit penjual.',
    lesson: 'mikroekonomi/produksi-dan-biaya/biaya-jangka-panjang',
  },
  {
    term: 'Margin kontribusi',
    category: 'mikroekonomi',
    aliases: ['Contribution margin'],
    definition:
      'Harga jual dikurangi biaya variabel rata-rata, yaitu bagian harga setiap unit yang tersisa untuk menutup biaya tetap. Harga Rp18.000 dikurangi biaya variabel rata-rata Rp12.000 pada 180 gelas memberi Rp6.000 per gelas. Selama margin kontribusi positif, setiap gelas tambahan ikut menutup biaya tetap, walaupun usaha secara keseluruhan masih rugi.',
    lesson: 'mikroekonomi/produksi-dan-biaya/praktik-biaya-kopi-pagi',
  },
  {
    term: 'Penerima harga',
    category: 'mikroekonomi',
    aliases: ['Persaingan sempurna', 'Price taker', 'Perfect competition', 'Pendapatan marginal'],
    definition:
      'Penjual yang harus menerima harga pasar karena terlalu kecil untuk memengaruhinya, ciri utama persaingan sempurna dengan banyak penjual barang yang sama dan bebas masuk keluar. Pak Hendra kehilangan semua pembeli saat menaikkan harga ke Rp19.000, karena kios lain menjual kopi yang sama pada harga pasar. Bagi penerima harga, pendapatan marginal sama dengan harga, yaitu Rp18.000 untuk setiap gelas tambahan.',
    lesson: 'mikroekonomi/persaingan-sempurna/ciri-persaingan-sempurna',
  },
  {
    term: 'Aturan harga sama dengan biaya marginal',
    category: 'mikroekonomi',
    aliases: ['Maksimisasi laba', 'Profit maximization'],
    definition:
      'Penerima harga menambah produksi selama biaya marginal unit tambahan tidak melebihi harga, dan berhenti sebelum unit yang biaya marginalnya di atas harga. Pada harga Rp18.000, Pak Hendra mempekerjakan barista kelima yang biaya marginalnya Rp17.000, tetapi tidak barista keenam yang Rp26.000. Dalam kurva yang mulus, produksi berhenti tepat ketika harga sama dengan biaya marginal.',
    lesson: 'mikroekonomi/persaingan-sempurna/laba-maksimum',
  },
  {
    term: 'Titik impas',
    category: 'mikroekonomi',
    aliases: ['Break-even point'],
    definition:
      'Harga ketika laba ekonomi tepat nol, yaitu ketika harga sama dengan biaya total rata-rata terendah. Titik impas kios Pak Hendra Rp16.000 dengan 180 gelas. Di atas harga ini kios mendapat laba ekonomi dan di bawahnya rugi, tetapi rugi belum tentu berarti harus berhenti berjualan.',
    lesson: 'mikroekonomi/persaingan-sempurna/titik-impas-dan-titik-tutup',
  },
  {
    term: 'Titik tutup usaha',
    category: 'mikroekonomi',
    aliases: ['Shutdown point', 'Berhenti sementara', 'Keluar pasar'],
    definition:
      'Harga terendah ketika tetap berproduksi masih tidak lebih buruk daripada berhenti sementara, yaitu biaya variabel rata-rata terendah, Rp11.600 untuk kios Pak Hendra. Di antara titik tutup dan titik impas, kios tetap buka walaupun rugi, karena pendapatannya masih menutup biaya variabel dan sebagian biaya tetap. Berhenti sementara berbeda dari keluar pasar, yang terjadi dalam jangka panjang ketika biaya tetap pun bisa dihindari.',
    lesson: 'mikroekonomi/persaingan-sempurna/titik-impas-dan-titik-tutup',
  },
  {
    term: 'Keseimbangan jangka panjang',
    category: 'mikroekonomi',
    aliases: ['Long-run equilibrium', 'Masuk pasar', 'Industri berbiaya tetap'],
    definition:
      'Keadaan ketika tidak ada lagi penjual yang ingin masuk atau keluar, karena laba ekonomi setiap penjual nol dan harga sama dengan biaya total rata-rata terendah. Di pujasera ilustrasi, laba ekonomi menarik kios baru masuk sampai tercapai 40 kios dengan harga Rp16.000. Dalam industri berbiaya tetap, harga input tidak berubah saat jumlah penjual bertambah, sehingga penawaran jangka panjangnya mendatar.',
    lesson: 'mikroekonomi/persaingan-sempurna/masuk-dan-keluar-pasar',
  },
  {
    term: 'Hambatan masuk',
    category: 'mikroekonomi',
    aliases: ['Monopoli', 'Penentu harga', 'Barrier to entry', 'Efek jaringan', 'Network effect'],
    definition:
      'Apa pun yang mencegah penjual baru masuk ke pasar walaupun penjual yang ada mendapat laba ekonomi, dan karena itulah sebuah monopoli bisa bertahan. Bentuknya antara lain hak eksklusif, seperti hak Kopi Tunggal menjual kopi di stasiun, paten, dan efek jaringan, yaitu nilai produk yang naik karena pemakainya bertambah banyak seperti aplikasi pesan. Tanpa hambatan masuk, laba monopoli akan menarik pesaing seperti di pujasera persaingan sempurna.',
    lesson: 'mikroekonomi/monopoli/sumber-kekuatan-monopoli',
  },
  {
    term: 'Aturan pendapatan marginal sama dengan biaya marginal',
    category: 'mikroekonomi',
    aliases: ['Pendapatan marginal monopolis', 'Markup'],
    definition:
      'Aturan bahwa perusahaan menambah produksi selama pendapatan marginal lebih besar daripada biaya marginal, dan berhenti ketika keduanya sama. Bagi monopolis, pendapatan marginal lebih kecil daripada harga, karena menjual satu unit lagi berarti menurunkan harga semua unit. Pada permintaan stasiun, pendapatan marginal turun dua kali lebih cepat daripada harga, sehingga Kopi Tunggal menjual 3.600 gelas pada Rp22.000, dengan markup Rp6.000 di atas biaya marginal Rp16.000.',
    lesson: 'mikroekonomi/monopoli/laba-maksimum-monopoli',
  },
  {
    term: 'Perburuan rente',
    category: 'mikroekonomi',
    aliases: ['Rent seeking'],
    definition:
      'Pengeluaran sumber daya untuk memperoleh atau mempertahankan hak istimewa yang memberi laba monopoli, bukan untuk membuat barang yang lebih banyak atau lebih baik. Contohnya perusahaan yang menghabiskan uang dan waktu untuk memenangkan lelang hak eksklusif menjual kopi. Pengeluaran ini menambah kerugian masyarakat di luar deadweight loss dari gelas yang tidak pernah dibuat.',
    lesson: 'mikroekonomi/monopoli/deadweight-loss-monopoli',
  },
  {
    term: 'Monopoli alamiah',
    category: 'mikroekonomi',
    aliases: ['Natural monopoly', 'Average cost pricing'],
    definition:
      'Pasar yang dapat dilayani satu perusahaan dengan biaya total lebih rendah daripada dua perusahaan atau lebih, biasanya karena biaya tetapnya sangat besar dibandingkan biaya marginalnya, seperti jaringan pipa air minum sebuah kota. Memecahnya menjadi beberapa perusahaan justru menaikkan biaya. Karena itu tarifnya biasanya diatur, misalnya harga sama dengan biaya rata-rata, sehingga perusahaan tidak rugi dan tidak mendapat laba ekonomi.',
    lesson: 'mikroekonomi/monopoli/monopoli-alamiah',
  },
  {
    term: 'Posisi dominan',
    category: 'mikroekonomi',
    aliases: ['Dominant position', 'Pangsa pasar', 'KPPU'],
    definition:
      'Keadaan ketika pelaku usaha tidak punya pesaing berarti atau paling kuat di pasar bersangkutan. Undang-Undang Nomor 5 Tahun 1999 memakai batas pangsa pasar 50 persen untuk satu pelaku usaha dan 75 persen untuk dua atau tiga pelaku usaha. Pengawas undang-undang ini adalah Komisi Pengawas Persaingan Usaha, disingkat KPPU.',
    lesson: 'mikroekonomi/monopoli/kppu-dan-uu-persaingan-usaha',
  },
  {
    term: 'Jual rugi',
    category: 'mikroekonomi',
    aliases: ['Predatory pricing', 'Pemulihan kerugian', 'Recoupment'],
    definition:
      'Menurut pedoman KPPU yang dikutip dalam putusannya, harga jual yang ditetapkan pelaku usaha di bawah biaya produksinya. Undang-undang melarangnya bila dilakukan dengan maksud menyingkirkan atau mematikan pesaing. Strategi ini baru menguntungkan pelakunya bila diikuti pemulihan kerugian, misalnya menjual kopi susu Rp10.000 sampai semua kios lain tutup, lalu menaikkannya ke Rp22.000.',
    lesson: 'mikroekonomi/monopoli/kppu-dan-uu-persaingan-usaha',
  },
  {
    term: 'Persaingan monopolistik',
    category: 'mikroekonomi',
    aliases: ['Monopolistic competition', 'Diferensiasi produk', 'Kapasitas berlebih'],
    definition:
      'Bentuk pasar dengan banyak penjual barang sejenis yang sedikit berbeda satu sama lain, dan siapa pun bebas masuk atau keluar, seperti kedai kopi di sekitar kampus yang berbeda rasa, suasana, dan letaknya. Dalam jangka panjang laba ekonominya nol karena pendatang baru terus masuk, tetapi harganya tetap di atas biaya marginal. Akibatnya ada kapasitas berlebih, misalnya kedai yang sanggup membuat 600 gelas tetapi hanya menjual 300 gelas sehari.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/persaingan-monopolistik',
  },
  {
    term: 'Oligopoli',
    category: 'mikroekonomi',
    aliases: ['Oligopoly', 'Duopoli', 'Saling ketergantungan'],
    definition:
      'Bentuk pasar dengan sedikit penjual yang masing-masing cukup besar, sehingga keputusan satu penjual mengubah keadaan penjual lain. Contohnya dua operator kopi di stasiun, Kopi Tunggal dan Kopi Peron, atau beberapa kelompok maskapai yang menguasai penerbangan dalam negeri. Karena saling bergantung, setiap penjual harus menebak reaksi pesaingnya, dan di situlah game theory dipakai.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/oligopoli-dan-kartel',
  },
  {
    term: 'Kartel',
    category: 'mikroekonomi',
    aliases: ['Cartel', 'Kolusi', 'Collusion'],
    definition:
      'Kelompok penjual yang bersepakat mengatur harga, jumlah produksi, atau pembagian pasar supaya bersama-sama bertindak seperti satu monopolis. Dua operator kopi yang masing-masing menjual 1.800 gelas sehari mencapai harga monopoli Rp22.000 dan laba Rp10.800.000 masing-masing. Kartel rapuh karena setiap anggota tergoda menjual lebih banyak, dan di Indonesia perjanjian seperti ini dilarang undang-undang.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/oligopoli-dan-kartel',
  },
  {
    term: 'Dilema tahanan',
    category: 'mikroekonomi',
    aliases: ['Strategi dominan', 'Dominant strategy', 'Matriks payoff'],
    definition:
      'Permainan ketika setiap pemain punya strategi dominan yang, bila dipilih semua pemain, memberi hasil lebih buruk bagi semuanya daripada bila mereka bekerja sama. Bagi setiap operator kopi, menjual 2.400 gelas lebih baik apa pun pilihan lawannya, misalnya Rp12.000.000 bila lawannya tetap 1.800 gelas. Akhirnya keduanya menjual 2.400 gelas dan masing-masing mendapat Rp9.600.000, padahal kartel memberi Rp10.800.000.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/dilema-tahanan',
  },
  {
    term: 'Permainan berulang',
    category: 'mikroekonomi',
    aliases: ['Repeated game'],
    definition:
      'Permainan yang sama dimainkan berkali-kali oleh pemain yang sama, sehingga pilihan hari ini bisa dibalas esok hari, seperti dua operator kopi yang setiap pagi memutuskan berapa gelas yang disiapkan. Ancaman balasan membuat kerja sama lebih mudah bertahan daripada dalam permainan yang hanya dimainkan sekali. Analisis konflik dan kerja sama lewat game theory semacam ini mendapat Nobel Ekonomi 2005.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/dilema-tahanan',
  },
  {
    term: 'Keseimbangan Nash',
    category: 'mikroekonomi',
    aliases: ['Nash equilibrium', 'Respons terbaik', 'Best response', 'Kurva reaksi'],
    definition:
      'Keadaan ketika setiap pemain sudah memilih respons terbaik terhadap pilihan pemain lain, sehingga tidak ada yang bisa menaikkan payoff dengan mengubah pilihannya sendiri. Respons terbaik Kopi Tunggal bila Kopi Peron menjual 1.800 gelas adalah 2.700 gelas, dan keseimbangannya tercapai saat keduanya menjual 2.400 gelas. Konsep ini dari John Nash, penerima Nobel Ekonomi 1994.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/keseimbangan-nash',
  },
  {
    term: 'Titik fokus',
    category: 'mikroekonomi',
    aliases: ['Focal point', 'Thomas Schelling'],
    definition:
      'Pilihan yang menonjol bagi semua pihak sehingga mereka bisa mencocokkan pilihan tanpa berunding, gagasan dari Thomas Schelling yang dimuat penjelasan populer Nobel 2005. Contohnya dua teman yang lupa menyebut tempat janjian lalu sama-sama menunggu di pintu utama stasiun. Titik fokus menjelaskan bagaimana pemain bisa sampai di keseimbangan yang sama tanpa saling bicara.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/keseimbangan-nash',
  },
  {
    term: 'Plus factors',
    category: 'mikroekonomi',
    aliases: ['Tindakan bersama', 'Concerted action', 'Penetapan harga'],
    definition:
      'Bukti tambahan di luar keseragaman perilaku, yang membuat keseragaman itu lebih masuk akal dijelaskan dengan kesepakatan daripada dengan persaingan biasa. Contohnya pasar yang hanya berisi beberapa kelompok besar dan harga pesaing yang dipantau setiap saat. Keseragaman harga saja belum membuktikan kartel, karena di oligopoli harga yang seragam juga bisa lahir dari persaingan.',
    lesson: 'mikroekonomi/oligopoli-dan-game-theory/kartel-di-dunia-nyata',
  },
  {
    term: 'Nilai produk marginal',
    category: 'mikroekonomi',
    aliases: ['Value of marginal product', 'Permintaan turunan', 'Derived demand'],
    definition:
      'Tambahan nilai yang dihasilkan satu pekerja tambahan, yaitu produk marginalnya dikali nilai bersih setiap unit. Barista keempat menambah 30 gelas dengan nilai bersih Rp10.000 per gelas, yaitu Rp300.000 sehari. Pemberi kerja menambah pekerja selama nilai produk marginal tidak kurang dari upah, sehingga kurva ini menjadi permintaan tenaga kerja. Permintaan itu disebut permintaan turunan, karena barista dibutuhkan hanya sebab orang membeli kopi.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/permintaan-tenaga-kerja',
  },
  {
    term: 'Penawaran tenaga kerja yang membelok ke belakang',
    category: 'mikroekonomi',
    aliases: ['Backward-bending labor supply', 'Waktu luang', 'Penawaran tenaga kerja'],
    definition:
      'Bagian kurva penawaran tenaga kerja ketika upah yang makin tinggi justru membuat seseorang bekerja lebih sedikit jam, karena efek pendapatan lebih kuat daripada efek substitusi. Upah yang naik membuat waktu luang lebih mahal sehingga orang terdorong bekerja lebih lama, tetapi juga membuatnya lebih kaya sehingga ia mampu menikmati lebih banyak waktu luang. Contohnya orang yang hanya mengincar penghasilan tertentu lalu mengurangi jam kerjanya saat upahnya naik.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/penawaran-tenaga-kerja',
  },
  {
    term: 'Tingkat partisipasi angkatan kerja',
    category: 'mikroekonomi',
    aliases: ['TPAK', 'Angkatan kerja', 'Labor force participation rate'],
    definition:
      'Menurut BPS, persentase angkatan kerja terhadap penduduk usia kerja, yaitu semua orang berumur 15 tahun ke atas. Angkatan kerja adalah penduduk usia kerja yang bekerja atau sedang mencari pekerjaan, sehingga yang bersekolah atau mengurus rumah tangga tanpa mencari kerja tidak termasuk. TPAK Indonesia 70,33 persen pada Agustus 2026.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/penawaran-tenaga-kerja',
  },
  {
    term: 'Modal manusia',
    category: 'mikroekonomi',
    aliases: ['Human capital'],
    definition:
      'Pengetahuan, keterampilan, dan pengalaman yang membuat seseorang lebih produktif, yang dibangun lewat sekolah, pelatihan, dan bekerja, seperti kursus barista yang membuat seseorang meracik minuman lebih cepat dan lebih rapi. Perbedaan modal manusia menjelaskan sebagian perbedaan upah menurut pendidikan. Sisanya bisa datang dari perbedaan upah kompensasi, diskriminasi, atau hal lain yang tidak tercatat.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/upah-dan-perbedaannya',
  },
  {
    term: 'Perbedaan upah kompensasi',
    category: 'mikroekonomi',
    aliases: ['Compensating wage differential'],
    definition:
      'Tambahan upah untuk pekerjaan yang kurang menyenangkan, berbahaya, berat, atau jauh dari keluarga, yang dibutuhkan supaya ada orang yang mau mengerjakannya, misalnya upah lebih tinggi untuk giliran kerja malam. Perbedaan upah seperti ini bukan tanda pasar yang tidak adil, melainkan cara pasar menyamakan daya tarik pekerjaan yang berbeda.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/upah-dan-perbedaannya',
  },
  {
    term: 'Monopsoni',
    category: 'mikroekonomi',
    aliases: ['Monopsony', 'Biaya marginal tenaga kerja', 'Marginal cost of labor'],
    definition:
      'Pasar dengan satu pembeli. Di pasar tenaga kerja, satu pemberi kerja yang menghadapi seluruh penawaran pekerja di sebuah wilayah harus menaikkan upah untuk mendapat pekerja tambahan, dan upah itu juga dibayarkan kepada semua pekerja lama. Karena itu biaya marginal tenaga kerjanya di atas upah, sekitar Rp130.000 untuk pekerja ke-401 yang upahnya Rp90.100. Perkebunan di kecamatan Rani mempekerjakan 400 orang dengan upah Rp90.000, lebih sedikit dan lebih murah daripada 600 orang dengan Rp110.000 bila pasarnya bersaing.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/monopsoni-dan-upah-minimum',
  },
  {
    term: 'Upah minimum',
    category: 'mikroekonomi',
    aliases: ['Minimum wage', 'Indeks tertentu', 'Alfa'],
    definition:
      'Menurut Undang-Undang Nomor 27 Tahun 2026, upah bulanan terendah berupa upah tanpa tunjangan atau upah pokok dan tunjangan tetap, bagi pekerja dengan masa kerja kurang dari satu tahun. Pada monopsoni, upah minimum yang tepat justru menambah lapangan kerja, misalnya Rp110.000 yang menaikkan pekerja perkebunan dari 400 ke 600 orang. Formula penyesuaiannya memakai indeks tertentu alfa, yang menurut PP 49 Tahun 2025 bernilai 0,50 sampai 0,90.',
    lesson: 'mikroekonomi/pasar-tenaga-kerja/monopsoni-dan-upah-minimum',
  },
  {
    term: 'Eksternalitas negatif',
    category: 'mikroekonomi',
    aliases: ['Negative externality', 'Biaya sosial', 'Biaya luar', 'Social cost'],
    definition:
      'Biaya yang ditanggung pihak lain yang tidak ikut bertransaksi, seperti sampah gelas plastik atau asap pemanggang kopi. Biaya sosial adalah biaya pribadi ditambah biaya luar, misalnya Rp16.000 ditambah Rp2.000, yaitu Rp18.000 per gelas. Karena pasar hanya melihat biaya pribadi, terjual 7.200 gelas padahal jumlah terbaik bagi masyarakat 6.000 gelas, dengan deadweight loss Rp1.200.000 sehari.',
    lesson: 'mikroekonomi/kegagalan-pasar/eksternalitas-negatif',
  },
  {
    term: 'Eksternalitas positif',
    category: 'mikroekonomi',
    aliases: ['Positive externality', 'Subsidi Pigou', 'Limpahan pengetahuan'],
    definition:
      'Manfaat bagi pihak lain yang tidak ikut bertransaksi dan tidak membayar, seperti teman sekamar yang lebih kecil kemungkinannya tertular flu karena seseorang divaksin. Pasar menyediakan terlalu sedikit barang seperti ini. Dengan manfaat luar Rp50.000 per orang, hanya 3.000 mahasiswa divaksin padahal jumlah terbaiknya 4.000, dan subsidi Pigou sebesar Rp50.000 menutup selisih itu.',
    lesson: 'mikroekonomi/kegagalan-pasar/eksternalitas-positif',
  },
  {
    term: 'Pajak Pigou',
    category: 'mikroekonomi',
    aliases: ['Pigouvian tax', 'Pajak karbon', 'Menginternalisasi eksternalitas'],
    definition:
      'Pajak per unit sebesar biaya luar yang ditimbulkan unit itu, supaya pihak yang bertransaksi ikut menanggung biaya yang tadinya ditanggung orang lain. Namanya dari ekonom Inggris Arthur Pigou. Pungutan Rp2.000 per gelas plastik mengembalikan penjualan ke jumlah terbaik dan menghapus deadweight loss. Pajak karbon dalam Pasal 13 Undang-Undang Harmonisasi Peraturan Perpajakan memakai gagasan yang sama untuk emisi.',
    lesson: 'mikroekonomi/kegagalan-pasar/pajak-pigou-dan-pajak-karbon',
  },
  {
    term: 'Perundingan Coase',
    category: 'mikroekonomi',
    aliases: ['Hak kepemilikan', 'Biaya transaksi', 'Ronald Coase', 'Property rights'],
    definition:
      'Gagasan Ronald Coase, penerima Nobel Ekonomi 1991, bahwa bila hak kepemilikan jelas dan biaya transaksi kecil, pihak-pihak yang terlibat bisa berunding sendiri sampai mencapai jumlah terbaik tanpa pajak dari pemerintah. Siapa yang memegang hak menentukan siapa membayar kepada siapa. Bila pihaknya ribuan, seperti pembeli kopi dan warga di dekat tempat pembuangan sampah, biaya transaksinya terlalu besar dan perundingan sulit terjadi.',
    lesson: 'mikroekonomi/kegagalan-pasar/pajak-pigou-dan-pajak-karbon',
  },
  {
    term: 'Barang publik',
    category: 'mikroekonomi',
    aliases: ['Public good', 'Free rider', 'Rival', 'Bisa dikecualikan'],
    definition:
      'Barang yang tidak rival dan tidak bisa dikecualikan, sehingga satu orang yang memakainya tidak mengurangi bagian orang lain dan tidak ada yang bisa dicegah ikut menikmatinya, seperti lampu lorong pujasera dan pertahanan negara. Nilainya adalah jumlah nilai bagi semua pemakai, misalnya 40 kios yang masing-masing menilai Rp15.000, yaitu Rp600.000, di atas biayanya Rp400.000. Tetapi iuran sukarela cenderung kurang terkumpul karena free rider, yaitu yang menikmati tanpa membayar.',
    lesson: 'mikroekonomi/kegagalan-pasar/barang-publik-dan-free-rider',
  },
  {
    term: 'Tragedi sumber daya bersama',
    category: 'mikroekonomi',
    aliases: ['Tragedy of the commons', 'Sumber daya bersama', 'Elinor Ostrom'],
    definition:
      'Kecenderungan sumber daya yang rival tetapi tidak bisa dikecualikan dipakai berlebihan sampai rusak, karena setiap pemakai hanya menimbang manfaatnya sendiri, seperti ikan di danau yang habis karena setiap nelayan menangkap sebanyak mungkin. Elinor Ostrom, penerima Nobel Ekonomi 2009, menunjukkan bahwa pemakainya sendiri sering mampu membuat dan menegakkan aturan yang mencegahnya.',
    lesson: 'mikroekonomi/kegagalan-pasar/barang-publik-dan-free-rider',
  },
  {
    term: 'Seleksi merugikan',
    category: 'mikroekonomi',
    aliases: ['Adverse selection', 'Informasi asimetris', 'Lemon'],
    definition:
      'Keadaan ketika informasi asimetris membuat pihak dengan barang atau risiko yang buruk lebih banyak tersisa di pasar, sedangkan pihak yang baik mundur. Bila separuh motor bekas bagus bernilai Rp12.000.000 dan separuh jelek bernilai Rp6.000.000, pembeli yang tidak bisa membedakan hanya mau membayar Rp9.000.000, di bawah Rp10.000.000 yang diminta pemilik motor bagus. George Akerlof menggambarkannya dalam makalah The Market for Lemons, salah satu dasar Nobel Ekonomi 2001.',
    lesson: 'mikroekonomi/kegagalan-pasar/informasi-asimetris',
  },
  {
    term: 'Sinyal dan penyaringan',
    category: 'mikroekonomi',
    aliases: ['Signaling', 'Screening'],
    definition:
      'Dua cara mengatasi informasi asimetris. Sinyal adalah tindakan pihak yang tahu lebih banyak untuk meyakinkan pihak lain tentang mutunya, seperti dealer yang berani memberi garansi mesin enam bulan, dan hanya dipercaya bila terlalu mahal ditiru pihak yang bermutu rendah. Penyaringan adalah tindakan pihak yang tahu lebih sedikit untuk memancing pihak lain mengungkapkan informasinya, seperti asuransi yang menawarkan premi murah dengan risiko sendiri besar atau premi mahal dengan risiko sendiri kecil.',
    lesson: 'mikroekonomi/kegagalan-pasar/informasi-asimetris',
  },
  {
    term: 'Garis kemiskinan',
    category: 'mikroekonomi',
    aliases: ['Poverty line', 'Persentase penduduk miskin', 'P0', 'Headcount index'],
    definition:
      'Batas pengeluaran per kapita per bulan untuk memenuhi kebutuhan dasar makanan dan bukan makanan menurut pendekatan kebutuhan dasar BPS, Rp669.235 untuk Indonesia pada Maret 2026. Penduduk dengan pengeluaran per kapita di bawah garis ini disebut miskin, dan bagian mereka dari seluruh penduduk adalah persentase penduduk miskin, 8,07 persen pada Maret 2026. Garis kemiskinan makanan disetarakan dengan 2.100 kilokalori per kapita per hari.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/garis-kemiskinan',
  },
  {
    term: 'Indeks kedalaman dan keparahan kemiskinan',
    category: 'mikroekonomi',
    aliases: ['Poverty gap index', 'Poverty severity index', 'P1', 'P2'],
    definition:
      'Indeks kedalaman mengukur rata-rata jarak pengeluaran penduduk miskin ke garis kemiskinan, sebagai bagian dari garis dan dirata-ratakan atas seluruh penduduk. Indeks keparahan mengkuadratkan jarak itu, sehingga yang paling miskin paling menentukan. Di dusun ilustrasi nilainya 8,500 dan 2,475, dan untuk Indonesia Maret 2026 menurut BPS 1,268 dan 0,291. Indeks kedalaman dikali jumlah penduduk dan garis kemiskinan memberi dana paling kecil untuk menutup seluruh kesenjangan.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/garis-kemiskinan',
  },
  {
    term: 'Rasio Gini',
    category: 'mikroekonomi',
    aliases: ['Gini ratio', 'Kurva Lorenz', 'Lorenz curve', 'Ketimpangan'],
    definition:
      'Ukuran ketimpangan dari 0 sampai 1, yaitu luas daerah di antara garis pemerataan sempurna dan kurva Lorenz dibagi seluruh luas di bawah garis pemerataan. Kurva Lorenz menunjukkan berapa persen seluruh pengeluaran dipegang sekian persen penduduk termiskin. Gini pengeluaran Indonesia Maret 2026 menurut BPS 0,368, sedangkan dusun ilustrasi 0,315. Gini bukan persentase penduduk, dan Gini yang dihitung dari data berkelompok terlalu rendah.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/rasio-gini-dan-kurva-lorenz',
  },
  {
    term: 'Ukuran 40 persen terbawah',
    category: 'mikroekonomi',
    aliases: ['Ukuran ketimpangan Bank Dunia', 'Distribusi pengeluaran'],
    definition:
      'Persentase pengeluaran yang dipegang 40 persen penduduk termiskin, yang oleh BPS disebut ukuran ketimpangan Bank Dunia. Pada Maret 2026 angkanya 19,22 persen untuk Indonesia, 18,31 persen di perkotaan, dan 22,24 persen di perdesaan, sedangkan 20 persen teratas memegang 45,34 persen. Di dusun ilustrasi, empat warga termiskin memegang 21 persen pengeluaran.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/rasio-gini-dan-kurva-lorenz',
  },
  {
    term: 'Kesalahan inklusi dan eksklusi',
    category: 'mikroekonomi',
    aliases: ['Inclusion error', 'Exclusion error', 'Penargetan', 'Targeting'],
    definition:
      'Dua kesalahan penargetan bantuan sosial. Kesalahan inklusi terjadi ketika bantuan diterima orang yang tidak berhak, dan kesalahan eksklusi ketika orang yang berhak tidak menerimanya. Di dusun ilustrasi, data yang keliru membuat Rp127.500 dari Rp510.000, atau 25 persen, jatuh ke warga yang tidak miskin, sementara satu warga miskin terlewat. Menekan satu kesalahan biasanya menaikkan kesalahan lainnya.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/redistribusi-dan-bantuan-sosial',
  },
  {
    term: 'Welfare cliff',
    category: 'mikroekonomi',
    aliases: ['Pengurangan bertahap', 'Phase-out'],
    definition:
      'Batas kelayakan yang membuat penerima kehilangan seluruh bantuan begitu penghasilannya naik sedikit melewati batas, sehingga tambahan penghasilan justru membuatnya lebih miskin. Warga dengan pengeluaran Rp570.000 yang mendapat tambahan Rp40.000 kehilangan bantuan Rp127.500 dan rugi Rp87.500. Pengurangan bertahap Rp50 untuk setiap Rp100 di atas batas menghapus tebing itu, tetapi dananya naik menjadi Rp685.000 dari anggaran Rp510.000.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/redistribusi-dan-bantuan-sosial',
  },
  {
    term: 'Eksperimen lapangan',
    category: 'mikroekonomi',
    aliases: ['Field experiment', 'Banerjee, Duflo, dan Kremer'],
    definition:
      'Uji coba kebijakan di kehidupan nyata dengan membagi peserta secara acak menjadi kelompok yang menerima program dan kelompok yang tidak, lalu membandingkan hasilnya. Peraih Nobel Ekonomi 2019 memakainya untuk menguji program pengentasan kemiskinan, misalnya obat cacing yang diberikan 75 persen orang tua saat gratis tetapi hanya 18 persen saat harganya kurang dari satu dolar Amerika. Cara ini menunjukkan bahwa rincian rancangan program perlu diuji, bukan diduga.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/redistribusi-dan-bantuan-sosial',
  },
  {
    term: 'Garis kemiskinan per rumah tangga miskin',
    category: 'mikroekonomi',
    aliases: ['Garis kemiskinan rumah tangga'],
    definition:
      'Garis kemiskinan per kapita dikalikan rata-rata banyaknya anggota rumah tangga miskin, Rp669.235 dikali 4,62, yaitu Rp3.091.866 sebulan pada Maret 2026. Garis ini hanya naik 1,26 persen dari September 2025, padahal garis per kapita naik 4,33 persen, karena rata-rata anggota rumah tangga miskin turun dari 4,76 ke 4,62. Untuk menilai satu keluarga, bagi pengeluarannya dengan banyaknya anggota lalu bandingkan dengan garis per kapita.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/praktik-membaca-data-kemiskinan',
  },
  {
    term: 'Susenas',
    category: 'mikroekonomi',
    aliases: ['Survei Sosial Ekonomi Nasional', 'Berita Resmi Statistik'],
    definition:
      'Survei Sosial Ekonomi Nasional, survei rumah tangga BPS yang mencatat konsumsi dan pengeluaran dan menjadi sumber utama angka kemiskinan serta rasio Gini. Hasilnya diumumkan lewat Berita Resmi Statistik. Susenas Maret 2026 didata pada Februari 2026, karena Maret 2026 bertepatan dengan bulan Ramadhan dan Hari Raya Idul Fitri yang dapat memengaruhi pola konsumsi rumah tangga.',
    lesson: 'mikroekonomi/kemiskinan-dan-ketimpangan/praktik-membaca-data-kemiskinan',
  },
  /* Makroekonomi (plans/jalur-ekonomi/). Same rules as Mikroekonomi above: every number in a definition
     appears in the lesson the entry points to, checked by hitung/makro-ringkasan.py, and terms already
     defined for Pengantar Ekonomi and Mikroekonomi (Neraca perdagangan, Moral hazard, Tingkat partisipasi
     angkatan kerja) are not repeated here. */
  {
    term: 'Produk domestik bruto',
    category: 'makroekonomi',
    aliases: ['PDB', 'Gross domestic product', 'GDP'],
    definition:
      'Nilai pasar seluruh barang dan jasa akhir yang diproduksi di wilayah suatu negara dalam satu periode. Yang dihitung hanya barang akhir, supaya nilai barang antara tidak terhitung dua kali. PDB Indonesia tahun 2025 atas dasar harga berlaku Rp23.821,1 triliun. Karena dihitung menurut wilayah, produksi pabrik milik asing di Indonesia ikut dihitung, sedangkan PNB menghitung produksi milik penduduk di mana pun ia berada.',
    lesson: 'makroekonomi/mengukur-perekonomian/apa-itu-pdb',
  },
  {
    term: 'Nilai tambah',
    category: 'makroekonomi',
    aliases: ['Value added'],
    definition:
      'Nilai produksi sebuah usaha dikurangi nilai barang antara yang dipakainya. Penyangrai yang menjual kopi sangrai Rp1.400.000 dari biji seharga Rp600.000 menambah nilai Rp800.000. Menjumlahkan nilai tambah semua usaha memberi PDB tanpa menghitung dua kali barang yang berpindah tangan di sepanjang rantai produksi.',
    lesson: 'makroekonomi/mengukur-perekonomian/apa-itu-pdb',
  },
  {
    term: 'Tiga pendekatan PDB',
    category: 'makroekonomi',
    aliases: [
      'Pendekatan produksi',
      'Pendekatan pengeluaran',
      'Pendekatan pendapatan',
      'Expenditure approach',
    ],
    definition:
      'Tiga cara menghitung PDB. Pendekatan produksi menjumlahkan nilai tambah semua lapangan usaha, pendekatan pengeluaran menjumlahkan belanja atas barang dan jasa akhir, dan pendekatan pendapatan menjumlahkan upah, sewa, bunga, dan laba yang diterima pemilik faktor produksi. BPS merilis PDB dari sisi produksi dan sisi pengeluaran, dan sisi pengeluaran memuat konsumsi rumah tangga, pembentukan modal tetap bruto, serta ekspor neto.',
    lesson: 'makroekonomi/mengukur-perekonomian/pdb-menurut-pengeluaran',
  },
  {
    term: 'PDB nominal dan riil',
    category: 'makroekonomi',
    aliases: [
      'PDB atas dasar harga berlaku',
      'PDB atas dasar harga konstan',
      'Nominal GDP',
      'Real GDP',
    ],
    definition:
      'PDB atas dasar harga berlaku dihitung dengan harga tahun berjalan, sedangkan PDB atas dasar harga konstan memakai harga satu tahun dasar yang tetap, yaitu tahun 2010 untuk BPS. Hanya PDB riil yang perubahannya mencerminkan perubahan jumlah produksi, karena pengaruh perubahan harga sudah dikeluarkan. PDB riil Indonesia tahun 2025 Rp13.580,5 triliun, dan pertumbuhan ekonomi selalu dihitung dari angka ini.',
    lesson: 'makroekonomi/mengukur-perekonomian/pdb-nominal-dan-riil',
  },
  {
    term: 'Deflator PDB',
    category: 'makroekonomi',
    aliases: ['GDP deflator'],
    definition:
      'PDB atas dasar harga berlaku dibagi PDB atas dasar harga konstan, dikali 100. Angka ini mengukur tingkat harga seluruh barang dan jasa akhir dibanding tahun dasar 2010, dan untuk Indonesia tahun 2025 nilainya 175,41. Berbeda dari IHK yang hanya memuat keranjang belanja rumah tangga, deflator mencakup semua barang dan jasa akhir dalam PDB.',
    lesson: 'makroekonomi/mengukur-perekonomian/pdb-nominal-dan-riil',
  },
  {
    term: 'Pertumbuhan y-on-y, q-to-q, dan c-to-c',
    category: 'makroekonomi',
    aliases: ['Year on year', 'Quarter to quarter', 'Cumulative to cumulative'],
    definition:
      'Tiga cara BPS membandingkan pertumbuhan PDB. Year on year membandingkan dengan triwulan yang sama tahun sebelumnya, quarter to quarter dengan triwulan tepat sebelumnya, dan cumulative to cumulative membandingkan jumlah sejak awal tahun dengan periode yang sama tahun sebelumnya. Triwulan III 2026 tumbuh 5,47 persen y-on-y dan 1,59 persen q-to-q. Angka q-to-q dipengaruhi pola musiman, jadi untuk menilai arah ekonomi biasanya dipakai y-on-y.',
    lesson: 'makroekonomi/mengukur-perekonomian/pdb-nominal-dan-riil',
  },
  {
    term: 'Paritas daya beli',
    category: 'makroekonomi',
    aliases: ['PPP', 'Purchasing power parity', 'Kurs paritas'],
    definition:
      'Kurs yang menyamakan harga sekeranjang barang dan jasa yang sama di dua negara, sehingga perbandingan pendapatan mencerminkan banyaknya barang yang bisa dibeli, bukan sekadar nilai tukar mata uang. Bila kopi susu Rp18.000 di Indonesia dan 5 dolar di negara lain, kurs paritas untuk kopi Rp3.600 per dolar, jauh di bawah kurs pasar. Perbedaannya biasanya besar untuk jasa yang tidak bisa diperdagangkan antarnegara.',
    lesson: 'makroekonomi/mengukur-perekonomian/pdb-per-kapita-dan-antarnegara',
  },
  {
    term: 'Indeks Pembangunan Manusia',
    category: 'makroekonomi',
    aliases: ['IPM', 'Human Development Index', 'HDI'],
    definition:
      'Ukuran BPS yang menggabungkan umur harapan hidup, harapan lama sekolah, rata-rata lama sekolah, dan pengeluaran riil per kapita yang disesuaikan. IPM Indonesia tahun 2026 sebesar 76,59. Ukuran ini dipakai karena PDB hanya mengukur nilai produksi, tidak mengukur kesehatan dan pendidikan penduduknya.',
    lesson: 'makroekonomi/mengukur-perekonomian/keterbatasan-pdb',
  },
  {
    term: 'Aturan 70',
    category: 'makroekonomi',
    aliases: ['Rule of 70', 'Waktu berlipat dua'],
    definition:
      'Cara cepat menaksir berapa tahun yang dibutuhkan sebuah nilai untuk berlipat dua, yaitu 70 dibagi laju pertumbuhan dalam persen. Pertumbuhan 5 persen setahun membuat PDB berlipat dua dalam sekitar 14 tahun. Aturan ini lahir dari pertumbuhan majemuk, ketika pertumbuhan tahun ini dihitung dari nilai yang sudah tumbuh tahun lalu.',
    lesson: 'makroekonomi/pertumbuhan-ekonomi/pertumbuhan-majemuk-dan-aturan-70',
  },
  {
    term: 'Produktivitas tenaga kerja',
    category: 'makroekonomi',
    aliases: ['Labor productivity', 'Output per pekerja'],
    definition:
      'PDB riil dibagi jumlah pekerja atau jumlah jam kerja, yaitu banyaknya produksi per pekerja. PDB harga konstan 2025 Rp13.580,5 triliun dibagi 146,54 juta pekerja memberi sekitar Rp92,67 juta per pekerja dalam harga tahun 2010. Produktivitas inilah yang menentukan seberapa banyak barang dan jasa yang bisa dihasilkan rata-rata setiap pekerja.',
    lesson: 'makroekonomi/pertumbuhan-ekonomi/produktivitas-tenaga-kerja',
  },
  {
    term: 'Produktivitas faktor total',
    category: 'makroekonomi',
    aliases: ['TFP', 'Total factor productivity'],
    definition:
      'Bagian pertumbuhan produksi yang tidak bisa dijelaskan oleh tambahan pekerja dan tambahan modal, biasanya dianggap mencerminkan teknologi dan cara kerja yang lebih baik. Ukuran ini tidak diamati langsung, tetapi dihitung sebagai sisa. Lampiran RPJPN menempatkan Indonesia di posisi terendah dibanding negara pembandingnya untuk ukuran ini.',
    lesson: 'makroekonomi/pertumbuhan-ekonomi/produktivitas-tenaga-kerja',
  },
  {
    term: 'Konvergensi',
    category: 'makroekonomi',
    aliases: ['Convergence', 'Keuntungan pendatang belakangan'],
    definition:
      'Kecenderungan negara yang lebih miskin tumbuh lebih cepat daripada negara yang lebih kaya, sehingga jarak pendapatan per kapita keduanya menyempit, misalnya negara berpendapatan rendah yang tumbuh 5 persen sementara negara kaya tumbuh 2 persen. Konvergensi tidak terjadi dengan sendirinya. Institusi yang inklusif atau ekstraktif ikut menentukan apakah negara yang tertinggal bisa mengejar.',
    lesson: 'makroekonomi/pertumbuhan-ekonomi/konvergensi',
  },
  {
    term: 'Jebakan negara berpendapatan menengah',
    category: 'makroekonomi',
    aliases: ['Middle income trap', 'MIT'],
    definition:
      'Keadaan ketika sebuah negara sudah keluar dari kelompok berpendapatan rendah, tetapi tertahan lama di kelompok menengah dan tidak naik ke kelompok berpendapatan tinggi. Lampiran RPJPN menyingkatnya MIT dan menyatakan Indonesia telah terjebak sebagai negara berpendapatan menengah selama 30 tahun.',
    lesson: 'makroekonomi/pertumbuhan-ekonomi/pertumbuhan-indonesia-jangka-panjang',
  },
  {
    term: 'Angkatan kerja',
    category: 'makroekonomi',
    aliases: ['Labor force', 'Bukan angkatan kerja'],
    definition:
      'Penduduk usia kerja yang bekerja ditambah yang menganggur. Pada Agustus 2026, 147,99 juta orang bekerja dan 7,38 juta menganggur, sehingga angkatan kerja 155,37 juta orang. Penduduk usia kerja yang bersekolah, mengurus rumah tangga, atau sudah pensiun termasuk bukan angkatan kerja, sebanyak 65,54 juta orang pada bulan yang sama.',
    lesson: 'makroekonomi/pengangguran/mengukur-pengangguran',
  },
  {
    term: 'Tingkat pengangguran terbuka',
    category: 'makroekonomi',
    aliases: ['TPT', 'Open unemployment rate'],
    definition:
      'Jumlah penganggur dibagi angkatan kerja, dikali 100. Pada Agustus 2026, 7,38 juta penganggur dari 155,37 juta angkatan kerja memberi TPT 4,75 persen, sekitar lima penganggur dari setiap 100 orang angkatan kerja. Pembaginya angkatan kerja, bukan seluruh penduduk usia kerja.',
    lesson: 'makroekonomi/pengangguran/mengukur-pengangguran',
  },
  {
    term: 'Pengangguran friksional, struktural, dan siklikal',
    category: 'makroekonomi',
    aliases: ['Frictional unemployment', 'Structural unemployment', 'Cyclical unemployment'],
    definition:
      'Tiga jenis pengangguran menurut sebabnya. Friksional muncul karena orang butuh waktu mencari pekerjaan yang cocok, struktural karena keterampilan atau lokasi pekerja tidak sesuai dengan lowongan yang ada, dan siklikal karena permintaan barang dan jasa di seluruh perekonomian turun. Pelayan restoran yang dirumahkan saat pandemi 2020 adalah contoh pengangguran siklikal.',
    lesson: 'makroekonomi/pengangguran/jenis-pengangguran',
  },
  {
    term: 'Tingkat pengangguran alamiah',
    category: 'makroekonomi',
    aliases: ['Natural rate of unemployment', 'Pengangguran keseimbangan'],
    definition:
      'Tingkat pengangguran ketika tidak ada pengangguran siklikal, yaitu pengangguran friksional ditambah struktural yang tetap ada walaupun perekonomian berjalan normal. Angkanya tidak bisa diamati langsung dan butuh model, sehingga rilis Sakernas BPS tidak memuat perkiraannya.',
    lesson: 'makroekonomi/pengangguran/pengangguran-alamiah',
  },
  {
    term: 'Kurva Beveridge',
    category: 'makroekonomi',
    aliases: ['Beveridge curve', 'Pencarian dan pencocokan'],
    definition:
      'Pola bahwa pasar kerja bergerak di antara keadaan pengangguran tinggi dengan lowongan sedikit dan keadaan pengangguran rendah dengan lowongan banyak. Namanya dari ekonom Inggris William Beveridge. Model pencarian dan pencocokan peraih Nobel 2010 menjelaskan kenapa penganggur dan lowongan bisa ada bersamaan.',
    lesson: 'makroekonomi/pengangguran/pengangguran-alamiah',
  },
  {
    term: 'Setengah penganggur',
    category: 'makroekonomi',
    aliases: ['Underemployed', 'Pekerja tidak penuh'],
    definition:
      'Menurut BPS, penduduk bekerja dengan jam kerja di bawah jam kerja normal, kurang dari 35 jam per minggu, yang masih mencari pekerjaan atau bersedia menerima pekerjaan lain. Petani yang bekerja 20 jam dan ingin bekerja lebih lama termasuk setengah penganggur. Orang yang memang memilih bekerja paruh waktu tidak termasuk.',
    lesson: 'makroekonomi/pengangguran/setengah-pengangguran-dan-pekerja-informal',
  },
  {
    term: 'Pekerja informal',
    category: 'makroekonomi',
    aliases: ['Kegiatan informal', 'Informal employment', 'Kegiatan formal'],
    definition:
      'Menurut BPS, penduduk bekerja yang berusaha sendiri, berusaha dibantu buruh tidak tetap atau pekerja keluarga, pekerja bebas, dan pekerja keluarga atau tidak dibayar. Kegiatan formal mencakup berusaha dibantu buruh tetap dan dibayar serta buruh, karyawan, atau pegawai. Pedagang kaki lima yang berusaha sendiri termasuk informal, sedangkan karyawan pabrik termasuk formal.',
    lesson: 'makroekonomi/pengangguran/setengah-pengangguran-dan-pekerja-informal',
  },
  {
    term: 'Indeks Harga Konsumen',
    category: 'makroekonomi',
    aliases: ['IHK', 'Consumer price index', 'CPI', 'Keranjang belanja'],
    definition:
      'Biaya keranjang belanja suatu periode dibagi biaya keranjang yang sama pada tahun dasar, dikali 100. IHK Oktober 2026 sebesar 112,56. Inflasi dihitung dari perubahan IHK, bukan dari harga satu barang, karena yang diukur adalah biaya hidup rata-rata rumah tangga.',
    lesson: 'makroekonomi/inflasi/ihk-dan-cara-menghitung-inflasi',
  },
  {
    term: 'Inflasi month-to-month, year-to-date, dan year-on-year',
    category: 'makroekonomi',
    aliases: ['Inflasi tahunan', 'Inflasi bulanan', 'Inflasi tahun kalender'],
    definition:
      'Tiga cara membandingkan IHK. Month-to-month membandingkan dengan bulan sebelumnya, year-to-date dengan Desember tahun sebelumnya, dan year-on-year dengan bulan yang sama tahun sebelumnya. Inflasi year-on-year Oktober 2026 sebesar 3,23 persen, dan angka inilah yang biasa disebut inflasi tahunan.',
    lesson: 'makroekonomi/inflasi/ihk-dan-cara-menghitung-inflasi',
  },
  {
    term: 'Inflasi inti',
    category: 'makroekonomi',
    aliases: ['Core inflation'],
    definition:
      'Menurut Bank Indonesia, komponen inflasi yang cenderung menetap dan dipengaruhi faktor fundamental, yaitu interaksi permintaan dan penawaran, nilai tukar, harga komoditas dunia, dan ekspektasi inflasi. Inflasi inti Oktober 2026 sebesar 2,56 persen. Karena tidak memuat harga yang diatur pemerintah dan harga pangan yang bergejolak, inflasi inti menunjukkan tekanan harga yang mendasar.',
    lesson: 'makroekonomi/inflasi/komponen-inflasi-indonesia',
  },
  {
    term: 'Harga yang diatur pemerintah dan bergejolak',
    category: 'makroekonomi',
    aliases: ['Administered prices', 'Volatile food', 'Komponen bergejolak'],
    definition:
      'Dua komponen inflasi selain inti menurut Bank Indonesia. Harga yang diatur pemerintah terutama dipengaruhi kebijakan harga pemerintah, seperti harga BBM bersubsidi, tarif listrik, dan tarif angkutan, dengan inflasi 3,24 persen pada Oktober 2026. Komponen bergejolak terutama berisi bahan pangan yang harganya mudah naik turun karena pasokan.',
    lesson: 'makroekonomi/inflasi/komponen-inflasi-indonesia',
  },
  {
    term: 'Suku bunga riil',
    category: 'makroekonomi',
    aliases: ['Real interest rate', 'Persamaan Fisher', 'Fisher equation'],
    definition:
      'Bunga nominal setelah memperhitungkan inflasi, yaitu kenaikan daya beli yang benar-benar diberikan bunga. Menurut perkiraan cepat persamaan Fisher, bunga riil kira-kira sama dengan bunga nominal dikurangi inflasi. Bunga 3 persen saat inflasi 3,23 persen memberi bunga riil kira-kira minus 0,23 persen, sehingga daya beli tabungan justru turun.',
    lesson: 'makroekonomi/inflasi/suku-bunga-nominal-dan-riil',
  },
  {
    term: 'Hiperinflasi',
    category: 'makroekonomi',
    aliases: ['Hyperinflation', 'Pemotongan nilai uang'],
    definition:
      'Inflasi yang sangat tinggi dan tidak terkendali. Buku Seri Kebanksentralan No. 23 Bank Indonesia memakai batas inflasi lebih dari 100 persen. Inflasi Indonesia 1966 mencapai 635,3 persen, setelah defisit anggaran awal 1960an menambah uang beredar.',
    lesson: 'makroekonomi/inflasi/hiperinflasi-dan-deflasi',
  },
  {
    term: 'Deflasi',
    category: 'makroekonomi',
    aliases: ['Deflation'],
    definition:
      'Penurunan harga barang dan jasa secara umum, yaitu inflasi yang negatif. Pada Februari 2025, IHK 0,09 persen lebih rendah daripada Februari 2024. Deflasi Indonesia pada 2024 dan awal 2025 terjadi ketika inflasi inti tetap positif, jadi tidak sama dengan deflasi yang meluas ke seluruh barang dan jasa.',
    lesson: 'makroekonomi/inflasi/hiperinflasi-dan-deflasi',
  },
  {
    term: 'Permintaan agregat',
    category: 'makroekonomi',
    aliases: ['AD', 'Aggregate demand'],
    definition:
      'Jumlah seluruh belanja barang dan jasa akhir dalam perekonomian pada setiap tingkat harga, yaitu konsumsi rumah tangga, investasi, belanja pemerintah, dan ekspor neto, sama dengan komponen PDB menurut pengeluaran. Kurva AD menurun lewat jalur kekayaan, suku bunga, dan ekspor neto, bukan karena pembeli beralih ke barang lain.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/model-ad-as',
  },
  {
    term: 'Penawaran agregat jangka pendek dan jangka panjang',
    category: 'makroekonomi',
    aliases: ['SRAS', 'LRAS', 'Aggregate supply', 'PDB potensial'],
    definition:
      'SRAS adalah jumlah barang dan jasa yang mau diproduksi perusahaan pada setiap tingkat harga selama upah dan harga input belum menyesuaikan, sehingga kurvanya menanjak. LRAS tegak di PDB potensial, yaitu produksi ketika tenaga kerja dan modal dipakai secara normal, karena dalam jangka panjang produksi tidak ditentukan tingkat harga.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/model-ad-as',
  },
  {
    term: 'Kesenjangan resesi dan kesenjangan inflasi',
    category: 'makroekonomi',
    aliases: ['Recessionary gap', 'Inflationary gap', 'Output gap'],
    definition:
      'Selisih PDB riil keseimbangan dengan PDB potensial. Bila PDB riil 95 sedangkan potensialnya 100, perekonomian berada dalam kesenjangan resesi dan pengangguran siklikal naik. Bila PDB riil 105, perekonomian berada dalam kesenjangan inflasi dan harga terdorong naik.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/model-ad-as',
  },
  {
    term: 'Stagflasi',
    category: 'makroekonomi',
    aliases: ['Stagflation', 'Kejutan penawaran'],
    definition:
      'Menurut penjelasan Nobel 2004, pengangguran dan inflasi yang terjadi bersamaan, seperti di negara-negara Barat pada 1970an. Dalam model AD AS, stagflasi muncul ketika kejutan penawaran negatif menggeser SRAS ke kiri, sehingga produksi turun sementara tingkat harga naik.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/pergeseran-penawaran-agregat',
  },
  {
    term: 'Efek basis',
    category: 'makroekonomi',
    aliases: ['Base effect'],
    definition:
      'Pertumbuhan yang tampak sangat besar atau sangat kecil karena periode pembandingnya luar biasa rendah atau tinggi. Ekonomi Indonesia triwulan II 2021 tumbuh 7,07 persen y-on-y, karena pembandingnya triwulan II 2020 yang turun 5,32 persen. Pertumbuhan yang tinggi setelah penurunan tajam belum tentu berarti perekonomian sudah melampaui tingkat sebelum krisis.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/pergeseran-permintaan-agregat',
  },
  {
    term: 'Pengganda',
    category: 'makroekonomi',
    aliases: ['Multiplier', 'MPC', 'Marginal propensity to consume'],
    definition:
      'Angka yang menunjukkan berapa kali tambahan belanja awal berlipat menjadi tambahan belanja total, karena belanja satu orang menjadi pendapatan orang lain. Tanpa kebocoran, pengganda sama dengan 1 dibagi 1 dikurangi MPC, sehingga 5 bila MPC 0,8. Tabungan, pajak, dan impor adalah kebocoran yang membuat pengganda lebih kecil.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/pandangan-keynesian-dan-pengganda',
  },
  {
    term: 'Kurva Phillips',
    category: 'makroekonomi',
    aliases: ['Phillips curve', 'Ekspektasi rasional'],
    definition:
      'Hubungan negatif antara inflasi dan pengangguran. Pandangan 1960an menganggap pengangguran yang lebih rendah harus dibayar dengan inflasi yang lebih tinggi. Kurva Phillips dengan ekspektasi menunjukkan bahwa pertukaran itu tidak bertahan dalam jangka panjang, karena ekspektasi inflasi ikut menyesuaikan.',
    lesson: 'makroekonomi/permintaan-penawaran-agregat/pandangan-neoklasik-dan-kurva-phillips',
  },
  {
    term: 'Fungsi uang',
    category: 'makroekonomi',
    aliases: ['Alat tukar', 'Penyimpan nilai', 'Satuan hitung', 'Medium of exchange'],
    definition:
      'Empat peran uang, yaitu alat tukar, penyimpan nilai, satuan hitung, dan ukuran pembayaran tertunda. Fungsi alat tukar menghapus kebutuhan akan kebetulan ganda dalam barter, misalnya membayar Rp18.000 untuk segelas kopi susu tanpa perlu menawarkan barang yang diinginkan penjualnya.',
    lesson: 'makroekonomi/uang-dan-perbankan/fungsi-uang',
  },
  {
    term: 'Uang beredar luas',
    category: 'makroekonomi',
    aliases: ['M2', 'Broad money', 'Likuiditas perekonomian', 'M1'],
    definition:
      'M1 ditambah uang kuasi dan surat berharga selain saham, yang oleh Bank Indonesia juga disebut likuiditas perekonomian. M2 Oktober 2026 sebesar Rp10.698,0 triliun. M1 adalah ukuran yang lebih sempit, berisi uang yang paling mudah dipakai untuk membayar.',
    lesson: 'makroekonomi/uang-dan-perbankan/ukuran-uang-beredar',
  },
  {
    term: 'Giro wajib minimum',
    category: 'makroekonomi',
    aliases: ['GWM', 'Reserve requirement'],
    definition:
      'Saldo minimum yang wajib dipelihara bank di rekening giro di Bank Indonesia, sebesar persentase dari simpanan nasabahnya. GWM rupiah bank umum konvensional diturunkan dari 9 persen menjadi 7 persen pada akhir 2026, sehingga bank punya lebih banyak dana yang bisa disalurkan sebagai kredit.',
    lesson: 'makroekonomi/uang-dan-perbankan/bank-dan-neracanya',
  },
  {
    term: 'Pengganda uang',
    category: 'makroekonomi',
    aliases: ['Money multiplier', 'Rasio cadangan'],
    definition:
      'Dalam cerita buku teks, berapa kali simpanan bisa berlipat dari cadangan baru, yaitu 1 dibagi rasio cadangan, misalnya 10 bila rasio cadangannya 10 persen. Bank of England menjelaskan bahwa sebagian besar uang diciptakan bank umum saat memberi pinjaman, karena kredit sekaligus menciptakan simpanan, jadi pengganda ini menyederhanakan proses yang sebenarnya.',
    lesson: 'makroekonomi/uang-dan-perbankan/penciptaan-uang',
  },
  {
    term: 'Pelonggaran kuantitatif',
    category: 'makroekonomi',
    aliases: ['Quantitative easing', 'QE'],
    definition:
      'Menurut Bank of England, serangkaian pembelian aset oleh bank sentral untuk menambah uang dalam perekonomian secara langsung, dipakai ketika suku bunga sudah di batas bawah efektifnya. Bank sentral membeli obligasi, misalnya dari perusahaan asuransi, dan simpanan di perekonomian bertambah.',
    lesson: 'makroekonomi/uang-dan-perbankan/penciptaan-uang',
  },
  {
    term: 'Tingkat bunga penjaminan',
    category: 'makroekonomi',
    aliases: ['TBP', 'Lembaga Penjamin Simpanan', 'LPS'],
    definition:
      'Bunga simpanan tertinggi yang masih dijamin Lembaga Penjamin Simpanan. Untuk simpanan rupiah di bank umum, TBP 3,75 persen pada periode 1 Oktober 2026 sampai 31 Januari 2027. Penjaminan berlaku sampai Rp2 miliar per nasabah per bank, dan penabung yang memilih bunga di atas TBP menanggung risikonya sendiri.',
    lesson: 'makroekonomi/uang-dan-perbankan/pengawasan-bank-dan-penjaminan-simpanan',
  },
  {
    term: 'Independensi bank sentral',
    category: 'makroekonomi',
    aliases: ['Central bank independence'],
    definition:
      'Kebebasan bank sentral menjalankan tugasnya tanpa campur tangan pemerintah atau pihak lain. Pasal 4 Undang-Undang Bank Indonesia menyebut Bank Indonesia lembaga negara yang independen, bebas dari campur tangan Pemerintah atau pihak lain, kecuali untuk hal yang secara tegas diatur undang-undang itu. Independensi membuat keputusan suku bunga tidak mudah ditarik oleh kepentingan jangka pendek.',
    lesson: 'makroekonomi/kebijakan-moneter/bank-sentral-dan-mandat-bi',
  },
  {
    term: 'BI-Rate',
    category: 'makroekonomi',
    aliases: ['BI 7-Day Reverse Repo Rate', 'BI7DRR', 'Suku bunga kebijakan'],
    definition:
      'Suku bunga kebijakan Bank Indonesia, dengan operasi berupa reverse repo bertenor tujuh hari. Namanya BI 7-Day Reverse Repo Rate sampai diganti menjadi BI-Rate pada 21 Desember 2023. Pada RDG 17 dan 18 November 2026, BI-Rate dinaikkan 25 basis poin menjadi 6,00 persen.',
    lesson: 'makroekonomi/kebijakan-moneter/bi-rate-dan-operasi-moneter',
  },
  {
    term: 'Koridor suku bunga',
    category: 'makroekonomi',
    aliases: ['Deposit Facility', 'Lending Facility', 'Interest rate corridor'],
    definition:
      'Rentang antara suku bunga Deposit Facility di bawah dan Lending Facility di atas, tempat suku bunga pasar uang antarbank dijaga bergerak. Sejak RDG 17 dan 18 November 2026, Deposit Facility 5,25 persen dan Lending Facility 6,75 persen, dengan BI-Rate 6,00 persen di antaranya.',
    lesson: 'makroekonomi/kebijakan-moneter/bi-rate-dan-operasi-moneter',
  },
  {
    term: 'Mekanisme transmisi',
    category: 'makroekonomi',
    aliases: ['Transmission mechanism', 'Efek tunda'],
    definition:
      'Jalur yang dilalui perubahan BI-Rate sampai memengaruhi inflasi, yaitu jalur suku bunga, nilai tukar, harga aset, dan ekspektasi. Setiap jalur punya efek tunda, dan Bank of England menyebut kebijakan moneter butuh 18 sampai 24 bulan untuk berdampak penuh.',
    lesson: 'makroekonomi/kebijakan-moneter/mekanisme-transmisi',
  },
  {
    term: 'Mandat ganda',
    category: 'makroekonomi',
    aliases: ['Dual mandate', 'Federal Reserve', 'FOMC'],
    definition:
      'Dua tujuan Federal Reserve menurut undang-undang Amerika Serikat, yaitu lapangan kerja maksimum dan harga yang stabil. FOMC menerjemahkan harga yang stabil sebagai sasaran inflasi 2 persen yang diukur dengan indeks harga PCE. Bank Indonesia berbeda, karena tujuannya stabilitas nilai rupiah.',
    lesson: 'makroekonomi/kebijakan-moneter/federal-reserve',
  },
  {
    term: 'Kerangka target inflasi',
    category: 'makroekonomi',
    aliases: ['Inflation targeting framework', 'ITF', 'Sasaran inflasi'],
    definition:
      'Kerangka kebijakan moneter yang mengumumkan sasaran inflasi kepada publik lalu mengarahkan suku bunga untuk mencapainya. Bank Indonesia menerapkannya sejak 1 Juli 2005, dan sasarannya kini 2,5 persen dengan rentang 1 persen ke atas dan ke bawah. Sasaran yang diumumkan membantu menjangkar ekspektasi inflasi.',
    lesson: 'makroekonomi/kebijakan-moneter/kerangka-target-inflasi',
  },
  {
    term: 'APBN',
    category: 'makroekonomi',
    aliases: ['Anggaran Pendapatan dan Belanja Negara', 'State budget'],
    definition:
      'Rencana keuangan tahunan pemerintahan negara yang disetujui DPR dan ditetapkan dengan undang-undang, terdiri atas anggaran pendapatan, anggaran belanja, dan pembiayaan. APBN 2026 menurut Undang-Undang Nomor 17 Tahun 2025 merencanakan pendapatan Rp3.153,6 triliun, belanja Rp3.842,7 triliun, dan defisit Rp689,1 triliun.',
    lesson: 'makroekonomi/kebijakan-fiskal/apbn-dan-strukturnya',
  },
  {
    term: 'Keseimbangan primer',
    category: 'makroekonomi',
    aliases: ['Primary balance'],
    definition:
      'Pendapatan negara dikurangi belanja negara tanpa menghitung pembayaran bunga utang. Dalam APBN 2026 keseimbangan primer minus Rp89,7 triliun dan defisit Rp689,1 triliun, jadi bunga utang yang direncanakan Rp599,4 triliun. Keseimbangan primer yang negatif berarti belanja di luar bunga pun belum seluruhnya tertutup pendapatan.',
    lesson: 'makroekonomi/kebijakan-fiskal/defisit-dan-utang-pemerintah',
  },
  {
    term: 'Rasio utang terhadap PDB',
    category: 'makroekonomi',
    aliases: ['Debt to GDP ratio', 'Batas 60 persen'],
    definition:
      'Utang pemerintah dibagi PDB, dalam persen. Penjelasan Undang-Undang Keuangan Negara membatasi utang 60 persen PDB dan defisit 3 persen PDB. Rasio utang Indonesia naik dari 24,7 persen pada 2014 menjadi 39,8 persen pada 2024.',
    lesson: 'makroekonomi/kebijakan-fiskal/defisit-dan-utang-pemerintah',
  },
  {
    term: 'Stabilisator otomatis',
    category: 'makroekonomi',
    aliases: ['Automatic stabilizer', 'Tarif progresif'],
    definition:
      'Bagian APBN yang menahan gejolak ekonomi dengan sendirinya tanpa keputusan baru, misalnya pajak penghasilan bertarif progresif dan jaminan kehilangan pekerjaan. Dalam ilustrasi pajak penghasilan, penghasilan kena pajak yang turun 33,33 persen membuat pajaknya turun 45,45 persen, sehingga penghasilan setelah pajak turun lebih sedikit. Lawannya kebijakan diskresioner yang harus diputuskan lebih dulu.',
    lesson: 'makroekonomi/kebijakan-fiskal/diskresioner-dan-stabilisator-otomatis',
  },
  {
    term: 'Crowding out',
    category: 'makroekonomi',
    aliases: ['Crowding out effect', 'Pasar dana pinjaman'],
    definition:
      'Berkurangnya investasi atau belanja swasta karena pinjaman atau belanja pemerintah bertambah. Dalam ilustrasi pasar dana pinjaman, pinjaman pemerintah 100 triliun rupiah menaikkan suku bunga dari 6 menjadi 7 persen dan mendesak investasi swasta 50 triliun rupiah. Menurut Mundell, dengan kurs mengambang dan modal yang bebas berpindah, desakan juga terjadi lewat kurs yang menguat dan ekspor neto yang turun.',
    lesson: 'makroekonomi/kebijakan-fiskal/crowding-out',
  },
  {
    term: 'Kelebihan pembiayaan',
    category: 'makroekonomi',
    aliases: ['Excess financing', 'SiLPA'],
    definition:
      'Keadaan ketika pembiayaan yang ditarik lebih besar daripada defisit yang terjadi. Sampai Oktober 2026 pembiayaan Rp595,2 triliun sedangkan defisit Rp379,3 triliun, selisihnya Rp215,9 triliun. Di akhir tahun, kelebihan pembiayaan tercatat Rp96,7 triliun pada 2021 dan Rp45,7 triliun pada 2024.',
    lesson: 'makroekonomi/kebijakan-fiskal/membaca-apbn',
  },
  {
    term: 'Bea masuk tindakan pengamanan',
    category: 'makroekonomi',
    aliases: ['BMTP', 'Safeguard', 'Tindakan pengamanan perdagangan'],
    definition:
      'Bea masuk tambahan untuk mengatasi lonjakan impor yang menimbulkan kerugian serius atau ancaman kerugian serius pada industri dalam negeri, menurut Pasal 69 Undang-Undang Perdagangan. Peraturan Menteri Keuangan Nomor 37 Tahun 2026 mengenakannya atas benang dari serat stapel sintetik dan artifisial, Rp324 per kilogram pada tahun pertama dan Rp308 pada tahun kedua.',
    lesson: 'makroekonomi/ekonomi-internasional/perdagangan-dan-proteksi',
  },
  {
    term: 'Neraca pembayaran',
    category: 'makroekonomi',
    aliases: ['Balance of payments', 'NPI'],
    definition:
      'Catatan seluruh transaksi antara penduduk dan bukan penduduk, terdiri atas transaksi berjalan, transaksi modal dan finansial, dan selisih perhitungan. Pada triwulan III 2026 transaksi berjalan defisit 2.022 juta dolar AS, tetapi neraca keseluruhan surplus 80 juta dolar AS karena dana yang masuk lewat transaksi modal dan finansial lebih besar.',
    lesson: 'makroekonomi/ekonomi-internasional/neraca-pembayaran',
  },
  {
    term: 'Transaksi berjalan',
    category: 'makroekonomi',
    aliases: ['Current account', 'Pendapatan primer', 'Pendapatan sekunder'],
    definition:
      'Bagian neraca pembayaran yang mencatat perdagangan barang dan jasa, pendapatan primer, dan pendapatan sekunder. Di sebelas triwulan sejak awal 2024, barang Indonesia selalu surplus, sedangkan jasa dan pendapatan primer selalu defisit. Transaksi berjalan sama dengan tabungan nasional dikurangi investasi dalam negeri.',
    lesson: 'makroekonomi/ekonomi-internasional/neraca-pembayaran',
  },
  {
    term: 'JISDOR',
    category: 'makroekonomi',
    aliases: ['Jakarta Interbank Spot Dollar Rate', 'Kurs acuan'],
    definition:
      'Kurs acuan dolar AS terhadap rupiah yang disusun Bank Indonesia dari transaksi spot antarbank di pasar valuta asing Indonesia, dengan data transaksi pukul 09.00 sampai 15.00 WIB dan dipublikasikan pukul 15.15 WIB. JISDOR naik dari Rp18.250 pada 16 November 2026 menjadi Rp18.375 pada 27 November 2026, artinya rupiah melemah.',
    lesson: 'makroekonomi/ekonomi-internasional/kurs-dan-pasar-valas',
  },
  {
    term: 'Apresiasi dan depresiasi',
    category: 'makroekonomi',
    aliases: ['Appreciation', 'Depreciation', 'Devaluasi', 'Revaluasi'],
    definition:
      'Penguatan dan pelemahan nilai mata uang yang digerakkan pasar, sedangkan devaluasi dan revaluasi adalah perubahan sejenis lewat kebijakan. Persennya bisa dihitung dari dua sisi dengan hasil berbeda. Dari rata-rata Rp2.909 per dolar AS pada 1997 ke Rp10.014 pada 1998, harga dolar naik sekitar 244 persen, sedangkan nilai rupiah turun sekitar 71 persen.',
    lesson: 'makroekonomi/ekonomi-internasional/kurs-dan-pasar-valas',
  },
  {
    term: 'Kurs riil',
    category: 'makroekonomi',
    aliases: ['Real exchange rate', 'Rasio tingkat harga'],
    definition:
      'Kurs nominal dikali tingkat harga luar negeri, dibagi tingkat harga dalam negeri, yaitu ukuran daya saing harga barang sebuah negara. Menurut data Bank Dunia, tingkat harga barang dan jasa dalam PDB Indonesia tahun 2025 sekitar 28,7 persen tingkat harga Amerika Serikat bila dikonversi dengan kurs pasar.',
    lesson: 'makroekonomi/ekonomi-internasional/kurs-dan-pasar-valas',
  },
  {
    term: 'Sistem nilai tukar',
    category: 'makroekonomi',
    aliases: ['Exchange rate system', 'Kurs tetap', 'Kurs mengambang', 'Mengambang terkendali'],
    definition:
      'Menurut Undang-Undang Nomor 24 Tahun 1999, sistem untuk pembentukan harga rupiah terhadap mata uang asing, yang diajukan Bank Indonesia dan ditetapkan Pemerintah. Pilihannya tetap, mengambang, atau mengambang terkendali. Indonesia memakai kurs tetap sampai Maret 1983, mengambang terkendali sampai Agustus 1997, dan mengambang sejak 14 Agustus 1997.',
    lesson: 'makroekonomi/ekonomi-internasional/sistem-kurs-dan-aliran-modal',
  },
  {
    term: 'Trilema',
    category: 'makroekonomi',
    aliases: ['Impossible trinity', 'Incompatible trinity', 'Mundell'],
    definition:
      'Hasil Robert Mundell bahwa dengan modal yang bebas berpindah, kebijakan moneter hanya bisa diarahkan ke kurs atau ke tingkat harga, tidak keduanya sekaligus. Siaran pers Nobel 1999 menyebutnya the incompatible trinity. Indonesia membiarkan rupiah mengambang sejak 14 Agustus 1997 dan mengarahkan kebijakan moneternya ke sasaran inflasi.',
    lesson: 'makroekonomi/ekonomi-internasional/sistem-kurs-dan-aliran-modal',
  },
  {
    term: 'Krisis sistem keuangan',
    category: 'makroekonomi',
    aliases: ['Financial system crisis', 'Bank sistemik'],
    definition:
      'Menurut Pasal 1 Undang-Undang Nomor 9 Tahun 2016, kondisi sistem keuangan yang gagal menjalankan fungsi dan perannya secara efektif dan efisien, yang ditunjukkan dengan memburuknya berbagai indikator ekonomi dan keuangan. Pada 1998 krisis mata uang dan krisis perbankan terjadi bersamaan, dan PDB riil Indonesia menyusut 13,13 persen.',
    lesson: 'makroekonomi/krisis-ekonomi/krisis-1997-1998',
  },
  {
    term: 'Penjaminan menyeluruh',
    category: 'makroekonomi',
    aliases: ['Blanket guarantee'],
    definition:
      'Jaminan pemerintah atas seluruh kewajiban pembayaran bank, termasuk simpanan masyarakat, seperti menurut Keputusan Presiden Nomor 26 Tahun 1998 untuk bank umum dan Nomor 193 Tahun 1998 untuk bank perkreditan rakyat. Menurut LPS, jaminan itu memulihkan kepercayaan tetapi menimbulkan moral hazard, lalu diganti penjaminan terbatas oleh LPS yang beroperasi sejak 22 September 2005.',
    lesson: 'makroekonomi/krisis-ekonomi/krisis-1997-1998',
  },
  {
    term: 'Bank run',
    category: 'makroekonomi',
    aliases: ['Penarikan serentak', 'Fire sale', 'Transformasi jatuh tempo'],
    definition:
      'Penarikan simpanan secara serentak karena khawatir bank akan bangkrut. Menurut bahan Nobel Ekonomi 2022, kabar buruk bisa memicu bank run benar atau tidak kabarnya, dan bank yang terpaksa menjual aset terburu-buru bisa benar-benar runtuh. Pada awal 1930-an jumlah bank di Amerika Serikat berkurang separuh dalam tiga tahun, banyak di antaranya karena bank run.',
    lesson: 'makroekonomi/krisis-ekonomi/krisis-keuangan-global-2008',
  },
  {
    term: 'KSSK',
    category: 'makroekonomi',
    aliases: ['Komite Stabilitas Sistem Keuangan', 'Jaring pengaman sistem keuangan'],
    definition:
      'Komite Stabilitas Sistem Keuangan yang dibentuk Undang-Undang Nomor 9 Tahun 2016 untuk mencegah dan menangani krisis sistem keuangan. Anggotanya Menteri Keuangan sebagai koordinator, Gubernur Bank Indonesia, dan Ketua Dewan Komisioner OJK dengan hak suara, serta Ketua Dewan Komisioner LPS tanpa hak suara. KSSK dapat merekomendasikan kepada Presiden perubahan status dari kondisi normal menjadi kondisi krisis.',
    lesson: 'makroekonomi/krisis-ekonomi/krisis-keuangan-global-2008',
  },
  {
    term: 'Burden sharing',
    category: 'makroekonomi',
    aliases: ['Pembagian beban', 'Public goods dan non-public goods'],
    definition:
      'Pembagian beban pembiayaan APBN antara pemerintah dan Bank Indonesia saat pandemi. Sepanjang 2020 Bank Indonesia membeli SBN berjangka panjang di pasar perdana Rp473,42 triliun. Untuk public goods seluruh bebannya ditanggung Bank Indonesia, sedangkan untuk non-public goods Bank Indonesia menanggung bunga sebesar BI7DRR tiga bulan hasil lelang terakhir ditambah 1 persen.',
    lesson: 'makroekonomi/krisis-ekonomi/pandemi-2020',
  },
  {
    term: 'Al-Muqaddimah',
    category: 'teori-ekonomi',
    aliases: ['Muqaddimah', 'Ibnu Khaldun'],
    definition:
      'Karya Ibnu Khaldun yang menurut buku Ekonomi Mikro Islam terbitan Bank Indonesia memuat pemikirannya tentang pasar. Contohnya pembahasan harga barang pokok dan barang mewah di kota yang berkembang.',
    lesson: 'teori-ekonomi/akar-pemikiran-ekonomi/ibnu-khaldun',
  },
  {
    term: 'Merkantilisme',
    category: 'teori-ekonomi',
    aliases: ['Mercantilism'],
    definition:
      'Aliran pemikiran dan kebijakan yang memandang kekayaan negara sebagai emas dan perak, dan karena itu mengejar surplus perdagangan. Smith menyebutnya sistem perdagangan atau sistem merkantil. Contohnya larangan mengekspor emas dan perak di Prancis dan Inggris yang dibahas Smith.',
    lesson: 'teori-ekonomi/akar-pemikiran-ekonomi/merkantilisme',
  },
  {
    term: 'Fisiokrat',
    category: 'teori-ekonomi',
    aliases: ['Physiocrats'],
    definition:
      'Kelompok pemikir Prancis abad ke-18 yang menganggap hasil tanah satu-satunya sumber pendapatan dan kekayaan negara. Smith mencatat mereka dikenal di kalangan cendekiawan Prancis dengan nama the Economists. Contohnya Quesnay, penyusun Economical Table.',
    lesson: 'teori-ekonomi/akar-pemikiran-ekonomi/fisiokrat',
  },
  {
    term: 'Neat produce',
    category: 'teori-ekonomi',
    definition:
      'Hasil tanah yang tersisa sesudah seluruh biaya yang diperlukan untuk menghasilkannya terbayar penuh. Menurut ringkasan Smith, inilah sewa yang menjadi hak pemilik tanah. Contohnya sisa 300 dari hasil panen 1.000 dalam ilustrasi Coba sendiri.',
    lesson: 'teori-ekonomi/akar-pemikiran-ekonomi/fisiokrat',
  },
  {
    term: 'Kelas produktif dan kelas mandul',
    category: 'teori-ekonomi',
    aliases: ['Productive class', 'Barren class', 'Kelas mandul'],
    definition:
      'Menurut fisiokrat, petani adalah kelas produktif karena menghasilkan neat produce, sedangkan pedagang, perajin, dan pabrikan disebut kelas mandul karena hanya mengganti nilai yang mereka pakai. Contohnya penggilingan beras yang dianggap tidak menambah nilai.',
    lesson: 'teori-ekonomi/akar-pemikiran-ekonomi/fisiokrat',
  },
  {
    term: 'Pembagian kerja',
    category: 'teori-ekonomi',
    aliases: ['Division of labour'],
    definition:
      'Pemecahan sebuah pekerjaan menjadi banyak tugas kecil yang masing-masing dikerjakan orang yang berbeda. Contohnya pembuatan peniti yang menurut Smith terbagi menjadi sekitar delapan belas tugas.',
    lesson: 'teori-ekonomi/ekonomi-klasik/adam-smith',
  },
  {
    term: 'Tangan tak terlihat',
    category: 'teori-ekonomi',
    aliases: ['Invisible hand'],
    definition:
      'Ungkapan Smith untuk keadaan ketika orang yang hanya mengejar keuntungannya sendiri ikut memajukan kepentingan masyarakat tanpa bermaksud demikian. Contohnya pemilik modal yang menanam modalnya di usaha paling bernilai dan karena itu ikut memperbesar pendapatan tahunan masyarakat.',
    lesson: 'teori-ekonomi/ekonomi-klasik/adam-smith',
  },
  {
    term: 'Empat asas pajak',
    category: 'teori-ekonomi',
    aliases: ['Four maxims of taxation'],
    definition:
      'Empat syarat pajak yang baik menurut Smith, yaitu sebanding dengan kemampuan, pasti, mudah dibayar, dan hemat. Contohnya pajak yang waktu, cara, dan jumlah pembayarannya jelas bagi pembayar.',
    lesson: 'teori-ekonomi/ekonomi-klasik/adam-smith',
  },
  {
    term: 'Sewa diferensial',
    category: 'teori-ekonomi',
    aliases: ['Differential rent'],
    definition:
      'Sewa yang besarnya sama dengan selisih hasil sebuah tanah dengan hasil tanah terburuk yang masih digarap. Contohnya sewa tanah No. 2 sebesar 90 dikurangi 80, yaitu 10 quarter.',
    lesson: 'teori-ekonomi/ekonomi-klasik/david-ricardo',
  },
  {
    term: 'Hambatan preventif',
    category: 'teori-ekonomi',
    aliases: ['Preventive check'],
    definition:
      'Menurut Malthus, pertimbangan tentang sulitnya membesarkan keluarga yang membuat orang menunda atau tidak menikah. Contohnya orang yang menunda menikah karena memikirkan biaya hidup berkeluarga.',
    lesson: 'teori-ekonomi/ekonomi-klasik/malthus',
  },
  {
    term: 'Hambatan positif',
    category: 'teori-ekonomi',
    aliases: ['Positive check'],
    definition:
      'Menurut Malthus, hambatan yang menekan pertambahan penduduk yang sudah terjadi, terutama kematian anak di keluarga yang tidak mampu memberi makan dan perawatan yang layak. Contohnya angka kematian anak yang menurut Malthus lebih tinggi di keluarga miskin kota.',
    lesson: 'teori-ekonomi/ekonomi-klasik/malthus',
  },
  {
    term: 'Hukum Say',
    category: 'teori-ekonomi',
    aliases: ["Say's law", 'Hukum pasar'],
    definition:
      'Ajaran bahwa permintaan dan penawaran secara keseluruhan selalu sama, karena setiap orang yang menjual juga membeli. Laughlin menyebutnya sumbangan terpenting Say. Contohnya kalimat Ricardo bahwa hasil produksi selalu dibeli dengan hasil produksi.',
    lesson: 'teori-ekonomi/ekonomi-klasik/mill-dan-hukum-say',
  },
  {
    term: 'Keadaan stasioner',
    category: 'teori-ekonomi',
    aliases: ['Stationary state'],
    definition:
      'Keadaan ketika modal dan penduduk berhenti bertambah. Para ekonom sebelum Mill memandangnya buruk, Mill justru menyambutnya. Contohnya masyarakat yang menurut Mill tetap bisa terus maju dalam ilmu dan seni walaupun kekayaannya tidak bertambah.',
    lesson: 'teori-ekonomi/ekonomi-klasik/mill-dan-hukum-say',
  },
  {
    term: 'Tenaga kerja',
    category: 'teori-ekonomi',
    aliases: ['Labor-power'],
    definition:
      'Kemampuan seseorang untuk bekerja, yang dijual pekerja kepada pemilik modal. Menurut Engels, pemilik modal membeli tenaga kerja itu sebagai barang dagangan. Contohnya buruh pabrik yang menjual kemampuannya bekerja delapan jam sehari.',
    lesson: 'teori-ekonomi/marx/nilai-kerja-dan-nilai-lebih',
  },
  {
    term: 'Nilai lebih',
    category: 'teori-ekonomi',
    aliases: ['Surplus-value'],
    definition:
      'Menurut Engels, nilai yang diambil pemilik modal dari tenaga kerja melebihi yang ia bayar untuknya. Engels menyebutnya rahasia produksi kapitalis yang diungkap Marx. Contohnya nilai yang dihasilkan pekerja dalam jam-jam yang tidak dibayar dalam ilustrasi Coba sendiri.',
    lesson: 'teori-ekonomi/marx/nilai-kerja-dan-nilai-lebih',
  },
  {
    term: 'Krisis produksi berlebih',
    category: 'teori-ekonomi',
    aliases: ['Crisis of over-production'],
    definition:
      'Menurut Manifesto, krisis ketika masyarakat tiba-tiba tampak kekurangan karena terlalu banyak barang, terlalu banyak industri, dan terlalu banyak perdagangan. Contohnya gudang penuh barang tidak laku sementara pekerja kekurangan makanan.',
    lesson: 'teori-ekonomi/marx/krisis-dan-warisan-marx',
  },
  {
    term: 'Harga bayangan',
    category: 'teori-ekonomi',
    aliases: ['Shadow price'],
    definition:
      'Harga hitungan yang menunjukkan berharganya sebuah sumber daya ketika tidak ada pasar. Siaran pers Nobel 1975 menyebutnya sistem harga hitungan. Contohnya nilai satu jam mesin tambahan dalam rencana sebuah pabrik.',
    lesson: 'teori-ekonomi/marx/sosialisme-dalam-praktik',
  },
  {
    term: 'Perhitungan sosialis',
    category: 'teori-ekonomi',
    aliases: ['Socialist calculation'],
    definition:
      'Persoalan apakah perencana pusat bisa menghitung pembagian sumber daya yang efisien tanpa harga pasar. Siaran pers Nobel 1974 menyebut Hayek mengajukan gagasan baru tentang kesulitan dasarnya. Contohnya pertanyaan berapa kain yang harus dibuat bila tidak ada harga kain.',
    lesson: 'teori-ekonomi/marx/sosialisme-dalam-praktik',
  },
  {
    term: 'Nilai subjektif',
    category: 'teori-ekonomi',
    aliases: ['Subjective value'],
    definition:
      'Menurut mazhab Austria, pentingnya sebuah barang bagi kesejahteraan seseorang. Nilai tidak melekat pada barang, tetapi lahir dari hubungan barang dengan kebutuhan orang. Contohnya lukisan yang dinilai berbeda oleh orang, kelas, atau bangsa yang berbeda.',
    lesson: 'teori-ekonomi/ekonomi-neoklasik/utilitas-marginal',
  },
  {
    term: 'Paradoks nilai',
    category: 'teori-ekonomi',
    aliases: ['Paradox of value'],
    definition:
      'Teka-teki mengapa barang yang sangat berguna seperti air murah, sedangkan barang yang kurang berguna seperti berlian mahal. Smart menyebutnya old Paradox of Value. Contohnya air dan berlian dalam kalimat Adam Smith.',
    lesson: 'teori-ekonomi/ekonomi-neoklasik/utilitas-marginal',
  },
  {
    term: 'Keseimbangan umum',
    category: 'teori-ekonomi',
    aliases: ['General equilibrium'],
    definition:
      'Keadaan ketika semua pasar seimbang pada saat yang sama, dengan harga yang saling memengaruhi. Menurut siaran pers Nobel 1983, Walras merumuskannya sebagai sistem persamaan untuk permintaan, penawaran, dan kesamaan keduanya di setiap pasar. Contohnya harga kopi susu dan teh manis yang dicari bersama.',
    lesson: 'teori-ekonomi/ekonomi-neoklasik/keseimbangan-umum',
  },
  {
    term: 'Efisiensi Pareto',
    category: 'teori-ekonomi',
    aliases: ['Pareto efficiency'],
    definition:
      'Keadaan ketika setiap usaha membuat seseorang lebih baik pasti mengambil sesuatu dari orang lain, sehingga tidak ada pemborosan sama sekali. Istilah ini memakai nama Vilfredo Pareto, ekonom Italia dari aliran matematis menurut Gide dan Rist. Contohnya pembagian dua kue di antara dua anak yang tidak bisa diubah lagi tanpa membuat salah satunya rugi.',
    lesson: 'teori-ekonomi/ekonomi-neoklasik/keseimbangan-umum',
  },
  {
    term: 'Ekonomi neoklasik',
    category: 'teori-ekonomi',
    aliases: ['Neoclassical economics'],
    definition:
      'Aliran yang memakai utilitas marginal dan keseimbangan untuk melanjutkan karya ekonom klasik. Gide dan Rist menyebut aliran baru itu pada dasarnya neoklasik, dan halaman Fakultas Ekonomi Cambridge menyebut Marshall salah satu pendirinya. Contohnya penjelasan harga kopi lewat permintaan dan penawaran sekaligus.',
    lesson: 'teori-ekonomi/ekonomi-neoklasik/alfred-marshall',
  },
  {
    term: 'Teori kuantitas uang',
    category: 'teori-ekonomi',
    aliases: ['Quantity theory of money'],
    definition:
      'Teori bahwa tingkat harga naik turun sebanding dengan jumlah uang, selama kebiasaan orang menyimpan uang tidak berubah. Keynes menulisnya sebagai n sama dengan p dikali k. Contohnya jumlah uang kartal yang berlipat dua sehingga harga ikut berlipat dua.',
    lesson: 'teori-ekonomi/keynes/keynes-dan-depresi-besar',
  },
  {
    term: 'Permintaan efektif',
    category: 'teori-ekonomi',
    aliases: ['Effective demand'],
    definition:
      'Belanja yang benar-benar dilakukan dan didukung daya beli, bukan sekadar keinginan. Dalam pandangan Keynesian, saat banyak pekerja dan mesin menganggur, besarnya belanja inilah yang menentukan berapa banyak yang diproduksi. Contohnya pabrik yang menambah giliran kerja hanya bila pesanan bertambah.',
    lesson: 'teori-ekonomi/keynes/permintaan-efektif',
  },
  {
    term: 'Hukum psikologis konsumsi',
    category: 'teori-ekonomi',
    aliases: ['Psychological law of consumption'],
    definition:
      'Rumusan Keynes, menurut siaran pers Nobel 1985, bahwa rumah tangga menambah konsumsi ketika pendapatannya naik, tetapi tidak sebanyak kenaikan pendapatannya. Contohnya keluarga yang pendapatannya naik Rp1.000.000 dan konsumsinya naik Rp600.000.',
    lesson: 'teori-ekonomi/keynes/permintaan-efektif',
  },
  {
    term: 'Pendapatan permanen',
    category: 'teori-ekonomi',
    aliases: ['Permanent income'],
    definition:
      'Bagian pendapatan yang dianggap seseorang akan terus diterima, berbeda dari bagian sementara. Menurut siaran pers Nobel 1985, Friedman pada 1957 berpendapat bagian permanen inilah yang menentukan konsumsi dan tabungan. Contohnya gaji bulanan, berbeda dari bonus sekali bayar.',
    lesson: 'teori-ekonomi/keynes/permintaan-efektif',
  },
  {
    term: 'Sintesis neoklasik',
    category: 'teori-ekonomi',
    aliases: ['Neoclassical synthesis'],
    definition:
      'Sebutan dalam bab ini untuk gabungan analisis jangka pendek Keynesian dan analisis jangka panjang klasik dan neoklasik yang berkembang sesudah Perang Dunia II. Siaran pers Nobel 1999 menyebut pendekatan keduanya sebagai rapprochement. Contohnya kurva penawaran agregat jangka pendek dan jangka panjang yang diajarkan berdampingan di Makroekonomi Bab 5.',
    lesson: 'teori-ekonomi/keynes/sintesis-neoklasik',
  },
  {
    term: 'Hipotesis siklus hidup',
    category: 'teori-ekonomi',
    aliases: ['Life-cycle hypothesis'],
    definition:
      'Gagasan Modigliani dan Brumberg bahwa orang meratakan konsumsinya sepanjang hidup, menabung selama masa kerja, dan memakai tabungan itu di hari tua. Contohnya pekerja yang menyisihkan sebagian gajinya selama empat puluh tahun untuk dua puluh tahun masa pensiun.',
    lesson: 'teori-ekonomi/keynes/sintesis-neoklasik',
  },
  {
    term: 'Monetarisme',
    category: 'teori-ekonomi',
    aliases: ['Monetarism'],
    definition:
      'Aliran yang menekankan peran jumlah uang dalam menjelaskan inflasi dan naik turunnya perekonomian. Menurut halaman fakta Nobel, Friedman dianggap pendirinya. Contohnya pandangan bahwa inflasi tinggi yang berlangsung lama selalu disertai pertumbuhan uang yang tinggi.',
    lesson: 'teori-ekonomi/monetarisme-austria/friedman-dan-teori-kuantitas',
  },
  {
    term: 'Persamaan pertukaran',
    category: 'teori-ekonomi',
    aliases: ['Equation of exchange', 'MV sama dengan PT'],
    definition:
      'Rumus yang menyatakan jumlah uang dikali perputarannya sama dengan tingkat harga dikali volume barang. Bank Indonesia menuliskannya MV sama dengan PT. Contohnya uang Rp100 yang berpindah tangan lima kali setahun membiayai belanja Rp500.',
    lesson: 'teori-ekonomi/monetarisme-austria/friedman-dan-teori-kuantitas',
  },
  {
    term: 'Perputaran uang',
    category: 'teori-ekonomi',
    aliases: ['Velocity of circulation'],
    definition:
      'Berapa kali rata-rata satu rupiah dipakai membayar dalam setahun. Bila orang memegang uang lebih lama, perputarannya turun. Contohnya rumah tangga yang mulai menyimpan gaji di tabungan alih-alih langsung membelanjakannya.',
    lesson: 'teori-ekonomi/monetarisme-austria/friedman-dan-teori-kuantitas',
  },
  {
    term: 'Saintisme',
    category: 'teori-ekonomi',
    aliases: ['Scientism'],
    definition:
      'Sikap meniru cara kerja ilmu alam secara mekanis untuk bidang yang berbeda. Hayek dalam kuliah Nobelnya mengutip definisinya sendiri dari sekitar tiga puluh tahun sebelumnya bahwa sikap ini justru tidak ilmiah dalam arti yang sebenarnya. Contohnya hanya mau mengakui penyebab yang ada datanya.',
    lesson: 'teori-ekonomi/monetarisme-austria/hayek-dan-batas-pengetahuan',
  },
  {
    term: 'Rancangan mekanisme',
    category: 'teori-ekonomi',
    aliases: ['Mechanism design'],
    definition:
      'Cabang teori ekonomi yang menanyakan aturan main seperti apa yang memberi hasil terbaik ketika setiap orang menyimpan informasi sendiri. Menurut penjelasan Nobel 2007, teori ini dimulai oleh Leonid Hurwicz pada 1960. Contohnya merancang aturan lelang supaya penawar mau menyebut nilai yang sebenarnya.',
    lesson: 'teori-ekonomi/monetarisme-austria/harga-sebagai-informasi',
  },
  {
    term: 'Keselarasan insentif',
    category: 'teori-ekonomi',
    aliases: ['Incentive compatibility'],
    definition:
      'Syarat bahwa setiap peserta paling diuntungkan bila bertindak jujur sesuai informasi pribadinya. Menurut penjelasan Nobel 2007, Hurwicz memperkenalkannya pada 1972. Contohnya aturan yang membuat orang tidak untung berpura-pura kurang membutuhkan sebuah fasilitas umum.',
    lesson: 'teori-ekonomi/monetarisme-austria/harga-sebagai-informasi',
  },
  {
    term: 'Ekspektasi rasional',
    category: 'teori-ekonomi',
    aliases: ['Rational expectations'],
    definition:
      'Menurut siaran pers Nobel 1995, perkiraan yang memanfaatkan informasi yang tersedia tanpa kesalahan sistematis seperti dalam teori sebelumnya, dan terus diperbarui saat informasi baru datang. Contohnya pedagang yang menaikkan harga begitu mendengar uang akan dicetak besar-besaran, bukan menunggu inflasi bulan depan.',
    lesson: 'teori-ekonomi/klasik-baru-keynesian-baru/ekspektasi-rasional-dan-kritik-lucas',
  },
  {
    term: 'Kritik Lucas',
    category: 'teori-ekonomi',
    aliases: ['Lucas critique'],
    definition:
      'Peringatan Lucas pada 1976 bahwa hubungan statistik dalam model ekonometrik makro ikut dibentuk oleh kebijakan yang berlaku saat datanya dikumpulkan, sehingga bisa berubah begitu kebijakannya berubah. Contohnya kurva Phillips yang bergeser ketika pemerintah mencoba memanfaatkannya.',
    lesson: 'teori-ekonomi/klasik-baru-keynesian-baru/ekspektasi-rasional-dan-kritik-lucas',
  },
  {
    term: 'Siklus bisnis riil',
    category: 'teori-ekonomi',
    aliases: ['Real business cycle'],
    definition:
      'Pandangan bahwa naik turunnya perekonomian bisa berasal dari guncangan pada sisi penawaran, terutama teknologi, bukan hanya dari permintaan atau uang. Contohnya produksi yang turun karena panen gagal walaupun daya beli tidak berubah.',
    lesson: 'teori-ekonomi/klasik-baru-keynesian-baru/siklus-bisnis-riil',
  },
  {
    term: 'Kalibrasi',
    category: 'teori-ekonomi',
    aliases: ['Calibration'],
    definition:
      'Cara memberi nilai pada parameter model dari pengetahuan di luar data siklus yang ingin dijelaskan, misalnya dari kajian pemakaian waktu atau perhitungan pertumbuhan, lalu membandingkan hasil simulasi model dengan data. Penjelasan Nobel 2004 menyebutnya bentuk penaksiran yang sederhana tetapi informatif.',
    lesson: 'teori-ekonomi/klasik-baru-keynesian-baru/siklus-bisnis-riil',
  },
  {
    term: 'Keynesian baru',
    category: 'teori-ekonomi',
    aliases: ['New Keynesian'],
    definition:
      'Menurut penjelasan Nobel 2004, analisis siklus bisnis yang memadukan cara Kydland dan Prescott dengan pendekatan yang lebih Keynesian, yaitu harga dan upah yang kaku. Contohnya model bank sentral yang memuat ekspektasi rasional sekaligus harga yang tidak bisa berubah setiap hari.',
    lesson: 'teori-ekonomi/klasik-baru-keynesian-baru/harga-kaku-dan-keynesian-baru',
  },
  {
    term: 'Persistensi inflasi',
    category: 'teori-ekonomi',
    aliases: ['Inflation persistence'],
    definition:
      'Menurut kertas kerja Bank Indonesia, seberapa lambat inflasi kembali ke tingkat jangka panjangnya sesudah terkena kejutan. Persistensi yang tinggi berarti persentase kenaikan harga sulit berubah. Contohnya derajat persistensi 0,8 sampai 0,9 yang dihitung untuk Indonesia.',
    lesson: 'teori-ekonomi/klasik-baru-keynesian-baru/harga-kaku-dan-keynesian-baru',
  },
  {
    term: 'Institusi',
    category: 'teori-ekonomi',
    aliases: ['Institution'],
    definition:
      'Menurut Veblen, pada dasarnya kebiasaan berpikir yang berlaku umum tentang hubungan dan peran tertentu dalam masyarakat. Contohnya anggapan bahwa keluarga terpandang wajib menjamu tamu secara besar-besaran.',
    lesson: 'teori-ekonomi/perilaku-institusional/veblen-dan-institusionalisme-lama',
  },
  {
    term: 'Konsumsi mencolok',
    category: 'teori-ekonomi',
    aliases: ['Conspicuous consumption'],
    definition:
      'Belanja yang tujuannya memperlihatkan kemampuan dan kedudukan, bukan hanya memenuhi kebutuhan. Veblen membahasnya dalam Bab Empat The Theory of the Leisure Class. Contohnya pesta dan hadiah mahal yang menurut Veblen menjadi sarana mendapat nama baik.',
    lesson: 'teori-ekonomi/perilaku-institusional/veblen-dan-institusionalisme-lama',
  },
  {
    term: 'Biaya transaksi',
    category: 'teori-ekonomi',
    aliases: ['Transaction costs'],
    definition:
      'Menurut siaran pers Nobel 1991, biaya membuat dan menjalankan kontrak serta mengelola organisasi, di luar biaya produksi dan pengangkutan. Contohnya waktu dan ongkos mencari penjual, menawar harga, dan memeriksa apakah barang yang dikirim sesuai pesanan.',
    lesson: 'teori-ekonomi/perilaku-institusional/biaya-transaksi-dan-institusi',
  },
  {
    term: 'Kekhususan aset',
    category: 'teori-ekonomi',
    aliases: ['Asset specificity'],
    definition:
      'Sejauh mana sebuah aset hanya bernilai dalam hubungan dengan mitra tertentu. Siaran pers Nobel 2009 menyebutnya ciri aset yang khusus untuk sebuah hubungan. Contohnya pabrik gula yang tidak berguna tanpa tebu dari lahan di sekitarnya.',
    lesson: 'teori-ekonomi/perilaku-institusional/biaya-transaksi-dan-institusi',
  },
  {
    term: 'Rasionalitas terbatas',
    category: 'teori-ekonomi',
    aliases: ['Bounded rationality'],
    definition:
      'Kemampuan bertindak rasional yang dibatasi kurangnya pengetahuan tentang semua akibat keputusan dan oleh ikatan pribadi dan sosial, menurut siaran pers Nobel 1978 tentang Herbert Simon. Contohnya pemilik toko yang memilih pemasok pertama yang cukup baik tanpa membandingkan semua pemasok.',
    lesson: 'teori-ekonomi/perilaku-institusional/rasionalitas-terbatas-dan-ekonomi-perilaku',
  },
  {
    term: 'Teori prospek',
    category: 'teori-ekonomi',
    aliases: ['Prospect theory'],
    definition:
      'Teori keputusan dalam ketidakpastian dari Kahneman dan Tversky, yang menekankan bahwa orang lebih peka terhadap selisih dari titik acuan daripada terhadap hasil mutlaknya. Contohnya rasa rugi kehilangan Rp100.000 yang lebih kuat daripada rasa senang menemukan Rp100.000.',
    lesson: 'teori-ekonomi/perilaku-institusional/rasionalitas-terbatas-dan-ekonomi-perilaku',
  },
  {
    term: 'Asas kekeluargaan',
    category: 'teori-ekonomi',
    aliases: ['Kekeluargaan'],
    definition:
      'Dasar susunan perekonomian dalam Pasal 33 ayat (1) UUD 1945. Menurut kutipan Hatta dalam putusan Mahkamah Konstitusi 2014, istilah ini berasal dari Taman Siswa, untuk menunjukkan guru dan murid yang hidup bersama seperti satu keluarga. Contohnya anggota koperasi yang saling membantu seperti saudara.',
    lesson: 'teori-ekonomi/pemikiran-ekonomi-indonesia/hatta-dan-koperasi',
  },
  {
    term: 'Demokrasi ekonomi',
    category: 'teori-ekonomi',
    definition:
      'Menurut Penjelasan Pasal 33, produksi dikerjakan oleh semua, untuk semua, di bawah pimpinan atau penilikan anggota masyarakat, dengan kemakmuran masyarakat yang diutamakan. Sejak 2002 istilah ini masuk ke batang tubuh lewat Pasal 33 ayat (4). Contohnya usaha yang dimiliki dan diawasi banyak orang, bukan satu pemilik.',
    lesson: 'teori-ekonomi/pemikiran-ekonomi-indonesia/hatta-dan-koperasi',
  },
  {
    term: 'Sertifikat modal koperasi',
    category: 'teori-ekonomi',
    definition:
      'Menurut Undang-Undang Nomor 17 Tahun 2012, bagian modal koperasi yang wajib dibeli anggota di samping setoran pokok. Mahkamah menilai kewajiban ini menggeser koperasi ke arah kumpulan modal. Contohnya anggota yang wajib menambah sertifikat modal ketika koperasi merugi.',
    lesson: 'teori-ekonomi/pemikiran-ekonomi-indonesia/koperasi-di-mahkamah-konstitusi',
  },
  {
    term: 'Ekonomi Pancasila',
    category: 'teori-ekonomi',
    definition:
      'Menurut Naskah Komprehensif, konsep sistem ekonomi dari Prof. Dr. Mubyarto, yang dalam bagian penutup buku itu dihadapkan dengan sistem ekonomi pasar. Contohnya pandangan bahwa baik buruknya perekonomian nasional ikut menentukan tinggi rendahnya kesejahteraan sosial.',
    lesson: 'teori-ekonomi/pemikiran-ekonomi-indonesia/perdebatan-pasal-33-dan-ekonomi-pancasila',
  },
  {
    term: 'Efisiensi berkeadilan',
    category: 'teori-ekonomi',
    definition:
      'Salah satu prinsip penyelenggaraan perekonomian dalam Pasal 33 ayat (4) hasil perubahan. Menurut penutup Naskah Komprehensif, prinsip kebersamaan dan efisiensi berkeadilan menunjukkan keberpihakan pada kesejahteraan sosial, bukan kesejahteraan orang seorang saja. Contohnya kebijakan yang mencari biaya terendah tanpa mengorbankan kelompok lemah.',
    lesson: 'teori-ekonomi/pemikiran-ekonomi-indonesia/perdebatan-pasal-33-dan-ekonomi-pancasila',
  },
  /* Rust Dasar (plans/jalur-rust/). Every message and number below is copied from a lesson transcript
     or from kasus/cs-rust-dasar.sh, both run with Rust 1.100.1. */
  {
    term: 'Compiler',
    category: 'rust-dasar',
    aliases: ['rustc'],
    definition:
      'Program yang membaca seluruh source code, memeriksanya, lalu mengubahnya menjadi executable yang bisa dijalankan komputer. Compiler Rust bernama `rustc`, dan materi ini memakai `rustc 1.100.1`. Kalau source code melanggar aturan bahasa, compiler menolak membuat executable dan menjelaskan alasannya lewat pesan error.',
    lesson: 'rust-dasar/memulai-rust/apa-itu-rust',
  },
  {
    term: 'rustup',
    category: 'rust-dasar',
    aliases: ['rustup update', 'rustup show'],
    definition:
      'Program kecil yang memasang, memperbarui, dan mengatur versi Rust di komputer. `rustup update` memperbarui ke versi stable terbaru, yang dirilis setiap enam minggu, dan `rustup show` menampilkan toolchain yang sedang aktif.',
    lesson: 'rust-dasar/memulai-rust/memasang-rust',
  },
  {
    term: 'Toolchain',
    category: 'rust-dasar',
    aliases: ['host tuple', 'stable'],
    definition:
      'Satu paket lengkap alat untuk membuat program Rust, yaitu `rustc`, Cargo, dan standard library, dalam satu versi untuk satu jenis komputer. Nama bawaannya di Linux adalah `stable-x86_64-unknown-linux-gnu`. Bagian depannya channel, dan sisanya host tuple, yaitu jenis prosesor, sistem operasi, dan library sistem.',
    lesson: 'rust-dasar/memulai-rust/memasang-rust',
  },
  {
    term: 'Macro',
    category: 'rust-dasar',
    aliases: ['println!', 'print!', 'format!'],
    definition:
      'Kode yang menghasilkan kode lain sebelum di-compile. Cirinya tanda seru di ujung nama, misalnya `println!`. Tanda seru itu berarti yang dipanggil macro, bukan fungsi biasa, sehingga aturannya tidak selalu sama dengan fungsi.',
    lesson: 'rust-dasar/memulai-rust/program-pertama',
  },
  {
    term: 'rustfmt',
    category: 'rust-dasar',
    aliases: ['cargo fmt'],
    definition:
      'Alat resmi yang merapikan tata letak kode Rust secara otomatis dan ikut terpasang bersama Rust. Perintah `rustfmt src/main.rs` langsung mengubah isi file itu, mengatur spasi, baris baru, dan indentasi empat spasi sesuai Rust Style Guide.',
    lesson: 'rust-dasar/memulai-rust/program-pertama',
  },
  {
    term: 'Cargo',
    category: 'rust-dasar',
    aliases: ['cargo new', 'cargo run', 'cargo check', 'cargo build'],
    definition:
      'Build system sekaligus package manager resmi Rust. `cargo new kasir` membuat project, `cargo check` memeriksa kode tanpa membuat executable, `cargo build` meng-compile ke `target/debug`, dan `cargo run` membangun bila ada perubahan lalu menjalankan hasilnya.',
    lesson: 'rust-dasar/memulai-rust/cargo',
  },
  {
    term: 'Crate',
    category: 'rust-dasar',
    aliases: ['package'],
    definition:
      'Satuan kode yang di-compile Rust sekaligus. Program kasir adalah satu crate, dan kode buatan orang lain yang nanti dipakai sebagai dependency juga berupa crate. Hubungan package dan crate dibahas rinci di Rust Menengah.',
    lesson: 'rust-dasar/memulai-rust/cargo',
  },
  {
    term: 'Cargo.toml dan Cargo.lock',
    category: 'rust-dasar',
    aliases: ['Cargo.toml', 'Cargo.lock', 'manifest'],
    definition:
      '`Cargo.toml` adalah file pengaturan project yang ditulis sendiri, berisi nama, versi, edition, dan daftar dependency. `Cargo.lock` dibuat otomatis oleh Cargo saat build pertama dan mencatat versi persis setiap dependency, sehingga tidak perlu disunting dengan tangan.',
    lesson: 'rust-dasar/memulai-rust/cargo',
  },
  {
    term: 'Profile dev dan release',
    category: 'rust-dasar',
    aliases: ['--release', 'target/release'],
    definition:
      'Dua kumpulan pengaturan compile. Profile `dev` dipakai `cargo build` dan `cargo run`, cepat di-compile tetapi belum dioptimalkan. Profile `release` dipakai `cargo build --release`, lebih lama di-compile tetapi programnya lebih cepat. Bedanya terasa juga pada overflow, yang panic di dev dan berputar diam-diam di release.',
    lesson: 'rust-dasar/memulai-rust/cargo',
  },
  {
    term: 'Diagnostic',
    category: 'rust-dasar',
    aliases: ['error', 'warning'],
    definition:
      'Sebutan untuk setiap pesan compiler tentang kodemu. Error menghentikan compile sehingga executable tidak dibuat. Warning hanya memperingatkan sesuatu yang mencurigakan, misalnya `unused variable`, dan program tetap berjalan. Bila error-nya banyak, bereskan dari yang teratas lebih dulu.',
    lesson: 'rust-dasar/memulai-rust/membaca-error-compiler',
  },
  {
    term: 'Error code',
    category: 'rust-dasar',
    aliases: ['rustc --explain', 'E0308'],
    definition:
      'Kode berbentuk huruf E dan empat angka di dalam kurung siku, misalnya `E0308`. Penjelasan lengkapnya, beserta contoh kode yang salah dan perbaikannya, dibaca dengan `rustc --explain E0308`. Tidak semua error punya kode, misalnya titik koma yang hilang.',
    lesson: 'rust-dasar/memulai-rust/membaca-error-compiler',
  },
  {
    term: 'Variabel dan let',
    category: 'rust-dasar',
    aliases: ['let', 'binding'],
    definition:
      'Variabel dibuat dengan kata kunci `let`, misalnya `let stok_cup = 120;`. Nama variabel ditulis snake_case, huruf kecil dengan garis bawah di antara kata. Variabel hanya berlaku di dalam blok kurung kurawal tempat ia dibuat, yang disebut scope.',
    lesson: 'rust-dasar/nilai-dan-tipe/variabel-dan-mut',
  },
  {
    term: 'Immutable dan mut',
    category: 'rust-dasar',
    aliases: ['mut', 'E0384'],
    definition:
      'Variabel Rust immutable secara bawaan, artinya nilainya tidak bisa diubah sesudah dibuat. Assignment kedua ke variabel tanpa `mut` ditolak dengan E0384, `cannot assign twice to immutable variable`. Tulis `let mut stok = 20;` bila nilainya memang akan berubah.',
    lesson: 'rust-dasar/nilai-dan-tipe/variabel-dan-mut',
  },
  {
    term: 'Shadowing',
    category: 'rust-dasar',
    definition:
      'Membuat variabel baru dengan nama yang sama lewat `let` lagi, misalnya `let harga = harga * 2;`. Variabel lama tidak diubah, hanya tertutup oleh yang baru. Berbeda dengan `mut`, shadowing boleh mengganti tipe, misalnya teks ketikan menjadi angka dengan nama yang sama.',
    lesson: 'rust-dasar/nilai-dan-tipe/variabel-dan-mut',
  },
  {
    term: 'Type inference dan type annotation',
    category: 'rust-dasar',
    aliases: ['type annotation', 'statically typed'],
    definition:
      'Rust statically typed, setiap nilai punya tipe yang pasti sejak compile. Type inference adalah kemampuan compiler menyimpulkan tipe itu sendiri, misalnya `let jumlah = 3;` menjadi integer. Type annotation menulis tipenya secara langsung, misalnya `let total: u32 = 54_000;`, dan wajib bila compiler tidak bisa menyimpulkannya.',
    lesson: 'rust-dasar/nilai-dan-tipe/integer-dan-float',
  },
  {
    term: 'Integer dan float',
    category: 'rust-dasar',
    aliases: ['u32', 'i32', 'u8', 'usize', 'f64'],
    definition:
      'Integer adalah angka bulat. Huruf `u` berarti unsigned, tanpa nilai negatif, huruf `i` berarti signed, dan angkanya jumlah bit, sehingga `u8` mencakup 0 sampai 255. `usize` dipakai untuk panjang dan index. Float seperti `f64` adalah angka berkoma. Pembagian integer membuang pecahan, `7 / 2` hasilnya 3, sedangkan `7.0 / 2.0` hasilnya 3.5.',
    lesson: 'rust-dasar/nilai-dan-tipe/integer-dan-float',
  },
  {
    term: 'Overflow',
    category: 'rust-dasar',
    aliases: ['attempt to add with overflow'],
    definition:
      'Keadaan saat hasil hitungan melewati batas tipe. Untuk `u8`, 250 ditambah 10 membuat program debug berhenti dengan panic `attempt to add with overflow`, sedangkan program release mencetak 4 karena angkanya berputar ke awal tanpa peringatan.',
    lesson: 'rust-dasar/nilai-dan-tipe/integer-dan-float',
  },
  {
    term: 'Panic',
    category: 'rust-dasar',
    aliases: ['panicked at'],
    definition:
      'Program berhenti di tengah jalan karena menemukan keadaan yang tidak boleh terjadi, lalu mencetak baris `panicked at` beserta lokasi dan pesannya. Contohnya overflow, index di luar array, dan `unwrap` pada `None`. Berbeda dengan error compiler yang mencegah program dibuat, panic terjadi saat program sudah berjalan.',
    lesson: 'rust-dasar/nilai-dan-tipe/integer-dan-float',
  },
  {
    term: 'char dan UTF-8',
    category: 'rust-dasar',
    aliases: ['char', 'Unicode', 'len'],
    definition:
      '`char` menyimpan satu karakter Unicode dan ditulis dengan tanda petik satu, misalnya `\'A\'`. Teks Rust disimpan sebagai UTF-8, satu sampai empat byte per karakter. Karena itu `"★★★★".len()` hasilnya 12, jumlah byte, sedangkan `.chars().count()` hasilnya 4, jumlah karakter.',
    lesson: 'rust-dasar/nilai-dan-tipe/bool-dan-char',
  },
  {
    term: 'Tuple',
    category: 'rust-dasar',
    aliases: ['destructuring'],
    definition:
      'Kumpulan beberapa nilai yang tipenya boleh berbeda, ditulis di antara kurung biasa, misalnya `("Latte", 22_000)`. Panjangnya tetap. Isinya dibaca dengan titik dan nomor seperti `.0`, atau dibongkar sekaligus lewat destructuring, `let (nama, harga) = ("Latte", 22_000);`.',
    lesson: 'rust-dasar/nilai-dan-tipe/tuple-dan-array',
  },
  {
    term: 'Array',
    category: 'rust-dasar',
    aliases: ['index out of bounds'],
    definition:
      'Deretan nilai bertipe sama dengan panjang tetap, misalnya `let harga_menu: [u32; 3] = [18_000, 15_000, 22_000];`. Index dimulai dari 0. Index 3 pada array tiga elemen membuat panic `index out of bounds: the len is 3 but the index is 3`. Untuk daftar yang bisa bertambah panjang dipakai vector, `Vec`.',
    lesson: 'rust-dasar/nilai-dan-tipe/tuple-dan-array',
  },
  {
    term: 'Unit',
    category: 'rust-dasar',
    aliases: ['()'],
    definition:
      'Tuple tanpa isi, ditulis sepasang kurung kosong. Statement, blok yang berakhir dengan titik koma, dan fungsi tanpa tipe hasil menghasilkan unit. Di pesan compiler, `found ()` hampir selalu berarti ada nilai yang hilang karena titik koma atau tipe hasil yang terlupa.',
    lesson: 'rust-dasar/nilai-dan-tipe/tuple-dan-array',
  },
  {
    term: 'Konstanta',
    category: 'rust-dasar',
    aliases: ['const', 'SCREAMING_SNAKE_CASE'],
    definition:
      'Nilai bernama yang tidak pernah berubah, dibuat dengan `const`, misalnya `const MAKS_GELAS: u32 = 10;`. Berbeda dengan variabel, konstanta tidak bisa diberi `mut`, tipenya wajib ditulis, nilainya harus bisa dihitung saat compile, dan namanya ditulis huruf besar semua dengan garis bawah.',
    lesson: 'rust-dasar/nilai-dan-tipe/konstanta-dan-format',
  },
  {
    term: 'Format string',
    category: 'rust-dasar',
    aliases: ['placeholder', 'width', 'precision'],
    definition:
      'Teks pertama di dalam `println!` atau `format!` yang berisi tulisan biasa dan placeholder kurung kurawal. `{harga}` mencetak variabel langsung, `{:>8}` rata kanan lebar 8, `{:03}` mengisi nol di depan, dan `{:.2}` memberi dua angka di belakang koma dengan pembulatan ke genap terdekat, sehingga `{:.0}` untuk 2.5 menghasilkan 2.',
    lesson: 'rust-dasar/nilai-dan-tipe/konstanta-dan-format',
  },
  {
    term: 'Result',
    category: 'rust-dasar',
    aliases: ['Ok', 'Err', 'expect'],
    definition:
      'Tipe hasil untuk pekerjaan yang bisa gagal, berisi `Ok` dengan hasilnya atau `Err` dengan keterangan kegagalannya. `read_line` dan `parse` sama-sama mengembalikan `Result`. Method `expect` mengeluarkan isi `Ok`, atau menghentikan program dengan panic berisi pesan yang ditulis bila hasilnya `Err`.',
    lesson: 'rust-dasar/nilai-dan-tipe/input-dan-parse',
  },
  {
    term: 'parse dan trim',
    category: 'rust-dasar',
    aliases: ['parse', 'trim', 'read_line'],
    definition:
      '`read_line` menyimpan ketikan beserta baris barunya, sehingga ketikan 42 tersimpan sebagai `"42\\n"`. `trim` membuang spasi dan baris baru di awal dan akhir teks, lalu `parse` mengubah teks menjadi tipe tujuan yang ditulis lewat annotation. Tanpa `trim`, parse ke angka gagal.',
    lesson: 'rust-dasar/nilai-dan-tipe/input-dan-parse',
  },
  {
    term: 'Signature',
    category: 'rust-dasar',
    aliases: ['fn', 'parameter', 'return value'],
    definition:
      'Baris pembuka definisi fungsi, yaitu nama, parameter beserta tipenya, dan tipe hasilnya, misalnya `fn subtotal(harga: u32, jumlah: u32) -> u32`. Setiap parameter wajib bertipe. Compiler memeriksa setiap pemanggilan terhadap signature, sehingga argumen yang salah tipe ditolak sebelum program berjalan.',
    lesson: 'rust-dasar/fungsi-dan-alur/fungsi-dan-parameter',
  },
  {
    term: 'Statement',
    category: 'rust-dasar',
    definition:
      'Instruksi yang mengerjakan sesuatu tetapi tidak menghasilkan nilai, misalnya `let y = 6;` dan definisi fungsi. Karena tidak bernilai, statement tidak bisa ditaruh di sisi kanan `let` lain. Menambah titik koma di ujung sebuah expression mengubahnya menjadi statement yang hasilnya unit.',
    lesson: 'rust-dasar/fungsi-dan-alur/statement-dan-expression',
  },
  {
    term: 'Expression',
    category: 'rust-dasar',
    aliases: ['block expression', 'nilai kembalian'],
    definition:
      'Bagian kode yang dihitung menjadi sebuah nilai, misalnya `harga * jumlah` atau pemanggilan fungsi. Blok kurung kurawal juga expression yang bernilai expression terakhirnya. Itu sebabnya expression terakhir tanpa titik koma di badan fungsi menjadi nilai kembalian, dan menambah titik koma di sana membuat E0308.',
    lesson: 'rust-dasar/fungsi-dan-alur/statement-dan-expression',
  },
  {
    term: 'if sebagai expression',
    category: 'rust-dasar',
    aliases: ['if', 'else if', 'early return'],
    definition:
      'Di Rust, `if` menghasilkan nilai, sehingga bisa ditulis `let ongkir = if jarak > 5 { 10_000 } else { 0 };`. Syaratnya wajib bertipe `bool`, dan setiap cabang harus menghasilkan tipe yang sama. Cabang yang berbeda tipe ditolak dengan E0308, dan pesannya menyebut tipe `if` dan `else` tidak cocok.',
    lesson: 'rust-dasar/fungsi-dan-alur/if-sebagai-expression',
  },
  {
    term: 'Range',
    category: 'rust-dasar',
    aliases: ['..', '..='],
    definition:
      'Deretan angka berurutan. `1..3` berarti 1 dan 2, berhenti sebelum 3, sedangkan `1..=3` berarti 1, 2, dan 3. Range sering dipakai bersama `for` untuk mengulang sejumlah kali, dan di dalam kurung siku untuk membuat slice, misalnya `&teks[0..4]`.',
    lesson: 'rust-dasar/fungsi-dan-alur/perulangan',
  },
  {
    term: 'Perulangan',
    category: 'rust-dasar',
    aliases: ['for', 'while', 'loop', 'break', 'continue'],
    definition:
      '`for` mengulang setiap elemen array atau range dan tidak mungkin keluar batas. `while` mengulang selama syarat masih benar. `loop` mengulang terus sampai `break`, dan `break` di dalam `loop` boleh membawa nilai yang menjadi hasil seluruh `loop`. `continue` melompat ke putaran berikutnya.',
    lesson: 'rust-dasar/fungsi-dan-alur/perulangan',
  },
  {
    term: 'Ownership',
    category: 'rust-dasar',
    aliases: ['owner', 'drop'],
    definition:
      'Aturan tentang siapa pemilik setiap nilai dan kapan nilai itu dilepas dari memori. Setiap nilai punya tepat satu pemilik, dan saat pemiliknya keluar dari scope, nilainya dilepas otomatis. Compiler memeriksa aturan ini saat compile, sehingga tidak memperlambat program saat berjalan.',
    lesson: 'rust-dasar/ownership/ownership-dan-move',
  },
  {
    term: 'Stack dan heap',
    category: 'rust-dasar',
    aliases: ['stack', 'heap'],
    definition:
      'Dua bagian memori. Stack menyimpan nilai berukuran tetap yang diketahui saat compile, misalnya `u32` yang selalu empat byte, dan bekerja seperti tumpukan piring. Heap menyimpan data yang ukurannya bisa berubah, misalnya isi `String`, dengan meminta ruang kosong lalu menyimpan alamatnya.',
    lesson: 'rust-dasar/ownership/ownership-dan-move',
  },
  {
    term: 'String',
    category: 'rust-dasar',
    aliases: ['String::from', 'to_string', '&str'],
    definition:
      'Tipe teks dari standard library yang isinya disimpan di heap sehingga bisa bertambah panjang. Dibuat dengan `String::from("Latte")`, `"Latte".to_string()`, atau `String::new()`. Berbeda dengan string literal bertipe `&str`, yang ditulis langsung di kode dan tidak bisa diubah.',
    lesson: 'rust-dasar/ownership/ownership-dan-move',
  },
  {
    term: 'Move',
    category: 'rust-dasar',
    aliases: ['E0382', 'borrow of moved value'],
    definition:
      'Perpindahan kepemilikan nilai ke variabel lain atau ke parameter fungsi. Sesudah `let b = a;` untuk `String`, variabel `a` tidak berlaku lagi, dan memakainya ditolak dengan E0382, `borrow of moved value`. Aturan ini mencegah double free, memori yang sama dilepas dua kali.',
    lesson: 'rust-dasar/ownership/ownership-dan-move',
  },
  {
    term: 'Clone',
    category: 'rust-dasar',
    aliases: ['clone', 'deep copy'],
    definition:
      'Method yang membuat salinan penuh sebuah nilai, termasuk data di heap. Sesudah `let b = a.clone();`, `a` dan `b` sama-sama bisa dipakai karena masing-masing punya data sendiri. Clone memakan waktu dan memori, jadi dipakai bila memang butuh dua salinan, bukan sekadar untuk membungkam error.',
    lesson: 'rust-dasar/ownership/clone-dan-copy',
  },
  {
    term: 'Copy',
    category: 'rust-dasar',
    aliases: ['trait'],
    definition:
      'Kemampuan disalin otomatis yang dimiliki tipe yang seluruh datanya di stack, misalnya integer, `bool`, `char`, dan float. Sesudah `let y = x;` untuk integer, `x` tetap bisa dipakai. `String`, struct, dan enum buatan sendiri tidak `Copy`, sehingga ikut aturan move. Kemampuan seperti ini disebut trait.',
    lesson: 'rust-dasar/ownership/clone-dan-copy',
  },
  {
    term: 'Reference dan borrowing',
    category: 'rust-dasar',
    aliases: ['&', 'reference', 'borrowing'],
    definition:
      'Reference menunjuk ke nilai lain tanpa memilikinya, ditulis dengan `&`, misalnya `&catatan`. Membuat reference disebut borrowing, meminjam. Pemiliknya tetap pemilik, dan saat reference berhenti dipakai, nilainya tidak ikut dilepas. Reference dijamin selalu menunjuk ke nilai yang sah.',
    lesson: 'rust-dasar/ownership/reference-dan-borrowing',
  },
  {
    term: 'Dangling reference',
    category: 'rust-dasar',
    aliases: ['E0106', 'missing lifetime specifier'],
    definition:
      'Reference yang menunjuk ke memori yang sudah dilepas. Rust mencegahnya saat compile. Fungsi `fn nama() -> &String` yang mengembalikan pinjaman ke variabel di dalamnya ditolak dengan E0106, `missing lifetime specifier`. Perbaikannya mengembalikan `String` itu sendiri.',
    lesson: 'rust-dasar/ownership/reference-dan-borrowing',
  },
  {
    term: 'Lifetime',
    category: 'rust-dasar',
    aliases: ['lifetime annotation'],
    definition:
      'Rentang waktu sebuah reference sah, dari dibuat sampai terakhir dipakai. Compiler memeriksa bahwa nilai yang dipinjam hidup minimal selama pinjamannya. Lifetime biasanya tidak perlu ditulis, dan cara menulisnya sendiri dibahas di Rust Menengah.',
    lesson: 'rust-dasar/ownership/reference-dan-borrowing',
  },
  {
    term: 'Mutable reference',
    category: 'rust-dasar',
    aliases: ['&mut', 'E0499'],
    definition:
      'Pinjaman yang boleh mengubah nilai, ditulis `&mut`, misalnya `tambah(&mut stok);`. Variabel asalnya harus `let mut`. Untuk satu nilai, boleh ada banyak reference biasa atau tepat satu `&mut` pada saat yang sama. Dua `&mut` yang aktif bersamaan ditolak dengan E0499.',
    lesson: 'rust-dasar/ownership/mutable-reference',
  },
  {
    term: 'Dereference',
    category: 'rust-dasar',
    aliases: ['*'],
    definition:
      'Mengikuti reference ke nilai yang ditunjuknya, ditulis tanda bintang di depan nama reference, misalnya `*stok += 1;`. Untuk memanggil method, Rust mengikuti reference secara otomatis, tetapi untuk operasi hitung seperti `+=` pada angka, tanda bintang wajib ditulis.',
    lesson: 'rust-dasar/ownership/mutable-reference',
  },
  {
    term: 'Borrow checker',
    category: 'rust-dasar',
    aliases: ['data race'],
    definition:
      'Bagian compiler yang memeriksa aturan pinjam dan memastikan setiap reference sah. Dengan menolak dua `&mut` sekaligus, borrow checker mencegah data race, yaitu dua akses ke data yang sama pada waktu yang sama dengan minimal satu yang menulis.',
    lesson: 'rust-dasar/ownership/mutable-reference',
  },
  {
    term: 'Slice',
    category: 'rust-dasar',
    aliases: ['&str', 'string slice', '&[u32]'],
    definition:
      'Pinjaman ke sebagian isi teks atau array yang berurutan, tanpa menyalinnya. `&teks[0..4]` untuk teks Kopi susu menghasilkan `"Kopi"`, dan `&teks[5..]` menghasilkan `"susu"`. Slice teks bertipe `&str`, dan string literal juga `&str`, pinjaman ke teks di dalam executable.',
    lesson: 'rust-dasar/ownership/slice-dan-str',
  },
  {
    term: 'Char boundary',
    category: 'rust-dasar',
    aliases: ['not a char boundary'],
    definition:
      'Batas antara dua karakter di dalam teks UTF-8. Posisi awal dan akhir slice teks harus jatuh di batas ini. `&teks[0..1]` pada teks yang diawali ☕, yang memakai tiga byte, membuat panic `byte index 1 is not a char boundary`.',
    lesson: 'rust-dasar/ownership/slice-dan-str',
  },
  {
    term: 'Deref coercion',
    category: 'rust-dasar',
    aliases: ['owned', 'borrowed'],
    definition:
      'Pengubahan otomatis saat `&String` dikirim ke parameter `&str`, sehingga satu fungsi `fn panjang(teks: &str)` menerima `&String` maupun string literal. Itu sebabnya parameter teks yang hanya dibaca sebaiknya `&str`. `String` disebut owned karena dimiliki, `&str` disebut borrowed karena dipinjam.',
    lesson: 'rust-dasar/ownership/string-dan-str-dalam-fungsi',
  },
  {
    term: 'Struct',
    category: 'rust-dasar',
    aliases: ['field', 'instance'],
    definition:
      'Tipe buatan sendiri yang mengelompokkan beberapa nilai bernama, misalnya `struct Menu { nama: String, harga: u32 }`. Setiap nilai bernama disebut field, dan satu nilai bertipe struct disebut instance. Nama struct ditulis dengan huruf besar di awal setiap kata.',
    lesson: 'rust-dasar/struct-dan-enum/struct',
  },
  {
    term: '#[derive(Debug)]',
    category: 'rust-dasar',
    aliases: ['Debug', '{:?}', '{:#?}'],
    definition:
      'Attribute yang ditulis tepat di atas definisi struct atau enum supaya bisa dicetak dengan `{:?}`, atau `{:#?}` yang bersusun satu field per baris. Tanpa baris ini, Rust tidak tahu bagaimana tipe buatan sendiri seharusnya ditampilkan.',
    lesson: 'rust-dasar/struct-dan-enum/struct',
  },
  {
    term: 'Struct update syntax',
    category: 'rust-dasar',
    aliases: ['field init shorthand', '..'],
    definition:
      'Bentuk `Menu { harga: 20_000, ..kopi }`, yang mengambil field lain dari `kopi`. Bentuk ini memindahkan data seperti `let`, sehingga field `String` ikut move dan `kopi.nama` ditolak dengan E0382. Bentuk singkat lainnya, field init shorthand, menulis `Menu { nama, harga }` bila nama variabel sama dengan nama field.',
    lesson: 'rust-dasar/struct-dan-enum/struct',
  },
  {
    term: 'Tuple struct',
    category: 'rust-dasar',
    aliases: ['.0'],
    definition:
      'Struct yang field-nya tidak bernama, misalnya `struct Rupiah(u32);`, dan isinya dibaca dengan `.0`. Setiap tuple struct adalah tipe tersendiri, sehingga `Rupiah` dan `Gram` tidak bisa tertukar walaupun sama-sama berisi satu `u32`.',
    lesson: 'rust-dasar/struct-dan-enum/struct',
  },
  {
    term: 'Method dan impl',
    category: 'rust-dasar',
    aliases: ['impl', 'self', '&self', '&mut self'],
    definition:
      'Method adalah fungsi milik sebuah tipe yang ditulis di dalam blok `impl`, dengan parameter pertama `self`. `&self` meminjam instance untuk dibaca, `&mut self` meminjamnya untuk diubah, dan `self` mengambil kepemilikannya. Dipanggil dengan titik, misalnya `latte.total(2)`.',
    lesson: 'rust-dasar/struct-dan-enum/method-dan-impl',
  },
  {
    term: 'Associated function',
    category: 'rust-dasar',
    aliases: ['Self', 'new', '::'],
    definition:
      'Fungsi di dalam blok `impl` tanpa parameter `self`, sehingga dipanggil lewat nama tipe dan dua titik dua, misalnya `Menu::new("Latte", 22_000)`, sama seperti `String::from`. Sering dipakai sebagai pembuat instance dan dinamai `new`. Di dalam `impl`, `Self` berarti tipe itu sendiri.',
    lesson: 'rust-dasar/struct-dan-enum/method-dan-impl',
  },
  {
    term: 'Enum',
    category: 'rust-dasar',
    aliases: ['varian', 'variant'],
    definition:
      'Tipe buatan sendiri yang nilainya selalu tepat satu dari daftar varian, misalnya `enum Ukuran { Kecil, Besar }`. Varian ditulis dengan nama tipe dan dua titik dua, `Ukuran::Besar`. Varian juga bisa membawa data, misalnya varian berbentuk struct `Tunai { diterima: u32, kembalian: u32 }`.',
    lesson: 'rust-dasar/struct-dan-enum/enum-dan-match',
  },
  {
    term: 'match',
    category: 'rust-dasar',
    aliases: ['arm', 'exhaustive', 'E0004', '_'],
    definition:
      'Expression yang mencocokkan nilai dengan beberapa pola dan menjalankan arm pertama yang cocok. `match` wajib exhaustive, mencakup setiap kemungkinan. Varian yang tidak punya arm ditolak dengan E0004, `non-exhaustive patterns`. Pola penampung `_` menangani semua sisa, pola range seperti `1..=5` mencakup deretan angka, dan `|` menggabung dua pola.',
    lesson: 'rust-dasar/struct-dan-enum/enum-dan-match',
  },
  {
    term: 'Option',
    category: 'rust-dasar',
    aliases: ['Some', 'None', 'unwrap', 'unwrap_or'],
    definition:
      'Enum dari standard library untuk nilai yang mungkin ada, `Some` berisi nilainya, dan mungkin tidak ada, `None`. Rust tidak punya null. `daftar.get(5)` pada daftar pendek menghasilkan `None`, bukan panic. `unwrap_or(0)` memberi nilai cadangan, sedangkan `unwrap` pada `None` membuat panic.',
    lesson: 'rust-dasar/struct-dan-enum/option',
  },
  {
    term: 'if let dan let else',
    category: 'rust-dasar',
    aliases: ['if let', 'let else', 'diverge'],
    definition:
      '`if let Some(menu) = daftar.get(0)` menjalankan blok hanya bila polanya cocok, bentuk singkat `match` dengan satu pola. `let Some(menu) = daftar.get(i) else { return; };` mengambil isinya atau keluar. Blok `else` itu wajib diverge, keluar lewat `return`, `continue`, `break`, atau panic.',
    lesson: 'rust-dasar/struct-dan-enum/if-let-dan-let-else',
  },
  {
    term: 'checked_sub',
    category: 'rust-dasar',
    aliases: ['checked_add'],
    definition:
      'Pengurangan aman yang mengembalikan `Option`. Untuk stok 3, `stok.checked_sub(5)` hasilnya `None` karena di bawah nol, dan `stok.checked_sub(2)` hasilnya `Some(1)`. Program kasir sub-bab 5.6 memakainya untuk menolak uang tunai yang kurang dari total bayar.',
    lesson: 'rust-dasar/struct-dan-enum/option',
  },
  /* Rust Menengah (plans/jalur-rust/). Every claim below is taken from a lesson terms block or a
     transcript that ran with Rust 1.100.1. */
  {
    term: 'Vector',
    category: 'rust-menengah',
    aliases: ['Vec', 'Vec<T>', 'vec!'],
    definition:
      'Koleksi yang menyimpan nilai bertipe sama, berurutan dan bersebelahan di memori, dan boleh bertambah atau berkurang saat program berjalan karena isinya di heap. `Vec<u32>` berarti vector berisi `u32`. Macro `vec![22_000, 18_000]` membuat vector sekaligus mengisinya, dan `push` serta `pop` menambah dan mengambil elemen di ujung belakang, sehingga variabelnya harus `mut`.',
    lesson: 'rust-menengah/koleksi/vec',
  },
  {
    term: 'Index dan get',
    category: 'rust-menengah',
    aliases: ['get', 'index out of bounds'],
    definition:
      'Dua cara membaca elemen vector berdasarkan posisinya, yang dihitung dari 0. Kurung siku seperti `antrean[1]` langsung memberi elemennya dan membuat program panic bila posisinya di luar batas, dengan pesan `index out of bounds`. `antrean.get(1)` mengembalikan `Option`, sehingga posisi yang tidak ada menjadi `None`. Pakai `get` untuk posisi yang datang dari ketikan pemakai.',
    lesson: 'rust-menengah/koleksi/vec',
  },
  {
    term: 'Panjang dan kapasitas',
    category: 'rust-menengah',
    aliases: ['len', 'capacity'],
    definition:
      'Panjang, yang dibaca dengan `len`, adalah jumlah elemen yang sedang ada. Kapasitas adalah jumlah elemen yang muat di ruang heap yang sudah dipesan. Saat panjang akan melewati kapasitas, vector memesan ruang baru yang lebih besar lalu memindahkan seluruh isinya, sehingga reference ke elemen lama tidak boleh dipegang sambil menambah elemen.',
    lesson: 'rust-menengah/koleksi/vec',
  },
  {
    term: 'Mengulang vector',
    category: 'rust-menengah',
    aliases: ['for x in &v', 'for x in &mut v', 'for x in v'],
    definition:
      'Tiga cara `for` mengunjungi isi vector. `for x in &v` meminjam untuk dibaca dan vector tetap utuh. `for x in &mut v` meminjam untuk diubah, dan elemennya diganti lewat tanda bintang. `for x in v` mengambil alih vector, setiap `x` adalah elemen itu sendiri, dan vector tidak bisa dipakai lagi sesudahnya.',
    lesson: 'rust-menengah/koleksi/mengulang-vec',
  },
  {
    term: 'Slice dari vector',
    category: 'rust-menengah',
    aliases: ['&[T]'],
    definition:
      'Pinjaman atas deretan elemen bersebelahan, bentuk yang sama dengan `&str` untuk teks. Fungsi yang hanya membaca daftar sebaiknya menerima `&[Pesanan]`, bukan `&Vec<Pesanan>`, karena slice bisa dibuat dari vector, array, atau sebagian keduanya.',
    lesson: 'rust-menengah/koleksi/mengulang-vec',
  },
  {
    term: 'String dan UTF-8',
    category: 'rust-menengah',
    aliases: ['push_str', 'format!', 'Unicode scalar value', 'grapheme cluster'],
    definition:
      '`String` menyimpan teks sebagai byte UTF-8. Huruf Latin tanpa tanda memakai satu byte, huruf seperti é dua byte, dan simbol lain lebih banyak, karena itu `String` tidak bisa diberi index angka. Satu `char` adalah satu Unicode scalar value, sedangkan satu huruf menurut manusia, grapheme cluster, bisa terdiri atas beberapa `char`. `push_str` menambah teks dan `format!` menyusun teks baru tanpa mengambil alih argumennya.',
    lesson: 'rust-menengah/koleksi/string-utf8',
  },
  {
    term: 'HashMap',
    category: 'rust-menengah',
    aliases: ['HashMap<K, V>', 'hashing function', 'SipHash'],
    definition:
      'Koleksi pasangan kunci dan nilai yang dicari berdasarkan kunci, bukan posisi, misalnya kode menu LT dengan harga 22.000. Satu kunci hanya punya satu nilai, dan memasukkan kunci yang sama menggantikan nilai lama. `HashMap` harus dibawa dengan `use std::collections::HashMap;`. Urutan isinya sembarang, jadi jangan mencetaknya dengan mengulang isinya bila urutan penting.',
    lesson: 'rust-menengah/koleksi/hashmap',
  },
  {
    term: 'Entry API',
    category: 'rust-menengah',
    aliases: ['entry', 'or_insert'],
    definition:
      'Method `entry(kunci)` yang mengembalikan pintu masuk ke tempat sebuah kunci di map, ada atau belum. Disambung `or_insert(0)`, hasilnya mutable reference ke nilai kunci itu, yang diisi lebih dulu bila kuncinya belum ada. Pola `*rekap.entry(kode).or_insert(0) += gelas` menjumlahkan per kunci dalam satu baris.',
    lesson: 'rust-menengah/koleksi/hashmap',
  },
  {
    term: 'BTreeMap',
    category: 'rust-menengah',
    aliases: ['BTreeMap<K, V>'],
    definition:
      'Saudara `HashMap` di `std::collections` dengan cara pakai yang hampir sama, tetapi isinya selalu urut berdasarkan kunci. Cocok saat isi map dicetak atau dilaporkan, misalnya rekap penjualan per kode menu yang harus selalu tampil dalam urutan yang sama.',
    lesson: 'rust-menengah/koleksi/hashmap',
  },
  {
    term: 'Normalisasi',
    category: 'rust-menengah',
    aliases: ['validasi'],
    definition:
      'Menyamakan bentuk data yang maksudnya sama, misalnya lt, Lt, dan LT menjadi LT, di satu tempat saat data masuk. Validasi memeriksa data memenuhi syarat sebelum dipakai, misalnya kode menu harus ada dan jumlah gelas harus angka lebih dari 0, sehingga bagian program sesudahnya boleh mempercayainya.',
    lesson: 'rust-menengah/koleksi/praktik-rekap',
  },
  {
    term: 'Backtrace',
    category: 'rust-menengah',
    aliases: ['RUST_BACKTRACE', 'panic!'],
    definition:
      'Daftar fungsi yang sedang berjalan saat panic terjadi, dari yang paling dalam sampai `main`. Lokasi panic hanya menyebut baris tempat program berhenti, sedangkan backtrace menyebut siapa yang memanggilnya. Jalankan program dengan `RUST_BACKTRACE=1` di depan perintah untuk mencetaknya. Macro `panic!` menghentikan program dengan sengaja beserta pesannya.',
    lesson: 'rust-menengah/error-handling/panic',
  },
  {
    term: 'Unwinding',
    category: 'rust-menengah',
    aliases: ['exception'],
    definition:
      'Yang dilakukan Rust secara bawaan saat panic, berjalan mundur menelusuri setiap fungsi yang sedang berjalan dan membersihkan data miliknya sebelum program keluar. Rust Book menegaskan bahwa Rust tidak punya exception, sehingga setiap error yang bisa terjadi terlihat di tipe fungsinya atau berupa panic.',
    lesson: 'rust-menengah/error-handling/panic',
  },
  {
    term: 'Result dan match',
    category: 'rust-menengah',
    aliases: ['Ok', 'Err', 'Result<T, E>'],
    definition:
      'Enum `Result<T, E>` punya dua varian, `Ok(T)` untuk hasil yang berhasil dan `Err(E)` untuk keterangan kegagalan. `fs::read_to_string` mengembalikan `Result<String, io::Error>`, dan `match` membuka keduanya sehingga compiler memastikan kegagalan tidak terlupa. Rust Dasar memperkenalkan `Result` lewat `parse`, Rust Menengah memakainya untuk setiap pekerjaan yang bisa gagal.',
    lesson: 'rust-menengah/error-handling/result',
  },
  {
    term: 'io::Error dan ErrorKind',
    category: 'rust-menengah',
    aliases: ['NotFound', 'PermissionDenied', 'kind'],
    definition:
      'Tipe error untuk pekerjaan masukan dan keluaran seperti membaca file. Method `kind` mengembalikan `ErrorKind`, enum yang menggolongkan penyebabnya, misalnya `NotFound` untuk file yang tidak ada dan `PermissionDenied` untuk file yang tidak boleh dibaca, sehingga program bisa menanggapi setiap penyebab secara berbeda.',
    lesson: 'rust-menengah/error-handling/result',
  },
  {
    term: 'Folder kerja',
    category: 'rust-menengah',
    aliases: ['working directory'],
    definition:
      'Folder tempat program dijalankan, yang menjadi titik awal setiap nama file yang tidak diawali garis miring. `cargo run` menjalankan program dengan folder kerja di tempat perintah itu diketik, biasanya folder project, jadi `menu.txt` dicari di samping `Cargo.toml`, bukan di dalam `src`.',
    lesson: 'rust-menengah/error-handling/result',
  },
  {
    term: 'Propagating error',
    category: 'rust-menengah',
    aliases: ['meneruskan error'],
    definition:
      'Meneruskan error ke fungsi pemanggil alih-alih menanganinya di tempat. Rust Book menjelaskan alasannya, pemanggil sering lebih tahu apa yang harus dilakukan dengan error itu. Fungsi yang meneruskan error mengembalikan `Result`, dan bentuk paling ringkasnya adalah operator tanda tanya.',
    lesson: 'rust-menengah/error-handling/tanda-tanya',
  },
  {
    term: 'Operator tanda tanya',
    category: 'rust-menengah',
    aliases: ['?'],
    definition:
      'Tanda tanya sesudah ekspresi `Result` atau `Option`. Bila isinya `Ok` atau `Some`, nilainya dikeluarkan dan program lanjut. Bila isinya `Err` atau `None`, fungsi langsung keluar dan mengembalikannya ke pemanggil. Ia hanya boleh dipakai di fungsi yang tipe hasilnya cocok, dan sebelum mengembalikan error ia memanggil `From` untuk mengubah tipenya.',
    lesson: 'rust-menengah/error-handling/tanda-tanya',
  },
  {
    term: 'From',
    category: 'rust-menengah',
    aliases: ['impl From<A> for B', 'konversi error'],
    definition:
      'Trait dari standard library untuk mengubah satu tipe menjadi tipe lain. `impl From<ParseIntError> for ErrorPesanan` menyatakan cara mengubah error parse menjadi error buatanmu, dan operator tanda tanya memakainya otomatis, sehingga satu tanda tanya sudah cukup di fungsi yang mengembalikan `ErrorPesanan`.',
    lesson: 'rust-menengah/error-handling/tanda-tanya',
  },
  {
    term: 'Box<dyn Error>',
    category: 'rust-menengah',
    aliases: ['dyn Error'],
    definition:
      'Tipe error yang bisa menampung error jenis apa pun, dipakai saat sebuah fungsi menghadapi beberapa jenis error, misalnya membaca file dan mengubah teks menjadi angka. Rust Book menyarankan membacanya sebagai error jenis apa saja untuk sekarang. Membutuhkan `use std::error::Error;`, dan bentuknya dijelaskan di Rust Mahir bersama trait object.',
    lesson: 'rust-menengah/error-handling/tanda-tanya',
  },
  {
    term: 'ok_or',
    category: 'rust-menengah',
    aliases: ['Option ke Result'],
    definition:
      'Method `Option` yang mengubahnya menjadi `Result`. `Some(x)` menjadi `Ok(x)`, dan `None` menjadi `Err` berisi nilai yang diberikan, misalnya `cari_harga(kode).ok_or(format!("kode {kode} tidak ada di menu"))`. Dipakai saat `Option` perlu diteruskan dari fungsi yang mengembalikan `Result`.',
    lesson: 'rust-menengah/error-handling/tanda-tanya',
  },
  {
    term: 'Tipe error sendiri',
    category: 'rust-menengah',
    aliases: ['enum error'],
    definition:
      'Tipe buatanmu yang dipakai sebagai E di `Result<T, E>`, biasanya enum dengan satu varian untuk setiap jenis kegagalan. Pemanggil bisa memeriksa jenisnya dengan `match`, compiler memastikan tidak ada yang terlupa, dan dengan `impl fmt::Display` setiap varian bisa dicetak sebagai kalimat untuk manusia.',
    lesson: 'rust-menengah/error-handling/error-sendiri',
  },
  {
    term: 'write!',
    category: 'rust-menengah',
    aliases: ['fmt::Result'],
    definition:
      'Macro yang bekerja seperti `format!`, tetapi menulis hasilnya ke tujuan yang diberikan sebagai argumen pertama, misalnya `f` di dalam method `fmt` milik `Display`. Hasilnya `fmt::Result`, yang menyatakan apakah penulisan berhasil, sehingga ia cukup menjadi baris terakhir method `fmt`.',
    lesson: 'rust-menengah/error-handling/error-sendiri',
  },
  {
    term: 'Kontrak fungsi',
    category: 'rust-menengah',
    aliases: ['keadaan buruk', 'bad state'],
    definition:
      'Syarat yang harus dipenuhi pemanggil agar fungsi bekerja benar, misalnya index harus lebih kecil dari panjang slice. Rust Book menjelaskan bahwa melanggar kontrak adalah bug di pihak pemanggil, dan keadaan buruk seperti itu tepat ditanggapi dengan panic. Kesalahan yang memang bisa terjadi, seperti ketikan salah, dilaporkan dengan `Result`.',
    lesson: 'rust-menengah/error-handling/praktik-error',
  },
  {
    term: 'Tipe validasi',
    category: 'rust-menengah',
    aliases: ['Guess'],
    definition:
      'Tipe buatan sendiri yang hanya bisa dibuat lewat fungsi pemeriksa, sehingga setiap nilai bertipe itu pasti sudah lolos pemeriksaan. Rust Book mencontohkannya dengan `Guess` untuk tebakan 1 sampai 100. Field-nya privat, jadi kode di luar module tidak bisa membuat nilai yang melanggar aturan.',
    lesson: 'rust-menengah/error-handling/praktik-error',
  },
  {
    term: 'Binary crate dan library crate',
    category: 'rust-menengah',
    aliases: ['src/lib.rs', 'src/main.rs'],
    definition:
      'Binary crate di-compile menjadi program dan wajib punya `main`. Library crate tidak punya `main` dan isinya dipakai crate lain. `cargo new --lib harga` membuat library dengan `src/lib.rs`, dan `cargo run` di sana ditolak dengan pesan a bin target must be available. Satu package boleh berisi keduanya, dan `main.rs` memanggil library lewat nama crate.',
    lesson: 'rust-menengah/module/package-dan-crate',
  },
  {
    term: 'Package',
    category: 'rust-menengah',
    aliases: ['--bin', 'src/bin', 'default-run'],
    definition:
      'Satu atau beberapa crate yang dibangun bersama dan dijelaskan satu `Cargo.toml`. Package boleh berisi banyak binary crate tetapi paling banyak satu library crate. Setiap file di `src/bin/` menjadi program tambahan, dipilih dengan `cargo run --bin laporan`, atau ditetapkan sebagai bawaan lewat kunci `default-run`. Tanda hubung di nama package menjadi garis bawah di kode, `kopi-pagi` menjadi `kopi_pagi`.',
    lesson: 'rust-menengah/module/package-dan-crate',
  },
  {
    term: 'Crate root',
    category: 'rust-menengah',
    definition:
      'File tempat compiler mulai membaca sebuah crate. Cargo mengikuti kesepakatan, `src/main.rs` adalah crate root binary crate dan `src/lib.rs` adalah crate root library crate. Akar pohon module bernama `crate`, sehingga path absolut seperti `crate::menu::harga` selalu dimulai dari file itu.',
    lesson: 'rust-menengah/module/package-dan-crate',
  },
  {
    term: 'Module',
    category: 'rust-menengah',
    aliases: ['mod', 'module tree'],
    definition:
      'Kelompok bernama di dalam crate berisi fungsi, struct, enum, konstanta, atau module lain, dibuat dengan `mod nama { }`. Module membentuk pohon dengan akar `crate`, seperti folder di sistem file. Gunanya dua, mengelompokkan kode supaya mudah ditemukan, dan mengatur mana yang boleh dipakai dari luar.',
    lesson: 'rust-menengah/module/module-dan-path',
  },
  {
    term: 'Path',
    category: 'rust-menengah',
    aliases: ['crate::', 'path absolut', 'path relatif'],
    definition:
      'Alamat sebuah item di pohon module, ditulis dengan dua titik dua di antara bagiannya, seperti `menu::harga`. Path absolut diawali `crate` dan menunjuk tempat yang sama dari mana pun. Path relatif dimulai dari module saat ini dan ikut berubah arti saat kode dipindah, sehingga Rust Book secara umum lebih menyukai path absolut.',
    lesson: 'rust-menengah/module/module-dan-path',
  },
  {
    term: 'super',
    category: 'rust-menengah',
    definition:
      'Awal path yang berarti module induk, satu tingkat di atas module saat ini, seperti dua titik untuk folder induk di terminal. Module `tests` memakai `use super::*;` untuk membawa semua isi module induknya, yaitu kode yang diuji.',
    lesson: 'rust-menengah/module/module-dan-path',
  },
  {
    term: 'Privasi bawaan',
    category: 'rust-menengah',
    aliases: ['pub', 'E0603'],
    definition:
      'Setiap item privat secara bawaan. Module induk tidak bisa memakai isi module anaknya, sedangkan module anak boleh memakai item leluhurnya. `pub` membuka satu item, dan untuk dipakai dari crate lain setiap tingkat path harus `pub`. Item privat yang dipanggil dari luar ditolak dengan `E0603`, dan kata kedua pesannya menyebut apa yang privat.',
    lesson: 'rust-menengah/module/module-dan-path',
  },
  {
    term: 'Field privat dan invariant',
    category: 'rust-menengah',
    aliases: ['E0451'],
    definition:
      '`pub struct` membuat struct-nya publik, tetapi setiap field tetap privat sampai diberi `pub`. Invariant adalah syarat yang harus selalu benar, misalnya jumlah gelas tidak pernah 0. Dengan field privat dan fungsi `baru` yang memeriksa, satu-satunya cara membuat nilainya adalah lewat pemeriksaan itu, dan mengisi field dari luar ditolak dengan `E0451`.',
    lesson: 'rust-menengah/module/pub-dan-use',
  },
  {
    term: 'use dan as',
    category: 'rust-menengah',
    aliases: ['use', 'as'],
    definition:
      '`use` membuat jalan pintas ke sebuah path di scope tempat ia ditulis, misalnya `use kasir::menu;` lalu `menu::harga`. Kebiasaan yang disarankan Rust Book, untuk fungsi bawa module induknya, untuk struct dan enum bawa namanya langsung. `as` memberi nama lain saat dua item bernama sama, seperti `use std::io::Result as IoResult;`.',
    lesson: 'rust-menengah/module/pub-dan-use',
  },
  {
    term: 'pub use',
    category: 'rust-menengah',
    aliases: ['re-export'],
    definition:
      'Membawa item ke scope sekaligus membukanya bagi pemakai library, sehingga item yang tinggal di module dalam bisa dipanggil dari path yang lebih pendek, misalnya `kasir::Jumlah` alih-alih `kasir::pesanan::Jumlah`. Rust Book menyebutnya re-exporting.',
    lesson: 'rust-menengah/module/pub-dan-use',
  },
  {
    term: 'Glob import',
    category: 'rust-menengah',
    aliases: ['use kasir::*'],
    definition:
      '`use` dengan tanda bintang yang membawa semua item publik sekaligus. Rust Book mengingatkan bahwa bentuk ini menyulitkan mengetahui nama mana yang ada di scope dan dari mana asalnya. Nama lokal menutupi nama dari glob tanpa error, dengan satu-satunya petunjuk berupa warning unused import.',
    lesson: 'rust-menengah/module/pub-dan-use',
  },
  {
    term: 'File module',
    category: 'rust-menengah',
    aliases: ['mod nama;', 'mod.rs', 'E0583'],
    definition:
      'Isi module yang dipindah ke file sendiri. `mod menu;` dengan titik koma meminta compiler memuat isinya dari `src/menu.rs`, dan module anak `minuman` di dalamnya dimuat dari `src/menu/minuman.rs`. File yang tidak ditemukan ditolak dengan `E0583`. Setiap file punya scope sendiri, sehingga `use` ditulis ulang di setiap file yang membutuhkannya. Gaya lama `src/menu/mod.rs` masih diterima.',
    lesson: 'rust-menengah/module/module-di-file',
  },
  {
    term: 'crates.io dan dependency',
    category: 'rust-menengah',
    aliases: ['crates.io', 'cargo add', '[dependencies]', 'transitive dependency'],
    definition:
      'crates.io adalah registry resmi tempat developer Rust membagikan crate. Dependency adalah crate lain yang dibutuhkan package-mu, ditulis di `[dependencies]` pada `Cargo.toml`, misalnya lewat `cargo add rand@0.10.4`. Dependency milik dependency ikut terunduh sebagai transitive dependency, dan semuanya terlihat lewat `cargo tree`.',
    lesson: 'rust-menengah/module/crate-dari-cratesio',
  },
  {
    term: 'Semantic versioning',
    category: 'rust-menengah',
    aliases: ['SemVer', 'cargo update'],
    definition:
      'Aturan penomoran versi yang diikuti crate Rust. Untuk versi berawalan 0, angka kedua menandai perubahan yang tidak kompatibel, sehingga `rand = "0.10.4"` berarti versi mana pun dari 0.10.4 sampai sebelum 0.11.0. Versi persis yang dipakai dikunci di `Cargo.lock` dan baru berubah saat `cargo update` dijalankan.',
    lesson: 'rust-menengah/module/crate-dari-cratesio',
  },
  {
    term: 'Seed',
    category: 'rust-menengah',
    aliases: ['StdRng', 'seed_from_u64', 'rand::rng'],
    definition:
      'Angka awal untuk pembuat angka acak. Generator yang diberi seed yang sama, misalnya `StdRng::seed_from_u64(7)`, selalu menghasilkan urutan yang sama, sehingga undian bisa diulang dan diperiksa orang lain. `rand::rng()` diisi seed oleh sistem operasi, jadi hasilnya berbeda setiap kali program dijalankan.',
    lesson: 'rust-menengah/module/crate-dari-cratesio',
  },
  {
    term: 'Generic',
    category: 'rust-menengah',
    aliases: ['type parameter', 'T', 'tipe konkret'],
    definition:
      'Kode yang ditulis sekali untuk banyak tipe. Type parameter seperti `T` diumumkan di antara kurung sudut, `fn terbesar<T: PartialOrd>(daftar: &[T]) -> &T`, lalu dipakai di tempat tipe konkret seperti `u32` atau `f64`. Compiler memeriksa fungsi generic untuk semua tipe yang mungkin, jadi operasi seperti membandingkan harus dijanjikan lewat trait bound.',
    lesson: 'rust-menengah/generic-trait/generic',
  },
  {
    term: 'Monomorphization',
    category: 'rust-menengah',
    definition:
      'Proses saat compile ketika Rust membuat salinan kode generic untuk setiap tipe konkret yang benar-benar dipakai. Fungsi `terbesar` yang dipanggil dengan angka bulat, `f64`, dan teks seolah menjadi tiga fungsi. Karena itu, kata Rust Book, generic tidak membuat program lebih lambat dari kode dengan tipe konkret.',
    lesson: 'rust-menengah/generic-trait/generic',
  },
  {
    term: 'Struct generic',
    category: 'rust-menengah',
    aliases: ['Rentang<T>', 'impl<T>'],
    definition:
      'Struct dengan type parameter, seperti `struct Rentang<T> { bawah: T, atas: T }`. Field yang memakai `T` yang sama harus bertipe sama, sehingga `bawah: 90.5` dan `atas: 93` ditolak `E0308`. `impl<T> Rentang<T>` menulis method untuk semua `T`, sedangkan `impl Rentang<f64>` menulis method yang hanya dimiliki rentang `f64`.',
    lesson: 'rust-menengah/generic-trait/generic',
  },
  {
    term: 'Trait',
    category: 'rust-menengah',
    aliases: ['impl Trait for Tipe', 'E0046'],
    definition:
      'Kumpulan signature method yang menyatakan sebuah kemampuan, misalnya bisa diringkas untuk struk. `trait Ringkas { fn ringkas(&self) -> String; }` adalah janjinya, dan `impl Ringkas for Kue` menepatinya untuk satu tipe. Implementasi yang tidak lengkap ditolak `E0046`, dan method trait hanya bisa dipanggil bila trait-nya ada di scope, kalau tidak ditolak `E0599`.',
    lesson: 'rust-menengah/generic-trait/trait',
  },
  {
    term: 'Default implementation',
    category: 'rust-menengah',
    definition:
      'Isi method yang ditulis langsung di definisi trait. Setiap tipe mendapatkannya tanpa menulis apa pun dan boleh menimpanya. Default implementation boleh memanggil method lain di trait yang sama, dan menambah method dengan default ke trait yang sudah dipakai tidak merusak implementasi lama, berbeda dengan menambah method tanpa isi.',
    lesson: 'rust-menengah/generic-trait/trait',
  },
  {
    term: 'Orphan rule',
    category: 'rust-menengah',
    aliases: ['E0117', 'coherence'],
    definition:
      'Aturan bahwa sebuah trait hanya boleh diimplementasikan untuk sebuah tipe bila trait-nya, tipenya, atau keduanya milik crate-mu. `impl Ringkas for u32` boleh karena `Ringkas` buatanmu, sedangkan `impl fmt::Display for Vec<u32>` ditolak `E0117`. Jalan keluarnya membungkus tipe luar dalam tuple struct milikmu.',
    lesson: 'rust-menengah/generic-trait/trait',
  },
  {
    term: 'Trait bound',
    category: 'rust-menengah',
    aliases: ['T: Ringkas', 'impl Trait', 'where'],
    definition:
      'Syarat pada type parameter bahwa tipenya harus mengimplementasikan trait tertentu, ditulis `T: Ringkas`. Bentuk singkatnya `item: &impl Ringkas`. Dengan dua parameter, `impl Ringkas` membolehkan tipe berbeda, sedangkan satu `T` mewajibkan tipe yang sama. Beberapa syarat digabung dengan tanda tambah dan boleh dipindah ke klausa `where`.',
    lesson: 'rust-menengah/generic-trait/trait-bound',
  },
  {
    term: 'Mengembalikan impl Trait',
    category: 'rust-menengah',
    aliases: ['-> impl Trait'],
    definition:
      'Tipe hasil `-> impl Ringkas` menyembunyikan nama tipe dari pemanggil, tetapi fungsi tetap harus mengembalikan satu tipe konkret. Cabang `if` yang mengembalikan `Minuman` dan `else` yang mengembalikan `Kue` ditolak `E0308`, dengan saran `Box<dyn Ringkas>`, trait object yang dibahas di Rust Mahir.',
    lesson: 'rust-menengah/generic-trait/trait-bound',
  },
  {
    term: 'Blanket implementation',
    category: 'rust-menengah',
    aliases: ['ToString', 'to_string'],
    definition:
      'Implementasi trait untuk setiap tipe yang memenuhi sebuah trait bound. Standard library punya `impl<T: Display> ToString for T`, sehingga setiap tipe yang mengimplementasikan `Display` otomatis punya `to_string`, termasuk `Rupiah` buatanmu.',
    lesson: 'rust-menengah/generic-trait/trait-bound',
  },
  {
    term: 'derive',
    category: 'rust-menengah',
    aliases: ['#[derive(Debug, Clone, PartialEq)]'],
    definition:
      'Atribut yang meminta compiler menulis implementasi trait otomatis, seperti `#[derive(Debug, Clone, PartialEq)]`. Implementasi hasil derive memanggil trait yang sama pada setiap field, jadi setiap field harus punya trait itu juga. Field yang belum punya ditolak `E0277`, dan pesannya menunjuk field tersebut.',
    lesson: 'rust-menengah/generic-trait/trait-standar',
  },
  {
    term: 'PartialEq',
    category: 'rust-menengah',
    aliases: ['E0369', '=='],
    definition:
      'Trait untuk membandingkan sama atau tidak dengan dua tanda sama dengan. Struct tanpa `PartialEq` yang dibandingkan ditolak `E0369`, dengan saran derive. Hasil derive menganggap dua nilai sama bila semua field-nya sama. `assert_eq!` di test juga membutuhkannya, bersama `Debug`.',
    lesson: 'rust-menengah/generic-trait/trait-standar',
  },
  {
    term: 'PartialOrd dan Ord',
    category: 'rust-menengah',
    aliases: ['sort', 'NaN'],
    definition:
      '`PartialOrd` untuk membandingkan lebih kecil dan lebih besar, `Ord` menjamin setiap pasangan selalu punya urutan dan dibutuhkan `sort`. Hasil derive pada struct membandingkan field sesuai urutan di definisi, sehingga menu dengan field nama di depan diurutkan menurut abjad, bukan harga. `f64` hanya punya `PartialOrd` karena NaN, jadi `Vec<f64>` diurutkan dengan `sort_by` dan `total_cmp`.',
    lesson: 'rust-menengah/generic-trait/trait-standar',
  },
  {
    term: 'Default',
    category: 'rust-menengah',
    aliases: ['Default::default', '..Default::default()'],
    definition:
      'Trait untuk nilai bawaan sebuah tipe. Hasil derive mengisi setiap field dengan nilai bawaannya, 0 untuk angka, `false` untuk `bool`, dan teks kosong untuk `String`. Bersama struct update syntax, `..Default::default()` mengisi semua field yang tidak ditulis.',
    lesson: 'rust-menengah/generic-trait/trait-standar',
  },
  {
    term: 'Display',
    category: 'rust-menengah',
    aliases: ['fmt::Display', 'Formatter', 'f.pad'],
    definition:
      'Trait untuk mencetak dengan kurung kurawal biasa, ditujukan untuk pemakai, sehingga tidak bisa di-derive dan harus ditulis sendiri dengan method `fmt`. Mengimplementasikannya memberi `to_string` gratis. `write!` di dalam `fmt` mengabaikan lebar kolom seperti `{:>12}` tanpa warning, dan `f.pad` menghormatinya.',
    lesson: 'rust-menengah/generic-trait/trait-standar',
  },
  {
    term: 'Lifetime annotation',
    category: 'rust-menengah',
    aliases: ["'a", 'E0106', 'E0621'],
    definition:
      "Nama untuk lifetime, seperti `'a`, yang menyatakan hubungan lifetime beberapa reference tanpa mengubah umur siapa pun. Pada `fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str`, hasilnya sah selama masukan yang lebih pendek umurnya masih hidup. Tanpa annotation, fungsi yang mengembalikan pinjaman dari dua masukan ditolak `E0106`.",
    lesson: 'rust-menengah/generic-trait/lifetime',
  },
  {
    term: 'Lifetime elision',
    category: 'rust-menengah',
    aliases: ['input lifetime', 'output lifetime'],
    definition:
      'Tiga aturan yang diprogram ke compiler sehingga lifetime jarang ditulis. Setiap parameter reference mendapat lifetime sendiri. Bila hanya ada satu input lifetime, hasil memakainya. Bila salah satu input adalah `&self`, hasil memakai lifetime `self`. Bila sesudah ketiganya masih ada yang belum jelas, compiler meminta annotation.',
    lesson: 'rust-menengah/generic-trait/lifetime',
  },
  {
    term: 'Struct dengan reference',
    category: 'rust-menengah',
    aliases: ["Baris<'a>", "'_", 'mismatched_lifetime_syntaxes'],
    definition:
      "Struct yang menyimpan pinjaman butuh lifetime parameter, seperti `struct Baris<'a> { kode: &'a str }`, dan instance-nya tidak boleh hidup lebih lama dari data yang dipinjamnya. Rust 1.100 memberi warning `mismatched_lifetime_syntaxes` untuk `fn urai(teks: &str) -> Baris`, dan menyarankan `Baris<'_>`. Data yang disimpan lama lebih aman memakai `String`.",
    lesson: 'rust-menengah/generic-trait/lifetime',
  },
  {
    term: "'static",
    category: 'rust-menengah',
    aliases: ["&'static str"],
    definition:
      "Lifetime yang berarti reference boleh hidup selama program berjalan. Semua string literal punya lifetime ini, karena teksnya disimpan di dalam program. Rust Book mengingatkan bahwa saran `'static` di pesan error hampir selalu berarti dangling reference atau lifetime yang tidak cocok, yang harus diperbaiki di asalnya.",
    lesson: 'rust-menengah/generic-trait/lifetime',
  },
  {
    term: 'Test',
    category: 'rust-menengah',
    aliases: ['#[test]', 'cargo test'],
    definition:
      'Fungsi bertanda `#[test]` yang memeriksa kode lain secara otomatis, dijalankan semua sekaligus dengan `cargo test`. Isinya biasanya menyiapkan data, menjalankan kode yang diuji, lalu memastikan hasilnya. Fungsi tanpa `#[test]` tidak dijalankan, dan laporan tetap berkata ok dengan `running 0 tests`.',
    lesson: 'rust-menengah/testing/cargo-test-dan-assert',
  },
  {
    term: '#[cfg(test)]',
    category: 'rust-menengah',
    aliases: ['mod tests', 'use super::*'],
    definition:
      'Atribut yang membuat module `tests` hanya di-compile saat `cargo test`, tidak saat `cargo build`, sehingga program tidak membawa kode test. Module itu membawa isi module induk dengan `use super::*;`, dan tanpanya fungsi yang diuji ditolak `E0425`.',
    lesson: 'rust-menengah/testing/cargo-test-dan-assert',
  },
  {
    term: 'Assertion',
    category: 'rust-menengah',
    aliases: ['assert!', 'assert_eq!', 'assert_ne!', 'left', 'right'],
    definition:
      'Pernyataan di dalam test tentang apa yang seharusnya benar. `assert!` memeriksa kondisi, `assert_eq!` dan `assert_ne!` membandingkan dua nilai yang harus punya `PartialEq` dan `Debug`. Saat gagal, `assert_eq!` mencetak left untuk argumen pertama dan right untuk argumen kedua, dan setiap macro menerima pesan sendiri sesudah argumen wajibnya.',
    lesson: 'rust-menengah/testing/cargo-test-dan-assert',
  },
  {
    term: 'should_panic',
    category: 'rust-menengah',
    aliases: ['#[should_panic]', 'expected'],
    definition:
      'Atribut yang membuat test lolos hanya bila kodenya panic. Test yang tidak panic gagal dengan test did not panic as expected. Tanpa parameter `expected`, panic karena alasan apa pun ikut meloloskan test, jadi tulis `#[should_panic(expected = "maksimal 20")]` supaya pesan panic-nya juga diperiksa.',
    lesson: 'rust-menengah/testing/menguji-error-dan-panic',
  },
  {
    term: 'Test yang mengembalikan Result',
    category: 'rust-menengah',
    aliases: ['Result<(), String>', 'is_err'],
    definition:
      'Test dengan tipe hasil `Result<(), String>` boleh memakai operator tanda tanya, dan saat bertemu `Err` laporannya mencetak `Error:` diikuti isinya. Untuk memastikan sebuah operasi menghasilkan `Err`, jangan pakai tanda tanya, tetapi `assert!(hasil.is_err())`. Test seperti ini tidak boleh diberi `#[should_panic]`.',
    lesson: 'rust-menengah/testing/menguji-error-dan-panic',
  },
  {
    term: 'Unit test dan integration test',
    category: 'rust-menengah',
    aliases: ['folder tests', 'tests/'],
    definition:
      'Unit test tinggal di module `#[cfg(test)]` di file yang sama dengan kodenya dan boleh menguji fungsi privat. Integration test tinggal di folder `tests`, setiap file-nya crate tersendiri yang memakai library lewat namanya dan hanya melihat yang publik. File pembantu di folder `tests` ditaruh di subfolder dengan `mod.rs` supaya tidak dianggap file test.',
    lesson: 'rust-menengah/testing/unit-dan-integration-test',
  },
  {
    term: 'Memilih test yang dijalankan',
    category: 'rust-menengah',
    aliases: ['#[ignore]', '--show-output', '--test-threads'],
    definition:
      '`cargo test ribuan` hanya menjalankan test yang namanya memuat ribuan, `--lib` dan `--test struk` memilih program test, dan `#[ignore]` melewatkan test sampai diminta dengan `-- --ignored`. Opsi untuk program test ditulis sesudah dua tanda minus, misalnya `-- --show-output` untuk melihat `println!` dari test yang lolos.',
    lesson: 'rust-menengah/testing/unit-dan-integration-test',
  },
  {
    term: 'Test-first',
    category: 'rust-menengah',
    aliases: ['TDD', 'test-driven development', 'merah hijau refactor'],
    definition:
      'Cara kerja yang menulis test sebelum kodenya. Rust Book menyebut langkahnya, tulis test yang gagal dan pastikan gagal karena alasan yang diduga, tulis kode secukupnya agar lolos, rapikan sambil menjaga test tetap hijau, lalu ulangi. Rust Book menyebutnya salah satu dari banyak cara menulis program.',
    lesson: 'rust-menengah/testing/test-first',
  },
  {
    term: 'Regression test',
    category: 'rust-menengah',
    aliases: ['refactor'],
    definition:
      'Test yang ditulis untuk bug yang pernah terjadi lalu disimpan, supaya bug yang sama tidak kembali diam-diam. Laporan bug dimulai dari test yang mereproduksinya sampai merah, lalu diperbaiki sampai hijau. Refactor, mengubah susunan kode tanpa mengubah perilakunya, aman selama test seperti ini tetap hijau.',
    lesson: 'rust-menengah/testing/test-first',
  },
  {
    term: 'Closure',
    category: 'rust-menengah',
    aliases: ['|x|', 'E0434'],
    definition:
      'Fungsi tanpa nama yang ditulis dengan parameter di antara dua garis tegak, seperti `|harga: u32| harga - harga * diskon_persen / 100`. Berbeda dari `fn`, closure bisa memakai variabel dari scope tempat ia dibuat, sedangkan `fn` yang mencobanya ditolak `E0434`. Tipe parameternya boleh tidak ditulis, tetapi dikunci pada pemanggilan pertama.',
    lesson: 'rust-menengah/closure-iterator/closure',
  },
  {
    term: 'Menangkap nilai',
    category: 'rust-menengah',
    aliases: ['capture', 'move'],
    definition:
      'Cara closure memakai variabel dari luar. Closure meminjam immutable bila hanya membaca, meminjam mutable bila mengubah, dan mengambil ownership bila memindahkan, sesuai isinya. Kata kunci `move` memaksa cara ketiga, sehingga nilai yang dipakai sesudahnya di luar ditolak `E0382`.',
    lesson: 'rust-menengah/closure-iterator/closure',
  },
  {
    term: 'FnOnce, FnMut, dan Fn',
    category: 'rust-menengah',
    aliases: ['FnOnce', 'FnMut', 'Fn', 'E0507'],
    definition:
      'Tiga trait yang dimiliki closure otomatis sesuai apa yang dilakukannya pada nilai tangkapan. `FnOnce` untuk yang mungkin hanya bisa dipanggil sekali, `FnMut` untuk yang mengubah tangkapannya, `Fn` untuk yang hanya membaca. `unwrap_or_else` meminta `FnOnce` dan `sort_by_key` meminta `FnMut`, sehingga closure yang memindahkan nilai ke `sort_by_key` ditolak `E0507`.',
    lesson: 'rust-menengah/closure-iterator/closure',
  },
  {
    term: 'Iterator',
    category: 'rust-menengah',
    aliases: ['next', 'Iterator'],
    definition:
      'Nilai yang menghasilkan elemen sebuah urutan satu per satu lewat method `next`, yang mengembalikan `Some` lalu `None` saat habis. Variabel iterator harus `mut` karena `next` mengubah posisinya. `iter` meminjam, `iter_mut` meminjam mutable, dan `into_iter` mengambil ownership koleksinya.',
    lesson: 'rust-menengah/closure-iterator/iterator',
  },
  {
    term: 'Iterator adapter dan consuming adapter',
    category: 'rust-menengah',
    aliases: ['map', 'filter', 'sum', 'collect', 'lazy'],
    definition:
      'Iterator adapter seperti `map` dan `filter` menghasilkan iterator baru dan malas, tidak melakukan apa pun sampai dihabiskan, dengan warning iterators are lazy bila dibiarkan. Consuming adapter seperti `sum`, `count`, dan `collect` memanggil `next` sampai habis. `sum` dan `collect` biasanya butuh tipe tujuan yang disebut, kalau tidak ditolak `E0283`.',
    lesson: 'rust-menengah/closure-iterator/iterator',
  },
  {
    term: 'env::args',
    category: 'rust-menengah',
    aliases: ['args', 'args_os', 'argumen command line'],
    definition:
      'Fungsi yang menghasilkan iterator atas argumen program, dengan nama program di elemen pertama. `env::args().collect()` mengumpulkannya ke `Vec<String>`, dan `Config::build` yang menerima iteratornya langsung bisa membuang nama program dengan satu `next`. Rust Book mencatat fungsi ini panic bila ada argumen yang bukan Unicode sah, dan menyebut `args_os` untuk keadaan itu.',
    lesson: 'rust-menengah/closure-iterator/proyek-cli-argumen-dan-file',
  },
  {
    term: 'Exit code',
    category: 'rust-menengah',
    aliases: ['process::exit'],
    definition:
      'Angka yang dikembalikan program ke terminal saat selesai, 0 untuk berhasil dan bukan nol untuk gagal. `std::process::exit(1)` menghentikan program dengan exit code 1, sehingga program lain yang memanggilnya tahu ia gagal. Program `cari` memakainya sesudah mencetak pesan untuk argumen yang kurang atau file yang tidak bisa dibaca.',
    lesson: 'rust-menengah/closure-iterator/proyek-cli-argumen-dan-file',
  },
  {
    term: 'Environment variable',
    category: 'rust-menengah',
    aliases: ['IGNORE_CASE', 'env::var'],
    definition:
      'Pasangan nama dan nilai yang diwariskan terminal ke program. Menulis `IGNORE_CASE=1` di depan perintah memberinya hanya untuk perintah itu. Program membacanya dengan `env::var`, yang mengembalikan `Result`, dan `is_ok` cukup untuk memeriksa ada atau tidaknya, sehingga nilai apa pun menyalakannya.',
    lesson: 'rust-menengah/closure-iterator/proyek-cli-library-dan-test',
  },
  {
    term: 'stdout dan stderr',
    category: 'rust-menengah',
    aliases: ['eprintln!', 'standard output', 'standard error', '>'],
    definition:
      'Dua aliran keluaran program. `println!` menulis ke standard output untuk hasil, `eprintln!` menulis ke standard error untuk pesan error. Saat stdout dialihkan ke file dengan `>`, stderr tetap tampil di layar, sehingga pesan error tidak ikut masuk ke file hasil. Cargo sendiri menulis baris Compiling, Finished, dan Running ke stderr.',
    lesson: 'rust-menengah/closure-iterator/proyek-cli-library-dan-test',
  },
  {
    term: 'Zero-cost abstraction',
    category: 'rust-menengah',
    aliases: ['iterator vs for'],
    definition:
      'Istilah Rust Book untuk fitur tingkat tinggi yang tidak menambah biaya saat program berjalan, karena di-compile menjadi kode yang kurang lebih sama dengan versi tingkat rendah. Rust Book menyebut iterator salah satunya, dan pengukurannya mendapati pencarian versi `for` dan versi iterator punya kecepatan yang mirip.',
    lesson: 'rust-menengah/closure-iterator/menulis-ulang-dengan-iterator',
  },
  /* Rust Mahir (plans/jalur-rust/, K10). Every claim below is taken from a lesson terms block or a
     transcript that ran with Rust 1.100.1, and tokio 1.54.1 for the async entries. */
  {
    term: 'Smart pointer',
    category: 'rust-mahir',
    aliases: ['pointer'],
    definition:
      'Struktur data yang bertindak seperti pointer, yaitu nilai berisi alamat memori, tetapi membawa kemampuan tambahan, misalnya memiliki datanya dan membersihkannya sendiri. Reference dengan tanda dan hanya meminjam, sedangkan smart pointer seperti `Box`, `Rc`, dan `RefCell` memiliki datanya. Rust Book menyebut smart pointer biasanya dibuat sebagai struct yang mengimplementasikan trait `Deref` dan `Drop`.',
    lesson: 'rust-mahir/smart-pointer/box',
  },
  {
    term: 'Box',
    category: 'rust-mahir',
    aliases: ['Box<T>', 'Box::new'],
    definition:
      'Smart pointer paling sederhana. `Box::new(nilai)` memindahkan nilai ke heap, dan yang tinggal di stack hanya pointer ke sana. Saat Box keluar dari scope, nilai di heap ikut dilepas. Rust Book menyebut Box tidak punya biaya tambahan selain menyimpan datanya di heap, dan dipakai untuk tipe rekursif serta trait object.',
    lesson: 'rust-mahir/smart-pointer/box',
  },
  {
    term: 'Tipe rekursif',
    category: 'rust-mahir',
    aliases: ['indirection', 'E0072'],
    definition:
      'Tipe yang salah satu bagiannya bertipe dirinya sendiri, seperti antrean yang berisi satu pelanggan dan antrean sisanya. Compiler tidak bisa menghitung ukurannya dan menolaknya dengan `E0072`, recursive type has infinite size. Sarannya memakai indirection, menyimpan pointer seperti `Box` alih-alih nilainya langsung, karena ukuran pointer selalu sama.',
    lesson: 'rust-mahir/smart-pointer/box',
  },
  {
    term: 'Deref',
    category: 'rust-mahir',
    aliases: ['dereference', 'E0614'],
    definition:
      'Trait yang menentukan apa yang terjadi saat tanda bintang dipakai pada sebuah tipe. Ia mewajibkan method `deref` yang mengembalikan reference ke isinya, sehingga smart pointer bisa dipakai seperti reference biasa. Struct buatan sendiri tanpa `Deref` ditolak dengan `E0614`, type cannot be dereferenced.',
    lesson: 'rust-mahir/smart-pointer/deref-dan-drop',
  },
  {
    term: 'Deref coercion pada smart pointer',
    category: 'rust-mahir',
    definition:
      'Konversi otomatis dari Rust Dasar yang ternyata bekerja untuk setiap tipe yang mengimplementasikan `Deref`, bukan hanya `String`. Reference ke smart pointer diubah menjadi reference ke isinya, khusus pada argumen fungsi dan method. Berkat konversi ini, `&Box<dyn Status>` di state pattern bisa langsung memanggil method milik status di dalamnya.',
    lesson: 'rust-mahir/smart-pointer/deref-dan-drop',
  },
  {
    term: 'Drop',
    category: 'rust-mahir',
    aliases: ['drop', 'E0040'],
    definition:
      'Trait dengan method `drop` yang dijalankan otomatis tepat sebelum sebuah nilai dilepas, saat ia keluar dari scope. Dipakai untuk membersihkan sesuatu, seperti menutup koneksi atau menunggu thread di thread pool. Rust tidak mengizinkan method itu dipanggil langsung dan menolaknya dengan `E0040`, explicit use of destructor method.',
    lesson: 'rust-mahir/smart-pointer/deref-dan-drop',
  },
  {
    term: 'std::mem::drop',
    category: 'rust-mahir',
    definition:
      'Fungsi di prelude yang melepas sebuah nilai sebelum scope-nya berakhir. Ia mengambil alih nilainya, sehingga nilai itu tidak bisa dipakai lagi sesudahnya. Thread pool di praktik akhir memakainya untuk melepas pengirim channel, `drop(self.sender.take())`.',
    lesson: 'rust-mahir/smart-pointer/deref-dan-drop',
  },
  {
    term: 'Rc',
    category: 'rust-mahir',
    aliases: ['Rc<T>', 'Rc::clone', 'reference counting', 'E0594'],
    definition:
      'Singkatan dari reference counting, smart pointer yang membiarkan satu nilai di heap dimiliki banyak bagian program. `Rc::clone` menambah satu pemilik tanpa menyalin isinya, dan nilainya baru dilepas saat hitungan pemilik menjadi nol. Isinya tidak bisa diubah, mengubahnya ditolak `E0594`, dan Rust Book menegaskan `Rc` hanya untuk program satu thread.',
    lesson: 'rust-mahir/smart-pointer/rc',
  },
  {
    term: 'Strong count dan weak count',
    category: 'rust-mahir',
    aliases: ['Rc::strong_count', 'Rc::weak_count'],
    definition:
      '`Rc::strong_count` menghitung pemilik sebuah `Rc`, dan hitungan inilah yang menentukan kapan nilainya dilepas. `Rc::weak_count` menghitung rujukan `Weak`, yang tidak menahan nilai tetap hidup.',
    lesson: 'rust-mahir/smart-pointer/reference-cycle-dan-weak',
  },
  {
    term: 'Interior mutability',
    category: 'rust-mahir',
    definition:
      'Pola yang membiarkan isi sebuah nilai diubah walaupun yang dipegang hanya reference immutable. Rust Book menjelaskan bahwa di baliknya ada kode `unsafe` yang disembunyikan di balik API yang aman, sehingga dari luar nilainya tetap terlihat immutable. `RefCell` dan `Mutex` adalah contohnya.',
    lesson: 'rust-mahir/smart-pointer/refcell',
  },
  {
    term: 'RefCell',
    category: 'rust-mahir',
    aliases: ['RefCell<T>', 'borrow', 'borrow_mut'],
    definition:
      'Smart pointer yang memeriksa aturan pinjam saat program berjalan, bukan saat compile. `borrow` memberi pinjaman baca dan `borrow_mut` memberi pinjaman ubah. Aturannya sama dengan reference, tetapi pelanggaran berakhir sebagai panic `RefCell already borrowed`, bukan error compile. Seperti `Rc`, ia hanya untuk satu thread.',
    lesson: 'rust-mahir/smart-pointer/refcell',
  },
  {
    term: 'Mock object',
    category: 'rust-mahir',
    aliases: ['E0596'],
    definition:
      'Pengganti palsu yang dipakai di test untuk mencatat apa yang terjadi, lalu diperiksa assertion. Rust Book menyebut Rust tidak punya fitur mock object bawaan, tetapi struct biasa bisa melakukannya. Mencatat lewat `&self` ditolak `E0596`, jadi catatannya disimpan di `RefCell` dan diubah dengan `borrow_mut`.',
    lesson: 'rust-mahir/smart-pointer/refcell',
  },
  {
    term: 'Rc<RefCell<T>>',
    category: 'rust-mahir',
    definition:
      'Gabungan yang sering dipakai. `Rc` membiarkan banyak pemilik dan `RefCell` membiarkan isinya diubah, sehingga hasilnya nilai yang dimiliki bersama dan bisa diubah oleh setiap pemiliknya. Untuk banyak thread, padanannya `Arc<Mutex<T>>`.',
    lesson: 'rust-mahir/smart-pointer/refcell',
  },
  {
    term: 'Reference cycle',
    category: 'rust-mahir',
    definition:
      'Keadaan saat dua nilai atau lebih saling memiliki lewat `Rc`, membentuk lingkaran. Setiap nilai menahan hitungan pemilik nilai lain, sehingga tidak ada hitungan yang pernah menjadi nol dan memorinya tidak pernah dilepas. Pemutusnya adalah `Weak`.',
    lesson: 'rust-mahir/smart-pointer/reference-cycle-dan-weak',
  },
  {
    term: 'Memory leak',
    category: 'rust-mahir',
    definition:
      'Memori yang tidak pernah dilepas sampai program selesai. Rust Book menegaskan bahwa mencegah memory leak sepenuhnya bukan salah satu jaminan Rust, sehingga memory leak di Rust tergolong memory safe. Ia tidak merusak data, tetapi memori terus terpakai, misalnya karena reference cycle.',
    lesson: 'rust-mahir/smart-pointer/reference-cycle-dan-weak',
  },
  {
    term: 'Weak',
    category: 'rust-mahir',
    aliases: ['Weak<T>', 'Rc::downgrade', 'upgrade'],
    definition:
      'Rujukan ke nilai di dalam `Rc` yang tidak ikut memiliki. Dibuat dengan `Rc::downgrade`, ia menambah hitungan weak, bukan strong. Untuk memakai nilainya, `upgrade` mengembalikan `Option<Rc<T>>`, berisi `None` bila nilainya sudah dilepas, sehingga kedua kemungkinan wajib ditangani.',
    lesson: 'rust-mahir/smart-pointer/reference-cycle-dan-weak',
  },
  {
    term: 'Thread',
    category: 'rust-mahir',
    definition:
      'Jalur eksekusi di dalam sebuah program. Setiap program punya satu thread utama yang menjalankan `main`, dan bisa membuat thread lain yang berjalan bersamaan dengannya. Sistem operasi yang menentukan kapan setiap thread mendapat giliran, sehingga urutan keluaran dari beberapa thread bisa berbeda setiap kali dijalankan.',
    lesson: 'rust-mahir/concurrency/thread-dan-join',
  },
  {
    term: 'Concurrency',
    category: 'rust-mahir',
    aliases: ['concurrent', 'parallel'],
    definition:
      'Bagian-bagian program yang berjalan berdampingan dan bisa saling tumpang tindih waktunya. Rust Book memakai kata concurrent untuk banyak masalah yang juga mencakup parallel, yaitu benar-benar berjalan pada saat yang sama di inti prosesor yang berbeda.',
    lesson: 'rust-mahir/concurrency/thread-dan-join',
  },
  {
    term: 'thread::spawn',
    category: 'rust-mahir',
    aliases: ['thread::sleep'],
    definition:
      'Fungsi standard library yang membuat thread baru dan menjalankan closure yang diberikan di thread itu, lalu mengembalikan `JoinHandle`. Thread yang dibuat ikut dihentikan saat `main` selesai, walaupun pekerjaannya belum tuntas. `thread::sleep` menghentikan thread saat ini sejenak, dan dipakai di contoh supaya thread lain mendapat giliran.',
    lesson: 'rust-mahir/concurrency/thread-dan-join',
  },
  {
    term: 'JoinHandle dan join',
    category: 'rust-mahir',
    aliases: ['JoinHandle', 'join'],
    definition:
      'Pegangan yang dikembalikan `thread::spawn`. Method `join` membuat thread pemanggil menunggu sampai thread itu selesai, dan mengembalikan `Result` berisi nilai hasil closure, atau `Err` bila thread itu panic. `join` mengambil kepemilikan pegangannya, sehingga pegangan harus dipindah keluar dulu, misalnya dengan `drain(..)` di thread pool.',
    lesson: 'rust-mahir/concurrency/thread-dan-join',
  },
  {
    term: 'Closure move',
    category: 'rust-mahir',
    aliases: ['move', 'E0373'],
    definition:
      'Closure dengan kata kunci `move` di depannya, yang mengambil ownership setiap nilai dari luar yang dipakainya. Rust Book menyebutnya paling sering dipakai saat closure dikirim ke thread baru. Tanpa `move`, closure yang meminjam nilai lokal lalu dikirim ke thread ditolak `E0373`, closure may outlive the current function.',
    lesson: 'rust-mahir/concurrency/move-ke-thread',
  },
  {
    term: 'thread::scope',
    category: 'rust-mahir',
    definition:
      'Fungsi standard library yang membuat scope untuk thread. Semua thread yang dibuat di dalamnya otomatis di-join sebelum fungsi itu selesai, sehingga thread di dalamnya boleh meminjam data milik fungsi pemanggil tanpa `move`.',
    lesson: 'rust-mahir/concurrency/move-ke-thread',
  },
  {
    term: 'Channel',
    category: 'rust-mahir',
    aliases: ['mpsc::channel', 'send', 'recv'],
    definition:
      'Saluran untuk mengirim nilai dari satu thread ke thread lain, yang oleh Rust Book diibaratkan aliran air dari hulu ke hilir. Channel punya dua ujung. `tx.send(nilai)` mengirim, dan `rx.recv()` menunggu sampai ada nilai lalu menerimanya. Nilai yang dikirim berpindah kepemilikan ke penerima.',
    lesson: 'rust-mahir/concurrency/channel',
  },
  {
    term: 'mpsc',
    category: 'rust-mahir',
    aliases: ['tx dan rx', 'multiple producer, single consumer'],
    definition:
      'Singkatan dari multiple producer, single consumer, nama module `std::sync::mpsc`. Satu channel boleh punya banyak pengirim, dibuat dengan `tx.clone()`, tetapi hanya satu penerima. Karena itu thread pool membagi satu penerima ke banyak worker lewat `Arc<Mutex<...>>`. Nama `tx` dan `rx` lazim dipakai untuk transmitter dan receiver.',
    lesson: 'rust-mahir/concurrency/channel',
  },
  {
    term: 'Channel tertutup',
    category: 'rust-mahir',
    definition:
      'Channel tertutup bila salah satu ujungnya dilepas. Saat semua pengirim dilepas, `recv` mengembalikan `Err` dan perulangan `for` atas penerima berhenti. Thread pool memakai sifat ini untuk memberi tahu worker supaya berhenti.',
    lesson: 'rust-mahir/concurrency/channel',
  },
  {
    term: 'Mutex',
    category: 'rust-mahir',
    aliases: ['Mutex<T>', 'lock', 'mutual exclusion'],
    definition:
      'Singkatan dari mutual exclusion. Rust Book menjelaskan bahwa mutex hanya membiarkan satu thread mengakses datanya pada satu waktu. `lock` menunggu sampai kunci tersedia, lalu mengembalikan `MutexGuard` di dalam `Result`, dan thread lain menunggu sampai kunci itu dilepas.',
    lesson: 'rust-mahir/concurrency/mutex-dan-arc',
  },
  {
    term: 'MutexGuard',
    category: 'rust-mahir',
    definition:
      'Nilai yang dikembalikan `lock`, yang bertindak seperti mutable reference ke data di dalam `Mutex`. Kunci dilepas otomatis saat guard keluar dari scope, karena `Mutex` tidak punya method unlock. Di `while let`, guard sementara baru dilepas di akhir blok, sehingga kunci tertahan lebih lama dari yang dimaksud.',
    lesson: 'rust-mahir/concurrency/mutex-dan-arc',
  },
  {
    term: 'Arc',
    category: 'rust-mahir',
    aliases: ['Arc<T>', 'Arc::clone', 'atomically reference counted'],
    definition:
      'Atomically reference counted, `Rc` yang aman dipakai di banyak thread karena hitungannya diperbarui dengan operasi atomic. Rust Book menjelaskan bahwa tidak semua tipe memakai `Arc` karena keamanan thread punya biaya kecepatan. `Arc<Mutex<T>>` adalah cara lazim berbagi data yang bisa diubah antar thread.',
    lesson: 'rust-mahir/concurrency/mutex-dan-arc',
  },
  {
    term: 'Poisoned mutex',
    category: 'rust-mahir',
    aliases: ['PoisonError', 'poisoned'],
    definition:
      'Keadaan `Mutex` sesudah sebuah thread panic selagi memegang kuncinya. Data di dalamnya mungkin setengah diubah, sehingga `lock` berikutnya mengembalikan `Err` berisi `PoisonError`. Itulah sebabnya `lock` selalu diikuti `unwrap` atau penanganan error.',
    lesson: 'rust-mahir/concurrency/mutex-dan-arc',
  },
  {
    term: 'Marker trait',
    category: 'rust-mahir',
    definition:
      'Trait tanpa method yang hanya menandai sebuah sifat tipe. Compiler membaca tanda itu untuk menentukan apa yang boleh dilakukan dengan tipe tersebut. `Send`, `Sync`, dan `Sized` adalah marker trait.',
    lesson: 'rust-mahir/concurrency/send-sync-dan-praktik',
  },
  {
    term: 'Send',
    category: 'rust-mahir',
    definition:
      'Marker trait yang menandai bahwa ownership nilai bertipe itu boleh dipindahkan antar thread. Hampir semua tipe `Send`, dengan pengecualian seperti `Rc`, yang hitungannya bisa rusak bila dua thread mengubahnya bersamaan. Mengirim `Rc` ke thread lain ditolak `E0277`, cannot be sent between threads safely.',
    lesson: 'rust-mahir/concurrency/send-sync-dan-praktik',
  },
  {
    term: 'Sync',
    category: 'rust-mahir',
    definition:
      'Marker trait yang menandai bahwa tipe itu aman dirujuk dari banyak thread. Rust Book merumuskannya, `T` adalah `Sync` bila `&T` adalah `Send`. `RefCell` tidak `Sync`, dan membaginya antar thread ditolak `E0277`, cannot be shared between threads safely. Tipe yang seluruh bagiannya `Send` atau `Sync` otomatis ikut begitu.',
    lesson: 'rust-mahir/concurrency/send-sync-dan-praktik',
  },
  {
    term: 'Future',
    category: 'rust-mahir',
    definition:
      'Nilai yang mewakili hasil yang mungkin belum siap, misalnya minuman yang sedang dibuat. Di Rust, future adalah tipe yang mengimplementasikan trait `Future`. Rust Book menegaskan bahwa future di Rust malas, tidak melakukan apa pun sampai diminta dengan `await`, dan compiler memberi warning bila future dibuat tetapi tidak pernah di-await.',
    lesson: 'rust-mahir/async/future-dan-async',
  },
  {
    term: 'async fn',
    category: 'rust-mahir',
    aliases: ['async', 'E0752'],
    definition:
      'Fungsi yang ditandai `async`. Memanggilnya tidak langsung menjalankan isinya, melainkan mengembalikan future yang menjalankan isi itu saat di-await. `main` tidak boleh `async` tanpa runtime dan ditolak `E0752`, sehingga dipakai atribut seperti `#[tokio::main]`.',
    lesson: 'rust-mahir/async/future-dan-async',
  },
  {
    term: 'await',
    category: 'rust-mahir',
    definition:
      'Ditulis sesudah sebuah future, seperti `buat_kopi().await`, untuk menunggu hasilnya. Rust Book menjelaskan bahwa setiap `await` adalah titik tempat kendali diserahkan kembali ke runtime, sehingga runtime bisa mengerjakan hal lain selagi menunggu.',
    lesson: 'rust-mahir/async/future-dan-async',
  },
  {
    term: 'Runtime async',
    category: 'rust-mahir',
    aliases: ['runtime', 'tokio', '#[tokio::main]'],
    definition:
      'Crate yang mengatur kapan setiap future dijalankan. Standard library mendefinisikan trait `Future` tetapi tidak menyediakan runtime, jadi dibutuhkan crate seperti tokio, yang menurut Rust Book paling banyak dipakai saat ini. Jalur ini memakai tokio 1.54.1 dengan fitur `rt`, `macros`, `time`, dan `sync`.',
    lesson: 'rust-mahir/async/future-dan-async',
  },
  {
    term: 'current_thread',
    category: 'rust-mahir',
    aliases: ['flavor = "current_thread"', 'rt-multi-thread'],
    definition:
      'Jenis runtime tokio yang menjalankan semua future di satu thread, thread `main`, sehingga urutan kerjanya bisa ditebak. `#[tokio::main]` tanpa pilihan memakai runtime banyak thread, yang ditolak bila fitur `rt-multi-thread` tidak dipasang, jadi jalur ini menulis `#[tokio::main(flavor = "current_thread")]`.',
    lesson: 'rust-mahir/async/future-dan-async',
  },
  {
    term: 'Task',
    category: 'rust-mahir',
    aliases: ['tokio::spawn'],
    definition:
      'Future yang diserahkan ke runtime dengan `tokio::spawn` untuk dijalankan sendiri di latar belakang. Berbeda dari future biasa yang malas, task mulai berjalan tanpa harus di-await. `tokio::spawn` mengembalikan `JoinHandle` yang juga sebuah future, sehingga ditunggu dengan `await`, dan task ikut dihentikan saat `main` selesai.',
    lesson: 'rust-mahir/async/task-dan-sleep',
  },
  {
    term: 'tokio::time::sleep',
    category: 'rust-mahir',
    definition:
      'Future yang selesai sesudah waktu tertentu. Selama menunggu, task yang memanggilnya menyerahkan giliran, sehingga task lain bisa berjalan di thread yang sama. Di kode async, menunggu selalu ditulis `tokio::time::sleep(...).await`, bukan `std::thread::sleep`.',
    lesson: 'rust-mahir/async/task-dan-sleep',
  },
  {
    term: 'Blocking',
    category: 'rust-mahir',
    definition:
      'Kode yang membuat thread berhenti tanpa menyerahkan giliran, seperti `std::thread::sleep` atau perhitungan panjang. Di runtime satu thread, kode blocking menghentikan semua task, bukan hanya task yang menjalankannya, dan compiler tidak bisa menangkapnya.',
    lesson: 'rust-mahir/async/task-dan-sleep',
  },
  {
    term: 'tokio::join!',
    category: 'rust-mahir',
    aliases: ['join!'],
    definition:
      'Macro yang menjalankan beberapa future bersamaan di task yang sama, menunggu sampai semuanya selesai, lalu mengembalikan hasilnya sebagai tuple sesuai urutan ditulis. Latte 100 milidetik dan americano 50 milidetik selesai dalam sekitar 100 milidetik, bukan 150 seperti dua `await` berurutan.',
    lesson: 'rust-mahir/async/banyak-future',
  },
  {
    term: 'tokio::select!',
    category: 'rust-mahir',
    aliases: ['select!'],
    definition:
      'Macro yang menjalankan beberapa future bersamaan dan berhenti begitu salah satunya selesai, lalu menjalankan cabang milik future itu. Future yang kalah dibatalkan, dan Rust Book menyebut pola ini perlombaan.',
    lesson: 'rust-mahir/async/banyak-future',
  },
  {
    term: 'tokio::time::timeout',
    category: 'rust-mahir',
    aliases: ['timeout', 'Elapsed'],
    definition:
      'Fungsi yang memberi batas waktu pada sebuah future. Hasilnya `Ok` berisi hasil future bila selesai tepat waktu, atau `Err(Elapsed(()))` bila waktunya habis lebih dulu, dan future itu tidak ditunggu lagi.',
    lesson: 'rust-mahir/async/banyak-future',
  },
  {
    term: 'Pembatalan',
    category: 'rust-mahir',
    aliases: ['cancellation'],
    definition:
      'Future yang tidak di-await lagi berhenti di titik `await` terakhirnya dan dilepas, tanpa menjalankan sisa kodenya. Inilah yang terjadi pada future yang kalah di `select!` dan yang kehabisan waktu di `timeout`.',
    lesson: 'rust-mahir/async/banyak-future',
  },
  {
    term: 'Channel async',
    category: 'rust-mahir',
    aliases: ['tokio::sync::mpsc'],
    definition:
      'Channel milik tokio dengan banyak pengirim dan satu penerima, seperti versi standard library, tetapi `send` dan `recv` di-await. `mpsc::channel(10)` membuat channel berkapasitas 10 pesan, dan `while let Some(pesan) = rx.recv().await` berhenti saat semua pengirim dilepas dan `recv` memberi `None`.',
    lesson: 'rust-mahir/async/channel-async',
  },
  {
    term: 'Backpressure',
    category: 'rust-mahir',
    aliases: ['bounded channel', 'kapasitas channel'],
    definition:
      'Istilah dokumentasi tokio untuk tekanan balik dari penerima ke pengirim. Saat antrean channel berkapasitas sudah penuh, `send` menunggu sampai penerima mengambil pesan, sehingga pengirim terpaksa melambat dan antrean tidak tumbuh tanpa batas.',
    lesson: 'rust-mahir/async/channel-async',
  },
  {
    term: 'Stream',
    category: 'rust-mahir',
    definition:
      'Rust Book menyebut stream sebagai future yang berurutan, dan membandingkan penerima channel async dengan iterator yang asynchronous. Trait `Stream` ada di crate tambahan seperti tokio-stream, yang tidak dipasang di jalur ini, jadi penerima channel async dipakai sebagai gantinya.',
    lesson: 'rust-mahir/async/channel-async',
  },
  {
    term: 'I/O-bound dan CPU-bound',
    category: 'rust-mahir',
    aliases: ['I/O-bound', 'CPU-bound'],
    definition:
      'Pekerjaan I/O-bound sebagian besar waktunya menunggu, misalnya jaringan, file, atau pesan dari banyak sumber, dan Rust Book menyebut async pilihan yang lebih baik untuknya. Pekerjaan CPU-bound sebagian besar waktunya menghitung, dan untuknya thread pilihan yang lebih baik.',
    lesson: 'rust-mahir/async/async-atau-thread',
  },
  {
    term: 'spawn_blocking',
    category: 'rust-mahir',
    definition:
      'Fungsi tokio yang menjalankan closure biasa di thread khusus untuk pekerjaan yang memblokir. Perhitungan panjang di dalam future tanpa menyerahkan giliran menghalangi runtime menjalankan future lain, seperti detak layar kasir yang membeku. Hasilnya `JoinHandle` yang di-await.',
    lesson: 'rust-mahir/async/async-atau-thread',
  },
  {
    term: 'Executor',
    category: 'rust-mahir',
    definition:
      'Bagian runtime yang menjalankan future dan memindahkan giliran di antara mereka. Kode yang tidak pernah menyerahkan giliran membuat executor tidak bisa menjalankan apa pun selain kode itu.',
    lesson: 'rust-mahir/async/async-atau-thread',
  },
  {
    term: 'Trait object',
    category: 'rust-mahir',
    aliases: ['dyn', 'Box<dyn Trait>', '&dyn Trait', 'E0782'],
    definition:
      'Nilai yang hanya diketahui sebagai sesuatu yang mengimplementasikan sebuah trait, ditulis dengan pointer lalu `dyn`, seperti `Box<dyn Ringkas>` atau `&dyn Ringkas`. `Vec<Box<dyn Ringkas>>` bisa berisi minuman, kue, dan voucher sekaligus. Di edition 2024, nama trait di posisi tipe tanpa `dyn` ditolak `E0782`, expected a type, found a trait.',
    lesson: 'rust-mahir/trait-object-pattern/trait-object',
  },
  {
    term: 'Static dispatch dan dynamic dispatch',
    category: 'rust-mahir',
    aliases: ['static dispatch', 'dynamic dispatch', 'vtable'],
    definition:
      'Static dispatch memastikan method yang dipanggil saat compile, seperti pada generic. Dynamic dispatch baru memastikannya saat berjalan, dengan mencari method di tabel milik trait object. Rust Book menyebut dynamic dispatch punya biaya kecil saat berjalan, dan menyarankan generic bila koleksi selalu berisi satu tipe.',
    lesson: 'rust-mahir/trait-object-pattern/trait-object',
  },
  {
    term: 'Dyn compatible',
    category: 'rust-mahir',
    aliases: ['E0038', 'where Self: Sized'],
    definition:
      'Sifat trait yang boleh dipakai sebagai trait object, dengan aturan lengkap di Rust Reference. Trait dengan method yang mengembalikan `Self` ditolak `E0038`, the trait is not dyn compatible, karena ukuran `Self` tidak diketahui lewat trait object. Menambahkan `where Self: Sized` pada method itu membuatnya tidak bisa dipanggil lewat trait object, dan trait kembali dyn compatible.',
    lesson: 'rust-mahir/trait-object-pattern/trait-object',
  },
  {
    term: 'State pattern',
    category: 'rust-mahir',
    aliases: ['state object', 'self: Box<Self>'],
    definition:
      'Cara menyusun kode di mana sebuah nilai menyimpan status di dalamnya, dan setiap status mengatur perilaku serta perpindahannya sendiri. Di Rust, status disimpan sebagai `Option<Box<dyn Status>>`, dan method status memakai `self: Box<Self>` supaya status lama habis dipakai. Rust Book juga menulisnya ulang dengan setiap status sebagai tipe sendiri, sehingga kesalahan alur ditolak `E0599` saat compile.',
    lesson: 'rust-mahir/trait-object-pattern/state-pattern',
  },
  {
    term: 'Option::take dan as_ref',
    category: 'rust-mahir',
    aliases: ['take', 'as_ref', 'E0507'],
    definition:
      '`take` mengambil isi `Some` keluar dari sebuah `Option` dan meninggalkan `None`, dipakai saat isi field perlu dipindah keluar dari struct yang hanya dipinjam. Tanpa itu, memindahkannya ditolak `E0507`, cannot move out of a mutable reference. `as_ref` mengubah `&Option<T>` menjadi `Option<&T>` untuk meminjam isinya.',
    lesson: 'rust-mahir/trait-object-pattern/state-pattern',
  },
  {
    term: 'Pattern',
    category: 'rust-mahir',
    aliases: ['destructuring'],
    definition:
      'Bentuk yang dicocokkan dengan nilai, seperti `Some(harga)` atau `(nama, harga)`, dan bagian yang cocok diberi nama. Pattern muncul di arm `match`, `let`, `if let`, `while let`, `for`, serta parameter fungsi dan closure. Membongkar tuple atau struct dengan pattern disebut destructuring, dan jumlah elemen yang tidak cocok ditolak `E0308`.',
    lesson: 'rust-mahir/trait-object-pattern/pattern-di-semua-tempat',
  },
  {
    term: 'Let chain',
    category: 'rust-mahir',
    definition:
      'Beberapa kondisi dalam satu `if` yang dirangkai dengan `&&`, dan satu atau lebih berupa `let` dengan pattern, seperti `if let Ok(poin) = poin && poin > 300`. Rust Book menulis bahwa keduanya tidak bisa digabung, tetapi Rust Reference mencatat let chain didukung mulai edition 2024, dan compiler jalur ini menerimanya.',
    lesson: 'rust-mahir/trait-object-pattern/pattern-di-semua-tempat',
  },
  {
    term: 'Refutable dan irrefutable',
    category: 'rust-mahir',
    aliases: ['refutable', 'irrefutable', 'E0005'],
    definition:
      'Pattern irrefutable selalu cocok, seperti sebuah nama. Pattern refutable bisa gagal, seperti `Some(x)`. `let`, `for`, dan parameter fungsi hanya menerima irrefutable, kalau tidak ditolak `E0005` yang menyebut pattern `None` tidak tercakup. `if let`, `while let`, dan `let else` dengan pattern irrefutable hanya diberi warning.',
    lesson: 'rust-mahir/trait-object-pattern/refutability',
  },
  {
    term: 'Match guard',
    category: 'rust-mahir',
    definition:
      'Syarat `if` tambahan sesudah pattern di arm `match`, seperti `Some(jumlah) if jumlah >= poin_tukar`. Syaratnya berlaku untuk seluruh pilihan garis tegak, `4 | 5 | 6 if member`. Compiler tidak menghitung arm ber-guard untuk kelengkapan, jadi `match` tanpa arm sisa ditolak `E0004`.',
    lesson: 'rust-mahir/trait-object-pattern/sintaks-pattern-lanjutan',
  },
  {
    term: 'Pengikatan @',
    category: 'rust-mahir',
    aliases: ['@ binding', 'at'],
    definition:
      'Operator at yang menguji nilai dengan pattern sekaligus menyimpannya, ditulis `nama @ pattern`. `jumlah @ 1..=3` menguji apakah nilainya antara 1 dan 3, dan bila ya menyimpannya di `jumlah` supaya bisa dipakai di arm itu.',
    lesson: 'rust-mahir/trait-object-pattern/sintaks-pattern-lanjutan',
  },
  {
    term: 'Mengabaikan nilai di pattern',
    category: 'rust-mahir',
    aliases: ['_', '..', '_nama'],
    definition:
      '`_` mengabaikan satu posisi tanpa mengikat, `..` mengabaikan semua sisanya dan hanya boleh sekali dalam satu pattern tuple. Nama berawalan garis bawah seperti `_isi` tetap mengikat dan memindahkan nilai, hanya warning unused variable yang dibungkam, sehingga `Some(_isi)` atas `String` bisa memicu `E0382`.',
    lesson: 'rust-mahir/trait-object-pattern/sintaks-pattern-lanjutan',
  },
  {
    term: 'Shadowing di pattern',
    category: 'rust-mahir',
    definition:
      'Nama di dalam pattern selalu membuat variabel baru, tidak pernah membandingkan dengan variabel di luar. `Some(meja_vip)` cocok dengan meja berapa pun dan menutupi `meja_vip` di luar, dan warning unreachable pattern serta unused variable menunjuk bug itu. Perbandingan ditulis dengan match guard, `Some(nomor) if nomor == meja_vip`.',
    lesson: 'rust-mahir/trait-object-pattern/sintaks-pattern-lanjutan',
  },
  {
    term: 'Unsafe Rust',
    category: 'rust-mahir',
    aliases: ['unsafe', 'E0133', 'unsafe fn'],
    definition:
      'Bagian Rust yang membuka lima kemampuan yang tidak diperiksa compiler, ditulis di blok `unsafe`. Membaca raw pointer, memanggil fungsi unsafe, mengubah `static mut`, mengimplementasikan trait unsafe, dan mengakses field union. Rust Book menegaskan unsafe tidak mematikan borrow checker. Kemampuan itu di luar blok `unsafe` ditolak `E0133`.',
    lesson: 'rust-mahir/fitur-lanjutan/unsafe-rust',
  },
  {
    term: 'Raw pointer',
    category: 'rust-mahir',
    aliases: ['*const T', '*mut T', '&raw const', '&raw mut'],
    definition:
      'Pointer mentah bertipe `*const T` atau `*mut T`, dibuat dengan `&raw const` dan `&raw mut`. Berbeda dari reference, raw pointer boleh melanggar aturan pinjam, tidak dijamin valid, dan boleh null. Membuatnya aman di kode biasa, tetapi membaca isinya hanya boleh di blok `unsafe`.',
    lesson: 'rust-mahir/fitur-lanjutan/unsafe-rust',
  },
  {
    term: 'Undefined behavior',
    category: 'rust-mahir',
    aliases: ['Miri'],
    definition:
      'Keadaan saat program melanggar aturan bahasa sehingga hasilnya tidak bisa ditebak, bisa tampak benar, bisa berhenti mendadak. Di Rust yang aman hal ini tidak bisa terjadi. Rust Book memperkenalkan Miri untuk mendeteksinya, tetapi Miri butuh toolchain nightly dan tidak dijalankan di jalur ini.',
    lesson: 'rust-mahir/fitur-lanjutan/unsafe-rust',
  },
  {
    term: 'Abstraksi aman',
    category: 'rust-mahir',
    aliases: ['split_at_mut', 'SAFETY'],
    definition:
      'Fungsi biasa yang memakai kode unsafe dengan benar di dalamnya, sehingga pemanggilnya tidak perlu menulis `unsafe`. `bagi_dua` yang meniru `split_at_mut` dijaga `assert!` dan diberi komentar berawalan SAFETY yang menjelaskan kenapa aturannya terpenuhi. Rust Book menyebut sebagian standard library dibangun dengan cara ini.',
    lesson: 'rust-mahir/fitur-lanjutan/unsafe-rust',
  },
  {
    term: 'FFI',
    category: 'rust-mahir',
    aliases: ['extern "C"', 'Foreign Function Interface', 'ABI'],
    definition:
      'Foreign Function Interface, cara memanggil fungsi dari bahasa lain. Fungsi C dideklarasikan di blok `unsafe extern "C"`, dan memanggilnya butuh `unsafe` kecuali ditandai `safe`. Rust Book menegaskan `safe` hanyalah janji programmer, bukan jaminan.',
    lesson: 'rust-mahir/fitur-lanjutan/unsafe-rust',
  },
  {
    term: 'static dan static mut',
    category: 'rust-mahir',
    aliases: ['static', 'static mut', 'static_mut_refs'],
    definition:
      'Variabel global yang hidup sepanjang program dengan satu alamat tetap. Membaca `static` aman, sedangkan mengakses `static mut` butuh `unsafe`. Membuat reference ke `static mut`, termasuk diam-diam lewat `println!`, ditolak lint `static_mut_refs` di edition 2024, sehingga nilainya dibaca lewat `*(&raw const NAMA)`.',
    lesson: 'rust-mahir/fitur-lanjutan/unsafe-rust',
  },
  {
    term: 'Associated type',
    category: 'rust-mahir',
    aliases: ['type Item', 'Self::Item'],
    definition:
      'Tipe pengganti yang dideklarasikan di trait dengan `type Nama;` lalu ditentukan setiap implementasi, seperti `type Item = String;` saat mengimplementasikan `Iterator`. Rust Book menjelaskan bedanya dengan generic, trait hanya bisa diimplementasikan sekali per tipe, jadi tipenya tidak perlu disebut di setiap pemanggilan.',
    lesson: 'rust-mahir/fitur-lanjutan/trait-lanjutan',
  },
  {
    term: 'Operator overloading',
    category: 'rust-mahir',
    aliases: ['Add', 'std::ops', 'Rhs', 'E0369'],
    definition:
      'Memberi arti operator untuk tipe sendiri dengan mengimplementasikan trait dari `std::ops`. Tanda tambah pada `Rupiah` tanpa `Add` ditolak `E0369`, cannot add. Definisi `trait Add<Rhs = Self>` memakai parameter generic bawaan, sehingga `impl Add<Persen> for Rupiah` bisa menambahkan pajak.',
    lesson: 'rust-mahir/fitur-lanjutan/trait-lanjutan',
  },
  {
    term: 'Fully qualified syntax',
    category: 'rust-mahir',
    aliases: ['E0790', '<Tipe as Trait>::fungsi'],
    definition:
      'Cara memanggil yang menyebut tipe dan trait sekaligus, `<Pesanan as Struk>::nama_format()`. Dibutuhkan untuk fungsi tanpa `self` yang namanya ada di beberapa trait, karena memanggilnya lewat nama trait saja ditolak `E0790`.',
    lesson: 'rust-mahir/fitur-lanjutan/trait-lanjutan',
  },
  {
    term: 'Supertrait',
    category: 'rust-mahir',
    definition:
      'Trait yang wajib dimiliki sebuah tipe sebelum tipe itu boleh mengimplementasikan trait lain, ditulis `trait CetakBingkai: Display`. Method trait itu boleh memakai kemampuan supertrait-nya, seperti `to_string`. Tipe tanpa supertrait-nya ditolak `E0277`.',
    lesson: 'rust-mahir/fitur-lanjutan/trait-lanjutan',
  },
  {
    term: 'Newtype',
    category: 'rust-mahir',
    aliases: ['newtype pattern', 'E0117', 'orphan rule'],
    definition:
      'Tuple struct dengan satu field yang menjadikan tipe lain tipe baru, seperti `struct DaftarPesanan(Vec<String>)`. Dipakai untuk melewati orphan rule, karena `Display` untuk `Vec<String>` ditolak `E0117`, dan untuk mencegah nilai tertukar, seperti `Gram` dan `Mililiter`. Rust Book menyebut tidak ada biaya saat berjalan.',
    lesson: 'rust-mahir/fitur-lanjutan/trait-lanjutan',
  },
  {
    term: 'Type alias',
    category: 'rust-mahir',
    aliases: ['type'],
    definition:
      "Nama lain untuk tipe yang sudah ada, ditulis `type Tugas = Box<dyn Fn() -> String + Send + 'static>;`. Kegunaan utamanya mengurangi pengulangan, termasuk alias generic seperti `Hasil<T>`. Alias bukan tipe baru, jadi `type Gram = u32;` tidak mencegah gram tertukar dengan mililiter.",
    lesson: 'rust-mahir/fitur-lanjutan/tipe-lanjutan',
  },
  {
    term: 'Tipe never',
    category: 'rust-mahir',
    aliases: ['!', 'diverging function'],
    definition:
      'Tipe khusus bernama `!` yang tidak punya nilai, tipe hasil fungsi yang tidak pernah kembali, yang disebut diverging function. `continue`, `panic!`, dan `loop` tanpa `break` bertipe `!`, dan karena ekspresi bertipe `!` bisa dianggap bertipe apa pun, arm `Err(_) => continue` diterima di samping arm yang menghasilkan angka.',
    lesson: 'rust-mahir/fitur-lanjutan/tipe-lanjutan',
  },
  {
    term: 'Dynamically sized type',
    category: 'rust-mahir',
    aliases: ['DST', 'Sized', '?Sized', 'str'],
    definition:
      'Tipe yang ukurannya baru diketahui saat berjalan, seperti `str` dan `dyn Trait`, sehingga harus selalu di balik pointer. `&str` berisi alamat dan panjang, 16 byte di mesin 64-bit. Parameter generic diam-diam dibatasi `Sized`, dan `?Sized` melonggarkannya dengan nilai diterima sebagai `&T`.',
    lesson: 'rust-mahir/fitur-lanjutan/tipe-lanjutan',
  },
  {
    term: 'Pointer fungsi',
    category: 'rust-mahir',
    aliases: ['fn', 'fn(u32) -> u32'],
    definition:
      'Nilai bertipe `fn` dengan huruf kecil yang menunjuk ke sebuah fungsi, sehingga fungsi bernama bisa dikirim sebagai argumen. `fn` adalah tipe, sedangkan `Fn` adalah trait milik closure, dan pointer fungsi mengimplementasikan `Fn`, `FnMut`, dan `FnOnce`. Closure yang menangkap variabel tidak bisa menjadi `fn` dan ditolak `E0308`.',
    lesson: 'rust-mahir/fitur-lanjutan/fungsi-dan-closure-lanjutan',
  },
  {
    term: 'Opaque type',
    category: 'rust-mahir',
    aliases: ['impl Fn', 'Box<dyn Fn>'],
    definition:
      'Tipe yang dibuat compiler di balik `impl Trait`, yang isinya tidak bisa dilihat atau ditulis. Setiap `impl Trait` menghasilkan opaque type yang unik, sehingga dua fungsi yang sama-sama mengembalikan `impl Fn(u32) -> u32` tidak bisa disatukan di satu `Vec` dan ditolak `E0308`. Jalan keluarnya `Box<dyn Fn(u32) -> u32>`.',
    lesson: 'rust-mahir/fitur-lanjutan/fungsi-dan-closure-lanjutan',
  },
  {
    term: 'Macro deklaratif',
    category: 'rust-mahir',
    aliases: ['macro_rules!', 'ekspansi', 'macro by example'],
    definition:
      'Macro yang ditulis dengan `macro_rules!`, berisi arm seperti `match`, pola di kiri dan kode pengganti di kanan, dengan variabel bertanda dolar seperti `$nama:expr`. Macro diekspansi menjadi kode biasa saat compile, harus didefinisikan sebelum dipakai, dan butuh `#[macro_export]` untuk dipakai crate lain.',
    lesson: 'rust-mahir/fitur-lanjutan/macro-deklaratif',
  },
  {
    term: 'Pengulangan di macro',
    category: 'rust-mahir',
    aliases: ['$(...),*', '$(,)?'],
    definition:
      '`$( ... ),*` di pola menangkap kelompok yang berulang dengan pemisah koma, dan `$( ... )*` di kode pengganti mengulang hasilnya. Koma di akhir daftar ditolak unexpected end of macro invocation sampai pola diberi `$(,)?`, dan pemisah lain seperti titik koma ditolak no rules expected.',
    lesson: 'rust-mahir/fitur-lanjutan/macro-deklaratif',
  },
  {
    term: 'Procedural macro',
    category: 'rust-mahir',
    aliases: ['derive', 'attribute macro'],
    definition:
      'Macro yang bekerja seperti fungsi, menerima potongan kode dan menghasilkan kode baru. Jenisnya tiga, `#[derive]` buatan sendiri, macro berbentuk atribut seperti `#[tokio::main]`, dan macro berbentuk pemanggilan fungsi. Rust Book menyebut definisinya harus di crate tersendiri, dan jalur ini hanya menggambarkannya.',
    lesson: 'rust-mahir/fitur-lanjutan/macro-deklaratif',
  },
  {
    term: 'Profile',
    category: 'rust-mahir',
    aliases: ['opt-level', 'profile.dev', 'profile.release'],
    definition:
      'Kumpulan pengaturan compile milik Cargo. `cargo build` memakai profile `dev`, `cargo build --release` memakai `release`. `opt-level` mengatur optimisasi dari 0 sampai 3, bawaannya 0 untuk dev dan 3 untuk release. Menulis `opt-level = 1` di `[profile.dev]` mengubah keterangan baris Finished menjadi optimized, dan profile test ikut mewarisinya.',
    lesson: 'rust-mahir/cargo-praktik/profile-dan-dokumentasi',
  },
  {
    term: 'Documentation comment',
    category: 'rust-mahir',
    aliases: ['///', '//!', 'cargo doc'],
    definition:
      'Komentar `///` yang menjelaskan item di bawahnya, atau `//!` yang menjelaskan item tempat komentar itu berada, biasanya seluruh crate. Isinya Markdown dengan bagian seperti Examples, Panics, Errors, dan Safety, dan `cargo doc` mengubahnya menjadi HTML di `target/doc`.',
    lesson: 'rust-mahir/cargo-praktik/profile-dan-dokumentasi',
  },
  {
    term: 'Doc test',
    category: 'rust-mahir',
    aliases: ['cargo test --doc', 'Doc-tests'],
    definition:
      'Contoh kode di documentation comment yang dijalankan sebagai test oleh `cargo test`, satu test untuk setiap blok kode, bernama seperti `src/lib.rs - kembalian (line 9)`. Contoh yang tertinggal dari perubahan fungsinya gagal dengan assertion yang menyebut nilai kiri dan kanan. Doc test ditulis dari sudut pandang pemakai, jadi memanggil fungsi lengkap dengan nama crate.',
    lesson: 'rust-mahir/cargo-praktik/profile-dan-dokumentasi',
  },
  {
    term: 'cargo publish',
    category: 'rust-mahir',
    aliases: ['crates.io', 'cargo yank', 'cargo login'],
    definition:
      'Perintah untuk menerbitkan crate ke crates.io, sesudah akun dibuat dan API token disimpan dengan `cargo login`. Rust Book menegaskan penerbitan permanen, versi yang terbit tidak bisa ditimpa dan hanya bisa ditandai `cargo yank`. Token adalah rahasia yang tidak boleh ikut di-commit. Jalur ini tidak menjalankannya.',
    lesson: 'rust-mahir/cargo-praktik/profile-dan-dokumentasi',
  },
  {
    term: 'Workspace',
    category: 'rust-mahir',
    aliases: ['members', '[workspace]', 'cargo run -p'],
    definition:
      'Sekumpulan package yang berbagi satu `Cargo.lock` dan satu folder `target`. `Cargo.toml` puncaknya berisi bagian `[workspace]` tanpa `[package]`, dan `cargo new` di dalamnya otomatis menambah `members`. Pilihan `-p` memilih package, seperti `cargo run -p kasir`.',
    lesson: 'rust-mahir/cargo-praktik/workspace',
  },
  {
    term: 'Path dependency',
    category: 'rust-mahir',
    aliases: ['E0432'],
    definition:
      'Dependency yang menunjuk ke package di folder lokal, ditulis `hitung = { path = "../hitung" }`. Anggota workspace tidak otomatis saling bergantung, jadi package yang memakai package lain tanpa path dependency ditolak `E0432`, use of unresolved module or unlinked crate.',
    lesson: 'rust-mahir/cargo-praktik/workspace',
  },
  {
    term: 'HTTP',
    category: 'rust-mahir',
    aliases: ['TCP', 'request line', 'status line', 'Content-Length'],
    definition:
      'Protokol permintaan dan balasan web yang berjalan di atas TCP. Baris pertama permintaan, request line, berisi method, alamat, dan versi seperti `GET / HTTP/1.1`. Balasan berisi baris status seperti `HTTP/1.1 200 OK`, header `Content-Length` dalam byte, baris kosong, lalu isi, dan setiap barisnya diakhiri `\\r\\n`.',
    lesson: 'rust-mahir/cargo-praktik/praktik-server-satu-thread',
  },
  {
    term: 'TcpListener',
    category: 'rust-mahir',
    aliases: ['bind', 'incoming', 'local_addr'],
    definition:
      'Tipe standard library yang mendengarkan koneksi TCP di sebuah alamat, seperti `TcpListener::bind("127.0.0.1:7878")`. `incoming` menghasilkan setiap percobaan koneksi sebagai `Result`, dan alamat `127.0.0.1:0` meminta port kosong yang bisa dibaca dengan `local_addr`. Port yang sudah dipakai membuat `bind` gagal dengan Address already in use.',
    lesson: 'rust-mahir/cargo-praktik/praktik-server-satu-thread',
  },
  {
    term: 'Contoh Cargo',
    category: 'rust-mahir',
    aliases: ['examples', 'cargo run --example'],
    definition:
      'Program di folder `examples/` yang memakai library package itu, dijalankan dengan `cargo run --example nama`. Praktik akhir memakainya untuk menyalakan kode server di sebuah thread lalu mengirim permintaan HTTP sungguhan, karena lingkungan jalur ini tidak bisa membiarkan server menyala dan tidak punya browser.',
    lesson: 'rust-mahir/cargo-praktik/praktik-server-satu-thread',
  },
  {
    term: 'Thread pool',
    category: 'rust-mahir',
    aliases: ['worker', 'job', 'ThreadPool'],
    definition:
      "Sekelompok worker, yaitu thread yang sudah dibuat dan siap menerima job. Pool memegang pengirim channel, para worker berbagi penerima di dalam `Arc<Mutex<...>>`, dan job adalah closure dalam `Box<dyn FnOnce() + Send + 'static>`. Rust Book memakainya alih-alih satu thread per permintaan, yang membuka celah DoS.",
    lesson: 'rust-mahir/cargo-praktik/praktik-thread-pool',
  },
  {
    term: 'Graceful shutdown',
    category: 'rust-mahir',
    aliases: ['Vec::drain', 'drain'],
    definition:
      'Cara menghentikan program dengan rapi, menyelesaikan pekerjaan yang sedang berjalan lalu membersihkan sumber dayanya. `Drop` milik thread pool melepas pengirim dengan `drop(self.sender.take())` supaya `recv` di setiap worker menghasilkan `Err`, lalu mengeluarkan worker dengan `self.workers.drain(..)` dan menunggu thread-nya dengan `join`.',
    lesson: 'rust-mahir/cargo-praktik/praktik-shutdown-rapi',
  },
];
