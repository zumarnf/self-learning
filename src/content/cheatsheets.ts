import type { CodeLang } from '@/lib/content/types';

/**
 * Quick-reference sheets.
 *
 * Deliberately not a second copy of the lessons: each row is something you look up while typing
 * and forget again — syntax, a flag, an argument order. Explanations belong in the curriculum.
 *
 * Versions follow the curriculum, not the newest release (`node:22-alpine`, `actions/checkout@v4`,
 * Next.js 16, Laravel 11/12, PostgreSQL 16.15, Zod 4, Playwright 1.64.0, Cypress 16.1.1). A sheet
 * that disagrees with the lesson it summarises leaves the reader unsure which one is right. Every
 * row was checked against the tool itself where this machine has it; see
 * plans/cheatsheet-perluasan/planning.md for which ones, and plans/kategori-qa-automation/ for the
 * Playwright and Cypress sheets, whose CI rows deliberately follow QA Automation chapter 5
 * (`checkout@v7`, `upload-artifact@v7`) rather than the CI/CD sheet's `@v4`.
 *
 * The two Spreadsheet sheets follow plans/kategori-spreadsheet/: every formula row was computed in
 * LibreOffice Calc 25.8.7 and 24.2.7 (kasus/buat-cs.py, keluaran/cs-*), and every shortcut and menu
 * row is copied from a lesson table that was already checked against the official documentation.
 *
 * The four Data Science sheets follow plans/jalur-data-science/: every Python row was run in a real
 * Jupyter kernel (kasus/cs-data.py, kasus/cs-analisis.py and kasus/cs-ml.py, outputs under keluaran/), and the venv,
 * pip, and JupyterLab rows are copied from lessons that were checked against the commands and
 * JupyterLab's own shortcut schema.
 *
 * The two Python sheets follow plans/jalur-python/: every row was run with Python 3.14.10 by
 * kasus/cs-python.py (output in keluaran/cs-python.txt), statements inside a small program that
 * shows what the note claims. The one Windows row, `py -V:3.14`, is copied from Python Dasar 1.2,
 * which follows the official install manager documentation, because this machine cannot run it.
 *
 * The two Economics sheets follow plans/jalur-ekonomi/: every number in a note appears in the
 * Pengantar Ekonomi lessons and every formula result is recomputed by hitung/ringkasan.py, with the
 * same kopi susu market the lessons use. Kopi Pagi figures are illustrations, as in the lessons.
 *
 * The two Rust sheets follow plans/jalur-rust/: every row was run with Rust 1.100.1 by
 * kasus/cs-rust-dasar.sh (output in keluaran/cs-rust-dasar.txt), and every error code or panic a
 * note names was produced there. The one row it cannot run, `rustup update`, needs the network, so it
 * is copied from Rust Dasar 1.2, which follows the rustup documentation. The two Rust Menengah sheets
 * are run the same way by kasus/cs-rust-menengah.sh (output in keluaran/cs-rust-menengah.txt), and the
 * two Rust Mahir sheets by kasus/cs-rust-mahir.sh (output in keluaran/cs-rust-mahir.txt), whose async
 * rows build tokio 1.54.1 from the registry cache recorded in Rust Mahir 3.1.
 *
 * Kept as one file on purpose: architecture-design/fondasi cites `src/content/cheatsheets.ts` as
 * part of this repository's own dependency graph, and `glossary.ts` sets the same precedent.
 */

/** Curriculum areas, in the order the navigation shows them. */
export const CHEATSHEET_GROUPS = [
  'Frontend',
  'Backend & data',
  'Keamanan',
  'Deployment & operasional',
  'Arsitektur & AI',
  'Testing & QA',
  'Spreadsheet',
  'Data Science',
  'Python',
  'Ekonomi',
  'Rust',
] as const;

export type CheatsheetGroup = (typeof CHEATSHEET_GROUPS)[number];

export type CheatsheetRow = { code: string; note: string };

export type CheatsheetSection = {
  title: string;
  lang: CodeLang;
  rows: CheatsheetRow[];
};

export type Cheatsheet = {
  slug: string;
  title: string;
  group: CheatsheetGroup;
  summary: string;
  sections: CheatsheetSection[];
};

