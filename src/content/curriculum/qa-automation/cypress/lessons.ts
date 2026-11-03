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
 * QA Automation — Chapter 6, six lessons.
 *
 * Cypress 16.1.1 with TypeScript 6.0.3 against the same Kedai Buku: installing it under npm 11's
 * allowScripts warning, where test code runs and why commands are queued, the signup, catalogue
 * and login tests (cy.session keeps sessionStorage, which storageState does not), retry-ability,
 * intercept and request, a side-by-side comparison, and a practice that ports two discount tests.
 *
 * The reader's machine is node:24-bookworm (Node 24.21.0, npm 11.19.0) plus the Debian libraries
 * the Cypress docs list and Google Chrome 155, the way a Debian reader installs them; the earlier
 * spike on Node 26 and npm 12 was not reused. Transcripts are in
 * plans/kategori-qa-automation/keluaran/bab6-*.txt. Results that contradicted the first design are
 * taught as found: the bundled Electron browser is deprecated, so runs use defaultBrowser 'chrome';
 * the docs' recommended tsconfig needs @types/node; Cypress ran a spec with a type error and passed
 * it; awaiting a command failed both tsc (TS1320) and the run; the mocked 500 on /api/buku failed
 * the test on the same TypeError at line 121 as finding 4.5; Mocha has no it.fail, so that finding
 * is kept with it.skip; and the order "visit, then restore session" leaves a blank page.
 */
