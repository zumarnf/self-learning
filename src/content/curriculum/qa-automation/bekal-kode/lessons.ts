import {
  callout,
  checklist,
  code,
  h2,
  p,
  references,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * QA Automation — Chapter 1, six lessons.
 *
 * Just enough code for a tester who finished QA Basic: npm, the JavaScript a test needs, async and
 * await, TypeScript as a checker, and reading a stack trace. Each lesson points to Frontend Basic
 * for the full treatment instead of repeating it. Every example lives in one folder, uji-kedai, and
 * the outputs were captured in that cumulative state, so a reader who follows along sees the same
 * thing: lesson 1.4 imports from rupiah.ts rather than data-buku because data-buku.js from lesson
 * 1.2 still exists and would hide the error.
 *
 * Node 24.21.0, npm 11.19.0, TypeScript 6.0.3, @types/node 26.6.5, run in node:24-alpine against
 * Kedai Buku 1.4.2 and 1.5.1. Transcripts are in plans/kategori-qa-automation/keluaran/bab1-*.txt.
 * Lesson 1.6 prints Kedai Buku 1.5.1 in full; that file is stored under
 * plans/kategori-qa-automation/aplikasi-uji/1.5.1/ next to the diff it was built from.
 */
export const lessons: LessonDraft[] = [
  written(
    'node-dan-npm',
    'Node dan npm untuk Tester',
    24,
    'Menyiapkan folder test sendiri dengan npm, mengerti isi package.json dan package-lock.json, menjalankan alat dengan npx, dan kenapa versi alat test harus dikunci persis.',
    [
      p(
        'Hampir semua panduan test otomatis dimulai dengan dua perintah yang belum pernah kamu ketik di QA Basic, yaitu `npm install` dan `npx`. Di bab 2 kamu akan mengetik `npm install --save-dev --save-exact @playwright/test@1.64.0`, lalu `npx playwright test`. Kalau kedua perintah itu terasa seperti mantra, setiap error yang muncul darinya juga terasa seperti mantra, dan kamu tidak tahu harus membaca bagian mana.',
      ),
      p(
        'Sub-bab ini menyiapkan folder kerja yang akan dipakai sampai akhir kategori, dan membongkar apa yang sebenarnya terjadi saat npm memasang sebuah alat. Kamu sudah memakai Node sejak QA Basic, yaitu saat menjalankan `node kedai.mjs`. npm ikut terpasang bersama Node, jadi tidak ada yang perlu dipasang terpisah.',
      ),
      p(
        'Bayangkan npm sebagai bagian gudang di sebuah kantor. Kamu menulis daftar alat yang dibutuhkan tim di selembar formulir, yaitu `package.json`. Bagian gudang mengambil alat itu dan menaruhnya di lemari khusus folder ini, yaitu `node_modules`. Lalu ia menulis tanda terima yang mencatat nomor seri setiap barang, yaitu `package-lock.json`, supaya rekan yang meminta alat yang sama mendapat barang yang persis sama. Batas analoginya, satu alat dari npm sering membawa puluhan alat lain yang ia butuhkan. Di bab 6, satu perintah yang memasang Cypress dan TypeScript menambahkan 172 paket sekaligus.',
      ),

      terms(
        {
          term: 'npm',
          meaning:
            'Kependekan dari Node Package Manager, dibaca "en pi em". Program yang memasang, memperbarui, dan mencatat paket untuk project Node. Ia ikut terpasang bersama Node, dan perintahnya selalu diawali `npm`, misalnya `npm install`.',
        },
        {
          term: 'package (paket)',
          meaning:
            'Kumpulan kode siap pakai yang diterbitkan di npm registry, gudang paket publik di internet, dibaca "pekej". Contohnya `typescript` dan `@playwright/test`. Setiap paket punya nomor versi seperti `6.0.3`, dan versi yang berbeda bisa berperilaku berbeda.',
        },
        {
          term: 'package.json',
          meaning:
            'File di akar folder project yang berisi nama project, daftar paket yang dibutuhkan beserta versinya, dan perintah pendek bernama npm script. File inilah yang dibaca `npm install` untuk tahu apa yang harus dipasang.',
        },
        {
          term: 'devDependency',
          meaning:
            'Paket yang hanya dibutuhkan selama mengembangkan dan menguji, bukan saat aplikasi dipakai pengguna, dibaca "dev dipendensi". Alat test seperti Playwright dan TypeScript selalu masuk ke sini, dipasang dengan `--save-dev` dan dicatat di bagian `devDependencies`.',
        },
        {
          term: 'node_modules',
          meaning:
            'Folder tempat npm menaruh semua paket yang dipasang untuk satu project, dibaca "nod modyuls". Isinya bisa ratusan MB, selalu bisa dibuat ulang dari `package.json` dan `package-lock.json`, dan tidak pernah dimasukkan ke git.',
        },
        {
          term: 'package-lock.json',
          meaning:
            'File catatan yang ditulis npm sendiri, berisi versi pasti setiap paket yang terpasang, termasuk paket yang dibawa paket lain. Dengan file ini, `npm ci` di komputer rekan atau di server CI memasang susunan yang sama persis.',
        },
        {
          term: 'npx',
          meaning:
            'Perintah untuk menjalankan program yang dibawa sebuah paket, dibaca "en pi eks". `npx tsc` menjalankan `tsc` dari `node_modules` folder ini. Kalau paketnya tidak ada di sana, npx mengunduh paket bernama sama dari internet, dan studi kasus sub-bab ini memperlihatkan kenapa itu berbahaya.',
        },
        {
          term: 'npm script',
          meaning:
            'Perintah pendek yang diberi nama di bagian `scripts` pada `package.json`, dibaca "en pi em skrip". Contohnya `"test": "node --test"`, dijalankan dengan `npm test`. Satu nama yang sama dipakai semua orang di tim dan oleh server CI.',
        },
      ),

      h2('Folder kerja kategori ini'),
      p(
        'Sejak QA Basic, Kedai Buku ada di folder `kedai-buku` di home kamu. Test otomatis tidak ditaruh di dalam folder aplikasi itu. Ia mendapat folder sendiri di sebelahnya, karena di dunia kerja kode test sering hidup di repository terpisah, dan karena kamu tidak ingin perintah npm untuk test mengubah apa pun di folder aplikasi yang sedang diuji.',
      ),
      code(
        'text',
        `
        /home/kamu
        ├── kedai-buku     aplikasi yang diuji, dari QA Basic
        └── uji-kedai      test otomatis, dibuat di sub-bab ini
        `,
      ),
      code(
        'bash',
        `
        $ mkdir uji-kedai
        $ cd uji-kedai
        $ npm init -y
        Wrote to /home/kamu/uji-kedai/package.json:

        {
          "name": "uji-kedai",
          "version": "1.0.0",
          "description": "",
          "main": "index.js",
          "scripts": {
            "test": "echo \\"Error: no test specified\\" && exit 1"
          },
          "keywords": [],
          "author": "",
          "license": "ISC",
          "type": "commonjs"
        }


        $ npm pkg set type=module
        `,
        {
          caption:
            'Dijalankan dari folder home dengan Node 24.21.0 dan npm 11.19.0. Di npm 12, perintah npx mencetak dua baris tambahan berawalan `npm notice run`, yang tidak ditampilkan di kategori ini.',
        },
      ),
      p(
        '`npm init -y` membuat `package.json` dengan isi bawaan tanpa bertanya apa pun. Pilihan `-y` berarti "ya untuk semua". Kebanyakan isinya tidak penting untuk folder test, tetapi satu baris perlu diganti, yaitu `"type": "commonjs"`. `npm pkg set type=module` mengubahnya menjadi `module`, sehingga file JavaScript di folder ini boleh memakai `import` dan `export`, bentuk yang dipakai semua contoh test di kategori ini.',
      ),

      h2('Memasang alat dengan versi yang dikunci'),
      code(
        'bash',
        `
        $ npm install --save-dev --save-exact typescript@6.0.3

        added 1 package, and audited 2 packages in 4s

        found 0 vulnerabilities
        $ cat package.json
        {
          "name": "uji-kedai",
          "version": "1.0.0",
          "description": "",
          "main": "index.js",
          "scripts": {
            "test": "echo \\"Error: no test specified\\" && exit 1"
          },
          "keywords": [],
          "author": "",
          "license": "ISC",
          "type": "module",
          "devDependencies": {
            "typescript": "6.0.3"
          }
        }
        `,
      ),
      p(
        'Perintah pemasangan punya empat bagian. `npm install` meminta npm memasang sesuatu. `typescript@6.0.3` menyebut nama paket dan versinya, dipisah tanda `@`. `--save-dev` mencatatnya sebagai devDependency, karena TypeScript hanya dipakai saat menulis dan memeriksa test. `--save-exact` mencatat angka versinya persis `6.0.3`. Tanpa pilihan ini npm menulis `^6.0.3`, yang berarti versi 6 apa pun yang lebih baru juga boleh dipasang di kemudian hari.',
      ),
      p(
        'Untuk seorang tester, `--save-exact` bukan soal selera. Kamu sudah belajar di QA Basic bahwa hasil test harus bisa direproduksi. Kalau alat test di komputermu versi 6.0.3 dan di komputer rekan versi 6.1.0, satu test bisa lulus di satu tempat dan gagal di tempat lain, dan kalian menghabiskan sore untuk mencari bug yang sebenarnya hanya beda versi alat.',
      ),
      code(
        'bash',
        `
        $ ls
        node_modules
        package-lock.json
        package.json
        $ ls node_modules
        typescript
        $ ls node_modules/.bin
        tsc
        tsserver
        $ npx tsc --version
        Version 6.0.3
        `,
      ),
      p(
        'Sekarang ada dua hal baru di folder. `node_modules` berisi paket yang dipasang, dan di dalamnya ada folder `.bin` yang berisi program yang dibawa paket itu, yaitu `tsc` dan `tsserver`. `npx tsc` mencari `tsc` di `node_modules/.bin` folder ini lalu menjalankannya. Karena itu versi yang menjawab adalah 6.0.3, versi yang baru saja kamu kunci, bukan versi lain yang mungkin terpasang di tempat lain di komputermu.',
      ),
      code(
        'bash',
        `
        $ head -12 package-lock.json
        {
          "name": "uji-kedai",
          "version": "1.0.0",
          "lockfileVersion": 3,
          "requires": true,
          "packages": {
            "": {
              "name": "uji-kedai",
              "version": "1.0.0",
              "license": "ISC",
              "devDependencies": {
                "typescript": "6.0.3"
        `,
        { caption: '`head -12` mencetak 12 baris pertama file.' },
      ),
      p(
        '`package-lock.json` ditulis npm sendiri dan tidak perlu disunting dengan tangan. Untuk satu paket seperti TypeScript isinya pendek, karena TypeScript tidak membawa paket lain. Untuk Playwright dan Cypress isinya jauh lebih panjang, dan di situlah gunanya. `package.json` mencatat apa yang kamu minta, sedangkan `package-lock.json` mencatat apa yang benar-benar terpasang, sampai paket terkecil yang dibawa paket lain. `package.json` dan `package-lock.json` masuk git, `node_modules` tidak.',
      ),

      h2('npm script dan exit code'),
      code(
        'bash',
        `
        $ npm pkg set scripts.test="node --test"
        $ npm test; echo $?

        > uji-kedai@1.0.0 test
        > node --test

        ℹ tests 0
        ℹ suites 0
        ℹ pass 0
        ℹ fail 0
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 10.610564
        0
        `,
        {
          caption:
            '`echo $?` mencetak exit code perintah sebelumnya, seperti di QA Basic. Angka `duration_ms` di komputermu akan berbeda.',
        },
      ),
      p(
        '`npm pkg set scripts.test="node --test"` menulis npm script bernama `test` ke `package.json`. `npm test` menjalankannya. Dua baris berawalan `>` dicetak npm untuk memberi tahu script mana yang sedang dijalankan dan perintah aslinya. Sesudah itu, keluaran yang kamu lihat adalah keluaran `node --test`, alat yang sudah kamu kenal dari sub-bab 1.5 QA Basic tentang level testing.',
      ),
      p(
        'Perhatikan baris terakhir. Belum ada satu pun file test di folder ini, `node --test` menemukan 0 test, dan exit code-nya tetap 0, yang berarti berhasil. Ini jebakan yang sama dengan skrip smoke test di QA Basic, yang keluar dengan 0 walau server mati. Server CI hanya membaca exit code, jadi suite yang tidak berisi test apa pun akan dianggap lulus. Setiap kali kamu menyiapkan suite baru, pastikan sekali bahwa ia bisa gagal, dan sub-bab 1.6 melakukannya.',
      ),
      callout(
        'tip',
        'Tiga perintah yang akan kamu ketik paling sering',
        '`npm install` atau `npm ci` setelah mengambil project dari git, `npx` untuk menjalankan alat dari `node_modules`, dan `npm test` atau `npm run nama` untuk menjalankan npm script. Ketiganya harus dijalankan dari folder yang berisi `package.json`.',
      ),

      h2('Rangkuman'),
      ul(
        'npm memasang paket ke `node_modules`, mencatat permintaanmu di `package.json`, dan mencatat susunan pastinya di `package-lock.json`.',
        'Alat test dipasang dengan `--save-dev --save-exact` dan nomor versi yang ditulis lengkap.',
        '`npx` menjalankan program dari `node_modules/.bin` folder ini. Kalau tidak ada, ia mengunduh paket bernama sama dari internet.',
        'npm script memberi nama pada perintah, dan `npm test` meneruskan exit code perintah aslinya.',
        'Suite tanpa test tetap keluar dengan 0. Pastikan setiap suite baru bisa gagal.',
        '`package.json` dan `package-lock.json` masuk git. `node_modules` tidak, karena selalu bisa dibuat ulang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rekanmu, Budi, mengambil folder `uji-kedai` dari git. Karena `node_modules` tidak ikut masuk git, foldernya hanya berisi `package.json` dan `package-lock.json`. Budi langsung mengetik perintah yang ia lihat di catatanmu.',
      ),
      code(
        'text',
        `
        $ ls
        package-lock.json
        package.json
        $ npx tsc --version
        npm warn exec The following package was not found and will be installed: tsc@2.0.4
        npm warn deprecated tsc@2.0.4: Package no longer supported. Contact Support at https://www.npmjs.com/support for more info.


                        This is not the tsc command you are looking for


        To get access to the TypeScript compiler, tsc, from the command line either:

        - Use npm install typescript to first add TypeScript to your project before using npx
        - Use yarn to avoid accidentally running code from un-installed packages
        [exit 1]
        `,
        {
          caption:
            'Di terminal, judul dan dua baris kosong di sekitarnya tampil sebagai pita merah. Baris `[exit 1]` ditambahkan skrip penangkap untuk menunjukkan exit code.',
        },
      ),
      p(
        'Karena `node_modules/.bin/tsc` tidak ada, npx mencari paket bernama `tsc` di npm registry, mengunduh `tsc@2.0.4`, lalu menjalankannya. Paket itu bukan TypeScript. Kebetulan isinya hanya pesan peringatan, tetapi npx baru saja menjalankan kode dari internet yang tidak pernah kamu periksa, dengan hak akses yang sama dengan dirimu. Penyerang tahu kebiasaan ini, dan sebagian sengaja menerbitkan paket dengan nama yang mirip alat populer.',
      ),
      code(
        'bash',
        `
        $ npm ci

        added 1 package, and audited 2 packages in 3s

        found 0 vulnerabilities
        $ npx tsc --version
        Version 6.0.3
        `,
      ),
      p(
        '`npm ci` memasang semua paket persis seperti tertulis di `package-lock.json`, tanpa mengubah file itu. Bedanya dengan `npm install`, `npm ci` menolak bekerja kalau `package.json` dan `package-lock.json` tidak cocok, dan selalu memulai dari `node_modules` yang kosong. Karena itu `npm ci` adalah perintah yang tepat setelah mengambil project dari git dan di server CI. Kebiasaan yang mencegah kejadian Budi adalah menjalankan `npm ci` lebih dulu, sebelum perintah npx apa pun.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ npm install --save-dev --save-exact typescript@6.0.33
        npm error code ETARGET
        npm error notarget No matching version found for typescript@6.0.33.
        npm error notarget In most cases you or one of your dependencies are requesting a package version that doesn't exist.
        npm error A complete log of this run can be found in: /root/.npm/_logs/2026-10-13T22_19_18_128Z-debug-0.log
        [exit 1]
        `,
        { caption: 'Nomor versi salah ketik. Jalur log di komputermu akan berbeda.' },
      ),
      p(
        '`ETARGET` berarti nama paketnya ada, tetapi versi yang diminta tidak pernah diterbitkan. Baris kedua menyebut versi persis yang kamu ketik, jadi bandingkan dengan nomor versi di dokumentasi alatnya. Kalau namanya yang salah ketik, kodenya lain, yaitu `E404`. Baris terakhir menunjuk file log lengkap, yang jarang perlu dibuka untuk kesalahan sesederhana ini.',
      ),
      p(
        'Ada kesalahan yang lebih licin karena tidak menghasilkan error sama sekali. Kalau kamu lupa `cd uji-kedai` dan menjalankan perintah pemasangan di folder home, npm dengan senang hati membuat `package.json`, `package-lock.json`, dan `node_modules` di folder home.',
      ),
      code(
        'text',
        `
        $ npm install --save-dev --save-exact typescript@6.0.3

        added 1 package in 426ms
        $ ls
        kedai-buku
        node_modules
        package-lock.json
        package.json
        uji-kedai
        `,
        { caption: 'Dijalankan di folder home, bukan di `uji-kedai`.' },
      ),
      code(
        'bash',
        `
        $ cd kedai-buku
        $ ls
        halaman.html
        kedai.db
        kedai.mjs
        periksa.mjs
        $ npx tsc --version
        Version 6.0.3
        `,
      ),
      p(
        'Folder `kedai-buku` tidak punya `package.json` maupun `node_modules`, tetapi npx tetap menemukan TypeScript, karena ia naik ke folder induk dan menemukan `node_modules` yang salah tempat di folder home. Sejak saat itu, setiap folder di bawah home yang tidak punya `node_modules` sendiri ikut memakai paket di folder home, dan perilaku alat menjadi sulit dijelaskan. Perbaikannya menghapus `package.json`, `package-lock.json`, dan `node_modules` yang salah tempat dari folder home. Sebelum menjalankan perintah npm apa pun, biasakan mengetik `ls` dan memastikan `package.json` yang benar ada di depanmu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`npm error code ETARGET`',
            'Versi yang diminta tidak pernah diterbitkan',
            'Salin nomor versi dari dokumentasi resmi alatnya',
          ],
          [
            '`This is not the tsc command you are looking for`',
            '`node_modules` belum ada, jadi npx mengunduh paket `tsc` yang salah',
            'Jalankan `npm ci` lebih dulu',
          ],
          [
            'Tidak ada pesan, tetapi `package.json` muncul di folder home',
            'Perintah npm dijalankan di folder yang salah',
            'Hapus tiga file dan folder yang salah tempat, lalu `cd` ke folder project',
          ],
          [
            '`npm test` lulus dengan `tests 0`',
            'Suite belum berisi test, tetapi exit code tetap 0',
            'Pastikan setiap suite baru punya test yang bisa gagal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang alat dengan `npm install -g`',
            'Sekali pasang, bisa dipakai di semua folder',
            'Versi tidak tercatat di `package.json`, sehingga rekan dan server CI memakai versi yang berbeda',
          ],
          [
            'Memasang tanpa `--save-exact`',
            'npm sudah mencatat versinya',
            'Yang tercatat `^6.0.3`, sehingga versi lebih baru boleh terpasang diam-diam di kemudian hari',
          ],
          [
            'Memasukkan `node_modules` ke git',
            'Rekan tidak perlu memasang lagi',
            'Ratusan MB ikut tersimpan, dan isinya bisa tidak cocok dengan sistem operasi rekan',
          ],
          [
            'Menjalankan npx sebelum `npm ci`',
            'Perintahnya sama dengan yang ada di catatan',
            'npx mengunduh dan menjalankan paket dari internet yang belum diperiksa',
          ],
          [
            'Menganggap `npm test` yang hijau pasti menguji sesuatu',
            'Exit code-nya 0',
            'Suite tanpa test juga keluar dengan 0',
          ],
        ],
      ),
      p(
        'Hampir semua kesalahan di tabel ini berasal dari satu kebiasaan baik yang belum terbentuk, yaitu memperlakukan versi alat test sebagai bagian dari hasil test. Seorang tester tidak cukup menulis "test lulus". Ia menulis "test lulus dengan alat versi ini, pada aplikasi versi itu", dan npm adalah tempat kalimat itu dicatat.',
      ),
      callout(
        'warning',
        'npx tidak selalu menjalankan apa yang kamu kira',
        'npx menjalankan program dari `node_modules` kalau ada, dan mengunduh dari internet kalau tidak ada. Di folder project, jalankan `npm ci` dulu. Di luar folder project, sebut paket dan versinya lengkap, supaya yang terunduh adalah paket yang kamu maksud. Untuk paket yang membawa lebih dari satu program seperti TypeScript, bentuknya `npx -p typescript@6.0.3 tsc --version`.',
      ),
      references(
        {
          label: 'npm install',
          href: 'https://docs.npmjs.com/cli/v11/commands/npm-install/',
          source: 'npm Docs',
          note: 'Pilihan --save-dev dan --save-exact.',
        },
        {
          label: 'npm ci',
          href: 'https://docs.npmjs.com/cli/v11/commands/npm-ci/',
          source: 'npm Docs',
          note: 'Pemasangan bersih dari package-lock.json untuk rekan tim dan CI.',
        },
        {
          label: 'npx',
          href: 'https://docs.npmjs.com/cli/v11/commands/npx/',
          source: 'npm Docs',
          note: 'Cara npx mencari program, dan kapan ia mengunduh paket.',
        },
        {
          label: 'package.json',
          href: 'https://docs.npmjs.com/cli/v11/configuring-npm/package-json/',
          source: 'npm Docs',
          note: 'Isi file, termasuk devDependencies, scripts, dan type.',
        },
        {
          label: 'package-lock.json',
          href: 'https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/',
          source: 'npm Docs',
          note: 'Kenapa file ini dicatat di git.',
        },
        {
          label: 'Test runner',
          href: 'https://nodejs.org/api/test.html',
          source: 'Node.js',
          note: 'node --test yang dipakai sebagai npm script test.',
        },
      ),
    ],
  ),
  written(
    'javascript-seperlunya',
    'JavaScript Seperlunya untuk Membaca Test',
    22,
    'Variabel, object, array, function, dan perbandingan yang muncul di setiap file test, dipelajari dengan data katalog Kedai Buku yang asli.',
    [
      p(
        'Ini file test yang akan kamu tulis di akhir bab 2. Test keduanya membuka Kedai Buku, mengisi formulir daftar dengan umur 17, lalu memeriksa pesan yang muncul. Di versi 1.4.2 test itu gagal, dan kegagalannya adalah bug umur 17 yang kamu temukan dengan tangan di QA Basic.',
      ),
      code(
        'ts',
        `
        import { test, expect, type Page } from '@playwright/test';

        async function daftarkan(page: Page, email: string, umur: string) {
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill(umur);
          await daftar.getByLabel('Password').fill('rahasia123');
          await daftar.getByRole('button', { name: 'Daftar' }).click();
        }

        test('umur 20 berhasil mendaftar', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await daftarkan(page, email, '20');

          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
        });

        test('umur 17 boleh mendaftar', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await daftarkan(page, email, '17');

          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
        });
        `,
        {
          filename: 'tests/daftar.spec.ts',
          caption: 'Pratinjau. File ini ditulis dan dijalankan di sub-bab 2.8.',
        },
      ),
      p(
        "Sebagian besar isinya bukan Playwright, melainkan JavaScript biasa. `const` membuat variabel, `{ name: 'Daftar akun' }` adalah object, `async ({ page }) => { ... }` adalah function, titik di `page.goto` memanggil method, dan `===` yang tidak tampil di sini akan kamu tulis sendiri saat membandingkan data. Tulisan `page: Page` dan `email: string` adalah tipe TypeScript, dibahas di sub-bab 1.4. Sub-bab ini mengajarkan bagian JavaScript itu, secukupnya untuk membaca dan menulis test. Kalau ingin lebih dalam, Frontend Basic bab 1 membahas bahasanya dari nol.",
      ),
      p(
        'Anggap JavaScript di sini seperti bahasa formulir laporan bug di QA Basic. Kamu tidak perlu menguasai seluruh bahasa Indonesia untuk menulis laporan yang baik, cukup kosakata dan susunan kalimat yang dipakai berulang. Batasnya, mesin tidak seramah pembaca manusia. Satu huruf besar yang salah atau satu tanda `=` yang kurang tidak dibaca sebagai salah ketik kecil, melainkan mengubah arti seluruh baris, dan studi kasus sub-bab ini memperlihatkan akibatnya.',
      ),

      terms(
        {
          term: 'const dan let',
          meaning:
            'Dua cara membuat variabel, yaitu nama untuk menyimpan sebuah nilai, dibaca "konst" dan "let". `const total = 0` tidak bisa diisi ulang, `let total = 0` bisa. Di test, hampir semua variabel memakai `const`, karena nilai yang berubah-ubah di tengah test adalah sumber kebingungan.',
        },
        {
          term: 'string dan template literal',
          meaning:
            'String adalah teks, ditulis di antara tanda petik seperti `\'Atlas Nusantara\'`. Template literal ditulis di antara backtick, yaitu tanda petik miring di kiri angka 1 pada keyboard, dan bisa menyisipkan nilai dengan `${...}`, misalnya `Harga ${satu.harga}`. Dibaca "templeit literal".',
        },
        {
          term: 'object dan property',
          meaning:
            'Object adalah kumpulan pasangan nama dan nilai di antara kurung kurawal, seperti `{ id: 4, judul: \'Atlas Nusantara\' }`. Setiap pasangan disebut property, dibaca "properti", dan diambil dengan titik, misalnya `satu.judul`. Nama property peka huruf besar dan kecil.',
        },
        {
          term: 'array',
          meaning:
            'Daftar nilai berurutan di antara kurung siku, dibaca "erei". Isi `GET /api/buku` adalah array berisi lima object buku. Array punya method seperti `find`, `filter`, dan `map` untuk mencari, menyaring, dan mengubah isinya.',
        },
        {
          term: 'function dan arrow function',
          meaning:
            'Function adalah kumpulan langkah yang diberi nama dan bisa dipanggil berulang, misalnya `function totalHarga(keranjang) { ... }`. Arrow function adalah bentuk pendeknya, `(b) => b.stok === 0`, dibaca "eroo fangsyen". Hampir setiap test ditulis sebagai arrow function yang diberikan kepada `test`.',
        },
        {
          term: 'method',
          meaning:
            "Function yang menempel pada sebuah nilai dan dipanggil dengan titik, dibaca \"metod\". `buku.find(...)`, `page.goto('/')`, dan `daftar.getByLabel('Nama')` semuanya memanggil method.",
        },
        {
          term: '=== dan =',
          meaning:
            '`===` membandingkan dua nilai dan menghasilkan `true` atau `false`. `=` mengisi variabel atau property dengan nilai baru. Tertukarnya keduanya tidak selalu menghasilkan error, dan itu yang membuatnya berbahaya.',
        },
        {
          term: 'undefined',
          meaning:
            'Nilai khusus yang berarti "tidak ada", dibaca "andefaind". Muncul saat property yang diminta tidak ada, misalnya `satu.Judul` dengan J besar, atau saat `find` tidak menemukan apa pun. JavaScript tidak memberi error untuk ini, ia diam-diam memberi `undefined`.',
        },
        {
          term: 'import dan export',
          meaning:
            "Cara satu file memakai isi file lain. `export const buku = [...]` menyediakan variabel `buku`, dan `import { buku } from './data-buku.js'` memakainya. Baris pertama setiap file test Playwright adalah sebuah `import`.",
        },
      ),

      h2('Data Kedai Buku sebagai titik awal'),
      p(
        'Contoh di sub-bab ini memakai isi `GET /api/buku` dari Kedai Buku 1.4.2, yang kamu ambil dengan curl di QA Basic. Buat folder `latihan` di dalam `uji-kedai`, lalu simpan data itu sebagai file JavaScript.',
      ),
      code(
        'js',
        `
        // Isi GET /api/buku dari Kedai Buku 1.4.2, disalin apa adanya.
        export const buku = [
          { id: 1, judul: 'Belajar SQL dari Nol', harga: 85000, stok: 5 },
          { id: 2, judul: 'Dasar Pengujian Perangkat Lunak', harga: 120000, stok: 3 },
          { id: 3, judul: 'Kumpulan Cerpen Senja', harga: 45000, stok: 10 },
          { id: 4, judul: 'Atlas Nusantara', harga: 150000, stok: 2 },
          { id: 5, judul: 'Resep Masakan Rumahan', harga: 60000, stok: 0 },
        ];
        `,
        { filename: 'latihan/data-buku.js' },
      ),
      p(
        'Baris pertama yang diawali `//` adalah komentar, yang diabaikan JavaScript dan ditulis untuk manusia. Sisanya satu array berisi lima object. Setiap object punya empat property, yaitu `id`, `judul`, `harga`, dan `stok`. Teks ditulis di antara petik, angka ditulis tanpa petik dan tanpa titik ribuan. `export` di depan `const` membuat variabel `buku` bisa dipakai file lain.',
      ),

      h2('Mencari, menyaring, dan menghitung'),
      code(
        'js',
        `
        import { buku } from './data-buku.js';

        const judulDicari = 'Atlas Nusantara';
        let jumlahDihitung = 0;

        const satu = buku.find((b) => b.judul === judulDicari);
        console.log(satu);
        console.log(\`Harga \${satu.judul}: \${satu.harga}\`);

        const habis = buku.filter((b) => b.stok === 0);
        console.log(habis.map((b) => b.judul));

        function totalHarga(keranjang) {
          let total = 0;
          for (const item of keranjang) {
            const b = buku.find((x) => x.id === item.bukuId);
            total = total + b.harga * item.jumlah;
            jumlahDihitung = jumlahDihitung + 1;
          }
          return total;
        }

        console.log(totalHarga([{ bukuId: 1, jumlah: 3 }]));
        console.log(totalHarga([{ bukuId: 2, jumlah: 1 }, { bukuId: 3, jumlah: 1 }]));
        console.log('baris dihitung:', jumlahDihitung);
        `,
        { filename: 'latihan/katalog.js' },
      ),
      code(
        'bash',
        `
        $ node latihan/katalog.js
        { id: 4, judul: 'Atlas Nusantara', harga: 150000, stok: 2 }
        Harga Atlas Nusantara: 150000
        [ 'Resep Masakan Rumahan' ]
        255000
        165000
        baris dihitung: 3
        `,
        { caption: 'Dijalankan dari folder `uji-kedai` dengan Node 24.21.0.' },
      ),
      p(
        '`buku.find((b) => b.judul === judulDicari)` dibaca dari dalam ke luar. `(b) => b.judul === judulDicari` adalah arrow function yang menerima satu buku bernama `b` dan menjawab `true` kalau judulnya sama. `find` mencoba arrow function itu pada setiap buku dan mengembalikan buku pertama yang dijawab `true`. Hasilnya satu object, yang dicetak `console.log` lengkap dengan property-nya.',
      ),
      p(
        '`filter` mirip `find`, tetapi mengembalikan array berisi semua buku yang dijawab `true`, bukan hanya yang pertama. `map` mengubah setiap isi array menjadi sesuatu yang lain, di sini dari object buku menjadi judulnya saja. Ketiganya muncul terus di test, misalnya untuk mencari baris tertentu di tabel atau mengumpulkan semua teks yang tampil.',
      ),
      p(
        'Function `totalHarga` menerima keranjang, yaitu array berisi `bukuId` dan `jumlah`. `for (const item of keranjang)` menjalankan isi kurung kurawal sekali untuk setiap item. `return total` mengirim hasil akhirnya kepada pemanggil. Dua angka yang tercetak sudah kamu kenal dari QA Basic. 255.000 adalah tiga buku SQL, belanjaan yang membuktikan potongan HEMAT10 tidak dibatasi Rp25.000. 165.000 adalah buku pengujian ditambah buku cerpen, belanjaan yang memperlihatkan ongkos kirim dihitung sebelum potongan.',
      ),
      p(
        '`jumlahDihitung` memakai `let` karena nilainya bertambah setiap kali satu baris keranjang dihitung, dan karena ia dibuat di luar function, kedua pemanggilan menambah variabel yang sama sampai 3. Semua variabel lain memakai `const`, karena isinya tidak pernah diganti.',
      ),

      h2('Membaca test dengan mata JavaScript'),
      p(
        "Sekarang kembali ke test di awal sub-bab. `import { test, expect } from '@playwright/test'` mengambil dua hal dari paket Playwright, sama seperti `katalog.js` mengambil `buku` dari `data-buku.js`. Bedanya, sumbernya nama paket, bukan jalur file yang diawali titik.",
      ),
      p(
        "`test('umur 17 boleh mendaftar', async ({ page }) => { ... })` memanggil function `test` dengan dua argumen. Argumen pertama adalah string, nama test yang muncul di laporan. Argumen kedua adalah arrow function berisi langkah-langkahnya. Kata `async` dan `await` di dalamnya dibahas di sub-bab 1.3. Bentuk `({ page })` berarti function ini menerima satu object, dan dari object itu property `page` diambil sebagai variabel. Playwright yang memanggil function ini dan menyerahkan `page`, yaitu tab browser yang siap dipakai.",
      ),
      p(
        "`page.locator('section', { has: page.getByRole('heading', { name: 'Daftar akun' }) })` terlihat panjang, tetapi isinya hanya method yang menerima string dan object, dan di dalam object itu ada pemanggilan method lain. Bacanya dari luar ke dalam, cari `section` yang memiliki heading bernama \"Daftar akun\". Arti tiap method Playwright dibahas di bab 2. Yang penting sekarang, kamu bisa melihat batas setiap argumen dari tanda kurung dan kurung kurawalnya.",
      ),
      callout(
        'tip',
        'Cara membaca baris yang panjang',
        'Mulai dari kurung yang paling dalam, tandai setiap pasangan kurung buka dan tutup, lalu baca satu argumen pada satu waktu. Editor seperti VS Code mewarnai pasangan kurung yang sama, dan mengklik satu kurung menandai pasangannya.',
      ),

      h2('Rangkuman'),
      ul(
        '`const` untuk nilai yang tidak diganti, `let` untuk nilai yang berubah. Di test, utamakan `const`.',
        'Object menyimpan property bernama, array menyimpan daftar berurutan, dan isi API seperti `GET /api/buku` adalah array berisi object.',
        '`find` mengembalikan isi pertama yang cocok, `filter` semua yang cocok, dan `map` mengubah setiap isi.',
        'Arrow function `(b) => ...` adalah bentuk pendek function, dan hampir setiap test ditulis dengan bentuk ini.',
        'Pakai `===` untuk membandingkan. `=` mengisi nilai, dan `==` mengubah tipe sebelum membandingkan.',
        'Property yang salah eja menghasilkan `undefined`, bukan error.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester ingin memeriksa bahwa hanya satu buku yang stoknya habis. Ia menulis pemeriksaan pendek, dan hasilnya membuatnya lega karena tidak ada satu pun buku yang habis.',
      ),
      code(
        'js',
        `
        import { buku } from './data-buku.js';

        const habis = buku.filter((b) => b.stok = 0);
        console.log('stok habis:', habis.map((b) => b.judul));
        console.log(buku.map((b) => \`\${b.judul}: \${b.stok}\`));
        `,
        { filename: 'latihan/habis-salah.js' },
      ),
      code(
        'bash',
        `
        $ node latihan/habis-salah.js
        stok habis: []
        [
          'Belajar SQL dari Nol: 0',
          'Dasar Pengujian Perangkat Lunak: 0',
          'Kumpulan Cerpen Senja: 0',
          'Atlas Nusantara: 0',
          'Resep Masakan Rumahan: 0'
        ]
        `,
      ),
      p(
        '`b.stok = 0` kekurangan dua tanda sama dengan. Alih-alih bertanya apakah stoknya 0, baris itu mengisi stok setiap buku dengan 0. Hasil pengisian itu adalah angka 0, yang dianggap "tidak" oleh `filter`, sehingga tidak ada buku yang lolos. Pemeriksaan melaporkan "tidak ada buku habis", padahal ia baru saja mengosongkan stok kelima buku di data yang sedang diuji.',
      ),
      p(
        'Kesalahan ini berbahaya karena dua alasan. Pertama, ia tidak menghasilkan error, jadi tidak ada yang memberi tahu. Kedua, hasilnya terdengar seperti kabar baik, dan kabar baik jarang diperiksa ulang. Kebiasaan yang mencegahnya ada dua. Selalu tulis `===` saat membandingkan, dan setiap kali sebuah pemeriksaan lulus untuk pertama kali, buat ia gagal dengan sengaja sekali, misalnya dengan mengganti angkanya, untuk memastikan ia benar-benar memeriksa sesuatu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ node latihan/const.js
        file:///home/kamu/uji-kedai/latihan/const.js:2
        total = total + 85000;
              ^

        TypeError: Assignment to constant variable.
            at file:///home/kamu/uji-kedai/latihan/const.js:2:7
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
        { caption: 'Isi `const.js` dua baris, `const total = 0;` lalu `total = total + 85000;`.' },
      ),
      p(
        '`TypeError: Assignment to constant variable` berarti ada `const` yang diisi ulang. Baris pertama keluaran menunjuk file dan nomor barisnya, lalu menampilkan baris itu dengan tanda `^` di bawah bagian yang bermasalah. Ganti `const` menjadi `let` kalau nilainya memang harus berubah. Sub-bab 1.5 membahas cara membaca keluaran seperti ini secara lengkap.',
      ),
      code(
        'text',
        `
        $ node latihan/nama-salah.js
        file:///home/kamu/uji-kedai/latihan/nama-salah.js:2
        jumlahDihitung = jumlahDihitng + 1;
        ^

        ReferenceError: jumlahDihitng is not defined
            at file:///home/kamu/uji-kedai/latihan/nama-salah.js:2:1
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        '`ReferenceError ... is not defined` berarti nama variabel yang dipakai tidak pernah dibuat. Di sini hurufnya kurang satu, `jumlahDihitng`. Pesannya menyebut nama persis yang ditulis, jadi bandingkan huruf demi huruf dengan nama yang dibuat dengan `const` atau `let`.',
      ),
      code(
        'js',
        `
        import { buku } from './data-buku.js';

        const satu = buku.find((b) => b.judul === 'Atlas Nusantara');
        console.log(\`Harga \${satu.Judul}: \${satu.harga}\`);
        console.log(buku.find((b) => b.judul === 'Atlas nusantara'));
        `,
        { filename: 'latihan/salah-ketik.js' },
      ),
      code(
        'bash',
        `
        $ node latihan/salah-ketik.js
        Harga undefined: 150000
        undefined
        `,
      ),
      p(
        'Kesalahan yang paling sering justru tidak menghasilkan error. `satu.Judul` dengan J besar meminta property yang tidak ada, dan JavaScript diam-diam memberi `undefined`. `find` dengan "nusantara" berhuruf kecil tidak menemukan apa pun, dan hasilnya juga `undefined`. Kalau kamu melihat kata `undefined` di keluaran test, periksa ejaan dan huruf besar kecil lebih dulu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TypeError: Assignment to constant variable`',
            'Variabel `const` diisi ulang',
            'Pakai `let` kalau nilainya memang berubah',
          ],
          [
            '`ReferenceError: ... is not defined`',
            'Nama variabel salah eja atau belum dibuat',
            'Bandingkan dengan nama di baris `const` atau `let`',
          ],
          [
            '`undefined` muncul di keluaran, tanpa error',
            'Property salah eja, atau `find` tidak menemukan apa pun',
            'Periksa ejaan dan huruf besar kecil',
          ],
          [
            'Tidak ada pesan, tetapi data berubah',
            '`=` tertulis di tempat `===`',
            'Tulis `===` setiap kali membandingkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      code(
        'js',
        `
        console.log('10' > '9');
        console.log(10 > 9);
        console.log('5' == 5);
        console.log('5' === 5);
        `,
        { filename: 'latihan/banding.js' },
      ),
      code(
        'bash',
        `
        $ node latihan/banding.js
        false
        true
        true
        false
        `,
      ),
      p(
        'Baris pertama menjawab `false`, karena dua string dibandingkan huruf demi huruf, dan "1" datang sebelum "9". Ini penting untuk tester, karena isi kolom formulir dan teks yang dibaca dari halaman selalu berupa string, walaupun tampilannya angka. Baris ketiga menjawab `true`, karena `==` mengubah string "5" menjadi angka sebelum membandingkan. `===` tidak mengubah apa pun, sehingga string "5" dan angka 5 dianggap berbeda, dan itu yang kamu inginkan di test.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `=` saat membandingkan',
            'Di matematika, sama dengan cukup satu',
            'Nilai diisi ulang, dan perbandingannya tidak pernah terjadi',
          ],
          [
            'Memakai `==`',
            'Hasilnya terlihat benar untuk "5" dan 5',
            'Tipe diubah diam-diam, sehingga bug tipe data lolos dari test',
          ],
          [
            'Membandingkan angka yang dibaca dari halaman',
            'Tampilannya angka',
            'Teks dari halaman adalah string, dan "10" lebih kecil dari "9"',
          ],
          [
            'Memakai `let` untuk semua variabel',
            'Lebih fleksibel',
            'Nilai yang berubah di tengah test sulit dilacak saat test gagal',
          ],
          [
            'Menganggap tidak ada error berarti benar',
            'Program selesai tanpa pesan merah',
            '`undefined` dan `=` yang tertukar tidak pernah menghasilkan error',
          ],
        ],
      ),
      p(
        'Semua kesalahan di tabel ini punya satu ciri yang sama dengan bug yang kamu cari di QA Basic, yaitu program berjalan tanpa keluhan sambil menghasilkan jawaban yang salah. Seorang tester yang menulis kode memakai kecurigaan yang sama terhadap kodenya sendiri.',
      ),
      references(
        {
          label: 'JavaScript Guide',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
          source: 'MDN',
          note: 'Panduan bahasa dari awal, untuk pendalaman di luar sub-bab ini.',
        },
        {
          label: 'Working with objects',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects',
          source: 'MDN',
          note: 'Object, property, dan cara mengambilnya.',
        },
        {
          label: 'Array.prototype.find()',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find',
          source: 'MDN',
          note: 'Mengembalikan isi pertama yang cocok, atau undefined.',
        },
        {
          label: 'Array.prototype.filter()',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter',
          source: 'MDN',
          note: 'Mengembalikan semua isi yang cocok.',
        },
        {
          label: 'Arrow function expressions',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
          source: 'MDN',
          note: 'Bentuk (b) => ... yang dipakai di setiap test.',
        },
        {
          label: 'Equality comparisons and sameness',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness',
          source: 'MDN',
          note: 'Beda == dan ===.',
        },
      ),
    ],
  ),
  written(
    'async-dan-await',
    'async dan await, Kenapa Test Harus Menunggu',
    21,
    'Apa itu Promise, kenapa hampir setiap baris test diawali await, dan bagaimana test yang lupa menunggu bisa ditandai lulus padahal pemeriksaannya gagal.',
    [
      p(
        'Hitung kata `await` di test pratinjau sub-bab 1.2. Hampir setiap baris punya satu. Membuka halaman, mengisi kolom, mengklik tombol, dan menunggu pesan muncul semuanya butuh waktu, karena browser dan server Kedai Buku bekerja di luar program test. JavaScript tidak otomatis menunggu pekerjaan seperti itu selesai. Kalau tidak diminta menunggu, ia langsung pindah ke baris berikutnya.',
      ),
      p(
        'Bagi tester, akibatnya lebih dari sekadar urutan yang kacau. Test yang tidak menunggu bisa selesai sebelum pemeriksaannya sempat dijalankan, lalu dilaporkan lulus. Sub-bab ini memperlihatkan kejadian itu dengan bug umur 17, supaya kamu mengenali tandanya saat bertemu di Playwright.',
      ),
      p(
        'Bayangkan memesan makanan di food court yang memberi alat getar. Kasir tidak memberimu makanan, melainkan alat yang akan bergetar saat pesananmu siap. Promise adalah alat getar itu. `await` berarti berdiri di depan konter sampai alatnya bergetar, lalu mengambil makanannya. Batas analoginya, di JavaScript kamu tidak bisa mengintip dapur. Selama alat belum bergetar, satu-satunya yang kamu tahu adalah statusnya masih menunggu, dan kalau pesanannya gagal, alat itu tetap bergetar, hanya saja isinya kabar buruk.',
      ),

      terms(
        {
          term: 'Promise',
          meaning:
            'Nilai yang mewakili hasil pekerjaan yang belum selesai, dibaca "promis". `fetch(...)` langsung mengembalikan Promise, bukan jawaban server. Statusnya `pending` saat masih menunggu, `fulfilled` saat berhasil, dan `rejected` saat gagal.',
        },
        {
          term: 'await',
          meaning:
            'Kata yang meminta JavaScript menunggu sebuah Promise selesai lalu mengambil hasilnya, dibaca "e-weit". `const res = await fetch(...)` menunggu jawaban server dan menyimpannya di `res`. Kalau Promise-nya gagal, `await` melempar error di baris itu.',
        },
        {
          term: 'async function',
          meaning:
            'Function yang diberi kata `async` di depannya, dibaca "ei-sink". Hanya di dalam function seperti ini kata `await` boleh dipakai, kecuali di bagian paling luar sebuah file module. Karena itu function test hampir selalu ditulis `async () => { ... }`.',
        },
        {
          term: 'fetch',
          meaning:
            'Function bawaan Node dan browser untuk mengirim permintaan HTTP, dibaca "fech". Ia mengirim permintaan yang sama dengan curl di QA Basic. `fetch` hanya gagal kalau server tidak bisa dihubungi. Jawaban 422 atau 500 tetap dianggap berhasil diterima, dan statusnya dibaca dari `res.status`.',
        },
        {
          term: 'assertion',
          meaning:
            'Pernyataan di dalam test yang membandingkan hasil sebenarnya dengan hasil yang diharapkan, dibaca "asersyen". `assert.equal(res.status, 201)` dari modul `node:assert` menghentikan test dengan error kalau keduanya berbeda. Di Playwright, perannya diambil `expect`.',
        },
        {
          term: 'unhandled rejection',
          meaning:
            'Promise yang gagal tanpa ada yang menunggunya, dibaca "an-hendeld rijeksyen". Error-nya tidak tertangkap oleh test mana pun, dan hanya muncul sebagai pesan peringatan atau kegagalan di tempat lain.',
        },
      ),

      h2('Promise yang belum ditepati'),
      p(
        'Jalankan Kedai Buku 1.4.2 di terminal lain seperti di QA Basic, lalu simpan file ini di folder `latihan`.',
      ),
      code(
        'js',
        `
        const janji = fetch('http://localhost:3000/api/versi');
        console.log(janji);

        const res = await janji;
        console.log(res.status);

        const data = await res.json();
        console.log(data);
        `,
        { filename: 'latihan/versi.js' },
      ),
      code(
        'bash',
        `
        $ node latihan/versi.js
        Promise { <pending> }
        200
        { versi: '1.4.2' }
        `,
        { caption: 'Kedai Buku 1.4.2 berjalan di port 3000. Node 24.21.0.' },
      ),
      p(
        'Baris pertama keluaran adalah jawaban yang jujur dari JavaScript. `fetch` langsung mengembalikan Promise berstatus `pending`, karena jawaban server belum datang saat `console.log` dijalankan. Baru setelah `await janji`, program berhenti di baris itu sampai jawaban datang, dan `res` berisi jawaban dengan status 200.',
      ),
      p(
        'Membaca isi jawaban juga butuh waktu, karena isinya bisa saja panjang dan datang sepotong-sepotong. Karena itu `res.json()` juga mengembalikan Promise, dan juga perlu `await`. Inilah sebabnya baris test sering berisi dua `await` berturut-turut untuk satu permintaan. `await` di sini ditulis langsung di bagian paling luar file, yang diizinkan karena file ini module, berkat `"type": "module"` dari sub-bab 1.1.',
      ),

      h2('Test yang menunggu dan test yang lupa menunggu'),
      p(
        'Di dalam test, `await` hanya boleh dipakai di dalam async function. File berikut berisi dua test yang memeriksa hal yang sama, yaitu bahwa versi aplikasinya 1.5.1. Yang pertama menunggu jawaban dengan `await`. Yang kedua memakai `.then`, cara lama untuk menyebut apa yang dikerjakan setelah Promise selesai, tetapi tidak menunggu sama sekali.',
      ),
      code(
        'js',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';

        test('versi aplikasi 1.5.1', async () => {
          const res = await fetch('http://localhost:3000/api/versi');
          const data = await res.json();
          assert.equal(data.versi, '1.5.1');
        });

        test('versi aplikasi 1.5.1, tanpa await', () => {
          fetch('http://localhost:3000/api/versi')
            .then((res) => res.json())
            .then((data) => assert.equal(data.versi, '1.5.1'));
        });
        `,
        { filename: 'latihan/versi.test.js' },
      ),
      code(
        'text',
        `
        $ node --test latihan/versi.test.js
        ✖ versi aplikasi 1.5.1 (48.441618ms)
        ✔ versi aplikasi 1.5.1, tanpa await (1.401654ms)
        ℹ Error: Test "versi aplikasi 1.5.1, tanpa await" at latihan/versi.test.js:10:1 generated asynchronous activity after the test ended. This activity created the error "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

        '1.4.2' !== '1.5.1'
        " and would have caused the test to fail, but instead triggered an unhandledRejection event.
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 151.246968

        ✖ failing tests:

        test at latihan/versi.test.js:4:1
        ✖ versi aplikasi 1.5.1 (48.441618ms)
          AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

          '1.4.2' !== '1.5.1'

              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/latihan/versi.test.js:7:10)
              at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
              at async Test.run (node:internal/test_runner/test:1409:7)
              at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
            generatedMessage: true,
            code: 'ERR_ASSERTION',
            actual: '1.4.2',
            expected: '1.5.1',
            operator: 'strictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
        { caption: 'Terhadap Kedai Buku 1.4.2, jadi kedua test seharusnya gagal.' },
      ),
      p(
        "Aplikasinya versi 1.4.2, jadi kedua test seharusnya gagal. Test pertama gagal dengan benar, dan bagian bawah keluaran menjelaskan sebabnya, `'1.4.2' !== '1.5.1'`, yaitu nilai sebenarnya tidak sama dengan nilai yang diharapkan. Test kedua diberi tanda ✔ dan dihitung lulus, di baris `pass 1`. Function-nya selesai saat permintaan baru dikirim, sebelum jawaban datang, jadi test runner menganggapnya tidak menemukan masalah.",
      ),
      p(
        'Baris berawalan `ℹ` adalah Node yang menyadari ada pekerjaan yang masih berjalan setelah test selesai, dan pekerjaan itu menghasilkan `AssertionError`. Perhatikan kalimat terakhirnya, "would have caused the test to fail". Seandainya test itu menunggu, ia akan gagal. Karena tidak menunggu, kegagalannya hanya menjadi pesan peringatan yang mudah terlewat di tengah keluaran yang panjang.',
      ),
      callout(
        'warning',
        'Jumlah lulus tidak berarti jumlah yang benar diperiksa',
        'Test yang lupa `await` selesai sebelum pemeriksaannya berjalan. Hitungan `pass` hanya menghitung test yang selesai tanpa error, bukan test yang benar-benar memeriksa sesuatu.',
      ),

      h2('Rangkuman'),
      ul(
        'Pekerjaan yang butuh waktu, seperti `fetch` dan semua aksi browser, mengembalikan Promise.',
        '`await` menunggu Promise selesai dan mengambil hasilnya, dan hanya boleh dipakai di async function atau di bagian luar file module.',
        '`res.json()` juga Promise, jadi satu permintaan sering butuh dua `await`.',
        '`fetch` tidak gagal untuk status 422 atau 500. Status dibaca dari `res.status`.',
        'Test tanpa `await` bisa ditandai ✔ dan dihitung lulus sebelum pemeriksaannya berjalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester menulis test API untuk bug umur 17 dengan gaya `.then` yang ia salin dari internet, lalu menjalankannya terhadap Kedai Buku 1.4.2.',
      ),
      code(
        'js',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';

        test('umur 17 boleh mendaftar', () => {
          fetch('http://localhost:3000/api/daftar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nama: 'Rina', email: 'rina@contoh.id', umur: 17, password: 'rahasia123' }),
          }).then((res) => assert.equal(res.status, 201));
        });
        `,
        { filename: 'latihan/tanpa-await.test.js' },
      ),
      code(
        'text',
        `
        $ node --test latihan/tanpa-await.test.js; echo $?
        ✔ umur 17 boleh mendaftar (36.877944ms)
        ℹ Error: Test "umur 17 boleh mendaftar" at latihan/tanpa-await.test.js:4:1 generated asynchronous activity after the test ended. This activity created the error "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

        422 !== 201
        " and would have caused the test to fail, but instead triggered an unhandledRejection event.
        ✖ latihan/tanpa-await.test.js (100.446184ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 108.750344

        ✖ failing tests:

        test at latihan/tanpa-await.test.js:1:1
        ✖ latihan/tanpa-await.test.js (100.446184ms)
          'test failed'
        1
        `,
      ),
      p(
        'Test bernama "umur 17 boleh mendaftar" bertanda ✔. Kali ini Node menyelamatkannya dengan cara lain. Jawaban 422 datang sebelum file selesai, sehingga Node menandai file-nya sendiri sebagai gagal, di baris `✖ latihan/tanpa-await.test.js`, dan exit code-nya 1. Keselamatan itu bergantung pada kebetulan waktu. Kalau tester membaca laporan untuk mencari nama test bug umur 17, yang ia temukan tetap tanda ✔, dan alasan kegagalan yang tercetak hanya `\'test failed\'`, tanpa menyebut umur sama sekali.',
      ),
      code(
        'js',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';

        test('umur 17 boleh mendaftar', async () => {
          const res = await fetch('http://localhost:3000/api/daftar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nama: 'Rina', email: 'rina@contoh.id', umur: 17, password: 'rahasia123' }),
          });
          assert.equal(res.status, 201);
        });
        `,
        { filename: 'latihan/daftar.test.js' },
      ),
      code(
        'text',
        `
        $ node --test latihan/daftar.test.js
        ✖ umur 17 boleh mendaftar (51.875565ms)
        ℹ tests 1
        ℹ suites 0
        ℹ pass 0
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 111.298835

        ✖ failing tests:

        test at latihan/daftar.test.js:4:1
        ✖ umur 17 boleh mendaftar (51.875565ms)
          AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

          422 !== 201

              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/latihan/daftar.test.js:10:10)
              at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
              at async Test.run (node:internal/test_runner/test:1409:7)
              at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
            generatedMessage: true,
            code: 'ERR_ASSERTION',
            actual: 422,
            expected: 201,
            operator: 'strictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
      ),
      p(
        'Dengan `async` dan `await`, test yang tepat gagal dengan alasan yang tepat. Nama test bertanda ✖, dan pesannya `422 !== 201` langsung menceritakan bug-nya, yaitu server menolak umur 17 dengan status 422, padahal requirement mengizinkannya. Perbaikannya hanya dua kata, `async` di depan function dan `await` di depan `fetch`, ditambah memindahkan pemeriksaan ke baris sesudahnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ node latihan/versi.js
        Promise { <pending> }
        node:internal/modules/run_main:107
            triggerUncaughtException(
            ^

        [TypeError: fetch failed] {
          [cause]: Error: connect ECONNREFUSED 127.0.0.1:3000
              at TCPConnectWrap.afterConnect [as oncomplete] (node:net:2021:16) {
            errno: -111,
            code: 'ECONNREFUSED',
            syscall: 'connect',
            address: '127.0.0.1',
            port: 3000
          }
        }

        Node.js v24.21.0
        [exit 1]
        `,
        { caption: 'Kedai Buku belum dijalankan.' },
      ),
      p(
        '`TypeError: fetch failed` hanya berkata permintaannya gagal. Penyebab sebenarnya ada di bagian `[cause]`, yaitu `ECONNREFUSED 127.0.0.1:3000`, tidak ada program yang mendengarkan di port 3000. Pesan ini sama artinya dengan `curl: (7) Failed to connect` yang kamu temui di QA Basic. Jalankan Kedai Buku dulu, atau periksa nomor port-nya.',
      ),
      code(
        'js',
        `
        function ambilVersi() {
          const res = await fetch('http://localhost:3000/api/versi');
          return res.json();
        }
        `,
        { filename: 'latihan/fungsi-biasa.js' },
      ),
      code(
        'text',
        `
        $ node latihan/fungsi-biasa.js
        file:///home/kamu/uji-kedai/latihan/fungsi-biasa.js:2
          const res = await fetch('http://localhost:3000/api/versi');
                      ^^^^^

        SyntaxError: Unexpected reserved word
            at compileSourceTextModule (node:internal/modules/esm/utils:319:16)
            at ModuleLoader.moduleStrategy (node:internal/modules/esm/translators:89:18)
            at #translate (node:internal/modules/esm/loader:438:20)
            at afterLoad (node:internal/modules/esm/loader:506:29)
            at ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:511:12)
            at #getOrCreateModuleJobAfterResolve (node:internal/modules/esm/loader:564:36)
            at afterResolve (node:internal/modules/esm/loader:611:52)
            at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:617:12)
            at node:internal/modules/esm/loader:636:32
            at TracingChannel.tracePromise (node:diagnostics_channel:362:14)

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        '`SyntaxError: Unexpected reserved word` dengan tanda `^^^^^` di bawah `await` berarti `await` dipakai di function yang tidak diberi `async`. Pesannya tidak menyebut kata async sama sekali, jadi kenali dari letak tandanya. Perbaikannya menulis `async function ambilVersi()`. Semua baris berawalan `at` di bawahnya berasal dari bagian dalam Node, dan sub-bab 1.5 menjelaskan kenapa baris seperti itu boleh dilewati.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Promise { <pending> }` tercetak',
            'Promise dicetak sebelum ditunggu',
            'Tambahkan `await` sebelum memakai hasilnya',
          ],
          [
            '`TypeError: fetch failed` dengan `ECONNREFUSED`',
            'Tidak ada server di alamat dan port itu',
            'Jalankan aplikasinya, atau periksa port-nya',
          ],
          [
            '`SyntaxError: Unexpected reserved word` di bawah `await`',
            '`await` di dalam function tanpa `async`',
            'Tambahkan `async` di depan function itu',
          ],
          [
            '`generated asynchronous activity after the test ended`',
            'Test tidak menunggu pekerjaan yang ia mulai',
            'Jadikan async function dan `await` setiap Promise',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa `await` di satu baris',
            'Baris lain di test itu sudah memakai `await`',
            'Baris itu tidak ditunggu, dan pemeriksaannya bisa berjalan setelah test selesai',
          ],
          [
            'Mencampur `.then` dengan test',
            'Contoh lama di internet memakainya',
            'Tanpa `return` atau `await`, test runner tidak tahu harus menunggu',
          ],
          [
            'Mengira `fetch` gagal untuk status 422',
            'Bagi pengguna, 422 adalah kegagalan',
            '`fetch` hanya gagal kalau server tidak bisa dihubungi. 422 harus diperiksa dari `res.status`',
          ],
          [
            'Lupa `await` untuk `res.json()`',
            'Jawaban server sudah ditunggu',
            'Isi jawaban dibaca terpisah dan juga Promise',
          ],
          [
            'Percaya pada hitungan `pass` saja',
            'Angkanya tidak bohong',
            'Test yang selesai tanpa memeriksa apa pun juga dihitung lulus',
          ],
        ],
      ),
      p(
        'Kesalahan pertama dan kelima saling memperkuat. Test yang lupa menunggu terlihat persis seperti test yang lulus, dan laporan yang hanya dibaca jumlah lulusnya tidak akan pernah menunjukkan perbedaannya. Karena itu, aturan dari sub-bab 1.1 berlaku lagi di sini. Setiap test baru harus terbukti bisa gagal sekali, misalnya dengan menjalankannya terhadap Kedai Buku 1.4.2 yang memang punya bug.',
      ),
      references(
        {
          label: 'Using promises',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
          source: 'MDN',
          note: 'Promise, then, dan kenapa Promise perlu dikembalikan atau ditunggu.',
        },
        {
          label: 'async function',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
          source: 'MDN',
          note: 'Function yang boleh memakai await.',
        },
        {
          label: 'await',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await',
          source: 'MDN',
          note: 'Termasuk await di bagian luar file module.',
        },
        {
          label: 'Window: fetch() method',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch',
          source: 'MDN',
          note: 'Kapan Promise dari fetch gagal, dan kenapa status 4xx tidak termasuk.',
        },
        {
          label: 'Test runner',
          href: 'https://nodejs.org/api/test.html',
          source: 'Node.js',
          note: 'Cara menulis test async dengan modul test bawaan Node.',
        },
        {
          label: 'Assert',
          href: 'https://nodejs.org/api/assert.html',
          source: 'Node.js',
          note: 'assert.equal pada mode strict dan pesan AssertionError.',
        },
      ),
    ],
  ),
  written(
    'typescript-seperlunya',
    'TypeScript Seperlunya untuk Test',
    25,
    'Memberi tipe pada data Kedai Buku, membiarkan tsc menemukan salah eja dan nilai yang bisa kosong sebelum test dijalankan, dan mengenali kesalahan yang tetap lolos.',
    [
      p(
        'File test Playwright berakhiran `.spec.ts`, dan huruf `ts` di situ berarti TypeScript. Di sub-bab 1.2, dua kesalahan lolos tanpa error sama sekali, yaitu `satu.Judul` yang salah eja dan `find` yang tidak menemukan apa pun. Keduanya hanya menghasilkan `undefined`, dan kamu baru tahu setelah membaca keluarannya dengan teliti. TypeScript menemukan kesalahan seperti itu sebelum test dijalankan, saat kamu masih mengetik.',
      ),
      p(
        'Sub-bab ini mengajarkan TypeScript secukupnya untuk menulis test, yaitu menulis tipe data, membaca pesan `tsc`, dan mengerti apa yang tidak bisa diperiksanya. Kalau ingin lebih dalam, Frontend Basic bab 6 sampai 8 membahas TypeScript dari dasar sampai dipakai di project.',
      ),
      p(
        'Bayangkan TypeScript sebagai rekan yang memeriksa formulir laporan bug sebelum dikirim. Ia memastikan setiap kolom terisi, tanggal ditulis sebagai tanggal, dan nomor versi tidak tertukar dengan nama fitur. Batasnya, rekan itu hanya memeriksa bentuk formulir, bukan kebenaran isinya. Ia tidak tahu apakah langkah reproduksi yang kamu tulis benar-benar memunculkan bug, dan TypeScript juga tidak tahu apakah data yang dikirim server nanti sesuai dengan tipe yang kamu tulis.',
      ),

      terms(
        {
          term: 'TypeScript',
          meaning:
            'JavaScript ditambah tulisan tipe, dibaca "taip skrip". Tipe diperiksa oleh `tsc` sebelum kode dijalankan, lalu dibuang saat dijalankan. Karena itu tipe tidak mengubah apa yang dilakukan program, ia hanya membuat kesalahan terlihat lebih awal.',
        },
        {
          term: 'tipe dan type annotation',
          meaning:
            'Tipe adalah pernyataan tentang bentuk sebuah nilai, misalnya `number` untuk angka dan `string` untuk teks. Type annotation, dibaca "taip anotesyen", adalah tulisan tipe setelah sebuah nama, seperti `judul: string` di parameter function.',
        },
        {
          term: 'type alias',
          meaning:
            'Nama untuk sebuah tipe, ditulis dengan kata `type`, dibaca "taip eilias". `type Buku = { id: number; judul: string; ... }` memberi nama pada bentuk object buku, lalu `Buku[]` berarti array berisi object seperti itu.',
        },
        {
          term: 'Buku | undefined',
          meaning:
            'Union type, dibaca "yunion taip", yaitu nilai yang boleh salah satu dari dua tipe. `find` bisa menemukan buku atau tidak menemukan apa pun, jadi hasilnya `Buku | undefined`. TypeScript menolak `satu.harga` sampai kamu memeriksa bahwa `satu` bukan `undefined`.',
        },
        {
          term: 'tsc',
          meaning:
            'TypeScript compiler, dibaca "ti es si", program yang memeriksa tipe. `npx tsc` memeriksa semua file `.ts` di folder sesuai `tsconfig.json` dan mencetak setiap kesalahan dengan nama file, baris, kolom, dan kode seperti `TS2551`.',
        },
        {
          term: 'type stripping',
          meaning:
            'Cara Node 24 menjalankan file `.ts` langsung dengan membuang tulisan tipenya, dibaca "taip striping". Node tidak memeriksa tipe sama sekali. Playwright melakukan hal serupa saat menjalankan test, jadi pemeriksaan tipe selalu tugas `tsc`.',
        },
        {
          term: 'tsconfig.json',
          meaning:
            'File pengaturan TypeScript di akar folder project. Isinya menentukan aturan pemeriksaan dan cara `import` dibaca. Isi yang dipakai di sini sama dengan anjuran resmi Node, dan setiap barisnya dibahas di Frontend Basic sub-bab 8.1.',
        },
      ),

      h2('Menyiapkan TypeScript di uji-kedai'),
      p(
        'TypeScript 6.0.3 sudah terpasang sejak sub-bab 1.1. Yang belum ada adalah `tsconfig.json`. Buat file ini di akar `uji-kedai`, di sebelah `package.json`.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "noEmit": true,
            "target": "esnext",
            "module": "nodenext",
            "rewriteRelativeImportExtensions": true,
            "erasableSyntaxOnly": true,
            "verbatimModuleSyntax": true
          }
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      p(
        'Untuk keperluan test, cukup tahu tiga hal. `noEmit` berarti `tsc` hanya memeriksa dan tidak membuat file baru. Pemeriksaan ketat yang disebut `strict` sudah menyala dengan sendirinya di TypeScript 6. Opsi lainnya membuat `import` di file `.ts` ditulis dengan akhiran `.ts`, dan memastikan setiap file tetap bisa dijalankan Node apa adanya.',
      ),

      h2('Memberi tipe pada data Kedai Buku'),
      code(
        'ts',
        `
        // Isi GET /api/buku dari Kedai Buku 1.4.2, disalin apa adanya.
        export type Buku = {
          id: number;
          judul: string;
          harga: number;
          stok: number;
        };

        export const buku: Buku[] = [
          { id: 1, judul: 'Belajar SQL dari Nol', harga: 85000, stok: 5 },
          { id: 2, judul: 'Dasar Pengujian Perangkat Lunak', harga: 120000, stok: 3 },
          { id: 3, judul: 'Kumpulan Cerpen Senja', harga: 45000, stok: 10 },
          { id: 4, judul: 'Atlas Nusantara', harga: 150000, stok: 2 },
          { id: 5, judul: 'Resep Masakan Rumahan', harga: 60000, stok: 0 },
        ];
        `,
        { filename: 'latihan/data-buku.ts' },
      ),
      p(
        'Datanya sama persis dengan `data-buku.js` di sub-bab 1.2. Yang bertambah hanya dua hal. `type Buku` menuliskan bentuk satu buku, yaitu empat property beserta tipenya. `buku: Buku[]` menyatakan bahwa variabel `buku` adalah array berisi object berbentuk `Buku`. Kalau suatu hari kamu menambah buku tanpa `stok`, atau menulis harga sebagai teks, `tsc` akan menolaknya.',
      ),

      h2('Kesalahan yang tertangkap sebelum dijalankan'),
      p(
        "File berikut berisi kesalahan-kesalahan dari sub-bab 1.2, ditambah satu yang baru. `jumlah: '3'` mengirim angka sebagai teks, hal yang sering terjadi saat data test diambil dari kolom formulir atau file CSV.",
      ),
      code(
        'ts',
        `
        import { buku } from './data-buku.ts';
        import type { Buku } from './data-buku.ts';

        type ItemKeranjang = { bukuId: number; jumlah: number };

        function cariJudul(judul: string): Buku | undefined {
          return buku.find((b) => b.judul === judul);
        }

        function totalHarga(keranjang: ItemKeranjang[]): number {
          let total = 0;
          for (const item of keranjang) {
            const b = buku.find((x) => x.id === item.bukuId);
            total = total + b.harga * item.jumlah;
          }
          return total;
        }

        const satu = cariJudul('Atlas Nusantara');
        console.log(\`Harga \${satu.Judul}: \${satu.harga}\`);
        console.log(totalHarga([{ bukuId: 1, jumlah: '3' }]));

        const habis = buku.filter((b) => b.stok = 0);
        console.log(habis.length);
        `,
        { filename: 'latihan/cari.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        latihan/cari.ts(14,21): error TS18048: 'b' is possibly 'undefined'.
        latihan/cari.ts(20,22): error TS18048: 'satu' is possibly 'undefined'.
        latihan/cari.ts(20,27): error TS2551: Property 'Judul' does not exist on type 'Buku'. Did you mean 'judul'?
        latihan/cari.ts(20,37): error TS18048: 'satu' is possibly 'undefined'.
        latihan/cari.ts(21,38): error TS2322: Type 'string' is not assignable to type 'number'.
        [exit 2]
        `,
        { caption: 'Node 24.21.0, TypeScript 6.0.3.' },
      ),
      p(
        'Setiap baris dibaca dengan pola yang sama, yaitu nama file, lalu baris dan kolom di dalam kurung, lalu kode error dan penjelasannya. `latihan/cari.ts(20,27)` berarti baris 20 kolom 27, tepat di huruf J pada `satu.Judul`. TS2551 bahkan menebak maksudmu, "Did you mean \'judul\'?".',
      ),
      p(
        'TS18048 muncul tiga kali dengan pesan yang sama, "possibly undefined". Dua di baris 20 menunjuk `satu`, karena `cariJudul` bisa saja tidak menemukan apa pun. Satu di baris 14 menunjuk `b` di dalam `totalHarga`, kemungkinan yang tidak pernah terpikir di sub-bab 1.2, yaitu keranjang yang berisi `bukuId` yang tidak ada di katalog. TS2322 di baris 21 menunjuk `\'3\'`, teks yang dikirim ke tempat yang meminta angka.',
      ),
      p(
        'Satu kesalahan tidak tertangkap. `buku.filter((b) => b.stok = 0)` di baris 23 lolos tanpa pesan, karena bagi TypeScript mengisi `stok` dengan angka 0 adalah perbuatan yang sah bagi sebuah `Buku`. TypeScript memeriksa bentuk nilai, bukan maksud penulisnya.',
      ),

      h2('Memperbaiki dengan memeriksa'),
      p(
        'Perbaikan untuk "possibly undefined" bukan membungkam pesannya, melainkan menulis apa yang terjadi kalau nilainya memang kosong. Ganti isi `cari.ts` menjadi seperti ini.',
      ),
      code(
        'ts',
        `
        import { buku } from './data-buku.ts';
        import type { Buku } from './data-buku.ts';

        type ItemKeranjang = { bukuId: number; jumlah: number };

        function cariJudul(judul: string): Buku | undefined {
          return buku.find((b) => b.judul === judul);
        }

        function totalHarga(keranjang: ItemKeranjang[]): number {
          let total = 0;
          for (const item of keranjang) {
            const b = buku.find((x) => x.id === item.bukuId);
            if (!b) throw new Error(\`Buku \${item.bukuId} tidak ada di katalog\`);
            total = total + b.harga * item.jumlah;
          }
          return total;
        }

        const satu = cariJudul('Atlas Nusantara');
        if (!satu) throw new Error('Atlas Nusantara tidak ada di katalog');
        console.log(\`Harga \${satu.judul}: \${satu.harga}\`);
        console.log(totalHarga([{ bukuId: 1, jumlah: 3 }]));
        console.log(totalHarga([{ bukuId: 9, jumlah: 1 }]));
        `,
        { filename: 'latihan/cari.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node latihan/cari.ts
        Harga Atlas Nusantara: 150000
        255000
        file:///home/kamu/uji-kedai/latihan/cari.ts:14
            if (!b) throw new Error(\`Buku \${item.bukuId} tidak ada di katalog\`);
                          ^

        Error: Buku 9 tidak ada di katalog
            at totalHarga (file:///home/kamu/uji-kedai/latihan/cari.ts:14:19)
            at file:///home/kamu/uji-kedai/latihan/cari.ts:24:13
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        '`npx tsc` kini diam, artinya tidak ada kesalahan tipe. `if (!b) throw new Error(...)` berarti "kalau buku tidak ditemukan, hentikan program dengan pesan ini". Sesudah baris itu TypeScript tahu `b` pasti sebuah `Buku`, karena jalan untuk `undefined` sudah berakhir di `throw`. Cara memeriksa seperti ini disebut narrowing, dan kamu akan sering menulisnya di test.',
      ),
      p(
        'Baris terakhir sengaja meminta buku id 9 yang tidak ada, dan program berhenti dengan pesan "Buku 9 tidak ada di katalog". Itu hasil yang diinginkan. Tanpa pemeriksaan itu, program akan berhenti dengan pesan yang jauh lebih sulit dipahami, atau lebih buruk lagi, terus berjalan dengan angka yang salah. Bagi test, berhenti keras dengan pesan yang jelas selalu lebih baik daripada lanjut diam-diam.',
      ),

      h2('Yang tidak bisa ditangkap TypeScript'),
      p(
        'Selain `=` yang tertukar, ada satu batas yang lebih penting bagi tester. Tipe di `data-buku.ts` adalah janji yang kamu tulis sendiri. Kalau nanti data diambil langsung dari `GET /api/buku`, TypeScript tidak bisa melihat jawaban server, karena jawaban itu baru ada saat program berjalan, sedangkan tipe sudah dibuang saat itu. Kalau server suatu hari mengirim `harga` sebagai teks, `tsc` tetap diam. Memeriksa data dari luar saat program berjalan dibahas di Frontend Basic sub-bab 8.4, dan di bab 4 kategori ini, saat kamu menguji API.',
      ),
      callout(
        'tip',
        'Dua perintah, dua tugas',
        '`node file.ts` atau `npx playwright test` menjalankan kode tanpa memeriksa tipe. `npx tsc` memeriksa tipe tanpa menjalankan apa pun. Biasakan menjalankan keduanya, atau simpan `tsc` sebagai npm script seperti di studi kasus di bawah.',
      ),

      h2('Rangkuman'),
      ul(
        'File test `.ts` ditulis dalam TypeScript, dan tipenya diperiksa oleh `npx tsc`, bukan oleh Node atau Playwright.',
        '`type Buku = { ... }` menulis bentuk data, dan `Buku[]` berarti array berisi data seperti itu.',
        'Pesan `tsc` dibaca dari nama file, baris dan kolom, lalu kode error seperti TS2551 dan TS18048.',
        '"possibly undefined" diperbaiki dengan memeriksa nilainya, misalnya `if (!satu) throw new Error(...)`.',
        'TypeScript tidak menangkap `=` yang tertukar, dan tidak bisa memeriksa data yang baru datang saat program berjalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester menulis `cari.ts` versi pertama tadi, lalu menjalankannya dengan Node tanpa menjalankan `tsc`.',
      ),
      code(
        'bash',
        `
        $ node latihan/cari.ts
        Harga undefined: 150000
        255000
        0
        `,
        { caption: 'File `latihan/cari.ts` versi pertama, yang masih salah.' },
      ),
      p(
        'Program selesai tanpa error, dan dua dari tiga angkanya terlihat masuk akal. Angka 255.000 bahkan benar, padahal jumlahnya dikirim sebagai teks `\'3\'`. JavaScript diam-diam mengubah teks "3" menjadi angka saat dikalikan, jadi hasil yang benar ini adalah kebetulan. Seandainya baris yang sama menjumlahkan dengan `+`, teks itu akan disambung, bukan dijumlahkan. Tester itu hampir saja menganggap file ini benar, padahal `tsc` menemukan lima kesalahan.',
      ),
      code(
        'bash',
        `
        $ npm pkg set scripts.cek="tsc"
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        latihan/cari.ts(14,21): error TS18048: 'b' is possibly 'undefined'.
        latihan/cari.ts(20,22): error TS18048: 'satu' is possibly 'undefined'.
        latihan/cari.ts(20,27): error TS2551: Property 'Judul' does not exist on type 'Buku'. Did you mean 'judul'?
        latihan/cari.ts(20,37): error TS18048: 'satu' is possibly 'undefined'.
        latihan/cari.ts(21,38): error TS2322: Type 'string' is not assignable to type 'number'.
        [exit 2]
        `,
      ),
      p(
        'Kebiasaan yang mencegahnya adalah menjadikan pemeriksaan tipe sebagai npm script yang selalu dijalankan sebelum test. Dengan nama `cek`, semua orang di tim mengetik perintah yang sama, dan di bab 5 server CI juga menjalankannya. Exit code-nya 2, bukan 0, jadi pipeline yang menjalankan `npm run cek` akan berhenti sebelum test sempat berjalan dengan data yang salah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'ts',
        `
        import { buku, Buku } from './data-buku.ts';

        const pertama: Buku = buku[0];
        console.log(pertama.judul);
        `,
        { filename: 'latihan/impor-tipe.ts' },
      ),
      code(
        'text',
        `
        $ npx tsc
        latihan/impor-tipe.ts(1,16): error TS1484: 'Buku' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
        [exit 2]
        $ node latihan/impor-tipe.ts
        file:///home/kamu/uji-kedai/latihan/impor-tipe.ts:1
        import { buku, Buku } from './data-buku.ts';
                       ^^^^
        SyntaxError: The requested module './data-buku.ts' does not provide an export named 'Buku'
            at #asyncInstantiate (node:internal/modules/esm/module_job:455:21)
            at async ModuleJob.run (node:internal/modules/esm/module_job:553:5)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        "Tipe dibuang saat program berjalan, jadi Node tidak menemukan `Buku` di `data-buku.ts` dan menolak dengan `SyntaxError`. `tsc` sudah memperingatkannya lebih dulu dengan TS1484. Perbaikannya mengambil tipe di baris terpisah, `import type { Buku } from './data-buku.ts'`, seperti di `cari.ts`. Kata `type` memberi tahu Node agar membuang seluruh baris itu.",
      ),
      p(
        'Kesalahan berikutnya lolos dari `tsc`. Buat dua file kecil. `rupiah.ts` menyediakan function untuk menulis harga, dan `impor-js.ts` memakainya, tetapi menulis akhiran `.js` di baris impornya.',
      ),
      code(
        'ts',
        `
        export function rupiah(angka: number): string {
          return \`Rp\${angka.toLocaleString('id-ID')}\`;
        }
        `,
        { filename: 'latihan/rupiah.ts' },
      ),
      code(
        'ts',
        `
        import { rupiah } from './rupiah.js';

        console.log(rupiah(85000));
        `,
        { filename: 'latihan/impor-js.ts' },
      ),
      code(
        'text',
        `
        $ npx tsc
        latihan/impor-tipe.ts(1,16): error TS1484: 'Buku' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
        [exit 2]
        $ node latihan/impor-js.ts
        node:internal/modules/esm/resolve:272
            throw new ERR_MODULE_NOT_FOUND(
                  ^

        Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/kamu/uji-kedai/latihan/rupiah.js' imported from /home/kamu/uji-kedai/latihan/impor-js.ts
            at finalizeResolution (node:internal/modules/esm/resolve:272:11)
            at moduleResolve (node:internal/modules/esm/resolve:879:10)
            at defaultResolve (node:internal/modules/esm/resolve:1006:11)
            at #cachedDefaultResolve (node:internal/modules/esm/loader:705:20)
            at #resolveAndMaybeBlockOnLoaderThread (node:internal/modules/esm/loader:725:38)
            at ModuleLoader.resolveSync (node:internal/modules/esm/loader:763:56)
            at #resolve (node:internal/modules/esm/loader:687:17)
            at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:607:35)
            at ModuleJob.syncLink (node:internal/modules/esm/module_job:276:33)
            at ModuleJob.link (node:internal/modules/esm/module_job:381:17) {
          code: 'ERR_MODULE_NOT_FOUND',
          url: 'file:///home/kamu/uji-kedai/latihan/rupiah.js'
        }

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        'Pesan `tsc` yang tersisa milik `impor-tipe.ts` di atas, dan `impor-js.ts` tidak disebut sama sekali. `tsc` diam karena ia mencari pasangan `.ts` dari nama `rupiah.js`. Node tidak mencari pasangan apa pun, dan file `rupiah.js` memang tidak ada. Banyak contoh di internet menulis akhiran `.js` untuk mengimpor file `.ts`, karena ditulis untuk project yang dibuild lebih dulu. Untuk file yang dijalankan langsung, tulis akhiran yang sebenarnya.',
      ),
      code(
        'text',
        `
        $ node latihan/impor-js.ts
        Rp85.000
        `,
        { caption: 'Sesudah baris impornya diganti menjadi `./rupiah.ts`.' },
      ),
      callout(
        'warning',
        'Kalau nama yang sama ada dalam dua versi',
        'Folder `latihan` punya `data-buku.js` dari sub-bab 1.2 dan `data-buku.ts` dari sub-bab ini. Impor `./data-buku.js` dari file `.ts` tidak akan gagal, karena Node menemukan versi JavaScript yang lama. `tsc` memeriksa versi `.ts`, Node menjalankan versi `.js`, dan selama isinya sama kamu tidak akan menyadarinya. Menulis akhiran yang sebenarnya mencegah dua versi itu tertukar.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TS2551: Property 'Judul' does not exist ... Did you mean 'judul'?`",
            'Property salah eja',
            'Ikuti saran di akhir pesan',
          ],
          [
            "`TS18048: 'satu' is possibly 'undefined'`",
            'Nilai bisa kosong, misalnya hasil `find`',
            'Periksa dengan `if` lalu `throw`, jangan dibungkam',
          ],
          [
            "`TS2322: Type 'string' is not assignable to type 'number'`",
            'Teks dikirim ke tempat yang meminta angka',
            'Ubah datanya menjadi angka, misalnya `3` tanpa petik',
          ],
          [
            '`TS1484 ... must be imported using a type-only import`',
            'Tipe diimpor bersama nilai biasa',
            'Pindahkan ke `import type`',
          ],
          [
            '`ERR_MODULE_NOT_FOUND ... rupiah.js`, sementara `tsc` diam',
            'Impor menulis `.js` untuk file `.ts`',
            'Tulis akhiran `.ts`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menjalankan test, tanpa `tsc`',
            'Test sudah berjalan',
            'Node dan Playwright membuang tipe tanpa memeriksanya',
          ],
          [
            'Membungkam pesan dengan `as Buku` atau tanda seru',
            'Pesannya hilang',
            'Nilai kosong tetap kosong, dan test gagal nanti dengan pesan yang lebih sulit dibaca',
          ],
          [
            'Memakai `any` supaya `tsc` diam',
            'Error hilang seketika',
            '`any` mematikan pemeriksaan untuk nilai itu, termasuk salah eja',
          ],
          [
            'Menganggap tipe memeriksa jawaban server',
            'Tipenya sudah ditulis lengkap',
            'Jawaban server baru ada saat berjalan, dan tipe sudah dibuang saat itu',
          ],
          [
            'Menulis `./file.js` untuk mengimpor file `.ts`',
            'Banyak contoh di internet menulis begitu',
            '`tsc` diam, tetapi Node tidak menemukan file-nya',
          ],
        ],
      ),
      p(
        'Kesalahan kedua dan ketiga sama-sama mengubah peringatan menjadi kepercayaan. Untuk seorang tester, setiap `as` dan `any` di kode test adalah tempat yang perlu dicurigai lebih dulu saat sebuah test lulus terlalu mudah. Frontend Basic sub-bab 6.7 memperlihatkan kenapa `any` dan `unknown` berbeda jauh.',
      ),
      references(
        {
          label: 'TypeScript for JavaScript Programmers',
          href: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html',
          source: 'TypeScript',
          note: 'Pengenalan singkat tipe untuk orang yang sudah menulis JavaScript.',
        },
        {
          label: 'Everyday Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
          source: 'TypeScript',
          note: 'Tipe dasar, object type, union, dan type alias.',
        },
        {
          label: 'Narrowing',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
          source: 'TypeScript',
          note: 'Cara TypeScript mempersempit Buku | undefined setelah diperiksa.',
        },
        {
          label: 'verbatimModuleSyntax',
          href: 'https://www.typescriptlang.org/tsconfig/#verbatimModuleSyntax',
          source: 'TypeScript',
          note: 'Kenapa tipe harus diimpor dengan import type.',
        },
        {
          label: 'Modules: TypeScript',
          href: 'https://nodejs.org/api/typescript.html',
          source: 'Node.js',
          note: 'Type stripping, dan kenapa Node tidak memeriksa tipe.',
        },
      ),
    ],
  ),
  written(
    'membaca-error-dan-stack-trace',
    'Membaca Error dan Stack Trace',
    19,
    'Empat bagian keluaran error di Node, cara membaca stack trace dari atas ke bawah sampai menemukan baris milikmu, dan cara membaca diff kegagalan assertion.',
    [
      p(
        'Sebagian besar waktu seorang automation tester dihabiskan untuk membaca test yang gagal, bukan menulis test baru. Keluaran kegagalan bisa puluhan baris, dan pemula biasanya hanya membaca baris terakhir, atau langsung menyalin seluruhnya ke mesin pencari. Keduanya membuang petunjuk yang paling berguna, yaitu letak persis kesalahannya dan jalan yang ditempuh program sebelum sampai di sana.',
      ),
      p(
        'Sub-bab ini membedah keluaran error Node bagian demi bagian. Bentuknya akan kamu temui lagi di Playwright, karena Playwright juga berjalan di atas Node dan memakai stack trace yang sama. Bab 2 menambah beberapa bagian khusus, tetapi cara membacanya sama.',
      ),
      p(
        'Bayangkan stack trace sebagai riwayat pelacakan paket kiriman. Status paling baru ada di atas, misalnya "gagal diantar", dan di bawahnya berurutan setiap gudang yang dilewati sampai titik pengiriman pertama. Untuk tahu kenapa paket gagal, kamu sering harus melihat beberapa baris ke bawah, misalnya ke gudang yang menulis alamat dengan salah. Batasnya, riwayat itu hanya mencatat jalan yang ditempuh, bukan isi paketnya. Stack trace memberi tahu di mana program berhenti dan siapa yang memanggil, tetapi tidak memberi tahu nilai data yang salah. Itu tugasmu untuk dicari di baris yang ditunjuknya.',
      ),

      terms(
        {
          term: 'error',
          meaning:
            'Object yang dilempar saat program tidak bisa melanjutkan, dibaca "eror". Setiap error punya jenis, pesan, dan stack trace. Di QA Basic, error berarti kesalahan manusia, sedangkan di keluaran program kata ini berarti object yang dilempar. Konteks yang menentukan artinya.',
        },
        {
          term: 'jenis error',
          meaning:
            'Nama di depan pesan, seperti `TypeError`, `ReferenceError`, `SyntaxError`, dan `AssertionError`. `TypeError` berarti nilai dipakai dengan cara yang tidak cocok, misalnya membaca property dari `undefined`. `SyntaxError` berarti tulisan kode atau teks JSON tidak bisa dibaca. `AssertionError` berarti pemeriksaan di test gagal.',
        },
        {
          term: 'stack trace',
          meaning:
            'Daftar baris berawalan `at` di bawah pesan error, dibaca "stek treis". Setiap baris disebut frame, dan menunjuk function serta lokasi `file:baris:kolom`. Frame paling atas adalah tempat program berhenti, dan frame di bawahnya adalah pemanggilnya, berurutan sampai awal program.',
        },
        {
          term: 'node:internal',
          meaning:
            'Awalan frame yang berasal dari bagian dalam Node sendiri, misalnya `node:internal/modules/esm/module_job`. Frame seperti ini hampir tidak pernah tempat kesalahanmu, sehingga aman dilewati saat mencari baris milikmu.',
        },
        {
          term: 'caret (^)',
          meaning:
            'Tanda `^` di bawah baris kode yang dicetak di awal keluaran, dibaca "keret". Ia menunjuk kolom persis tempat masalah terjadi, dan angka kolom itu sama dengan angka terakhir di frame paling atas.',
        },
        {
          term: 'diff',
          meaning:
            'Perbandingan baris demi baris antara nilai sebenarnya dan nilai yang diharapkan, dibaca "dif". Di `node:assert`, baris berawalan `+` adalah nilai sebenarnya (actual) dan baris berawalan `-` adalah nilai yang diharapkan (expected), sesuai keterangan `+ actual - expected` di atasnya.',
        },
      ),

      h2('Empat bagian keluaran error'),
      p(
        'File berikut menghitung dua keranjang. Keranjang kedua berisi buku id 9, yang tidak ada di katalog. Tanda seru di akhir baris 8 menyuruh TypeScript percaya bahwa `find` pasti menemukan sesuatu, bentuk yang di sub-bab 1.4 disebut cara membungkam pesan, sehingga `tsc` diam.',
      ),
      code(
        'ts',
        `
        import { buku } from './data-buku.ts';

        type ItemKeranjang = { bukuId: number; jumlah: number };

        function totalHarga(keranjang: ItemKeranjang[]): number {
          let total = 0;
          for (const item of keranjang) {
            const b = buku.find((x) => x.id === item.bukuId)!;
            total = total + b.harga * item.jumlah;
          }
          return total;
        }

        function ringkasPesanan(keranjang: ItemKeranjang[]): string {
          return \`Total \${totalHarga(keranjang)}\`;
        }

        console.log(ringkasPesanan([{ bukuId: 1, jumlah: 3 }]));
        console.log(ringkasPesanan([{ bukuId: 2, jumlah: 1 }, { bukuId: 9, jumlah: 1 }]));
        `,
        { filename: 'latihan/jejak.ts' },
      ),
      code(
        'text',
        `
        $ node latihan/jejak.ts
        Total 255000
        file:///home/kamu/uji-kedai/latihan/jejak.ts:9
            total = total + b.harga * item.jumlah;
                              ^

        TypeError: Cannot read properties of undefined (reading 'harga')
            at totalHarga (file:///home/kamu/uji-kedai/latihan/jejak.ts:9:23)
            at ringkasPesanan (file:///home/kamu/uji-kedai/latihan/jejak.ts:15:19)
            at file:///home/kamu/uji-kedai/latihan/jejak.ts:19:13
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
        { caption: 'Node 24.21.0. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Keranjang pertama berhasil, jadi baris `Total 255000` tercetak lebih dulu. Sesudah itu ada empat bagian. Bagian pertama, `file:///home/kamu/uji-kedai/latihan/jejak.ts:9`, adalah file dan nomor baris tempat program berhenti. Bagian kedua adalah isi baris 9 itu sendiri, dengan tanda `^` di bawah huruf `h` pada `b.harga`, kolom ke-23.',
      ),
      p(
        'Bagian ketiga adalah jenis dan pesan, `TypeError: Cannot read properties of undefined (reading \'harga\')`. Bacalah secara harfiah, "tidak bisa membaca property `harga` dari `undefined`". Jadi `b` bernilai `undefined` di baris itu. Bagian keempat adalah stack trace, semua baris berawalan `at`, dan di paling bawah versi Node yang menjalankannya.',
      ),

      h2('Membaca stack trace dari atas ke bawah'),
      table(
        ['Frame', 'Artinya'],
        [
          [
            '`at totalHarga (...jejak.ts:9:23)`',
            'Program berhenti di dalam `totalHarga`, baris 9 kolom 23',
          ],
          [
            '`at ringkasPesanan (...jejak.ts:15:19)`',
            '`totalHarga` dipanggil oleh `ringkasPesanan` di baris 15',
          ],
          [
            '`at file:///...jejak.ts:19:13`',
            '`ringkasPesanan` dipanggil dari bagian luar file, baris 19',
          ],
          [
            '`at ModuleJob.run (node:internal/...)` dan seterusnya',
            'Bagian dalam Node yang memuat file, boleh dilewati',
          ],
        ],
      ),
      p(
        'Frame paling atas memberi tahu di mana program berhenti. Frame di bawahnya memberi tahu jalan yang ditempuh sampai ke sana. Baris 19 adalah tempat keranjang dengan `bukuId: 9` ditulis, dan itulah asal masalahnya, dua frame di bawah tempat program berhenti. Frame yang namanya kosong, `at file:///...:19:13`, berarti kode di bagian paling luar file, bukan di dalam function mana pun.',
      ),
      p(
        'Pola ini akan sangat sering kamu temui di test. Program berhenti di dalam function bantu yang dipakai banyak test, tetapi kesalahannya ada di data test yang memanggil function itu. Karena itu, berhentilah di frame pertama yang menunjuk file milikmu, lalu turun satu per satu sampai menemukan baris yang menentukan datanya.',
      ),

      h2('Error yang datang dari luar kodemu'),
      code(
        'ts',
        `
        const jawaban = '{"versi": 1.4.2}';
        const data = JSON.parse(jawaban);
        console.log(data.versi);
        `,
        { filename: 'latihan/json.ts' },
      ),
      code(
        'text',
        `
        $ node latihan/json.ts
        <anonymous_script>:1
        {"versi": 1.4.2}
                     ^

        SyntaxError: Expected ',' or '}' after property value in JSON at position 13 (line 1 column 14)
            at JSON.parse (<anonymous>)
            at file:///home/kamu/uji-kedai/latihan/json.ts:2:19
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        'Kali ini bagian pertama bukan file milikmu, melainkan `<anonymous_script>:1`, dan baris yang dicetak adalah teks JSON yang sedang dibaca. `^` menunjuk titik kedua pada `1.4.2`, karena di JSON angka hanya boleh punya satu titik desimal, sehingga versi seperti ini harus ditulis sebagai teks dengan tanda petik. Pesan `at position 13 (line 1 column 14)` menyebut letak yang sama dengan angka.',
      ),
      p(
        'Frame pertama, `at JSON.parse (<anonymous>)`, adalah bagian bawaan JavaScript. Frame milikmu baru muncul di baris kedua, `json.ts:2:19`. Di test API, error seperti ini biasanya berarti server mengirim sesuatu yang bukan JSON, misalnya halaman error HTML. Kamu sudah menemukan kebalikannya di QA Basic, yaitu Kedai Buku yang membalas JSON rusak dengan status 500 beserta stack trace server di dalam jawabannya.',
      ),

      h2('Membaca kegagalan assertion'),
      code(
        'ts',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';
        import { buku } from './data-buku.ts';

        test('Atlas Nusantara sesuai katalog toko', () => {
          const atlas = buku.find((b) => b.id === 4);
          assert.deepEqual(atlas, { id: 4, judul: 'Atlas Nusantara', harga: 145000, stok: 2 });
        });
        `,
        { filename: 'latihan/buku.test.ts' },
      ),
      code(
        'text',
        `
        $ node --test latihan/buku.test.ts
        ✖ Atlas Nusantara sesuai katalog toko (2.180988ms)
        ℹ tests 1
        ℹ suites 0
        ℹ pass 0
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 99.646345

        ✖ failing tests:

        test at latihan/buku.test.ts:5:1
        ✖ Atlas Nusantara sesuai katalog toko (2.180988ms)
          AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
          + actual - expected

            {
          +   harga: 150000,
          -   harga: 145000,
              id: 4,
              judul: 'Atlas Nusantara',
              stok: 2
            }

              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/latihan/buku.test.ts:7:10)
              at Test.runInAsyncScope (node:async_hooks:227:14)
              at Test.run (node:internal/test_runner/test:1402:25)
              at Test.start (node:internal/test_runner/test:1262:17)
              at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
            generatedMessage: true,
            code: 'ERR_ASSERTION',
            actual: { id: 4, judul: 'Atlas Nusantara', harga: 150000, stok: 2 },
            expected: { id: 4, judul: 'Atlas Nusantara', harga: 145000, stok: 2 },
            operator: 'deepStrictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
      ),
      p(
        '`assert.deepEqual` membandingkan isi object property demi property, bukan sekadar memeriksa apakah keduanya object yang sama. Bagian yang paling berguna adalah diff di tengah. Baris `+ actual - expected` menjelaskan arti tanda di depan setiap baris. `+   harga: 150000` adalah nilai sebenarnya di data, `-   harga: 145000` adalah nilai yang ditulis test. Property tanpa tanda, yaitu `id`, `judul`, dan `stok`, sama di kedua sisi.',
      ),
      p(
        'Di bawah diff ada stack trace dengan frame pertama `buku.test.ts:7:10`, baris `assert.deepEqual` di test, dan sisanya bagian dalam test runner Node. Lalu ada ringkasan property `actual` dan `expected` lengkap. Pertanyaan yang harus kamu jawab setelah membaca diff ini adalah pertanyaan QA Basic, bukan pertanyaan kode. Mana yang benar, harga di data atau harga yang ditulis test? Kalau requirement toko menyebut 145.000, ini bug di aplikasi. Kalau 150.000, test-nya yang salah.',
      ),
      callout(
        'tip',
        'Urutan membaca setiap error',
        'Pertama, jenis dan pesan, dibaca harfiah. Kedua, frame pertama yang menunjuk file milikmu. Ketiga, turun ke frame berikutnya sampai menemukan asal datanya. Keempat, untuk assertion, baca diff dan tentukan sisi mana yang benar menurut requirement. Lewati frame `node:internal` dan frame `<anonymous>`.',
      ),

      h2('Rangkuman'),
      ul(
        'Keluaran error Node punya empat bagian, yaitu lokasi, baris kode dengan `^`, jenis dan pesan, lalu stack trace.',
        "Pesan error dibaca harfiah. `Cannot read properties of undefined (reading 'harga')` berarti nilai sebelum `.harga` adalah `undefined`.",
        'Stack trace dibaca dari atas. Frame atas adalah tempat program berhenti, frame di bawahnya adalah pemanggilnya.',
        'Asal kesalahan sering beberapa frame di bawah tempat program berhenti, misalnya di data test.',
        'Frame `node:internal` dan `<anonymous>` hampir tidak pernah tempat kesalahanmu.',
        'Di diff assertion `node:assert`, `+` adalah nilai sebenarnya dan `-` adalah nilai yang diharapkan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang developer melihat `TypeError` di `jejak.ts` dan langsung pergi ke baris yang ditunjuk frame paling atas, baris 9. Supaya error-nya hilang, ia mengganti `b.harga` dengan `(b?.harga ?? 0)`, yang berarti "kalau `b` kosong, anggap harganya 0".',
      ),
      code(
        'bash',
        `
        $ node latihan/jejak-tambal.ts
        Total 255000
        Total 120000
        `,
        {
          caption:
            '`jejak-tambal.ts` sama dengan `jejak.ts`, kecuali baris 9 menjadi `total = total + (b?.harga ?? 0) * item.jumlah;`.',
        },
      ),
      p(
        'Error-nya hilang, dan program menghitung total 120.000 untuk keranjang yang berisi dua buku. Buku id 9 dihitung seharga 0 tanpa satu pun peringatan. Kalau ini kode di aplikasi toko, pembeli bisa memesan buku yang tidak ada dengan harga nol. Kalau ini function bantu di test, setiap test yang memakai data salah akan lulus dengan angka yang salah.',
      ),
      p(
        'Developer itu menambal gejala di tempat program berhenti, bukan asal masalahnya. Stack trace sudah menunjuk asalnya dua frame di bawah, baris 19, tempat keranjang dengan id 9 dibuat. Keputusan yang benar ada di sana, yaitu memperbaiki data test, atau kalau id yang tidak dikenal memang bisa datang dari luar, berhenti dengan pesan yang jelas seperti `cari.ts` di sub-bab 1.4. Ini disiplin yang sama dengan root cause di QA Basic, hanya kali ini diterapkan pada kode.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'ts',
        `
        import { buku } from './data-buku.ts';

        const atlas = buku.findd((b) => b.id === 4);
        console.log(atlas);
        `,
        { filename: 'latihan/method.ts' },
      ),
      code(
        'text',
        `
        $ node latihan/method.ts
        file:///home/kamu/uji-kedai/latihan/method.ts:3
        const atlas = buku.findd((b) => b.id === 4);
                           ^

        TypeError: buku.findd is not a function
            at file:///home/kamu/uji-kedai/latihan/method.ts:3:20
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        [exit 1]
        `,
      ),
      p(
        '`TypeError: ... is not a function` berarti yang dipanggil dengan tanda kurung bukan function. Penyebab paling sering adalah salah eja nama method, seperti `findd` di sini. Penyebab kedua adalah memanggil method pada nilai yang jenisnya tidak kamu duga, misalnya teks yang dikira array. `npx tsc` menangkap salah eja seperti ini lebih dulu, lengkap dengan saran nama yang benar.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: Cannot read properties of undefined (reading 'harga')`",
            'Nilai sebelum `.harga` kosong, sering karena data tidak ditemukan',
            'Cari asal nilainya di frame yang lebih bawah',
          ],
          [
            '`TypeError: ... is not a function`',
            'Nama method salah eja, atau nilainya bukan jenis yang diduga',
            'Periksa ejaan, lalu jenis nilainya',
          ],
          [
            '`SyntaxError: ... in JSON at position ...`',
            'Teks yang dibaca bukan JSON yang sah',
            'Lihat teks yang dicetak dan posisi yang ditunjuk',
          ],
          [
            '`AssertionError ... + actual - expected`',
            'Nilai sebenarnya berbeda dari yang diharapkan test',
            'Tentukan sisi yang benar menurut requirement',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya membaca baris terakhir keluaran',
            'Baris terakhir terlihat seperti kesimpulan',
            'Baris terakhir sering hanya versi Node atau ringkasan, dan pesannya ada di tengah',
          ],
          [
            'Membaca frame `node:internal` lebih dulu',
            'Letaknya di stack trace',
            'Itu bagian dalam Node, bukan kode milikmu',
          ],
          [
            'Memperbaiki baris di frame paling atas',
            'Di sanalah program berhenti',
            'Asal masalahnya sering di pemanggil, beberapa frame di bawah',
          ],
          [
            'Menambal dengan `?.` atau nilai bawaan',
            'Error-nya hilang',
            'Program lanjut dengan data yang salah, seperti total 120.000 di studi kasus',
          ],
          [
            'Mengirim tangkapan layar error kepada rekan',
            'Lebih cepat',
            'Teks tidak bisa disalin dan dicari. Salin keluarannya sebagai teks',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga dan keempat biasanya terjadi bersama, dan keduanya berasal dari keinginan membuat error cepat hilang. Seorang tester justru diuntungkan oleh error yang keras dan jelas. Error yang dibungkam tidak membuat bug hilang, ia hanya memindahkan bug itu ke tempat yang tidak lagi terlihat.',
      ),
      references(
        {
          label: 'Errors',
          href: 'https://nodejs.org/api/errors.html',
          source: 'Node.js',
          note: 'Jenis error di Node, stack trace, dan property cause.',
        },
        {
          label: 'TypeError',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError',
          source: 'MDN',
          note: 'Error saat nilai dipakai dengan cara yang tidak cocok.',
        },
        {
          label: 'JSON.parse()',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse',
          source: 'MDN',
          note: 'Kapan JSON.parse melempar SyntaxError.',
        },
        {
          label: 'assert.deepStrictEqual',
          href: 'https://nodejs.org/api/assert.html#assertdeepstrictequalactual-expected-message',
          source: 'Node.js',
          note: 'Perbandingan isi object dan bentuk diff-nya.',
        },
        {
          label: 'Optional chaining (?.)',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining',
          source: 'MDN',
          note: 'Operator yang dipakai di tambalan studi kasus, dan kenapa ia menyembunyikan nilai kosong.',
        },
      ),
    ],
  ),
  written(
    'praktik-bekal-kode',
    'Praktik: Suite Test API Pertama',
    42,
    'Menyusun suite test API kecil dalam TypeScript dengan node:test, melihatnya gagal di Kedai Buku 1.4.2 karena bug umur 17, lalu lulus di 1.5.1 tanpa satu baris pun diubah.',
    [
      p(
        'Bab ini sudah memberimu npm, JavaScript, async dan await, TypeScript, dan cara membaca error. Praktik ini menyatukan semuanya dalam satu suite test API yang menguji Kedai Buku tanpa browser. Suite yang sama dijalankan terhadap dua versi aplikasi. Di 1.4.2 ia harus gagal karena bug umur 17, dan di 1.5.1 ia harus lulus. Pola merah lalu hijau ini adalah inti test otomatis, dan bab 2 mengulangnya dengan Playwright di browser.',
      ),
      p(
        'Kerjakan di folder `uji-kedai` yang kamu pakai sejak sub-bab 1.1, lengkap dengan semua file latihan di folder `latihan`. Kedai Buku 1.4.2 tetap di folder `kedai-buku`, dan versi 1.5.1 akan dibuat di folder sebelahnya.',
      ),

      terms(
        {
          term: 'suite',
          meaning:
            'Kumpulan test yang dijalankan bersama, dibaca "swit". Di sini suite adalah semua file berakhiran `.test.ts` di folder `tests`, dijalankan dengan satu perintah `npm test`. Istilah yang sama dipakai untuk regression suite di QA Basic.',
        },
        {
          term: '@types/node',
          meaning:
            'Paket yang hanya berisi tipe untuk modul bawaan Node seperti `node:test` dan `node:assert`, dibaca "et taips nod". Isinya tidak pernah dijalankan. Tanpa paket ini, `tsc` tidak mengenal modul itu. Versi 26.6.5 sama dengan yang dipakai Frontend Basic sub-bab 8.3.',
        },
        {
          term: 'glob pattern',
          meaning:
            'Pola nama file dengan tanda bintang, dibaca "glob". `tests/**/*.test.ts` berarti semua file berakhiran `.test.ts` di folder `tests` dan semua subfoldernya. Dua bintang berarti folder sedalam apa pun, satu bintang berarti bagian nama apa pun. Dipakai untuk memberi tahu `node --test` file mana saja yang termasuk suite.',
        },
        {
          term: 'test data yang unik',
          meaning:
            'Data test yang dibuat berbeda setiap kali test dijalankan, misalnya email yang memuat waktu saat itu. Dipakai supaya test tidak bergantung pada data yang ditinggalkan putaran sebelumnya. Bab 3 membahasnya lebih dalam.',
        },
      ),

      h2('1. Periksa keadaan folder'),
      p(
        'Sebelum menulis apa pun, jalankan pemeriksaan tipe dari sub-bab 1.4. Folder `latihan` sekarang berisi semua file dari sub-bab 1.2 sampai 1.5, termasuk yang sengaja dibuat salah.',
      ),
      code(
        'bash',
        `
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        latihan/buku.test.ts(1,22): error TS2591: Cannot find name 'node:test'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        latihan/buku.test.ts(2,20): error TS2591: Cannot find name 'node:assert/strict'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        latihan/impor-tipe.ts(1,16): error TS1484: 'Buku' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
        latihan/method.ts(3,20): error TS2551: Property 'findd' does not exist on type 'Buku[]'. Did you mean 'find'?
        latihan/method.ts(3,27): error TS7006: Parameter 'b' implicitly has an 'any' type.
        [exit 2]
        `,
      ),
      p(
        'Ada dua jenis pesan. Dua baris pertama, TS2591, milik `buku.test.ts` dari sub-bab 1.5. File itu benar, tetapi `tsc` belum mengenal modul `node:test` dan `node:assert/strict`. Tiga baris sisanya milik file yang memang dibuat untuk gagal, yaitu `impor-tipe.ts` dari sub-bab 1.4 dan `method.ts` dari sub-bab 1.5. Pesan TS7006 adalah akibat dari TS2551. Karena `findd` tidak dikenal, `tsc` tidak tahu tipe parameter `b`.',
      ),

      h2('2. Pasang tipe untuk modul Node'),
      p(
        'Pesan TS2591 sudah menyebut perbaikannya dalam dua langkah, memasang `@types/node` lalu menambahkan `node` ke bagian `types` di `tsconfig.json`.',
      ),
      code(
        'bash',
        `
        $ npm install --save-dev --save-exact @types/node@26.6.5

        added 2 packages, and audited 4 packages in 2s

        found 0 vulnerabilities
        `,
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "noEmit": true,
            "target": "esnext",
            "module": "nodenext",
            "rewriteRelativeImportExtensions": true,
            "erasableSyntaxOnly": true,
            "verbatimModuleSyntax": true,
            "types": ["node"]
          }
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      p(
        'Baris yang bertambah hanya `"types": ["node"]`, ditambah koma di akhir baris sebelumnya. TypeScript 6 tidak lagi memuat tipe dari folder `node_modules/@types` dengan sendirinya, jadi memasang paketnya saja belum cukup. Bagian `types` memberi tahu `tsc` paket tipe mana yang dipakai di seluruh project.',
      ),

      h2('3. Bersihkan latihan yang sengaja salah'),
      code(
        'bash',
        `
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        latihan/impor-tipe.ts(1,16): error TS1484: 'Buku' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
        latihan/method.ts(3,20): error TS2551: Property 'findd' does not exist on type 'Buku[]'. Did you mean 'find'?
        latihan/method.ts(3,27): error TS7006: Parameter 'b' implicitly has an 'any' type.
        [exit 2]
        $ rm latihan/impor-tipe.ts latihan/method.ts
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc
        `,
      ),
      p(
        'Pesan TS2591 hilang, tinggal kesalahan latihan. Selama file itu ada, `npm run cek` akan selalu merah, dan kesalahan baru di suite-mu akan tenggelam di antara kesalahan lama. Hapus keduanya. Kalau kamu sudah memperbaikinya sendiri di sub-bab sebelumnya, pesan itu tidak muncul dan file-nya boleh kamu simpan. Sesudah dihapus, `npm run cek` hanya mencetak dua baris dari npm lalu diam, dan diam berarti tidak ada satu pun kesalahan tipe.',
      ),

      h2('4. Tulis suite-nya'),
      code(
        'ts',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';

        const ALAMAT = 'http://localhost:3000';

        type Buku = { id: number; judul: string; harga: number; stok: number };

        test('katalog berisi lima buku dengan harga positif', async () => {
          const res = await fetch(\`\${ALAMAT}/api/buku\`);
          assert.equal(res.status, 200);

          const buku: Buku[] = await res.json();
          assert.equal(buku.length, 5);
          for (const b of buku) {
            assert.ok(b.harga > 0, \`\${b.judul} berharga \${b.harga}\`);
          }
        });

        test('umur 17 boleh mendaftar', async () => {
          const res = await fetch(\`\${ALAMAT}/api/daftar\`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              nama: 'Rina',
              email: \`rina\${Date.now()}@contoh.id\`,
              umur: 17,
              password: 'rahasia123',
            }),
          });
          const data = await res.json();
          assert.equal(res.status, 201, JSON.stringify(data));
        });
        `,
        { filename: 'tests/api.test.ts' },
      ),
      p(
        'Test pertama adalah pemeriksaan dasar yang seharusnya lulus di kedua versi. Ia memeriksa status jawaban, jumlah buku, dan bahwa setiap harga lebih dari nol. Argumen kedua `assert.ok` adalah pesan yang dicetak kalau pemeriksaan gagal, jadi kegagalannya langsung menyebut buku mana yang bermasalah. Tipe `Buku[]` di sini adalah janji yang kamu tulis sendiri, karena `res.json()` tidak bisa diperiksa `tsc`, seperti dijelaskan di sub-bab 1.4.',
      ),
      p(
        'Test kedua adalah bug umur 17 dari QA Basic. Argumen ketiga `assert.equal` adalah isi jawaban server dalam bentuk teks, sehingga saat gagal kamu langsung melihat alasan penolakannya. Emailnya memuat `Date.now()`, angka waktu saat itu dalam milidetik, supaya setiap putaran mendaftarkan akun baru. Studi kasus sub-bab ini memperlihatkan apa yang terjadi tanpa itu.',
      ),

      h2('5. Batasi npm test ke folder tests'),
      code(
        'bash',
        `
        $ npm pkg set scripts.test="node --test 'tests/**/*.test.ts'"
        $ cat package.json
        {
          "name": "uji-kedai",
          "version": "1.0.0",
          "description": "",
          "main": "index.js",
          "scripts": {
            "test": "node --test 'tests/**/*.test.ts'",
            "cek": "tsc"
          },
          "keywords": [],
          "author": "",
          "license": "ISC",
          "type": "module",
          "devDependencies": {
            "@types/node": "26.6.5",
            "typescript": "6.0.3"
          }
        }
        `,
      ),
      p(
        'Sejak sub-bab 1.1, npm script `test` berisi `node --test` tanpa batas, sehingga ia mengambil semua file test di seluruh folder, termasuk latihan sub-bab 1.3 dan 1.5 yang sengaja gagal. Suite kamu adalah isi folder `tests`, dan glob pattern di npm script mengatakan itu dengan jelas. Tanda petik tunggal di sekeliling pola membuat pola itu diteruskan apa adanya ke Node, bukan diartikan lebih dulu oleh terminal.',
      ),

      h2('6. Jalankan terhadap 1.4.2'),
      p(
        'Di terminal lain, masuk ke folder `kedai-buku` dan jalankan `node kedai.mjs --ulang`. Sesudah itu, kembali ke folder `uji-kedai`.',
      ),
      code(
        'bash',
        `
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        $ npm test

        > uji-kedai@1.0.0 test
        > node --test 'tests/**/*.test.ts'

        ✔ katalog berisi lima buku dengan harga positif (53.229188ms)
        ✖ umur 17 boleh mendaftar (9.348778ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 193.775687

        ✖ failing tests:

        test at tests/api.test.ts:19:1
        ✖ umur 17 boleh mendaftar (9.348778ms)
          AssertionError [ERR_ASSERTION]: {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
          
          422 !== 201
          
              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/tests/api.test.ts:31:10)
              at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
              at async Test.run (node:internal/test_runner/test:1409:7)
              at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
            generatedMessage: false,
            code: 'ERR_ASSERTION',
            actual: 422,
            expected: 201,
            operator: 'strictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
        {
          caption: 'Kedai Buku 1.4.2, Node 24.21.0. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Test pertama lulus, test kedua gagal, dan exit code-nya 1. Baca kegagalannya dengan urutan dari sub-bab 1.5. Pesan di baris `AssertionError` adalah isi jawaban server yang kamu titipkan, "umur harus 17 sampai 100 tahun", dan di bawahnya `422 !== 201`. Frame pertama yang menunjuk file milikmu adalah `tests/api.test.ts:31:10`, baris `assert.equal` yang memeriksa status. Inilah bug umur 17 dari QA Basic, kini ditangkap oleh test yang bisa dijalankan ulang kapan saja.',
      ),

      h2('7. Siapkan dan jalankan 1.5.1'),
      p(
        'Di QA Basic bab 4, developer mengirim perbaikan sampai versi 1.5.1, tetapi materinya hanya menampilkan potongan perubahan. Untuk praktik ini kamu butuh versi lengkapnya. Hentikan Kedai Buku 1.4.2 dengan menekan tombol Ctrl dan C bersamaan. Buat folder `kedai-buku-1.5.1` di sebelah `kedai-buku`, salin `halaman.html` dan `periksa.mjs` dari `kedai-buku` ke sana, lalu simpan `kedai.mjs` berikut di dalamnya. Kedua file yang disalin tidak berubah sejak 1.4.2.',
      ),
      callout(
        'warning',
        'Kode ini masih berisi bug',
        'Versi 1.5.1 berisi semua perbaikan 1.5.0 ditambah perbaikan regression ongkir, tetapi bug yang ditunda sengaja dibiarkan, sesuai laporan penutup QA Basic sub-bab 4.7. Salin persis, termasuk tanda kutip dan tanda baca. Seperti di QA Basic, kamu tidak perlu memahami setiap barisnya.',
      ),
      code(
        'js',
        `
        // Kedai Buku, aplikasi latihan untuk kategori QA Basic.
        // Jalankan dengan: node kedai.mjs        (data contoh dibuat otomatis)
        //                  node kedai.mjs --ulang (hapus data, mulai dari awal)
        import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
        import { existsSync, readFileSync, rmSync } from 'node:fs';
        import { createServer } from 'node:http';
        import { DatabaseSync } from 'node:sqlite';

        const VERSI = '1.5.1';
        const PORT = Number(process.env.PORT ?? 3000);
        const FILE_DB = 'kedai.db';

        if (process.argv.includes('--ulang') && existsSync(FILE_DB)) rmSync(FILE_DB);
        const dataBaru = !existsSync(FILE_DB);
        const db = new DatabaseSync(FILE_DB);

        db.exec(\`
          CREATE TABLE IF NOT EXISTS pengguna (
            id INTEGER PRIMARY KEY, nama TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
            umur INTEGER NOT NULL, password_hash TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS sesi (token TEXT PRIMARY KEY, pengguna_id INTEGER NOT NULL);
          CREATE TABLE IF NOT EXISTS buku (
            id INTEGER PRIMARY KEY, judul TEXT NOT NULL, harga INTEGER NOT NULL, stok INTEGER NOT NULL);
          CREATE TABLE IF NOT EXISTS pesanan (
            id INTEGER PRIMARY KEY, pengguna_id INTEGER NOT NULL, subtotal INTEGER NOT NULL,
            potongan INTEGER NOT NULL, ongkir INTEGER NOT NULL, total INTEGER NOT NULL,
            status TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS item_pesanan (
            pesanan_id INTEGER NOT NULL, buku_id INTEGER NOT NULL,
            jumlah INTEGER NOT NULL, harga INTEGER NOT NULL);
        \`);

        function hashPassword(password) {
          const garam = randomBytes(16).toString('hex');
          return \`\${garam}:\${scryptSync(password, garam, 32).toString('hex')}\`;
        }

        function passwordCocok(password, tersimpan) {
          const [garam, hash] = tersimpan.split(':');
          return timingSafeEqual(scryptSync(password, garam, 32), Buffer.from(hash, 'hex'));
        }

        if (dataBaru) {
          const tambahBuku = db.prepare('INSERT INTO buku (judul, harga, stok) VALUES (?, ?, ?)');
          tambahBuku.run('Belajar SQL dari Nol', 85000, 5);
          tambahBuku.run('Dasar Pengujian Perangkat Lunak', 120000, 3);
          tambahBuku.run('Kumpulan Cerpen Senja', 45000, 10);
          tambahBuku.run('Atlas Nusantara', 150000, 2);
          tambahBuku.run('Resep Masakan Rumahan', 60000, 0);
          const tambahPengguna = db.prepare(
            'INSERT INTO pengguna (nama, email, umur, password_hash) VALUES (?, ?, ?, ?)',
          );
          tambahPengguna.run('Ayu', 'ayu@contoh.id', 24, hashPassword('rahasia123'));
          tambahPengguna.run('Budi', 'budi@contoh.id', 31, hashPassword('budi12345'));
          db.exec(\`INSERT INTO pesanan (pengguna_id, subtotal, potongan, ongkir, total, status)
                   VALUES (2, 170000, 17000, 0, 153000, 'dibayar')\`);
          db.exec('INSERT INTO item_pesanan VALUES (1, 1, 2, 85000)');
        }

        // Status pesanan dan ke mana saja ia boleh berpindah.
        const BOLEH_PINDAH = {
          dibuat: ['dibayar', 'dibatalkan'],
          dibayar: ['dikirim', 'dibatalkan'],
          dikirim: ['selesai'],
          selesai: [],
          dibatalkan: [],
        };

        function kirim(res, status, isi) {
          res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify(isi));
        }

        async function bacaJson(req) {
          let teks = '';
          for await (const potongan of req) teks += potongan;
          return teks === '' ? {} : JSON.parse(teks);
        }

        function penggunaDariToken(req) {
          const token = (req.headers.authorization ?? '').replace(/^Bearer /, '');
          const sesi = db.prepare('SELECT pengguna_id FROM sesi WHERE token = ?').get(token);
          return sesi?.pengguna_id;
        }

        function daftar(res, { nama, email, umur, password }) {
          const masalah = [];
          if (typeof nama !== 'string' || nama.trim().length < 2 || nama.trim().length > 50) {
            masalah.push('nama harus 2 sampai 50 karakter');
          }
          if (typeof email !== 'string' || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
            masalah.push('format email tidak valid');
          }
          if (!Number.isInteger(umur) || umur < 17 || umur > 100) {
            masalah.push('umur harus 17 sampai 100 tahun');
          }
          if (typeof password !== 'string' || password.length < 8 || !/\\d/.test(password)) {
            masalah.push('password minimal 8 karakter dan memuat angka');
          }
          if (masalah.length > 0) return kirim(res, 422, { error: 'Data tidak valid', masalah });

          if (db.prepare('SELECT id FROM pengguna WHERE email = ?').get(email)) {
            return kirim(res, 409, { error: 'Email sudah terdaftar' });
          }
          const hasil = db
            .prepare('INSERT INTO pengguna (nama, email, umur, password_hash) VALUES (?, ?, ?, ?)')
            .run(nama.trim(), email, umur, hashPassword(password));
          kirim(res, 201, { id: Number(hasil.lastInsertRowid), nama: nama.trim(), email });
        }

        function masuk(res, { email, password }) {
          const pengguna = db.prepare('SELECT * FROM pengguna WHERE email = ?').get(email);
          if (!pengguna) return kirim(res, 401, { error: 'Email tidak terdaftar' });
          if (!passwordCocok(String(password), pengguna.password_hash)) {
            return kirim(res, 401, { error: 'Password salah' });
          }
          const token = randomBytes(16).toString('hex');
          db.prepare('INSERT INTO sesi (token, pengguna_id) VALUES (?, ?)').run(token, pengguna.id);
          kirim(res, 200, { token, nama: pengguna.nama });
        }

        function buatPesanan(res, penggunaId, { item, kodeDiskon }) {
          if (!Array.isArray(item) || item.length === 0) {
            return kirim(res, 422, { error: 'Pesanan harus berisi minimal satu buku' });
          }
          let subtotal = 0;
          for (const { bukuId, jumlah } of item) {
            const buku = db.prepare('SELECT * FROM buku WHERE id = ?').get(bukuId);
            if (!buku) return kirim(res, 404, { error: \`Buku dengan id \${bukuId} tidak ditemukan\` });
            if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 10) {
              return kirim(res, 422, { error: 'Jumlah tiap buku harus 1 sampai 10' });
            }
            if (jumlah > buku.stok) {
              return kirim(res, 409, { error: \`Stok "\${buku.judul}" tinggal \${buku.stok}\` });
            }
            subtotal += buku.harga * jumlah;
          }

          let potongan = 0;
          if (kodeDiskon !== undefined && kodeDiskon !== '') {
            if (kodeDiskon.toUpperCase() !== 'HEMAT10') {
              return kirim(res, 422, { error: 'Kode diskon tidak dikenal' });
            }
            if (subtotal < 100000) {
              return kirim(res, 422, { error: 'HEMAT10 hanya berlaku untuk belanja minimal Rp100.000' });
            }
            potongan = Math.min(Math.round(subtotal * 0.1), 25000);
          }
          const ongkir = subtotal - potongan >= 150000 ? 0 : 15000;
          const total = subtotal - potongan + ongkir;

          db.exec('BEGIN');
          const hasil = db
            .prepare(
              \`INSERT INTO pesanan (pengguna_id, subtotal, potongan, ongkir, total, status)
               VALUES (?, ?, ?, ?, ?, 'dibuat')\`,
            )
            .run(penggunaId, subtotal, potongan, ongkir, total);
          const id = Number(hasil.lastInsertRowid);
          for (const { bukuId, jumlah } of item) {
            const { harga } = db.prepare('SELECT harga FROM buku WHERE id = ?').get(bukuId);
            db.prepare('INSERT INTO item_pesanan VALUES (?, ?, ?, ?)').run(id, bukuId, jumlah, harga);
            db.prepare('UPDATE buku SET stok = stok - ? WHERE id = ?').run(jumlah, bukuId);
          }
          db.exec('COMMIT');
          kirim(res, 201, { id, subtotal, potongan, ongkir, total, status: 'dibuat' });
        }

        function lihatPesanan(res, penggunaId, id) {
          const pesanan = db.prepare('SELECT * FROM pesanan WHERE id = ?').get(id);
          if (!pesanan || pesanan.pengguna_id !== penggunaId) {
            return kirim(res, 404, { error: 'Pesanan tidak ditemukan' });
          }
          const item = db
            .prepare('SELECT buku_id AS bukuId, jumlah, harga FROM item_pesanan WHERE pesanan_id = ?')
            .all(id);
          kirim(res, 200, { ...pesanan, item });
        }

        function ubahStatus(res, penggunaId, id, { status }) {
          const pesanan = db.prepare('SELECT * FROM pesanan WHERE id = ?').get(id);
          if (!pesanan || pesanan.pengguna_id !== penggunaId) {
            return kirim(res, 404, { error: 'Pesanan tidak ditemukan' });
          }
          if (!BOLEH_PINDAH[pesanan.status].includes(status)) {
            return kirim(res, 409, {
              error: \`Status tidak bisa berpindah dari "\${pesanan.status}" ke "\${status}"\`,
            });
          }
          db.prepare('UPDATE pesanan SET status = ? WHERE id = ?').run(status, id);
          if (status === 'dibatalkan') {
            const item = db.prepare('SELECT * FROM item_pesanan WHERE pesanan_id = ?').all(id);
            for (const { buku_id, jumlah } of item) {
              db.prepare('UPDATE buku SET stok = stok + ? WHERE id = ?').run(jumlah, buku_id);
            }
          }
          kirim(res, 200, { id, status });
        }

        const server = createServer(async (req, res) => {
          const url = new URL(req.url, \`http://\${req.headers.host}\`);
          const rute = \`\${req.method} \${url.pathname}\`;
          try {
            if (rute === 'GET /') {
              res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
              return res.end(readFileSync('halaman.html'));
            }
            if (rute === 'GET /api/versi') return kirim(res, 200, { versi: VERSI });
            if (rute === 'GET /api/buku') {
              return kirim(res, 200, db.prepare('SELECT * FROM buku ORDER BY id').all());
            }
            if (rute === 'POST /api/daftar') return daftar(res, await bacaJson(req));
            if (rute === 'POST /api/masuk') return masuk(res, await bacaJson(req));

            const penggunaId = penggunaDariToken(req);
            const cocokPesanan = url.pathname.match(/^\\/api\\/pesanan\\/(\\d+)(\\/status)?$/);
            if (url.pathname.startsWith('/api/pesanan') && penggunaId === undefined) {
              return kirim(res, 401, { error: 'Perlu masuk dulu' });
            }
            if (rute === 'POST /api/pesanan') return buatPesanan(res, penggunaId, await bacaJson(req));
            if (cocokPesanan && req.method === 'GET' && !cocokPesanan[2]) {
              return lihatPesanan(res, penggunaId, Number(cocokPesanan[1]));
            }
            if (cocokPesanan && req.method === 'PATCH' && cocokPesanan[2]) {
              return ubahStatus(res, penggunaId, Number(cocokPesanan[1]), await bacaJson(req));
            }
            kirim(res, 404, { error: 'Rute tidak ditemukan' });
          } catch (err) {
            kirim(res, 500, { error: 'Terjadi kesalahan di server', detail: err.stack });
          }
        });

        server.listen(PORT, () => {
          console.log(\`Kedai Buku \${VERSI} jalan di http://localhost:\${PORT}\`);
        });
        `,
        { filename: 'kedai-buku-1.5.1/kedai.mjs' },
      ),
      code(
        'bash',
        `
        $ node kedai.mjs --ulang
        Kedai Buku 1.5.1 jalan di http://localhost:3000
        `,
        { caption: 'Dijalankan dari folder `kedai-buku-1.5.1`.' },
      ),
      code(
        'bash',
        `
        $ npm test

        > uji-kedai@1.0.0 test
        > node --test 'tests/**/*.test.ts'

        ✔ katalog berisi lima buku dengan harga positif (55.270081ms)
        ✔ umur 17 boleh mendaftar (50.4617ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 2
        ℹ fail 0
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 235.213248
        `,
        { caption: 'Dari folder `uji-kedai`, terhadap Kedai Buku 1.5.1.' },
      ),
      p(
        'Suite yang sama, tanpa satu baris pun diubah, kini lulus seluruhnya, dan exit code-nya 0. Kalau suatu hari developer tanpa sengaja mengembalikan bug umur 17, perintah yang sama akan merah lagi. Itulah regression test dari QA Basic, dan kini ia hanya butuh satu perintah, bukan satu sore mengetik curl.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          [
            '1.1 Node dan npm',
            '`npm install --save-exact`, npm script `cek` dan `test`, exit code',
          ],
          [
            '1.2 JavaScript',
            'Object untuk isi permintaan, array `buku`, `for...of`, template literal untuk email dan pesan',
          ],
          [
            '1.3 async dan await',
            'Setiap `fetch` dan `res.json()` ditunggu, test ditulis sebagai async function',
          ],
          [
            '1.4 TypeScript',
            '`type Buku`, `npm run cek`, tipe `res.json()` sebagai janji yang kamu tulis sendiri',
          ],
          ['1.5 Membaca error', 'Pesan assertion, diff `422 !== 201`, frame pertama milikmu'],
        ],
      ),
      checklist(
        'qa-automation/bekal-kode/praktik',
        'Checklist praktik 1.6',
        '`npm run cek` diam, tanpa satu pun kesalahan tipe',
        '`npm test` hanya menjalankan file di folder `tests`',
        'Suite gagal terhadap Kedai Buku 1.4.2 dengan pesan "umur harus 17 sampai 100 tahun"',
        'Suite lulus seluruhnya terhadap Kedai Buku 1.5.1, dengan exit code 0',
        'Setiap pemanggilan `fetch` dan `res.json()` memakai `await`',
        'Latihan tambahan, tulis test untuk satu bug lain dari QA Basic yang diperbaiki di 1.5.1, lalu buktikan ia merah di 1.4.2 dan hijau di 1.5.1',
      ),

      h2('Rangkuman'),
      ul(
        'Suite test API cukup dengan `node:test`, `node:assert`, dan `fetch`, tanpa browser.',
        '`@types/node` dan `"types": ["node"]` dibutuhkan supaya `tsc` mengenal modul bawaan Node.',
        'npm script `test` dibatasi ke folder `tests` dengan glob pattern, supaya file latihan tidak ikut terhitung.',
        'Suite yang benar gagal di versi yang punya bug dan lulus di versi yang sudah diperbaiki, tanpa diubah.',
        'Pesan di argumen terakhir assertion membuat kegagalan langsung menceritakan sebabnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        "Versi pertama suite ini menulis email tetap, `'rina@contoh.id'`, alih-alih email yang memuat waktu. Kedai Buku 1.5.1 dijalankan ulang dengan `--ulang`, lalu suite itu dijalankan dua kali berturut-turut.",
      ),
      code(
        'bash',
        `
        $ npm test

        > uji-kedai@1.0.0 test
        > node --test 'tests/**/*.test.ts'

        ✔ katalog berisi lima buku dengan harga positif (52.289123ms)
        ✔ umur 17 boleh mendaftar (50.056229ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 2
        ℹ fail 0
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 236.135367
        $ npm test

        > uji-kedai@1.0.0 test
        > node --test 'tests/**/*.test.ts'

        ✔ katalog berisi lima buku dengan harga positif (50.206069ms)
        ✖ umur 17 boleh mendaftar (8.371639ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 193.420041

        ✖ failing tests:

        test at tests/api.test.ts:19:1
        ✖ umur 17 boleh mendaftar (8.371639ms)
          AssertionError [ERR_ASSERTION]: {"error":"Email sudah terdaftar"}
          
          409 !== 201
          
              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/tests/api.test.ts:31:10)
              at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
              at async Test.run (node:internal/test_runner/test:1409:7)
              at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
            generatedMessage: false,
            code: 'ERR_ASSERTION',
            actual: 409,
            expected: 201,
            operator: 'strictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
        {
          caption: 'Kedai Buku 1.5.1 dijalankan dengan `--ulang` sekali, sebelum putaran pertama.',
        },
      ),
      p(
        'Putaran pertama lulus. Putaran kedua gagal dengan `409 !== 201` dan pesan "Email sudah terdaftar". Aplikasinya tidak berubah dan suite-nya tidak berubah, tetapi hasilnya berbeda, karena putaran pertama meninggalkan akun `rina@contoh.id` di database. Kegagalan ini bukan bug di aplikasi. Requirement memang melarang email ganda, dan server menolaknya dengan benar.',
      ),
      p(
        'Test yang hasilnya bergantung pada sisa putaran sebelumnya adalah salah satu sumber flaky test, test yang kadang merah kadang hijau tanpa perubahan apa pun, dan dibahas tuntas di bab 5. Ada dua cara memperbaikinya. Cara pertama membuat datanya unik di setiap putaran, seperti `Date.now()` di suite kita. Cara kedua mengembalikan aplikasi ke keadaan awal sebelum setiap putaran, seperti `--ulang` di QA Basic. Cara pertama lebih murah dan tidak butuh akses ke server, sehingga dipakai sepanjang kategori ini.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ node --test tests/
        node:internal/modules/cjs/loader:1568
          throw err;
          ^

        Error: Cannot find module '/home/kamu/uji-kedai/tests'
            at Module._resolveFilename (node:internal/modules/cjs/loader:1564:15)
            at wrapResolveFilename (node:internal/modules/cjs/loader:1118:27)
            at defaultResolveImplForCJSLoading (node:internal/modules/cjs/loader:1142:10)
            at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1169:12)
            at Module._load (node:internal/modules/cjs/loader:1341:5)
            at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
            at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
            at node:internal/main/run_main_module:33:47 {
          code: 'MODULE_NOT_FOUND',
          requireStack: []
        }

        Node.js v24.21.0
        ✖ tests (36.908484ms)
        ℹ tests 1
        ℹ suites 0
        ℹ pass 0
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 46.171058

        ✖ failing tests:

        test at tests:1:1
        ✖ tests (36.908484ms)
          'test failed'
        [exit 1]
        `,
        { caption: 'Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        "`node --test tests/` terlihat masuk akal, tetapi Node 24 mengartikan setiap argumen sebagai file atau glob pattern, bukan sebagai folder. Ia mencoba memuat `tests` sebagai module, tidak menemukannya, lalu mencatatnya sebagai satu test gagal bernama `tests`. Tuliskan polanya, `'tests/**/*.test.ts'`, seperti di langkah 5.",
      ),
      p(
        'Kalau npm script `test` belum dibatasi, latihan lama ikut berjalan. Dua putaran `node --test` terhadap Kedai Buku 1.5.1 yang sama-sama baru dijalankan ulang memberi hasil yang berbeda.',
      ),
      code(
        'text',
        `
        $ node --test
        ✖ Atlas Nusantara sesuai katalog toko (3.121662ms)
        ✔ umur 17 boleh mendaftar (123.183284ms)
        ✔ umur 17 boleh mendaftar (56.284325ms)
        ℹ Error: Test "umur 17 boleh mendaftar" at latihan/tanpa-await.test.js:4:1 generated asynchronous activity after the test ended. This activity created the error "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

        409 !== 201
        " and would have caused the test to fail, but instead triggered an unhandledRejection event.
        ✖ latihan/tanpa-await.test.js (173.016941ms)
        ✔ versi aplikasi 1.5.1 (61.23804ms)
        ✔ versi aplikasi 1.5.1, tanpa await (1.451234ms)
        ✔ katalog berisi lima buku dengan harga positif (53.101738ms)
        ✔ umur 17 boleh mendaftar (49.430621ms)
        ℹ tests 8
        ℹ suites 0
        ℹ pass 6
        ℹ fail 2
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 441.238244
        `,
        { caption: 'Putaran pertama, dipotong sesudah ringkasan.' },
      ),
      code(
        'text',
        `
        $ node --test
        ✖ Atlas Nusantara sesuai katalog toko (3.302767ms)
        ✖ umur 17 boleh mendaftar (130.612373ms)
        ✔ umur 17 boleh mendaftar (56.016267ms)
        ✔ versi aplikasi 1.5.1 (62.12945ms)
        ✔ versi aplikasi 1.5.1, tanpa await (1.12731ms)
        ✔ katalog berisi lima buku dengan harga positif (58.384165ms)
        ✔ umur 17 boleh mendaftar (49.748362ms)
        ℹ tests 7
        ℹ suites 0
        ℹ pass 5
        ℹ fail 2
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 457.050912
        `,
        { caption: 'Putaran kedua, dipotong sesudah ringkasan.' },
      ),
      p(
        '`Atlas Nusantara sesuai katalog toko` gagal di kedua putaran, karena test di sub-bab 1.5 memang dibuat salah. Kegagalan kedua berpindah tempat. Di putaran pertama yang gagal adalah file `tanpa-await.test.js`, di putaran kedua test di `daftar.test.js`. Keduanya dari sub-bab 1.3 dan mendaftarkan email yang sama, `rina@contoh.id`, dan Node menjalankan file test secara bersamaan. Yang lebih lambat sampai ke server selalu mendapat 409. Ini contoh nyata kegagalan pada studi kasus di atas, dan bukti bahwa kegagalan seperti itu tidak selalu muncul di tempat yang sama. Tak satu pun dari kegagalan ini milik suite-mu, tetapi exit code-nya tetap 1.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TS2591: Cannot find name 'node:test'`",
            '`@types/node` belum terpasang, atau `types` belum menyebut `node`',
            'Pasang `@types/node@26.6.5` dan tambahkan `"types": ["node"]`',
          ],
          [
            "`Cannot find module '.../tests'`",
            '`node --test` diberi nama folder, bukan pola file',
            "Pakai `node --test 'tests/**/*.test.ts'`",
          ],
          [
            '`409 !== 201` dengan "Email sudah terdaftar" di putaran kedua',
            'Test data tetap, ditinggalkan putaran sebelumnya',
            'Buat email unik dengan `Date.now()`',
          ],
          [
            'Test latihan ikut gagal di `npm test`, dan yang gagal berganti antar putaran',
            'npm script `test` belum dibatasi ke folder `tests`',
            'Tulis glob pattern di npm script',
          ],
          [
            '`fetch failed` dengan `ECONNREFUSED`',
            'Kedai Buku belum dijalankan, atau sudah dihentikan',
            'Jalankan versi yang ingin diuji di terminal lain',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menjalankan suite terhadap versi yang sudah diperbaiki',
            'Semuanya hijau',
            'Tidak ada bukti suite itu bisa menangkap bug-nya. Jalankan juga terhadap 1.4.2',
          ],
          [
            'Memakai email yang sama di setiap putaran',
            'Datanya mudah dibaca',
            'Putaran kedua gagal karena sisa putaran pertama',
          ],
          [
            'Lupa menghentikan 1.4.2 sebelum menjalankan 1.5.1',
            'Keduanya dijalankan dengan perintah yang sama',
            'Port 3000 masih dipakai versi lama, dan suite menguji versi yang salah',
          ],
          [
            'Assertion tanpa pesan',
            'Diff-nya sudah menunjukkan angkanya',
            '`422 !== 201` tidak menyebut alasan penolakan server',
          ],
          [
            'Menganggap `npm test` hijau berarti aplikasinya benar',
            'Semua test lulus',
            'Suite hanya membuktikan dua hal yang ia periksa. Bug lain di 1.5.1 tidak tersentuh',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir membawa kembali prinsip pertama QA Basic, testing menunjukkan adanya defect, bukan ketiadaannya. Dua test yang lulus di 1.5.1 tidak membuktikan 1.5.1 bebas bug. Laporan penutup QA Basic sub-bab 4.7 justru mencatat beberapa bug yang masih ada di versi ini, dan bab berikutnya mulai menambah test untuk sebagian dari bug itu.',
      ),
      callout(
        'tip',
        'Periksa versi sebelum menguji',
        'Sebelum menjalankan suite, jalankan `curl -s http://localhost:3000/api/versi`. Seperti entry criteria di QA Basic bab 4, hasil test hanya berarti kalau kamu tahu versi apa yang sedang diuji.',
      ),
      references(
        {
          label: 'Test runner',
          href: 'https://nodejs.org/api/test.html',
          source: 'Node.js',
          note: 'node --test, pola file yang dicari, dan argumen glob.',
        },
        {
          label: 'Assert',
          href: 'https://nodejs.org/api/assert.html',
          source: 'Node.js',
          note: 'assert.equal, assert.ok, dan pesan pada argumen terakhir.',
        },
        {
          label: 'types',
          href: 'https://www.typescriptlang.org/tsconfig/#types',
          source: 'TypeScript',
          note: 'Bagian types di tsconfig dan paket tipe yang dimuat.',
        },
        {
          label: 'Date.now()',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now',
          source: 'MDN',
          note: 'Angka milidetik yang dipakai untuk membuat email unik.',
        },
      ),
    ],
  ),
];