export const cheatsheets: Cheatsheet[] = [
  /* ================================================================ Frontend */
  {
    slug: 'javascript',
    title: 'JavaScript',
    group: 'Frontend',
    summary:
      'Sintaks dan method yang paling sering dicari ulang. Nama pendek di contoh hanyalah tempat isian, bukan kata kunci. `arr` berarti array, `fn` fungsi, `o` object, `str` string, `n` angka, dan `i` indeks.',
    sections: [
      {
        title: 'Array',
        lang: 'js',
        rows: [
          { code: 'arr.map(fn)', note: 'Array baru hasil mengubah tiap elemen' },
          { code: 'arr.filter(fn)', note: 'Array baru berisi elemen yang lolos syarat' },
          {
            code: 'arr.reduce(fn, awal)',
            note: 'Ringkas array jadi satu nilai. Selalu beri nilai awal',
          },
          { code: 'arr.find(fn)', note: 'Elemen pertama yang cocok, atau `undefined`' },
          { code: 'arr.findIndex(fn)', note: 'Indeks elemen pertama yang cocok, atau `-1`' },
          { code: 'arr.includes(x)', note: 'Cek keberadaan nilai, termasuk `NaN`' },
          { code: 'arr.some(fn) / arr.every(fn)', note: 'Ada yang cocok, atau semuanya cocok' },
          { code: 'arr.flatMap(fn)', note: 'Map lalu ratakan satu tingkat' },
          { code: 'arr.at(-1)', note: 'Elemen terakhir tanpa menghitung panjang' },
          {
            code: 'arr.toSorted((a, b) => a - b)',
            note: 'Urutkan angka tanpa mengubah array asli. Tanpa fungsi, angka diurutkan sebagai teks',
          },
          { code: 'arr.with(i, nilai)', note: 'Salinan dengan satu elemen diganti' },
          { code: '[...new Set(arr)]', note: 'Buang duplikat' },
          {
            code: 'Object.groupBy(arr, fn)',
            note: 'Kelompokkan jadi objek, satu key per kelompok',
          },
          {
            code: 'Array.from({ length: n }, (_, i) => i)',
            note: 'Buat array berisi 0 sampai n-1',
          },
        ],
      },
      {
        title: 'Object',
        lang: 'js',
        rows: [
          {
            code: 'Object.entries(o)',
            note: 'Pasangan `[key, value]`, bisa diulang dengan `for...of`',
          },
          { code: 'Object.keys(o)', note: 'Daftar key' },
          { code: 'Object.fromEntries(pasangan)', note: 'Kebalikan dari `entries`' },
          { code: '{ ...a, ...b }', note: 'Gabung dangkal, isi `b` menimpa `a`' },
          { code: 'structuredClone(o)', note: 'Deep copy, termasuk Date dan Map' },
          {
            code: "o?.a?.b ?? 'bawaan'",
            note: 'Akses aman plus nilai bawaan saat `null` atau `undefined`',
          },
          { code: 'const { a, ...sisa } = o', note: 'Ambil satu, kumpulkan sisanya' },
          { code: "Object.hasOwn(o, 'a')", note: 'Cek key milik objek itu sendiri' },
          { code: 'JSON.stringify(o, null, 2)', note: 'Ubah ke teks JSON yang rapi' },
        ],
      },
      {
        title: 'Async',
        lang: 'js',
        rows: [
          {
            code: 'await Promise.all([a, b])',
            note: 'Jalan bersamaan, gagal kalau salah satu gagal',
          },
          {
            code: 'await Promise.allSettled([a, b])',
            note: 'Jalan bersamaan, laporkan semua hasil',
          },
          {
            code: 'await Promise.race([kerja, batasWaktu])',
            note: 'Ambil yang selesai paling dulu',
          },
          { code: 'await new Promise((r) => setTimeout(r, 1000))', note: 'Tunggu satu detik' },
          {
            code: 'try { await kerja() } catch (err) { ... }',
            note: 'Tangkap Promise yang ditolak',
          },
          { code: 'AbortSignal.timeout(5000)', note: 'Batal otomatis setelah 5 detik' },
          { code: 'for await (const x of sumber)', note: 'Iterasi sumber yang asynchronous' },
          { code: 'queueMicrotask(fn)', note: 'Jalankan setelah kode ini, sebelum timer' },
        ],
      },
      {
        title: 'String & angka',
        lang: 'js',
        rows: [
          { code: '`Halo ${nama}`', note: 'Template literal' },
          { code: 'str.trim()', note: 'Buang spasi di awal dan akhir' },
          { code: "str.split(',')", note: 'Pecah menjadi array' },
          { code: "str.includes('kopi')", note: 'Cek potongan teks, peka huruf besar kecil' },
          { code: "str.replaceAll('a', 'b')", note: 'Ganti semua kemunculan' },
          { code: "str.padStart(2, '0')", note: 'Tambah nol di depan, misalnya `7` jadi `07`' },
          { code: 'str.slice(0, 20)', note: 'Ambil 20 karakter pertama' },
          {
            code: 'Number.parseInt(str, 10)',
            note: 'Teks ke bilangan bulat. Selalu sebut basis 10',
          },
          { code: "Number('12.5')", note: 'Teks ke angka, hasilnya `NaN` kalau bukan angka' },
          { code: 'n.toFixed(2)', note: 'Dua angka desimal. Hasilnya string, bukan angka' },
          { code: "n.toLocaleString('id-ID')", note: 'Format ribuan gaya Indonesia' },
          {
            code: "new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(n)",
            note: 'Format rupiah',
          },
          { code: 'Number.isNaN(x)', note: 'Cek `NaN` dengan benar' },
          {
            code: 'Math.abs(a - b) < Number.EPSILON',
            note: 'Bandingkan angka desimal dengan aman',
          },
        ],
      },
      {
        title: 'Class & OOP',
        lang: 'js',
        rows: [
          {
            code: 'class Akun { constructor(nama) { this.nama = nama } }',
            note: 'Class dengan constructor',
          },
          { code: '#saldo = 0', note: 'Field private, tidak bisa diakses dari luar class' },
          { code: 'get saldo() { return this.#saldo }', note: 'Getter, dibaca seperti properti' },
          {
            code: 'static dari(data) { return new Akun(data.nama) }',
            note: 'Method milik class, bukan milik objek',
          },
          {
            code: 'class Admin extends Akun { constructor(n) { super(n) } }',
            note: 'Pewarisan. `super` wajib dipanggil sebelum memakai `this`',
          },
          { code: 'akun instanceof Akun', note: 'Cek apakah objek dibuat dari class itu' },
        ],
      },
      {
        title: 'Modul',
        lang: 'js',
        rows: [
          { code: 'export function hitung() {}', note: 'Named export' },
          { code: 'export default Kartu', note: 'Satu default export per file' },
          {
            code: "import Kartu, { hitung } from './kartu.js'",
            note: 'Default dan named sekaligus',
          },
          { code: "import * as util from './util.js'", note: 'Semua export dalam satu objek' },
          {
            code: "const { gambar } = await import('./grafik.js')",
            note: 'Muat modul saat dibutuhkan',
          },
          {
            code: "import data from './data.json' with { type: 'json' }",
            note: 'Impor file JSON sebagai modul',
          },
        ],
      },
    ],
  },
  {
    slug: 'dom',
    title: 'DOM & Event',
    group: 'Frontend',
    summary:
      'Memilih, mengubah, dan mendengarkan elemen halaman tanpa framework. `el` berarti elemen, `e` objek event, dan `induk` elemen wrapper.',
    sections: [
      {
        title: 'Memilih elemen',
        lang: 'js',
        rows: [
          {
            code: "document.querySelector('.kartu')",
            note: 'Elemen pertama yang cocok, atau `null`',
          },
          {
            code: "document.querySelectorAll('li')",
            note: 'Semua yang cocok, bisa langsung `forEach`',
          },
          { code: "document.getElementById('menu')", note: 'Cari berdasarkan id, tanpa tanda `#`' },
          {
            code: "el.closest('.kartu')",
            note: 'Naik ke leluhur terdekat yang cocok, termasuk dirinya',
          },
          { code: "el.matches('.aktif')", note: 'Cek apakah elemen cocok dengan selector' },
        ],
      },
      {
        title: 'Mengubah elemen',
        lang: 'js',
        rows: [
          { code: 'el.textContent = teks', note: 'Isi teks. Aman untuk data dari pengguna' },
          {
            code: 'el.innerHTML = html',
            note: 'Hanya untuk HTML tepercaya. Data pengguna di sini membuka celah XSS',
          },
          {
            code: "el.classList.toggle('aktif', kondisi)",
            note: 'Pasang class kalau kondisi benar, lepas kalau salah',
          },
          { code: 'el.dataset.id', note: 'Baca atribut `data-id`' },
          {
            code: "el.setAttribute('aria-expanded', 'true')",
            note: 'Atribut apa pun. Nilainya selalu string',
          },
          { code: 'el.hidden = true', note: 'Sembunyikan, juga dari screen reader' },
          {
            code: "el.style.setProperty('--lebar', '40%')",
            note: 'Ubah CSS variable dari JavaScript',
          },
        ],
      },
      {
        title: 'Membuat & menghapus',
        lang: 'js',
        rows: [
          { code: "document.createElement('li')", note: 'Buat elemen baru, belum tampil' },
          { code: "induk.append(el, 'teks')", note: 'Tambah di akhir, boleh elemen atau teks' },
          { code: 'induk.prepend(el)', note: 'Tambah di awal' },
          { code: 'el.remove()', note: 'Hapus dari halaman' },
          { code: 'induk.replaceChildren()', note: 'Kosongkan semua isi' },
          {
            code: 'template.content.cloneNode(true)',
            note: 'Salin isi `<template>` untuk dipakai berulang',
          },
        ],
      },
      {
        title: 'Event',
        lang: 'js',
        rows: [
          { code: "el.addEventListener('click', fn)", note: 'Dengarkan event' },
          { code: 'e.preventDefault()', note: 'Batalkan aksi bawaan, misalnya submit form' },
          {
            code: "e.target.closest('li')",
            note: 'Event delegation, satu listener di induk untuk semua anaknya',
          },
          {
            code: "el.addEventListener('click', fn, { once: true })",
            note: 'Lepas otomatis setelah sekali jalan',
          },
          {
            code: "el.addEventListener('scroll', fn, { passive: true })",
            note: 'Janji tidak memanggil `preventDefault`, sehingga scroll tetap mulus',
          },
          {
            code: "el.addEventListener('keydown', fn, { signal: ac.signal })",
            note: 'Lepas banyak listener sekaligus dengan `ac.abort()`',
          },
          { code: "if (e.key === 'Escape') tutup()", note: 'Tombol keyboard dibaca lewat `e.key`' },
          { code: 'new FormData(form)', note: 'Ambil semua isi form berdasarkan atribut `name`' },
          { code: 'Object.fromEntries(new FormData(form))', note: 'Isi form jadi objek biasa' },
        ],
      },
    ],
  },
  {
    slug: 'fetch',
    title: 'Fetch & Web API',
    group: 'Frontend',
    summary:
      'Mengambil dan mengirim data ke server, menyusun URL, lalu menyimpan sedikit data di browser.',
    sections: [
      {
        title: 'Mengambil data',
        lang: 'js',
        rows: [
          {
            code: "const res = await fetch('/api/produk')",
            note: 'Ditolak hanya saat jaringan gagal',
          },
          {
            code: 'if (!res.ok) throw new Error(`HTTP ${res.status}`)',
            note: 'Status 404 dan 500 tidak melempar error sendiri',
          },
          { code: 'const data = await res.json()', note: 'Ubah body JSON menjadi objek' },
          { code: 'await res.text()', note: 'Body sebagai teks biasa' },
          {
            code: 'fetch(url, { signal: AbortSignal.timeout(5000) })',
            note: 'Batalkan kalau lebih dari 5 detik',
          },
          { code: "res.headers.get('content-type')", note: 'Baca satu header respons' },
        ],
      },
      {
        title: 'Mengirim data',
        lang: 'js',
        rows: [
          {
            code: "fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })",
            note: 'Kirim JSON',
          },
          {
            code: "fetch(url, { method: 'POST', body: new FormData(form) })",
            note: 'Jangan set `Content-Type` sendiri, browser yang mengisinya',
          },
          { code: 'headers: { Authorization: `Bearer ${token}` }', note: 'Kirim token akses' },
          { code: "credentials: 'include'", note: 'Ikut kirim cookie ke origin lain' },
          { code: "fetch(url, { method: 'DELETE' })", note: 'Method selain GET' },
        ],
      },
      {
        title: 'URL & query string',
        lang: 'js',
        rows: [
          {
            code: "new URLSearchParams({ q: 'kopi', page: '2' }).toString()",
            note: 'Hasilnya `q=kopi&page=2`',
          },
          {
            code: "new URLSearchParams(location.search).get('q')",
            note: 'Baca query dari URL halaman',
          },
          {
            code: "const url = new URL('/api/produk', location.origin)",
            note: 'Susun URL absolut dengan aman',
          },
          {
            code: "url.searchParams.set('page', '2')",
            note: 'Ubah satu parameter tanpa merangkai string',
          },
          { code: 'encodeURIComponent(teks)', note: 'Amankan satu nilai di dalam URL' },
        ],
      },
      {
        title: 'Penyimpanan browser',
        lang: 'js',
        rows: [
          {
            code: "localStorage.setItem('tema', JSON.stringify(v))",
            note: 'Hanya menyimpan string, jadi ubah dulu ke JSON',
          },
          {
            code: "JSON.parse(localStorage.getItem('tema') ?? 'null')",
            note: 'Baca kembali, aman saat belum ada',
          },
          { code: "localStorage.removeItem('tema')", note: 'Hapus satu key' },
          { code: "sessionStorage.setItem('draf', teks)", note: 'Hilang saat tab ditutup' },
        ],
      },
      {
        title: 'Web API lain',
        lang: 'js',
        rows: [
          { code: 'navigator.clipboard.writeText(teks)', note: 'Salin ke clipboard, butuh HTTPS' },
          { code: 'crypto.randomUUID()', note: 'Id acak yang unik' },
          {
            code: 'new IntersectionObserver(cb).observe(el)',
            note: 'Tahu kapan elemen masuk ke layar',
          },
          {
            code: "matchMedia('(prefers-color-scheme: dark)').matches",
            note: 'Cek apakah pengguna memilih tema gelap',
          },
          {
            code: "history.pushState(null, '', '?page=2')",
            note: 'Ubah URL tanpa memuat ulang halaman',
          },
        ],
      },
    ],
  },
  {
    slug: 'typescript',
    title: 'TypeScript',
    group: 'Frontend',
    summary:
      'Tipe yang paling sering ditulis, cara mempersempitnya, dan pola untuk React. Semua tipe hilang saat build, jadi tidak ada di JavaScript hasilnya.',
    sections: [
      {
        title: 'Menjalankan dan memeriksa',
        lang: 'bash',
        rows: [
          {
            code: 'npm install --save-dev --save-exact typescript@6.0.3',
            note: 'Versi yang sama persis di semua komputer tim',
          },
          {
            code: 'node app.ts',
            note: 'Node 22.18 ke atas menjalankan `.ts` langsung, tanpa memeriksa tipe',
          },
          { code: 'npx tsc', note: 'Memeriksa seluruh project sesuai `tsconfig.json`' },
          { code: 'npx tsc --watch', note: 'Memeriksa ulang setiap kali file disimpan' },
          { code: 'npx tsc --showConfig', note: 'Pengaturan yang benar-benar berlaku' },
          {
            code: 'npx tsc -p tsconfig.build.json',
            note: 'Build ke `.js` dengan konfigurasi tersendiri, untuk browser',
          },
        ],
      },
      {
        title: 'Tipe dasar',
        lang: 'ts',
        rows: [
          {
            code: 'let total: number = 0',
            note: 'Anotasi tipe. Sering tidak perlu karena tipe ditebak',
          },
          { code: 'type Id = string | number', note: 'Union, salah satu dari beberapa tipe' },
          {
            code: 'type User = { id: number; nama?: string }',
            note: 'Properti opsional memakai `?`',
          },
          {
            code: 'interface User { id: number }',
            note: 'Mirip `type`, bisa diperluas dengan `extends`',
          },
          {
            code: "const PERAN = ['admin', 'staf'] as const",
            note: 'Jadi tipe literal yang tidak bisa diubah',
          },
          {
            code: 'type Peran = (typeof PERAN)[number]',
            note: "Union dari isi array, `'admin' | 'staf'`",
          },
          {
            code: 'function f(x: unknown) {}',
            note: 'Wajib dipersempit dulu sebelum dipakai. Lebih aman dari `any`',
          },
          {
            code: 'function simpan(data: User): Promise<void> {}',
            note: 'Tipe parameter dan tipe hasil',
          },
        ],
      },
      {
        title: 'Mempersempit tipe',
        lang: 'ts',
        rows: [
          { code: "if (typeof x === 'string') {}", note: 'Di dalam blok ini `x` pasti string' },
          { code: "if ('email' in obj) {}", note: 'Cek keberadaan properti' },
          { code: 'if (x instanceof Date) {}', note: 'Cek class' },
          { code: 'if (Array.isArray(x)) {}', note: 'Cek array' },
          {
            code: "switch (aksi.type) { case 'tambah': ... }",
            note: 'Discriminated union, tiap cabang mendapat tipe sendiri',
          },
          {
            code: 'const cfg = { port: 3000 } satisfies Config',
            note: 'Cek bentuk tanpa melebarkan tipe',
          },
          {
            code: "document.getElementById('app')!",
            note: 'Anggap pasti bukan `null`. Hindari kalau bisa dicek',
          },
          {
            code: 'function isTugas(x: unknown): x is Tugas {}',
            note: 'Type guard yang bisa dipakai ulang untuk data dari luar',
          },
          {
            code: 'const belumDitangani: never = aksi',
            note: 'Pengaman di `default`, menunjuk union yang belum ditangani',
          },
        ],
      },
      {
        title: 'Generic & utility type',
        lang: 'ts',
        rows: [
          {
            code: 'function pertama<T>(arr: T[]): T | undefined {}',
            note: 'Generic, tipe hasil mengikuti tipe masukan',
          },
          { code: 'Partial<User>', note: 'Semua properti jadi opsional' },
          { code: "Pick<User, 'id' | 'nama'>", note: 'Ambil sebagian properti' },
          { code: "Omit<User, 'password'>", note: 'Buang properti tertentu' },
          { code: 'Record<string, number>', note: 'Objek dengan key string dan nilai angka' },
          { code: 'ReturnType<typeof buat>', note: 'Tipe hasil sebuah fungsi' },
          { code: 'Awaited<ReturnType<typeof ambil>>', note: 'Tipe isi Promise dari fungsi async' },
          { code: 'NonNullable<T>', note: 'Buang `null` dan `undefined` dari tipe' },
        ],
      },
      {
        title: 'TypeScript di React',
        lang: 'tsx',
        rows: [
          {
            code: "function Tombol(props: React.ComponentProps<'button'>) {}",
            note: 'Terima semua atribut `button` bawaan',
          },
          {
            code: 'type Props = { children: React.ReactNode }',
            note: 'Tipe untuk isi di antara tag',
          },
          {
            code: '(e: React.ChangeEvent<HTMLInputElement>) => setNama(e.target.value)',
            note: 'Tipe event input',
          },
          {
            code: '(e: React.FormEvent<HTMLFormElement>) => e.preventDefault()',
            note: 'Tipe event submit',
          },
          { code: 'useState<User | null>(null)', note: 'Sebut tipenya kalau nilai awal `null`' },
          { code: 'useRef<HTMLInputElement>(null)', note: 'Ref ke elemen DOM' },
        ],
      },
      {
        title: 'Modul dan migrasi',
        lang: 'ts',
        rows: [
          {
            code: "import type { Tugas } from './todo.ts'",
            note: 'Impor tipe saja, dibuang saat program berjalan',
          },
          { code: '// @ts-check', note: 'Baris pertama file `.js`, minta file itu diperiksa' },
          {
            code: '/** @param {string} judul */',
            note: 'Tipe parameter di file JavaScript lewat JSDoc',
          },
          {
            code: '// @ts-expect-error menunggu modul pembayaran',
            note: 'Bungkam satu error, dan melapor saat error-nya sudah hilang',
          },
        ],
      },
    ],
  },
  {
    slug: 'react',
    title: 'React',
    group: 'Frontend',
    summary: 'Hook, pola, dan form React 19 yang paling sering dipakai.',
    sections: [
      {
        title: 'Hook dasar',
        lang: 'tsx',
        rows: [
          { code: 'const [x, setX] = useState(awal)', note: 'State lokal' },
          { code: 'useState(() => hitungMahal())', note: 'Lazy initializer, hanya jalan sekali' },
          {
            code: 'setX((prev) => prev + 1)',
            note: 'Wajib bila nilai baru bergantung pada yang lama',
          },
          {
            code: 'useEffect(() => { ...; return cleanup }, [dep])',
            note: 'Sinkronisasi dengan dunia luar, beserta pembersihannya',
          },
          { code: 'const ref = useRef<HTMLInputElement>(null)', note: 'Akses elemen DOM' },
          { code: 'const id = useId()', note: 'Id stabil, aman terhadap hidrasi' },
        ],
      },
      {
        title: 'Hook lanjutan',
        lang: 'tsx',
        rows: [
          {
            code: 'const [state, dispatch] = useReducer(reducer, awal)',
            note: 'State dengan banyak jenis aksi',
          },
          {
            code: 'const tema = use(TemaContext)',
            note: 'Baca context. Di React 19 boleh di dalam `if`',
          },
          {
            code: 'const tema = useContext(TemaContext)',
            note: 'Cara lama membaca context, tetap berlaku',
          },
          {
            code: 'useMemo(() => hitungMahal(a), [a])',
            note: 'Simpan hasil hitungan, hitung ulang saat `a` berubah',
          },
          { code: 'useCallback(fn, [dep])', note: 'Fungsi yang sama antar render' },
          {
            code: 'const tertunda = useDeferredValue(cari)',
            note: 'Versi nilai yang boleh tertinggal, input tetap responsif',
          },
          {
            code: 'const [isPending, startTransition] = useTransition()',
            note: 'Tandai pembaruan sebagai tidak mendesak',
          },
        ],
      },
      {
        title: 'Pola',
        lang: 'tsx',
        rows: [
          {
            code: '{items.length > 0 && <List />}',
            note: 'Jangan `items.length &&`, angka `0` akan ikut tampil',
          },
          {
            code: '{items.map((i) => <Row key={i.id} />)}',
            note: '`key` stabil dari data, bukan indeks',
          },
          { code: '<TemaContext value={tema}>', note: 'React 19, tanpa `.Provider`' },
          { code: 'useSyncExternalStore(sub, get, getServer)', note: 'Store di luar React' },
          {
            code: '<Suspense fallback={<Memuat />}>',
            note: 'Tampilan sementara selama anaknya menunggu',
          },
          {
            code: "const Grafik = lazy(() => import('./grafik'))",
            note: 'Muat komponen berat saat dibutuhkan',
          },
          { code: 'export default memo(Baris)', note: 'Lewati render ulang kalau props sama' },
        ],
      },
      {
        title: 'Form',
        lang: 'tsx',
        rows: [
          {
            code: '<form action={simpan}>',
            note: 'Aksi menerima `FormData`. Isi form direset setelah aksi selesai',
          },
          {
            code: 'const [state, aksi, isPending] = useActionState(fn, awal)',
            note: 'Hasil dan status sebuah aksi form',
          },
          {
            code: 'const { pending } = useFormStatus()',
            note: 'Status kirim dari form induk, dari `react-dom`',
          },
          {
            code: 'const [optimis, tambahOptimis] = useOptimistic(daftar, gabung)',
            note: 'Tampilkan hasil sebelum server menjawab',
          },
          {
            code: '<input value={v} onChange={(e) => setV(e.target.value)} />',
            note: 'Controlled, nilainya dipegang state',
          },
          {
            code: '<input name="email" defaultValue={email} />',
            note: 'Uncontrolled, dibaca lewat `FormData`',
          },
          { code: '<label htmlFor={id}>Email</label>', note: 'Label terhubung ke input lewat id' },
        ],
      },
    ],
  },
  {
    slug: 'nextjs',
    title: 'Next.js App Router',
    group: 'Frontend',
    summary: 'App Router pada Next.js 16. Nama file di folder `app` menentukan perilakunya.',
    sections: [
      {
        title: 'File khusus',
        lang: 'text',
        rows: [
          { code: 'app/page.tsx', note: 'Halaman untuk URL `/`' },
          { code: 'app/blog/[slug]/page.tsx', note: 'Satu halaman untuk setiap slug' },
          {
            code: 'layout.tsx',
            note: 'Kerangka yang membungkus halaman di bawahnya, tidak dirender ulang saat pindah halaman',
          },
          { code: 'loading.tsx', note: 'Tampil otomatis selama halaman memuat' },
          { code: 'error.tsx', note: 'Menangkap error di segmen ini. Wajib Client Component' },
          { code: 'not-found.tsx', note: 'Tampil saat `notFound()` dipanggil' },
          { code: 'route.ts', note: 'Endpoint API. Ekspor fungsi `GET`, `POST`, dan seterusnya' },
          {
            code: 'app/(pemasaran)/tentang/page.tsx',
            note: 'Folder berkurung tidak muncul di URL',
          },
          { code: 'proxy.ts', note: 'Nama baru `middleware.ts` sejak Next.js 16' },
        ],
      },
      {
        title: 'Halaman & data',
        lang: 'tsx',
        rows: [
          {
            code: "export default async function Page({ params }: PageProps<'/blog/[slug]'>) {}",
            note: 'Halaman sebagai Server Component, dengan tipe params yang otomatis',
          },
          {
            code: 'const { slug } = await params',
            note: '`params` berupa Promise sejak Next.js 15',
          },
          { code: 'const { q } = await searchParams', note: 'Query string, juga berupa Promise' },
          {
            code: 'export async function generateStaticParams() {}',
            note: 'Daftar slug yang di-prerender saat build',
          },
          {
            code: 'export async function generateMetadata({ params }) {}',
            note: 'Judul dan deskripsi per halaman',
          },
          { code: 'notFound()', note: 'Tampilkan 404 dan hentikan render, dari `next/navigation`' },
          { code: "redirect('/masuk')", note: 'Alihkan dari server, dari `next/navigation`' },
          {
            code: 'export const revalidate = 60',
            note: 'Bangun ulang paling cepat tiap 60 detik. Berlaku bila Cache Components tidak diaktifkan',
          },
        ],
      },
      {
        title: 'Client & server',
        lang: 'tsx',
        rows: [
          { code: "'use client'", note: 'Baris pertama file yang butuh state atau event' },
          { code: "'use server'", note: 'Menandai Server Function yang bisa dipanggil dari form' },
          {
            code: "revalidatePath('/produk')",
            note: 'Buang cache halaman setelah datanya berubah',
          },
          { code: "import 'server-only'", note: 'Build gagal kalau file ini terimpor ke klien' },
          {
            code: "import { useRouter } from 'next/navigation'",
            note: 'Di App Router, bukan dari `next/router`',
          },
          { code: '<Link href="/produk">Produk</Link>', note: 'Pindah halaman tanpa memuat ulang' },
          {
            code: '<Image src="/foto.jpg" width={640} height={480} alt="Foto produk" />',
            note: 'Gambar dioptimasi. Ukuran wajib supaya layout tidak bergeser',
          },
        ],
      },
      {
        title: 'Perintah',
        lang: 'bash',
        rows: [
          { code: 'npx create-next-app@latest', note: 'Buat project baru' },
          { code: 'npm run dev', note: 'Server development' },
          { code: 'npm run build && npm run start', note: 'Build produksi, lalu jalankan' },
          { code: 'npx next info', note: 'Versi Next.js dan sistem, untuk laporan bug' },
        ],
      },
    ],
  },
  {
    slug: 'state-data',
    title: 'State & Data Fetching',
    group: 'Frontend',
    summary:
      'Zustand untuk state global milik browser, dan TanStack Query untuk data milik server. Keduanya dipakai di bab state management.',
    sections: [
      {
        title: 'Zustand',
        lang: 'tsx',
        rows: [
          {
            code: 'const useKeranjang = create((set) => ({ isi: [], tambah: (p) => set((s) => ({ isi: [...s.isi, p] })) }))',
            note: 'Buat store beserta aksinya',
          },
          {
            code: 'const isi = useKeranjang((s) => s.isi)',
            note: 'Ambil sebagian state. Render ulang hanya saat bagian itu berubah',
          },
          { code: 'const tambah = useKeranjang((s) => s.tambah)', note: 'Ambil aksi' },
          { code: 'set({ isi: [] })', note: 'Digabung dangkal ke state lama' },
          { code: 'useKeranjang.getState().isi', note: 'Baca state di luar komponen' },
          {
            code: "persist(fn, { name: 'keranjang' })",
            note: 'Simpan otomatis ke localStorage, dari `zustand/middleware`',
          },
        ],
      },
      {
        title: 'TanStack Query',
        lang: 'tsx',
        rows: [
          {
            code: "const { data, isPending, error } = useQuery({ queryKey: ['produk', id], queryFn: () => ambilProduk(id) })",
            note: 'Ambil data dengan cache',
          },
          {
            code: "queryKey: ['produk', id]",
            note: 'Key unik. Data diambil ulang saat isinya berubah',
          },
          { code: 'staleTime: 60_000', note: 'Data dianggap segar selama satu menit' },
          { code: 'enabled: Boolean(id)', note: 'Tunda query sampai `id` ada' },
          {
            code: 'const simpan = useMutation({ mutationFn: kirimProduk })',
            note: 'Untuk POST, PUT, dan DELETE',
          },
          {
            code: "queryClient.invalidateQueries({ queryKey: ['produk'] })",
            note: 'Tandai basi lalu ambil ulang',
          },
          {
            code: 'const queryClient = useQueryClient()',
            note: 'Akses client dari dalam komponen',
          },
          {
            code: '<QueryClientProvider client={queryClient}>',
            note: 'Pasang sekali di akar aplikasi',
          },
        ],
      },
      {
        title: 'Memilih tempat state',
        lang: 'tsx',
        rows: [
          { code: 'useState', note: 'Milik satu komponen, misalnya teks yang sedang diketik' },
          {
            code: "useSearchParams().get('kategori')",
            note: 'Di URL, bisa dibagikan dan bertahan saat reload',
          },
          { code: 'useQuery', note: 'Data milik server, lengkap dengan cache dan refetch' },
          { code: 'create', note: 'State global milik browser di Zustand, misalnya keranjang' },
          { code: 'createContext', note: 'Nilai yang jarang berubah, misalnya tema' },
        ],
      },
    ],
  },
  {
    slug: 'tailwind',
    title: 'Tailwind CSS v4',
    group: 'Frontend',
    summary: 'Konfigurasi CSS-first dan utility yang sering lupa.',
    sections: [
      {
        title: 'Setup & token',
        lang: 'css',
        rows: [
          { code: '@import "tailwindcss";', note: 'Menggantikan tiga direktif `@tailwind` di v3' },
          { code: '@theme { --color-brand: #8F5314; }', note: 'Token menjadi utility `bg-brand`' },
          { code: '@theme inline { --color-bg: var(--bg); }', note: 'Token yang ikut tema aktif' },
          {
            code: '@custom-variant dark (&:where(.dark, .dark *));',
            note: 'Dark mode berbasis class',
          },
          { code: '@source "../node_modules/ui";', note: 'Tambah folder yang dipindai class-nya' },
          { code: '@utility tab-4 { tab-size: 4; }', note: 'Buat utility sendiri' },
        ],
      },
      {
        title: 'Layout',
        lang: 'html',
        rows: [
          { code: 'flex items-center justify-center', note: 'Tengah horizontal dan vertikal' },
          { code: 'grid min-h-dvh place-items-center', note: 'Tepat di tengah layar' },
          {
            code: 'grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4',
            note: 'Grid kartu responsif tanpa breakpoint',
          },
          { code: 'mx-auto max-w-prose', note: 'Lebar baca yang nyaman, di tengah' },
          { code: 'size-10', note: 'Lebar dan tinggi sekaligus' },
          { code: 'min-h-dvh', note: 'Tinggi layar yang benar di mobile, beda dengan `h-screen`' },
          { code: 'truncate', note: 'Satu baris dengan elipsis' },
          { code: 'line-clamp-2', note: 'Potong setelah dua baris' },
        ],
      },
      {
        title: 'Responsif & state',
        lang: 'html',
        rows: [
          { code: 'md:grid-cols-2', note: 'Berlaku mulai lebar 48rem ke atas' },
          { code: 'max-md:hidden', note: 'Berlaku di bawah 48rem' },
          { code: 'dark:bg-zinc-900', note: 'Saat tema gelap aktif' },
          { code: 'hover:bg-zinc-100', note: 'Di v4 hanya aktif pada perangkat yang bisa hover' },
          {
            code: '@container / @md:flex-row',
            note: 'Container query, mengikuti lebar induk, bukan layar',
          },
          { code: 'aria-expanded:rotate-180', note: 'Gaya berdasarkan atribut ARIA' },
          { code: 'data-[state=open]:block', note: 'Gaya berdasarkan atribut data' },
          { code: 'not-last:border-b', note: 'Semua kecuali elemen terakhir' },
        ],
      },
      {
        title: 'Utility yang sering lupa',
        lang: 'html',
        rows: [
          { code: 'group / group-hover:underline', note: 'Bereaksi pada hover induk' },
          { code: 'peer / peer-checked:block', note: 'Bereaksi pada state elemen sebelumnya' },
          { code: 'focus-visible:outline-2', note: 'Focus ring hanya untuk keyboard' },
          { code: 'motion-reduce:transition-none', note: 'Hormati `prefers-reduced-motion`' },
          { code: 'sr-only', note: 'Terbaca screen reader, tidak terlihat' },
          { code: 'overflow-x-auto', note: 'Scroll di dalam container-nya sendiri' },
        ],
      },
      {
        title: 'Nilai bebas',
        lang: 'html',
        rows: [
          { code: 'w-[37rem]', note: 'Nilai di luar skala bawaan' },
          { code: 'bg-(--brand)', note: 'Pakai CSS variable, sintaks baru v4' },
          { code: 'grid-cols-[1fr_auto]', note: 'Garis bawah menggantikan spasi' },
          { code: 'mt-0!', note: 'Paksa menang. Di v4 tanda seru ditulis di akhir' },
        ],
      },
    ],
  },

  /* ========================================================== Backend & data */
  {
    slug: 'http',
    title: 'HTTP & curl',
    group: 'Backend & data',
    summary:
      'Method, status code, dan header yang paling sering dipakai, lalu cara menguji endpoint dari terminal.',
    sections: [
      {
        title: 'Method',
        lang: 'text',
        rows: [
          { code: 'GET /produk', note: 'Membaca. Aman diulang dan boleh di-cache' },
          { code: 'POST /produk', note: 'Membuat data baru. Mengulangnya bisa membuat data ganda' },
          { code: 'PUT /produk/42', note: 'Mengganti seluruh data. Hasilnya sama walau diulang' },
          { code: 'PATCH /produk/42', note: 'Mengubah sebagian field' },
          { code: 'DELETE /produk/42', note: 'Menghapus. Aman diulang' },
        ],
      },
      {
        title: 'Status code',
        lang: 'text',
        rows: [
          { code: '200 OK', note: 'Berhasil, ada isi' },
          { code: '201 Created', note: 'Data dibuat. Sertakan header `Location`' },
          { code: '204 No Content', note: 'Berhasil tanpa isi, misalnya setelah menghapus' },
          { code: '301 / 308', note: 'Pindah permanen. 308 mempertahankan method' },
          { code: '304 Not Modified', note: 'Pakai salinan cache karena `ETag` masih sama' },
          { code: '400 Bad Request', note: 'Format request rusak' },
          { code: '401 Unauthorized', note: 'Belum login, atau token tidak valid' },
          { code: '403 Forbidden', note: 'Sudah login, tapi tidak berhak' },
          {
            code: '404 Not Found',
            note: 'Tidak ada, atau sengaja disembunyikan dari yang tidak berhak',
          },
          { code: '409 Conflict', note: 'Bentrok, misalnya email sudah terdaftar' },
          { code: '422 Unprocessable Content', note: 'Formatnya benar, isinya gagal validasi' },
          {
            code: '429 Too Many Requests',
            note: 'Kena rate limit. Kalau ada, header `Retry-After` menyebut kapan boleh mencoba lagi',
          },
          {
            code: '500 Internal Server Error',
            note: 'Bug di server. Jangan kirim stack trace ke klien',
          },
          {
            code: '503 Service Unavailable',
            note: 'Sedang tidak bisa melayani, misalnya overload',
          },
        ],
      },
      {
        title: 'Header',
        lang: 'text',
        rows: [
          { code: 'Content-Type: application/json', note: 'Jenis isi body' },
          { code: 'Authorization: Bearer <token>', note: 'Token akses' },
          {
            code: 'Cache-Control: no-store',
            note: 'Jangan disimpan sama sekali, untuk data pribadi',
          },
          {
            code: 'Cache-Control: public, max-age=31536000, immutable',
            note: 'Aset berversi yang tidak pernah berubah',
          },
          { code: 'ETag: "v42"', note: 'Versi isi. Klien mengirimnya balik lewat `If-None-Match`' },
          { code: 'Location: /produk/42', note: 'Alamat data yang baru dibuat' },
          { code: 'Retry-After: 30', note: 'Coba lagi setelah 30 detik' },
        ],
      },
      {
        title: 'curl',
        lang: 'bash',
        rows: [
          {
            code: 'curl -i http://localhost:3000/api/produk',
            note: 'Tampilkan status dan header respons',
          },
          {
            code: 'curl -X POST http://localhost:3000/api/produk -H \'Content-Type: application/json\' -d \'{"nama":"Kopi"}\'',
            note: 'Kirim JSON',
          },
          {
            code: 'curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/saya',
            note: 'Kirim token dari variabel shell',
          },
          {
            code: 'curl -fsS http://localhost:3000/health',
            note: 'Keluar dengan kode error saat status 4xx atau 5xx, cocok untuk skrip',
          },
          {
            code: "curl -sS -o /dev/null -w '%{http_code}\\n' http://localhost:3000",
            note: 'Tampilkan status code saja',
          },
          { code: 'curl -v https://contoh.id', note: 'Detail koneksi, TLS, dan header' },
          { code: 'curl -L http://contoh.id', note: 'Ikuti redirect' },
          {
            code: 'curl -o berkas.zip https://contoh.id/berkas.zip',
            note: 'Simpan hasilnya ke file',
          },
        ],
      },
    ],
  },
  {
    slug: 'express',
    title: 'Express & Node',
    group: 'Backend & data',
    summary: 'Potongan yang berulang di setiap project Node, untuk Express 5 dan Zod 4.',
    sections: [
      {
        title: 'Express 5',
        lang: 'ts',
        rows: [
          {
            code: "app.use(express.json({ limit: '100kb' }))",
            note: 'Baca body JSON dan batasi ukurannya',
          },
          {
            code: "router.get('/:id', handler)",
            note: 'Route param, dibaca lewat `req.params.id`',
          },
          { code: 'req.query.page', note: 'Query string. Nilainya string atau `undefined`' },
          { code: "app.get('/*splat', handler)", note: 'Wildcard wajib diberi nama di Express 5' },
          {
            code: "app.get('/produk', async (req, res) => { ... })",
            note: 'Error dari handler async diteruskan otomatis ke error handler',
          },
          {
            code: 'app.use((err, req, res, next) => { ... })',
            note: 'Error handler terpusat. Wajib empat parameter',
          },
          { code: 'res.status(201).location(url).json(data)', note: 'Respons pembuatan data' },
          { code: 'res.status(204).end()', note: 'Berhasil tanpa isi' },
          { code: 'app.listen(port)', note: 'Mulai server' },
        ],
      },
      {
        title: 'Middleware & validasi',
        lang: 'ts',
        rows: [
          { code: 'app.use(helmet())', note: 'Header keamanan dasar sekaligus' },
          {
            code: "app.use(cors({ origin: ['https://app.contoh.id'], credentials: true }))",
            note: 'Allow-list origin. Jangan pakai `*` bersama cookie',
          },
          {
            code: 'app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }))',
            note: 'Paling banyak 100 request per 15 menit per IP',
          },
          {
            code: "app.set('trust proxy', 1)",
            note: 'Di belakang nginx, supaya IP klien terbaca benar',
          },
          {
            code: 'const Skema = z.object({ email: z.email(), umur: z.coerce.number().int().min(17) })',
            note: 'Skema validasi Zod 4',
          },
          {
            code: 'const hasil = Skema.safeParse(req.body)',
            note: 'Validasi tanpa melempar error',
          },
          {
            code: 'if (!hasil.success) return res.status(422).json({ errors: hasil.error.issues })',
            note: 'Tolak data yang tidak valid',
          },
          {
            code: '(req, res, next) => { ...; next() }',
            note: 'Middleware sendiri. Panggil `next()` untuk lanjut',
          },
        ],
      },
      {
        title: 'Node & npm',
        lang: 'bash',
        rows: [
          {
            code: 'node --watch app.js',
            note: 'Restart otomatis saat file berubah, tanpa nodemon',
          },
          { code: 'node --env-file=.env app.js', note: 'Muat `.env` tanpa dotenv' },
          { code: 'node --test', note: 'Jalankan test dengan test runner bawaan' },
          { code: 'npm ci', note: 'Instal persis sesuai lockfile, untuk CI dan produksi' },
          { code: 'npm install --save-exact zod', note: 'Pasang versi persis, tanpa `^`' },
          { code: 'npm ls zod', note: 'Versi terpasang dan siapa yang membutuhkannya' },
          { code: 'npm outdated', note: 'Dependency yang punya versi lebih baru' },
          { code: 'npm audit', note: 'Cek kerentanan dependency' },
        ],
      },
    ],
  },
  {
    slug: 'sql',
    title: 'SQL',
    group: 'Backend & data',
    summary:
      'Query PostgreSQL yang paling sering ditulis ulang. Nilai dari pengguna selalu lewat parameter seperti `$1`, tidak pernah dirangkai ke teks query.',
    sections: [
      {
        title: 'Membaca',
        lang: 'sql',
        rows: [
          {
            code: 'SELECT a, b FROM t WHERE x = $1',
            note: 'Sebut kolomnya, dan nilai lewat parameter',
          },
          { code: 'ORDER BY dibuat_pada DESC LIMIT 20', note: 'Urutkan lalu batasi' },
          { code: 'LEFT JOIN c ON c.t_id = t.id', note: 'Pertahankan semua baris tabel kiri' },
          { code: 'WHERE c.id IS NULL', note: 'Setelah LEFT JOIN, cari yang tidak punya pasangan' },
          { code: 'GROUP BY t.id HAVING COUNT(*) > 1', note: 'Saring setelah agregasi' },
          {
            code: "COUNT(*) FILTER (WHERE status = 'selesai')",
            note: 'Hitung bersyarat di dalam satu query',
          },
          { code: "COALESCE(kota, '-')", note: 'Nilai pengganti saat NULL' },
          { code: "WHERE dibuat_pada > now() - interval '7 days'", note: 'Tujuh hari terakhir' },
          {
            code: "WHERE nama ILIKE '%' || $1 || '%'",
            note: 'Cari potongan teks tanpa peduli huruf besar kecil',
          },
          {
            code: 'WHERE id < $1 ORDER BY id DESC LIMIT 20',
            note: 'Keyset pagination dari cursor',
          },
          {
            code: 'WHERE NOT EXISTS (SELECT 1 FROM c WHERE c.t_id = t.id)',
            note: 'Cara lain mencari yang tidak punya pasangan',
          },
        ],
      },
      {
        title: 'Mengubah',
        lang: 'sql',
        rows: [
          { code: 'BEGIN; ... COMMIT;', note: 'Beberapa penulisan sebagai satu kesatuan' },
          { code: 'ROLLBACK;', note: 'Batalkan semua perubahan sejak BEGIN' },
          {
            code: 'INSERT INTO t (a, b) VALUES ($1, $2) RETURNING id',
            note: 'Ambil id baru tanpa query kedua',
          },
          { code: 'INSERT ... ON CONFLICT DO NOTHING', note: 'Abaikan data kembar' },
          {
            code: 'INSERT ... ON CONFLICT (email) DO UPDATE SET nama = EXCLUDED.nama',
            note: 'Upsert, perbarui kalau sudah ada',
          },
          { code: 'UPDATE t SET a = $1 WHERE id = $2', note: 'Jangan pernah lupa WHERE' },
          { code: 'DELETE FROM t WHERE id = $1', note: 'Hapus satu baris' },
        ],
      },
      {
        title: 'Skema',
        lang: 'sql',
        rows: [
          {
            code: 'CREATE TABLE produk (id SERIAL PRIMARY KEY, nama TEXT NOT NULL)',
            note: 'Tabel dengan id otomatis',
          },
          { code: 'email TEXT NOT NULL UNIQUE', note: 'Wajib diisi dan tidak boleh kembar' },
          {
            code: 'harga INT NOT NULL CHECK (harga >= 0)',
            note: 'Aturan yang dijaga database sendiri',
          },
          {
            code: 'pengguna_id INT NOT NULL REFERENCES pengguna (id) ON DELETE CASCADE',
            note: 'Foreign key, ikut terhapus bersama induknya',
          },
          {
            code: 'dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()',
            note: 'Waktu beserta zona waktunya',
          },
          {
            code: 'ALTER TABLE produk ADD COLUMN stok INT NOT NULL DEFAULT 0',
            note: 'Tambah kolom ke tabel yang sudah ada',
          },
          {
            code: 'CREATE INDEX ON pesanan (pengguna_id)',
            note: 'Foreign key tidak otomatis punya index',
          },
          {
            code: 'CREATE INDEX CONCURRENTLY ...',
            note: 'Index tanpa menahan penulisan. Tidak bisa di dalam transaksi',
          },
        ],
      },
      {
        title: 'psql & diagnosa',
        lang: 'text',
        rows: [
          { code: 'psql -h localhost -U app -d toko', note: 'Masuk ke database' },
          { code: '\\dt', note: 'Daftar tabel' },
          { code: '\\d produk', note: 'Struktur satu tabel, termasuk index' },
          { code: '\\x', note: 'Hasil tampil vertikal, enak untuk baris yang lebar' },
          { code: '\\q', note: 'Keluar' },
          { code: 'EXPLAIN ANALYZE SELECT ...', note: 'Rencana eksekusi beserta waktu nyatanya' },
          {
            code: "SELECT pg_size_pretty(pg_total_relation_size('pesanan'))",
            note: 'Ukuran tabel beserta index-nya',
          },
        ],
      },
    ],
  },
  {
    slug: 'laravel',
    title: 'Laravel & Artisan',
    group: 'Backend & data',
    summary:
      'Perintah Artisan dan pola Eloquent untuk Laravel 11 dan 12. Di PHP, `fn` adalah kata kunci resmi untuk arrow function, berbeda dari JavaScript yang memakainya sebagai nama variabel biasa.',
    sections: [
      {
        title: 'Artisan',
        lang: 'bash',
        rows: [
          {
            code: 'php artisan make:model Post -mfsc',
            note: 'Model beserta migration, factory, seeder, dan controller',
          },
          {
            code: 'php artisan make:controller PostController --api',
            note: 'Controller khusus API',
          },
          {
            code: 'php artisan make:request SimpanPostRequest',
            note: 'Form Request untuk validasi',
          },
          {
            code: 'php artisan make:policy PostPolicy --model=Post',
            note: 'Aturan izin per model',
          },
          { code: 'php artisan install:api', note: 'Siapkan `routes/api.php` dan Sanctum' },
          { code: 'php artisan migrate --seed', note: 'Jalankan migrasi lalu seeder' },
          {
            code: 'php artisan migrate:fresh',
            note: 'Hapus semua tabel lalu ulangi. Jangan di produksi',
          },
          { code: 'php artisan route:list', note: 'Lihat semua route terdaftar' },
          { code: 'php artisan tinker', note: 'REPL dengan seluruh aplikasi termuat' },
          { code: 'php artisan queue:work', note: 'Jalankan worker antrean' },
          { code: 'php artisan test --filter=PostTest', note: 'Jalankan sebagian test' },
          { code: 'php artisan optimize', note: 'Cache config, route, dan view untuk produksi' },
        ],
      },
      {
        title: 'Routing & validasi',
        lang: 'php',
        rows: [
          {
            code: "Route::apiResource('posts', PostController::class);",
            note: 'Lima route REST sekaligus',
          },
          {
            code: "Route::middleware('auth:sanctum')->group(function () { ... });",
            note: 'Wajib login untuk semua route di dalamnya',
          },
          {
            code: "$request->validate(['judul' => 'required|string|max:200']);",
            note: 'Validasi cepat di controller',
          },
          {
            code: "'email' => ['required', 'email', Rule::unique('users')->ignore($user)]",
            note: 'Unik, kecuali milik dirinya sendiri',
          },
          {
            code: '$post->update($request->validated());',
            note: 'Hanya field yang lolos validasi',
          },
          {
            code: "Gate::authorize('update', $post);",
            note: 'Cek policy. Otomatis 403 kalau ditolak',
          },
          { code: 'return new PostResource($post);', note: 'Bentuk JSON lewat API Resource' },
          { code: 'abort(404);', note: 'Hentikan dengan status tertentu' },
        ],
      },
      {
        title: 'Eloquent',
        lang: 'php',
        rows: [
          { code: "Post::with('author')->get()", note: 'Eager loading, menghindari N+1' },
          {
            code: "Post::where('slug', $slug)->firstOrFail()",
            note: '404 otomatis kalau tidak ada',
          },
          { code: 'Post::latest()->paginate(15)', note: 'Terbaru dulu, 15 per halaman' },
          {
            code: "Post::query()->when($cari, fn ($q) => $q->where('judul', 'like', \"%{$cari}%\"))",
            note: 'Syarat hanya dipasang kalau `$cari` terisi',
          },
          { code: '$post->comments()->create([...])', note: 'Buat data lewat relasi' },
          { code: "$post->load('comments')", note: 'Muat relasi setelah model diambil' },
          { code: 'DB::transaction(fn () => ...)', note: 'Transaksi' },
          {
            code: 'Model::preventLazyLoading()',
            note: 'Jadikan N+1 sebagai error saat development',
          },
        ],
      },
    ],
  },

  /* ================================================================ Keamanan */
  {
    slug: 'keamanan',
    title: 'Keamanan Web',
    group: 'Keamanan',
    summary:
      'Bentuk yang benar untuk kontrol keamanan yang paling sering salah pasang. Semuanya dijalankan di server, bukan di browser.',
    sections: [
      {
        title: 'Password & token',
        lang: 'ts',
        rows: [
          {
            code: 'await argon2.hash(kataSandi, { type: argon2.argon2id })',
            note: 'Hash password. Jangan MD5 atau SHA biasa',
          },
          { code: 'await argon2.verify(hash, kataSandi)', note: 'Cocokkan password saat login' },
          {
            code: "crypto.randomBytes(32).toString('base64url')",
            note: 'Token acak untuk reset password atau session',
          },
          {
            code: "crypto.createHash('sha256').update(token).digest('hex')",
            note: 'Simpan hash token reset di database, bukan tokennya',
          },
          {
            code: 'crypto.timingSafeEqual(a, b)',
            note: 'Bandingkan rahasia tanpa bocor lewat waktu. Panjangnya harus sama',
          },
        ],
      },
      {
        title: 'Cookie & session',
        lang: 'ts',
        rows: [
          {
            code: "res.cookie('sid', id, { httpOnly: true, secure: true, sameSite: 'lax' })",
            note: 'Cookie session yang tidak bisa dibaca JavaScript',
          },
          { code: "sameSite: 'strict'", note: 'Tidak ikut terkirim dari situs lain sama sekali' },
          {
            code: 'maxAge: 7 * 24 * 60 * 60 * 1000',
            note: 'Umur cookie dalam milidetik, di sini 7 hari',
          },
          {
            code: 'req.session.regenerate(cb)',
            note: 'Ganti session id setelah login untuk mencegah session fixation',
          },
          { code: "res.clearCookie('sid')", note: 'Hapus cookie saat logout' },
        ],
      },
      {
        title: 'Header keamanan',
        lang: 'text',
        rows: [
          {
            code: "Content-Security-Policy: default-src 'self'",
            note: 'Hanya muat skrip dan aset dari origin sendiri',
          },
          {
            code: "Content-Security-Policy: frame-ancestors 'none'",
            note: 'Halaman tidak boleh dimuat di iframe, mencegah clickjacking',
          },
          {
            code: 'Strict-Transport-Security: max-age=63072000; includeSubDomains',
            note: 'Paksa HTTPS selama dua tahun',
          },
          { code: 'X-Content-Type-Options: nosniff', note: 'Browser tidak menebak jenis file' },
          {
            code: 'Referrer-Policy: strict-origin-when-cross-origin',
            note: 'Path lengkap tidak bocor ke situs lain',
          },
        ],
      },
      {
        title: 'Input & output',
        lang: 'ts',
        rows: [
          {
            code: "db.query('SELECT nama FROM t WHERE id = $1', [id])",
            note: 'Parameter, bukan template string. Menutup SQL injection',
          },
          {
            code: 'Skema.parse(req.body)',
            note: 'Validasi di server dengan allow-list bentuk data',
          },
          {
            code: 'el.textContent = input',
            note: 'Tampilkan data pengguna sebagai teks, bukan HTML',
          },
          {
            code: 'new URL(tujuan, location.origin).origin === location.origin',
            note: 'Cegah open redirect, hanya alihkan ke origin sendiri',
          },
          { code: 'npm audit --omit=dev', note: 'Kerentanan di dependency produksi' },
          {
            code: "git log -p -S 'API_KEY'",
            note: 'Cari rahasia yang pernah ter-commit, lalu rotasi rahasianya',
          },
        ],
      },
    ],
  },

  /* ================================================ Deployment & operasional */
  {
    slug: 'git',
    title: 'Git',
    group: 'Deployment & operasional',
    summary: 'Perintah harian, penyelamat saat salah langkah, dan rilis dengan tag.',
    sections: [
      {
        title: 'Harian',
        lang: 'bash',
        rows: [
          { code: 'git status', note: 'Selalu cek sebelum melakukan apa pun' },
          { code: 'git add <file>', note: 'Per file, bukan `git add .`' },
          { code: 'git diff --staged', note: 'Lihat persis apa yang akan di-commit' },
          {
            code: 'git commit -m "feat: tambah filter produk"',
            note: 'Awalan `feat`, `fix`, atau `docs` mengikuti Conventional Commits',
          },
          { code: 'git log --oneline --graph -20', note: 'Riwayat ringkas' },
          { code: 'git pull --rebase', note: 'Ambil perubahan tanpa commit merge tambahan' },
          {
            code: 'git push -u origin fitur/x',
            note: 'Push branch baru sekaligus menghubungkannya',
          },
        ],
      },
      {
        title: 'Branch & gabung',
        lang: 'bash',
        rows: [
          { code: 'git switch -c fitur/x', note: 'Buat dan pindah ke branch baru' },
          { code: 'git switch main', note: 'Pindah branch' },
          { code: 'git switch -', note: 'Kembali ke branch sebelumnya' },
          {
            code: 'git merge --no-ff fitur/x',
            note: 'Gabung dengan commit merge, riwayat fitur tetap terlihat',
          },
          { code: 'git rebase main', note: 'Pindahkan commit branch ini ke atas main terbaru' },
          { code: 'git branch -d fitur/x', note: 'Hapus branch yang sudah digabung' },
          { code: 'git fetch --prune', note: 'Buang referensi branch remote yang sudah dihapus' },
          {
            code: 'git stash push -m "setengah jadi"',
            note: 'Simpan sementara perubahan yang belum di-commit',
          },
          { code: 'git stash pop', note: 'Kembalikan simpanan terakhir' },
        ],
      },
      {
        title: 'Saat salah langkah',
        lang: 'bash',
        rows: [
          { code: 'git restore <file>', note: 'Buang perubahan yang belum di-stage' },
          { code: 'git restore --staged <file>', note: 'Batalkan stage, isi file tetap' },
          { code: 'git commit --amend', note: 'Perbaiki commit terakhir yang belum di-push' },
          {
            code: 'git reset --soft HEAD~1',
            note: 'Batalkan commit terakhir, perubahannya tetap di stage',
          },
          {
            code: 'git revert <hash>',
            note: 'Batalkan commit dengan commit baru. Aman untuk branch bersama',
          },
          {
            code: 'git reflog',
            note: 'Jaring pengaman terakhir. Hampir semua bisa dipulihkan dari sini',
          },
          { code: 'git cherry-pick <hash>', note: 'Salin satu commit ke branch ini' },
          { code: 'git bisect start', note: 'Cari commit penyebab bug dengan membelah riwayat' },
        ],
      },
      {
        title: 'Rilis & tag',
        lang: 'bash',
        rows: [
          {
            code: 'git tag -a v2.0.0 -m "Rilis 2.0.0"',
            note: 'Tag beranotasi, menyimpan pembuat dan tanggal',
          },
          { code: 'git push origin v2.0.0', note: 'Tag tidak ikut terkirim tanpa diminta' },
          { code: 'git push --follow-tags', note: 'Kirim commit beserta tag beranotasinya' },
          { code: 'git tag -l "v2.*"', note: 'Daftar tag yang cocok' },
          { code: 'git describe --tags', note: 'Tag terdekat dari commit sekarang' },
          {
            code: 'git log v1.0.0..HEAD --oneline',
            note: 'Commit sejak rilis terakhir, bahan untuk changelog',
          },
        ],
      },
    ],
  },
  {
    slug: 'docker',
    title: 'Docker',
    group: 'Deployment & operasional',
    summary:
      'Perintah harian, Dockerfile multi-stage untuk Node, dan Compose untuk menjalankan beberapa service sekaligus.',
    sections: [
      {
        title: 'Perintah',
        lang: 'bash',
        rows: [
          { code: 'docker build -t app:1.0 .', note: 'Bangun image dari Dockerfile di folder ini' },
          {
            code: 'docker run --rm -p 3000:3000 --env-file .env app:1.0',
            note: 'Jalankan container. Port kiri milik host, kanan milik container',
          },
          { code: 'docker ps', note: 'Container yang sedang berjalan' },
          { code: 'docker logs -f <container>', note: 'Ikuti log container' },
          { code: 'docker exec -it <container> sh', note: 'Masuk ke dalam container' },
          { code: 'docker image ls', note: 'Lihat ukuran image' },
          { code: 'docker system prune -f', note: 'Bersihkan sisa yang tidak terpakai' },
        ],
      },
      {
        title: 'Compose',
        lang: 'bash',
        rows: [
          { code: 'docker compose up -d --build', note: 'Bangun lalu jalankan di latar belakang' },
          { code: 'docker compose logs -f app', note: 'Ikuti log satu service' },
          { code: 'docker compose exec app sh', note: 'Masuk ke container sebuah service' },
          { code: 'docker compose ps', note: 'Status semua service' },
          { code: 'docker compose down', note: 'Hentikan dan hapus container. Volume tetap ada' },
          { code: 'docker compose down -v', note: 'Ikut hapus volume. Data database hilang' },
        ],
      },
      {
        title: 'Dockerfile',
        lang: 'text',
        rows: [
          { code: 'FROM node:22-alpine AS build', note: 'Stage build terpisah' },
          { code: 'WORKDIR /app', note: 'Folder kerja di dalam image' },
          {
            code: 'COPY package*.json ./',
            note: 'Salin manifest dulu, supaya cache instalasi terpakai ulang',
          },
          { code: 'RUN npm ci', note: 'Instal persis sesuai lockfile' },
          { code: 'COPY . .', note: 'Baru salin sisa kode' },
          { code: 'FROM node:22-alpine AS runtime', note: 'Stage akhir tanpa alat build' },
          {
            code: 'COPY --from=build /app/dist ./dist',
            note: 'Ambil hasil build dari stage sebelumnya',
          },
          { code: 'USER node', note: 'Jalankan sebagai user biasa, bukan root' },
          {
            code: 'HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1',
            note: 'Container yang bisa dipantau kesehatannya',
          },
          {
            code: 'CMD ["node", "dist/server.js"]',
            note: 'Bentuk exec, supaya sinyal berhenti sampai ke Node',
          },
        ],
      },
      {
        title: 'compose.yaml',
        lang: 'yaml',
        rows: [
          { code: 'ports: ["3000:3000"]', note: 'Buka port host ke container' },
          { code: 'env_file: .env', note: 'Muat environment variable dari file' },
          {
            code: 'depends_on: { db: { condition: service_healthy } }',
            note: 'Tunggu database sehat dulu',
          },
          {
            code: 'healthcheck: { test: ["CMD", "pg_isready", "-U", "app"], interval: 5s }',
            note: 'Cara Compose tahu service sudah siap',
          },
          {
            code: 'volumes: ["pgdata:/var/lib/postgresql/data"]',
            note: 'Data database bertahan walau container dihapus',
          },
          {
            code: 'restart: unless-stopped',
            note: 'Nyalakan ulang otomatis, kecuali dihentikan manual',
          },
        ],
      },
      {
        title: 'Isi .dockerignore',
        lang: 'text',
        rows: [
          { code: 'node_modules', note: 'Tidak ikut dikirim ke proses build' },
          { code: '.env', note: 'Rahasia tidak boleh masuk ke image' },
          { code: '.git', note: 'Riwayat git tidak dibutuhkan image' },
        ],
      },
    ],
  },
  {
    slug: 'cicd',
    title: 'CI/CD GitHub Actions',
    group: 'Deployment & operasional',
    summary:
      'Potongan workflow di `.github/workflows/`. Versi action mengikuti materi, yaitu `checkout@v4` dan `setup-node@v4`.',
    sections: [
      {
        title: 'Pemicu',
        lang: 'yaml',
        rows: [
          { code: 'on: [push, pull_request]', note: 'Jalan di setiap push dan pull request' },
          { code: 'on: { push: { branches: [main] } }', note: 'Hanya saat push ke main' },
          { code: 'on: { push: { tags: ["v*"] } }', note: 'Saat tag rilis dikirim' },
          { code: 'on: { workflow_dispatch: {} }', note: 'Tombol jalankan manual di tab Actions' },
          {
            code: 'concurrency: { group: "${{ github.workflow }}-${{ github.ref }}", cancel-in-progress: true }',
            note: 'Batalkan run lama di branch yang sama',
          },
        ],
      },
      {
        title: 'Job & langkah',
        lang: 'yaml',
        rows: [
          { code: 'runs-on: ubuntu-latest', note: 'Mesin yang menjalankan job' },
          { code: '- uses: actions/checkout@v4', note: 'Ambil kode repo' },
          {
            code: '- uses: actions/setup-node@v4\n  with: { node-version: 22, cache: npm }',
            note: 'Pasang Node beserta cache npm',
          },
          { code: '- run: npm ci', note: 'Instal sesuai lockfile' },
          { code: '- run: npm test', note: 'Job gagal kalau perintahnya gagal' },
          { code: 'needs: test', note: 'Tunggu job `test` lulus dulu' },
          { code: "if: github.ref == 'refs/heads/main'", note: 'Jalan hanya di main' },
          {
            code: 'strategy: { matrix: { node: [20, 22] } }',
            note: 'Jalankan job yang sama untuk beberapa versi',
          },
          { code: 'timeout-minutes: 15', note: 'Hentikan job yang macet' },
        ],
      },
      {
        title: 'Rahasia & izin',
        lang: 'yaml',
        rows: [
          { code: 'permissions: { contents: read }', note: 'Izin token sekecil mungkin' },
          {
            code: '${{ secrets.DEPLOY_TOKEN }}',
            note: 'Rahasia dari pengaturan repo, disamarkan di log',
          },
          { code: '${{ vars.API_URL }}', note: 'Variabel yang bukan rahasia' },
          {
            code: 'environment: production',
            note: 'Bisa diberi reviewer wajib sebelum deploy berjalan',
          },
          {
            code: 'env: { NODE_ENV: production }',
            note: 'Environment variable untuk semua langkah',
          },
        ],
      },
    ],
  },
  {
    slug: 'server',
    title: 'Server & Operasional',
    group: 'Deployment & operasional',
    summary:
      'Perintah di server Linux, dari SSH sampai pm2 dan nginx. Alamat `203.0.113.10` hanyalah contoh, ganti dengan alamat servermu.',
    sections: [
      {
        title: 'SSH & file',
        lang: 'bash',
        rows: [
          { code: 'ssh deploy@203.0.113.10', note: 'Masuk ke server sebagai user `deploy`' },
          {
            code: 'ssh-keygen -t ed25519 -C "email@contoh.id"',
            note: 'Buat pasangan kunci SSH',
          },
          { code: 'ssh-copy-id deploy@203.0.113.10', note: 'Pasang kunci publik di server' },
          { code: 'scp .env deploy@203.0.113.10:/srv/app/', note: 'Salin satu file ke server' },
          {
            code: 'rsync -az --delete dist/ deploy@203.0.113.10:/srv/app/dist/',
            note: 'Samakan isi folder, hanya yang berubah yang dikirim',
          },
        ],
      },
      {
        title: 'Proses',
        lang: 'bash',
        rows: [
          {
            code: 'pm2 start ecosystem.config.js --env production',
            note: 'Jalankan aplikasi dari file konfigurasi',
          },
          { code: 'pm2 reload api', note: 'Restart tanpa downtime' },
          { code: 'pm2 logs api --lines 50', note: 'Lima puluh baris log terakhir' },
          { code: 'pm2 status', note: 'Semua proses beserta pemakaian memorinya' },
          { code: 'pm2 save && pm2 startup', note: 'Jalan otomatis lagi setelah server reboot' },
          { code: 'sudo systemctl status nginx', note: 'Status sebuah service' },
          {
            code: 'sudo systemctl reload nginx',
            note: 'Muat ulang konfigurasi tanpa memutus koneksi',
          },
          { code: 'journalctl -u nginx -f', note: 'Ikuti log service systemd' },
        ],
      },
      {
        title: 'nginx',
        lang: 'text',
        rows: [
          {
            code: 'location / { proxy_pass http://127.0.0.1:3000; }',
            note: 'Teruskan request ke aplikasi Node',
          },
          { code: 'proxy_set_header Host $host;', note: 'Teruskan nama domain asli' },
          {
            code: 'proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;',
            note: 'Teruskan IP klien yang asli',
          },
          {
            code: 'proxy_set_header X-Forwarded-Proto $scheme;',
            note: 'Beri tahu aplikasi bahwa klien memakai HTTPS',
          },
          { code: 'client_max_body_size 10m;', note: 'Batas ukuran upload' },
          { code: 'sudo nginx -t', note: 'Cek konfigurasi sebelum reload' },
          {
            code: 'sudo certbot --nginx -d contoh.id',
            note: "Sertifikat HTTPS gratis dari Let's Encrypt",
          },
        ],
      },
      {
        title: 'Diagnosa',
        lang: 'bash',
        rows: [
          { code: 'ss -tlnp', note: 'Port yang sedang didengarkan beserta prosesnya' },
          { code: 'lsof -i :3000', note: 'Proses yang memakai port 3000' },
          { code: 'tail -f /var/log/nginx/error.log', note: 'Ikuti log error nginx' },
          { code: 'df -h', note: 'Sisa ruang disk' },
          { code: 'free -h', note: 'Pemakaian memori' },
          { code: 'du -sh * | sort -h', note: 'Folder mana yang paling besar' },
          { code: 'top', note: 'Proses yang paling berat. Tekan `q` untuk keluar' },
        ],
      },
    ],
  },

  /* ========================================================= Arsitektur & AI */
  {
    slug: 'system-design',
    title: 'System Design',
    group: 'Arsitektur & AI',
    summary:
      'Angka dan rumus untuk estimasi cepat, sama dengan yang dipakai di materi. Yang penting urutan besarnya, bukan nilai persisnya.',
    sections: [
      {
        title: 'Angka latensi',
        lang: 'text',
        rows: [
          {
            code: 'baca memori utama        100 ns',
            note: 'Titik acuan, sekitar 200 kali cache L1',
          },
          { code: 'baca 4 KB acak dari SSD  150 us', note: 'Sekitar 1.500 kali memori' },
          { code: 'pulang pergi satu pusat data  500 us', note: 'Sekitar 5.000 kali memori' },
          {
            code: 'baca 1 MB berurutan dari SSD  1 ms',
            note: 'Membaca berurutan jauh lebih murah',
          },
          { code: 'cari posisi di disk berputar  10 ms', note: 'Sekitar 100.000 kali memori' },
          { code: 'pulang pergi antar benua  150 ms', note: 'Sekitar 1,5 juta kali memori' },
          {
            code: 'tulis 1 KB + fsync ke SSD  1,24 ms',
            note: 'Diukur di materi. Alasan menulis ke database terasa mahal',
          },
          {
            code: 'satu panggilan HTTP ke internet  ~70 ms',
            note: 'Sepuluh panggilan berurutan sudah sekitar 700 ms',
          },
        ],
      },
      {
        title: 'Estimasi kapasitas',
        lang: 'text',
        rows: [
          {
            code: 'QPS rata-rata = DAU x aksi per pengguna per hari / 86.400',
            note: 'Satu hari ada 86.400 detik',
          },
          {
            code: 'QPS puncak = QPS rata-rata x faktor puncak (2 sampai 5)',
            note: 'Faktor puncak tergantung pola pemakaian',
          },
          {
            code: '1 juta request per hari = ~12 QPS',
            note: 'Patokan cepat, biasanya jauh lebih kecil dari dugaan',
          },
          {
            code: 'penyimpanan per hari = data baru per hari x ukuran satu baris',
            note: 'Kalikan 365, lalu kalikan lama penyimpanan dalam tahun',
          },
          {
            code: 'bandwidth = QPS x ukuran respons',
            note: 'Contohnya 100 QPS x 50 KB = 5 MB per detik',
          },
          {
            code: 'jumlah mesin = QPS puncak / kapasitas per mesin, lalu x 2',
            note: 'Dua kali lipat sebagai cadangan',
          },
        ],
      },
      {
        title: 'Satuan',
        lang: 'text',
        rows: [
          { code: '2^10 = ~1 ribu     KB', note: 'Kilo' },
          { code: '2^20 = ~1 juta     MB', note: 'Mega' },
          { code: '2^30 = ~1 miliar   GB', note: 'Giga' },
          { code: '2^40 = ~1 triliun  TB', note: 'Tera' },
          { code: '1 hari  = 86.400 detik', note: 'Pembagi QPS' },
          { code: '1 tahun = ~31,5 juta detik', note: 'Sekitar 3,15 x 10^7' },
        ],
      },
      {
        title: 'Availability',
        lang: 'text',
        rows: [
          {
            code: '99%      87,6 jam/tahun   438,0 menit/bulan',
            note: 'Waktu mati yang masih diizinkan',
          },
          {
            code: '99,9%    8,8 jam/tahun    43,8 menit/bulan',
            note: 'Masih sempat ditangani manusia',
          },
          { code: '99,95%   4,4 jam/tahun    21,9 menit/bulan', note: 'Di antara keduanya' },
          {
            code: '99,99%   0,9 jam/tahun    4,4 menit/bulan',
            note: 'Pemulihan harus otomatis',
          },
          {
            code: '99,999%  0,1 jam/tahun    0,4 menit/bulan',
            note: 'Mahal dan jarang benar-benar dibutuhkan',
          },
          {
            code: 'A lalu B berurutan = A x B',
            note: 'Dua layanan 99,9% yang wajib hidup bersama hanya mencapai 99,8%',
          },
        ],
      },
    ],
  },
  {
    slug: 'arsitektur',
    title: 'Arsitektur',
    group: 'Arsitektur & AI',
    summary:
      'Template ADR, tingkat diagram C4, dan cara menegakkan batas modul. Bentuknya mengikuti bab Architecture Design.',
    sections: [
      {
        title: 'Template ADR',
        lang: 'text',
        rows: [
          {
            code: 'docs/adr/0007-kolom-penghitung.md',
            note: 'Satu file untuk setiap keputusan, bernomor urut',
          },
          { code: '# ADR 0007: Judul keputusan', note: 'Judul berupa keputusan, bukan topik' },
          {
            code: 'Status  : Diterima',
            note: 'Diusulkan, Diterima, atau Digantikan oleh ADR lain',
          },
          { code: '## Konteks', note: 'Masalahnya, beserta angka yang mendorong keputusan' },
          { code: '## Keputusan', note: 'Apa yang dipilih' },
          {
            code: '## Alternatif yang ditolak',
            note: 'Bagian yang paling dicari pembaca berikutnya',
          },
          { code: '## Konsekuensi', note: 'Harga yang dibayar, termasuk yang buruk' },
        ],
      },
      {
        title: 'Tingkat diagram C4',
        lang: 'text',
        rows: [
          {
            code: 'Level 1  System Context',
            note: 'Sistem sebagai satu kotak, beserta pengguna dan sistem lain',
          },
          {
            code: 'Level 2  Container',
            note: 'Aplikasi dan penyimpanan data yang berjalan sendiri. Bukan container Docker',
          },
          { code: 'Level 3  Component', note: 'Bagian besar di dalam satu container' },
          { code: 'Level 4  Code', note: 'Class dan fungsi. Jarang perlu digambar' },
        ],
      },
      {
        title: 'Batas modul',
        lang: 'ts',
        rows: [
          { code: 'src/pesanan/index.ts', note: 'Satu pintu masuk resmi untuk setiap modul' },
          {
            code: "import { buatPesanan } from '@/pesanan'",
            note: 'Impor lewat pintu masuk, bukan file di dalamnya',
          },
          {
            code: "export type { Pesanan } from './tipe'",
            note: 'Tipe publik juga lewat pintu masuk',
          },
          {
            code: "'no-restricted-imports': ['error', { patterns: [...] }]",
            note: 'Pelanggaran batas modul gagal di CI',
          },
        ],
      },
    ],
  },
  {
    slug: 'claude-code',
    title: 'Claude Code & Codex',
    group: 'Arsitektur & AI',
    summary:
      'Perintah Claude Code dan Codex CLI yang dipakai di bab Prompt Engineering. Flag Claude Code diperiksa terhadap versi 2.1.',
    sections: [
      {
        title: 'Claude Code di terminal',
        lang: 'bash',
        rows: [
          { code: 'claude', note: 'Mulai sesi interaktif di folder project' },
          {
            code: 'claude -p "jelaskan fungsi ini"',
            note: 'Sekali jalan tanpa sesi, cocok untuk skrip dan CI',
          },
          { code: 'claude -c', note: 'Lanjutkan percakapan terakhir di folder ini' },
          { code: 'claude --resume', note: 'Pilih percakapan lama untuk dilanjutkan' },
          {
            code: 'claude --permission-mode plan',
            note: 'Mulai di plan mode, hanya membaca sampai rencananya disetujui',
          },
          { code: 'claude --model <nama>', note: 'Pilih model untuk sesi ini' },
          { code: 'claude doctor', note: 'Periksa kesehatan instalasi' },
        ],
      },
      {
        title: 'Di dalam sesi',
        lang: 'text',
        rows: [
          { code: '/init', note: 'Buat `CLAUDE.md` dari isi codebase' },
          { code: '/memory', note: 'Sunting `CLAUDE.md` dan pengaturan memori' },
          { code: '/context', note: 'Lihat pemakaian context window' },
          { code: '/model', note: 'Ganti model dan kedalaman penalaran' },
          { code: '/permissions', note: 'Atur alat mana yang diizinkan dan mana yang ditolak' },
          {
            code: '/clear',
            note: 'Mulai sesi baru dengan context kosong. Sesi lama tetap bisa dibuka dengan `/resume`',
          },
          { code: '/compact', note: 'Ringkas percakapan supaya context lega' },
          { code: 'Shift+Tab', note: 'Ganti mode izin, termasuk plan mode' },
          { code: 'Esc', note: 'Hentikan Claude di tengah jalan' },
          { code: '@src/app/page.tsx', note: 'Sertakan file ke dalam prompt' },
        ],
      },
      {
        title: 'File konfigurasi',
        lang: 'text',
        rows: [
          { code: 'CLAUDE.md', note: 'Instruksi project, dibaca di awal setiap sesi' },
          { code: '~/.claude/CLAUDE.md', note: 'Instruksi pribadi untuk semua project' },
          { code: '.claude/settings.json', note: 'Izin, hook, dan pengaturan project' },
          {
            code: '.claude/skills/<nama>/SKILL.md',
            note: 'Skill yang dimuat saat tugasnya cocok',
          },
          { code: '@AGENTS.md', note: 'Tulis di `CLAUDE.md` supaya `AGENTS.md` ikut dimuat' },
        ],
      },
      {
        title: 'Codex CLI',
        lang: 'bash',
        rows: [
          { code: 'codex', note: 'Mulai sesi interaktif' },
          {
            code: 'codex exec "jalankan test dan laporkan yang gagal"',
            note: 'Sekali jalan tanpa sesi',
          },
          { code: 'codex resume', note: 'Lanjutkan percakapan lama' },
          { code: 'codex --search', note: 'Izinkan pencarian web' },
          { code: 'codex --image tangkapan-layar.png', note: 'Sertakan gambar ke dalam prompt' },
          {
            code: 'AGENTS.md',
            note: 'Instruksi project yang dibaca Codex dan banyak alat lain',
          },
        ],
      },
    ],
  },
  /* ============================================================ Testing & QA */
  {
    slug: 'playwright',
    title: 'Playwright',
    group: 'Testing & QA',
    summary:
      'Perintah dan API yang dipakai di QA Automation, untuk Playwright 1.64.0 dengan TypeScript. Locator mengikuti teks yang dilihat pengguna, dan setiap assertion yang membaca halaman diawali `await`.',
    sections: [
      {
        title: 'Menjalankan',
        lang: 'bash',
        rows: [
          { code: 'npx playwright test', note: 'Semua test sesuai `playwright.config.ts`' },
          { code: 'npx playwright test tests/daftar.spec.ts', note: 'Satu file saja' },
          { code: 'npx playwright test -g "umur 17"', note: 'Test yang namanya cocok dengan pola' },
          { code: 'npx playwright test --grep @regresi', note: 'Test yang berlabel tag itu' },
          { code: 'npx playwright test --headed', note: 'Tampilkan browser selama test berjalan' },
          {
            code: 'npx playwright test --ui',
            note: 'Mode interaktif untuk menulis dan menelusuri test',
          },
          {
            code: 'npx playwright test --last-failed',
            note: 'Hanya test yang gagal di putaran terakhir',
          },
          {
            code: 'npx playwright test --repeat-each=5',
            note: 'Ulangi setiap test, cara membuktikan flaky test',
          },
          {
            code: 'npx playwright test --workers=1',
            note: 'Satu proses, test berjalan satu per satu',
          },
          { code: 'npx playwright test --no-deps', note: 'Lewati setup project' },
          {
            code: 'CI=true npx playwright test',
            note: 'Tirukan pengaturan CI di komputer sendiri',
          },
        ],
      },
      {
        title: 'Laporan dan trace',
        lang: 'bash',
        rows: [
          { code: 'npx playwright show-report', note: 'Buka laporan HTML terakhir' },
          {
            code: 'npx playwright show-report laporan-playwright.zip',
            note: 'Buka laporan dari artifact CI tanpa diekstrak',
          },
          {
            code: 'npx playwright show-trace trace.zip',
            note: 'Buka rekaman satu test di Trace Viewer',
          },
          {
            code: 'npx playwright test --trace=retain-on-first-failure',
            note: 'Simpan rekaman percobaan pertama yang gagal, untuk menyelidiki flaky test',
          },
          { code: 'npx playwright test --reporter=dot', note: 'Satu karakter per percobaan test' },
          {
            code: 'npx playwright test -u',
            note: 'Perbarui baseline screenshot yang berubah, setelah diff-nya diperiksa',
          },
        ],
      },
      {
        title: 'Locator dan aksi',
        lang: 'ts',
        rows: [
          {
            code: "page.getByRole('button', { name: 'Daftar' })",
            note: 'Elemen lewat peran dan accessible name',
          },
          { code: "page.getByLabel('Email')", note: 'Kolom lewat teks label' },
          { code: "page.getByPlaceholder('Cari judul buku')", note: 'Kolom lewat placeholder' },
          { code: "page.getByText('Pesan sekarang')", note: 'Elemen lewat teksnya' },
          {
            code: "page.locator('section').filter({ has: page.getByRole('heading', { name: 'Masuk' }) })",
            note: 'Persempit ke satu bagian halaman, obat strict mode violation',
          },
          {
            code: "page.getByRole('listitem').filter({ hasText: 'Atlas Nusantara' })",
            note: 'Baris yang memuat teks tertentu',
          },
          { code: "await page.goto('/')", note: 'Buka halaman relatif terhadap `baseURL`' },
          { code: "await locator.fill('Rina')", note: 'Isi kolom setelah kolomnya siap' },
          { code: 'await locator.click()', note: 'Klik setelah elemen terlihat, diam, dan aktif' },
        ],
      },
      {
        title: 'Assertion',
        lang: 'ts',
        rows: [
          {
            code: "await expect(locator).toHaveText('Masuk sebagai Ayu')",
            note: 'Teks persis, diulang sampai cocok atau 5 detik habis',
          },
          { code: "await expect(locator).toContainText('Stok habis')", note: 'Memuat teks itu' },
          {
            code: 'await expect(locator).toHaveCount(0)',
            note: 'Jumlah elemen. Nol berarti tidak ada',
          },
          {
            code: "await expect(input).toHaveJSProperty('validationMessage', pesan)",
            note: 'Pesan validasi bawaan browser',
          },
          { code: "await expect(page).toHaveTitle('Kedai Buku')", note: 'Judul halaman' },
          {
            code: "await expect(katalog).toHaveScreenshot('katalog.png')",
            note: 'Bandingkan dengan baseline di folder `-snapshots`',
          },
          {
            code: 'expect(res.status(), await res.text()).toBe(201)',
            note: 'Jawaban server ikut tercetak saat gagal',
          },
          {
            code: 'expect(data).toMatchObject({ ongkir: 0 })',
            note: 'Hanya property yang disebut yang diperiksa',
          },
          { code: 'expect.any(Number)', note: 'Cocok dengan angka apa pun di dalam `toEqual`' },
        ],
      },
      {
        title: 'Struktur test',
        lang: 'ts',
        rows: [
          {
            code: "test.describe('di layar ponsel', () => {})",
            note: 'Kelompok test di satu file',
          },
          {
            code: "test.fail(true, 'B4, belum diperbaiki sampai 1.5.1')",
            note: 'Bug yang ditunda. Jadi merah begitu bug-nya diperbaiki',
          },
          {
            code: "test('R-02', { tag: '@regresi' }, async ({ request }) => {})",
            note: 'Tag untuk `--grep`',
          },
          {
            code: 'test.extend<{ kedai: KedaiBuku }>({ kedai: async ({ page }, use) => {} })',
            note: 'Fixture sendiri. Kode sesudah `await use()` menjadi teardown',
          },
          {
            code: "await page.route('**/api/buku', (route) => route.fulfill({ json: [] }))",
            note: 'Jawaban palsu untuk permintaan halaman',
          },
          { code: "await request.get('/api/versi')", note: 'Panggil API tanpa browser' },
          {
            code: "page.on('pageerror', (err) => galat.push(err.message))",
            note: 'Kumpulkan error yang dilempar aplikasi',
          },
          {
            code: "await page.addInitScript((t) => sessionStorage.setItem('token', t), token)",
            note: 'Isi sessionStorage sebelum halaman dimuat, karena storageState tidak menyimpannya',
          },
        ],
      },
      {
        title: 'Konfigurasi untuk CI',
        lang: 'ts',
        rows: [
          { code: 'retries: process.env.CI ? 2 : 0', note: 'Retry hanya di CI' },
          {
            code: 'workers: process.env.CI ? 1 : undefined',
            note: 'Satu worker di CI, data bersama tidak bentrok',
          },
          { code: 'forbidOnly: !!process.env.CI', note: 'Tolak `test.only` yang tertinggal' },
          {
            code: 'failOnFlakyTests: !!process.env.CI',
            note: 'Flaky test menggagalkan putaran CI',
          },
          {
            code: 'ignoreSnapshots: !process.env.CI',
            note: 'Screenshot hanya dibandingkan di lingkungan tempat baseline dibuat',
          },
          {
            code: "trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure'",
            note: 'Rekaman yang disimpan di CI dan di komputer sendiri',
          },
          {
            code: "webServer: { command: 'node kedai.mjs --ulang', cwd: 'aplikasi', url, reuseExistingServer: !process.env.CI }",
            note: 'Aplikasi baru untuk setiap putaran CI',
          },
          {
            code: "reporter: [['dot'], ['github'], ['html', { open: 'never' }]]",
            note: 'Log pendek, annotation, dan laporan HTML sekaligus',
          },
        ],
      },
      {
        title: 'GitHub Actions',
        lang: 'yaml',
        rows: [
          {
            code: 'container:\n  image: mcr.microsoft.com/playwright:v1.64.0-noble\n  options: --user 1001',
            note: 'Job di image resmi. Tag-nya harus sama dengan versi Playwright',
          },
          { code: '- run: npm ci', note: 'Pasang dependency persis sesuai lockfile' },
          { code: '- run: npm run e2e', note: 'Jalankan suite, `CI` sudah bernilai `true`' },
          {
            code: '- uses: actions/upload-artifact@v7\n  if: ${{ !cancelled() }}\n  with: { name: laporan-playwright, path: playwright-report/ }',
            note: 'Unggah laporan walaupun test gagal',
          },
          { code: 'retention-days: 14', note: 'Masa simpan artifact sebelum dihapus' },
        ],
      },
    ],
  },
  {
    slug: 'cypress',
    title: 'Cypress',
    group: 'Testing & QA',
    summary:
      'Perintah dan API Cypress 16.1.1 dengan TypeScript. Command diantrekan tanpa `await`, query dan `.should` diulang, sedangkan `.then` dijalankan sekali.',
    sections: [
      {
        title: 'Memasang dan menjalankan',
        lang: 'bash',
        rows: [
          {
            code: 'npm install --save-dev --save-exact cypress@16.1.1 typescript@6.0.3',
            note: 'Versi persis. Binary sekitar 250 MB ikut diunduh',
          },
          {
            code: 'npm install-scripts approve cypress',
            note: 'Setujui install script, diblokir npm 12 kalau belum',
          },
          { code: 'npx cypress install', note: 'Pasang binary kalau belum terunduh' },
          { code: 'npx cypress verify', note: 'Pastikan binary bisa berjalan' },
          { code: 'npx cypress info', note: 'Browser yang ditemukan Cypress' },
          { code: 'npx cypress run', note: 'Semua spec, tanpa layar' },
          {
            code: 'npx cypress run --spec cypress/e2e/daftar.cy.ts',
            note: 'Spec tertentu. Beberapa spec dipisah dengan koma',
          },
          { code: 'npx cypress run --browser chrome', note: 'Pilih browser untuk satu putaran' },
          { code: 'npx cypress open', note: 'Mode interaktif dengan command log' },
          {
            code: 'npx tsc -p cypress --noEmit',
            note: 'Periksa tipe, karena Cypress tidak memeriksanya',
          },
        ],
      },
      {
        title: 'Konfigurasi',
        lang: 'ts',
        rows: [
          {
            code: "defaultBrowser: 'chrome'",
            note: 'Hindari Electron bawaan yang sudah deprecated',
          },
          {
            code: "e2e: { baseUrl: 'http://localhost:3000' }",
            note: 'Dasar alamat untuk `cy.visit`',
          },
          { code: 'supportFile: false', note: 'Matikan file pendukung yang dicari secara bawaan' },
          {
            code: "setupNodeEvents(on) { on('task', { catat(pesan: string) { console.log(pesan); return null } }) }",
            note: 'Daftarkan task yang berjalan di Node',
          },
          {
            code: '"types": ["cypress", "node"]',
            note: 'Di `cypress/tsconfig.json`. Butuh `@types/node` terpasang',
          },
        ],
      },
      {
        title: 'Query dan aksi',
        lang: 'ts',
        rows: [
          { code: "cy.visit('/')", note: 'Buka halaman relatif terhadap `baseUrl`' },
          { code: "cy.get('#pesan-daftar')", note: 'Elemen lewat selector CSS' },
          {
            code: "cy.contains('label', 'Email').find('input')",
            note: 'Kolom di dalam label bertuliskan Email',
          },
          {
            code: "cy.contains('section', 'Daftar akun').within(() => {})",
            note: 'Batasi pencarian ke satu bagian halaman',
          },
          { code: ".type('Rina')", note: 'Ketik ke kolom' },
          { code: '.click()', note: 'Klik elemen' },
          {
            code: "cy.contains('#katalog li', 'Resep Masakan Rumahan').as('resep')",
            note: 'Beri nama untuk dipakai lagi',
          },
          { code: "cy.get('@resep')", note: 'Pakai alias. Query-nya dijalankan ulang' },
          { code: ".invoke('text')", note: 'Ambil hasil method elemen. Ikut diulang karena query' },
        ],
      },
      {
        title: 'Assertion dan retry',
        lang: 'ts',
        rows: [
          {
            code: ".should('have.text', 'Masuk sebagai Ayu')",
            note: 'Teks persis, diulang sampai 4 detik',
          },
          { code: ".should('contain.text', 'Stok habis')", note: 'Memuat teks itu' },
          { code: ".should('have.length', 1)", note: 'Jumlah elemen' },
          { code: ".should('not.exist')", note: 'Elemen tidak ada' },
          {
            code: '.should((el) => { expect(el.text()).to.match(pola) })',
            note: 'Callback `.should` ikut diulang',
          },
          { code: '.then((el) => {})', note: 'Dijalankan sekali, tidak diulang' },
          {
            code: "it.skip('...', () => {})",
            note: 'Bug yang ditunda. Mocha tidak punya `it.fail`',
          },
        ],
      },
      {
        title: 'Jaringan, sesi, dan Node',
        lang: 'ts',
        rows: [
          {
            code: "cy.intercept('GET', '/api/buku', { body: [] })",
            note: 'Jawaban palsu untuk halaman',
          },
          {
            code: "cy.intercept('POST', '/api/pesanan').as('pesanan')",
            note: 'Awasi permintaan lewat alias',
          },
          { code: "cy.get('@pesanan.all')", note: 'Semua permintaan yang tertangkap alias itu' },
          {
            code: "cy.wait('@pesanan')",
            note: 'Tunggu sampai permintaan itu terjadi, pengganti jeda tetap',
          },
          {
            code: "cy.request({ method: 'POST', url: '/api/pesanan', failOnStatusCode: false })",
            note: 'Status 4xx tidak langsung menggagalkan test',
          },
          {
            code: "cy.session('ayu', () => {})",
            note: 'Login sekali, sessionStorage ikut disimpan. Panggil `cy.visit` sesudahnya',
          },
          { code: "cy.task('catat', 'pesan')", note: 'Jalankan fungsi Node dari test' },
          {
            code: "cy.window().its('sessionStorage')",
            note: 'Baca `window` aplikasi secara langsung',
          },
        ],
      },
    ],
  },

  /* ============================================================= Spreadsheet */
  {
    slug: 'spreadsheet-rumus',
    title: 'Rumus Spreadsheet',
    group: 'Spreadsheet',
    summary:
      'Fungsi yang paling sering dicari ulang, dengan nama fungsi Inggris dan pemisah titik koma. Contoh merujuk tabel Jual di `A1:F11` dari Spreadsheet Mahir, dan setiap hasil dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Nilai logika tampil BENAR dan SALAH di locale Indonesia.',
    sections: [
      {
        title: 'Hitung dan bulatkan',
        lang: 'text',
        rows: [
          { code: '=SUM(F2:F11)', note: 'Jumlah, hasil 394000' },
          { code: '=AVERAGE(F2:F11)', note: 'Rata-rata, hasil 39400' },
          { code: '=COUNT(F2:F11)', note: 'Banyaknya sel berisi angka, hasil 10' },
          { code: '=COUNTA(B2:B11)', note: 'Banyaknya sel tidak kosong, termasuk teks, hasil 10' },
          { code: '=COUNTBLANK(F2:F12)', note: 'Banyaknya sel kosong, hasil 1' },
          { code: '=MAX(F2:F11)', note: 'Nilai terbesar, hasil 90000' },
          { code: '=MIN(F2:F11)', note: 'Nilai terkecil, hasil 15000' },
          {
            code: '=SUBTOTAL(9;F2:F11)',
            note: 'Jumlah yang mengabaikan baris tersaring filter. Kode 109 ikut mengabaikan baris yang disembunyikan',
          },
          {
            code: '=SUMPRODUCT((B2:B11="Bandung")*(D2:D11="Kopi")*F2:F11)',
            note: 'Jumlah dengan beberapa syarat sekaligus, hasil 153000',
          },
          {
            code: '=ROUND(F2/7;0)',
            note: 'Bulatkan ke bilangan bulat terdekat, 7714,2857 menjadi 7714',
          },
          { code: '=ROUND(F2/7;-2)', note: 'Digit negatif membulatkan ke ratusan, hasil 7700' },
          { code: '=ROUNDUP(F2/7;0)', note: 'Selalu ke atas, hasil 7715' },
          { code: '=ROUNDDOWN(F2/7;0)', note: 'Selalu ke bawah, hasil 7714' },
          { code: '=INT(F2/7)', note: 'Buang bagian desimal ke arah bawah, hasil 7714' },
          { code: '=MOD(E2;2)', note: 'Sisa bagi, 3 dibagi 2 bersisa 1' },
        ],
      },
      {
        title: 'Logika dan menangani error',
        lang: 'text',
        rows: [
          {
            code: '=IF(F2>=50000;"besar";"kecil")',
            note: 'Dua kemungkinan. F2 berisi 54000, hasil besar',
          },
          {
            code: '=IF(AND(B2="Bandung";F2>=50000);"ya";"tidak")',
            note: 'Semua syarat harus benar, hasil ya',
          },
          {
            code: '=OR(B2="Bogor";B2="Depok")',
            note: 'Cukup satu syarat benar. B2 berisi Bandung, hasil SALAH',
          },
          { code: '=NOT(ISBLANK(A2))', note: 'Kebalikan nilai logika, hasil BENAR' },
          {
            code: '=IFS(F4>=50000;"besar";F4>=20000;"sedang";TRUE();"kecil")',
            note: 'Syarat diperiksa berurutan, `TRUE()` di akhir menangkap sisanya. F4 berisi 15000, hasil kecil',
          },
          {
            code: '=SWITCH(B2;"Bandung";"BDG";"Bogor";"BGR";"lain")',
            note: 'Cocokkan satu nilai dengan daftar, nilai terakhir untuk sisanya, hasil BDG',
          },
          {
            code: '=IFERROR(F2/0;0)',
            note: 'Ganti error apa pun, hasil 0. Bisa ikut menyembunyikan salah ketik',
          },
          {
            code: '=IFNA(VLOOKUP("KP-09";Produk!A2:C4;3;FALSE());"tidak ada")',
            note: 'Hanya mengganti `#N/A`, hasil tidak ada',
          },
          {
            code: '=ISNUMBER(F2)',
            note: 'Apakah isinya angka, hasil BENAR. `=ISNUMBER("22000")` memberi SALAH',
          },
          { code: '=ISTEXT(B2)', note: 'Apakah isinya teks, hasil BENAR' },
        ],
      },
      {
        title: 'Rekap bersyarat',
        lang: 'text',
        rows: [
          { code: '=COUNTIF(B2:B11;"Bandung")', note: 'Banyaknya baris yang cocok, hasil 4' },
          {
            code: '=COUNTIFS(B2:B11;"Bandung";F2:F11;">=30000")',
            note: 'Semua pasangan syarat harus terpenuhi, hasil 3',
          },
          {
            code: '=SUMIF(B2:B11;"Bogor";F2:F11)',
            note: 'Urutan range syarat, syarat, range jumlah. Hasil 112000',
          },
          {
            code: '=SUMIFS(F2:F11;B2:B11;"Bogor";D2:D11;"Teh")',
            note: 'Range jumlah di depan, lalu pasangan range dan syarat. Hasil 48000',
          },
          {
            code: '=AVERAGEIFS(F2:F11;B2:B11;"Bandung")',
            note: 'Rata-rata bersyarat, hasil 38250',
          },
          { code: '=MAXIFS(F2:F11;B2:B11;"Depok")', note: 'Terbesar bersyarat, hasil 90000' },
          { code: '=MINIFS(F2:F11;B2:B11;"Depok")', note: 'Terkecil bersyarat, hasil 15000' },
          {
            code: '=COUNTIF(C2:C11;"Kopi*")',
            note: 'Bintang berarti teks apa pun sesudahnya, hasil 2',
          },
          { code: '=COUNTIF(B2:B11;"<>Bandung")', note: 'Tidak sama dengan, hasil 6' },
          {
            code: '=SUMIFS(F2:F11;A2:A11;">="&DATE(2026;8;3))',
            note: 'Operator disambung dengan tanggal memakai `&`, hasil 157000',
          },
        ],
      },
      {
        title: 'Teks',
        lang: 'text',
        rows: [
          { code: '=LEFT("BDG-20260801-001";3)', note: 'Ambil dari kiri, hasil BDG' },
          {
            code: '=RIGHT("BDG-20260801-001";3)',
            note: 'Ambil dari kanan, hasil 001 sebagai teks',
          },
          {
            code: '=MID("BDG-20260801-001";5;8)',
            note: 'Delapan karakter mulai karakter kelima, hasil 20260801',
          },
          { code: '=LEN("Kopi susu")', note: 'Banyaknya karakter, spasi ikut dihitung. Hasil 9' },
          {
            code: '=FIND("-";"BDG-20260801-001")',
            note: 'Posisi teks, peka huruf besar kecil. Hasil 4',
          },
          {
            code: '=SEARCH("susu";"Kopi Susu")',
            note: 'Seperti FIND tetapi tidak peka huruf besar kecil. Hasil 6',
          },
          {
            code: '=FIND("susu";"Kopi Susu")',
            note: 'Hasil `#VALUE!` karena huruf S di teks itu besar',
          },
          {
            code: '=TRIM("  kopi   susu  ")',
            note: 'Buang spasi di tepi dan spasi ganda, hasil kopi susu',
          },
          {
            code: '=TRIM(SUBSTITUTE(A5;UNICHAR(160);" "))',
            note: 'Spasi tak terlihat kode 160 tidak dibuang TRIM, jadi ganti dulu dengan spasi biasa',
          },
          {
            code: '=CLEAN("Kopi"&CHAR(10)&"susu")',
            note: 'Buang karakter tak tercetak seperti baris baru, hasil Kopisusu',
          },
          {
            code: '=SUBSTITUTE("Rp 15.000";"Rp ";"")',
            note: 'Ganti teks, hasil 15.000 yang masih berupa teks',
          },
          {
            code: '=VALUE(SUBSTITUTE("Rp 15.000";"Rp ";""))',
            note: 'Ubah teks angka menjadi angka, hasil 15000 di locale Indonesia',
          },
          {
            code: '=PROPER("budi santoso")',
            note: 'Huruf besar di awal setiap kata, hasil Budi Santoso',
          },
          { code: '=UPPER("bdg")', note: 'Huruf besar semua, hasil BDG' },
          { code: '=LOWER("BDG")', note: 'Huruf kecil semua, hasil bdg' },
          { code: '=B2&" "&C2', note: 'Sambung dengan spasi, hasil Bandung Kopi susu' },
          { code: '=CONCAT(B2;"-";C2)', note: 'Sambung beberapa nilai, hasil Bandung-Kopi susu' },
          {
            code: '=TEXTJOIN(", ";TRUE();B2:B4)',
            note: 'Sambung dengan pemisah, `TRUE()` melewati sel kosong. Hasil Bandung, Bogor, Depok',
          },
          {
            code: '=TEXT(F2;"#.##0")',
            note: 'Angka menjadi teks berformat, hasil 54.000. Kode format mengikuti locale',
          },
          { code: '=TEXT(A2;"DD/MM/YYYY")', note: 'Tanggal menjadi teks, hasil 01/08/2026' },
        ],
      },
      {
        title: 'Tanggal',
        lang: 'text',
        rows: [
          {
            code: '=DATE(2026;8;17)',
            note: 'Tanggal dari tahun, bulan, dan hari, hasil 17/08/2026',
          },
          { code: '=YEAR(A2)', note: 'Tahun, hasil 2026' },
          { code: '=MONTH(A2)', note: 'Bulan, hasil 8' },
          { code: '=DAY(A2)', note: 'Hari dalam bulan, hasil 1' },
          {
            code: '=WEEKDAY(A2;2)',
            note: 'Senin 1 sampai Minggu 7. 1 Agustus 2026 hari Sabtu, hasil 6',
          },
          { code: '=TEXT(A2;"DDDD")', note: 'Nama hari menurut locale, hasil Sabtu' },
          {
            code: '=EDATE(A2;1)',
            note: 'Satu bulan sesudahnya, hasil 01/09/2026 bila diformat tanggal',
          },
          {
            code: '=EOMONTH(A2;0)',
            note: 'Akhir bulan yang sama, hasil 31/08/2026 bila diformat tanggal',
          },
          { code: '=DATE(2026;8;31)-A2', note: 'Selisih hari, hasil 30' },
          { code: '=DATEDIF(A2;DATE(2026;12;31);"m")', note: 'Selisih bulan penuh, hasil 4' },
          {
            code: '=NETWORKDAYS(A2;EOMONTH(A2;0))',
            note: 'Hari kerja Senin sampai Jumat, Agustus 2026 berisi 21',
          },
          { code: '=WORKDAY(A2;5)', note: 'Lima hari kerja sesudah 1 Agustus, hasil 07/08/2026' },
          { code: '=TODAY()', note: 'Tanggal hari ini, berubah setiap kali sheet dihitung ulang' },
          { code: '=NOW()', note: 'Tanggal dan jam sekarang, juga berubah setiap dihitung ulang' },
        ],
      },
      {
        title: 'Lookup dan pivot',
        lang: 'text',
        rows: [
          {
            code: '=VLOOKUP("KP-02";Produk!A2:C4;3;FALSE())',
            note: 'Kecocokan persis, kolom ketiga dari kiri range. Hasil 15000',
          },
          {
            code: '=VLOOKUP("KP-09";Produk!A2:C4;3;FALSE())',
            note: 'Hasil `#N/A` bila kode tidak ditemukan',
          },
          {
            code: '=VLOOKUP(150000;Diskon!A2:B4;2)',
            note: 'Tanpa argumen keempat berarti approximate match. Kolom pertama urut naik, hasil 5 persen',
          },
          {
            code: '=MATCH("Mocha";Produk!B2:B4;0)',
            note: 'Posisi di dalam range, 0 untuk kecocokan persis. Hasil 3',
          },
          {
            code: '=INDEX(Produk!C2:C4;MATCH("Mocha";Produk!B2:B4;0))',
            note: 'Ambil harga berdasarkan nama menu, hasil 23000. Berjalan di semua versi',
          },
          {
            code: '=INDEX(Produk!A2:A4;MATCH(23000;Produk!C2:C4;0))',
            note: 'Lookup ke kiri yang tidak bisa dilakukan VLOOKUP, hasil KP-03',
          },
          {
            code: '=INDEX(F2:F11;MATCH(1;(B2:B11="Depok")*(C2:C11="Teh tarik");0))',
            note: 'Lookup dua syarat, hasil 24000. Di LibreOffice cukup Enter biasa',
          },
          {
            code: '=XLOOKUP("Mocha";Produk!B2:B4;Produk!C2:C4;"tidak ada")',
            note: 'Hasil 23000. Belum ada di Excel 2019 dan LibreOffice 24.2',
          },
          {
            code: '=XLOOKUP("Latte";Produk!B2:B4;Produk!C2:C4;"tidak ada")',
            note: 'Argumen keempat menggantikan `#N/A`, hasil tidak ada',
          },
          {
            code: '=XMATCH("Mocha";Produk!B2:B4)',
            note: 'Hasil 3. Tidak tercantum di daftar fungsi Google Sheets',
          },
          {
            code: '=GETPIVOTDATA("Total";H1;"Cabang";"Bandung")',
            note: 'Ambil angka pivot di H1 berdasarkan nama item, hasil 153000',
          },
        ],
      },
      {
        title: 'Dynamic array',
        lang: 'text',
        rows: [
          {
            code: '=FILTER(C2:C11;B2:B11="Bandung")',
            note: 'Baris yang memenuhi syarat, empat menu Bandung. LibreOffice 25.8 sebagai array formula',
          },
          {
            code: '=FILTER(C2:C11;B2:B11="Cianjur";"tidak ada")',
            note: 'Argumen ketiga untuk hasil kosong. Tanpa itu LibreOffice memberi `Err:533`',
          },
          {
            code: '=SORT(UNIQUE(B2:B11))',
            note: 'Daftar cabang unik terurut, Bandung, Bogor, Depok',
          },
          {
            code: '=SORT(A2:F11;6;-1)',
            note: 'Urutkan tabel menurut kolom keenam dari besar, baris pertama Depok 90000',
          },
          {
            code: '=SORTBY(C2:C11;F2:F11;-1)',
            note: 'Urutkan menu menurut kolom lain. Tidak tercantum di daftar fungsi Google Sheets',
          },
          { code: '=UNIQUE(C2:C11)', note: 'Enam menu tanpa pengulangan' },
          { code: '=SEQUENCE(5)', note: 'Angka 1 sampai 5 ke bawah' },
          {
            code: '=TAKE(SORT(F2:F11;1;-1);3)',
            note: 'Tiga total terbesar, 90000, 54000, 48000. Tidak tercantum di daftar fungsi Google',
          },
          { code: '=CHOOSECOLS(A2:F11;3;6)', note: 'Ambil kolom ketiga dan keenam saja' },
          {
            code: '=TEXTSPLIT("BDG-20260801-001";"-")',
            note: 'Pecah teks menurut pemisah, tiga sel. Google Sheets memakai SPLIT',
          },
          {
            code: '=LET(total;SUMIFS(F2:F11;B2:B11;"Bandung");jumlah;COUNTIFS(B2:B11;"Bandung");total/jumlah)',
            note: 'Beri nama nilai di dalam rumus, hasil 38250',
          },
          {
            code: '=SUMIFS(F2:F11;B2:B11;SORT(UNIQUE(B2:B11)))',
            note: 'Rekap per cabang yang menyusun dirinya, 153000, 112000, 129000',
          },
        ],
      },
    ],
  },
  {
    slug: 'spreadsheet-kerja',
    title: 'Kerja Spreadsheet',
    group: 'Spreadsheet',
    summary:
      'Operator, referensi, kode format, nilai error, shortcut, dan letak menu di Excel, Google Sheets, dan LibreOffice Calc. Kode format ditulis untuk locale Indonesia, yang memakai titik untuk ribuan dan koma untuk desimal.',
    sections: [
      {
        title: 'Operator dan urutan hitung',
        lang: 'text',
        rows: [
          { code: '=2+3*4', note: 'Kali dikerjakan sebelum tambah, hasil 14' },
          { code: '=(2+3)*4', note: 'Tanda kurung dikerjakan lebih dulu, hasil 20' },
          { code: '=7^2', note: 'Pangkat, hasil 49' },
          { code: '=-3^2', note: 'Tanda negatif dikerjakan sebelum pangkat, hasil 9' },
          { code: '=50%*18000', note: 'Persen berarti dibagi 100, hasil 9000' },
          { code: '=100*(1+10%)', note: 'Menaikkan 10 persen, hasil 110' },
          {
            code: '=100+10%',
            note: 'Nilainya 100,1, bukan 110. LibreOffice menampilkannya `10010,00%`',
          },
          { code: '=B2&" "&C2', note: 'Penyambung teks' },
          { code: '=B2=B5', note: 'Sama dengan, hasil BENAR karena keduanya Bandung' },
          { code: '=B2<>"Bogor"', note: 'Tidak sama dengan, hasil BENAR' },
          {
            code: '>  <  >=  <=',
            note: 'Lebih besar, lebih kecil, lebih besar atau sama, lebih kecil atau sama',
          },
        ],
      },
      {
        title: 'Referensi',
        lang: 'text',
        rows: [
          { code: 'A1', note: 'Relatif. Kolom dan baris bergeser saat rumus disalin' },
          { code: '$A$1', note: 'Absolut. Tidak bergeser sama sekali' },
          { code: 'A$1', note: 'Baris dikunci, kolom bergeser' },
          { code: '$A1', note: 'Kolom dikunci, baris bergeser' },
          {
            code: 'F4',
            note: 'Saat mengedit rumus, ganti bentuk alamat di bawah kursor. Ada di ketiga aplikasi',
          },
          {
            code: '=SUM(Jual!F2:F11)',
            note: 'Range di sheet lain, hasil 394000. Sintaks bawaan LibreOffice menulis `$Jual.F2:F11`',
          },
          { code: "='Data Jual'!A1", note: 'Nama sheet berspasi diapit tanda petik tunggal' },
          { code: '=SUM(F:F)', note: 'Seluruh kolom F, hasil 394000' },
          {
            code: '=SUM(TotalPenjualan)',
            note: 'Named range. Tidak ikut membesar saat baris diketik di bawahnya',
          },
        ],
      },
      {
        title: 'Kode format angka',
        lang: 'text',
        rows: [
          { code: '#.##0', note: '54000 tampil 54.000' },
          { code: '#.##0,00', note: '54000 tampil 54.000,00' },
          {
            code: '"Rp "#.##0',
            note: '54000 tampil Rp 54.000. Teks di antara tanda petik ganda ikut tampil',
          },
          { code: '0%', note: 'Nilai 0,5 tampil `50%`' },
          { code: '0000', note: 'Angka 7 tampil 0007, nilainya tetap 7' },
          {
            code: '#.##0;[RED]-#.##0',
            note: 'Bagian setelah titik koma untuk angka negatif, -15000 tampil -15.000',
          },
          { code: 'DD/MM/YYYY', note: 'Tanggal tampil 01/08/2026' },
          { code: 'DD MMMM YYYY', note: 'Tanggal tampil 01 Agustus 2026' },
          { code: 'DDDD', note: 'Nama hari, tampil Sabtu' },
          { code: 'HH:MM', note: '26 jam 30 menit tampil 02:30, karena jam lewat 24 dibuang' },
          { code: '[HH]:MM', note: '26 jam 30 menit tampil 26:30, untuk total jam kerja' },
        ],
      },
      {
        title: 'Nilai error',
        lang: 'text',
        rows: [
          { code: '#DIV/0!', note: 'Pembagian dengan nol atau sel kosong' },
          { code: '#N/A', note: 'Nilai yang dicari lookup tidak ditemukan' },
          {
            code: '#NAME?',
            note: 'Nama fungsi atau range tidak dikenal, atau fungsi belum ada di versi itu',
          },
          { code: '#REF!', note: 'Referensi tidak sah, misalnya sel yang dirujuk sudah dihapus' },
          { code: '#VALUE!', note: 'Jenis data salah, misalnya teks ikut dihitung' },
          { code: '#NUM!', note: 'Angka tidak sah atau terlalu besar, misalnya `=10^400`' },
          { code: '#NULL!', note: 'Spasi di antara dua range yang tidak beririsan' },
          {
            code: '#SPILL!',
            note: 'Excel, hasil array tidak bisa ditumpahkan, misalnya sel tujuannya tidak kosong',
          },
          { code: 'Err:502', note: 'LibreOffice, argumen tidak sah, misalnya `=SQRT(-1)`' },
          { code: 'Err:504', note: 'LibreOffice, misalnya `AND` dipakai sebagai syarat FILTER' },
          {
            code: 'Err:522',
            note: 'LibreOffice, referensi sirkular, rumus merujuk dirinya sendiri',
          },
          { code: 'Err:533', note: 'LibreOffice, FILTER tanpa hasil dan tanpa argumen ketiga' },
        ],
      },
      {
        title: 'Shortcut yang sama di ketiga aplikasi',
        lang: 'text',
        rows: [
          { code: 'Ctrl+Home', note: 'Ke sel A1' },
          { code: 'Ctrl+End', note: 'Ke sel terakhir yang berisi data' },
          { code: 'Ctrl+Space', note: 'Pilih satu kolom penuh' },
          { code: 'Shift+Space', note: 'Pilih satu baris penuh' },
          { code: 'Ctrl+D', note: 'Fill down, salin isi sel di atas ke bawah' },
          { code: 'Ctrl+;', note: 'Isi tanggal hari ini' },
          { code: 'Ctrl+Shift+;', note: 'Isi jam sekarang' },
          { code: 'Ctrl+Z dan Ctrl+Y', note: 'Undo dan redo' },
        ],
      },
      {
        title: 'Shortcut yang berbeda',
        lang: 'text',
        rows: [
          {
            code: 'Ctrl+Panah',
            note: 'Ke tepi blok data di Excel dan LibreOffice. Tidak tercantum di halaman Google',
          },
          {
            code: 'Ctrl+A',
            note: 'Pilih seluruh sheet di Excel dan Google. LibreOffice memakai `Ctrl+Shift+Space`',
          },
          {
            code: 'Ctrl+PageDown',
            note: 'Sheet berikutnya di Excel dan LibreOffice. Google memakai `Alt+Panah Bawah`',
          },
          { code: 'F2', note: 'Edit isi sel aktif di Excel dan LibreOffice' },
          {
            code: 'Ctrl+Enter',
            note: 'Excel dan Google mengisi semua sel terpilih. LibreOffice membuat baris baru di sel',
          },
          {
            code: 'Alt+Enter',
            note: 'Baris baru di sel di Excel. LibreOffice justru mengisi semua sel terpilih',
          },
          { code: 'Ctrl+E', note: 'Flash Fill di Excel. LibreOffice meratakan teks ke tengah' },
          { code: 'Ctrl+1', note: 'Buka Format Cells di Excel dan LibreOffice' },
          {
            code: 'Ctrl+Shift+Enter',
            note: 'LibreOffice, masukkan array formula. Google menambahkan `ARRAYFORMULA(`',
          },
          { code: 'Ctrl+Shift+L', note: 'Nyalakan filter di Excel, AutoFilter di LibreOffice' },
          { code: 'Ctrl+H', note: 'Find and Replace di Excel dan LibreOffice' },
          { code: 'F12', note: 'Group baris atau kolom di LibreOffice' },
          { code: 'Alt+F5', note: 'Refresh PivotTable di Excel' },
          { code: 'Alt+F1', note: 'Buat grafik langsung di Excel, belum tentu jenis terbaik' },
        ],
      },
      {
        title: 'Menu Excel',
        lang: 'text',
        rows: [
          { code: 'Data > Sort', note: 'Sort, centang My data has headers' },
          { code: 'Data > Filter', note: 'Tombol filter di baris judul' },
          { code: 'Data > Remove Duplicates', note: 'Buang duplikat, kemunculan pertama disimpan' },
          { code: 'Data > Data Validation', note: 'Validasi, misalnya Allow List untuk dropdown' },
          {
            code: 'Home > Conditional Formatting > New Rule',
            note: 'Conditional formatting dengan rumus',
          },
          { code: 'View > Freeze Panes', note: 'Tahan baris judul saat menggulir' },
          { code: 'Review > Protect Sheet', note: 'Kunci sel, bukan fitur keamanan' },
          { code: 'Home > Find & Select > Replace', note: 'Find and Replace' },
          { code: 'Insert > PivotTable', note: 'Buat pivot table' },
          { code: 'Insert > Recommended Charts', note: 'Buat grafik dari data terpilih' },
          {
            code: 'Page Layout > Print Titles',
            note: 'Ulangi baris judul di setiap halaman cetak',
          },
          { code: 'Page Layout > Print Area > Set Print Area', note: 'Batasi range yang dicetak' },
          {
            code: 'File > Info > Version History',
            note: 'Versi lama file di Excel untuk Microsoft 365',
          },
        ],
      },
      {
        title: 'Menu Google Sheets',
        lang: 'text',
        rows: [
          {
            code: 'Data > Sort range > Advanced range sorting options',
            note: 'Sort, centang Data has header row',
          },
          { code: 'Data > Create a filter', note: 'Tombol filter di baris judul' },
          {
            code: 'Data > Data cleanup > Remove duplicates',
            note: 'Buang duplikat, huruf besar kecil dianggap sama',
          },
          { code: 'Data > Data validation', note: 'Validasi, misalnya Dropdown from a range' },
          {
            code: 'Format > Conditional formatting',
            note: 'Pilih Custom formula is untuk aturan dengan rumus',
          },
          { code: 'View > Freeze', note: 'Tahan baris judul. Juga dipakai untuk judul cetak' },
          { code: 'Data > Protect sheets and ranges', note: 'Proteksi range atau sheet' },
          { code: 'Edit > Find and replace', note: 'Find and Replace' },
          {
            code: 'Insert > Pivot table',
            note: 'Buat pivot table, diperbarui sendiri saat data berubah',
          },
          { code: 'Insert > Chart', note: 'Buat grafik, lalu atur di Chart editor' },
          {
            code: 'File > Print > Headers & footers',
            note: 'Pilih Repeat frozen rows untuk judul di setiap halaman',
          },
        ],
      },
      {
        title: 'Menu LibreOffice Calc',
        lang: 'text',
        rows: [
          { code: 'Data > Sort', note: 'Tab Sort Criteria, centang Range contains columns labels' },
          { code: 'Data > AutoFilter', note: 'Tombol filter di baris judul' },
          {
            code: 'Data > More Filters > Standard Filter',
            note: 'Pilih Options, No duplications untuk membuang duplikat',
          },
          { code: 'Data > Validity', note: 'Validasi, centang Show selection list untuk dropdown' },
          {
            code: 'Format > Conditional > Condition',
            note: 'Pilih Formula is untuk aturan dengan rumus',
          },
          {
            code: 'View > Freeze Rows and Columns',
            note: 'Tahan baris judul, tidak ikut tercetak',
          },
          { code: 'Tools > Protect Sheet', note: 'Kunci sel, bukan fitur keamanan' },
          {
            code: 'Tools > Detective > Mark Invalid Data',
            note: 'Tandai isi yang melanggar validasi',
          },
          { code: 'Edit > Find & Replace', note: 'Find and Replace' },
          { code: 'Insert > Pivot Table', note: 'Buat pivot table' },
          { code: 'Data > Pivot Table > Refresh', note: 'Hitung ulang pivot setelah data berubah' },
          { code: 'Insert > Chart', note: 'Buat grafik lewat Chart Wizard' },
          {
            code: 'Format > Print Ranges > Edit',
            note: 'Isi Rows to repeat untuk judul di setiap halaman',
          },
          { code: 'File > Export As > Export as PDF', note: 'Ekspor ke PDF' },
          { code: 'Edit > Track Changes > Record', note: 'Rekam siapa mengubah apa' },
        ],
      },
    ],
  },
  /* ================================================================ Data Science */
  {
    slug: 'python-lingkungan',
    title: 'Python dan Lingkungan Kerja',
    group: 'Data Science',
    summary:
      'Perintah venv dan JupyterLab, lalu sintaks Python yang paling sering dicari ulang di kategori Python untuk Data. Setiap baris Python dijalankan di Python 3.14.10, dan hasilnya ditulis apa adanya.',
    sections: [
      {
        title: 'Virtual environment dan pip',
        lang: 'bash',
        rows: [
          {
            code: 'python3 -m venv .venv',
            note: 'Buat venv di folder project. Di Windows `py -m venv .venv`',
          },
          {
            code: 'source .venv/bin/activate',
            note: 'Aktifkan di macOS dan Linux. Di Windows `.venv\\Scripts\\activate`',
          },
          {
            code: 'pip install pandas==3.1.0 numpy==2.5.4 matplotlib==3.11.2 jupyterlab==4.6.5',
            note: 'Pasang dengan versi terkunci, versi yang dipakai materi',
          },
          {
            code: 'pip freeze > requirements.txt',
            note: 'Simpan daftar versi untuk komputer lain',
          },
          {
            code: 'pip install -r requirements.txt',
            note: 'Pasang ulang dari daftar itu di venv baru',
          },
          { code: 'python -m pip --version', note: 'Menunjukkan folder tempat pip akan memasang' },
          { code: 'deactivate', note: 'Matikan venv tanpa menutup terminal' },
          {
            code: 'jupyter lab',
            note: 'Jalankan JupyterLab dari folder project. `Ctrl+C` mematikannya',
          },
        ],
      },
      {
        title: 'JupyterLab',
        lang: 'text',
        rows: [
          { code: 'Shift+Enter', note: 'Jalankan sel lalu pindah ke sel berikutnya' },
          { code: 'Ctrl+Enter', note: 'Jalankan sel dan tetap di sel itu. Di Mac `Cmd+Enter`' },
          { code: 'Alt+Enter', note: 'Jalankan sel lalu sisipkan sel baru di bawahnya' },
          { code: 'Esc dan Enter', note: 'Keluar ke command mode, dan masuk lagi ke edit mode' },
          { code: 'A dan B', note: 'Sisipkan sel di atas atau di bawah, di command mode' },
          { code: 'M dan Y', note: 'Ubah sel menjadi Markdown atau kembali menjadi kode' },
          { code: 'D D', note: 'Hapus sel. `Z` membatalkannya' },
          { code: 'Tab dan Shift+Tab', note: 'Pelengkap nama, dan penjelasan singkat fungsi' },
          {
            code: 'Kernel, Restart Kernel and Run All Cells',
            note: 'Jalankan ulang dari kosong sebelum hasil dipercaya atau dibagikan',
          },
          {
            code: 'Kernel, Restart Kernel and Clear Outputs of All Cells',
            note: 'Buang semua hasil sel sebelum notebook dibagikan',
          },
        ],
      },
      {
        title: 'Angka dan teks',
        lang: 'python',
        rows: [
          { code: '54000 // 7', note: 'Bagi lalu buang pecahannya, hasil 7714' },
          { code: '54000 % 7', note: 'Sisa bagi, hasil 2' },
          {
            code: '0.1 + 0.2',
            note: 'Hasil `0.30000000000000004`. Bandingkan float dengan `math.isclose`',
          },
          { code: 'round(2.5), round(3.5)', note: 'Pembulatan ke genap, hasil 2 dan 4' },
          { code: 'int(19.98)', note: 'Memotong pecahan, hasil 19, bukan membulatkan' },
          {
            code: 'f"Rp{18000:,}".replace(",", ".")',
            note: "Format rupiah bertitik ribuan, hasil `'Rp18.000'`",
          },
          { code: 'f"{2/3:.2f}"', note: "Dua angka di belakang titik, hasil `'0.67'`" },
          {
            code: '"  bogor ".strip().title()',
            note: "Buang spasi tepi lalu kapital awal kata, hasil `'Bogor'`",
          },
          {
            code: '"18.000".replace(".", "")',
            note: "Buang titik ribuan sebelum `int()`, hasil `'18000'`",
          },
        ],
      },
      {
        title: 'List, dict, kondisi, dan perulangan',
        lang: 'python',
        rows: [
          {
            code: 'sorted(harga, reverse=True)',
            note: 'List baru terurut menurun. `harga.sort()` mengembalikan `None`',
          },
          {
            code: 'salinan = a.copy()',
            note: 'Salinan terpisah. `b = a` hanya memberi nama kedua untuk list yang sama',
          },
          {
            code: 'harga_menu["Mocha"]',
            note: '`KeyError` bila kunci tidak ada. Pakai untuk data wajib seperti harga',
          },
          {
            code: 'harga_menu.get("Mocha", 0)',
            note: 'Nilai cadangan bila kunci tidak ada. Hati-hati, data hilang jadi tidak terlihat',
          },
          { code: '[h for h in harga if h >= 18000]', note: 'List comprehension dengan saringan' },
          {
            code: 'for nomor, nama in enumerate(menu, start=1):',
            note: 'Ulang dengan nomor urut mulai 1',
          },
          { code: 'for nama, h in zip(menu, harga):', note: 'Ulang dua list sejajar bersama-sama' },
          {
            code: 'hitung[m] = hitung.get(m, 0) + 1',
            note: 'Pola menghitung kemunculan di dalam `for`',
          },
          {
            code: 'cabang in ["Bogor", "Bandung"]',
            note: 'Salah satu dari beberapa nilai. Jangan `x == "Bogor" or "Bandung"`',
          },
          {
            code: 'assert diskon_member(50000) == 0.05',
            note: 'Uji fungsi di batasnya, berhenti dengan error bila salah',
          },
        ],
      },
    ],
  },
  {
    slug: 'numpy-pandas',
    title: 'NumPy dan pandas',
    group: 'Data Science',
    summary:
      'Bentuk yang paling sering dipakai untuk array dan tabel. Contoh pandas memakai `transaksi.csv` Kopi Pagi, dan setiap hasil dijalankan di NumPy 2.5.4 dan pandas 3.1.0.',
    sections: [
      {
        title: 'NumPy',
        lang: 'python',
        rows: [
          { code: 'arr = np.array([18000, 15000, 22000])', note: 'Array dari list, dtype `int64`' },
          {
            code: 'arr.shape, arr.dtype',
            note: 'Bentuk dan jenis isi, misalnya `(7,)` dan `int64`',
          },
          { code: 'arr[arr > 16000]', note: 'Saring dengan boolean mask' },
          {
            code: 'arr[(arr >= 13000) & (arr <= 18000)]',
            note: 'Gabungan syarat. Setiap syarat dalam kurung, jangan `and`',
          },
          {
            code: 'np.where(arr > 16000, "premium", "reguler")',
            note: 'Label untuk setiap elemen',
          },
          {
            code: 'arr[0:3].copy()',
            note: 'Salinan. Slicing tanpa `copy` adalah view yang ikut mengubah aslinya',
          },
          {
            code: 'gelas * harga_cabang',
            note: 'Broadcasting `(7, 3)` dengan `(3,)`, nilai per kolom',
          },
          {
            code: 'faktor.reshape(7, 1)',
            note: 'Nilai per baris untuk broadcasting. Sama dengan `faktor[:, np.newaxis]`',
          },
          {
            code: 'omzet.sum(axis=0)',
            note: 'Satu angka per kolom. `axis=1` memberi satu angka per baris',
          },
          {
            code: 'omzet.sum(axis=1, keepdims=True)',
            note: 'Hasil berbentuk `(7, 1)`, siap dibagikan ke setiap baris',
          },
          {
            code: 'np.nansum(x), np.isnan(x).sum()',
            note: 'Jumlah tanpa NaN, dan banyaknya NaN. Jangan cari NaN dengan `==`',
          },
          {
            code: 'rng = np.random.default_rng(2026)',
            note: 'Angka acak yang bisa diulang untuk build NumPy yang sama',
          },
        ],
      },
      {
        title: 'pandas, membaca dan mengenali',
        lang: 'python',
        rows: [
          {
            code: 'df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])',
            note: 'Baca CSV, kolom tanggal sebagai datetime',
          },
          { code: 'df.shape', note: 'Baris dan kolom, `(27108, 11)` untuk transaksi Kopi Pagi' },
          { code: 'df.info()', note: 'dtype dan banyaknya nilai tidak kosong di setiap kolom' },
          { code: 'df.describe()', note: 'Ringkasan kolom angka, termasuk kuartil' },
          {
            code: 'df["cabang"].value_counts()',
            note: 'Hitungan per nilai. `normalize=True` memberi proporsi',
          },
          {
            code: 'df["id_member"].isna().sum()',
            note: 'Banyaknya nilai kosong, 21027 di transaksi',
          },
          { code: 'df["no_struk"].nunique()', note: 'Banyaknya nilai berbeda, 18121 struk' },
          { code: 'df.sample(3, random_state=2026)', note: 'Tiga baris acak yang bisa diulang' },
        ],
      },
      {
        title: 'pandas, memilih dan menyaring',
        lang: 'python',
        rows: [
          {
            code: 'df[["menu", "harga"]]',
            note: 'Beberapa kolom sebagai DataFrame. Satu kurung siku memberi Series',
          },
          {
            code: 'df.loc[0:2, ["menu", "harga"]]',
            note: 'Menurut label, label akhir ikut, hasil 3 baris',
          },
          {
            code: 'df.iloc[0:2, [5, 8]]',
            note: 'Menurut posisi, posisi akhir tidak ikut, hasil 2 baris',
          },
          {
            code: 'df.loc[df["cabang"] == "Bogor", "jumlah"] = 0',
            note: 'Ubah data asli dalam satu langkah, sesuai Copy-on-Write pandas 3',
          },
          {
            code: 'df[(df["cabang"] == "Bandung") & (df["jam"] < "09:00")]',
            note: 'Gabungan syarat, 1940 baris',
          },
          {
            code: 'df[df["menu"].isin(["Teh tarik", "Teh lemon"])]',
            note: 'Salah satu dari beberapa nilai, 6847 baris',
          },
          {
            code: 'df[df["harga"].between(15000, 18000)]',
            note: 'Di antara dua batas, keduanya ikut',
          },
          { code: 'df[df["id_member"].notna()]', note: 'Baris yang kolom itu tidak kosong' },
          { code: 'df.reset_index(drop=True)', note: 'Index baru mulai 0 setelah menyaring' },
        ],
      },
      {
        title: 'pandas, kolom baru, urut, dan simpan',
        lang: 'python',
        rows: [
          {
            code: 'df["total"] = df["jumlah"] * df["harga"]',
            note: 'Kolom baru dari kolom lain, tanpa `for`',
          },
          {
            code: 'df["tanggal"].dt.day_name()',
            note: 'Nama hari dalam bahasa Inggris. Butuh kolom datetime',
          },
          {
            code: 'df["hari"].map(nama_hari)',
            note: 'Ganti nilai lewat dict. Nilai yang tidak ada di dict menjadi NaN',
          },
          {
            code: 'df.sort_values("total", ascending=False, kind="stable")',
            note: 'Urut menurun, baris yang seri tetap dalam urutan asli',
          },
          {
            code: 'df.nlargest(3, "total", keep="all")',
            note: 'Terbesar beserta semua yang seri, 120 baris di transaksi',
          },
          {
            code: 'df.to_csv("hasil.csv", index=False)',
            note: 'Simpan tanpa kolom `Unnamed: 0`. File bernama sama ditimpa',
          },
          {
            code: 'df.to_csv(sep=";", decimal=",", index=False)',
            note: 'Tanpa nama file mengembalikan teks bergaya pengaturan Indonesia',
          },
          {
            code: 'pd.read_csv("transaksi.csv", usecols=["tanggal", "cabang"])',
            note: 'Baca sebagian kolom saja',
          },
        ],
      },
    ],
  },
  {
    slug: 'pandas-olah-data',
    title: 'Membersihkan dan Mengolah Data',
    group: 'Data Science',
    summary:
      'Bentuk yang paling sering dicari ulang di kategori Analisis dan Visualisasi Data, dari ekspor kasir yang kotor sampai tabel ringkasan, gabungan, dan deret waktu. Setiap baris dijalankan di pandas 3.1.0 pada data Kopi Pagi.',
    sections: [
      {
        title: 'Membersihkan data',
        lang: 'python',
        rows: [
          {
            code: 'df.duplicated().sum()',
            note: 'Banyaknya baris ganda persis, 15 di ekspor kasir Depok',
          },
          {
            code: 'df.duplicated(subset=["no_struk", "kode"]).sum()',
            note: 'Baris ganda menurut kunci yang sesuai grain tabel',
          },
          {
            code: 'bersih = df.drop_duplicates(ignore_index=True)',
            note: 'Buang salinan dan rapikan index. Jangan `inplace`, deprecated di pandas 3.1.0',
          },
          {
            code: 'df["metode_bayar"].value_counts(dropna=False)',
            note: 'Hitungan termasuk nilai kosong. Tanpa `dropna=False` kosongnya tidak terlihat',
          },
          {
            code: 'df["harga"].str.replace(r"\\D", "", regex=True)',
            note: 'Buang semua yang bukan angka dari `Rp 17.000,-`. Tanpa `regex=True` polanya dicari harfiah',
          },
          {
            code: 'pd.to_numeric(df["harga"], errors="coerce")',
            note: 'Yang gagal menjadi NaN tanpa error, 85 harga di ekspor Depok. Hitung `isna()` sesudahnya',
          },
          {
            code: 'df["cabang"].str.strip().str.title()',
            note: 'Buang spasi tepi lalu kapital awal kata, `DEPOK` dan `depok` menjadi `Depok`',
          },
          {
            code: 'df["menu"].replace({"Croisant": "Croissant"})',
            note: 'Ganti nilai utuh lewat kamus. `str.replace` mengganti potongan teks',
          },
          {
            code: 'pd.to_datetime(s, format="%d/%m/%Y", errors="coerce")',
            note: 'Satu format eksplisit. Jangan `format="mixed"` dengan `dayfirst`, ISO bisa terbalik',
          },
          {
            code: 'iso.fillna(indo)',
            note: 'Gabungkan hasil dua format, NaT diisi dari hasil format kedua',
          },
          {
            code: 'df["jumlah"].astype("Int64")',
            note: 'Bilangan bulat yang boleh kosong, kosongnya `<NA>`',
          },
          {
            code: 'jumlah.between(1, 5).fillna(False)',
            note: 'Aturan rentang. Nilai kosong menghasilkan `<NA>`, jadi putuskan artinya sendiri',
          },
        ],
      },
      {
        title: 'Mengelompokkan dan meringkas',
        lang: 'python',
        rows: [
          {
            code: 'df.groupby("cabang")["total"].sum()',
            note: 'Omzet per cabang, Bandung 214.402.000',
          },
          {
            code: 'df.groupby("cabang").agg(omzet=("total", "sum"), struk=("no_struk", "nunique"))',
            note: 'Agregasi bernama, nama kolom hasil dipilih sendiri',
          },
          {
            code: 'df.groupby("cabang").size()',
            note: 'Banyaknya baris per kelompok. `count` per kolom melewati nilai kosong',
          },
          {
            code: 'df.groupby("cabang")["total"].transform("sum")',
            note: 'Hasil sepanjang tabel asli, 27108 nilai, untuk porsi per baris',
          },
          {
            code: 'df.pivot_table(index="kategori", columns="cabang", values="total", aggfunc="sum")',
            note: 'Tabel dua arah. Tanpa `aggfunc` isinya rata-rata, bukan total',
          },
          {
            code: 'pd.crosstab(df["cabang"], df["metode_bayar"], normalize="index")',
            note: 'Porsi per baris, setiap baris berjumlah 1',
          },
          {
            code: 'df.groupby("cabang")["total"].sum().reset_index()',
            note: 'Kunci kelompok kembali menjadi kolom biasa',
          },
        ],
      },
      {
        title: 'Menggabung dan membentuk ulang',
        lang: 'python',
        rows: [
          {
            code: 'df.merge(pelanggan, on="id_member", how="left", validate="many_to_one", indicator=True)',
            note: 'Left join yang diperiksa. Banyaknya baris harus tetap 27108',
          },
          {
            code: 'gabung["_merge"].value_counts()',
            note: 'Asal setiap baris, 6081 `both` dan 21027 `left_only`',
          },
          {
            code: 'struk_harian.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"])',
            note: 'Kunci yang namanya berbeda di kedua tabel',
          },
          {
            code: 'pd.concat([jan, feb], ignore_index=True)',
            note: 'Tumpuk tabel berkolom sama, index baru dari 0',
          },
          {
            code: 'lebar.melt(id_vars="bulan", var_name="cabang", value_name="omzet")',
            note: 'Tabel lebar menjadi panjang, 6 bulan kali 3 cabang menjadi 18 baris',
          },
          {
            code: 'panjang.pivot(index="bulan", columns="cabang", values="omzet")',
            note: 'Kembali ke tabel lebar tanpa meringkas',
          },
        ],
      },
      {
        title: 'Waktu dan kelompok rentang',
        lang: 'python',
        rows: [
          {
            code: 'harian.resample("W").agg(["sum", "size"])',
            note: 'Per minggu yang berakhir Minggu. `size` memperlihatkan minggu tidak penuh, 4 dan 2 hari',
          },
          {
            code: 'harian.resample("ME").sum()',
            note: 'Per akhir bulan. `"M"` ditolak di pandas 3',
          },
          {
            code: 'harian.rolling(7).mean()',
            note: 'Rata-rata tujuh hari terakhir. Enam nilai pertama kosong',
          },
          {
            code: 'pd.cut(jam, bins=[7, 11, 15, 22], right=False)',
            note: 'Batas kiri ikut. Bawaan `right=True` membuat 2244 transaksi pukul 7 menjadi NaN',
          },
          {
            code: 'pd.qcut(belanja, 4)',
            note: 'Empat kelompok berisi kira-kira sama banyak, 72, 72, 70, dan 71 member',
          },
          {
            code: 'pd.Categorical(hari, categories=urutan, ordered=True)',
            note: 'Urutan tetap Senin sampai Minggu, bukan abjad',
          },
          {
            code: 'df.groupby("hari", observed=True)',
            note: 'Hanya kategori yang benar-benar muncul di data',
          },
        ],
      },
    ],
  },
  {
    slug: 'grafik-statistika',
    title: 'Grafik dan Statistika',
    group: 'Data Science',
    summary:
      'matplotlib untuk grafik yang jujur, ukuran statistik, ketidakpastian, dan uji hipotesis dengan SciPy. Setiap baris dijalankan di matplotlib 3.11.2, NumPy 2.5.4, pandas 3.1.0, dan SciPy 1.18.1.',
    sections: [
      {
        title: 'Grafik dengan matplotlib',
        lang: 'python',
        rows: [
          {
            code: 'plt.style.use("petroff8")',
            note: 'Warna yang aman untuk buta warna. Pasang sekali di awal notebook',
          },
          {
            code: 'fig, ax = plt.subplots(figsize=(8, 4))',
            note: 'Figure dan Axes bernama, lebar 8 dan tinggi 4 inci',
          },
          {
            code: 'ax.plot(x, y, marker="o", label="Bandung")',
            note: 'Garis bertitik. `ax.legend()` menampilkan labelnya',
          },
          {
            code: 'ax.barh(menu, gelas)',
            note: 'Batang mendatar untuk nama kategori yang panjang',
          },
          {
            code: 'ax.hist(belanja, bins=range(0, 160, 5))',
            note: 'Tepi terakhir harus melewati nilai terbesar, atau datanya hilang diam-diam',
          },
          {
            code: 'ax.boxplot(data, tick_labels=["Bandung", "Bogor", "Depok"])',
            note: 'Nama setiap kotak. `labels` ditolak dengan `TypeError` di matplotlib 3.11',
          },
          {
            code: 'ax.scatter(x, y, s=16, alpha=0.5)',
            note: 'Titik kecil setengah transparan untuk titik yang saling menutupi',
          },
          {
            code: 'ax.set_ylim(bottom=0)',
            note: 'Sumbu tegak dari nol, wajib untuk grafik batang',
          },
          {
            code: 'fig, axs = plt.subplots(2, 4, sharey=True, layout="constrained")',
            note: 'Small multiples berskala sama dengan tata letak yang rapi',
          },
          {
            code: 'ax.axvline(pd.Timestamp("2026-04-01"), linestyle="--")',
            note: 'Garis tegak di satu tanggal. Teks biasa memunculkan `ConversionError`',
          },
          {
            code: 'fig.savefig("grafik.png")',
            note: 'Simpan lewat nama Figure. `plt.savefig` di sel lain menyimpan kanvas kosong',
          },
          {
            code: 'ax.set_ylabel("Omzet (juta rupiah)");',
            note: 'Titik koma di akhir sel menyembunyikan `Text(...)` di atas grafik',
          },
        ],
      },
      {
        title: 'Statistika deskriptif dan korelasi',
        lang: 'python',
        rows: [
          {
            code: 's.mean(), s.median(), s.mode()',
            note: 'Pusat data. Belanja per struk 30,67 dan 25 ribu, modus 12 ribu',
          },
          {
            code: 's.std()',
            note: 'Bawaan `ddof=1`. `np.std` memakai `ddof=0`, bedanya terlihat di data yang sedikit',
          },
          {
            code: 's.quantile([0.25, 0.75])',
            note: 'Kuartil pertama dan ketiga. Pecahan 0 sampai 1, bukan persen',
          },
          {
            code: 's.skew()',
            note: 'Kemiringan. Belanja per struk 1,32, berekor ke kanan',
          },
          {
            code: '(s - s.mean()) / s.std()',
            note: 'Z-score. Di atas 3 menandai 211 struk, semuanya di sisi kanan',
          },
          {
            code: 'df[["struk", "hujan_mm", "suhu_c"]].corr()',
            note: 'Korelasi Pearson setiap pasangan kolom',
          },
          {
            code: 'a.corr(b, method="spearman")',
            note: 'Korelasi dari urutan, lebih tahan terhadap nilai ekstrem',
          },
          {
            code: 'df.corr(numeric_only=True)',
            note: 'Lewati kolom teks. Tanpanya `ValueError` sejak pandas 2.0',
          },
          {
            code: 'a.diff().corr(b.diff())',
            note: 'Korelasi perubahan. Dua cabang 0,732 menjadi -0,046 tanpa tren',
          },
        ],
      },
      {
        title: 'Ketidakpastian dan uji hipotesis',
        lang: 'python',
        rows: [
          {
            code: 's.sem()',
            note: 'Standard error rata-rata, standard deviation dibagi akar banyaknya data',
          },
          {
            code: 'rng.choice(nilai, size=(5000, len(nilai))).mean(axis=1)',
            note: '5000 rata-rata bootstrap sekaligus, dengan pengembalian',
          },
          {
            code: 'np.percentile(hasil, [2.5, 97.5])',
            note: 'Confidence interval 95 persen dari hasil bootstrap',
          },
          {
            code: 's.sample(frac=1, replace=True)',
            note: 'Satu pengambilan ulang. Tanpa `replace=True` hanya mengacak urutan',
          },
          {
            code: 'rng.permutation(label)',
            note: 'Salinan label yang diacak untuk permutation test, aslinya tetap',
          },
          {
            code: 'from scipy import stats',
            note: 'Butuh `pip install scipy==1.18.1` di venv yang sama',
          },
          {
            code: 'stats.permutation_test((a, b), beda_rata, alternative="greater", rng=31)',
            note: 'Permutation test. Beri fungsi statistiknya argumen `axis` supaya pengacakan dihitung sekaligus',
          },
          {
            code: 'stats.ttest_ind(a, b, equal_var=False)',
            note: 'Uji t Welch, dua arah secara bawaan',
          },
          {
            code: 'stats.chi2_contingency(tabel)',
            note: 'Tabel hitungan, bukan porsi. Tabel porsi memberi p-value 1.0 tanpa error',
          },
          {
            code: 'stats.ttest_ind(a, b, nan_policy="omit")',
            note: 'Lewati nilai kosong. Bawaannya hasil `nan`',
          },
        ],
      },
    ],
  },
  {
    slug: 'ml-scikit-learn',
    title: 'Machine Learning dengan scikit-learn',
    group: 'Data Science',
    summary:
      'Memisahkan data, preprocessing dan Pipeline, mengukur regresi, cross-validation, dan hyperparameter tuning. Setiap baris dijalankan di scikit-learn 1.9.1 dan pandas 3.1.0.',
    sections: [
      {
        title: 'Data dan pemisahan',
        lang: 'python',
        rows: [
          {
            code: 'latih = data["tanggal"] < "2026-05-01"',
            note: 'Pisah menurut tanggal untuk data bertren. Training set Januari sampai April',
          },
          {
            code: 'X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]',
            note: '`~` membalik pilihan, sisanya menjadi test set',
          },
          {
            code: 'train_test_split(X, y, test_size=0.2, random_state=0)',
            note: 'Pemisahan acak, 434 dan 109 dari 543 baris. Hanya untuk baris yang saling lepas',
          },
          {
            code: 'DummyRegressor().fit(X_latih, y_latih)',
            note: 'Baseline yang selalu menebak rata-rata training set, 30,91 struk',
          },
          {
            code: 'pd.get_dummies(X, columns=["cabang"], drop_first=True, dtype=int)',
            note: 'Kolom 0 dan 1. Bandung dibuang dan menjadi reference category',
          },
        ],
      },
      {
        title: 'Preprocessing dan Pipeline',
        lang: 'python',
        rows: [
          {
            code: 'StandardScaler().fit(X_latih[["hujan_mm", "suhu_c"]])',
            note: 'Fit hanya di training set, lalu `transform` di mana saja',
          },
          {
            code: 'OneHotEncoder(sparse_output=False)',
            note: 'Daftar kategori diingat sejak fit. Kategori baru memunculkan `ValueError`',
          },
          {
            code: 'OneHotEncoder(handle_unknown="ignore")',
            note: 'Kategori baru menjadi 0 di semua kolom, tanpa pesan',
          },
          {
            code: 'ColumnTransformer([("angka", StandardScaler(), angka), ("kategori", OneHotEncoder(), kategori)], remainder="passthrough")',
            note: 'Bawaan `remainder` adalah `"drop"`, yang membuang kolom lain tanpa pesan',
          },
          {
            code: 'Pipeline([("siapkan", preprocessor), ("model", LinearRegression())])',
            note: 'Satu `fit` dan satu `predict`, preprocessing selalu ikut',
          },
          {
            code: 'make_pipeline(StandardScaler(), LogisticRegression())',
            note: 'Nama langkah dibuat otomatis, `standardscaler` dan `logisticregression`',
          },
          {
            code: 'pipe.set_params(model__fit_intercept=False)',
            note: 'Parameter sebuah langkah ditulis nama langkah, dua garis bawah, lalu nama parameter',
          },
          {
            code: 'pipe["siapkan"].get_feature_names_out()',
            note: 'Nama 15 kolom setelah preprocessing, untuk membaca koefisien',
          },
        ],
      },
      {
        title: 'Mengukur regresi',
        lang: 'python',
        rows: [
          {
            code: 'mean_absolute_error(y_uji, tebakan)',
            note: 'Rata-rata selisih tanpa tanda. Hasilnya float Python, bulatkan dengan `round`',
          },
          {
            code: 'root_mean_squared_error(y_uji, tebakan)',
            note: 'Pengganti `mean_squared_error(squared=False)`, yang kini ditolak dengan `TypeError`',
          },
          {
            code: 'r2_score(y_uji, tebakan)',
            note: 'Bisa negatif. Baseline Januari sampai April mendapat -0,535 di Mei dan Juni',
          },
          {
            code: 'pipe["model"].coef_',
            note: 'Koefisien regresi linear, dibaca bersama nama kolom dari `get_feature_names_out`',
          },
        ],
      },
      {
        title: 'Cross-validation dan tuning',
        lang: 'python',
        rows: [
          {
            code: 'cross_val_score(pipe, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")',
            note: 'Skor bertanda negatif. Balik tandanya sebelum dibaca',
          },
          {
            code: 'KFold(5, shuffle=True, random_state=0)',
            note: 'Pembagian acak, untuk baris yang tidak berurutan waktu',
          },
          {
            code: 'cross_val_score(pipe, X, y, cv=5)',
            note: 'Untuk regresi sama dengan `KFold(5)` tanpa acak, untuk klasifikasi `StratifiedKFold`',
          },
          {
            code: 'GridSearchCV(pipe, {"model__max_depth": [2, 3, 4]}, cv=TimeSeriesSplit(5))',
            note: 'Mencoba setiap nilai. Sesudah fit, `grid.predict` memakai model terpilih',
          },
          {
            code: 'pd.DataFrame(grid.cv_results_)',
            note: 'Kata test di nama kolom seperti `split0_test_score` berarti validation set',
          },
          {
            code: 'cross_validate(grid, X, y, cv=TimeSeriesSplit(5), return_estimator=True)',
            note: 'Nested cross-validation. Model setiap fold tersimpan di kunci `estimator`',
          },
        ],
      },
    ],
  },
  {
    slug: 'ml-klasifikasi-lanjutan',
    title: 'Klasifikasi, Model Lanjutan, dan Tanpa Label',
    group: 'Data Science',
    summary:
      'Peluang dan threshold, ukuran klasifikasi, ensemble, feature importance, k-means, PCA, dan menyimpan model. Setiap baris dijalankan di scikit-learn 1.9.1 dan joblib 1.6.0.',
    sections: [
      {
        title: 'Klasifikasi dan threshold',
        lang: 'python',
        rows: [
          {
            code: 'model.predict_proba(X)[:, 1]',
            note: 'Peluang kelas 1. Urutan kolom mengikuti `model.classes_`',
          },
          {
            code: '(peluang >= 0.3).astype(int)',
            note: 'Threshold sendiri. `predict` memakai 0,5',
          },
          {
            code: 'confusion_matrix(y, tebakan, labels=[0, 1])',
            note: 'Baris adalah kelas sebenarnya, kolom adalah tebakan',
          },
          {
            code: 'precision_score(y, tebakan, zero_division=0)',
            note: 'Tanpa satu pun tebakan positif, hasilnya 0 tanpa peringatan',
          },
          {
            code: 'balanced_accuracy_score(y, tebakan)',
            note: 'Baseline kelas terbanyak mendapat 0,5',
          },
          {
            code: 'roc_auc_score(y, peluang)',
            note: 'Kirim peluang. Dengan tebakan kelas, AUC churn turun dari 0,868 ke 0,718',
          },
          {
            code: 'DummyClassifier(strategy="most_frequent")',
            note: 'Baseline yang tidak menemukan satu pun member berhenti',
          },
        ],
      },
      {
        title: 'Model lanjutan dan importance',
        lang: 'python',
        rows: [
          {
            code: 'RandomForestRegressor(n_estimators=300, random_state=0)',
            note: 'Tidak bisa extrapolation. Tebakan tertinggi 49, di bawah maksimum training set 56',
          },
          {
            code: 'HistGradientBoostingRegressor(random_state=0)',
            note: 'Gradient boosting dengan paling banyak 255 bin per fitur, cepat untuk data besar',
          },
          {
            code: 'DecisionTreeClassifier(max_depth=2, random_state=0)',
            note: 'Decision tree dangkal yang aturannya bisa dibaca',
          },
          {
            code: 'export_text(pohon, feature_names=fitur)',
            note: 'Tanpa `feature_names`, nama fitur menjadi `feature_2` dan seterusnya',
          },
          {
            code: 'model.feature_importances_',
            note: 'Impurity importance dari training set, jumlahnya 1. Condong ke kolom dengan banyak nilai',
          },
          {
            code: 'permutation_importance(model, X_uji, y_uji, scoring="roc_auc", n_repeats=30, random_state=0)',
            note: 'Hasilnya di `importances_mean` dan `importances_std`. Ukur di data yang tidak dipakai melatih',
          },
        ],
      },
      {
        title: 'Tanpa label',
        lang: 'python',
        rows: [
          {
            code: 'KMeans(n_clusters=3, n_init=10, random_state=0).fit(Z)',
            note: '`Z` hasil `StandardScaler`, karena k-means bekerja dengan jarak',
          },
          {
            code: 'scaler.inverse_transform(km.cluster_centers_)',
            note: 'Centroid kembali ke satuan asli, hari, kunjungan, dan rupiah',
          },
          {
            code: 'silhouette_score(Z, km.labels_)',
            note: 'Butuh minimal dua kelompok. Bandingkan dengan data acak seragam',
          },
          {
            code: 'PCA().fit(Z).explained_variance_ratio_',
            note: 'Bagian sebaran setiap komponen, jumlahnya 1',
          },
          {
            code: 'pca.components_',
            note: 'Loading, satu baris per komponen dan satu kolom per fitur',
          },
          {
            code: 'PCA(n_components=2).fit_transform(Z)',
            note: 'Dua angka per baris untuk digambar',
          },
        ],
      },
      {
        title: 'Menyimpan model',
        lang: 'python',
        rows: [
          {
            code: 'joblib.dump(pipe, "model.joblib")',
            note: 'Menyimpan seluruh pipeline. Simpan hanya sesudah `fit`',
          },
          {
            code: 'joblib.load("model.joblib")',
            note: 'Bisa menjalankan kode apa pun. Hanya untuk file yang dibuat sendiri',
          },
          { code: 'sklearn.__version__', note: 'Catat di metadata. Versi saat memuat harus sama' },
          {
            code: 'clone(pipe)',
            note: 'Salinan baru yang belum dilatih, model lama tidak tertimpa',
          },
        ],
      },
    ],
  },
  /* ================================================================ Python */
  {
    slug: 'python-dasar',
    title: 'Python Dasar',
    group: 'Python',
    summary:
      'Sintaks Python Dasar yang paling sering dicari ulang, dari menjalankan script sampai list, dict, dan set. Setiap baris Python dijalankan di Python 3.14.10, dan hasilnya ditulis apa adanya.',
    sections: [
      {
        title: 'Menjalankan Python',
        lang: 'bash',
        rows: [
          {
            code: 'python3 --version',
            note: 'Versi yang terpanggil. Materi ini memakai Python 3.14.10',
          },
          {
            code: 'which python3',
            note: 'Alamat program yang terpanggil. Di Windows `where python`',
          },
          { code: 'python3 halo.py', note: 'Jalankan script dari folder tempat file itu disimpan' },
          {
            code: 'python3 -c "print(2 ** 10)"',
            note: 'Jalankan satu baris tanpa membuat file, hasil 1024',
          },
          { code: 'python3', note: 'Buka REPL di prompt `>>>`. Ketik `exit` untuk menutupnya' },
          {
            code: 'py -V:3.14 struk.py',
            note: 'Di Windows, jalankan dengan Python 3.14 lewat install manager',
          },
        ],
      },
      {
        title: 'Angka dan teks',
        lang: 'python',
        rows: [
          { code: '7 / 2', note: 'Pembagian biasa selalu menghasilkan float, hasil 3.5' },
          { code: '86000 // 3, 86000 % 3', note: 'Bagi bulat dan sisanya, hasil `(28666, 2)`' },
          { code: '2 ** 10', note: 'Pangkat, hasil 1024' },
          { code: 'round(2.5), round(3.5)', note: 'Pembulatan ke genap, hasil `(2, 4)`' },
          { code: 'int("18000") + 2000', note: 'Teks menjadi angka sebelum dihitung, hasil 20000' },
          {
            code: '" kp-01 ".strip().upper()',
            note: "Rapikan ketikan sebelum dicocokkan, hasil `'KP-01'`",
          },
          {
            code: '"Kopi susu"[:4], "Kopi susu"[-4:]',
            note: "Potong dari depan dan dari belakang, hasil `('Kopi', 'susu')`",
          },
          { code: 'f"{54000:,}".replace(",", ".")', note: "Titik ribuan, hasil `'54.000'`" },
          {
            code: 'f"{\'Latte\':<10}{2:>3}"',
            note: 'Rata kiri lebar 10 lalu rata kanan lebar 3, untuk kolom struk',
          },
          {
            code: 'f"{total=}"',
            note: "Cetak ekspresi beserta nilainya saat memeriksa, hasil `'total=56000'`",
          },
        ],
      },
      {
        title: 'Kondisi dan perulangan',
        lang: 'python',
        rows: [
          {
            code: '"member" if member else "umum"',
            note: 'Pilih satu dari dua nilai dalam satu baris',
          },
          {
            code: '50000 <= total < 100000',
            note: 'Chained comparison, sama dengan dua perbandingan yang digabung `and`',
          },
          {
            code: 'teks.isdigit() and int(teks) > 0',
            note: 'Short-circuit, `int` tidak dijalankan bila teksnya bukan angka',
          },
          {
            code: 'for i in range(1, 4):',
            note: 'Ulang untuk 1, 2, dan 3. Batas akhirnya tidak ikut',
          },
          {
            code: 'for nomor, menu in enumerate(menus, start=1):',
            note: 'Ulang dengan nomor urut mulai 1',
          },
          {
            code: 'for menu, harga in zip(menus, hargas):',
            note: 'Ulang dua list sejajar bersama-sama',
          },
          {
            code: 'while True:',
            note: 'Ulang terus sampai `break`, pola untuk menunggu kata selesai',
          },
          { code: 'case "KP-01" | "KP-02":', note: 'Dua pola dalam satu `case`' },
          { code: 'case _:', note: 'Menangkap semua yang tidak cocok dengan pola di atasnya' },
        ],
      },
      {
        title: 'List, tuple, dict, dan set',
        lang: 'python',
        rows: [
          { code: 'pesanan.append("Latte")', note: 'Tambah satu isi di akhir list' },
          { code: 'terakhir = pesanan.pop()', note: 'Ambil sekaligus buang isi terakhir' },
          {
            code: 'sorted(hargas, reverse=True)',
            note: 'List baru terurut menurun. `hargas.sort()` mengembalikan `None`',
          },
          {
            code: 'kode, nama, harga = ("KP-01", "Kopi susu", 18000)',
            note: 'Bongkar tuple ke tiga nama sekaligus',
          },
          {
            code: 'pertama, *sisanya = ["KP-01", "KP-02", "TH-01"]',
            note: "Nama berbintang menampung sisanya, hasil `['KP-02', 'TH-01']`",
          },
          {
            code: 'MENU.get("XX-99", 0)',
            note: 'Nilai cadangan bila kunci tidak ada, tanpa `KeyError`',
          },
          { code: 'for kode, harga in MENU.items():', note: 'Ulang kunci dan nilai sekaligus' },
          {
            code: 'sorted(set(pagi) & set(sore))',
            note: 'Yang ada di keduanya. Tampilkan lewat `sorted` karena set tanpa urutan',
          },
          { code: '[h for h in hargas if h >= 18000]', note: 'List comprehension dengan saringan' },
          {
            code: 'b = a.copy()',
            note: 'Shallow copy. `b = a` hanya memberi nama kedua untuk list yang sama',
          },
          {
            code: '[[] for _ in range(3)]',
            note: 'Tiga list kosong terpisah. `[[]] * 3` mengulang satu list yang sama',
          },
        ],
      },
    ],
  },
  {
    slug: 'python-fungsi',
    title: 'Fungsi Python',
    group: 'Python',
    summary:
      'Fungsi dari Python Dasar Bab 5 dalam satu halaman, dari def dan parameter sampai lambda, rekursi, import, dan assert. Setiap baris dijalankan di Python 3.14.10.',
    sections: [
      {
        title: 'Mendefinisikan dan memanggil',
        lang: 'python',
        rows: [
          {
            code: 'def subtotal(harga, jumlah):',
            note: 'Definisi fungsi. Isinya baru berjalan saat dipanggil',
          },
          {
            code: 'return harga * jumlah',
            note: 'Kirim hasil ke pemanggil dan akhiri fungsi. Tanpa `return` hasilnya `None`',
          },
          {
            code: 'subtotal(jumlah=3, harga=18000)',
            note: 'Keyword argument, urutannya bebas, hasil 54000',
          },
          {
            code: 'def total_bayar(total, persen=0):',
            note: 'Parameter dengan nilai default boleh tidak diisi',
          },
          {
            code: 'def tambah(menu, pesanan=None):',
            note: 'Default `None` untuk wadah, lalu buat list baru di dalam fungsi',
          },
          {
            code: 'def total_semua(*hargas):',
            note: 'Tampung positional argument sisa sebagai tuple',
          },
          {
            code: 'def catat(menu, **keterangan):',
            note: 'Tampung keyword argument sisa sebagai dict',
          },
          {
            code: 'def bayar(total, *, member=False):',
            note: 'Parameter sesudah `*` hanya bisa diisi dengan nama',
          },
          { code: 'subtotal(*(18000, 3))', note: 'Bongkar tuple menjadi argumen, hasil 54000' },
          { code: 'format_rupiah.__doc__', note: 'Baca docstring sebuah fungsi' },
        ],
      },
      {
        title: 'Scope',
        lang: 'python',
        rows: [
          {
            code: 'total = tambah(total, 18000)',
            note: 'Masuk lewat parameter, keluar lewat `return`. Pilih bentuk ini lebih dulu',
          },
          {
            code: 'global total',
            note: 'Izinkan fungsi mengubah variabel tingkat file. Tulis di baris pertama isi fungsi',
          },
          {
            code: 'nonlocal jumlah',
            note: 'Izinkan fungsi dalam mengubah variabel milik fungsi yang melingkupi',
          },
        ],
      },
      {
        title: 'Fungsi sebagai nilai',
        lang: 'python',
        rows: [
          {
            code: 'sorted(transaksi, key=lambda t: t[1])',
            note: 'Urutkan menurut bagian kedua setiap tuple',
          },
          {
            code: 'max(menus, key=len)',
            note: 'Nama terpanjang. Kirim fungsinya tanpa kurung, bukan `len()`',
          },
          {
            code: 'list(map(format_rupiah, hargas))',
            note: 'Terapkan fungsi ke setiap isi. Tanpa `list`, yang tercetak objek map',
          },
          {
            code: '[format_rupiah(h) for h in hargas]',
            note: 'Hasil yang sama dengan comprehension, biasanya lebih mudah dibaca',
          },
          {
            code: 'buat_diskon(10)(20000)',
            note: 'Closure yang mengingat persen 10, hasil 18000',
          },
        ],
      },
      {
        title: 'Rekursi, modul, dan uji',
        lang: 'python',
        rows: [
          {
            code: 'sys.getrecursionlimit()',
            note: 'Batas kedalaman rekursi, 1000 di Python 3.14.10',
          },
          {
            code: 'isinstance(bagian, list)',
            note: 'Periksa jenis nilai, misalnya saat menelusuri data bersarang',
          },
          {
            code: 'from kasir_fungsi import persen_diskon',
            note: 'Ambil fungsi dari `kasir_fungsi.py` di folder yang sama',
          },
          {
            code: 'if __name__ == "__main__":',
            note: 'Kode di bawahnya hanya berjalan bila file dijalankan langsung',
          },
          {
            code: 'assert persen_diskon(50000, True) == 5',
            note: 'Uji tepat di batas aturan. `python3 -O` membuang semua `assert`',
          },
        ],
      },
    ],
  },
  {
    slug: 'python-menengah',
    title: 'Python Menengah',
    group: 'Python',
    summary:
      'Modul, virtual environment, pip, exception, logging, file, CSV, JSON, dan tanggal dari Python Menengah Bab 1 sampai 3 dalam satu halaman. Setiap baris dijalankan di Python 3.14.10.',
    sections: [
      {
        title: 'Modul dan lingkungan',
        lang: 'bash',
        rows: [
          {
            code: 'python3 -m venv .venv',
            note: 'Buat venv di folder `.venv`, lengkap dengan `.gitignore` sendiri. Tidak mencetak apa pun',
          },
          {
            code: 'source .venv/bin/activate',
            note: '`python` dan `pip` kini menunjuk `.venv/bin`, dan prompt berubah menjadi `(.venv) $`',
          },
          {
            code: 'python -m pip install pytest==9.2.0',
            note: 'Pasang versi tepat. iniconfig, packaging, pluggy, dan pygments ikut terpasang',
          },
          {
            code: 'python -m pip freeze > requirements.txt',
            note: 'Catat setiap library dengan versi tepatnya, seperti `pytest==9.2.0`',
          },
          {
            code: 'python -m pip install -r requirements.txt',
            note: 'Pasang versi yang sama persis di venv lain',
          },
          {
            code: 'deactivate',
            note: 'Matikan venv. `python` kembali menunjuk Python di luar venv',
          },
          {
            code: 'python3 -m kopi_pagi.cetak',
            note: 'Jalankan modul di dalam package. Lewat path file, relative import-nya gagal',
          },
        ],
      },
      {
        title: 'Exception',
        lang: 'python',
        rows: [
          {
            code: 'except ValueError as err:',
            note: 'Tangkap satu jenis exception dan beri nama objeknya untuk dibaca',
          },
          {
            code: 'except (ValueError, ZeroDivisionError) as err:',
            note: 'Beberapa jenis sekaligus. Bersama `as`, kurungnya tetap wajib di Python 3.14',
          },
          { code: 'else:', note: 'Dijalankan hanya bila blok `try` selesai tanpa exception' },
          {
            code: 'finally:',
            note: 'Selalu dijalankan, termasuk saat `try` keluar lewat `return`',
          },
          {
            code: 'raise ValueError(f"uang kurang {total - uang}")',
            note: 'Munculkan exception dengan sengaja. Sisa fungsi tidak dijalankan',
          },
          {
            code: 'raise',
            note: 'Tanpa argumen di dalam `except`, teruskan exception yang sedang ditangani ke pemanggil',
          },
          {
            code: 'raise ValueError("kode menu tidak dikenal") from err',
            note: 'Sambungkan ke penyebabnya. Traceback menyebut direct cause',
          },
          {
            code: 'err.add_note("baris ke-3")',
            note: 'Tempel keterangan yang tercetak di bawah pesan exception',
          },
          {
            code: 'class StokHabisError(Exception):',
            note: 'Exception buatan sendiri. Turunkan dari `Exception`, bukan `BaseException`',
          },
          {
            code: 'except* KeyError as grup:',
            note: 'Ambil sub-exception yang cocok dari `ExceptionGroup`, sisanya diteruskan',
          },
        ],
      },
      {
        title: 'logging',
        lang: 'python',
        rows: [
          {
            code: 'logger = logging.getLogger(__name__)',
            note: 'Satu logger per modul. Di script yang dijalankan langsung namanya `__main__`',
          },
          {
            code: 'logging.basicConfig(level=logging.DEBUG, format="%(levelname)s %(message)s")',
            note: 'Atur sekali di awal program. Tanpa ini hanya WARNING ke atas yang tampil',
          },
          {
            code: 'logger.warning("Stok %s tinggal %d", "croissant", 2)',
            note: 'Tercetak `WARNING Stok croissant tinggal 2` di stderr, bukan stdout',
          },
          {
            code: 'logger.exception("Jumlah %r dilewati", teks)',
            note: 'Di dalam `except`, catat level ERROR beserta traceback-nya',
          },
        ],
      },
      {
        title: 'File, CSV, dan JSON',
        lang: 'python',
        rows: [
          {
            code: 'with open("setoran.txt", "a", encoding="utf-8") as f:',
            note: 'Tambah di akhir. `"w"` mengosongkan, `"x"` menolak file yang sudah ada',
          },
          {
            code: 'FOLDER = Path(__file__).parent',
            note: 'Folder tempat script berada, apa pun folder kerja terminalnya',
          },
          {
            code: 'FOLDER / "data" / "menu.json"',
            note: 'Rangkai path dengan `/`. Hasilnya `PosixPath` di Linux dan macOS',
          },
          {
            code: 'folder.mkdir(parents=True, exist_ok=True)',
            note: 'Buat folder beserta induknya. Aman dijalankan dua kali',
          },
          {
            code: 'path.read_text(encoding="utf-8")',
            note: 'Baca seluruh isi file sebagai satu string',
          },
          {
            code: 'sorted(data.glob("*/setoran.txt"))',
            note: 'Cari file berpola di setiap subfolder, lalu urutkan',
          },
          {
            code: 'open(path, newline="", encoding="utf-8")',
            note: 'Cara membuka file CSV menurut dokumentasi `csv`',
          },
          {
            code: 'csv.DictReader(f)',
            note: 'Setiap baris menjadi dict. `"Roti bakar, keju"` tetap satu kolom',
          },
          {
            code: 'encoding="utf-8-sig"',
            note: 'Untuk CSV berawalan BOM. Tanpa ini kolom pertama terbaca `\\ufeffid`',
          },
          {
            code: 'json.dumps(data, indent=2, ensure_ascii=False)',
            note: 'Data menjadi teks JSON rapi. Tanpa `ensure_ascii=False`, é ditulis `\\u00e9`',
          },
          {
            code: 'json.dump(data, f, indent=2, ensure_ascii=False)',
            note: 'Tulis JSON langsung ke file object. Pasangannya `json.load(f)`',
          },
          {
            code: 'json.loads(json.dumps({1: ("Kopi susu", 18000)}))',
            note: "Hasilnya `{'1': ['Kopi susu', 18000]}`. Kunci menjadi string, tuple menjadi list",
          },
          {
            code: 'except json.JSONDecodeError as err:',
            note: 'Teks bukan JSON yang sah. Koma berlebih disebut `Illegal trailing comma`',
          },
        ],
      },
      {
        title: 'Tanggal dan waktu',
        lang: 'python',
        rows: [
          {
            code: 'WIB = ZoneInfo("Asia/Jakarta")',
            note: 'Zona dari database IANA. WITA `Asia/Makassar`, WIT `Asia/Jayapura`',
          },
          {
            code: 'datetime.fromisoformat("2026-11-21T00:05:00+00:00").astimezone(WIB)',
            note: 'Waktu UTC menjadi `2026-11-21 07:05:00+07:00`',
          },
          { code: 'date.fromisoformat("2026-11-21")', note: 'Teks ISO 8601 menjadi `date`' },
          {
            code: 'date(2026, 11, 21) + timedelta(days=30)',
            note: 'Tanggal 30 hari kemudian, `2026-12-21`',
          },
          {
            code: 'waktu.strftime("%d-%m-%Y %H.%M")',
            note: 'Tanggal menjadi teks, seperti `21-11-2026 07.05`',
          },
          {
            code: 'datetime.strptime("21-11-2026", "%d-%m-%Y")',
            note: 'Teks berformat lain menjadi `datetime`',
          },
          {
            code: 'datetime(2026, 11, 21, 7, 5) < pesanan',
            note: "Naive dibanding aware ditolak dengan `can't compare offset-naive and offset-aware`",
          },
        ],
      },
    ],
  },
  {
    slug: 'python-class-dan-alat',
    title: 'Class dan Alat Python',
    group: 'Python',
    summary:
      'Class, dataclass, enum, collections, regular expression, dan argparse dari Python Menengah Bab 4 dan 5 dalam satu halaman. Setiap baris dijalankan di Python 3.14.10.',
    sections: [
      {
        title: 'Class',
        lang: 'python',
        rows: [
          {
            code: 'class Menu:',
            note: 'Cetakan objek. Nama class memakai huruf besar di awal setiap kata',
          },
          {
            code: 'def __init__(self, kode, nama, harga):',
            note: 'Dijalankan saat instance dibuat. Atribut diisi lewat `self`',
          },
          {
            code: '@property',
            note: 'Getter. Dibaca seperti atribut biasa, `kopi.harga`, tetapi lewat method',
          },
          {
            code: '@harga.setter',
            note: 'Periksa nilai baru. Tanpa setter, penugasan ditolak dengan `AttributeError`',
          },
          {
            code: '@classmethod',
            note: 'Terima class sebagai `cls`, cocok untuk cara lain membuat instance seperti `Menu.dari_dict`',
          },
          {
            code: '@staticmethod',
            note: 'Fungsi biasa di dalam class, seperti `Menu.format_rupiah(1250000)`',
          },
          {
            code: 'def __repr__(self):',
            note: 'Tampilan untuk `repr()` dan REPL. `__str__` untuk `print()`',
          },
          {
            code: 'def __eq__(self, other):',
            note: 'Arti `==`. Kembalikan `NotImplemented` untuk objek jenis lain',
          },
          {
            code: 'def __hash__(self):',
            note: 'Wajib bila menulis `__eq__` dan objeknya mau masuk set',
          },
          {
            code: 'def __lt__(self, other):',
            note: 'Arti `<`, dipakai `sorted` untuk mengurutkan',
          },
          {
            code: 'class Minuman(Menu):',
            note: 'Turunan yang mewarisi semua atribut dan method `Menu`',
          },
          {
            code: 'super().__init__(kode, nama, harga)',
            note: 'Jalankan `__init__` milik induk dari dalam turunan',
          },
          {
            code: 'Minuman.__mro__',
            note: 'Urutan pencarian method, `Minuman`, `Menu`, lalu `object`',
          },
        ],
      },
      {
        title: 'dataclass dan Enum',
        lang: 'python',
        rows: [
          {
            code: '@dataclass(frozen=True)',
            note: '`__init__`, `__repr__`, `__eq__`, dan `__hash__` dibuat otomatis, field tidak bisa diubah',
          },
          {
            code: 'item: list = field(default_factory=list)',
            note: 'List baru untuk setiap instance, bukan satu list bersama',
          },
          {
            code: 'def __post_init__(self):',
            note: 'Tempat validasi. Anotasi tipe sendiri tidak pernah diperiksa',
          },
          { code: 'asdict(kopi)', note: 'Dataclass menjadi dict, siap ditulis ke JSON' },
          {
            code: 'class StatusPesanan(Enum):',
            note: 'Pilihan tetap. `StatusPesanan.BARU == 1` bernilai False, bandingkan `.value`',
          },
          {
            code: 'StatusPesanan(2)',
            note: 'Ambil member dari nilainya. Nilai asing memunculkan `ValueError`',
          },
          {
            code: 'class Ukuran(StrEnum):',
            note: 'Member sekaligus string. Dengan `auto()`, `Ukuran.SEDANG == "sedang"`',
          },
        ],
      },
      {
        title: 'collections',
        lang: 'python',
        rows: [
          {
            code: 'terjual = Counter(pesanan)',
            note: "Hitung setiap isi, seperti `Counter({'KP-01': 3, 'MK-05': 2, 'KP-03': 1})`",
          },
          {
            code: 'terjual.most_common(2)',
            note: 'Dua teratas. Hitungan sama diurutkan menurut urutan pertama muncul',
          },
          {
            code: 'terjual["KP-09"]',
            note: 'Kunci yang tidak ada bernilai 0, tanpa `KeyError` dan tanpa ikut tersimpan',
          },
          { code: 'terjual.total()', note: 'Jumlah semua hitungan, 6 untuk enam pesanan' },
          { code: 'pagi + siang', note: 'Jumlahkan dua Counter per kunci' },
          {
            code: 'per_meja = defaultdict(list)',
            note: 'List kosong dibuat otomatis untuk kunci baru',
          },
          {
            code: 'terakhir = deque(maxlen=3)',
            note: 'Simpan tiga isi terakhir. Isi terlama dibuang otomatis',
          },
          {
            code: 'antrean.popleft()',
            note: 'Ambil dari depan antrean. Cepat di kedua ujung, tidak seperti `pop(0)` pada list',
          },
        ],
      },
      {
        title: 'Regular expression',
        lang: 'python',
        rows: [
          {
            code: 're.fullmatch(r"[A-Z]{2}-\\d{2}", kode)',
            note: 'Seluruh teks harus cocok. `KP-012` dan `kp-01` memberi None',
          },
          {
            code: 're.match(r"[A-Z]{2}-\\d{2}", "KP-012")',
            note: 'Hanya memeriksa awal teks, sehingga tetap cocok sebagai `KP-01`',
          },
          {
            code: 're.search(r"Meja (?P<meja>\\d+)", catatan)',
            note: 'Cari di mana saja. `cocok["meja"]` mengambil named group',
          },
          {
            code: 're.findall(r"(\\d+)x ([A-Z]{2}-\\d{2})", catatan)',
            note: 'Semua kecocokan, satu tuple per kecocokan bila pola punya group',
          },
          {
            code: 're.sub(r"\\D", "", nomor)',
            note: 'Hapus semua yang bukan angka dari nomor telepon',
          },
          {
            code: 'POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")',
            note: 'Simpan pola untuk dipakai berulang',
          },
          { code: 'flags=re.IGNORECASE', note: 'Abaikan beda huruf besar dan kecil' },
          { code: 'r"\\d+"', note: 'Raw string. Tanpa `r`, `"\\d+"` memunculkan `SyntaxWarning`' },
        ],
      },
      {
        title: 'argparse',
        lang: 'python',
        rows: [
          {
            code: 'parser = argparse.ArgumentParser(description="Laporan harian Kopi Pagi.", suggest_on_error=True)',
            note: 'Pesan help dibuat otomatis. `suggest_on_error` baru di Python 3.14',
          },
          {
            code: 'parser.add_argument("tanggal", type=date.fromisoformat)',
            note: 'Positional argument yang langsung menjadi `date`',
          },
          {
            code: 'parser.add_argument("--top", type=int, default=3, metavar="N")',
            note: 'Optional argument dengan default. `metavar` memendekkan baris usage',
          },
          {
            code: 'parser.add_argument("-v", "--verbose", action="store_true")',
            note: 'Flag tanpa nilai, False bila tidak ditulis',
          },
          {
            code: 'choices=["teks", "json", "semua"]',
            note: "Batasi pilihan. Ketikan `jsn` dijawab `maybe you meant 'json'?`",
          },
          {
            code: 'args = parser.parse_args()',
            note: 'Hasilnya `Namespace`. `--batas-stok` dibaca sebagai `args.batas_stok`',
          },
          {
            code: 'sys.exit(main())',
            note: 'Teruskan angka dari `main` sebagai status keluar. Salah pakai argparse keluar 2',
          },
        ],
      },
    ],
  },
  {
    slug: 'python-mahir',
    title: 'Python Mahir',
    group: 'Python',
    summary:
      'Iterator, generator, itertools, decorator, functools, context manager, type hints, dan mypy dari Python Mahir Bab 1 sampai 3 dalam satu halaman. Setiap baris dijalankan di Python 3.14.10.',
    sections: [
      {
        title: 'Iterator dan generator',
        lang: 'python',
        rows: [
          {
            code: 'it = iter([18000, 15000])',
            note: 'Ubah iterable menjadi iterator, lalu `next(it)` memberi 18000',
          },
          {
            code: 'next(it, None)',
            note: 'Nilai pengganti saat iterator habis, tanpa `StopIteration`',
          },
          {
            code: 'yield baris.strip()',
            note: 'Fungsi berisi `yield` menjadi generator, isinya baru berjalan saat diminta',
          },
          {
            code: 'yield from daftar',
            note: 'Berikan semua isi `daftar` satu per satu',
          },
          {
            code: '(h * 90 // 100 for h in harga)',
            note: 'Generator expression, lazy dan habis sekali jalan',
          },
          {
            code: 'islice(gen, 3)',
            note: 'Tiga isi pertama dari iterator apa pun, termasuk generator tanpa akhir',
          },
          {
            code: 'groupby(sorted(data, key=kunci), key=kunci)',
            note: 'Kelompokkan isi yang berurutan. Urutkan dulu dengan kunci yang sama',
          },
          {
            code: 'batched(ids, 3, strict=True)',
            note: 'Potongan tiga, dan potongan terakhir yang kurang memunculkan `ValueError`',
          },
          {
            code: 'accumulate([18000, 15000, 22000])',
            note: 'Total berjalan 18000, 33000, lalu 55000',
          },
        ],
      },
      {
        title: 'Decorator dan functools',
        lang: 'python',
        rows: [
          {
            code: '@wraps(fungsi)',
            note: 'Salin nama dan docstring fungsi asli ke wrapper',
          },
          {
            code: 'def wrapper(*args, **kwargs):',
            note: 'Terima argumen apa pun lalu teruskan ke `fungsi(*args, **kwargs)`',
          },
          {
            code: '@coba_lagi(3)',
            note: 'Decorator factory selalu dengan kurung. Tanpa kurung hasilnya fungsi wrapper',
          },
          {
            code: '@cache',
            note: "Simpan hasil per argumen. Argumen list ditolak dengan `unhashable type: 'list'`",
          },
          {
            code: '@lru_cache(maxsize=128)',
            note: 'Cache berbatas, isi yang paling lama tidak dipakai dibuang lebih dulu',
          },
          {
            code: 'harga.cache_info()',
            note: 'Jumlah hits, misses, dan isi cache saat ini',
          },
          {
            code: 'partial(diskon, persen=10)',
            note: 'Fungsi baru dengan sebagian argumen dibekukan',
          },
        ],
      },
      {
        title: 'Context manager',
        lang: 'python',
        rows: [
          {
            code: 'def __enter__(self):',
            note: 'Dijalankan saat masuk `with`. Nilai kembaliannya diberikan ke nama sesudah `as`',
          },
          {
            code: 'def __exit__(self, jenis, nilai, tb):',
            note: 'Selalu dijalankan. Nilai benar yang dikembalikan meredam exception',
          },
          {
            code: '@contextmanager',
            note: 'Context manager dari generator, kode sesudah `yield` menjadi penutupnya',
          },
          {
            code: 'yield laci',
            note: 'Taruh di dalam `try` dengan `finally`, supaya penutup tetap berjalan saat ada exception',
          },
          {
            code: 'with suppress(FileNotFoundError):',
            note: 'Redam satu jenis exception dengan sengaja',
          },
          {
            code: 'with redirect_stdout(buffer):',
            note: 'Belokkan `print` sementara ke `io.StringIO`',
          },
          {
            code: 'with chdir(folder):',
            note: 'Pindah folder aktif selama blok, lalu kembali. Tidak aman untuk thread',
          },
          {
            code: 'with ExitStack() as tumpukan:',
            note: 'Gabungkan context manager yang jumlahnya baru diketahui saat berjalan',
          },
        ],
      },
      {
        title: 'Type hints',
        lang: 'python',
        rows: [
          {
            code: 'def subtotal(harga: int, jumlah: int) -> int:',
            note: 'Anotasi parameter dan nilai kembali. Python tidak memeriksanya saat berjalan',
          },
          {
            code: 'harga: int | None = None',
            note: 'Boleh kosong. Tangani `is None` sebelum dipakai',
          },
          {
            code: 'def total(isi: Iterable[int]) -> int:',
            note: 'Terima list, tuple, maupun generator, diambil dari `collections.abc`',
          },
          {
            code: 'type AturanDiskon = Callable[[int], int]',
            note: 'Alias tipe dengan pernyataan `type`, sejak Python 3.12',
          },
          {
            code: 'Literal["teks", "json", "semua"]',
            note: 'Hanya menerima nilai yang ditulis langsung',
          },
          {
            code: 'def pertama[T](isi: Sequence[T]) -> T:',
            note: 'Generic dengan tipe parameter, sejak Python 3.12',
          },
          {
            code: 'class BisaMasukStruk(Protocol):',
            note: 'Static duck typing, class lain cukup punya method yang didaftar',
          },
          {
            code: 'class Ringkasan(TypedDict):',
            note: 'Dict dengan kunci tertentu. Saat berjalan tetap dict biasa',
          },
          {
            code: 'reveal_type(total)',
            note: 'mypy mencetak tipe tebakannya, Python mencetak tipe saat berjalan',
          },
        ],
      },
      {
        title: 'mypy',
        lang: 'bash',
        rows: [
          {
            code: 'mypy laporan.py',
            note: 'Periksa tipe tanpa menjalankan. Fungsi tanpa anotasi dilewati',
          },
          {
            code: 'mypy --check-untyped-defs label_total.py',
            note: 'Ikut periksa isi fungsi yang belum beranotasi',
          },
          {
            code: 'mypy --strict src tests',
            note: 'Mode ketat, fungsi tanpa anotasi ditolak dengan `[no-untyped-def]`',
          },
        ],
      },
    ],
  },
  {
    slug: 'python-uji-package-concurrency',
    title: 'Uji, Package, dan Concurrency Python',
    group: 'Python',
    summary:
      'pytest, packaging dengan pyproject.toml, pengukuran performa, thread, proses, dan asyncio dari Python Mahir Bab 4 sampai 6 dalam satu halaman. Setiap baris dijalankan di Python 3.14.10.',
    sections: [
      {
        title: 'pytest',
        lang: 'python',
        rows: [
          {
            code: 'def test_subtotal():',
            note: 'Fungsi uji di file `test_*.py`. Tanpa `assert`, uji selalu lulus',
          },
          {
            code: '@pytest.fixture',
            note: 'Persiapan yang diminta lewat nama parameter. Setiap uji mendapat hasil baru',
          },
          {
            code: 'def test_stok(tmp_path):',
            note: 'Folder sementara yang unik untuk setiap uji',
          },
          {
            code: '@pytest.mark.parametrize("total, diskon", [(49_999, 0), (50_000, 5000)])',
            note: 'Satu uji untuk setiap kumpulan data',
          },
          {
            code: 'with pytest.raises(ValueError, match="XX-00"):',
            note: 'Gagal dengan `DID NOT RAISE` bila exception tidak muncul',
          },
          {
            code: 'assert rata == pytest.approx(18333.33, abs=0.01)',
            note: 'Bandingkan float dengan toleransi',
          },
          {
            code: 'monkeypatch.setattr(kasir, "harga_dari_server", palsu)',
            note: 'Ganti di modul yang memakainya, dikembalikan setelah uji',
          },
          {
            code: 'capsys.readouterr().out',
            note: 'Keluaran `print` sejauh ini. Pembacaan kedua kosong',
          },
          {
            code: '@pytest.mark.xfail(raises=KeyError, strict=True)',
            note: 'Bug yang ditunda. Setelah diperbaiki, uji gagal dengan `XPASS(strict)`',
          },
          {
            code: 'with pytest.RaisesGroup(ConnectionError):',
            note: 'Periksa `ExceptionGroup`, misalnya dari `TaskGroup`',
          },
        ],
      },
      {
        title: 'Package',
        lang: 'bash',
        rows: [
          {
            code: 'python -m pip install build==1.6.1',
            note: 'Pasang build frontend di venv project',
          },
          {
            code: 'python -m build',
            note: 'Buat sdist `.tar.gz` dan wheel `.whl` di folder `dist`',
          },
          {
            code: 'python -m zipfile -l dist/kopi_laporan-0.1.0-py3-none-any.whl',
            note: 'Periksa isi wheel sebelum dikirim',
          },
          {
            code: 'python -m pip install -e .',
            note: 'Editable install. Pasang ulang setelah versi atau script berubah',
          },
          {
            code: 'python -m pip install --group dev',
            note: 'Pasang dependency group dari `pyproject.toml` di folder aktif',
          },
          {
            code: 'python -m pip show -f kopi-laporan',
            note: 'Daftar semua file yang dipasang, termasuk script di `bin`',
          },
          {
            code: "python3 -c \"import tomllib; tomllib.load(open('pyproject.toml', 'rb'))\"",
            note: 'Periksa TOML. Tidak ada keluaran berarti file-nya sah',
          },
        ],
      },
      {
        title: 'pyproject.toml',
        lang: 'toml',
        rows: [
          {
            code: 'requires = ["hatchling==1.33.0"]',
            note: 'Build backend di `[build-system]`, dipasang otomatis oleh frontend',
          },
          {
            code: 'version = "0.1.0"',
            note: 'Selalu bertanda kutip. Tanpa kutip, 0.10 dibaca sebagai 0.1',
          },
          {
            code: 'requires-python = ">=3.14"',
            note: 'pip menolak memasang di Python yang lebih lama',
          },
          {
            code: 'laporan-kopi = "kopi_laporan.cli:main"',
            note: 'Di `[project.scripts]`. Fungsinya dipanggil tanpa argumen',
          },
          {
            code: 'dependencies = ["tzdata; sys_platform == \'win32\'"]',
            note: 'Dependency yang hanya dipasang di Windows',
          },
          {
            code: 'dev = [{ include-group = "test" }, "mypy==2.4.1"]',
            note: 'Dependency group, tidak ikut metadata package',
          },
        ],
      },
      {
        title: 'Mengukur',
        lang: 'python',
        rows: [
          {
            code: 'min(timeit.repeat(fungsi, number=3, repeat=3))',
            note: 'Waktu terbaik dari beberapa pengukuran',
          },
          {
            code: 'with cProfile.Profile() as profil:',
            note: 'Catat setiap fungsi yang dipanggil di dalam blok',
          },
          {
            code: 'pstats.Stats(profil).sort_stats("cumulative").print_stats(2)',
            note: 'Dua fungsi dengan `cumtime` terbesar',
          },
        ],
      },
      {
        title: 'Thread dan proses',
        lang: 'python',
        rows: [
          {
            code: 'with ThreadPoolExecutor(max_workers=4) as pelaksana:',
            note: 'Untuk pekerjaan menunggu. Keluar blok berarti semua selesai',
          },
          {
            code: 'pelaksana.map(kirim_laporan, CABANG)',
            note: 'Hasil sesuai urutan masukan. Exception muncul saat hasilnya diambil',
          },
          {
            code: 'future = pelaksana.submit(kirim_laporan, "Medan")',
            note: 'Satu pekerjaan, hasil atau exception lewat `future.result()`',
          },
          {
            code: 'with kunci:',
            note: '`threading.Lock` sebagai context manager untuk data bersama',
          },
          {
            code: 'ProcessPoolExecutor(max_workers=4)',
            note: 'Hitungan murni di proses lain, dengan `if __name__ == "__main__":`',
          },
          {
            code: 'InterpreterPoolExecutor(max_workers=4)',
            note: 'Baru di Python 3.14, interpreter dengan GIL sendiri di satu proses',
          },
          {
            code: 'sys._is_gil_enabled()',
            note: '`True` di build bawaan CPython',
          },
        ],
      },
      {
        title: 'asyncio',
        lang: 'python',
        rows: [
          {
            code: 'async def kirim_laporan(cabang):',
            note: 'Coroutine. Memanggilnya hanya membuat objek coroutine',
          },
          {
            code: 'asyncio.run(main())',
            note: 'Jalankan coroutine utama dengan event loop baru',
          },
          {
            code: 'await asyncio.gather(*tugas)',
            note: 'Jalankan bersamaan, hasil sesuai urutan masukan',
          },
          {
            code: 'await asyncio.sleep(0.3)',
            note: 'Tunggu tanpa menahan event loop. `time.sleep` menahannya',
          },
          {
            code: 'await asyncio.to_thread(kirim_lama, cabang)',
            note: 'Jalankan fungsi biasa yang memblokir di thread lain',
          },
          {
            code: 'async with asyncio.timeout(1.0):',
            note: 'Batas waktu, lewat dari itu `TimeoutError`',
          },
          {
            code: 'async with asyncio.TaskGroup() as grup:',
            note: 'Satu task gagal, sisanya dibatalkan, lalu `ExceptionGroup`',
          },
          {
            code: 'except* ConnectionError as kelompok:',
            note: 'Tangkap exception di dalam `ExceptionGroup`',
          },
        ],
      },
    ],
  },
  /* ================================================================ Ekonomi */
  {
    slug: 'ekonomi-dasar',
    title: 'Pengantar Ekonomi',
    group: 'Ekonomi',
    summary:
      'Biaya peluang, keputusan di margin, tarif pajak, persen, kurva kemungkinan produksi, dan keunggulan komparatif dari Pengantar Ekonomi Bab 1 dan 2. Setiap angka dihitung ulang script.',
    sections: [
      {
        title: 'Biaya peluang dan garis anggaran',
        lang: 'text',
        rows: [
          {
            code: 'Anggaran = Px × X + Py × Y',
            note: 'Garis anggaran. Dimas punya Rp90.000, kopi Rp18.000, dan tiket Rp4.500',
          },
          {
            code: 'biaya peluang X = Px / Py',
            note: 'Satu kopi mengorbankan `18.000 / 4.500`, yaitu 4 tiket',
          },
          {
            code: 'biaya peluang Y = Py / Px',
            note: 'Satu tiket mengorbankan 0,25 kopi, kebalikan baris sebelumnya',
          },
          {
            code: 'jumlah terbanyak = anggaran / harga',
            note: 'Tiket Rp6.000 berarti paling banyak `90.000 / 6.000`, yaitu 15 tiket',
          },
        ],
      },
      {
        title: 'Keputusan di margin',
        lang: 'text',
        rows: [
          {
            code: 'tambah selama MB > MC',
            note: 'Lanjutkan satu langkah lagi selama manfaat marginal melebihi biaya marginal',
          },
          {
            code: 'MB 200.000 dan MC 185.000',
            note: 'Jam buka tambahan pertama Kopi Pagi layak dibuka',
          },
          {
            code: 'sunk cost diabaikan',
            note: 'Rp8.000.000 untuk menu Kopi Pandan tidak kembali, apa pun keputusannya',
          },
          {
            code: 'tarif rata-rata = pajak / PKP',
            note: 'PKP Rp70.000.000 bertarif marginal 15 persen tetapi rata-rata 6,43 persen',
          },
        ],
      },
      {
        title: 'Persen, poin, dan satuan',
        lang: 'text',
        rows: [
          {
            code: '(baru - lama) / lama × 100',
            note: 'Persen perubahan. Tarif cukai Rp985 ke Rp1.101 naik 11,78 persen',
          },
          {
            code: 'baru - lama, dalam poin persentase',
            note: 'Bunga 6 ke 6,5 persen naik 0,5 poin persentase, sebagai persen 8,33 persen',
          },
          {
            code: '1 bps = 0,01 poin persentase',
            note: 'Naik 25 bps berarti naik 0,25 poin persentase',
          },
          {
            code: 'TPT = penganggur / angkatan kerja × 100',
            note: 'Tingkat Pengangguran Terbuka Agustus 2026 sebesar 4,75 persen menurut BPS',
          },
        ],
      },
      {
        title: 'Cara berpikir',
        lang: 'text',
        rows: [
          {
            code: 'ceteris paribus',
            note: 'Faktor lain dianggap tetap saat satu faktor diubah',
          },
          {
            code: 'korelasi bukan kausalitas',
            note: 'Es kopi dan kipas angin laku bersama karena cuaca, bukan saling menyebabkan',
          },
          {
            code: 'pernyataan positif',
            note: 'Bisa diperiksa benar atau salahnya, walaupun isinya keliru',
          },
          {
            code: 'pernyataan normatif',
            note: 'Tentang apa yang seharusnya, berdasarkan nilai, tidak bisa dibuktikan',
          },
        ],
      },
      {
        title: 'Produksi dan perdagangan',
        lang: 'text',
        rows: [
          {
            code: 'gelas dilepas / roti didapat',
            note: 'Biaya peluang satu roti. Dari C ke D, `20 / 12` memberi 1,67 gelas',
          },
          {
            code: 'titik di dalam kurva',
            note: 'Bisa dibuat tetapi boros. 36 roti dan 70 gelas membuang 15 gelas',
          },
          {
            code: 'biaya peluang terkecil',
            note: 'Keunggulan komparatif. Dimas 1 catatan per gelas, Bu Rina 2, jadi Dimas meracik',
          },
          {
            code: 'biaya peluang A < harga tukar < biaya peluang B',
            note: 'Hanya harga tukar di rentang itu yang menguntungkan kedua pihak',
          },
          {
            code: 'neraca perdagangan = ekspor - impor',
            note: 'Januari sampai September 2026 surplus 10,61 miliar dolar AS menurut BPS',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-pasar',
    title: 'Pasar, Elastisitas, dan Campur Tangan',
    group: 'Ekonomi',
    summary:
      'Permintaan, penawaran, keseimbangan, elastisitas, surplus, pajak, dan subsidi dari Pengantar Ekonomi Bab 3 sampai 5, dengan pasar ilustrasi kopi susu `Qd = 1.120 - 40P` dan `Qs = 40P - 320`.',
    sections: [
      {
        title: 'Permintaan, penawaran, dan keseimbangan',
        lang: 'text',
        rows: [
          {
            code: 'Qd = 1.120 - 40P',
            note: 'Permintaan ilustrasi, P dalam ribu rupiah. `P = 18` memberi 400 gelas',
          },
          {
            code: 'Qs = 40P - 320',
            note: 'Penawaran ilustrasi. Naik 40 gelas untuk setiap kenaikan Rp1.000',
          },
          {
            code: '1.120 - 40P = 40P - 320',
            note: 'Keseimbangan dengan menyamakan keduanya, Rp18.000 dan 400 gelas',
          },
          {
            code: 'Qd > Qs',
            note: 'Kekurangan di bawah harga keseimbangan, 240 gelas pada Rp15.000',
          },
          {
            code: 'Qs > Qd',
            note: 'Surplus pasar di atas harga keseimbangan, 240 gelas pada Rp21.000',
          },
          {
            code: 'Qd = 1.200 - 40P',
            note: 'Permintaan bergeser ke kanan, 80 gelas lebih banyak pada setiap harga',
          },
        ],
      },
      {
        title: 'Elastisitas',
        lang: 'text',
        rows: [
          {
            code: '%ΔQ = (Q2 - Q1) / ((Q2 + Q1) / 2) × 100',
            note: 'Persen perubahan metode titik tengah, sama untuk naik dan turun',
          },
          {
            code: 'Ed = |%ΔQd / %ΔP|',
            note: 'Rp18.000 ke Rp20.000 memberi `22,22 / 10,53`, yaitu 2,11, elastis',
          },
          {
            code: 'Ed > 1, Ed = 1, Ed < 1',
            note: 'Elastis, uniter, dan inelastis. Pada garis lurus berubah di sepanjang kurva',
          },
          {
            code: 'TR = P × Q',
            note: 'Pendapatan total memuncak Rp7.840.000 pada Rp14.000, saat elastisitas 1',
          },
          {
            code: 'Es = %ΔQs / %ΔP',
            note: 'Penawaran kopi susu 1,73 bila penjual punya waktu, 0,46 dalam sehari',
          },
          {
            code: 'Ei = %ΔQ / %ΔI',
            note: 'Negatif berarti inferior, 0 sampai 1 kebutuhan, lebih dari 1 mewah',
          },
          {
            code: 'Exy = %ΔQx / %ΔPy',
            note: 'Positif berarti pengganti, negatif pelengkap. Teh dan kopi susu 0,33',
          },
          {
            code: 'bagian pembeli = bS / (bS + bD)',
            note: 'Kemiringan dalam gelas per Rp1.000. `40 / (40 + 10)` memberi 80 persen',
          },
        ],
      },
      {
        title: 'Surplus dan campur tangan',
        lang: 'text',
        rows: [
          {
            code: 'CS = 1/2 × Q × (Pmaks - P)',
            note: 'Surplus konsumen. `1/2 × 400 × (28 - 18)` memberi Rp2.000.000 sehari',
          },
          {
            code: 'PS = 1/2 × Q × (P - Pmin)',
            note: 'Surplus produsen. `1/2 × 400 × (18 - 8)` juga memberi Rp2.000.000',
          },
          {
            code: 'harga maksimum di bawah keseimbangan',
            note: 'Mengikat. Batas Rp16.000 menimbulkan kekurangan 160 gelas',
          },
          {
            code: 'harga minimum di atas keseimbangan',
            note: 'Mengikat. Batas Rp20.000 menimbulkan kelebihan penawaran 160 gelas',
          },
          {
            code: 'penerimaan pajak = t × Q setelah pajak',
            note: 'Rp2.000 kali 360 gelas, yaitu Rp720.000 sehari',
          },
          {
            code: 'DWL = 1/2 × ΔQ × t',
            note: '`1/2 × 40 × 2` memberi Rp40.000. Pajak dua kali lipat, DWL empat kali lipat',
          },
          {
            code: 'biaya subsidi = s × Q setelah subsidi',
            note: 'Rp2.000 kali 440 gelas, yaitu Rp880.000, di atas tambahan surplus Rp840.000',
          },
          {
            code: 'HPP gabah Rp6.500 per kg',
            note: 'Harga dasar gabah kering panen di tingkat petani, Kepbadan 14 Tahun 2025',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-mikro-pasar',
    title: 'Konsumen, Biaya, dan Bentuk Pasar',
    group: 'Ekonomi',
    summary:
      'Pilihan konsumen, laba ekonomi, biaya produksi, persaingan sempurna, dan monopoli dari Mikroekonomi Bab 1 sampai 4. Semua angka adalah ilustrasi Kopi Pagi kecuali yang menyebut undang-undang, dan setiap angka dihitung ulang script.',
    sections: [
      {
        title: 'Pilihan konsumen',
        lang: 'text',
        rows: [
          {
            code: 'MU = ΔTU / ΔQ',
            note: 'Utilitas marginal, tambahan kepuasan dari satu unit tambahan',
          },
          {
            code: 'MU / P',
            note: 'Utilitas marginal per rupiah. Gelas pertama `180 / 18`, yaitu 10 util per ribu rupiah',
          },
          {
            code: 'MUx / Px = MUy / Py',
            note: 'Pilihan optimal. Gelas ketiga dan tiket kedelapan sama-sama 4 util per ribu rupiah',
          },
          {
            code: 'harga relatif = Px / Py',
            note: 'Kopi Rp22.500 setara 5 tiket bus, naik dari 4 tiket pada Rp18.000',
          },
          {
            code: 'Qpasar = Q1 + Q2 + ... pada harga yang sama',
            note: 'Penjumlahan mendatar permintaan semua pembeli',
          },
        ],
      },
      {
        title: 'Laba dan biaya',
        lang: 'text',
        rows: [
          {
            code: 'laba akuntansi = TR - biaya eksplisit',
            note: '`108.000.000 - 88.500.000` memberi Rp19.500.000 untuk gerai Bu Rina',
          },
          {
            code: 'laba ekonomi = laba akuntansi - biaya implisit',
            note: 'Dikurangi biaya implisit Rp10.500.000 menjadi Rp9.000.000',
          },
          {
            code: 'MP = ΔQ / ΔL',
            note: 'Barista ketiga menaikkan produksi dari 100 ke 150 gelas, produk marginalnya 50',
          },
          {
            code: 'TC = FC + VC',
            note: 'Pada 150 gelas, Rp450.000 ditambah Rp1.740.000, yaitu Rp2.190.000 sehari',
          },
          {
            code: 'ATC = TC / Q = AFC + AVC',
            note: '`2.190.000 / 150` memberi Rp14.600 per gelas',
          },
          {
            code: 'MC = ΔTC / ΔQ',
            note: '`580.000 / 50` memberi Rp11.600 per gelas untuk barista ketiga',
          },
          {
            code: 'MC memotong ATC di titik terendahnya',
            note: 'ATC kios satu mesin paling rendah Rp14.500 pada 180 gelas',
          },
          {
            code: 'margin kontribusi = P - AVC',
            note: 'Rp18.000 dikurangi Rp12.000 memberi Rp6.000 per gelas pada 180 gelas',
          },
          {
            code: 'LRAC turun, lalu naik',
            note: 'Skala ekonomi lalu disekonomi skala. Rp14.500, Rp13.100, lalu Rp14.000 per gelas',
          },
        ],
      },
      {
        title: 'Persaingan sempurna',
        lang: 'text',
        rows: [
          {
            code: 'MR = P',
            note: 'Penerima harga. Setiap gelas tambahan menambah pendapatan Rp18.000',
          },
          {
            code: 'tambah produksi selama MC ≤ P',
            note: 'Barista kelima berbiaya marginal Rp17.000 dipakai, barista keenam Rp26.000 tidak',
          },
          {
            code: 'impas: P = ATC terendah',
            note: 'Laba ekonomi nol. Kios Pak Hendra Rp16.000 dengan 180 gelas',
          },
          {
            code: 'tutup: P < AVC terendah',
            note: 'Di bawah Rp11.600 lebih baik berhenti sementara',
          },
          {
            code: 'jangka panjang: P = ATC terendah',
            note: 'Kios masuk sampai laba ekonomi nol, yaitu 40 kios pada Rp16.000',
          },
        ],
      },
      {
        title: 'Monopoli',
        lang: 'text',
        rows: [
          {
            code: 'P = 28 - Q/600',
            note: 'Permintaan stasiun dalam ribu rupiah, sama dengan `Qd = 16.800 - 600P`',
          },
          {
            code: 'MR = 28 - Q/300',
            note: 'Turun dua kali lebih cepat, karena menjual lebih banyak menurunkan harga semua gelas',
          },
          {
            code: 'MR = MC, lalu P dari permintaan',
            note: '`28 - Q/300 = 16` memberi 3.600 gelas dan Rp22.000',
          },
          {
            code: 'markup = P - MC',
            note: 'Rp6.000 untuk Kopi Tunggal, nol di pujasera persaingan sempurna',
          },
          {
            code: 'pangsa > 50 persen, atau > 75 persen untuk 2 atau 3 pelaku',
            note: 'Posisi dominan menurut Undang-Undang Nomor 5 Tahun 1999',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-mikro-kebijakan',
    title: 'Strategi, Tenaga Kerja, dan Kegagalan Pasar',
    group: 'Ekonomi',
    summary:
      'Oligopoli dan game theory, pasar tenaga kerja, eksternalitas, barang publik, informasi asimetris, serta ukuran kemiskinan dan ketimpangan dari Mikroekonomi Bab 5 sampai 8. Angka BPS menyebut periodenya, sisanya ilustrasi.',
    sections: [
      {
        title: 'Oligopoli dan game theory',
        lang: 'text',
        rows: [
          {
            code: 'kartel: Q1 + Q2 = Q monopoli',
            note: 'Masing-masing 1.800 gelas, harga Rp22.000, laba Rp10.800.000',
          },
          {
            code: 'curang: 2.400 lawan 1.800',
            note: 'Yang curang mendapat Rp12.000.000, sehingga kartel rapuh',
          },
          {
            code: 'strategi dominan: 2.400 gelas',
            note: 'Dilema tahanan. Keduanya curang dan masing-masing hanya mendapat Rp9.600.000',
          },
          {
            code: 'q1 = (7.200 - q2) ÷ 2',
            note: 'Respons terbaik. Bila lawan menjual 1.800 gelas, jawabannya 2.700',
          },
          {
            code: 'q1 = q2 = 2.400',
            note: 'Keseimbangan Nash, harga Rp20.000',
          },
        ],
      },
      {
        title: 'Pasar tenaga kerja',
        lang: 'text',
        rows: [
          {
            code: 'VMP = MP × nilai bersih per unit',
            note: '`30 × 10.000` memberi Rp300.000 sehari untuk barista keempat',
          },
          {
            code: 'tambah pekerja selama VMP ≥ upah',
            note: 'Kurva nilai produk marginal adalah permintaan tenaga kerja',
          },
          {
            code: '860 - 2w = 3w - 40',
            note: 'Pasar barista, upah dalam ribu rupiah. Rp180.000 sehari dan 500 barista',
          },
          {
            code: 'TPAK = angkatan kerja / usia kerja × 100',
            note: 'Usia kerja 15 tahun ke atas. 70,33 persen pada Agustus 2026',
          },
          {
            code: 'upah = 50 + L ÷ 10',
            note: 'Penawaran perkebunan monopsoni dalam ribu rupiah. 400 pekerja pada Rp90.000',
          },
          {
            code: 'monopsoni: MCL > upah',
            note: 'Pekerja ke-401 berbiaya marginal sekitar Rp130.000, padahal upahnya Rp90.100',
          },
          {
            code: 'upah minimum = upah bersaing',
            note: 'Rp110.000 menaikkan pekerja perkebunan dari 400 ke 600 orang',
          },
        ],
      },
      {
        title: 'Kegagalan pasar',
        lang: 'text',
        rows: [
          {
            code: 'biaya sosial = biaya pribadi + biaya luar',
            note: 'Rp16.000 ditambah Rp2.000, yaitu Rp18.000 per gelas plastik',
          },
          {
            code: 'DWL = 1/2 × kelebihan × biaya luar',
            note: '`1/2 × 1.200 × 2.000` memberi Rp1.200.000 sehari',
          },
          {
            code: 'pajak Pigou = biaya luar per unit',
            note: 'Rp2.000 per gelas mengembalikan penjualan ke 6.000 gelas',
          },
          {
            code: 'subsidi Pigou = manfaat luar per unit',
            note: 'Rp50.000 menaikkan vaksinasi dari 3.000 ke 4.000 mahasiswa',
          },
          {
            code: 'nilai barang publik = jumlah nilai semua pemakai',
            note: '`40 × 15.000` memberi Rp600.000, di atas biaya lampu Rp400.000',
          },
          {
            code: 'nilai rata-rata = p × bagus + (1 - p) × jelek',
            note: 'Separuh motor bagus memberi Rp9.000.000, di bawah Rp10.000.000 yang diminta',
          },
          {
            code: 'p = 2/3',
            note: 'Bagian motor bagus yang membuat pemiliknya mau menjual, 66,67 persen',
          },
        ],
      },
      {
        title: 'Kemiskinan dan ketimpangan',
        lang: 'text',
        rows: [
          {
            code: 'P0 = miskin / N × 100',
            note: 'Hanya yang di bawah garis. 4 dari 10 warga dusun, yaitu 40 persen',
          },
          {
            code: 'P1 = Σ((z - y) / z) / N × 100',
            note: 'Indeks kedalaman dusun 8,500, Indonesia Maret 2026 menurut BPS 1,268',
          },
          {
            code: 'P2 = Σ((z - y) / z)² / N × 100',
            note: 'Indeks keparahan dusun 2,475, Indonesia Maret 2026 menurut BPS 0,291',
          },
          {
            code: 'kesenjangan = P1 / 100 × N × z',
            note: 'Rp510.000 sebulan untuk dusun, perkiraan kasar Rp2,41 triliun untuk Indonesia',
          },
          {
            code: 'Gini = 1 - Σ(Δx × (Li + Li-1))',
            note: 'Dusun 0,315. Gini resmi Indonesia Maret 2026 menurut BPS 0,368',
          },
          {
            code: 'baru - lama, dalam persen poin',
            note: '8,25 ke 8,07 turun 0,18 persen poin, sebagai perubahan relatif 2,18 persen',
          },
          {
            code: 'garis rumah tangga = garis per kapita × anggota',
            note: '`669.235 × 4,62` memberi Rp3.091.866 sebulan pada Maret 2026',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-makro-ukuran',
    title: 'PDB, Pengangguran, Inflasi, dan Uang',
    group: 'Ekonomi',
    summary:
      'Mengukur perekonomian, pertumbuhan, pengangguran, inflasi, permintaan dan penawaran agregat, serta uang dan bank dari Makroekonomi Bab 1 sampai 6. Angka resmi menyebut periodenya, sisanya ilustrasi, dan setiap angka dihitung ulang script.',
    sections: [
      {
        title: 'PDB dan pertumbuhan',
        lang: 'text',
        rows: [
          {
            code: 'PDB = C + I + G + (X - M)',
            note: 'Pendekatan pengeluaran. I mencakup PMTB dan perubahan inventori',
          },
          {
            code: 'nilai tambah = nilai produksi - barang antara',
            note: '`1.400.000 - 600.000` memberi Rp800.000 untuk penyangrai',
          },
          {
            code: 'deflator = PDB nominal / PDB riil × 100',
            note: 'Indonesia 2025 `23.821,1 / 13.580,5 × 100` memberi 175,41',
          },
          {
            code: 'pertumbuhan = (PDBt / PDBt-1 - 1) × 100',
            note: 'Selalu dari PDB riil. Triwulan III 2026 tumbuh 5,47 persen y-on-y',
          },
          {
            code: 'tahun berlipat dua ≈ 70 / g',
            note: 'Aturan 70. Pertumbuhan 5 persen berlipat dua dalam sekitar 14 tahun',
          },
          {
            code: 'produktivitas = PDB riil / pekerja',
            note: '`13.580,5 triliun / 146,54 juta` sekitar Rp92,67 juta per pekerja pada 2025',
          },
          {
            code: 'PDB per kapita = PDB / penduduk',
            note: 'Dibandingkan antarnegara dengan kurs pasar atau paritas daya beli',
          },
          {
            code: 'kurs PPP = harga di sini / harga di sana',
            note: 'Kopi susu `18.000 / 5` memberi Rp3.600 per dolar',
          },
        ],
      },
      {
        title: 'Pengangguran dan inflasi',
        lang: 'text',
        rows: [
          {
            code: 'angkatan kerja = bekerja + penganggur',
            note: '147,99 juta ditambah 7,38 juta, yaitu 155,37 juta pada Agustus 2026',
          },
          {
            code: 'TPT = penganggur / angkatan kerja × 100',
            note: '`7,38 / 155,37 × 100` memberi 4,75 persen pada Agustus 2026',
          },
          {
            code: 'TPAK = angkatan kerja / penduduk usia kerja × 100',
            note: 'Pembaginya penduduk usia kerja, 70,33 persen pada Agustus 2026',
          },
          {
            code: 'inflasi = (IHKt / IHKt-12 - 1) × 100',
            note: 'Inflasi tahunan Oktober 2026 3,23 persen, dengan IHK 112,56',
          },
          {
            code: 'bunga riil ≈ bunga nominal - inflasi',
            note: 'Persamaan Fisher. `3 - 3,23` kira-kira minus 0,23 persen',
          },
          {
            code: 'nilai riil = nilai nominal / IHK × 100',
            note: 'Mengubah rupiah tahun berjalan menjadi daya beli tahun dasar',
          },
          {
            code: 'hiperinflasi = inflasi > 100 persen',
            note: 'Batas Seri Kebanksentralan No. 23. Inflasi 1966 mencapai 635,3 persen',
          },
          {
            code: 'inti + diatur pemerintah + bergejolak',
            note: 'Tiga komponen inflasi. Inflasi inti Oktober 2026 2,56 persen',
          },
        ],
      },
      {
        title: 'Permintaan agregat, penawaran agregat, dan uang',
        lang: 'text',
        rows: [
          {
            code: 'AD = C + I + G + (X - M)',
            note: 'Bergeser bila salah satu belanja berubah pada tingkat harga yang sama',
          },
          {
            code: 'kesenjangan = PDB riil - PDB potensial',
            note: 'Negatif berarti kesenjangan resesi, misalnya 95 dibanding 100',
          },
          {
            code: 'pengganda = 1 / (1 - MPC)',
            note: 'MPC 0,8 tanpa kebocoran memberi pengganda 5',
          },
          {
            code: 'efek basis',
            note: 'Triwulan II 2021 tumbuh 7,07 persen setelah triwulan II 2020 turun 5,32 persen',
          },
          {
            code: 'M2 = M1 + uang kuasi + surat berharga selain saham',
            note: 'Likuiditas perekonomian, Rp10.698,0 triliun pada Oktober 2026',
          },
          {
            code: 'pengganda uang = 1 / rasio cadangan',
            note: 'Cerita buku teks, 10 bila rasio cadangannya 10 persen',
          },
          {
            code: 'aset = kewajiban + modal',
            note: 'Neraca bank. Simpanan nasabah adalah kewajiban, kredit adalah aset',
          },
          {
            code: 'GWM = persen dari simpanan',
            note: 'GWM rupiah bank umum konvensional turun dari 9 menjadi 7 persen pada akhir 2026',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-makro-kebijakan',
    title: 'Kebijakan, Ekonomi Internasional, dan Krisis',
    group: 'Ekonomi',
    summary:
      'BI-Rate dan kebijakan moneter, APBN dan kebijakan fiskal, perdagangan, neraca pembayaran, kurs, dan tiga krisis dari Makroekonomi Bab 7 sampai 10. Angka resmi menyebut periodenya, sisanya ilustrasi.',
    sections: [
      {
        title: 'Kebijakan moneter',
        lang: 'text',
        rows: [
          {
            code: 'BI-Rate = 6,00 persen',
            note: 'Naik 25 basis poin pada RDG 17 dan 18 November 2026',
          },
          {
            code: 'Deposit Facility ≤ pasar uang ≤ Lending Facility',
            note: 'Koridor 5,25 sampai 6,75 persen sejak November 2026',
          },
          {
            code: 'sasaran inflasi = 2,5 ± 1 persen',
            note: 'Kerangka target inflasi Bank Indonesia sejak 1 Juli 2005',
          },
          {
            code: 'BI-Rate → bunga, kurs, aset, ekspektasi → inflasi',
            note: 'Empat jalur transmisi, berdampak penuh 18 sampai 24 bulan menurut Bank of England',
          },
          {
            code: 'mandat ganda Federal Reserve',
            note: 'Lapangan kerja maksimum dan harga stabil, sasaran inflasi 2 persen indeks PCE',
          },
        ],
      },
      {
        title: 'APBN',
        lang: 'text',
        rows: [
          {
            code: 'defisit = pendapatan - belanja',
            note: '`3.153,6 - 3.842,7` memberi minus Rp689,1 triliun untuk APBN 2026',
          },
          {
            code: 'bunga utang = keseimbangan primer - defisit',
            note: '`-89,7 - (-689,1)` memberi Rp599,4 triliun',
          },
          {
            code: 'defisit ≤ 3 persen PDB, utang ≤ 60 persen PDB',
            note: 'Batas dalam penjelasan Undang-Undang Keuangan Negara',
          },
          {
            code: 'tarif PPh naik per lapisan penghasilan',
            note: 'Penghasilan kena pajak turun 33,33 persen, pajaknya turun 45,45 persen',
          },
          {
            code: 'tabungan = investasi swasta + pinjaman pemerintah',
            note: 'Ilustrasi crowding out, suku bunga naik dari 6 menjadi 7 persen',
          },
          {
            code: 'persen realisasi dibanding bulan berjalan / 12',
            note: 'Sampai Oktober pembandingnya 10 dari 12 bulan, yaitu 83,33 persen',
          },
          {
            code: 'kelebihan pembiayaan = pembiayaan - defisit',
            note: '`595,2 - 379,3` memberi Rp215,9 triliun sampai Oktober 2026',
          },
        ],
      },
      {
        title: 'Perdagangan, neraca pembayaran, dan kurs',
        lang: 'text',
        rows: [
          {
            code: 'harga dalam negeri = harga dunia + bea masuk',
            note: 'Ilustrasi negara kecil, harga dunia 50 dan bea masuk 5 menjadi 55',
          },
          {
            code: 'deadweight loss bea masuk = dua segitiga',
            note: 'Ilustrasi, 125 di sisi produksi dan 125 di sisi konsumsi',
          },
          {
            code: 'TB + TMF + selisih = neraca keseluruhan',
            note: 'Triwulan III 2026 `-2.022 + 2.079 + 23` memberi surplus 80 juta dolar AS',
          },
          {
            code: 'transaksi berjalan = tabungan nasional - investasi',
            note: 'Defisit berarti investasi dalam negeri lebih besar daripada tabungan nasional',
          },
          {
            code: 'harga dolar naik = E1 / E0 - 1',
            note: 'Rp2.909 ke Rp10.014 memberi sekitar 244 persen',
          },
          {
            code: 'nilai rupiah turun = 1 - E0 / E1',
            note: 'Dari kurs yang sama sekitar 71 persen, bukan 244 persen',
          },
          {
            code: 'kurs riil = E × P* / P',
            note: 'Kaos `18.000 × 15 / 150.000` memberi 1,8',
          },
        ],
      },
      {
        title: 'Krisis',
        lang: 'text',
        rows: [
          {
            code: 'indeks = indeks tahun lalu × (1 + g)',
            note: 'PDB riil 1997 sama dengan 100 turun ke 86,87 pada 1998, baru 104,25 pada 2003',
          },
          {
            code: 'modal bebas, kurs tetap, moneter mandiri',
            note: 'Trilema Mundell, hanya dua yang bisa dipilih sekaligus menurut Nobel 1999',
          },
          {
            code: 'kredit dijual = kekurangan kas / harga jual',
            note: 'Ilustrasi bank run `15 / 0,6` memberi kredit 25 yang harus dijual',
          },
          {
            code: 'KSSK = Menkeu, BI, OJK, LPS',
            note: 'Menteri Keuangan koordinator, LPS tanpa hak suara, Undang-Undang Nomor 9 Tahun 2016',
          },
          {
            code: 'beban BI = BI7DRR 3 bulan + 1 persen',
            note: 'SBN non-public goods 2020. Pada 3,75 persen beban Bank Indonesia 4,75 persen',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-teori-klasik',
    title: 'Pemikiran Ekonomi dari Ibnu Khaldun sampai Keynes',
    group: 'Ekonomi',
    summary:
      'Gagasan pokok dan hitungan Teori dan Aliran Pemikiran Ekonomi Bab 1 sampai 5, dari Ibnu Khaldun, merkantilisme, dan fisiokrat sampai Keynes dan sintesis neoklasik. Angka resmi menyebut sumbernya, sisanya ilustrasi.',
    sections: [
      {
        title: 'Sebelum Adam Smith',
        lang: 'text',
        rows: [
          {
            code: 'penerimaan pajak = tarif × basis',
            note: 'Ibnu Khaldun, dalam ilustrasi tarif 40 persen menghasilkan 80, sama dengan tarif 10 persen',
          },
          {
            code: 'kekayaan negara = emas dan perak',
            note: 'Keyakinan merkantilisme yang dikritik Smith di Buku IV The Wealth of Nations',
          },
          {
            code: 'neat produce = 1.000 - 700 = 300',
            note: 'Sisa hasil tanah sesudah seluruh biaya, menurut fisiokrat hanya petani yang menghasilkannya',
          },
          {
            code: 'kelas produktif dan kelas mandul',
            note: 'Petani produktif, sedangkan pedagang, perajin, dan pabrikan dianggap mandul oleh fisiokrat',
          },
        ],
      },
      {
        title: 'Ekonomi klasik',
        lang: 'text',
        rows: [
          {
            code: 'pembagian kerja',
            note: 'Pembuatan peniti terbagi menjadi sekitar delapan belas tugas menurut Smith',
          },
          {
            code: 'tangan tak terlihat',
            note: 'Kepentingan diri yang ikut memajukan masyarakat, hanya muncul satu kali di The Wealth of Nations',
          },
          {
            code: 'empat asas pajak',
            note: 'Sebanding dengan kemampuan, pasti, mudah dibayar, dan hemat',
          },
          {
            code: 'sewa tanah No. 2 = 90 - 80 = 10 quarter',
            note: 'Sewa diferensial Ricardo, selisih hasil dengan tanah terburuk yang masih digarap',
          },
          {
            code: 'penduduk 512 banding pangan 10',
            note: 'Deret ukur dan deret hitung Malthus dalam dua abad seperempat, 4.096 banding 13 dalam tiga abad',
          },
          {
            code: 'hambatan preventif dan positif',
            note: 'Menunda menikah dan kematian anak, dua penahan pertambahan penduduk menurut Malthus',
          },
          {
            code: 'hasil produksi dibeli dengan hasil produksi',
            note: 'Hukum Say dalam kalimat Ricardo, permintaan dan penawaran keseluruhan selalu sama',
          },
          {
            code: 'keadaan stasioner',
            note: 'Modal dan penduduk berhenti bertambah, keadaan yang justru disambut Mill',
          },
        ],
      },
      {
        title: 'Marx',
        lang: 'text',
        rows: [
          {
            code: 'nilai lebih',
            note: 'Nilai dari tenaga kerja yang melebihi upahnya, menurut Engels rahasia produksi kapitalis',
          },
          {
            code: 'jarak krisis = 52 ÷ 5 = 10,4 tahun',
            note: 'Enam krisis punya lima jarak di antaranya, bukan enam',
          },
          {
            code: '35,72 pangkat (1 ÷ 47) = 1,0790',
            note: 'PDB per kapita riil Tiongkok tumbuh rata-rata 7,90 persen setahun, bukan 35,72 dibagi 47',
          },
          {
            code: 'Vietnam 7,09 kali dalam dolar konstan 2015',
            note: 'Dalam dolar berlaku 11,61 kali karena ikut naik bersama inflasi',
          },
          {
            code: 'perhitungan sosialis',
            note: 'Bisakah perencana pusat membagi sumber daya secara efisien tanpa harga pasar',
          },
        ],
      },
      {
        title: 'Neoklasik',
        lang: 'text',
        rows: [
          {
            code: 'nilai = utilitas marginal',
            note: 'Nilai lahir dari hubungan barang dengan kebutuhan, jawaban paradoks air dan berlian',
          },
          {
            code: 'Pk = 16 dan Pt = 9',
            note: 'Keseimbangan umum sesudah penawaran kopi bergeser, analisis parsial memberi 16,25',
          },
          {
            code: 'surplus konsumen 5 + 4 + 3 + 2 = 14 shilling',
            note: 'Contoh Marshall pada harga 20 shilling, turun ke 19 shilling menambah 4 shilling',
          },
          {
            code: '1,08 ÷ 1,17 = 92,31 persen',
            note: 'Andil kelompok transportasi saat harga BBM naik, contoh pasar yang saling memengaruhi',
          },
          {
            code: 'efisiensi Pareto',
            note: 'Tidak ada yang bisa dibuat lebih baik tanpa mengambil sesuatu dari orang lain',
          },
        ],
      },
      {
        title: 'Keynes',
        lang: 'text',
        rows: [
          {
            code: 'n = p × k',
            note: 'Teori kuantitas versi Keynes 1923, uang dan harga naik turun bersama selama k tetap',
          },
          {
            code: '1.214,8 ÷ 23.821,1 × 100 = 5,10 persen',
            note: 'Uang kartal Desember 2025 dibagi PDB 2025, jauh di bawah batas Keynes 1923',
          },
          {
            code: '3.600.000 ÷ 4.000.000 = 0,90',
            note: 'Bagian pendapatan yang dibelanjakan Dimas, turun ke 0,84 sesudah naik jabatan',
          },
          {
            code: '6.000.000 × 12 × 40 = 2.880.000.000',
            note: 'Hipotesis siklus hidup, dibagi 720 bulan memberi konsumsi rata Rp4.000.000 sebulan',
          },
          {
            code: 'pendapatan permanen',
            note: 'Friedman 1957, konsumsi mengikuti pendapatan yang dianggap akan terus diterima',
          },
          {
            code: 'sintesis neoklasik',
            note: 'Keynesian untuk jangka pendek, klasik dan neoklasik untuk jangka panjang',
          },
        ],
      },
    ],
  },
  {
    slug: 'ekonomi-teori-modern',
    title: 'Dari Monetarisme sampai Pemikiran Ekonomi Indonesia',
    group: 'Ekonomi',
    summary:
      'Gagasan pokok dan hitungan Teori dan Aliran Pemikiran Ekonomi Bab 6 sampai 9, yaitu monetarisme, mazhab Austria, klasik baru, Keynesian baru, institusi, ekonomi perilaku, dan Pasal 33. Angka resmi menyebut sumbernya, sisanya ilustrasi.',
    sections: [
      {
        title: 'Monetarisme dan mazhab Austria',
        lang: 'text',
        rows: [
          {
            code: 'MV = PT',
            note: 'Persamaan pertukaran, uang Rp100 yang berpindah tangan lima kali setahun membiayai Rp500',
          },
          {
            code: 'inflasi ≈ pertumbuhan uang - pertumbuhan PDB riil',
            note: 'Perkiraan cepat yang berlaku bila perputaran uang tetap',
          },
          {
            code: '1,10 ÷ 1,05 = 1,0476',
            note: 'Uang tumbuh 10 persen dan PDB riil 5 persen memberi inflasi 4,76 persen',
          },
          {
            code: '55 ÷ 50 × 1,15 = 1,265',
            note: 'Rasio kredit naik dari 50 ke 55 dan PDB nominal 1,15 kali berarti kredit tumbuh 26,50 persen',
          },
          {
            code: 'saintisme',
            note: 'Meniru cara kerja ilmu alam secara mekanis, dikritik Hayek dalam kuliah Nobel 1974',
          },
          {
            code: 'rancangan mekanisme',
            note: 'Dimulai Hurwicz pada 1960, keselarasan insentif menyusul pada 1972',
          },
        ],
      },
      {
        title: 'Klasik baru dan Keynesian baru',
        lang: 'text',
        rows: [
          {
            code: 'ekspektasi rasional',
            note: 'Perkiraan tanpa kesalahan sistematis yang terus diperbarui saat informasi baru datang',
          },
          {
            code: 'kritik Lucas 1976',
            note: 'Hubungan statistik dalam model bisa berubah begitu kebijakannya berubah',
          },
          {
            code: '10/7 ÷ 8/7 = 1,25',
            note: 'Angka Hume, daya beli uang naik 25 persen, bukan 28,57 persen',
          },
          {
            code: 'siklus bisnis riil',
            note: 'Guncangan teknologi di sisi penawaran, model Kydland dan Prescott 1982 dengan kalibrasi',
          },
          {
            code: 'ρ ÷ (1 − ρ)',
            note: 'Jeda rata-rata persistensi inflasi, 0,8 memberi 4 bulan dan 0,9 memberi 9 bulan',
          },
          {
            code: 'harga kaku',
            note: 'Keynesian baru, ekspektasi rasional dipadukan dengan harga dan upah yang tidak berubah setiap hari',
          },
        ],
      },
      {
        title: 'Institusi dan ekonomi perilaku',
        lang: 'text',
        rows: [
          {
            code: 'institusi = kebiasaan berpikir',
            note: 'Definisi Veblen, kebiasaan berpikir yang berlaku umum tentang hubungan dalam masyarakat',
          },
          {
            code: 'konsumsi mencolok',
            note: 'Belanja untuk memperlihatkan kedudukan, Bab Empat The Theory of the Leisure Class',
          },
          {
            code: '(500.000 + 80.000) × 1.000 = 580.000.000',
            note: 'Beli di pasar, sedangkan buat sendiri Rp560.000.000, jadi perusahaan memilih membuat',
          },
          {
            code: 'kekhususan aset',
            note: 'Aset yang hanya bernilai bersama mitra tertentu, seperti pabrik gula dan tebu di sekitarnya',
          },
          {
            code: 'rasionalitas terbatas',
            note: 'Herbert Simon, Nobel 1978, memilih pilihan pertama yang cukup baik',
          },
          {
            code: 'teori prospek',
            note: 'Rugi Rp100.000 terasa lebih kuat daripada senang menemukan Rp100.000',
          },
          {
            code: '6 ÷ 32 = 18,75 persen',
            note: 'Peluang lebih dari 60 persen angka dalam 5 lemparan, hanya 1,76 persen pada 100 lemparan',
          },
        ],
      },
      {
        title: 'Pemikiran ekonomi Indonesia',
        lang: 'text',
        rows: [
          {
            code: 'Pasal 33 ayat (1)',
            note: 'Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan',
          },
          {
            code: 'Pasal 33 ayat (4)',
            note: 'Demokrasi ekonomi dengan prinsip efisiensi berkeadilan, masuk lewat perubahan keempat 2002',
          },
          {
            code: '5,0 ÷ 1,1 × 1,08 pangkat 20 = 21,1862',
            note: 'Volume koperasi dari 1,07 ke 5,0 persen PDB, tumbuh sekitar 16,49 persen setahun',
          },
          {
            code: '90,10 persen modal, 1,00 persen suara',
            note: 'Satu anggota satu suara, koperasi kumpulan orang dan bukan kumpulan modal',
          },
          {
            code: 'Putusan MK 28/PUU-XI/2013',
            note: 'Diucapkan 28 Mei 2014, membatalkan seluruh Undang-Undang Nomor 17 Tahun 2012',
          },
          {
            code: 'ekonomi Pancasila',
            note: 'Konsep Mubyarto yang dihadapkan dengan sistem ekonomi pasar dalam Naskah Komprehensif',
          },
        ],
      },
    ],
  },
  /* ================================================================ Rust */
  {
    slug: 'rust-dasar',
    title: 'Rust Dasar',
    group: 'Rust',
    summary:
      'Perintah Cargo dan sintaks Rust Dasar yang paling sering dicari ulang, dari membuat project sampai fungsi dan perulangan. Setiap baris dijalankan dengan Rust 1.100.1, dan hasilnya ditulis apa adanya.',
    sections: [
      {
        title: 'rustup dan Cargo',
        lang: 'bash',
        rows: [
          { code: 'rustc --version', note: 'Versi compiler. Materi ini memakai rustc 1.100.1' },
          {
            code: 'cargo --version',
            note: 'Versi Cargo, ikut terpasang bersama rustc lewat rustup',
          },
          { code: 'rustup show', note: 'Toolchain yang sedang aktif dan host tuple komputermu' },
          {
            code: 'rustup update',
            note: 'Perbarui ke stable terbaru. Butuh internet, dan Rust merilis versi baru setiap enam minggu',
          },
          {
            code: 'cargo new kasir',
            note: 'Buat project berisi `Cargo.toml` dan `src/main.rs` yang mencetak `Hello, world!`',
          },
          {
            code: 'cargo check',
            note: 'Periksa kode tanpa membuat executable. Paling cepat saat sedang menulis',
          },
          {
            code: 'cargo run',
            note: 'Build bila ada perubahan, lalu jalankan executable di `target/debug`',
          },
          {
            code: 'cargo build --release',
            note: 'Build dengan optimasi untuk dipakai sungguhan, hasilnya di `target/release`',
          },
          { code: 'rustfmt src/main.rs', note: 'Rapikan susunan kode sesuai gaya resmi Rust' },
          {
            code: 'rustc --explain E0384',
            note: 'Penjelasan lengkap satu error code, lengkap dengan contoh kode yang salah',
          },
        ],
      },
      {
        title: 'Variabel, tipe, dan konstanta',
        lang: 'rust',
        rows: [
          {
            code: 'let mut stok = 20;',
            note: 'Boleh diubah. Tanpa `mut`, assignment kedua ditolak dengan E0384',
          },
          {
            code: 'let harga = harga * 2;',
            note: 'Shadowing. Variabel baru bernama sama menutup yang lama, 22000 menjadi 44000',
          },
          {
            code: 'let total: u32 = 54_000;',
            note: 'Type annotation. Garis bawah hanya pemisah ribuan supaya mudah dibaca',
          },
          { code: '7 / 2', note: 'Pembagian integer membuang pecahan, hasil 3' },
          { code: '7.0 / 2.0', note: 'Pembagian float, hasil 3.5' },
          {
            code: 'u8::MAX',
            note: 'Batas atas `u8`, hasil 255. Setiap tipe integer punya batasnya sendiri',
          },
          {
            code: 'stok + tambah',
            note: 'Untuk `u8` 250 ditambah 10, debug panic `attempt to add with overflow`, release jadi 4',
          },
          {
            code: '"★★★★".len()',
            note: 'Panjang dalam byte, hasil 12. `.chars().count()` menghitung char, hasil 4',
          },
          {
            code: 'let (nama, harga) = ("Latte", 22_000);',
            note: 'Destructuring, bongkar tuple ke dua variabel sekaligus',
          },
          { code: '[0; 5]', note: 'Array lima elemen bernilai 0, hasil `[0, 0, 0, 0, 0]`' },
          {
            code: 'harga_menu[i]',
            note: 'Index 3 pada array tiga elemen membuat panic `index out of bounds`',
          },
          {
            code: 'const MAKS_GELAS: u32 = 10;',
            note: 'Konstanta wajib bertipe dan ditulis SCREAMING_SNAKE_CASE. Tanpa tipe, compiler menolaknya',
          },
        ],
      },
      {
        title: 'Format dan input',
        lang: 'rust',
        rows: [
          {
            code: 'println!("{harga}");',
            note: 'Nama variabel langsung di dalam placeholder, hasil 18000',
          },
          {
            code: 'println!("{:>8}", 18_000);',
            note: 'Rata kanan lebar 8, spasi ditambahkan di depan angka',
          },
          {
            code: 'println!("{:<8}", "Latte");',
            note: 'Rata kiri lebar 8, spasi ditambahkan di belakang teks',
          },
          {
            code: 'println!("{:-^15}", " KOPI ");',
            note: 'Rata tengah lebar 15 dengan tanda minus sebagai fill, hasil `---- KOPI -----`',
          },
          { code: 'println!("{:03}", 7);', note: 'Lebar 3 dengan nol di depan, hasil 007' },
          { code: 'println!("{:.2}", 3.14159);', note: 'Dua angka di belakang koma, hasil 3.14' },
          {
            code: 'println!("{:.0} dan {:.0}", 2.5, 3.5);',
            note: 'Pembulatan ke genap terdekat, hasil `2 dan 4`',
          },
          {
            code: 'println!("{:?}", ("Latte", 2));',
            note: 'Format debug untuk tuple dan array, hasil `("Latte", 2)`',
          },
          {
            code: 'format!("{} gelas", 3)',
            note: 'Seperti `println!` tetapi menghasilkan `String`, tidak mencetak apa pun',
          },
          {
            code: 'io::stdin().read_line(&mut input).expect("Gagal membaca");',
            note: 'Baca satu baris ketikan ke `String`. Ketik 42 menghasilkan `"42\\n"`',
          },
          {
            code: 'let n: u32 = input.trim().parse().expect("Bukan angka");',
            note: 'Buang baris baru dengan `trim`, lalu ubah teks menjadi angka. Tanpa `trim`, parse gagal',
          },
        ],
      },
      {
        title: 'Fungsi dan alur',
        lang: 'rust',
        rows: [
          {
            code: 'fn subtotal(harga: u32, jumlah: u32) -> u32 {',
            note: 'Setiap parameter wajib bertipe, dan tipe kembalian ditulis sesudah `->`',
          },
          {
            code: 'harga * jumlah',
            note: 'Expression terakhir tanpa titik koma menjadi nilai kembalian. Dengan titik koma, E0308',
          },
          {
            code: 'let ongkir = if jarak > 5 { 10_000 } else { 0 };',
            note: '`if` sebagai expression. Cabang yang berbeda tipe ditolak dengan E0308',
          },
          { code: 'for i in 1..=3 {', note: 'Ulang 1, 2, dan 3. `1..3` berhenti sebelum 3' },
          {
            code: 'for harga in harga_menu {',
            note: 'Ulang setiap elemen array tanpa index, sehingga tidak mungkin keluar batas',
          },
          {
            code: 'while stok > 18 {',
            note: 'Ulang selama syarat masih benar, diperiksa sebelum setiap putaran',
          },
          {
            code: 'break hari;',
            note: 'Di dalam `loop`, `break` boleh membawa nilai yang menjadi hasil seluruh `loop`',
          },
          {
            code: 'Ok(angka) => angka,',
            note: 'Arm `match` untuk `parse` yang berhasil, `angka` berisi nilainya',
          },
          {
            code: 'Err(_) => continue,',
            note: 'Arm untuk `parse` yang gagal, lanjut ke putaran berikutnya tanpa menghentikan program',
          },
        ],
      },
    ],
  },
  {
    slug: 'rust-ownership-struct-enum',
    title: 'Ownership, Struct, dan Enum',
    group: 'Rust',
    summary:
      'Ownership dan borrowing, slice, struct dengan method, serta enum, match, dan Option dari Rust Dasar. Setiap baris dijalankan dengan Rust 1.100.1, termasuk error code dan pesan panic yang disebut catatannya.',
    sections: [
      {
        title: 'Ownership dan borrowing',
        lang: 'rust',
        rows: [
          {
            code: 'let b = a;',
            note: 'Untuk `String` ini move. Memakai `a` sesudahnya ditolak dengan E0382',
          },
          {
            code: 'let b = a.clone();',
            note: 'Deep copy, `a` dan `b` sama-sama tetap bisa dipakai',
          },
          {
            code: 'let y = x;',
            note: 'Integer, `bool`, dan `char` bertipe `Copy`, jadi `x` tetap bisa dipakai',
          },
          {
            code: 'fn panjang(teks: &str) -> usize {',
            note: 'Parameter `&str` menerima `&String` maupun string literal',
          },
          {
            code: 'tambah(&mut stok);',
            note: 'Pinjamkan dengan izin mengubah. Variabelnya sendiri harus `let mut`',
          },
          {
            code: '*stok += 1;',
            note: 'Dereference, ubah nilai yang ditunjuk reference. Stok 20 menjadi 21',
          },
          {
            code: 'let r2 = &mut stok;',
            note: 'Dua `&mut` untuk variabel yang sama yang aktif bersamaan ditolak dengan E0499',
          },
          {
            code: '&teks[0..4]',
            note: 'String slice dari byte 0 sampai sebelum byte 4, hasil `"Kopi"`',
          },
          { code: '&teks[5..]', note: 'Dari byte 5 sampai akhir, hasil `"susu"`' },
          {
            code: '&teks[0..1]',
            note: 'Bila byte 1 jatuh di tengah char seperti ☕, panic `not a char boundary`',
          },
          {
            code: 'String::from("Latte")',
            note: 'Buat `String` milik sendiri dari string literal, sama dengan `"Latte".to_string()`',
          },
          { code: 'nama.as_str()', note: 'Pinjam isi `String` sebagai `&str`' },
          {
            code: 'fn nama() -> &String {',
            note: 'Ditolak dengan E0106. Kembalikan `String` bila nilainya dibuat di dalam fungsi',
          },
        ],
      },
      {
        title: 'Struct dan method',
        lang: 'rust',
        rows: [
          {
            code: '#[derive(Debug)]',
            note: 'Tulis di atas struct supaya bisa dicetak dengan `{:?}` dan `{:#?}`',
          },
          {
            code: 'struct Menu { nama: String, harga: u32 }',
            note: 'Struct dengan dua field bernama, masing-masing bertipe',
          },
          {
            code: 'Menu { nama, harga }',
            note: 'Field init shorthand, untuk variabel yang namanya sama dengan field',
          },
          {
            code: 'Menu { harga: 20_000, ..kopi }',
            note: 'Field lain diambil dari `kopi`. `nama` ikut move, jadi `kopi.nama` tidak bisa dipakai lagi',
          },
          { code: 'struct Rupiah(u32);', note: 'Tuple struct, isinya dibaca dengan `.0`' },
          { code: 'impl Menu {', note: 'Blok tempat method dan associated function milik `Menu`' },
          {
            code: 'fn total(&self, jumlah: u32) -> u32 {',
            note: 'Method yang membaca field tanpa mengambil ownership, dipanggil `latte.total(2)`',
          },
          {
            code: 'fn new(nama: &str, harga: u32) -> Self {',
            note: 'Associated function tanpa `self`, dipanggil `Menu::new("Latte", 22_000)`',
          },
          {
            code: 'println!("{:#?}", latte);',
            note: 'Format debug bersusun, satu field per baris',
          },
        ],
      },
      {
        title: 'Enum, match, dan Option',
        lang: 'rust',
        rows: [
          {
            code: 'enum Ukuran { Kecil, Besar }',
            note: 'Tipe yang nilainya selalu tepat satu dari variannya',
          },
          {
            code: 'Ukuran::Besar => 5_000,',
            note: 'Satu arm `match`. Varian yang tidak ditangani ditolak dengan E0004',
          },
          { code: '1..=5 => "sedikit",', note: 'Pola range, cocok untuk 1 sampai 5 termasuk 5' },
          { code: '"KP" | "LT" => "kopi",', note: 'Dua pola dalam satu arm' },
          {
            code: '_ => "lainnya",',
            note: 'Pola penampung untuk semua yang tidak cocok dengan arm di atasnya',
          },
          {
            code: 'daftar.get(5)',
            note: 'Index di luar jangkauan menghasilkan `None`, bukan panic',
          },
          { code: '.unwrap_or(0)', note: 'Ambil isi `Some`, atau 0 bila hasilnya `None`' },
          {
            code: '.unwrap()',
            note: 'Pada `None` program berhenti dengan panic. Pakai hanya bila `None` memang mustahil',
          },
          {
            code: 'if let Some(menu) = daftar.get(0) {',
            note: 'Jalankan blok hanya bila hasilnya `Some`',
          },
          {
            code: 'let Some(menu) = daftar.get(i) else { return; };',
            note: 'Ambil isi `Some`, atau keluar dari fungsi bila hasilnya `None`',
          },
          {
            code: 'stok.checked_sub(5)',
            note: 'Pengurangan aman. Untuk stok 3 hasilnya `None`, sedangkan `checked_sub(2)` hasilnya `Some(1)`',
          },
        ],
      },
    ],
  },
  {
    slug: 'rust-menengah',
    title: 'Rust Menengah',
    group: 'Rust',
    summary:
      'Koleksi, error handling, Cargo, dan module dari Rust Menengah yang paling sering dicari ulang. Setiap baris dijalankan dengan Rust 1.100.1, dan hasilnya ditulis apa adanya.',
    sections: [
      {
        title: 'Koleksi',
        lang: 'rust',
        rows: [
          {
            code: 'let mut antrean = vec![22_000, 18_000];',
            note: 'Buat vector sekaligus isinya. `push` menambah di belakang, `pop` mengambil yang terakhir',
          },
          {
            code: 'antrean.get(5)',
            note: 'Hasil `None` bila posisinya tidak ada. `antrean[5]` justru panic index out of bounds',
          },
          {
            code: 'for harga in &antrean',
            note: 'Pinjam untuk dibaca, vector tetap bisa dipakai sesudah perulangan',
          },
          {
            code: 'for harga in &mut antrean { *harga += 1_000; }',
            note: 'Pinjam untuk diubah. Elemen diganti lewat tanda bintang',
          },
          {
            code: 'teks.push_str(" panas");',
            note: 'Tambah teks ke `String` yang `mut`, argumennya tidak diambil alih',
          },
          {
            code: 'format!("{} {} gelas", menu, jumlah)',
            note: 'Susun `String` baru tanpa mengambil alih satu pun argumen',
          },
          {
            code: '"Kopi  susu ".split_whitespace()',
            note: 'Potong di setiap rangkaian spasi, hasilnya Kopi lalu susu tanpa potongan kosong',
          },
          {
            code: 'harga.insert(String::from("LT"), 22_000);',
            note: 'Simpan pasangan kunci dan nilai. Kunci yang sama menggantikan nilai lama',
          },
          {
            code: '*rekap.entry(kode).or_insert(0) += gelas;',
            note: 'Jumlahkan per kunci. Kunci yang belum ada diisi 0 lebih dulu',
          },
          {
            code: 'let mut rekap = BTreeMap::new();',
            note: 'Seperti `HashMap`, tetapi isinya selalu urut menurut kunci saat dicetak',
          },
        ],
      },
      {
        title: 'Error handling',
        lang: 'rust',
        rows: [
          {
            code: 'panic!("Stok {menu} habis")',
            note: 'Hentikan program dengan pesan. `RUST_BACKTRACE=1` di depan perintah menampilkan backtrace',
          },
          {
            code: 'fs::read_to_string("menu.txt")',
            note: 'Hasilnya `Result<String, io::Error>`, dengan `kind()` bernilai `NotFound` bila file tidak ada',
          },
          {
            code: 'match hasil { Ok(isi) => isi, Err(e) => return Err(e) }',
            note: 'Buka `Result`. Compiler memastikan kegagalan tidak terlupa',
          },
          {
            code: 'let isi = fs::read_to_string(nama)?;',
            note: 'Keluarkan isi `Ok`, atau kembalikan `Err` ke pemanggil saat itu juga',
          },
          {
            code: 'cari_harga(kode).ok_or("kode tidak dikenal")?',
            note: 'Ubah `Option` menjadi `Result` supaya bisa diteruskan dengan tanda tanya',
          },
          {
            code: 'fn main() -> Result<(), Box<dyn Error>>',
            note: 'Main yang boleh memakai tanda tanya untuk error jenis apa pun',
          },
          {
            code: 'impl From<ParseIntError> for ErrorPesanan',
            note: 'Tanda tanya mengubah error parse menjadi error buatanmu secara otomatis',
          },
          {
            code: '.expect("menu.txt harus ada")',
            note: 'Panic dengan pesan sendiri. Pantas hanya untuk keadaan yang seharusnya mustahil',
          },
        ],
      },
      {
        title: 'Package dan Cargo',
        lang: 'bash',
        rows: [
          {
            code: 'cargo new --lib harga',
            note: 'Buat library crate berisi `src/lib.rs`. `cargo run` di sana ditolak karena tidak ada program',
          },
          {
            code: 'cargo run --bin laporan',
            note: 'Jalankan `src/bin/laporan.rs` saat package berisi beberapa program',
          },
          {
            code: 'cargo add rand@0.10.4',
            note: 'Tambah dependency ke `Cargo.toml`. Versi persisnya dikunci di `Cargo.lock`',
          },
          { code: 'cargo tree', note: 'Tampilkan dependency beserta transitive dependency-nya' },
        ],
      },
      {
        title: 'Module',
        lang: 'rust',
        rows: [
          {
            code: 'pub mod menu { pub fn harga() {} }',
            note: 'Setiap tingkat path harus `pub` agar bisa dipakai dari crate lain. Yang privat ditolak E0603',
          },
          {
            code: 'crate::menu::harga(kode)',
            note: 'Path absolut dari akar crate, tetap benar saat kode dipindah ke module lain',
          },
          {
            code: 'super::harga(kode)',
            note: 'Path dari module induk, satu tingkat di atas module saat ini',
          },
          {
            code: 'use kasir::menu;',
            note: 'Untuk fungsi, bawa module induknya lalu panggil `menu::harga`',
          },
          {
            code: 'use std::io::Result as IoResult;',
            note: 'Beri nama lain saat dua item bernama sama',
          },
          {
            code: 'pub use pesanan::Jumlah;',
            note: 'Buka ulang item dari akar library, sehingga cukup ditulis `kasir::Jumlah`',
          },
          {
            code: 'mod menu;',
            note: 'Muat isi module dari `src/menu.rs`. File yang tidak ada ditolak E0583',
          },
        ],
      },
    ],
  },
  {
    slug: 'rust-generic-test-iterator',
    title: 'Rust Generic, Test, dan Iterator',
    group: 'Rust',
    summary:
      'Generic, trait, lifetime, cargo test, closure, dan iterator dari Rust Menengah. Setiap baris dijalankan dengan Rust 1.100.1, termasuk setiap error code yang disebut catatannya.',
    sections: [
      {
        title: 'Generic, trait, dan lifetime',
        lang: 'rust',
        rows: [
          {
            code: 'fn terbesar<T: PartialOrd>(daftar: &[T]) -> &T',
            note: 'Satu fungsi untuk banyak tipe. Tanpa `PartialOrd`, perbandingan di dalamnya ditolak E0369',
          },
          {
            code: 'struct Rentang<T> { bawah: T, atas: T }',
            note: 'Kedua field harus bertipe sama. `impl Rentang<f64>` menulis method khusus f64',
          },
          {
            code: 'trait Ringkas { fn ringkas(&self) -> String; }',
            note: 'Janji sebuah kemampuan. Method yang tidak ditulis di blok `impl` ditolak E0046',
          },
          {
            code: 'impl fmt::Display for Vec<u32>',
            note: 'Trait luar untuk tipe luar ditolak E0117, orphan rule. Bungkus dulu dalam tuple struct',
          },
          {
            code: 'fn cetak(item: &impl Ringkas)',
            note: 'Terima tipe apa saja yang `Ringkas`. Dua parameter `impl Ringkas` boleh berbeda tipe',
          },
          {
            code: 'where T: Ringkas + Debug,',
            note: 'Pindahkan syarat ke bawah signature supaya nama fungsi tetap mudah dibaca',
          },
          {
            code: '#[derive(Debug, Clone, PartialEq, Default)]',
            note: 'Implementasi otomatis. Field yang belum punya trait itu ditolak E0277',
          },
          {
            code: 'f.pad(&rupiah(self.0))',
            note: 'Di dalam `Display`, hormati lebar kolom seperti `{:>12}`. `write!` mengabaikannya',
          },
          {
            code: "fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str",
            note: 'Hasil sah selama masukan yang lebih pendek umurnya masih hidup. Tanpa annotation E0106',
          },
          {
            code: "struct Baris<'a> { kode: &'a str }",
            note: 'Struct yang meminjam tidak boleh hidup lebih lama dari data yang dipinjamnya',
          },
        ],
      },
      {
        title: 'cargo test',
        lang: 'bash',
        rows: [
          {
            code: 'cargo test',
            note: 'Jalankan semua test bersamaan. Urutan baris test bisa berbeda tiap kali',
          },
          {
            code: 'cargo test ribuan',
            note: 'Hanya test yang namanya memuat ribuan, sisanya dihitung filtered out',
          },
          { code: 'cargo test --lib', note: 'Hanya unit test di library' },
          { code: 'cargo test --test struk', note: 'Hanya integration test di `tests/struk.rs`' },
          { code: 'cargo test -- --ignored', note: 'Hanya test yang diberi `#[ignore]`' },
          {
            code: 'cargo test -- --show-output',
            note: 'Tampilkan juga `println!` dari test yang lolos',
          },
          {
            code: 'cargo test -- --test-threads=1',
            note: 'Jalankan satu test pada satu waktu, tidak bersamaan',
          },
        ],
      },
      {
        title: 'Menulis test',
        lang: 'rust',
        rows: [
          {
            code: '#[cfg(test)] mod tests { use super::*; }',
            note: 'Module test yang hanya di-compile saat `cargo test`. Tanpa `use super::*` fungsi tidak ditemukan',
          },
          {
            code: 'assert_eq!(rupiah(22_000), "Rp22.000");',
            note: 'Saat gagal mencetak left dan right. Nilainya harus punya `PartialEq` dan `Debug`',
          },
          {
            code: 'assert!(hasil.is_err(), "didapat {hasil:?}");',
            note: 'Periksa kondisi, dengan pesan sendiri yang tampil saat gagal',
          },
          {
            code: '#[should_panic(expected = "maksimal 20")]',
            note: 'Lolos hanya bila panic dengan pesan yang memuat teks itu',
          },
          {
            code: 'fn spasi_dibuang() -> Result<(), String>',
            note: 'Test yang boleh memakai tanda tanya. `Err` membuatnya gagal dengan baris `Error:`',
          },
          {
            code: '#[ignore]',
            note: 'Lewati test sampai diminta dengan `cargo test -- --ignored`',
          },
        ],
      },
      {
        title: 'Closure, iterator, dan program CLI',
        lang: 'rust',
        rows: [
          {
            code: 'let potong = |harga: u32| harga * 85 / 100;',
            note: 'Closure yang bisa memakai variabel dari sekitarnya. `fn` yang mencobanya ditolak E0434',
          },
          {
            code: 'let cetak = move || println!("{pesanan:?}");',
            note: 'Ambil ownership. Memakai `pesanan` sesudahnya ditolak E0382',
          },
          {
            code: 'pilihan.unwrap_or_else(|| menu_termurah(&daftar))',
            note: 'Closure hanya dijalankan bila isinya `None`',
          },
          {
            code: 'daftar.sort_by_key(|menu| menu.harga)',
            note: 'Urutkan dengan kunci yang dihitung closure untuk setiap elemen',
          },
          {
            code: 'suhu.sort_by(|a, b| a.total_cmp(b))',
            note: 'Urutkan `Vec<f64>`. Bila tipenya masih `{float}`, `total_cmp` ditolak E0599',
          },
          {
            code: 'harga.iter().map(|h| h + 1_000).collect::<Vec<u32>>()',
            note: 'Adaptor malas, baru berjalan saat dihabiskan `collect`',
          },
          {
            code: 'daftar.iter().filter(|j| j.menu == cari).count()',
            note: 'Hitung elemen yang lolos saring',
          },
          {
            code: 'harga.iter().sum::<u32>()',
            note: 'Jumlahkan elemen. Tanpa tipe tujuan ditolak E0283',
          },
          {
            code: 'let args: Vec<String> = env::args().collect();',
            note: 'Argumen program, dengan nama program di index 0',
          },
          {
            code: 'env::var("IGNORE_CASE").is_ok()',
            note: 'Periksa ada tidaknya environment variable, apa pun nilainya',
          },
          {
            code: 'eprintln!("Aplikasi error: {e}");',
            note: 'Tulis ke stderr, tetap tampil saat stdout dialihkan ke file',
          },
          {
            code: 'process::exit(1)',
            note: 'Hentikan program dengan exit code 1 sebagai tanda gagal',
          },
        ],
      },
    ],
  },
  {
    slug: 'rust-mahir',
    title: 'Rust Mahir',
    group: 'Rust',
    summary:
      'Smart pointer, concurrency, dan async dari Rust Mahir yang paling sering dicari ulang. Setiap baris dijalankan dengan Rust 1.100.1, baris async dengan tokio 1.54.1, termasuk setiap error code dan panic yang disebut catatannya.',
    sections: [
      {
        title: 'Smart pointer',
        lang: 'rust',
        rows: [
          {
            code: 'let harga = Box::new(22_000);',
            note: 'Simpan nilai di heap. `*harga` membaca isinya, 22000',
          },
          {
            code: 'enum Antrean { Orang(String, Box<Antrean>), Kosong }',
            note: 'Tipe rekursif butuh Box. Tanpa Box ditolak `E0072` recursive type has infinite size',
          },
          {
            code: 'impl<T> Deref for Kantong<T> { type Target = T; fn deref(&self) -> &T { &self.0 } }',
            note: 'Membuat `*kantong` bekerja. Tanpa `Deref` ditolak `E0614` cannot be dereferenced',
          },
          {
            code: 'impl Drop for Struk { fn drop(&mut self) { println!("drop"); } }',
            note: 'Dijalankan otomatis saat nilai keluar dari scope, sesudah baris terakhir `main`',
          },
          {
            code: 'drop(pertama);',
            note: 'Lepas lebih awal. Memanggil `pertama.drop()` langsung ditolak `E0040`',
          },
          {
            code: 'let salinan = Rc::clone(&menu);',
            note: 'Pemilik kedua tanpa menyalin isi. `Rc::strong_count(&menu)` menjadi 2',
          },
          {
            code: 'let lemah = Rc::downgrade(&menu);',
            note: 'Rujukan `Weak`. `lemah.upgrade()` memberi `None` sesudah semua `Rc` dilepas',
          },
          {
            code: 'catatan.borrow_mut().push("Latte");',
            note: 'Ubah isi `RefCell` lewat reference immutable',
          },
          {
            code: 'let _a = c.borrow_mut(); let _b = c.borrow_mut();',
            note: 'Dua pinjaman ubah sekaligus, panic RefCell already borrowed saat berjalan',
          },
          {
            code: '*kasir.borrow_mut() -= 1;',
            note: '`Rc<RefCell<T>>`, setiap pemilik bisa mengubah isinya. Stok 12 menjadi 11',
          },
        ],
      },
      {
        title: 'Concurrency',
        lang: 'rust',
        rows: [
          {
            code: 'thread::spawn(|| 2 + 2).join().unwrap()',
            note: '`join` menunggu thread selesai dan mengembalikan hasilnya, 4',
          },
          {
            code: 'thread::spawn(move || println!("{pesanan:?}"))',
            note: '`move` memindahkan nilai ke thread. Tanpa `move` ditolak `E0373`',
          },
          {
            code: 'thread::scope(|s| { s.spawn(|| println!("{stok:?}")); });',
            note: 'Thread boleh meminjam data, semuanya di-join sebelum scope selesai',
          },
          {
            code: 'let (tx, rx) = mpsc::channel();',
            note: 'Channel antar thread. `tx.send(v)` mengirim, `rx.recv()` menunggu satu nilai',
          },
          {
            code: 'let tx2 = tx.clone();',
            note: 'Pengirim kedua. mpsc berarti banyak pengirim, satu penerima',
          },
          {
            code: 'for pesan in rx',
            note: 'Berhenti sendiri saat semua pengirim dilepas',
          },
          {
            code: 'let total = Arc::new(Mutex::new(0));',
            note: 'Data bersama yang bisa diubah banyak thread, `Arc::clone` untuk setiap thread',
          },
          {
            code: '*total.lock().unwrap() += 1;',
            note: 'Kunci dilepas saat `MutexGuard` keluar dari scope. Empat thread menghasilkan 4',
          },
          {
            code: 'thread::spawn(move || println!("{menu}")) // menu: Rc<i32>',
            note: '`Rc` tidak `Send`, ditolak `E0277` cannot be sent between threads safely',
          },
          {
            code: 'Arc::new(RefCell::new(1)) // dibagi ke thread lain',
            note: '`RefCell` tidak `Sync`, ditolak `E0277` cannot be shared between threads safely',
          },
        ],
      },
      {
        title: 'Async dengan tokio',
        lang: 'rust',
        rows: [
          {
            code: '#[tokio::main(flavor = "current_thread")]',
            note: '`main` async dengan runtime satu thread. Tanpa pilihan, butuh fitur `rt-multi-thread`',
          },
          {
            code: 'let malas = buat_kopi("latte", 10);',
            note: 'Future malas. Isinya baru berjalan saat `malas.await`',
          },
          {
            code: 'tokio::spawn(async { 6 * 7 }).await.unwrap()',
            note: 'Task langsung berjalan, `JoinHandle` di-await, hasilnya 42',
          },
          {
            code: 'tokio::time::sleep(Duration::from_millis(50)).await;',
            note: 'Menunggu sambil menyerahkan giliran ke task lain, beda dari `std::thread::sleep`',
          },
          {
            code: 'let (a, b) = tokio::join!(latte(), americano());',
            note: 'Bersamaan. 100 dan 50 milidetik selesai sekitar 100 milidetik',
          },
          {
            code: 'tokio::select! { k = latte() => k, k = americano() => k }',
            note: 'Ambil yang paling cepat, americano. Future yang kalah dibatalkan',
          },
          {
            code: 'timeout(Duration::from_millis(20), tubruk()).await',
            note: 'Hasil `Err(Elapsed(()))` bila waktunya habis lebih dulu',
          },
          {
            code: 'let (tx, mut rx) = mpsc::channel(2);',
            note: 'Channel tokio berkapasitas 2. `send(...).await` menunggu bila antrean penuh',
          },
          {
            code: 'while let Some(n) = rx.recv().await',
            note: 'Terima sampai semua pengirim dilepas dan `recv` memberi `None`',
          },
          {
            code: 'tokio::task::spawn_blocking(|| hitung()).await.unwrap()',
            note: 'Perhitungan berat di thread khusus supaya task lain tetap jalan',
          },
        ],
      },
    ],
  },
  {
    slug: 'rust-trait-object-cargo',
    title: 'Rust Trait Object, Fitur Lanjutan, dan Cargo',
    group: 'Rust',
    summary:
      'Trait object, pattern, unsafe, trait dan tipe lanjutan, macro, Cargo, dan server dari Rust Mahir. Setiap baris dijalankan dengan Rust 1.100.1, termasuk setiap error code yang disebut catatannya.',
    sections: [
      {
        title: 'Trait object dan pattern',
        lang: 'rust',
        rows: [
          {
            code: 'let daftar: Vec<Box<dyn Ringkas>> = vec![...];',
            note: 'Satu Vec untuk banyak tipe. Tanpa `dyn` ditolak `E0782` expected a type, found a trait',
          },
          {
            code: 'fn cetak(item: &dyn Ringkas)',
            note: 'Pinjam trait object, pemanggil tetap memiliki nilainya',
          },
          {
            code: 'fn gandakan(&self) -> Self where Self: Sized;',
            note: 'Tanpa `where Self: Sized`, trait tidak dyn compatible, `E0038`',
          },
          {
            code: 'if let Some(s) = self.status.take()',
            note: 'Pindahkan isi field keluar dan tinggalkan `None`',
          },
          {
            code: 'let (nama, harga, stok) = ("Latte", 22_000, 12);',
            note: 'Destructuring tuple. Jumlah nama yang berbeda ditolak `E0308`',
          },
          {
            code: 'let Some(harga) = cari_harga(nama) else { return None; };',
            note: 'Pattern refutable di `let` biasa ditolak `E0005`',
          },
          {
            code: 'if let Ok(poin) = poin && poin > 300',
            note: 'Let chain, diterima di edition 2024',
          },
          {
            code: 'Some(n) if n == meja_vip => ...',
            note: 'Match guard. `Some(meja_vip)` justru membuat variabel baru yang cocok dengan semua meja',
          },
          {
            code: 'jumlah @ 1..=3 => ...',
            note: 'Uji range sekaligus simpan nilainya',
          },
          {
            code: 'let Struk { total, tunai, .. } = struk;',
            note: 'Ambil dua field dan abaikan sisanya',
          },
        ],
      },
      {
        title: 'Fitur lanjutan',
        lang: 'rust',
        rows: [
          {
            code: 'let p = &raw mut stok; unsafe { *p -= 1; }',
            note: 'Membaca atau mengubah lewat raw pointer di luar `unsafe` ditolak `E0133`',
          },
          {
            code: 'unsafe extern "C" { safe fn abs(input: i32) -> i32; }',
            note: 'Fungsi C tanpa blok `unsafe` di pemanggil. `abs(-2_500)` menjadi 2500',
          },
          {
            code: 'impl Iterator for NomorAntrean { type Item = String; ... }',
            note: 'Cukup `next`, semua method iterator ikut tersedia. Hasilnya A-001 sampai A-003',
          },
          {
            code: 'impl Add for Rupiah { type Output = Rupiah; ... }',
            note: 'Tanda tambah untuk tipe sendiri. Tanpa `Add` ditolak `E0369` cannot add',
          },
          {
            code: '<Pesanan as Struk>::nama_format()',
            note: 'Fungsi tanpa `self` yang namanya bentrok. `Struk::nama_format()` ditolak `E0790`',
          },
          {
            code: 'struct DaftarPesanan(Vec<String>);',
            note: 'Newtype untuk `Display`. Langsung pada `Vec<String>` ditolak `E0117` orphan rule',
          },
          {
            code: 'type Hasil<T> = Result<T, String>;',
            note: 'Alias menyingkat tipe panjang, tetapi bukan tipe baru',
          },
          {
            code: 'fn tutup_kasir(alasan: &str) -> ! { panic!(...) }',
            note: 'Tipe never, fungsi yang tidak pernah kembali ke pemanggilnya',
          },
          {
            code: 'fn cetak<T: Display + ?Sized>(isi: &T)',
            note: 'Menerima `str` juga. Tanpa `?Sized` ditolak `E0277` size cannot be known',
          },
          {
            code: 'fn buat_diskon(p: u32) -> Box<dyn Fn(u32) -> u32>',
            note: 'Closure berbeda dalam satu Vec. Dua `impl Fn` di satu Vec ditolak `E0308`',
          },
          {
            code: 'macro_rules! menu { ( $( $n:expr => $h:expr ),* $(,)? ) => {{ ... }}; }',
            note: 'Pengulangan dengan pemisah koma, dan koma di akhir daftar boleh',
          },
        ],
      },
      {
        title: 'Cargo dan server',
        lang: 'bash',
        rows: [
          {
            code: 'opt-level = 1  # di [profile.dev]',
            note: 'Baris Finished build dev menjadi optimized, bukan unoptimized',
          },
          {
            code: 'cargo build --release',
            note: 'Profile release, keterangan Finished optimized, hasil di `target/release`',
          },
          { code: 'cargo doc', note: 'Dokumentasi HTML dari `///` dan `//!` di `target/doc`' },
          {
            code: 'cargo test --doc',
            note: 'Jalankan hanya doc test, satu test untuk setiap blok contoh',
          },
          {
            code: 'hitung = { path = "../hitung" }',
            note: 'Path dependency di workspace. Tanpanya `use hitung` ditolak `E0432`',
          },
          {
            code: 'cargo run -p kasir_ws',
            note: 'Pilih package di workspace. `cargo new` di dalamnya menambah `members` otomatis',
          },
          {
            code: 'cargo run --example pelanggan',
            note: 'Jalankan program di `examples/` yang memakai library package itu',
          },
        ],
      },
      {
        title: 'Server dan thread pool',
        lang: 'rust',
        rows: [
          {
            code: 'TcpListener::bind("127.0.0.1:0")',
            note: 'Port kosong pilihan sistem operasi, baca dengan `local_addr`',
          },
          {
            code: 'let Some(Ok(baris)) = BufReader::new(&stream).lines().next() else { return; };',
            note: 'Permintaan berisi byte bukan teks diabaikan, server tidak panic',
          },
          {
            code: 'pool.execute(|| layani(stream));',
            note: 'Serahkan koneksi ke thread pool sebagai job',
          },
          {
            code: 'let job = receiver.lock().unwrap().recv();',
            note: 'Ambil job dengan `let` supaya kunci dilepas sebelum job berjalan. `while let` menahannya',
          },
          {
            code: 'for worker in self.workers.drain(..)',
            note: 'Di `Drop` thread pool, sesudah `drop(self.sender.take())`, lalu `join` setiap worker',
          },
        ],
      },
    ],
  },
];