export const lessons: LessonDraft[] = [
  written(
    'memasang-cypress',
    'Memasang Cypress dengan TypeScript',
    19,
    'Membuat proyek uji-cypress, memasang Cypress 16.1.1 dengan versi persis, menyetujui install script-nya, menyiapkan TypeScript sesuai anjuran dokumentasi, dan memilih browser yang bukan Electron bawaan.',
    [
      p(
        'Banyak lowongan QA menyebut Cypress, dan banyak tim yang akan kamu masuki sudah punya suite Cypress yang ditulis bertahun-tahun lalu. Bab ini tidak mengganti Playwright. Ia membekalimu untuk membaca, menjalankan, dan menambah test Cypress, lalu membandingkannya dengan yang sudah kamu kuasai, memakai aplikasi yang sama, Kedai Buku.',
      ),
      p(
        'Bayangkan pindah dari mobil bertransmisi otomatis ke manual. Jalannya sama, aturan lalu lintasnya sama, dan kamu sudah tahu cara membaca rambu. Yang berbeda adalah cara tanganmu bekerja di dalam mobil. Batas analoginya, perbedaan Cypress dan Playwright lebih dalam dari letak tuas, karena cara keduanya menjalankan kode test pun berbeda, dan sub-bab 6.2 membahasnya. Sub-bab ini cukup membuat Cypress berjalan.',
      ),

      terms(
        {
          term: 'Cypress',
          meaning:
            'Tool test end-to-end untuk aplikasi web yang ditulis dalam JavaScript atau TypeScript, dibaca "sai-pres". Ia terdiri dari dua bagian, paket npm `cypress` dan sebuah aplikasi desktop besar yang disebut binary.',
        },
        {
          term: 'binary Cypress',
          meaning:
            'Aplikasi Cypress itu sendiri, sekitar 250 MB saat diunduh, yang dipasang di cache global dan dipakai bersama oleh semua proyek di komputer itu, dibaca "bai-ne-ri". Letak bawaannya `~/.cache/Cypress` di Linux, `~/Library/Caches/Cypress` di macOS, dan folder `AppData/Local/Cypress/Cache` di Windows.',
        },
        {
          term: 'postinstall',
          meaning:
            'Script yang dijalankan npm setelah sebuah paket terpasang, dibaca "post-in-stol". Paket `cypress` memakainya untuk mengunduh binary. Karena script seperti ini bisa menjalankan apa pun di komputermu, npm mulai memintamu menyetujuinya lebih dulu.',
        },
        {
          term: 'allowScripts',
          meaning:
            'Daftar di `package.json` berisi paket yang boleh menjalankan install script, dibaca "a-lou skrips". Dokumentasi Cypress menyebut npm 11.16.0 mulai memberi peringatan untuk paket yang belum ada di daftar ini, dan npm 12.0.0 memblokirnya.',
        },
        {
          term: 'Electron',
          meaning:
            'Kerangka untuk membuat aplikasi desktop dengan Chromium di dalamnya, dibaca "i-lek-tron". Binary Cypress dibangun di atasnya dan membawa browser Electron sebagai browser bawaan, yang kini berstatus deprecated sebagai browser test.',
        },
      ),

      h2('1. Proyek baru dan pemasangan'),
      p(
        'Cypress dipasang di folder terpisah, `uji-cypress`, bersebelahan dengan `uji-kedai`. Keduanya menguji Kedai Buku yang sama, tetapi setiap tool punya konfigurasi, tipe, dan versi sendiri, dan memisahkannya membuat perbandingan di sub-bab 6.5 lebih jujur. Sama seperti bab 1, alat test dipasang dengan `--save-dev --save-exact`.',
      ),
      code(
        'bash',
        `
        $ mkdir uji-cypress && cd uji-cypress && npm init -y > /dev/null
        $ npm install --save-dev --save-exact cypress@16.1.1 typescript@6.0.3

        added 172 packages, and audited 173 packages in 2m

        53 packages are looking for funding
          run \`npm fund\` for details

        found 0 vulnerabilities
        npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
        npm warn install-scripts   cypress@16.1.1 (postinstall: node dist/index.js --exec install)
        npm warn install-scripts
        npm warn install-scripts Run \`npm install-scripts ls\` to review, or \`npm install-scripts approve <pkg>\` to allow.
        $ npm install-scripts approve cypress
        Approved cypress:
          added cypress@16.1.1
        $ grep -A2 allowScripts package.json
          "allowScripts": {
            "cypress@16.1.1": true
          }
        `,
        { caption: 'Dari folder rumahmu, di samping `uji-kedai`. npm 11.19.0.' },
      ),
      p(
        'Pemasangan butuh dua menit, jauh lebih lama dari Playwright, karena binary ikut diunduh. Peringatan di akhir menyebut satu paket yang install script-nya belum disetujui. Di npm 11 script itu tetap berjalan, tetapi dokumentasi Cypress menjelaskan bahwa npm 12 memblokirnya, dan Cypress tidak akan berjalan tanpa binary. `npm install-scripts approve cypress` mencatat persetujuanmu di `package.json`, lengkap dengan nomor versinya. Saat Cypress dinaikkan versinya nanti, persetujuan itu perlu diberikan lagi, kesempatan yang baik untuk membaca dulu apa yang berubah.',
      ),
      callout(
        'warning',
        'Kalau binary tidak pernah terunduh',
        'Di npm 12, atau kalau persetujuan dilewati, binary tidak terunduh dan perintah Cypress apa pun gagal. Dokumentasi Cypress memberi dua jalan, setujui script-nya lalu jalankan `npm rebuild cypress`, atau pasang binary-nya langsung dengan `npx cypress install`.',
      ),

      h2('2. Memeriksa binary'),
      code(
        'text',
        `
        $ npx cypress verify

        ❯  Verifying Cypress can run /home/kamu/.cache/Cypress/16.1.1/Cypress
        ✖  Verifying Cypress can run /home/kamu/.cache/Cypress/16.1.1/Cypress [FAILED: Cypress failed to start.

        This may be due to a missing library or dependency. https://on.cypress.io/required-dependencies

        Please refer to the error below for more details.

        ----------

        /home/kamu/.cache/Cypress/16.1.1/Cypress/Cypress: error while loading shared libraries: libgtk-3.so.0: cannot open shared object file: No such file or directory

        ----------

        Platform: linux-x64 (Debian GNU/Linux - 12)
        Cypress Version: 16.1.1]
        `,
        {
          caption:
            'Di Debian 12 tanpa library tambahan. Potongan awal, pesan yang sama dicetak dua kali.',
        },
      ),
      p(
        '`npx cypress verify` menjalankan binary sekali untuk memastikan ia bisa hidup. Di Linux, binary itu butuh beberapa library sistem yang tidak dibutuhkan Playwright, dan yang pertama tidak ditemukan adalah `libgtk-3.so.0`. Dokumentasi Cypress memberi daftar lengkapnya. Di Debian 12 dan Ubuntu 22.04, pasang dengan `sudo apt-get install libgtk-3-0 libgbm-dev libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth xvfb`. Di Ubuntu 24.04 ke atas beberapa namanya berakhiran `t64`, jadi salin perintahnya dari dokumentasi. Di Windows dan macOS langkah ini tidak diperlukan.',
      ),
      code(
        'bash',
        `
        $ npx cypress verify

        ❯  Verifying Cypress can run /home/kamu/.cache/Cypress/16.1.1/Cypress
        ✔  Verified Cypress!       /home/kamu/.cache/Cypress/16.1.1/Cypress
        $ npx cypress info | sed -n 1,10p
        Displaying Cypress info...

        Detected 1 browser installed:

        1. Chrome
          - Name: chrome
          - Channel: stable
          - Version: 155.0.8059.79
          - Executable: google-chrome
          - Profile: /home/kamu/.config/Cypress/cy/production/browsers/chrome-stable
        `,
        {
          caption:
            'Setelah library dipasang. `npx cypress info` menampilkan browser yang ditemukan Cypress.',
        },
      ),
      p(
        'Cypress menemukan Google Chrome 155 yang terpasang di komputer ini. Ia tidak memakai Chromium yang diunduh Playwright di bab 2, karena setiap tool mencari browsernya sendiri. Kalau belum punya Chrome, pasang dari situs resminya.',
      ),

      h2('3. Konfigurasi dan test pertama'),
      code(
        'ts',
        `
        import { defineConfig } from 'cypress';

        export default defineConfig({
          e2e: {
            baseUrl: 'http://localhost:3000',
            supportFile: false,
          },
        });
        `,
        { filename: 'cypress.config.ts' },
      ),
      p(
        "`baseUrl` sama perannya dengan di Playwright, sehingga `cy.visit('/')` membuka Kedai Buku. `supportFile: false` mematikan file pendukung yang secara bawaan dicari Cypress di `cypress/support`, karena proyek ini belum membutuhkannya. Lalu tsconfig yang dianjurkan dokumentasi Cypress, diletakkan di dalam folder `cypress`.",
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "target": "es6",
            "lib": ["es6", "dom"],
            "sourceMap": true,
            "types": ["cypress", "node"]
          },
          "include": ["**/*.ts"]
        }
        `,
        { filename: 'cypress/tsconfig.json' },
      ),
      p(
        'Bagian `types` membatasi tipe global ke milik Cypress dan Node. Menurut dokumentasinya, pembatasan ini mencegah bentrokan dengan tipe Chai atau jQuery dari paket lain. Sekarang test pertama, padanan test "umur 17 boleh mendaftar" dari sub-bab 2.8.',
      ),
      code(
        'ts',
        `
        describe('pendaftaran', () => {
          it('umur 17 boleh mendaftar', () => {
            const email = \`rina\${Date.now()}@contoh.id\`;
            cy.visit('/');

            cy.contains('section', 'Daftar akun').within(() => {
              cy.contains('label', 'Nama').find('input').type('Rina');
              cy.contains('label', 'Email').find('input').type(email);
              cy.contains('label', 'Umur').find('input').type('17');
              cy.contains('label', 'Password').find('input').type('rahasia123');
              cy.contains('button', 'Daftar').click();
            });

            cy.get('#pesan-daftar').should('have.text', \`Akun \${email} berhasil dibuat\`);
          });
        });
        `,
        { filename: 'cypress/e2e/daftar.cy.ts' },
      ),
      p(
        'Nama file berakhiran `.cy.ts` dan disimpan di `cypress/e2e`, pola yang dicari Cypress secara bawaan. `describe` dan `it` berasal dari Mocha, yang dibawa Cypress, sama artinya dengan `test.describe` dan `test` di Playwright. Tidak ada `async` dan `await`, dan sub-bab 6.2 menjelaskan alasannya. Jalankan Kedai Buku 1.5.1 di terminal lain, lalu jalankan Cypress.',
      ),
      code(
        'text',
        `
        $ npx cypress run

        ================================================================================

          (Run Starting)

          ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
          │ Cypress:        16.1.1                                                                         │
          │ Browser:        Electron 146 (headless) (deprecated)                                           │
          │ Node Version:   v24.21.0 (/usr/local/bin/node)                                                 │
          │ Specs:          1 found (daftar.cy.ts)                                                         │
          │ Searched:       cypress/e2e/**/*.cy.{js,jsx,ts,tsx}                                            │
          └────────────────────────────────────────────────────────────────────────────────────────────────┘

        Warning: The Electron browser is deprecated as a test browser and will be removed in a future version of Cypress.

        Switch to Chrome or another installed browser to avoid a breaking change when you upgrade.

        Read more about supported browsers: https://on.cypress.io/launching-browsers


        ────────────────────────────────────────────────────────────────────────────────────────────────────

          Running:  daftar.cy.ts                                                                    (1 of 1)


          pendaftaran
            ✓ umur 17 boleh mendaftar (946ms)


          1 passing (984ms)
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan sampai ringkasan test.' },
      ),
      p(
        'Test-nya lulus, tetapi baris Browser berbunyi `Electron 146 (headless) (deprecated)`, dan Cypress memperingatkan bahwa Electron akan dihapus sebagai browser test. Angka 146 adalah versi Chromium di dalam Electron itu. Dokumentasi Cypress menganjurkan mengisi `defaultBrowser` dengan browser yang terpasang supaya putaran tidak bergantung pada Electron.',
      ),

      h2('4. Memeriksa tipe dan memilih browser'),
      code(
        'bash',
        `
        $ npx tsc -p cypress --noEmit
        error TS2688: Cannot find type definition file for 'node'.
          The file is in the program because:
            Entry point of type library 'node' specified in compilerOptions
        [exit 2]
        $ npm install --save-dev --save-exact @types/node@26.6.5

        added 2 packages, and audited 175 packages in 2s

        53 packages are looking for funding
          run \`npm fund\` for details

        found 0 vulnerabilities
        $ npx tsc -p cypress --noEmit
        `,
        { caption: 'Baris `[exit 2]` ditambahkan skrip penangkap.' },
      ),
      p(
        "Cypress menjalankan file `.ts` tanpa memeriksa tipenya, sama seperti Playwright. Penulis mencobanya dengan test berisi `const jumlah: number = 'dua'`, dan Cypress melaporkannya lulus, sementara `tsc` menolaknya. Jadi `tsc` tetap perlu dijalankan sendiri. Kesalahan pertamanya datang dari tsconfig anjuran tadi. `types` menyebut `node`, sedangkan tipe Node belum terpasang. Versi `@types/node` disamakan dengan proyek `uji-kedai`. Setelah itu `tsc` diam, artinya tidak ada kesalahan. Sekarang tambahkan `defaultBrowser`.",
      ),
      code(
        'ts',
        `
        import { defineConfig } from 'cypress';

        export default defineConfig({
          defaultBrowser: 'chrome',
          e2e: {
            baseUrl: 'http://localhost:3000',
            supportFile: false,
          },
        });
        `,
        { filename: 'cypress.config.ts' },
      ),
      code(
        'text',
        `
        $ npx cypress run

        ================================================================================

          (Run Starting)

          ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
          │ Cypress:        16.1.1                                                                         │
          │ Browser:        Chrome 155 (headless)                                                          │
          │ Node Version:   v24.21.0 (/usr/local/bin/node)                                                 │
          │ Specs:          1 found (daftar.cy.ts)                                                         │
          │ Searched:       cypress/e2e/**/*.cy.{js,jsx,ts,tsx}                                            │
          └────────────────────────────────────────────────────────────────────────────────────────────────┘


        ────────────────────────────────────────────────────────────────────────────────────────────────────

          Running:  daftar.cy.ts                                                                    (1 of 1)


          pendaftaran
            ✓ umur 17 boleh mendaftar (862ms)


          1 passing (901ms)
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan sampai ringkasan test.' },
      ),
      p(
        'Baris Browser kini berbunyi `Chrome 155 (headless)`, dan peringatannya hilang. Untuk CI, dokumentasi Cypress menganjurkan Chrome for Testing, varian Chrome yang tidak memperbarui dirinya sendiri, supaya versi browser sama di setiap putaran. Itu alasan yang sama dengan image resmi di sub-bab 5.4.',
      ),

      h2('Rangkuman'),
      ul(
        'Cypress terdiri dari paket npm dan binary besar yang diunduh oleh install script ke cache global.',
        'npm 11 memperingatkan install script yang belum disetujui dan npm 12 memblokirnya, jadi setujui dengan `npm install-scripts approve cypress`.',
        '`npx cypress verify` memastikan binary bisa berjalan, dan di Linux ia butuh library sistem tambahan.',
        'Test Cypress berada di `cypress/e2e/*.cy.ts`, ditulis dengan `describe` dan `it` dari Mocha, tanpa `await`.',
        '`defaultBrowser` memilih browser yang terpasang, karena Electron bawaan sudah deprecated.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebuah tim menaikkan Node dan npm di image CI-nya. Malam itu semua pipeline Cypress gagal dengan pesan bahwa Cypress tidak bisa dijalankan, padahal tidak ada satu baris test pun yang berubah. Di komputer developer semuanya lulus, karena binary di cache mereka sudah terunduh sejak lama.',
      ),
      p(
        'Penyebabnya adalah perilaku yang terlihat di pemasangan tadi. Image CI baru memakai npm 12, yang memblokir postinstall paket yang belum ada di `allowScripts`, sehingga binary tidak pernah terunduh. Perbaikannya sudah kamu lakukan di langkah 1, persetujuan yang tercatat di `package.json` dan ikut di-commit. Pelajarannya bagi tester, pesan "tidak bisa dijalankan" setelah upgrade lingkungan perlu ditelusuri ke lingkungan, bukan ke test.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`install scripts not yet covered by allowScripts`',
            'Install script Cypress belum disetujui',
            '`npm install-scripts approve cypress`',
          ],
          [
            '`libgtk-3.so.0: cannot open shared object file`',
            'Library sistem untuk binary Cypress belum terpasang di Linux',
            'Pasang daftar library dari dokumentasi Cypress',
          ],
          [
            "`Cannot find type definition file for 'node'`",
            '`types` di tsconfig menyebut `node`, tetapi `@types/node` belum dipasang',
            'Pasang `@types/node` dengan versi yang sama dengan proyek lain',
          ],
          [
            '`Cypress could not verify that this server is running`',
            'Kedai Buku belum menyala di alamat `baseUrl`',
            'Nyalakan Kedai Buku, periksa dengan `curl localhost:3000/api/versi`, lalu ulangi',
          ],
          [
            '`Electron 146 (headless) (deprecated)`',
            'Tidak ada browser yang dipilih, jadi Cypress memakai Electron bawaan',
            "Isi `defaultBrowser: 'chrome'` atau jalankan dengan `--browser chrome`",
          ],
        ],
      ),
      p(
        'Baris ketiga khas TypeScript. Pesannya tidak menyebut file test mana pun, karena masalahnya ada di konfigurasi. Kalau `tsc` mengeluh tentang sesuatu yang tidak pernah kamu tulis, periksa tsconfig lebih dulu.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan `cypress run` sebelum Kedai Buku menyala',
            'Di sub-bab 5.3 Playwright menyalakan server sendiri',
            'Cypress hanya menunggu `baseUrl` sebentar lalu berhenti, karena server harus dinyalakan di luar Cypress',
          ],
          [
            'Memasang tanpa `--save-exact`',
            'npm memilih versi terbaru yang cocok',
            'Komputer lain bisa memasang versi minor yang berbeda',
          ],
          [
            'Mengabaikan peringatan install script',
            'Pemasangan di npm 11 tetap berhasil',
            'Lingkungan dengan npm 12 tidak pernah mengunduh binary',
          ],
          [
            'Membiarkan Electron sebagai browser test',
            'Test-nya lulus',
            'Electron akan dihapus, dan putaran yang bergantung padanya akan gagal',
          ],
        ],
      ),
      code(
        'text',
        `
        $ npx cypress run --spec cypress/e2e/daftar.cy.ts
        Cypress could not verify that this server is running:

          > http://localhost:3000

        We are verifying this server because it has been configured as your baseUrl.

        Cypress automatically waits until your server is accessible before running tests.

        We will try connecting to it 3 more times...
        We will try connecting to it 2 more times...
        We will try connecting to it 1 more time...

        Cypress failed to verify that your server is running.

        Please start this server and then run Cypress again.
        [exit 1]
        `,
        { caption: 'Kedai Buku belum dijalankan. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Kesalahan pertama paling sering terjadi setelah terbiasa dengan `webServer` di bab 5. Cypress memeriksa `baseUrl` beberapa kali lalu berhenti dengan pesan yang jelas. Dokumentasi CI Cypress menyarankan alat yang menyalakan server lalu menunggu sampai ia menjawab, misalnya modul start-server-and-test, dan melarang jeda tetap seperti `sleep 20`. Di komputer sendiri, cukup nyalakan Kedai Buku di terminal lain seperti di QA Basic.',
      ),
      references(
        {
          label: 'Install Cypress',
          href: 'https://docs.cypress.io/app/get-started/install-cypress',
          source: 'Cypress',
          note: 'Versi Node yang didukung, install script di npm 11 dan 12, dan library Linux.',
        },
        {
          label: 'Advanced Installation',
          href: 'https://docs.cypress.io/app/references/advanced-installation',
          source: 'Cypress',
          note: 'Binary, cache global, dan npx cypress install.',
        },
        {
          label: 'Continuous Integration',
          href: 'https://docs.cypress.io/app/continuous-integration/overview',
          source: 'Cypress',
          note: 'Menyalakan server dan menunggunya sebelum Cypress berjalan.',
        },
        {
          label: 'TypeScript',
          href: 'https://docs.cypress.io/app/tooling/typescript-support',
          source: 'Cypress',
          note: 'tsconfig anjuran dan dukungan TypeScript 6.',
        },
        {
          label: 'Launching Browsers',
          href: 'https://docs.cypress.io/app/references/launching-browsers',
          source: 'Cypress',
          note: 'Electron yang deprecated, defaultBrowser, dan Chrome for Testing.',
        },
      ),
    ],
  ),
  written(
    'arsitektur-yang-berbeda',
    'Arsitektur yang Berbeda dari Playwright',
    15,
    'Membuktikan bahwa kode test Cypress berjalan di dalam browser, bahwa command Cypress diantrekan lalu dijalankan kemudian, dan memakai cy.task untuk meminta bantuan Node.',
    [
      p(
        'Test Cypress di sub-bab 6.1 tidak memakai `await` sama sekali, padahal setiap langkahnya jelas menunggu halaman. Di Playwright, lupa satu `await` membuat test kacau, seperti yang kamu lihat di bab 2. Perbedaan ini bukan soal gaya penulisan. Ia berasal dari tempat kode test dijalankan.',
      ),
      p(
        'Playwright seperti pengendali drone yang berdiri di tanah. Test-mu berjalan di Node, dan setiap perintah dikirim ke browser lewat protokol, lalu ditunggu jawabannya. Cypress seperti pilot yang duduk di dalam kokpit. Kode test-mu dimuat ke dalam browser, di samping aplikasi yang diuji. Batas analoginya, pilot Cypress tidak menyetir sendiri langkah demi langkah. Ia menulis daftar perintah lebih dulu, dan Cypress yang menjalankan daftar itu satu per satu.',
      ),

      terms(
        {
          term: 'command',
          meaning:
            'Setiap pemanggilan `cy.` seperti `cy.visit` dan `cy.get`, dibaca "ko-men". Command tidak langsung dijalankan saat barisnya dibaca, melainkan dimasukkan ke antrean dan dijalankan berurutan setelah fungsi test selesai dibaca.',
        },
        {
          term: 'command queue',
          meaning:
            'Antrean command milik Cypress, dibaca "ko-men kyu". Karena antrean ini, test Cypress tidak memakai `await`, dan nilai dari halaman diambil lewat `.then`.',
        },
        {
          term: '.then',
          meaning:
            'Command yang menerima hasil command sebelumnya di dalam sebuah fungsi, dibaca "den". Namanya mirip method Promise, tetapi ia bagian dari antrean Cypress, bukan Promise.',
        },
        {
          term: 'cy.task',
          meaning:
            'Command yang meminta proses Node milik Cypress menjalankan sebuah fungsi, dibaca "si-wai task". Fungsinya didaftarkan di `setupNodeEvents` di `cypress.config.ts`. Dipakai untuk pekerjaan yang tidak bisa dilakukan dari dalam browser, misalnya menulis ke terminal atau menghubungi database.',
        },
      ),

      h2('1. Dua tempat kode berjalan'),
      p(
        'Dokumentasi Cypress menyatakannya terang-terangan, kode test dievaluasi di dalam browser, bukan di Node. Untuk membuktikannya, daftarkan satu task yang mencetak teks dari sisi Node.',
      ),
      code(
        'ts',
        `
        import { defineConfig } from 'cypress';

        export default defineConfig({
          defaultBrowser: 'chrome',
          e2e: {
            baseUrl: 'http://localhost:3000',
            supportFile: false,
            setupNodeEvents(on) {
              on('task', {
                catat(pesan: string) {
                  console.log(pesan);
                  return null;
                },
              });
            },
          },
        });
        `,
        { filename: 'cypress.config.ts' },
      ),
      code(
        'ts',
        `
        describe('arsitektur', () => {
          it('kode test berjalan di browser', () => {
            cy.visit('/');
            cy.window().then((win) => {
              console.log('dicetak dari dalam browser');
              cy.task('catat', \`dicetak oleh Node, judul halaman \${win.document.title}\`);
            });
          });

          it('command diantrekan dulu, dijalankan kemudian', () => {
            let judul = 'belum diisi';
            cy.visit('/');
            cy.title().then((isi) => {
              judul = isi;
            });

            cy.task('catat', \`di luar then, judul \${judul}\`);
            cy.then(() => cy.task('catat', \`di dalam then, judul \${judul}\`));
          });
        });
        `,
        { filename: 'cypress/e2e/arsitektur.cy.ts' },
      ),
      code(
        'text',
        `
        $ npx cypress run --spec cypress/e2e/arsitektur.cy.ts

        ================================================================================

          (Run Starting)

          ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
          │ Cypress:        16.1.1                                                                         │
          │ Browser:        Chrome 155 (headless)                                                          │
          │ Node Version:   v24.21.0 (/usr/local/bin/node)                                                 │
          │ Specs:          1 found (arsitektur.cy.ts)                                                     │
          │ Searched:       cypress/e2e/arsitektur.cy.ts                                                   │
          └────────────────────────────────────────────────────────────────────────────────────────────────┘


        ────────────────────────────────────────────────────────────────────────────────────────────────────

          Running:  arsitektur.cy.ts                                                                (1 of 1)


          arsitektur
        dicetak oleh Node, judul halaman Kedai Buku
            ✓ kode test berjalan di browser (175ms)
        di luar then, judul belum diisi
        di dalam then, judul Kedai Buku
            ✓ command diantrekan dulu, dijalankan kemudian (90ms)


          2 passing (301ms)
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan sampai ringkasan test.' },
      ),
      p(
        'Test pertama memanggil `console.log` dan `cy.task` di tempat yang sama, tetapi hanya teks dari task yang muncul di terminal. `console.log` di file test mencetak ke konsol browser, karena di sanalah kode itu berjalan. Di dalam `.then`, `win` adalah objek `window` milik Kedai Buku sendiri, jadi test bisa membaca judul halaman langsung, tanpa protokol apa pun di antaranya.',
      ),

      h2('2. Command diantrekan'),
      p(
        'Test kedua memperlihatkan akibat terpenting antrean. Variabel `judul` dibaca dua kali. Pembacaan pertama, `di luar then`, menghasilkan `belum diisi`, padahal barisnya ditulis setelah `cy.title()`. Saat fungsi test dibaca, semua command hanya dimasukkan ke antrean, dan teks untuk task pertama sudah dirangkai dari nilai `judul` saat itu. Pembacaan kedua berada di dalam `.then`, yang ikut antre, sehingga ia berjalan setelah judul halaman benar-benar diambil.',
      ),
      table(
        ['Pertanyaan', 'Playwright', 'Cypress'],
        [
          ['Di mana kode test berjalan', 'Di Node', 'Di dalam browser, di samping aplikasi'],
          [
            'Bagaimana menunggu satu langkah',
            '`await` di setiap aksi dan assertion',
            'Antrean command, tanpa `await`',
          ],
          [
            'Bagaimana memakai nilai dari halaman',
            '`const teks = await locator.innerText()`',
            '`.then((nilai) => ...)` di dalam antrean',
          ],
          [
            'Bagaimana menjalankan kode Node',
            'Langsung, karena test sudah di Node',
            'Lewat `cy.task` yang didaftarkan di konfigurasi',
          ],
          [
            'Berapa browser dalam satu test',
            'Beberapa, lewat beberapa context atau browser',
            'Satu, menurut dokumentasi Trade-offs',
          ],
        ],
      ),

      h2('3. Kalau await tetap ditulis'),
      p(
        'Kebiasaan dari Playwright sulit dihilangkan, jadi lihat sendiri apa yang terjadi. File berikut sengaja salah, dan dihapus lagi setelah dicoba.',
      ),
      code(
        'ts',
        `
        describe('kesalahan antrean', () => {
          it('await pada command', async () => {
            cy.visit('/');
            const judul = await cy.title();
            cy.task('catat', \`judul \${judul}\`);
          });

          it('task yang tidak terdaftar', () => {
            cy.task('cetak', 'halo');
          });
        });
        `,
        { filename: 'cypress/e2e/coba-await.cy.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc -p cypress --noEmit
        cypress/e2e/coba-await.cy.ts(4,19): error TS1320: Type of 'await' operand must either be a valid promise or must not contain a callable 'then' member.
        [exit 2]
        `,
        { caption: 'Baris `[exit 2]` ditambahkan skrip penangkap.' },
      ),
      p(
        '`tsc` menolak `await` lebih dulu. Hasil `cy.title()` punya method `then`, sehingga terlihat seperti Promise, tetapi bentuknya tidak sesuai dengan yang diharapkan `await`. Kalau peringatan itu diabaikan dan test tetap dijalankan, Cypress sendiri yang menghentikannya.',
      ),
      code(
        'text',
        `
          kesalahan antrean
        judul undefined
            1) await pada command
            2) task yang tidak terdaftar


          0 passing (449ms)
          2 failing

          1) kesalahan antrean
               await pada command:
             CypressError: Cypress detected that you returned a promise from a command while also invoking one or more cy commands in that promise.

        The command that returned the promise was:

          > \`cy.title()\`

        The cy command you invoked inside the promise was:

          > \`cy.task()\`

        Because Cypress commands are already promise-like, you don't need to wrap them or return your own promise.

        Cypress will resolve your command with whatever the final Cypress command yields.

        The reason this is an error instead of a warning is because Cypress internally queues commands serially whereas Promises execute as soon as they are invoked. Attempting to reconcile this would prevent Cypress from ever resolving.
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan dari test pertama.' },
      ),
      p(
        'Task sempat mencetak `judul undefined`, nilai yang tidak pernah ada di halaman, lalu Cypress menolak test itu dengan penjelasan yang sama dengan sub-bab ini. Command diantrekan dan dijalankan berurutan, sedangkan Promise langsung berjalan saat dibuat, dan keduanya tidak bisa dicampur. Dokumentasi Cypress menyatakan command-nya bukan Promise dan tidak bisa di-`await`. Hapus file ini sebelum melanjutkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Kode test Cypress berjalan di dalam browser, sehingga `console.log` di file test tidak muncul di terminal.',
        'Setiap `cy.` hanya memasukkan command ke antrean, dan antrean dijalankan setelah fungsi test selesai dibaca.',
        'Nilai dari halaman dipakai di dalam `.then`, bukan disimpan ke variabel lalu dibaca di baris berikutnya.',
        '`cy.task` adalah jembatan ke Node, didaftarkan di `setupNodeEvents`.',
        'Karena berjalan di dalam browser, test Cypress bisa membaca `window` aplikasi secara langsung.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester yang terbiasa dengan Playwright menulis test Cypress pertamanya. Ia menyimpan nomor pesanan ke variabel dari dalam `.then`, lalu memakai variabel itu di `cy.visit` pada baris berikutnya untuk membuka halaman pesanan. Test-nya selalu membuka alamat dengan nomor `undefined`.',
      ),
      p(
        'Penyebabnya persis pembacaan pertama di test kedua tadi. Argumen `cy.visit` dirangkai saat command dimasukkan ke antrean, sebelum `.then` sempat mengisi variabelnya. Perbaikannya adalah memindahkan `cy.visit` ke dalam `.then` yang sama, atau memakai alias Cypress. Di Playwright kesalahan ini tidak mungkin terjadi, karena `await` memaksa setiap baris selesai sebelum baris berikutnya dibaca.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            'Variabel berisi nilai awal padahal sudah diisi di `.then`',
            'Variabel dibaca saat command dimasukkan ke antrean',
            'Pakai variabel itu di dalam `.then` yang sama',
          ],
          [
            '`console.log` di file test tidak muncul di terminal',
            'Kode test berjalan di browser',
            'Pakai `cy.task`, atau buka konsol browser di mode interaktif',
          ],
          [
            "`The task 'cetak' was not handled in the setupNodeEvents method`",
            'Nama task tidak terdaftar di `setupNodeEvents`',
            'Samakan nama di `cy.task` dengan daftar task yang disebut pesannya',
          ],
          [
            "`Type of 'await' operand must either be a valid promise`",
            'Command Cypress diperlakukan seperti Promise',
            'Hapus `await` dan pakai `.then` atau `.should`',
          ],
        ],
      ),
      p(
        'Baris kedua sering membuat pemula mengira test-nya tidak berjalan. Ia berjalan, hanya di tempat lain. Di mode interaktif Cypress, `npx cypress open`, dokumentasinya menyebut developer tools browser bisa dibuka seperti biasa, dan teks dari `console.log` ada di tab Console. Rekaman bab ini dibuat tanpa layar, jadi mode itu tidak diperlihatkan di sini.',
      ),
      code(
        'text',
        `
          2) kesalahan antrean
               task yang tidak terdaftar:
             CypressError: \`cy.task('cetak')\` failed with the following error:

        The task 'cetak' was not handled in the setupNodeEvents method. The following tasks are registered: catat
        `,
        { caption: 'Test kedua di file yang sama, memanggil task bernama `cetak`.' },
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `async` dan `await` di test Cypress',
            'Begitulah test Playwright ditulis',
            '`tsc` menolaknya, dan saat dijalankan Cypress menghentikan test dengan CypressError',
          ],
          [
            'Menyimpan hasil `cy.get` ke variabel',
            'Seperti locator di Playwright',
            'Yang tersimpan adalah rantai command, bukan elemen',
          ],
          [
            'Memakai `if` untuk memeriksa isi halaman di luar `.then`',
            'Seperti kode biasa',
            'Kondisinya dievaluasi sebelum halaman dibuka',
          ],
          [
            'Mengimpor modul database langsung di file test',
            'File test ditulis dengan TypeScript',
            'File test berjalan di browser, dan dokumentasi Cypress mengarahkan pekerjaan sisi server ke `cy.task` atau `cy.request`',
          ],
        ],
      ),
      p(
        "Kesalahan kedua paling licin, karena locator Playwright memang boleh disimpan ke variabel dan dipakai berulang. Di Cypress, padanannya adalah alias, misalnya `.as('resep')` lalu `cy.get('@resep')`, yang dipakai di sub-bab 6.3.",
      ),
      references(
        {
          label: 'Trade-offs',
          href: 'https://docs.cypress.io/app/references/trade-offs',
          source: 'Cypress',
          note: 'Kode test dievaluasi di dalam browser, satu browser dalam satu waktu, dan cy.task.',
        },
        {
          label: 'Variables and Aliases',
          href: 'https://docs.cypress.io/app/core-concepts/variables-and-aliases',
          source: 'Cypress',
          note: 'Kenapa hasil command tidak disimpan ke variabel, dan alias sebagai gantinya.',
        },
        {
          label: 'task',
          href: 'https://docs.cypress.io/api/commands/task',
          source: 'Cypress',
          note: 'Mendaftarkan dan memanggil task di Node.',
        },
      ),
    ],
  ),
  written(
    'test-kedai-buku-cypress',
    'Test Kedai Buku dengan Cypress',
    16,
    'Menulis test pendaftaran, katalog, dan masuk dengan cy.contains, within, dan alias, membuktikan B1 merah di 1.4.2 dan hijau di 1.5.1, lalu memakai cy.session yang ikut menyimpan sessionStorage.',
    [
      p(
        "Test Playwright di bab 3 mencari elemen lewat peran dan label, seperti `getByRole('button', { name: 'Daftar' })`. Cypress tidak punya locator berbasis peran bawaan. Ia mencari dengan selector CSS lewat `cy.get`, dan dengan teks lewat `cy.contains`. Kedai Buku tidak diubah dan tidak diberi `data-testid`, jadi test di sub-bab ini mencari elemen dengan cara yang paling dekat dengan yang dilihat pengguna, yaitu teks label, judul bagian, dan tulisan tombol.",
      ),
      p(
        'Bayangkan memberi petunjuk jalan kepada tamu. "Rumah bercat hijau di samping masjid" bertahan walaupun nomor rumah diganti, sedangkan "rumah nomor 17" langsung salah begitu nomornya berubah. Teks yang dilihat pengguna adalah cat hijau dan masjid itu. Batas analoginya, teks juga bisa berubah, misalnya saat tombol diganti namanya, dan saat itu test memang sepatutnya gagal, karena pengguna pun akan mencari tulisan yang lain.',
      ),

      terms(
        {
          term: 'cy.contains',
          meaning:
            "Query yang mencari elemen berdasarkan teks, dibaca \"si-wai kon-teins\". Dengan dua argumen, `cy.contains('label', 'Umur')` mencari elemen `label` yang memuat teks Umur. Padanan terdekatnya di Playwright adalah `getByText` dan `filter({ hasText })`.",
        },
        {
          term: '.within',
          meaning:
            'Command yang membatasi semua pencarian di dalam fungsinya ke satu elemen, dibaca "wi-din". Perannya sama dengan locator bagian yang disaring di Playwright, misalnya `page.locator(\'section\').filter(...)`.',
        },
        {
          term: 'alias',
          meaning:
            "Nama untuk hasil sebuah query atau intercept, dibuat dengan `.as('nama')` dan dipanggil lagi dengan `cy.get('@nama')`, dibaca \"ei-li-as\". Ini cara Cypress memakai ulang sesuatu, karena hasil command tidak disimpan ke variabel.",
        },
        {
          term: 'cy.session',
          meaning:
            'Command yang menjalankan langkah login sekali, menyimpan cookie, localStorage, dan sessionStorage, lalu memulihkannya di test berikutnya, dibaca "si-wai se-syen". Padanannya di Playwright adalah storageState dari sub-bab 3.5.',
        },
        {
          term: 'test isolation',
          meaning:
            'Pengaturan bawaan Cypress yang mengosongkan halaman, cookie, localStorage, dan sessionStorage sebelum setiap test, dibaca "tes ai-so-lei-syen". Karena itu setiap test perlu `cy.visit` sendiri, dan login perlu dipulihkan dengan `cy.session`.',
        },
      ),

      h2('1. Pendaftaran'),
      code(
        'ts',
        `
        function daftarkan(email: string, umur: string) {
          cy.visit('/');
          cy.contains('section', 'Daftar akun').within(() => {
            cy.contains('label', 'Nama').find('input').type('Rina');
            cy.contains('label', 'Email').find('input').type(email);
            cy.contains('label', 'Umur').find('input').type(umur);
            cy.contains('label', 'Password').find('input').type('rahasia123');
            cy.contains('button', 'Daftar').click();
          });
        }

        describe('pendaftaran', () => {
          it('umur 17 boleh mendaftar', () => {
            const email = \`rina\${Date.now()}@contoh.id\`;
            daftarkan(email, '17');

            cy.get('#pesan-daftar').should('have.text', \`Akun \${email} berhasil dibuat\`);
          });

          it('umur 16 ditahan formulir sebelum dikirim', () => {
            daftarkan(\`rina\${Date.now()}@contoh.id\`, '16');

            cy.contains('label', 'Umur')
              .find('input')
              .invoke('prop', 'validationMessage')
              .should('equal', 'Value must be greater than or equal to 17.');
          });
        });
        `,
        { filename: 'cypress/e2e/daftar.cy.ts' },
      ),
      p(
        "`cy.contains('section', 'Daftar akun')` memilih bagian pendaftaran, karena halaman punya dua kolom Email dan dua kolom Password, satu untuk daftar dan satu untuk masuk. Di dalam `within`, `cy.contains('label', 'Nama').find('input')` mencari label bertuliskan Nama lalu kolom di dalamnya, karena di Kedai Buku setiap kolom dibungkus labelnya. Test kedua memeriksa pesan validasi browser lewat property `validationMessage`, sama seperti test Playwright di sub-bab 3.2.",
      ),
      p(
        'Fungsi `daftarkan` hanya memanggil command, jadi ia juga hanya mengisi antrean. Memecah langkah ke fungsi biasa seperti ini aman di Cypress, selama fungsinya tidak mencoba mengembalikan nilai dari halaman.',
      ),

      h2('2. Katalog dan alias'),
      code(
        'ts',
        `
        describe('katalog', () => {
          beforeEach(() => {
            cy.visit('/');
          });

          it('buku yang stoknya habis tidak bisa ditambah', () => {
            cy.contains('#katalog li', 'Resep Masakan Rumahan').as('resep');

            cy.get('@resep').should('contain.text', 'Stok habis');
            cy.get('@resep').find('button').should('not.exist');
          });

          it('pencarian tidak membedakan huruf besar dan kecil', () => {
            cy.get('[placeholder="Cari judul buku"]').type('ATLAS');

            cy.get('#katalog li').should('have.length', 1).and('contain.text', 'Atlas Nusantara');
          });
        });
        `,
        { filename: 'cypress/e2e/katalog.cy.ts' },
      ),
      p(
        "`beforeEach` membuka halaman sebelum setiap test, sama seperti `test.beforeEach` di Playwright. Baris `.as('resep')` memberi nama pada baris buku Resep Masakan Rumahan, lalu `cy.get('@resep')` memakainya lagi. Cypress tidak menyimpan elemen lama, ia menjalankan ulang query alias itu, sehingga baris yang sudah digambar ulang oleh halaman tetap ditemukan. Assertion `should('not.exist')` memeriksa bahwa tombol Tambah tidak ada di baris itu.",
      ),

      h2('3. Masuk dan cy.session'),
      code(
        'ts',
        `
        function isiMasuk(email: string, password: string) {
          cy.contains('section', 'Masuk').within(() => {
            cy.contains('label', 'Email').find('input').type(email);
            cy.contains('label', 'Password').find('input').type(password);
            cy.contains('button', 'Masuk').click();
          });
        }

        function masukSebagaiAyu() {
          cy.session('ayu', () => {
            cy.visit('/');
            isiMasuk('ayu@contoh.id', 'rahasia123');
            cy.get('#pesan-masuk').should('have.text', 'Masuk sebagai Ayu');
          });
        }

        describe('masuk', () => {
          it('Ayu berhasil masuk', () => {
            cy.visit('/');
            isiMasuk('ayu@contoh.id', 'rahasia123');

            cy.get('#pesan-masuk').should('have.text', 'Masuk sebagai Ayu');
          });

          it('sesi pertama dibuat lewat formulir', () => {
            cy.intercept('POST', '/api/masuk').as('masuk');
            masukSebagaiAyu();

            cy.get('@masuk.all').should('have.length', 1);
          });

          it('sesi berikutnya dipulihkan tanpa formulir', () => {
            cy.intercept('POST', '/api/masuk').as('masuk');
            masukSebagaiAyu();
            cy.visit('/');

            cy.get('@masuk.all').should('have.length', 0);
            cy.window().its('sessionStorage').invoke('getItem', 'token').should('have.length', 32);
          });
        });
        `,
        { filename: 'cypress/e2e/masuk.cy.ts' },
      ),
      p(
        "Fungsi `masukSebagaiAyu` membungkus langkah login dengan `cy.session('ayu', ...)`. Test kedua dan ketiga memasang `cy.intercept` dengan alias `masuk` untuk menghitung permintaan `POST /api/masuk`. Kalau sesi benar-benar dipulihkan, test ketiga tidak pernah mengirim permintaan login, tetapi token tetap ada di sessionStorage.",
      ),
      p('Jalankan ketiga file di Kedai Buku 1.5.1.'),
      code(
        'text',
        `
          Running:  masuk.cy.ts                                                                     (3 of 3)


          masuk
            ✓ Ayu berhasil masuk (495ms)
            ✓ sesi pertama dibuat lewat formulir (497ms)
            ✓ sesi berikutnya dipulihkan tanpa formulir (84ms)


          3 passing (1s)
        `,
        { caption: 'Kedai Buku 1.5.1. Bagian file masuk.cy.ts.' },
      ),
      code(
        'text',
        `
          (Run Finished)


               Spec                                              Tests  Passing  Failing  Pending  Skipped
          ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
          │ ✔  daftar.cy.ts                             00:01        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  katalog.cy.ts                            375ms        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  masuk.cy.ts                              00:01        3        3        -        -        - │
          └────────────────────────────────────────────────────────────────────────────────────────────────┘
            ✔  All specs passed!                        00:03        7        7        -        -        -
        `,
        { caption: 'Ringkasan putaran yang sama.' },
      ),
      p(
        'Tujuh test lulus. Test sesi pertama butuh 497 ms karena login lewat formulir, sedangkan test sesi kedua hanya 84 ms, tanpa satu pun permintaan login, dan token 32 karakter tetap terbaca dari sessionStorage. Ini jawaban untuk keterbatasan yang kamu temukan di sub-bab 3.5. storageState Playwright tidak menyimpan sessionStorage, sehingga fixture `kedai` menyuntikkan token dengan `addInitScript`. `cy.session` menyimpannya sendiri.',
      ),

      h2('4. Di Kedai Buku 1.4.2'),
      code(
        'bash',
        `
        $ curl -s localhost:3000/api/versi; echo
        {"versi":"1.4.2"}
        `,
      ),
      code(
        'text',
        `
          Running:  daftar.cy.ts                                                                    (1 of 3)


          pendaftaran
            1) umur 17 boleh mendaftar
            ✓ umur 16 ditahan formulir sebelum dikirim (739ms)


          1 passing (6s)
          1 failing

          1) pendaftaran
               umur 17 boleh mendaftar:

              Timed out retrying after 4000ms
              + expected - actual

              -'Data tidak valid. umur harus 17 sampai 100 tahun'
              +'Akun rina1791972570411@contoh.id berhasil dibuat'

              at Context.eval (webpack://uji-cypress/./cypress/e2e/daftar.cy.ts:17:28)
        `,
        { caption: 'Kedai Buku 1.4.2. Bagian file daftar.cy.ts.' },
      ),
      p(
        'Bug B1 tertangkap dengan pesan yang sama dengan Playwright di sub-bab 2.8. Cypress mengulang assertion selama 4 detik, batas bawaannya, lalu menampilkan selisihnya. Baris bertanda minus adalah teks yang diterima, baris bertanda plus adalah yang diharapkan, sesuai keterangan `+ expected - actual` di atasnya. Urutan ini terbalik dari kebiasaan membaca Expected lalu Received di Playwright, jadi baca keterangannya lebih dulu.',
      ),
      code(
        'text',
        `
          (Screenshots)

          -  /home/kamu/uji-cypress/cypress/screenshots/daftar.cy.ts/pendaftaran -- umur 17 b     (1280x633)
             oleh mendaftar (failed).png
        `,
        { caption: 'Bagian lain dari keluaran yang sama.' },
      ),
      code(
        'bash',
        `
        $ ls cypress/screenshots/daftar.cy.ts
        pendaftaran -- umur 17 boleh mendaftar (failed).png
        `,
      ),
      p(
        'Cypress menyimpan screenshot setiap test yang gagal di `cypress/screenshots`, tanpa diminta. Tidak ada trace seperti di Playwright. Pengganti terdekatnya adalah command log di mode interaktif, yang menurut dokumentasi Cypress menyimpan snapshot setiap langkah untuk ditelusuri kembali.',
      ),

      h2('Rangkuman'),
      ul(
        'Cypress mencari elemen dengan selector CSS lewat `cy.get` dan dengan teks lewat `cy.contains`, tanpa locator peran bawaan.',
        '`within` membatasi pencarian ke satu bagian halaman, seperti locator bagian di Playwright.',
        'Alias memberi nama pada query, dan Cypress menjalankan ulang query itu setiap kali alias dipanggil.',
        '`cy.session` menyimpan dan memulihkan login termasuk sessionStorage, sesuatu yang tidak dilakukan storageState Playwright.',
        'Test yang gagal otomatis menghasilkan screenshot, dan bug B1 tertangkap sama seperti di Playwright.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebuah tim memindahkan login suite Cypress-nya ke `cy.session`. Suite menjadi jauh lebih cepat, tetapi seminggu kemudian satu test pesanan mulai gagal dengan "Masuk dulu sebelum memesan", padahal test itu memanggil fungsi login yang sama.',
      ),
      p(
        'Test itu memanggil `cy.session`, lalu langsung mencari tombol di halaman tanpa `cy.visit`. Dokumentasi Cypress menyebut halaman dikosongkan menjadi `about:blank` saat sesi dipulihkan, dan test yang tidak membuka halaman lagi berjalan di halaman kosong. Di Kedai Buku ada akibat kedua. Token dibaca dari sessionStorage hanya saat script halaman pertama kali berjalan, jadi halaman harus dibuka setelah sesi dipulihkan, bukan sebelumnya. Itu sebabnya test ketiga di atas memanggil `cy.visit` setelah `masukSebagaiAyu`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            '`Timed out retrying after 4000ms` dengan selisih teks',
            'Teks di halaman berbeda dari harapan, mungkin bug',
            'Baca baris bertanda minus sebagai teks yang diterima',
          ],
          [
            'Elemen ditemukan di bagian yang salah',
            'Halaman punya dua kolom berlabel sama',
            "Batasi dengan `cy.contains('section', ...).within`",
          ],
          [
            'Test setelah `cy.session` berjalan di halaman kosong',
            'Test isolation mengosongkan halaman saat sesi dipulihkan',
            'Panggil `cy.visit` setelah `cy.session`',
          ],
          [
            'Sesi tidak pernah dibuat ulang setelah password diganti',
            'Sesi disimpan dengan nama yang sama',
            'Tambahkan pilihan `validate` di `cy.session`, atau ganti nama sesinya',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering dibaca terbalik. Kebiasaan dari Playwright membuat mata mencari kata Expected lebih dulu, padahal Cypress mencetak teks yang diterima di baris minus, di atas teks yang diharapkan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan `data-testid` ke aplikasi untuk Cypress',
            'Banyak contoh Cypress memakainya',
            'Kedai Buku dipakai QA Basic apa adanya, dan teks yang dilihat pengguna sudah cukup',
          ],
          [
            'Memakai selector panjang seperti `form > label:nth-child(3) > input`',
            'Selalu kena di halaman yang sekarang',
            'Satu perubahan tata letak mematahkan test tanpa ada yang rusak bagi pengguna',
          ],
          [
            'Login lewat formulir di setiap test',
            'Paling mirip pengguna',
            'Suite melambat, sedangkan formulir login cukup diuji di test-nya sendiri',
          ],
          [
            'Menganggap test isolation sebagai gangguan lalu mematikannya',
            'Test lebih cepat',
            'Sisa keadaan dari test sebelumnya mulai memengaruhi hasil, seperti data bersama di sub-bab 5.1',
          ],
        ],
      ),
      p(
        'Kesalahan pertama sering disertai alasan yang baik, karena `data-testid` memang stabil. Tetapi dalam kategori ini, aplikasinya milik pemilik toko dan diuji apa adanya. Kalau tim pengembang memang menyediakan `data-testid`, pakailah, dan catat di laporan kenapa locator lain tidak cukup.',
      ),
      callout(
        'info',
        'Locator peran untuk Cypress',
        'Paket Testing Library untuk Cypress menambahkan query seperti `findByRole`. Kategori ini tidak memasangnya, supaya bab ini memperlihatkan Cypress apa adanya. Kalau tim-mu sudah memakainya, cara berpikirnya sama dengan `getByRole` di bab 2.',
      ),
      references(
        {
          label: 'contains',
          href: 'https://docs.cypress.io/api/commands/contains',
          source: 'Cypress',
          note: 'Mencari elemen berdasarkan teks, dengan atau tanpa selector.',
        },
        {
          label: 'session',
          href: 'https://docs.cypress.io/api/commands/session',
          source: 'Cypress',
          note: 'Menyimpan cookie, localStorage, dan sessionStorage, serta halaman kosong setelah pemulihan.',
        },
        {
          label: 'Test Isolation',
          href: 'https://docs.cypress.io/app/core-concepts/test-isolation',
          source: 'Cypress',
          note: 'Apa yang dikosongkan sebelum setiap test.',
        },
        {
          label: 'Variables and Aliases',
          href: 'https://docs.cypress.io/app/core-concepts/variables-and-aliases',
          source: 'Cypress',
          note: 'Alias untuk query dan intercept.',
        },
      ),
    ],
  ),
  written(
    'retry-ability-dan-command',
    'Retry-ability, Intercept, dan Request',
    19,
    'Membuktikan bahwa should diulang sedangkan then tidak, memalsukan jawaban server dengan cy.intercept dan melihat Cypress menggagalkan test karena error aplikasi, lalu menguji API dengan cy.request dan failOnStatusCode.',
    [
      p(
        'Di sub-bab 2.5 kamu belajar bahwa web-first assertion Playwright menunggu sampai halaman siap, sehingga jeda tetap tidak diperlukan. Cypress punya gagasan yang sama dengan nama retry-ability. Bedanya, di Cypress tidak semua command diulang, dan salah memilih command membuat test gagal di mesin yang lambat sementara lulus di mesin yang cepat, persis bentuk flaky test di sub-bab 5.1.',
      ),
      p(
        'Bayangkan menunggu pesanan kopi. Kalau kamu bertanya ke barista setiap beberapa detik sampai kopinya jadi, kamu pasti pulang membawa kopi. Kalau kamu melirik sekali ke meja saji lalu menyimpulkan kopinya tidak ada, kesimpulanmu bergantung pada kapan kamu melirik. `.should` adalah bertanya berulang, `.then` adalah melirik sekali. Batas analoginya, `.should` juga punya batas sabar, 4 detik secara bawaan, dan setelah itu ia menyerah.',
      ),

      terms(
        {
          term: 'retry-ability',
          meaning:
            'Kemampuan Cypress mengulang query dan assertion sampai assertion lulus atau batas waktu habis, dibaca "ri-trai a-bi-li-ti". Dokumentasi Cypress menyebut hanya query yang diulang, sedangkan callback `.then` tidak.',
        },
        {
          term: 'query',
          meaning:
            'Command yang hanya membaca halaman tanpa mengubahnya, seperti `cy.get`, `cy.contains`, `.find`, dan `.invoke`, dibaca "kwi-ri". Karena aman diulang, Cypress menjalankannya lagi selama assertion sesudahnya belum lulus.',
        },
        {
          term: 'cy.intercept',
          meaning:
            'Command untuk mengamati, mengubah, atau memalsukan permintaan jaringan dari halaman, dibaca "si-wai in-ter-sept". Padanannya di Playwright adalah `page.route` dari sub-bab 4.5.',
        },
        {
          term: 'cy.request',
          meaning:
            'Command untuk mengirim permintaan HTTP langsung dari test, tanpa lewat halaman, dibaca "si-wai ri-kwest". Padanannya fixture `request` dari sub-bab 4.1. Secara bawaan ia menggagalkan test kalau status jawabannya bukan 2xx atau 3xx.',
        },
        {
          term: 'uncaught exception',
          meaning:
            'Error di kode aplikasi yang tidak ditangkap siapa pun, dibaca "an-kot ek-sep-syen". Cypress menggagalkan test yang sedang berjalan saat error seperti ini muncul, kecuali diatur lain.',
        },
      ),

      h2('1. should diulang, then tidak'),
      p(
        'Footer Kedai Buku diisi nomor versi setelah dua permintaan selesai. Supaya perbedaan `.should` dan `.then` terlihat setiap kali, bukan hanya di mesin yang lambat, jawaban `/api/versi` diperlambat setengah detik dengan `cy.intercept`. Jawabannya tetap dari server asli, hanya ditahan.',
      ),
      code(
        'ts',
        `
        describe('retry-ability', () => {
          beforeEach(() => {
            cy.intercept('GET', '/api/versi', (req) => {
              req.on('response', (res) => {
                res.setDelay(500);
              });
            });
            cy.visit('/');
          });

          it('should mengulang sampai versi terisi', () => {
            cy.get('#versi').invoke('text').should('match', /^\\d+\\.\\d+\\.\\d+$/);
          });

          it('then hanya membaca sekali', () => {
            cy.get('#versi').then((versi) => {
              expect(versi.text()).to.match(/^\\d+\\.\\d+\\.\\d+$/);
            });
          });
        });
        `,
        { filename: 'cypress/e2e/retry.cy.ts' },
      ),
      code(
        'text',
        `
          Running:  retry.cy.ts                                                                     (1 of 1)


          retry-ability
            ✓ should mengulang sampai versi terisi (707ms)
            1) then hanya membaca sekali


          1 passing (935ms)
          1 failing

          1) retry-ability
               then hanya membaca sekali:
             AssertionError: expected '' to match /^\\d+\\.\\d+\\.\\d+$/
              at Context.eval (webpack://uji-cypress/./cypress/e2e/retry.cy.ts:17:30)
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan sampai baris pertama stack trace.' },
      ),
      p(
        "Test pertama lulus setelah 707 ms. `cy.get('#versi').invoke('text')` adalah query, jadi Cypress mengambil teks footer berulang kali sampai cocok dengan pola nomor versi. Test kedua gagal dengan `expected '' to match`. Fungsi di dalam `.then` dijalankan sekali, tepat setelah elemen `#versi` ditemukan. Elemen itu sudah ada di HTML sejak awal, hanya isinya yang belum datang, dan `.then` tidak menunggu isinya.",
      ),
      p(
        'Perbaikannya adalah memindahkan `expect` ke callback `.should`. Callback di `.should` ikut diulang bersama query sebelumnya.',
      ),
      code(
        'ts',
        `
        describe('retry-ability', () => {
          beforeEach(() => {
            cy.intercept('GET', '/api/versi', (req) => {
              req.on('response', (res) => {
                res.setDelay(500);
              });
            });
            cy.visit('/');
          });

          it('should mengulang sampai versi terisi', () => {
            cy.get('#versi').invoke('text').should('match', /^\\d+\\.\\d+\\.\\d+$/);
          });

          it('should dengan callback juga diulang', () => {
            cy.get('#versi').should((versi) => {
              expect(versi.text()).to.match(/^\\d+\\.\\d+\\.\\d+$/);
            });
          });
        });
        `,
        { filename: 'cypress/e2e/retry.cy.ts' },
      ),
      code(
        'text',
        `
          Running:  retry.cy.ts                                                                     (1 of 1)


          retry-ability
            ✓ should mengulang sampai versi terisi (705ms)
            ✓ should dengan callback juga diulang (593ms)


          2 passing (1s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),

      h2('2. Memalsukan jawaban server'),
      p(
        'Dua keadaan dari sub-bab 4.5 diulang di Cypress, katalog kosong dan server yang gagal. Argumen ketiga `cy.intercept` adalah jawaban palsunya.',
      ),
      code(
        'ts',
        `
        describe('katalog dengan jawaban palsu', () => {
          it('katalog kosong tampil tanpa buku', () => {
            cy.intercept('GET', '/api/buku', { body: [] });
            cy.visit('/');

            cy.get('#katalog li').should('have.length', 0);
          });

          it('katalog yang gagal dimuat tidak merusak halaman', () => {
            cy.intercept('GET', '/api/buku', { statusCode: 500, body: { error: 'Terjadi kesalahan di server' } });
            cy.visit('/');

            cy.get('#versi').should('not.be.empty');
          });
        });
        `,
        { filename: 'cypress/e2e/mock.cy.ts' },
      ),
      code(
        'text',
        `
          Running:  mock.cy.ts                                                                      (1 of 1)


          katalog dengan jawaban palsu
            ✓ katalog kosong tampil tanpa buku (154ms)
            1) katalog yang gagal dimuat tidak merusak halaman


          1 passing (357ms)
          1 failing

          1) katalog dengan jawaban palsu
               katalog yang gagal dimuat tidak merusak halaman:
             TypeError: The following error originated from your application code, not from Cypress. It was caused by an unhandled promise rejection.

          > buku.filter is not a function

        When Cypress detects uncaught errors originating from your application it will automatically fail the current test.

        This behavior is configurable, and you can choose to turn this off by listening to the \`uncaught:exception\` event.

        https://on.cypress.io/uncaught-exception-from-application
              at renderKatalog (http://localhost:3000/:121:12)
              at muat (http://localhost:3000/:191:9)
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan sampai akhir pesan kegagalan.' },
      ),
      p(
        "Kegagalan kedua tidak datang dari assertion. Dengan jawaban 500, Kedai Buku memanggil `buku.filter` pada objek error, lalu melempar TypeError di baris 121, temuan yang sama dengan sub-bab 4.5. Di Playwright, test di sub-bab 4.5 harus mengumpulkan error itu sendiri lewat `page.on('pageerror')`, dan tanpa itu test hanya gagal karena footer versi tidak pernah terisi. Cypress langsung menggagalkan test begitu aplikasi melempar error yang tidak ditangkap, dan pesannya menunjuk baris aplikasinya.",
      ),
      p(
        'Temuan itu sudah dilaporkan, dan perbaikannya bukan urusan test. Cypress tidak punya padanan `test.fail`, jadi test ini ditandai `it.skip` dengan komentar nomor temuannya, cara yang paling dekat untuk tetap menyimpan test itu tanpa membuat suite merah.',
      ),
      code(
        'ts',
        `
        describe('katalog dengan jawaban palsu', () => {
          it('katalog kosong tampil tanpa buku', () => {
            cy.intercept('GET', '/api/buku', { body: [] });
            cy.visit('/');

            cy.get('#katalog li').should('have.length', 0);
          });

          // Temuan sub-bab 4.5: halaman melempar TypeError dan footer versi tidak pernah terisi.
          it.skip('katalog yang gagal dimuat tidak merusak halaman', () => {
            cy.intercept('GET', '/api/buku', { statusCode: 500, body: { error: 'Terjadi kesalahan di server' } });
            cy.visit('/');

            cy.get('#versi').should('not.be.empty');
          });
        });
        `,
        { filename: 'cypress/e2e/mock.cy.ts' },
      ),
      code(
        'text',
        `
          Running:  mock.cy.ts                                                                      (1 of 1)


          katalog dengan jawaban palsu
            ✓ katalog kosong tampil tanpa buku (145ms)
            - katalog yang gagal dimuat tidak merusak halaman


          1 passing (185ms)
          1 pending
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),

      h2('3. Menguji API dengan cy.request'),
      code(
        'ts',
        `
        describe('API Kedai Buku', () => {
          it('setiap buku punya harga positif', () => {
            cy.request('/api/buku').then((res) => {
              expect(res.status).to.equal(200);
              for (const buku of res.body) {
                expect(buku.harga, buku.judul).to.be.greaterThan(0);
              }
            });
          });

          it('pesanan tanpa token ditolak', () => {
            cy.request({
              method: 'POST',
              url: '/api/pesanan',
              body: { item: [{ bukuId: 1, jumlah: 1 }] },
            })
              .its('status')
              .should('equal', 401);
          });
        });
        `,
        { filename: 'cypress/e2e/api.cy.ts' },
      ),
      code(
        'text',
        `
          Running:  api.cy.ts                                                                       (1 of 1)


          API Kedai Buku
            ✓ setiap buku punya harga positif (53ms)
            1) pesanan tanpa token ditolak


          1 passing (223ms)
          1 failing

          1) API Kedai Buku
               pesanan tanpa token ditolak:
             CypressError: \`cy.request()\` failed on:

        http://localhost:3000/api/pesanan

        The response we received from your web server was:

          > 401: Unauthorized

        This was considered a failure because the status code was not \`2xx\` or \`3xx\`.

        If you do not want status codes to cause failures pass the option: \`failOnStatusCode: false\`
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan awal pesan kegagalan.' },
      ),
      p(
        'Test kedua memeriksa bahwa pesanan tanpa token ditolak 401, dan servernya memang menolak dengan 401. Yang gagal adalah `cy.request` sendiri, karena secara bawaan status selain 2xx dan 3xx dianggap kegagalan. Pesannya sudah menyebut obatnya. Fixture `request` Playwright tidak berperilaku begitu, ia mengembalikan jawaban apa pun statusnya, dan test-mu yang memeriksanya.',
      ),
      code(
        'ts',
        `
        describe('API Kedai Buku', () => {
          it('setiap buku punya harga positif', () => {
            cy.request('/api/buku').then((res) => {
              expect(res.status).to.equal(200);
              for (const buku of res.body) {
                expect(buku.harga, buku.judul).to.be.greaterThan(0);
              }
            });
          });

          it('pesanan tanpa token ditolak', () => {
            cy.request({
              method: 'POST',
              url: '/api/pesanan',
              body: { item: [{ bukuId: 1, jumlah: 1 }] },
              failOnStatusCode: false,
            })
              .its('status')
              .should('equal', 401);
          });
        });
        `,
        { filename: 'cypress/e2e/api.cy.ts' },
      ),
      code(
        'text',
        `
        $ npx tsc -p cypress --noEmit
        $ npx cypress run --spec cypress/e2e/api.cy.ts

        ================================================================================

          (Run Starting)

          ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
          │ Cypress:        16.1.1                                                                         │
          │ Browser:        Chrome 155 (headless)                                                          │
          │ Node Version:   v24.21.0 (/usr/local/bin/node)                                                 │
          │ Specs:          1 found (api.cy.ts)                                                            │
          │ Searched:       cypress/e2e/api.cy.ts                                                          │
          └────────────────────────────────────────────────────────────────────────────────────────────────┘


        ────────────────────────────────────────────────────────────────────────────────────────────────────

          Running:  api.cy.ts                                                                       (1 of 1)


          API Kedai Buku
            ✓ setiap buku punya harga positif (53ms)
            ✓ pesanan tanpa token ditolak (20ms)


          2 passing (102ms)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),

      h2('Rangkuman'),
      ul(
        'Query dan assertion sesudahnya diulang sampai lulus atau 4 detik habis, sedangkan callback `.then` dijalankan sekali.',
        '`expect` di dalam callback `.should` ikut diulang, berbeda dari `expect` di dalam `.then`.',
        '`cy.intercept` memperlambat, mengamati, atau memalsukan jawaban, seperti `page.route` di Playwright.',
        'Cypress menggagalkan test saat aplikasi melempar error yang tidak ditangkap.',
        '`cy.request` gagal untuk status 4xx dan 5xx kecuali diberi `failOnStatusCode: false`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        "Suite Cypress sebuah tim lulus di laptop semua orang, tetapi gagal sesekali di server CI dengan `expected '' to match`. Retry di CI menutupi sebagian besar kegagalannya, dan laporan flaky dibiarkan menumpuk.",
      ),
      p(
        'Penyebabnya bentuk test kedua di bagian 1. Di laptop, footer sudah terisi saat `.then` membacanya. Di CI yang lebih lambat, belum. Penulis bab ini memaksa keadaan lambat itu dengan menahan `/api/versi` setengah detik, dan kegagalan yang tadinya acak menjadi pasti, cara yang sama dengan `--repeat-each` di sub-bab 5.1 untuk mengubah "kadang gagal" menjadi bukti. Begitu semua assertion yang membaca halaman dipindah ke `.should`, kegagalan itu hilang tanpa retry.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AssertionError: expected '' to match`",
            '`expect` di dalam `.then` membaca halaman sebelum isinya datang',
            'Pindahkan ke `.should`',
          ],
          [
            '`The following error originated from your application code, not from Cypress`',
            'Aplikasi melempar error yang tidak ditangkap',
            'Laporkan sebagai bug. Mematikannya lewat `uncaught:exception` hanya kalau error itu memang di luar yang diuji',
          ],
          [
            '`cy.request() failed on` dengan `401: Unauthorized`',
            'Status selain 2xx dan 3xx dianggap gagal secara bawaan',
            'Tambahkan `failOnStatusCode: false` kalau status itu memang yang diharapkan',
          ],
          [
            '`Timed out retrying after 4000ms`',
            'Query atau assertion tidak pernah lulus dalam batas waktu',
            'Baca selisihnya dulu, baru pertimbangkan `timeout` yang lebih panjang',
          ],
        ],
      ),
      p(
        'Baris kedua menggoda untuk dimatikan, karena Cypress sendiri menyebut perilaku itu bisa diatur. Dari sisi QA, error yang tidak ditangkap di aplikasi adalah temuan. Mematikannya untuk seluruh suite sama dengan menutup mata terhadap jenis bug yang paling mudah ditemukan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh `expect` di dalam `.then`',
            'Mirip kode JavaScript biasa',
            'Assertion-nya hanya dicoba sekali dan gagal di mesin yang lambat',
          ],
          [
            'Menambah `cy.wait(2000)` sebelum memeriksa',
            'Kegagalannya hilang',
            'Suite melambat dan tetap gagal kalau server lebih lambat dari 2 detik, seperti jeda tetap di sub-bab 2.5',
          ],
          [
            'Menaruh aksi seperti `.click()` di tengah rantai query',
            'Satu rantai terlihat rapi',
            'Dokumentasi Cypress menyebut aksi sebaiknya di akhir rantai, karena aksi tidak diulang',
          ],
          [
            'Mematikan pemeriksaan error aplikasi untuk seluruh suite',
            'Test berhenti gagal karena hal di luar test',
            'Bug sungguhan di aplikasi ikut tersembunyi',
          ],
        ],
      ),
      p(
        "Kesalahan kedua sangat umum di suite Cypress lama. `cy.wait` dengan angka adalah jeda tetap, sama buruknya dengan `waitForTimeout` di Playwright. `cy.wait` yang berguna menerima alias intercept, misalnya `cy.wait('@pesanan')`, dan menunggu permintaan itu benar-benar terjadi.",
      ),
      references(
        {
          label: 'Retry-ability',
          href: 'https://docs.cypress.io/app/core-concepts/retry-ability',
          source: 'Cypress',
          note: 'Query yang diulang, then yang tidak, dan aksi di akhir rantai.',
        },
        {
          label: 'intercept',
          href: 'https://docs.cypress.io/api/commands/intercept',
          source: 'Cypress',
          note: 'Memalsukan dan memperlambat jawaban jaringan.',
        },
        {
          label: 'request',
          href: 'https://docs.cypress.io/api/commands/request',
          source: 'Cypress',
          note: 'Permintaan HTTP langsung dan failOnStatusCode.',
        },
        {
          label: 'Catalog of Events',
          href: 'https://docs.cypress.io/api/cypress-api/catalog-of-events',
          source: 'Cypress',
          note: 'Event `uncaught:exception` untuk error dari aplikasi.',
        },
      ),
    ],
  ),
  written(
    'perbandingan-playwright-cypress',
    'Playwright dan Cypress Berdampingan',
    9,
    'Membandingkan dua tool dari hasil yang sudah dijalankan di Kedai Buku, mulai dari pesan kegagalan bug B1, cara menyimpan bug yang ditunda, sampai browser, paralelisme, dan bukti kegagalan, dengan setiap baris bersumber dari rekaman atau dokumentasi resmi.',
    [
      p(
        'Perbandingan Playwright dan Cypress di internet sering berupa daftar fitur yang ditulis untuk versi lama, atau opini dari pihak yang punya kepentingan. Sub-bab ini memakai cara yang lain. Setiap baris perbandingan berasal dari sesuatu yang sudah kamu jalankan sendiri di Kedai Buku, atau dari dokumentasi resmi masing-masing tool.',
      ),
      p(
        'Bayangkan membandingkan dua merek timbangan untuk toko. Mencoba keduanya dengan beban yang sama, satu kilogram beras yang sama, lebih jujur daripada membaca brosur. Batas analoginya, timbangan diuji dengan satu jenis beban, sedangkan tool test dipakai untuk aplikasi yang sangat berbeda-beda, jadi hasil di Kedai Buku belum tentu berlaku untuk aplikasi dengan banyak tab atau banyak domain.',
      ),

      terms(
        {
          term: 'it.skip',
          meaning:
            'Penanda Mocha untuk melewati sebuah test, dibaca "it skip". Test-nya tidak dijalankan dan dilaporkan sebagai pending. Di Cypress, inilah cara paling dekat untuk menyimpan test bug yang ditunda.',
        },
        {
          term: 'pending',
          meaning:
            'Status test yang dilewati di laporan Cypress, dibaca "pen-ding". Ia tidak membuat suite merah, sehingga mudah terlupakan.',
        },
        {
          term: 'Cypress Cloud',
          meaning:
            'Layanan milik Cypress untuk merekam hasil putaran, memutar ulang test, dan membagi spec ke beberapa mesin, dibaca "sai-pres klaud". Dokumentasi paralelisasi Cypress mengaitkannya dengan putaran yang direkam.',
        },
      ),

      h2('1. Bug yang sama, dua pesan'),
      p('Bug B1 di Kedai Buku 1.4.2, seperti dilaporkan Playwright di sub-bab 2.8.'),
      code(
        'text',
        `
          1) [chromium] › tests/daftar.spec.ts:21:1 › umur 17 boleh mendaftar ──────────────────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('#pesan-daftar')
            Expected: "Akun rina1791949197048@contoh.id berhasil dibuat"
            Received: "Data tidak valid. umur harus 17 sampai 100 tahun"
            Timeout:  5000ms
        `,
        { caption: 'Playwright 1.64.0, Kedai Buku 1.4.2.' },
      ),
      p('Bug yang sama, seperti dilaporkan Cypress di sub-bab 6.3.'),
      code(
        'text',
        `
          1) pendaftaran
               umur 17 boleh mendaftar:

              Timed out retrying after 4000ms
              + expected - actual

              -'Data tidak valid. umur harus 17 sampai 100 tahun'
              +'Akun rina1791972570411@contoh.id berhasil dibuat'
        `,
        { caption: 'Cypress 16.1.1, Kedai Buku 1.4.2.' },
      ),
      p(
        'Isinya sama, hanya bentuknya berbeda. Playwright menyebut locator, Expected, Received, dan batas waktu 5 detik. Cypress menyebut batas waktu 4 detik dan selisih teks, dengan teks yang diterima di baris minus. Keduanya cukup untuk menulis laporan bug yang baik, karena keduanya memuat teks yang diharapkan requirement dan teks yang sebenarnya muncul.',
      ),

      h2('2. Bug yang ditunda'),
      p(
        'Di bab 3 dan 4, bug yang sengaja belum diperbaiki ditandai `test.fail` dengan nomornya. Cypress memakai Mocha, dan Mocha tidak punya padanannya.',
      ),
      code(
        'ts',
        `
        it.fail('pesan gagal masuk sama untuk email dan password yang salah', () => {
          cy.visit('/');
        });
        `,
        {
          filename: 'cypress/e2e/coba-fail.cy.ts',
          caption: 'Percobaan, dihapus lagi setelah diperiksa.',
        },
      ),
      code(
        'bash',
        `
        $ npx tsc -p cypress --noEmit
        cypress/e2e/coba-fail.cy.ts(1,4): error TS2339: Property 'fail' does not exist on type 'TestFunction'.
        [exit 2]
        `,
        { caption: 'Baris `[exit 2]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Pilihan yang tersisa di Cypress adalah `it.skip`, seperti test temuan 4.5 di sub-bab 6.4. Perbedaannya penting saat bug-nya akhirnya diperbaiki. Test `test.fail` di Playwright yang tiba-tiba lulus dilaporkan sebagai kegagalan, sehingga seseorang pasti melihatnya dan menghapus penandanya.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('versi bisa dibaca', async ({ request }) => {
          test.fail(true, 'B99, belum diperbaiki');
          const res = await request.get('/api/versi');
          expect(res.status()).toBe(200);
        });
        `,
        {
          filename: 'tests/coba-fail.spec.ts',
          caption:
            'Percobaan di proyek uji-kedai. Nomor B99 sengaja dibuat-buat, karena test ini memeriksa sesuatu yang sudah benar.',
        },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/coba-fail.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/coba-fail.spec.ts:3:1 › versi bisa dibaca (36ms)


          1) [chromium] › tests/coba-fail.spec.ts:3:1 › versi bisa dibaca ──────────────────────────────────

            Expected to fail, but passed.
        `,
        { caption: 'Kedai Buku 1.5.1 dari webServer. Potongan sampai pesan kegagalan.' },
      ),
      p(
        'Test itu lulus, tetapi Playwright melaporkannya gagal dengan `Expected to fail, but passed.` Di Cypress, test yang ditandai `it.skip` tetap pending selamanya, apa pun yang terjadi pada bug-nya, karena test itu tidak pernah dijalankan.',
      ),

      h2('3. Tabel perbandingan'),
      table(
        ['Aspek', 'Playwright 1.64', 'Cypress 16.1', 'Sumber'],
        [
          ['Tempat kode test berjalan', 'Node', 'Di dalam browser', 'Sub-bab 6.2'],
          [
            'Menunggu halaman',
            '`await` dan web-first assertion',
            'Antrean command dan retry-ability',
            'Sub-bab 2.5 dan 6.4',
          ],
          [
            'Browser',
            'Chromium, Firefox, WebKit, serta Chrome dan Edge',
            'Keluarga Chrome, Firefox, Edge, Electron yang deprecated, WebKit eksperimental',
            'Dokumentasi Browsers dan Launching Browsers',
          ],
          [
            'Lebih dari satu browser dalam satu test',
            'Bisa',
            'Tidak, tab ganda lewat plugin',
            'Dokumentasi Trade-offs Cypress',
          ],
          [
            'Paralel di satu mesin',
            'Worker bawaan',
            'Spec berjalan satu per satu',
            'Sub-bab 5.3 dan rekaman 6.3',
          ],
          [
            'Paralel di beberapa mesin',
            'Sharding bawaan',
            'Untuk putaran yang direkam di Cypress Cloud',
            'Dokumentasi masing-masing',
          ],
          [
            'Bug yang ditunda',
            '`test.fail`, berubah merah saat bug diperbaiki',
            '`it.skip`, pending selamanya',
            'Bagian 2',
          ],
          [
            'Login dengan sessionStorage',
            'storageState tidak menyimpannya',
            '`cy.session` menyimpannya',
            'Sub-bab 3.5 dan 6.3',
          ],
          [
            'Error yang tidak ditangkap di aplikasi',
            'Dikumpulkan sendiri lewat `pageerror`',
            'Test langsung gagal',
            'Sub-bab 4.5 dan 6.4',
          ],
          [
            'Permintaan API berstatus 4xx',
            'Dikembalikan apa adanya',
            'Gagal kecuali `failOnStatusCode: false`',
            'Sub-bab 4.2 dan 6.4',
          ],
          [
            'Bukti kegagalan',
            'Trace, screenshot, laporan HTML',
            'Screenshot otomatis, command log di mode interaktif',
            'Sub-bab 2.7 dan 6.3',
          ],
          [
            'Exit code saat ada test gagal',
            '1',
            'Jumlah test yang gagal, kecuali `--posix-exit-codes`',
            'Rekaman bab 5 dan 6, dokumentasi CLI Cypress',
          ],
        ],
      ),
      p(
        'Baris paralel di satu mesin terlihat di setiap rekaman Cypress bab ini, `Running: daftar.cy.ts (1 of 3)` lalu `(2 of 3)`, satu spec setelah yang lain. Playwright di bab 5 sengaja dibatasi satu worker di CI karena data bersama, tetapi pilihan itu milikmu, bukan batasan tool-nya.',
      ),

      h2('Rangkuman'),
      ul(
        'Kedua tool menangkap bug B1 dengan pesan yang sama-sama cukup untuk laporan bug, dalam bentuk yang berbeda.',
        'Cypress tidak punya `test.fail`, dan `it.skip` tidak pernah memberi tahu saat bug-nya diperbaiki.',
        'Playwright menjalankan kode test di Node dan bisa membuka beberapa browser, Cypress menjalankannya di dalam satu browser.',
        'Paralel di satu mesin adalah bawaan Playwright, sedangkan paralel Cypress terkait putaran yang direkam di Cypress Cloud.',
        'Perbandingan yang jujur dibuat dari rekaman dan dokumentasi resmi, bukan dari daftar fitur yang beredar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebuah tim punya delapan test Cypress bertanda `it.skip` dengan komentar nomor bug. Enam bulan kemudian, seorang tester baru menelusuri daftar bug terbuka dan mendapati tiga di antaranya sudah lama diperbaiki. Ketiga test itu masih pending, tidak pernah dijalankan lagi, dan suite tidak pernah memberi tanda apa pun.',
      ),
      p(
        'Tim itu lalu membuat kebiasaan yang menutup celahnya. Setiap kali sebuah bug ditutup, test dengan nomor bug itu dicari dan `it.skip`-nya dihapus, lalu suite dijalankan. Pencarian teks sederhana, misalnya `grep -rn "B4" cypress/e2e`, cukup untuk menemukannya. Pelajarannya, alat yang berbeda memindahkan tanggung jawab ke tempat yang berbeda. Yang di Playwright dikerjakan tool, di Cypress harus dikerjakan proses tim.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'fail' does not exist on type 'TestFunction'`",
            'Mocha di Cypress tidak punya `it.fail`',
            'Pakai `it.skip` dengan nomor bug, dan catat di laporan',
          ],
          [
            '`Expected to fail, but passed.`',
            'Bug yang ditandai `test.fail` di Playwright sudah diperbaiki',
            'Hapus `test.fail`, lalu tutup laporan bug-nya',
          ],
          [
            'Hasil Cypress dan Playwright berbeda untuk requirement yang sama',
            'Salah satu test memeriksa hal yang lain, atau berjalan di versi aplikasi yang lain',
            'Bandingkan isi assertion dan periksa `/api/versi` di kedua putaran',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah kegunaan terbesar memiliki dua suite untuk aplikasi yang sama, walaupun jarang terjadi di tim nyata. Kalau dua tool tidak sepakat, salah satu test punya harapan yang keliru, dan menemukan yang mana adalah pekerjaan QA.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih tool dari artikel perbandingan',
            'Artikelnya terlihat lengkap',
            'Banyak artikel ditulis untuk versi lama, misalnya sebelum Electron menjadi deprecated',
          ],
          [
            'Menyimpulkan satu tool lebih cepat dari durasi satu putaran',
            'Angkanya nyata',
            'Jumlah test, worker, dan isi test di dua suite tidak sama',
          ],
          [
            'Menulis ulang suite yang sudah berjalan ke tool lain',
            'Tool barunya lebih modern',
            'Waktu yang sama bisa dipakai menambah test untuk requirement yang belum diuji',
          ],
        ],
      ),
      p(
        'Kesalahan kedua mudah terjadi di bab ini. Tiga spec Cypress di sub-bab 6.3 selesai dalam 3 detik, sedangkan suite Playwright di sub-bab 5.5 butuh sekitar 33 detik. Tetapi yang pertama berisi 7 test dan yang kedua 52 test dengan isi yang berbeda, termasuk test yang sengaja menunggu sampai batas waktu. Angka itu tidak membandingkan tool-nya.',
      ),
      references(
        {
          label: 'Trade-offs',
          href: 'https://docs.cypress.io/app/references/trade-offs',
          source: 'Cypress',
          note: 'Satu browser dalam satu waktu dan plugin untuk tab ganda.',
        },
        {
          label: 'Parallelization',
          href: 'https://docs.cypress.io/cloud/features/smart-orchestration/parallelization',
          source: 'Cypress',
          note: 'Paralel lintas mesin untuk putaran yang direkam.',
        },
        {
          label: 'Command Line',
          href: 'https://docs.cypress.io/app/references/command-line',
          source: 'Cypress',
          note: 'Exit code bawaan dan --posix-exit-codes.',
        },
        {
          label: 'Browsers',
          href: 'https://playwright.dev/docs/browsers',
          source: 'Playwright',
          note: 'Browser yang didukung Playwright.',
        },
        {
          label: 'Sharding',
          href: 'https://playwright.dev/docs/test-sharding',
          source: 'Playwright',
          note: 'Membagi suite ke beberapa mesin.',
        },
      ),
    ],
  ),
  written(
    'praktik-memindahkan-test',
    'Praktik: Memindahkan Test dan Memilih Alat',
    18,
    'Memindahkan dua test kode diskon dari Playwright ke Cypress dengan modul bantu, cy.session, dan pembatalan pesanan, membuktikan keduanya merah di 1.4.2 dan hijau di 1.5.1, lalu menyusun alasan memilih salah satu tool.',
    [
      p(
        'Pekerjaan pertama tester yang pindah tim sering kali bukan menulis suite baru, melainkan memindahkan test dari satu tool ke tool lain, atau menambah test ke suite yang ditulis orang lain dengan tool yang belum dikenalnya. Praktik ini melatih keduanya dengan test yang sudah kamu kenal, dua test kode diskon dari sub-bab 3.4, yang menangkap bug K-04 dan K-07 di Kedai Buku 1.4.2.',
      ),
      p(
        'Test diskon butuh semua hal yang paling berbeda di Cypress. Login yang disimpan di sessionStorage, keranjang yang diisi lewat halaman, dan pesanan yang harus dibatalkan supaya stok tidak habis di putaran berikutnya, persoalan yang di Playwright diselesaikan fixture `kedai` dari sub-bab 3.6.',
      ),

      terms(
        {
          term: 'modul bantu',
          meaning:
            'File TypeScript biasa berisi fungsi yang dipakai beberapa spec, di sini `cypress/kedai.ts`. Perannya mirip Page Object `KedaiBuku` di Playwright, tetapi isinya fungsi yang mengantrekan command, bukan class.',
        },
        {
          term: 'afterEach',
          meaning:
            'Hook Mocha yang berjalan setelah setiap test, termasuk test yang gagal, dibaca "af-ter ich". Dokumentasi Cypress menyebut membersihkan keadaan di hook ini sebagai anti-pola, dan praktik ini menjelaskan kenapa tetap memakainya.',
        },
      ),

      h2('1. Modul bantu'),
      code(
        'ts',
        `
        import type { Interception } from 'cypress/types/net-stubbing';

        export function masukSebagaiAyu() {
          cy.session('ayu', () => {
            cy.visit('/');
            cy.contains('section', 'Masuk').within(() => {
              cy.contains('label', 'Email').find('input').type('ayu@contoh.id');
              cy.contains('label', 'Password').find('input').type('rahasia123');
              cy.contains('button', 'Masuk').click();
            });
            cy.get('#pesan-masuk').should('have.text', 'Masuk sebagai Ayu');
          });
        }

        export function tambah(judul: string, jumlah = 1) {
          cy.contains('#katalog li', judul).contains('button', 'Tambah').click();
          if (jumlah > 1) {
            cy.contains('#isi-keranjang tr', judul).find('input').clear().type(String(jumlah));
          }
        }

        export function pesan(kodeDiskon: string) {
          cy.get('#kode-diskon').type(kodeDiskon);
          // B12: "Pesan sekarang" is still a div, not a button.
          cy.contains('Pesan sekarang').click();
        }

        export function batalkanPesananBaru() {
          cy.get<Interception[]>('@pesanan.all').each((panggilan: Interception) => {
            const jawaban = panggilan.response;
            if (jawaban?.statusCode !== 201) return;
            cy.window()
              .its('sessionStorage')
              .invoke('getItem', 'token')
              .then((token) => {
                cy.request({
                  method: 'PATCH',
                  url: \`/api/pesanan/\${jawaban.body.id}/status\`,
                  headers: { Authorization: \`Bearer \${token}\` },
                  body: { status: 'dibatalkan' },
                });
              });
          });
        }
        `,
        { filename: 'cypress/kedai.ts' },
      ),
      p(
        '`masukSebagaiAyu` sama dengan sub-bab 6.3. `tambah` mengklik tombol Tambah di baris buku, lalu mengisi jumlah di baris keranjang kalau lebih dari satu. `pesan` mengetik kode diskon lalu mengklik Pesan sekarang, yang masih berupa `div` karena bug B12, seperti komentar di Page Object Playwright. `batalkanPesananBaru` membaca semua permintaan yang ditangkap alias `pesanan`, dan untuk setiap jawaban 201 mengirim `PATCH` pembatalan dengan token dari sessionStorage.',
      ),
      p(
        'Tipe `Interception` diimpor dari Cypress supaya tidak ada `any`. Jawaban disimpan dulu ke konstanta `jawaban`. Penulis sempat memakai `panggilan.response` langsung di dalam `.then`, dan `tsc` menolaknya dengan TS18048, karena pemeriksaan `?.` di luar callback tidak dibawa masuk ke dalamnya. Dengan konstanta, TypeScript tahu nilainya tidak berubah.',
      ),

      h2('2. Spec diskon'),
      code(
        'ts',
        `
        import { batalkanPesananBaru, masukSebagaiAyu, pesan, tambah } from '../kedai';

        describe('kode diskon', () => {
          beforeEach(() => {
            masukSebagaiAyu();
            cy.intercept('POST', '/api/pesanan').as('pesanan');
            cy.visit('/');
          });

          afterEach(() => {
            batalkanPesananBaru();
          });

          it('potongan HEMAT10 paling banyak Rp25.000', () => {
            tambah('Belajar SQL dari Nol', 3);
            pesan('HEMAT10');

            cy.get('#pesan-pesanan').should(
              'contain.text',
              'Subtotal Rp255.000, potongan Rp25.000, ongkir Rp0, total Rp230.000',
            );
          });

          it('kode diskon tidak membedakan huruf besar dan kecil', () => {
            tambah('Dasar Pengujian Perangkat Lunak');
            pesan('hemat10');

            cy.get('#pesan-pesanan').should(
              'contain.text',
              'Subtotal Rp120.000, potongan Rp12.000, ongkir Rp15.000, total Rp123.000',
            );
          });
        });
        `,
        { filename: 'cypress/e2e/diskon.cy.ts' },
      ),
      p(
        'Urutan di `beforeEach` penting. Sesi dipulihkan dulu, lalu intercept dipasang, baru halaman dibuka, supaya token sudah ada saat script Kedai Buku membacanya dan permintaan pesanan sudah diawasi sejak awal. Harapan di kedua test adalah angka dari requirement, sama persis dengan test Playwright-nya.',
      ),

      h2('3. Di Kedai Buku 1.4.2'),
      code(
        'bash',
        `
        $ curl -s localhost:3000/api/versi; echo
        {"versi":"1.4.2"}
        `,
      ),
      code(
        'text',
        `
          Running:  diskon.cy.ts                                                                    (1 of 1)


          kode diskon
            1) potongan HEMAT10 paling banyak Rp25.000
            2) kode diskon tidak membedakan huruf besar dan kecil


          0 passing (10s)
          2 failing

          1) kode diskon
               potongan HEMAT10 paling banyak Rp25.000:

              Timed out retrying after 4000ms
              + expected - actual

              -'Pesanan #2 dibuat. Subtotal Rp255.000, potongan Rp25.500, ongkir Rp0, total Rp229.500'
              +'Subtotal Rp255.000, potongan Rp25.000, ongkir Rp0, total Rp230.000'

              at Context.eval (webpack://uji-cypress/./cypress/e2e/diskon.cy.ts:18:29)

          2) kode diskon
               kode diskon tidak membedakan huruf besar dan kecil:

              Timed out retrying after 4000ms
              + expected - actual

              -'Kode diskon tidak dikenal'
              +'Subtotal Rp120.000, potongan Rp12.000, ongkir Rp15.000, total Rp123.000'

              at Context.eval (webpack://uji-cypress/./cypress/e2e/diskon.cy.ts:28:29)
        `,
        { caption: 'Kedai Buku 1.4.2. Potongan dari baris Running sampai kegagalan kedua.' },
      ),
      code(
        'bash',
        `
        $ curl -s localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":10},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":2},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
        { caption: 'Setelah putaran yang gagal.' },
      ),
      p(
        'Kedua bug tertangkap. K-04, potongan Rp25.500 tidak dibatasi menjadi Rp25.000. K-07, `hemat10` ditolak sebagai kode tidak dikenal. Pesanan #2 dari test pertama tetap dibuat, dan stok Belajar SQL dari Nol kembali 5 setelah putaran, karena `afterEach` berjalan walaupun test-nya gagal. Exit code-nya 2, jumlah test yang gagal.',
      ),

      h2('4. Di Kedai Buku 1.5.1'),
      code(
        'bash',
        `
        $ curl -s localhost:3000/api/versi; echo
        {"versi":"1.5.1"}
        `,
      ),
      code(
        'text',
        `
          Running:  diskon.cy.ts                                                                    (1 of 1)


          kode diskon
            ✓ potongan HEMAT10 paling banyak Rp25.000 (1164ms)
            ✓ kode diskon tidak membedakan huruf besar dan kecil (399ms)


          2 passing (2s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),
      p('Lalu seluruh suite Cypress yang kamu tulis di bab ini.'),
      code(
        'text',
        `
          (Run Finished)


               Spec                                              Tests  Passing  Failing  Pending  Skipped
          ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
          │ ✔  api.cy.ts                                107ms        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  arsitektur.cy.ts                         281ms        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  daftar.cy.ts                             00:01        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  diskon.cy.ts                             00:01        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  katalog.cy.ts                            385ms        2        2        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  masuk.cy.ts                              00:01        3        3        -        -        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  mock.cy.ts                               142ms        2        1        -        1        - │
          ├────────────────────────────────────────────────────────────────────────────────────────────────┤
          │ ✔  retry.cy.ts                              00:01        2        2        -        -        - │
          └────────────────────────────────────────────────────────────────────────────────────────────────┘
            ✔  All specs passed!                        00:06       17       16        -        1        -
        `,
        { caption: 'Kedai Buku 1.5.1, `npx cypress run` tanpa pilihan spec.' },
      ),
      code(
        'bash',
        `
        $ curl -s localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":10},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":2},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
      ),
      code(
        'bash',
        `
        $ find cypress -type f | sort
        cypress/e2e/api.cy.ts
        cypress/e2e/arsitektur.cy.ts
        cypress/e2e/daftar.cy.ts
        cypress/e2e/diskon.cy.ts
        cypress/e2e/katalog.cy.ts
        cypress/e2e/masuk.cy.ts
        cypress/e2e/mock.cy.ts
        cypress/e2e/retry.cy.ts
        cypress/kedai.ts
        cypress/tsconfig.json
        `,
      ),
      p(
        'Tujuh belas test, enam belas lulus dan satu pending, yaitu temuan 4.5 yang ditandai `it.skip`. Stok kembali seperti awal. Delapan spec dan satu modul bantu, ditambah tsconfig, adalah seluruh proyek `uji-cypress`.',
      ),

      h2('5. Kapan memilih yang mana'),
      p(
        'Pilihan tool jarang ada di tangan tester baru, karena biasanya tim sudah punya suite. Kalau pilihan itu sempat dibicarakan, pertimbangan berikut berasal dari perbedaan yang sudah kamu buktikan sendiri di bab ini.',
      ),
      table(
        ['Keadaan tim', 'Condong ke', 'Alasan dari bab ini'],
        [
          [
            'Sudah punya suite Cypress yang berjalan baik',
            'Cypress',
            'Menulis ulang memakan waktu yang bisa dipakai untuk test baru',
          ],
          [
            'Perlu WebKit atau beberapa tab dalam satu test',
            'Playwright',
            'Cypress mendukung WebKit secara eksperimental dan satu browser dalam satu waktu',
          ],
          [
            'Suite besar yang harus cepat di satu mesin CI',
            'Playwright',
            'Worker paralel bawaan, sedangkan spec Cypress berjalan satu per satu',
          ],
          [
            'Login aplikasi disimpan di sessionStorage',
            'Cypress lebih ringkas',
            '`cy.session` menyimpannya, Playwright perlu `addInitScript`',
          ],
          [
            'Bug yang ditunda harus terpantau otomatis',
            'Playwright',
            '`test.fail` memberi tahu saat bug diperbaiki',
          ],
          [
            'Tim ingin melihat langkah test secara interaktif saat menulisnya',
            'Keduanya',
            'Mode interaktif Cypress dan UI mode Playwright, keduanya di luar rekaman bab ini',
          ],
        ],
      ),
      p(
        'Yang terbawa dari satu tool ke tool lain jauh lebih banyak daripada yang berbeda. Harapan diambil dari requirement, elemen dicari lewat teks yang dilihat pengguna, setiap test berdiri sendiri, tidak ada jeda tetap, dan data yang dibuat test dibereskan. Seorang tester yang menguasai kebiasaan itu di satu tool akan cepat produktif di tool yang lain.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          ['6.1 Memasang', 'Proyek `uji-cypress`, `defaultBrowser`, dan `tsc` sebelum menjalankan'],
          ['6.2 Arsitektur', 'Fungsi modul bantu yang hanya mengantrekan command'],
          ['6.3 Test Kedai Buku', '`cy.contains`, `within`, dan `cy.session` untuk Ayu'],
          [
            '6.4 Retry-ability',
            '`cy.intercept` dengan alias, `.should` untuk teks pesanan, dan `cy.request` untuk pembatalan',
          ],
          [
            '6.5 Perbandingan',
            'Exit code yang sama dengan jumlah test gagal, dan `it.skip` untuk temuan 4.5',
          ],
        ],
      ),
      checklist(
        'qa-automation/cypress/praktik',
        'Checklist praktik 6.6',
        '`npx tsc -p cypress --noEmit` bersih, tanpa `any` di `cypress/kedai.ts`',
        'Di Kedai Buku 1.4.2, kedua test diskon gagal dengan potongan Rp25.500 dan kode tidak dikenal',
        'Stok Belajar SQL dari Nol tetap 5 setelah putaran yang gagal',
        'Di Kedai Buku 1.5.1, seluruh suite lulus dengan satu test pending',
        'Kamu bisa menyebut tiga perbedaan Playwright dan Cypress beserta bukti dari bab ini',
        'Latihan tambahan, pindahkan test "belanja tepat Rp150.000 gratis ongkir" ke Cypress, lalu jalankan di Kedai Buku 1.5.0 dan 1.5.1',
      ),

      h2('Rangkuman'),
      ul(
        'Memindahkan test berarti memindahkan harapannya apa adanya, lalu menyesuaikan cara mencari elemen dan menunggu.',
        'Modul bantu berisi fungsi yang mengantrekan command, padanan Page Object di Playwright.',
        'Pembatalan pesanan di `afterEach` menjaga stok tetap utuh, walaupun test-nya gagal.',
        'Kedua bug diskon tertangkap di 1.4.2 dan lulus di 1.5.1, sama seperti di Playwright.',
        'Kebiasaan test yang baik terbawa ke tool mana pun, perbedaannya ada di mekanisme.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dokumentasi best practices Cypress menyebut pembersihan di `afterEach` sebagai anti-pola. Alasannya, kalau putaran dihentikan di tengah test, misalnya halaman Cypress dimuat ulang di mode interaktif, hook itu tidak pernah berjalan, dan test berikutnya mulai dari keadaan kotor. Anjurannya, reset keadaan sebelum setiap test.',
      ),
      p(
        'Untuk Kedai Buku, anjuran itu butuh cara mereset database sebelum test, misalnya endpoint khusus test, dan Kedai Buku tidak boleh diubah karena QA Basic bergantung pada perilakunya. Jadi praktik ini memilih `afterEach`, dengan sadar dan dengan batas yang jelas. Di `cypress run`, hook itu terbukti berjalan setelah kegagalan, dan stok tetap utuh. Kalau suatu saat putaran terhenti di tengah, jalankan ulang Kedai Buku dengan `--ulang`. Di project nyata, mintalah tim pengembang menyediakan cara reset untuk lingkungan test, dan pindahkan pembersihan ke `beforeEach`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            "`Expected to find content: 'Kumpulan Cerpen Senja' within the selector: '#katalog li' but never did`",
            'Halaman dibuka sebelum sesi dipulihkan, lalu dikosongkan saat sesi dipulihkan',
            'Panggil `masukSebagaiAyu` sebelum `cy.visit`',
          ],
          [
            '`could not find a registered alias for: @pesanan`',
            "`cy.intercept(...).as('pesanan')` belum dipasang di test itu",
            'Pasang intercept di `beforeEach`, sebelum halaman dibuka',
          ],
          [
            "`'panggilan.response' is possibly 'undefined'`",
            'Pemeriksaan di luar callback tidak berlaku di dalamnya',
            'Simpan ke konstanta, lalu periksa konstanta itu',
          ],
          [
            'Stok habis di putaran kedua',
            '`afterEach` tidak berjalan, misalnya putaran dihentikan di tengah',
            'Jalankan ulang Kedai Buku dengan `--ulang`',
          ],
        ],
      ),
      p(
        'Baris pertama mengulang studi kasus sub-bab 6.3 dalam bentuk lain, dan penulis memastikannya dengan test yang sengaja memanggil `cy.visit` lebih dulu. Halaman yang sudah terbuka dikosongkan saat sesi dipulihkan, sehingga katalog tidak pernah ditemukan. Urutannya selalu sesi dulu, baru halaman.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengubah harapan test saat memindahkannya',
            'Menyesuaikan dengan tool baru',
            'Test baru tidak lagi memeriksa requirement yang sama',
          ],
          [
            'Menyalin Page Object Playwright apa adanya ke Cypress',
            'Strukturnya sudah terbukti',
            'Method `async` dengan `await` tidak cocok dengan antrean command',
          ],
          [
            'Tidak membereskan pesanan karena test-nya lulus',
            'Tidak ada yang terlihat salah',
            'Stok berkurang setiap putaran, sampai test lain gagal karena buku habis',
          ],
          [
            'Menandai test gagal dengan `it.skip` tanpa nomor bug',
            'Suite kembali hijau',
            'Tidak ada yang tahu kapan test itu boleh dijalankan lagi',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling berbahaya karena tidak terlihat. Test yang dipindahkan lalu lulus terasa seperti keberhasilan. Bandingkan teks harapan di kedua versi baris demi baris, karena harapan itulah yang membuat test berguna, bukan tool-nya.',
      ),
      references(
        {
          label: 'Best Practices',
          href: 'https://docs.cypress.io/app/core-concepts/best-practices',
          source: 'Cypress',
          note: 'Anti-pola pembersihan di after dan afterEach, dan anjuran reset sebelum test.',
        },
        {
          label: 'intercept',
          href: 'https://docs.cypress.io/api/commands/intercept',
          source: 'Cypress',
          note: 'Alias intercept dan daftar permintaan yang tertangkap.',
        },
        {
          label: 'Migrate from Playwright',
          href: 'https://docs.cypress.io/app/guides/migration/playwright-to-cypress',
          source: 'Cypress',
          note: 'Padanan konsep Playwright di Cypress.',
        },
      ),
    ],
  ),
];
