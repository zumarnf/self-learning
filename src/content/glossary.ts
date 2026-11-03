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
      'Pekerjaan yang menahan call stack begitu lama sehingga event loop tidak sempat memasukkan apa pun. Akibatnya halaman tidak bisa di-scroll atau diklik, karena tampilan dan JavaScript berbagi satu utas.',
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
      'Pengamat yang memberi tahu saat elemen masuk atau keluar layar, menggantikan listener `scroll` yang berjalan ratusan kali per detik dan memaksa pembacaan layout.',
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
      'Putaran yang menjalankan callback saat call stack kosong. Node satu utas: satu perhitungan berat memblokir **semua** pengguna, bukan hanya pemicunya.',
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
];
