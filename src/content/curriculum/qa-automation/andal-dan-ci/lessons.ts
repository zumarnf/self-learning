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
 * QA Automation — Chapter 5, seven lessons.
 *
 * Making the suite trustworthy and running it in CI: a real flaky test caused by shared stock,
 * retries that label flakiness instead of hiding it, one worker plus a fresh Kedai Buku from
 * webServer for every run, visual comparison, a GitHub Actions workflow, reports for the team, and
 * a practice where CI rejects the 1.5.0 regression.
 *
 * Same environment as chapters 2 to 4. Every CI claim comes from the official image
 * mcr.microsoft.com/playwright:v1.64.0-noble, which the workflow runs as its job container: the
 * job's steps were replayed in that image as uid 1001 from a clean clone with CI=true. The workflow
 * itself was NOT run on GitHub's servers; actionlint 1.7.12 checked it. Transcripts are in
 * plans/kategori-qa-automation/keluaran/bab5-*.txt. Results that contradicted the first design are
 * taught as found: a baseline made on the reader's Debian machine failed in the Ubuntu 24.04 image
 * (188 vs 194 px, a different font behind system-ui), so baselines are made in the image and
 * ignoreSnapshots skips them elsewhere; actionlint does not know the inputs of checkout@v7 and
 * stays silent on a typo it catches on @v4; running webServer without cwd reproduces B17; and a
 * root kedai.db from that run slipped past a too-narrow .gitignore pattern.
 */
export const lessons: LessonDraft[] = [
  written(
    'flaky-test',
    'Flaky Test dan Penyebabnya',
    9,
    'Mengenali test yang kadang lulus kadang gagal tanpa perubahan apa pun, membuktikannya dengan --repeat-each, dan menelusuri penyebabnya ke data yang dipakai bersama oleh test yang berjalan bersamaan.',
    [
      p(
        'Seorang tester menambah test kecil yang memeriksa stok awal Atlas Nusantara lewat API. Ia menjalankannya lima kali, dan kelimanya lulus. Keesokan harinya, suite di server CI gagal di test itu dengan `Received: 0`. Ia menjalankannya lagi di komputernya, lulus. Developer menjalankannya, lulus. Tidak ada yang mengubah apa pun, tetapi test itu kadang merah.',
      ),
      p(
        'Test seperti ini disebut flaky. Ia sudah muncul beberapa kali di kategori ini, email yang sama di sub-bab 1.6, jeda satu detik di sub-bab 2.5, dan dua salinan test yang berebut stok di sub-bab 4.4. Bab ini menghadapinya langsung, karena flaky test adalah alasan nomor satu tim berhenti mempercayai suite otomatis. Bayangkan alarm asap yang kadang berbunyi tanpa asap. Setelah beberapa kali, penghuni mencabut baterainya. Batas analoginya, alarm palsu di rumah jelas palsu, sedangkan flaky test kadang benar-benar menangkap masalah, misalnya race condition di aplikasi, sehingga setiap kegagalannya tetap harus dibaca.',
      ),

      terms(
        {
          term: 'flaky test',
          meaning:
            'Test yang hasilnya berubah-ubah tanpa ada perubahan pada kode test maupun aplikasi, dibaca "flei-ki tes". Penyebabnya selalu sesuatu di luar langkah test itu sendiri, misalnya waktu, urutan, atau data yang diubah pihak lain.',
        },
        {
          term: 'shared state',
          meaning:
            'Data yang dipakai bersama beberapa test, seperti stok di database Kedai Buku, dari sub-bab 3.7. Kalau dua test yang berjalan bersamaan mengubah dan membaca data yang sama, hasilnya bergantung pada siapa yang lebih dulu.',
        },
        {
          term: 'race condition',
          meaning:
            'Keadaan saat hasil bergantung pada urutan dua kejadian yang berjalan bersamaan, dibaca "reis kondisyen". Di sini, apakah test stok membaca daftar buku sebelum atau sesudah test lain membeli Atlas.',
        },
        {
          term: '--repeat-each',
          meaning:
            'Pilihan untuk menjalankan setiap test beberapa kali dalam satu putaran, dari sub-bab 3.7. Untuk flaky test, ini cara mengubah "kadang gagal" menjadi angka yang bisa dibandingkan.',
        },
      ),

      h2('Test yang terlihat sehat'),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('stok awal Atlas Nusantara dua', async ({ request }) => {
          const res = await request.get('/api/buku');
          const buku: { id: number; stok: number }[] = await res.json();

          expect(buku.find((b) => b.id === 4)?.stok).toBe(2);
        });
        `,
        { filename: 'tests/api-stok.spec.ts' },
      ),
      p(
        'Tipe `{ id: number; stok: number }[]` ditulis hanya untuk dua property yang dipakai, dan `?.` dari sub-bab 1.4 menjaga kalau buku nomor 4 tidak ditemukan. Jalankan sendirian, lima kali.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/api-stok.spec.ts --repeat-each=5

        Running 6 tests using 2 workers

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (78ms)
          ✓  2 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (31ms)
          ✓  3 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (32ms)
          ✓  4 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (33ms)
          ✓  5 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (35ms)
          ✓  6 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (29ms)

          6 passed (1.8s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),

      h2('Membuktikan flaky-nya'),
      p(
        'Kegagalan di server CI terjadi saat test ini berjalan bersama test lain. Jalankan bersama `tests/data-api.spec.ts` dari sub-bab 4.4, yang membeli kedua Atlas lalu membatalkannya, sepuluh kali.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10 --reporter=dot

        Running 31 tests using 2 workers
        ······F·····F······F····F······

          1) [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua ───────────────────────

            Error: expect(received).toBe(expected) // Object.is equality

            Expected: 2
            Received: 0

              5 |   const buku: { id: number; stok: number }[] = await res.json();
              6 |
            > 7 |   expect(buku.find((b) => b.id === 4)?.stok).toBe(2);
                |                                              ^
              8 | });
              9 |
                at /home/kamu/uji-kedai/tests/api-stok.spec.ts:7:46

            Error Context: test-results/api-stok-stok-awal-Atlas-Nusantara-dua-chromium-repeat2/error-context.md
        `,
        { caption: 'Kedai Buku 1.5.1. Potongan sampai kegagalan pertama.' },
      ),
      code(
        'text',
        `
          4 failed
            [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua ────────────────────────
            [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua ────────────────────────
            [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 
            [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 
          27 passed (8.6s)
        [exit 1]
        `,
        { caption: 'Potongan akhir. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Empat dari tiga puluh satu test gagal. Dua di antaranya test stok, dengan `Received: 0`, karena ia membaca daftar buku tepat saat test lain sedang memegang kedua Atlas. Dua lainnya test Stok habis, ditolak 409 karena salinan lainnya sedang memegang Atlas, bentrokan yang sama dengan studi kasus sub-bab 4.4. Ulangi beberapa putaran, dan jumlah kegagalannya berubah-ubah.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10 --reporter=dot | grep 'failed\\|passed'
          4 failed
          27 passed (8.3s)
        $ npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10 --reporter=dot | grep 'failed\\|passed'
          3 failed
          28 passed (8.5s)
        $ npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10 --reporter=dot | grep 'failed\\|passed'
          4 failed
          27 passed (8.5s)
        `,
        {
          caption:
            'Kedai Buku 1.5.1. `grep` hanya menampilkan baris ringkasan, sehingga exit code Playwright tidak terlihat.',
        },
      ),
      p(
        'Empat, tiga, lalu empat di mesin penulis. Angka di komputermu akan lain, dan perubahan itulah tandanya.',
      ),
      table(
        ['Jenis penyebab', 'Contoh di kategori ini', 'Ciri saat gagal'],
        [
          [
            'Data bersama',
            'Stok Atlas dibaca saat test lain memegangnya',
            '`Received` berisi nilai yang masuk akal, tetapi milik keadaan lain',
          ],
          [
            'Data sisa putaran sebelumnya',
            'Email tetap di sub-bab 1.6',
            'Gagal di putaran kedua, lulus setelah server dijalankan ulang',
          ],
          [
            'Waktu',
            'Jeda satu detik di sub-bab 2.5',
            'Lebih sering gagal di mesin yang lebih lambat',
          ],
          [
            'Urutan test',
            'Test yang hanya lulus setelah test lain berjalan',
            'Gagal saat dijalankan sendirian atau dengan urutan lain',
          ],
          ['Lingkungan', 'Browser atau sistem operasi berbeda', 'Hanya gagal di mesin tertentu'],
        ],
      ),

      h2('Rangkuman'),
      ul(
        'Flaky test berubah hasil tanpa perubahan kode, dan penyebabnya selalu di luar langkah test itu sendiri.',
        '`--repeat-each` mengubah "kadang gagal" menjadi angka yang bisa diulang dan dibandingkan.',
        'Test yang lulus sendirian belum tentu lulus bersama test lain.',
        'Membaca nilai `Received` sering langsung menunjuk keadaan lain yang ikut campur.',
        'Flaky test tidak dihapus atau diabaikan sebelum penyebabnya ditemukan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke awal sub-bab. Tester itu sempat menyimpulkan servernya yang tidak stabil, lalu menyarankan test-nya ditandai `test.skip`. Kalau itu dilakukan, satu-satunya jejak masalah ikut hilang. Dengan `--repeat-each`, kegagalan yang tadinya seperti kebetulan menjadi pola yang bisa diulang, dan pesannya menunjuk penyebabnya. Stok Atlas bukan 2 karena ada test lain yang sedang memakainya.',
      ),
      p(
        'Penyebab itu juga mengungkap masalah di test-nya sendiri. Ia memeriksa angka stok awal, sesuatu yang tidak dijanjikan requirement mana pun, sama seperti test `6 !== 5` di sub-bab 2.1. Selama ada test lain yang memesan buku, angka itu tidak bisa dijamin di tengah putaran. Sub-bab 5.3 memperbaikinya, dan sub-bab 5.2 lebih dulu memperlihatkan apa yang dilakukan retry terhadap test seperti ini.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab yang paling mungkin', 'Langkah pertama'],
        [
          [
            'Test gagal di CI tetapi lulus di komputer sendiri',
            'Jumlah worker, kecepatan mesin, atau data berbeda',
            'Ulangi dengan `--repeat-each` dan `--workers` yang sama dengan CI',
          ],
          [
            '`Received` berisi nilai yang wajar tetapi bukan yang diharapkan',
            'Data diubah test lain yang berjalan bersamaan',
            'Cari test lain yang menulis data yang sama',
          ],
          [
            '409 atau "tinggal 0" di persiapan test',
            'Dua test berebut stok yang sama',
            'Lihat sub-bab 4.4 dan 5.3',
          ],
          [
            'Timeout yang hanya kadang terjadi',
            'Halaman kadang lambat atau jeda waktu terlalu pendek',
            'Ganti jeda dengan web-first assertion, seperti sub-bab 2.5',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering ditemui. Server CI biasanya lebih lambat dan menjalankan test dengan pengaturan lain. Langkah paling murah adalah meniru keadaannya di komputer sendiri, lalu mengulang cukup banyak kali sampai kegagalannya muncul.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan ulang pipeline sampai hijau',
            'Kali kedua biasanya lulus',
            'Masalahnya tetap ada dan muncul lagi di saat yang paling tidak tepat',
          ],
          [
            'Menandai flaky test dengan `test.skip`',
            'Suite jadi stabil',
            'Test itu tidak pernah memeriksa apa pun lagi',
          ],
          [
            'Menyalahkan server tanpa bukti',
            'Kegagalannya acak',
            'Penyebabnya sering di test sendiri, seperti data bersama',
          ],
          [
            'Menambah jeda sampai kegagalan hilang',
            'Kegagalannya hilang di komputer sendiri',
            'Suite melambat dan tetap gagal di mesin lain',
          ],
          [
            'Menguji ulang hanya sekali setelah memperbaiki',
            'Sudah lulus',
            'Flaky test juga sering lulus sekali. Ulangi dengan `--repeat-each`',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir paling licin. Perbaikan untuk flaky test hanya terbukti kalau test-nya diulang cukup banyak kali tanpa gagal. Satu kali lulus tidak membuktikan apa pun, karena test yang belum diperbaiki pun biasanya lulus.',
      ),
      callout(
        'info',
        'Flaky di aplikasi, bukan di test',
        'Tidak semua flaky test kesalahan test. Kadang aplikasinya sendiri bergantung pada urutan kejadian, misalnya dua pembeli memesan buku terakhir bersamaan dan keduanya diterima. Kalau penyebabnya ternyata di aplikasi, kegagalan acak itu adalah temuan yang dilaporkan.',
      ),
      references(
        {
          label: 'Retries',
          href: 'https://playwright.dev/docs/test-retries',
          source: 'Playwright',
          note: 'Definisi flaky test menurut Playwright.',
        },
        {
          label: 'Command line',
          href: 'https://playwright.dev/docs/test-cli',
          source: 'Playwright',
          note: '--repeat-each dan --workers untuk mengulang kegagalan.',
        },
        {
          label: 'Parallelism',
          href: 'https://playwright.dev/docs/test-parallel',
          source: 'Playwright',
          note: 'Worker yang berjalan bersamaan dan pembagian file.',
        },
      ),
    ],
  ),
  written(
    'retry-dan-trace',
    'Retry, Status Flaky, dan Trace di CI',
    12,
    'Mengaktifkan retry hanya di CI, membaca status flaky yang dihasilkannya, memutuskan apakah flaky test boleh meloloskan pipeline, dan memilih mode trace yang merekam kegagalan yang perlu diselidiki.',
    [
      p(
        'Retry berarti menjalankan ulang test yang gagal, lalu menilai hasilnya dari percobaan berikutnya. Playwright melakukannya sendiri kalau diminta. Di server CI, retry mengurangi pipeline merah karena gangguan sesaat, misalnya mesin yang sedang sibuk. Tetapi retry juga bisa menyembunyikan flaky test dari sub-bab 5.1 di balik tanda hijau.',
      ),
      p(
        'Kuncinya ada di satu status tambahan. Test yang gagal lalu lulus saat diulang tidak disebut lulus, melainkan flaky, dan dicatat terpisah. Bayangkan pemeriksaan suhu di pintu gedung. Kalau alat pertama menunjukkan demam lalu alat kedua normal, petugas mencatat keduanya, bukan hanya hasil yang menyenangkan. Batas analoginya, petugas bisa bertanya langsung kepada orangnya, sedangkan untuk flaky test kamu hanya punya pesan kegagalan dan trace, jadi keduanya harus disimpan dengan benar.',
      ),

      terms(
        {
          term: 'retries',
          meaning:
            'Opsi konfigurasi jumlah percobaan ulang untuk test yang gagal, dibaca "ri-traiz". `retries: 2` berarti sebuah test boleh dijalankan sampai tiga kali. Test yang ditandai `test.fail` tidak diulang kalau gagal sesuai harapan.',
        },
        {
          term: 'process.env.CI',
          meaning:
            'Variabel environment `CI` yang diisi `true` oleh GitHub Actions dan hampir semua layanan CI, dibaca "proses env si-ai". Di konfigurasi, `process.env.CI ? 2 : 0` berarti dua retry di CI dan tidak ada retry di komputer sendiri.',
        },
        {
          term: 'flaky',
          meaning:
            'Status test yang gagal di percobaan pertama lalu lulus di percobaan ulang. Di ringkasan reporter ia dihitung terpisah dari passed dan failed.',
        },
        {
          term: 'failOnFlakyTests',
          meaning:
            'Opsi konfigurasi, juga tersedia sebagai `--fail-on-flaky-tests`, yang membuat putaran keluar dengan error kalau ada test berstatus flaky. Ditambahkan di Playwright 1.52, dan dokumentasinya menyebutnya berguna di CI.',
        },
      ),

      h2('Retry hanya di CI'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          retries: process.env.CI ? 2 : 0,
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
          },
          projects: [
            { name: 'setup', testMatch: '**/*.setup.ts' },
            { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
          ],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      p(
        'Dua baris berubah dari sub-bab 3.5. `retries` dan `trace` kini bergantung pada `process.env.CI`. Di komputer sendiri tidak ada retry, karena kamu ingin melihat setiap kegagalan saat sedang menulis test. Di CI ada dua retry, dan trace direkam pada percobaan ulang pertama, persis pilihan yang ditunda di studi kasus sub-bab 2.7. Untuk menirukan CI di komputer sendiri, isi variabel `CI` di depan perintahnya.',
      ),
      code(
        'text',
        `
        $ CI=true npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10

        Running 31 tests using 2 workers

          ✓   1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (77ms)
          ✓   2 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (32ms)
          ✓   3 [chromium] › tests/data-api.spec.ts:3:1 › akun yang dibuat lewat API bisa masuk lewat formulir (341ms)
          ✘   5 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (32ms)
          ✓   4 [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis (180ms)
          ✓   6 [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua (retry #1) (59ms)
          ✓   7 [chromium] › tests/data-api.spec.ts:3:1 › akun yang dibuat lewat API bisa masuk lewat formulir (336ms)
        `,
        { caption: 'Kedai Buku 1.5.1, dengan test stok dari sub-bab 5.1. Potongan awal.' },
      ),
      code(
        'text',
        `
          2 flaky
            [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua ────────────────────────
            [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 
          29 passed (8.3s)
        $ find test-results -name trace.zip | sort
        test-results/api-stok-stok-awal-Atlas-Nusantara-dua-chromium-retry1-repeat1/trace.zip
        test-results/data-api-buku-yang-habis-d-2ec7f-rang-lain-tampil-Stok-habis-chromium-retry1-repeat8/trace.zip
        `,
        { caption: 'Potongan akhir, diikuti trace yang tersimpan.' },
      ),
      p(
        'Test stok gagal di percobaan pertama, lalu lulus sebagai `(retry #1)`. Ringkasannya `2 flaky` dan `29 passed`, tanpa `failed`, dan tidak ada baris `[exit 1]`. Exit code-nya 0, jadi pipeline CI akan hijau. Rincian kegagalan tetap dicetak di atas ringkasan, dan dua trace tersimpan di folder yang namanya diakhiri `retry1`.',
      ),

      h2('Haruskah flaky meloloskan pipeline'),
      p(
        'Pipeline yang hijau dengan test flaky di dalamnya terasa aman, padahal ada sesuatu yang kadang rusak. Playwright menyerahkan keputusannya kepadamu lewat `--fail-on-flaky-tests`.',
      ),
      code(
        'text',
        `
        $ CI=true npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10 --fail-on-flaky-tests --reporter=dot

        Running 31 tests using 2 workers
        ···×·±·········×··±··············

          1) [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua ───────────────────────

            Error: expect(received).toBe(expected) // Object.is equality

            Expected: 2
            Received: 0

              5 |   const buku: { id: number; stok: number }[] = await res.json();
              6 |
            > 7 |   expect(buku.find((b) => b.id === 4)?.stok).toBe(2);
                |                                              ^
              8 | });
              9 |
                at /home/kamu/uji-kedai/tests/api-stok.spec.ts:7:46

            Error Context: test-results/api-stok-stok-awal-Atlas-Nusantara-dua-chromium-repeat1/error-context.md

          2) [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 

            Error: {"error":"Stok \\"Atlas Nusantara\\" tinggal 0"}

            expect(received).toBe(expected) // Object.is equality

            Expected: 201
            Received: 409

              19 | test('buku yang habis dipesan orang lain tampil Stok habis', async ({ page, budi }) => {
              20 |   const res = await budi.pesan([{ bukuId: 4, jumlah: 2 }]);
            > 21 |   expect(res.status(), await res.text()).toBe(201);
                 |                                          ^
              22 |
              23 |   await page.goto('/');
              24 |   const atlas = page.getByRole('listitem').filter({ hasText: 'Atlas Nusantara' });
                at /home/kamu/uji-kedai/tests/data-api.spec.ts:21:42

            Error Context: test-results/data-api-buku-yang-habis-d-2ec7f-rang-lain-tampil-Stok-habis-chromium-repeat4/error-context.md

          2 flaky
            [chromium] › tests/api-stok.spec.ts:3:1 › stok awal Atlas Nusantara dua ────────────────────────
            [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 
          29 passed (8.2s)
        [exit 1]
        `,
        {
          caption:
            'Kedai Buku 1.5.1, reporter dot. Huruf `×` adalah percobaan yang gagal, tanda `±` adalah test yang lulus setelah diulang. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Hasil test-nya sama, `2 flaky` dan `29 passed`, tetapi exit code-nya 1 dan pipeline berhenti. Kategori ini memakai pengaturan itu di CI mulai sub-bab 5.5. Alasannya, flaky test yang dibiarkan lolos jarang diselidiki, dan suatu hari kegagalannya terjadi di tiga percobaan sekaligus tepat saat rilis penting.',
      ),

      h2('Rangkuman'),
      ul(
        '`retries` diatur hanya di CI, supaya kegagalan di komputer sendiri selalu terlihat.',
        'Test yang lulus setelah diulang berstatus flaky, dihitung terpisah dari passed.',
        'Secara bawaan flaky tidak menggagalkan putaran, `failOnFlakyTests` mengubahnya.',
        '`on-first-retry` merekam percobaan ulang, `retain-on-first-failure` merekam percobaan pertama yang gagal.',
        'Retry adalah alat untuk mengenali flaky test, bukan untuk menyembunyikannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester membuka trace dari folder `retry1` untuk menyelidiki test stok yang flaky. Trace itu rapi, semua langkah hijau, dan daftar buku berisi Atlas dengan stok 2. Tidak ada apa pun yang bisa diselidiki, karena `on-first-retry` merekam percobaan ulang, dan percobaan ulang itulah yang lulus.',
      ),
      p(
        'Untuk flaky test, yang dibutuhkan adalah rekaman percobaan pertama. Mode `retain-on-first-failure` merekam percobaan pertama setiap test dan menyimpannya hanya kalau gagal. Ia bisa diminta untuk satu putaran tanpa mengubah konfigurasi.',
      ),
      code(
        'bash',
        `
        $ CI=true npx playwright test tests/api-stok.spec.ts tests/data-api.spec.ts --repeat-each=10 --trace=retain-on-first-failure --reporter=dot | grep 'flaky\\|passed\\|failed'
          2 flaky
          29 passed (9.0s)
        $ find test-results -name trace.zip | sort
        test-results/api-stok-stok-awal-Atlas-Nusantara-dua-chromium-repeat2/trace.zip
        test-results/data-api-buku-yang-habis-d-2ec7f-rang-lain-tampil-Stok-habis-chromium-repeat5/trace.zip
        `,
        { caption: 'Kedai Buku 1.5.1. `grep` hanya menampilkan ringkasan.' },
      ),
      p(
        'Kali ini nama foldernya tidak memuat `retry1`, karena trace yang tersimpan berasal dari percobaan pertama yang gagal. Trace test stok menyimpan jawaban `GET /api/buku` dari percobaan pertama itu, dan di sana stok Atlas tercatat 0, bukti langsung bahwa test lain sedang memegangnya. `on-first-retry` tetap berguna untuk test yang gagal terus-menerus, karena percobaan ulangnya ikut gagal dan terekam. Untuk flaky test, minta `retain-on-first-failure` saat menyelidiki.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            'Pipeline hijau tetapi laporan menyebut flaky',
            '`failOnFlakyTests` tidak aktif',
            'Aktifkan di CI, atau selidiki setiap laporan flaky secara rutin',
          ],
          [
            'Test gagal di CI tetapi di komputer sendiri tidak diulang',
            '`retries` hanya aktif kalau `CI` terisi',
            'Tirukan dengan `CI=true` di depan perintah',
          ],
          [
            'Trace dari folder `retry1` tidak memperlihatkan kegagalan',
            'Percobaan ulang yang direkam ternyata lulus',
            'Jalankan dengan `--trace=retain-on-first-failure`',
          ],
          [
            'Test `test.fail` tidak pernah diulang',
            'Kegagalan yang diharapkan tidak dihitung sebagai kegagalan',
            'Tidak ada yang salah. Retry hanya untuk kegagalan yang tidak diharapkan',
          ],
        ],
      ),
      p(
        'Baris kedua sering membingungkan saat pertama kali melihat log CI. Laporan CI menyebut `retry #1`, sedangkan putaran di komputermu tidak pernah mengulang apa pun. Pengaturannya sama, hanya nilai `process.env.CI` yang berbeda.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaikkan retry setiap kali ada flaky test',
            'Pipeline jadi hijau',
            'Flaky test makin tersembunyi dan suite makin lama',
          ],
          [
            'Mengaktifkan retry juga di komputer sendiri',
            'Lebih sedikit kegagalan yang mengganggu',
            'Kegagalan pertama, petunjuk paling penting, terlewat saat menulis test',
          ],
          [
            'Menganggap flaky sama dengan lulus',
            'Akhirnya lulus',
            'Ada percobaan yang gagal, dan penyebabnya belum diketahui',
          ],
          [
            'Hanya membaca trace dari percobaan ulang',
            'Itu satu-satunya trace yang tersimpan',
            'Untuk flaky test, rekaman yang penting justru percobaan pertama',
          ],
          [
            'Memakai `trace: on` di CI supaya semuanya terekam',
            'Tidak ada yang terlewat',
            'Laporan dan artifact membesar untuk ratusan test yang lulus',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling umum di tim yang dikejar tenggat. Setiap retry tambahan membuat suite lebih jarang merah dan lebih jarang dipercaya. Pegangan yang aman, retry dipakai untuk mendeteksi flaky test, dan setiap flaky test dicatat seperti bug sampai penyebabnya ditemukan.',
      ),
      callout(
        'tip',
        'Flaky di laporan HTML',
        'Laporan HTML punya penyaring Flaky di bagian atas, di samping Passed dan Failed. Setelah putaran CI, buka penyaring itu lebih dulu. Daftar di sana adalah pekerjaan rumah yang paling mudah terlupa.',
      ),
      references(
        {
          label: 'Retries',
          href: 'https://playwright.dev/docs/test-retries',
          source: 'Playwright',
          note: 'retries, status flaky, dan retry di CI.',
        },
        {
          label: 'TestConfig failOnFlakyTests',
          href: 'https://playwright.dev/docs/api/class-testconfig#test-config-fail-on-flaky-tests',
          source: 'Playwright',
          note: 'Opsi yang menggagalkan putaran kalau ada test flaky.',
        },
        {
          label: 'TestOptions trace',
          href: 'https://playwright.dev/docs/api/class-testoptions#test-options-trace',
          source: 'Playwright',
          note: 'Perbedaan on-first-retry dan retain-on-first-failure.',
        },
      ),
    ],
  ),
  written(
    'paralel-dan-isolasi',
    'Paralel, Isolasi, dan Server untuk Setiap Putaran',
    15,
    'Memperbaiki flaky test dari sub-bab 5.1 di akarnya, memilih jumlah worker untuk CI, dan memakai webServer supaya setiap putaran mendapat Kedai Buku yang baru, termasuk jebakan bug B17 saat folder kerjanya salah.',
    [
      p(
        'Sub-bab 5.1 menemukan dua penyebab yang bertumpuk. Test stok memeriksa angka yang tidak dijanjikan requirement, dan test-test yang memakai stok Atlas berjalan bersamaan di dua worker. Retry di sub-bab 5.2 tidak menyelesaikan keduanya, hanya memberi nama. Sub-bab ini memperbaikinya di tiga tempat, isi test, jumlah worker di CI, dan server yang dipakai setiap putaran.',
      ),
      p(
        'Bayangkan dapur restoran saat jam sibuk. Beberapa juru masak bisa bekerja bersamaan selama masing-masing memakai bahan dan peralatan sendiri. Begitu dua orang berebut satu-satunya wajan besar, salah satunya menunggu atau masakannya rusak. Batas analoginya, juru masak bisa saling melihat dan bicara, sedangkan worker Playwright tidak tahu apa yang sedang dikerjakan worker lain. Satu-satunya cara aman adalah memastikan mereka tidak memakai "wajan" yang sama, atau tidak bekerja bersamaan.',
      ),

      terms(
        {
          term: 'workers',
          meaning:
            'Jumlah proses yang menjalankan test bersamaan, dibaca "wer-kers". Secara bawaan Playwright memakai setengah jumlah inti prosesor. `workers: 1` berarti semua test berjalan satu per satu.',
        },
        {
          term: 'fullyParallel',
          meaning:
            'Opsi yang membuat test di dalam satu file juga boleh berjalan bersamaan, dibaca "fuli paralel". Secara bawaan nilainya false, dan test di satu file berjalan berurutan di satu worker, sementara file yang berbeda boleh berjalan bersamaan.',
        },
        {
          term: 'webServer',
          meaning:
            'Bagian konfigurasi yang menyalakan aplikasi sebelum test dimulai dan mematikannya setelah selesai, dibaca "web ser-ver". Playwright menunggu sampai alamat di `url` menjawab sebelum test pertama berjalan.',
        },
        {
          term: 'reuseExistingServer',
          meaning:
            'Pengaturan webServer yang memakai server yang sudah berjalan di alamat itu, kalau ada, alih-alih menyalakan yang baru, dibaca "ri-yus eg-sis-ting ser-ver". Kategori ini menyalakannya di komputer sendiri dan mematikannya di CI.',
        },
        {
          term: 'cwd',
          meaning:
            'Current working directory, folder tempat sebuah perintah dijalankan, dibaca "si-dabelyu-di". Kedai Buku membaca `halaman.html` dan menulis `kedai.db` relatif terhadap folder ini, sehingga nilainya menentukan apakah server bekerja.',
        },
      ),

      h2('1. Perbaiki isi test-nya'),
      p(
        'Test stok memeriksa angka awal, sesuatu yang tidak dijanjikan requirement dan berubah setiap kali test lain memesan. Pelajaran sub-bab 2.1 berlaku utuh di sini. Test yang memeriksa data yang bisa berubah dengan sah tidak diperbaiki dengan menambah retry, melainkan dihapus atau ditulis ulang untuk memeriksa sesuatu yang memang dijanjikan. Bentuk daftar buku sudah dijaga test bentuk di sub-bab 4.3, jadi test stok tidak menambah apa pun. Hapus file-nya.',
      ),

      h2('2. Salin Kedai Buku ke folder test'),
      p(
        'Supaya setiap putaran bisa menyalakan Kedai Buku sendiri, aplikasinya harus berada di tempat yang dijangkau konfigurasi. Di project nyata, test biasanya berada di repository aplikasinya. Di sini aplikasinya disalin ke folder `aplikasi` di dalam `uji-kedai`, dari versi 1.5.1.',
      ),
      code(
        'bash',
        `
        $ rm tests/api-stok.spec.ts
        $ mkdir aplikasi
        $ cp ../kedai-buku-1.5.1/halaman.html ../kedai-buku-1.5.1/kedai.mjs ../kedai-buku-1.5.1/periksa.mjs aplikasi/
        `,
        { caption: 'Dari folder `uji-kedai`.' },
      ),

      h2('3. Konfigurasi worker dan webServer'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          retries: process.env.CI ? 2 : 0,
          workers: process.env.CI ? 1 : undefined,
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
          },
          webServer: {
            command: 'node kedai.mjs --ulang',
            cwd: 'aplikasi',
            url: 'http://localhost:3000/api/versi',
            reuseExistingServer: !process.env.CI,
          },
          projects: [
            { name: 'setup', testMatch: '**/*.setup.ts' },
            { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
          ],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      p(
        '`workers: process.env.CI ? 1 : undefined` membuat CI menjalankan test satu per satu, sementara komputer sendiri tetap memakai jumlah bawaan. Dokumentasi CI Playwright merekomendasikan satu worker di CI demi stabilitas dan hasil yang bisa diulang. Suite ini butuh sekitar setengah menit dengan satu worker, harga yang murah untuk hasil yang tidak bergantung pada urutan worker.',
      ),
      p(
        'Bagian `webServer` menjalankan `node kedai.mjs --ulang` di folder `aplikasi`, lalu menunggu sampai `/api/versi` menjawab. `--ulang` membuat database baru, jadi setiap putaran dimulai dari data contoh yang sama, dan sisa pesanan dikirim dari test B8 di sub-bab 4.7 tidak pernah menumpuk. Di komputer sendiri `reuseExistingServer` bernilai true, sehingga kalau kamu sedang menjalankan Kedai Buku versi lain di terminal, server itulah yang diuji. Di CI nilainya false, dan Playwright selalu menyalakan server baru dari folder `aplikasi`.',
      ),
      p('Hentikan Kedai Buku yang berjalan di terminal lain, lalu jalankan seluruh suite.'),
      code(
        'bash',
        `
        $ npm run e2e -- --reporter=dot

        > uji-kedai@1.0.0 e2e
        > playwright test --reporter=dot


        Running 51 tests using 2 workers
        ···················································
          51 passed (20.2s)
        $ ls aplikasi
        halaman.html
        kedai.db
        kedai.mjs
        periksa.mjs
        `,
        { caption: 'Tidak ada Kedai Buku yang berjalan sebelumnya.' },
      ),
      p(
        'Tidak ada terminal kedua. Playwright menyalakan Kedai Buku 1.5.1, menjalankan 51 test, lalu mematikannya. `kedai.db` di folder `aplikasi` adalah database yang dibuat server itu. Sekarang tirukan CI dengan tiga file yang semuanya memesan Atlas, termasuk test Stok habis yang bentrok di sub-bab 5.1, diulang lima kali.',
      ),
      code(
        'bash',
        `
        $ CI=true npx playwright test tests/data-api.spec.ts tests/regresi.spec.ts tests/api-bug.spec.ts --repeat-each=5 --reporter=dot

        Running 66 tests using 1 worker
        ··································································
          66 passed (9.6s)
        `,
        { caption: 'Mode CI, satu worker, server baru dari folder `aplikasi`.' },
      ),
      p(
        'Enam puluh enam lulus, tanpa flaky. Dengan satu worker, test Stok habis tidak pernah berjalan bersamaan dengan test lain yang memakai Atlas.',
      ),
      table(
        ['Cara', 'Kapan dipakai', 'Harganya'],
        [
          [
            'Hapus atau ubah test yang memeriksa data bersama',
            'Test memeriksa sesuatu yang tidak dijanjikan',
            'Tidak ada',
          ],
          [
            '`workers: 1` di CI',
            'Suite kecil sampai sedang yang memakai satu database',
            'Suite lebih lama',
          ],
          [
            '`workers` di level project',
            'Hanya sebagian test yang berebut data',
            'Konfigurasi project lebih rumit',
          ],
          [
            'Server dan database baru untuk setiap worker',
            'Suite besar yang butuh banyak worker',
            'Infrastruktur lebih rumit',
          ],
          [
            'Data unik untuk setiap test',
            'Selalu, untuk akun, email, dan nama',
            'Hampir tidak ada',
          ],
        ],
      ),

      h2('Rangkuman'),
      ul(
        'Flaky test karena data bersama diperbaiki di isi test dan di cara test dijalankan, bukan dengan retry.',
        '`workers: 1` di CI menghilangkan bentrokan antar worker dengan harga waktu yang kecil untuk suite ini.',
        '`webServer` menyalakan Kedai Buku baru dengan `--ulang` untuk setiap putaran, sehingga sisa data tidak menumpuk.',
        '`reuseExistingServer` memakai server yang sudah berjalan di komputer sendiri, dan menolak memakainya di CI.',
        '`cwd` menentukan folder tempat aplikasi dijalankan, dan untuk Kedai Buku nilainya harus folder aplikasinya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Versi pertama konfigurasi di sebuah tim tidak memakai `cwd`, dan perintahnya menunjuk file aplikasi langsung, `node aplikasi/kedai.mjs --ulang`. Kelihatannya setara.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/beranda.spec.ts tests/api-katalog.spec.ts --no-deps

        Running 3 tests using 2 workers

          ✓  1 [chromium] › tests/api-katalog.spec.ts:3:1 › versi aplikasi bisa dibaca (50ms)
          ✓  3 [chromium] › tests/api-katalog.spec.ts:10:1 › setiap buku punya harga positif (26ms)
        [WebServer] node:_http_server:411
        [WebServer]     throw new ERR_HTTP_HEADERS_SENT('write');
        [WebServer]           ^
        [WebServer] 
        [WebServer] Error [ERR_HTTP_HEADERS_SENT]: Cannot write headers after they are sent to the client
        [WebServer]     at ServerResponse.writeHead (node:_http_server:411:11)
        [WebServer]     at kirim (file:///home/kamu/uji-kedai/aplikasi/kedai.mjs:70:7)
        [WebServer]     at Server.<anonymous> (file:///home/kamu/uji-kedai/aplikasi/kedai.mjs:229:5)
        [WebServer]     at Server.emit (node:events:514:28)
        [WebServer]     at parserOnIncoming (node:_http_server:1293:12)
        [WebServer]     at HTTPParser.parserOnHeadersComplete (node:_http_common:125:17) {
        [WebServer]   code: 'ERR_HTTP_HEADERS_SENT'
        [WebServer] }
        [WebServer] 
        [WebServer] Node.js v24.21.0
          ✘  2 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (168ms)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:3000/
        `,
        { caption: 'Konfigurasi tanpa `cwd`. Potongan sampai kegagalan pertama.' },
      ),
      p(
        'Dua test API lulus, lalu server mati. Baris berawalan `[WebServer]` adalah keluaran server yang diteruskan Playwright, dan isinya bug B17 dari QA Basic sub-bab 3.1. Server dijalankan dari folder `uji-kedai`, sehingga ia mencari `halaman.html` di sana. Rute halaman sudah mengirim header 200 sebelum membaca file itu, jadi saat file tidak ditemukan, upaya mengirim jawaban error menulis header kedua, dan error itu mematikan server. `/api/versi` tetap lulus pemeriksaan awal karena tidak membaca file apa pun, jadi Playwright mengira server sehat. Test beranda yang meminta halaman mendapat `ERR_EMPTY_RESPONSE`.',
      ),
      p(
        "Ada akibat kedua yang baru terlihat di sub-bab 5.5. Server yang dijalankan dari folder `uji-kedai` juga menulis `kedai.db` di folder itu. Perbaikannya `cwd: 'aplikasi'`, seperti konfigurasi di atas. Studi kasus ini juga menunjukkan kenapa B17 tetap masuk daftar bug yang belum diperbaiki di laporan QA Basic sub-bab 4.7. Salah folder terdengar seperti kesalahan orang, tetapi setup otomatis adalah salah satu tempat kesalahan itu paling mudah terjadi tanpa disadari.",
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ curl -s localhost:3000/api/versi; echo
        {"versi":"1.4.2"}
        $ CI=true npx playwright test tests/beranda.spec.ts --no-deps
        Error: http://localhost:3000/api/versi is already used, make sure that nothing is running on the port/url or set reuseExistingServer:true in config.webServer.

        [exit 1]
        $ npx playwright test tests/beranda.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (160ms)

          1 passed (682ms)
        `,
        {
          caption:
            'Kedai Buku 1.4.2 sedang berjalan di terminal lain. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Di mode CI, `reuseExistingServer` bernilai false, dan Playwright menolak berjalan karena port 3000 sudah dipakai. Di mode biasa, perintah yang sama memakai server yang sedang berjalan, yaitu Kedai Buku 1.4.2, dan test beranda lulus karena ia hanya memeriksa bentuk nomor versinya. Kalau kamu menguji versi tertentu di komputer sendiri, pastikan versi itulah yang sedang berjalan, seperti kebiasaan memeriksa `/api/versi` sejak sub-bab 1.6.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`http://localhost:3000/api/versi is already used`',
            'Server lain sedang berjalan saat mode CI',
            'Hentikan server itu, atau jalankan tanpa `CI=true` kalau memang ingin memakainya',
          ],
          [
            '`[WebServer]` dengan `ERR_HTTP_HEADERS_SENT` lalu `ERR_EMPTY_RESPONSE`',
            'Bug B17, server dijalankan dari folder yang salah',
            "Tambahkan `cwd: 'aplikasi'`",
          ],
          [
            'Test memakai versi Kedai Buku yang tidak diharapkan di komputer sendiri',
            '`reuseExistingServer` memakai server yang sedang berjalan',
            'Periksa `/api/versi`, atau hentikan server itu',
          ],
          [
            '`Timed out waiting 60000ms from config.webServer`',
            'Server tidak pernah menjawab di `url`, misalnya salah port atau salah alamat',
            'Jalankan perintah server sendiri dan buka alamatnya dengan curl',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambah retry untuk test yang bentrok data',
            'Pipeline jadi hijau',
            'Bentrokannya tetap ada dan dicatat sebagai flaky setiap putaran',
          ],
          [
            'Mengaktifkan `fullyParallel` supaya suite lebih cepat',
            'Lebih banyak yang berjalan bersamaan',
            'Test di file yang sama ikut berebut data yang tadinya aman',
          ],
          [
            'Memakai server bersama tim untuk CI',
            'Servernya sudah ada',
            'Data dari orang lain mengubah hasil, seperti studi kasus sub-bab 4.4',
          ],
          [
            '`reuseExistingServer: true` juga di CI',
            'Lebih cepat kalau server sudah ada',
            'CI bisa menguji server yang tertinggal dari putaran lain',
          ],
          [
            'Menjalankan aplikasi dengan path file tanpa `cwd`',
            'File-nya tetap ditemukan Node',
            'Aplikasi yang membaca file relatif terhadap folder kerja gagal, seperti B17',
          ],
        ],
      ),
      p(
        'Kesalahan kedua tidak terlihat di suite ini sekarang, karena `fullyParallel` tidak dinyalakan. Ia jadi relevan begitu suite membesar dan seseorang ingin mempercepatnya. Sebelum menyalakannya, jalankan suite dengan `--fully-parallel --repeat-each` beberapa kali, dan perlakukan setiap kegagalan baru sebagai flaky test seperti di sub-bab 5.1.',
      ),
      callout(
        'info',
        'Worker per project',
        'Sejak Playwright 1.52, setiap project boleh punya batas `workers` sendiri. Dokumentasinya menyebut kasus yang persis sama, test yang memakai satu sumber bersama seperti akun test dibatasi satu worker, sementara project lain tetap paralel. Untuk suite yang lebih besar, test pesanan bisa dipindah ke project sendiri dengan `workers: 1`.',
      ),
      references(
        {
          label: 'Web server',
          href: 'https://playwright.dev/docs/test-webserver',
          source: 'Playwright',
          note: 'command, cwd, url, dan reuseExistingServer.',
        },
        {
          label: 'Parallelism',
          href: 'https://playwright.dev/docs/test-parallel',
          source: 'Playwright',
          note: 'workers, fullyParallel, dan pembagian file antar worker.',
        },
        {
          label: 'Continuous Integration',
          href: 'https://playwright.dev/docs/ci',
          source: 'Playwright',
          note: 'Rekomendasi satu worker di CI.',
        },
        {
          label: 'TestProject workers',
          href: 'https://playwright.dev/docs/api/class-testproject#test-project-workers',
          source: 'Playwright',
          note: 'Batas worker per project untuk test yang memakai sumber bersama.',
        },
      ),
    ],
  ),
  written(
    'visual-comparison',
    'Visual Comparison dan Lingkungan Baseline',
    20,
    'Menangkap perubahan tampilan yang lolos dari test fungsional dengan toHaveScreenshot, memutuskan kapan baseline boleh diperbarui, dan membuktikan bahwa baseline hanya berlaku di lingkungan tempat ia dibuat.',
    [
      p(
        'QA Basic sub-bab 3.7 menemukan bahwa teks "Stok habis" di Kedai Buku nyaris tidak terbaca, dengan contrast ratio 1,74 banding 1. Bayangkan developer memperbaikinya dengan mengganti satu warna di CSS. Semua test dari bab 3 tetap lulus, karena teks "Stok habis" masih ada dan tombol Tambah masih hilang. Test fungsional memeriksa isi dan perilaku, bukan rupa. Kalau perubahan CSS yang sama tanpa sengaja membuat daftar buku bertumpuk, test itu tetap lulus.',
      ),
      p(
        'Visual comparison mengisi celah itu. Test mengambil screenshot sebuah bagian halaman, lalu membandingkannya piksel demi piksel dengan screenshot acuan yang sudah disetujui. Bayangkan foto "sebelum" yang ditempel di samping kasir sebuah toko roti, supaya setiap kue yang dipajang bisa dicocokkan dengan bentuk yang disepakati. Batas analoginya, mata kasir memaafkan perbedaan kecil yang tidak penting, sedangkan perbandingan piksel tidak. Sebuah font yang sedikit berbeda sudah cukup untuk membuatnya gagal, dan sub-bab ini akan memperlihatkan persis kejadian itu.',
      ),

      terms(
        {
          term: 'visual comparison',
          meaning:
            'Pengujian yang membandingkan screenshot hasil test dengan screenshot acuan, dibaca "vi-syu-al kom-pe-ri-sen". Sering juga disebut visual regression testing, karena tujuannya menangkap tampilan yang berubah tanpa disengaja.',
        },
        {
          term: 'baseline',
          meaning:
            'Screenshot acuan yang dianggap benar, dibaca "beis-lain". Dokumentasi Playwright juga menyebutnya golden file. File ini disimpan di folder `<nama file test>-snapshots` dan ikut di-commit bersama test-nya.',
        },
        {
          term: 'toHaveScreenshot',
          meaning:
            'Assertion Playwright untuk visual comparison, dibaca "tu hev skrin-syot". Ia mengambil beberapa screenshot sampai dua yang berurutan identik, lalu membandingkannya dengan baseline. Kalau baseline belum ada, ia menulisnya dan test gagal sekali.',
        },
        {
          term: '--update-snapshots',
          meaning:
            'Pilihan perintah yang menulis ulang baseline dengan tampilan saat ini, dibaca "ap-deit snep-syots". Ia tidak bertanya apakah tampilan barunya benar, jadi keputusan itu harus diambil sebelum perintahnya dijalankan.',
        },
        {
          term: 'Docker image',
          meaning:
            'Paket berisi sistem operasi, program, dan pengaturan yang bisa dijalankan sama persis di komputer mana pun yang memasang Docker, dibaca "do-ker i-mej". Playwright menerbitkan image resmi `mcr.microsoft.com/playwright` dengan browser dan font yang sudah terpasang, satu tag untuk setiap versi Playwright.',
        },
        {
          term: 'ignoreSnapshots',
          meaning:
            'Opsi konfigurasi yang membuat Playwright melewati semua pemeriksaan snapshot, dibaca "ig-nor snep-syots". Contoh di dokumentasinya persis yang dipakai kategori ini, `!process.env.CI`, yang berarti snapshot hanya diperiksa di CI.',
        },
      ),

      h2('Test visual pertama'),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('katalog tampil seperti yang disetujui', async ({ page }) => {
          await page.route('**/api/buku', (route) =>
            route.fulfill({
              json: [
                { id: 1, judul: 'Belajar SQL dari Nol', harga: 85000, stok: 5 },
                { id: 5, judul: 'Resep Masakan Rumahan', harga: 60000, stok: 0 },
              ],
            }),
          );
          await page.goto('/');

          const katalog = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Katalog' }) });
          await expect(katalog).toHaveScreenshot('katalog.png');
        });
        `,
        { filename: 'tests/tampilan.spec.ts' },
      ),
      p(
        'Daftar buku di-mock dengan `page.route` dari sub-bab 4.5. Tanpa mock, screenshot berisi stok yang berubah setiap kali test lain memesan, dan baseline tidak akan pernah cocok. Dua buku sudah cukup, satu yang bisa ditambah dan satu yang habis. Locator memilih hanya bagian Katalog, tidak seluruh halaman, sehingga footer berisi nomor versi tidak ikut dibandingkan. Jalankan dengan Kedai Buku 1.5.1 dari `webServer` sub-bab 5.3.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (474ms)


          1) [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui ───────────────

            Error: A snapshot doesn't exist at /home/kamu/uji-kedai/tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png, writing actual.

              13 |
              14 |   const katalog = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Katalog' }) });
            > 15 |   await expect(katalog).toHaveScreenshot('katalog.png');
                 |   ^
              16 | });
              17 |
                at /home/kamu/uji-kedai/tests/tampilan.spec.ts:15:3

            attachment #1: katalog (image/png) ─────────────────────────────────────────────────────────────
            Expected: tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png
            Received: test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium/katalog-actual.png
            ────────────────────────────────────────────────────────────────────────────────────────────────

            Error Context: test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium/error-context.md

            attachment #3: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui ────────────────
        [exit 1]
        $ ls tests/tampilan.spec.ts-snapshots
        katalog-chromium-linux.png
        `,
        { caption: 'Putaran pertama. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Kegagalan ini memang diharapkan. Baseline belum ada, jadi Playwright menulis screenshot saat ini sebagai baseline lalu menandai test-nya gagal, supaya kamu sempat membuka gambarnya sebelum menyetujuinya. Nama file-nya `katalog-chromium-linux.png`, dari nama di test, nama project, dan sistem operasi. Buka gambar itu, pastikan rupanya memang yang diinginkan, lalu jalankan lagi.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (284ms)

          1 passed (1.2s)
        `,
        { caption: 'Putaran kedua.' },
      ),

      h2('Saat tampilan berubah'),
      p(
        'Tirukan perbaikan contrast dari awal sub-bab. Baris `addStyleTag` menyuntikkan CSS ke halaman, mengganti warna "Stok habis" dari `#c4c4c4` menjadi `#6b6b6b`. Dengan rumus WCAG dari QA Basic, contrast ratio-nya naik dari 1,74 menjadi 5,33 banding 1 di atas putih, di atas batas 4,5 untuk teks biasa. Ini hanya simulasi di sisi test, aplikasinya sendiri tidak diubah.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('katalog tampil seperti yang disetujui', async ({ page }) => {
          await page.route('**/api/buku', (route) =>
            route.fulfill({
              json: [
                { id: 1, judul: 'Belajar SQL dari Nol', harga: 85000, stok: 5 },
                { id: 5, judul: 'Resep Masakan Rumahan', harga: 60000, stok: 0 },
              ],
            }),
          );
          await page.goto('/');
          await page.addStyleTag({ content: '.habis { color: #6b6b6b; }' });

          const katalog = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Katalog' }) });
          await expect(katalog).toHaveScreenshot('katalog.png');
        });
        `,
        { filename: 'tests/tampilan.spec.ts' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (572ms)


          1) [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui ───────────────

            Error: expect(locator).toHaveScreenshot(expected) failed

            Locator: locator('section').filter({ has: getByRole('heading', { name: 'Katalog' }) })
              129 pixels (ratio 0.01 of all image pixels) are different.
        `,
        { caption: 'Potongan awal.' },
      ),
      code(
        'text',
        `
            Expected: tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png
            Received: test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium/katalog-actual.png
            Diff:     test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium/katalog-diff.png
        `,
        { caption: 'Tiga gambar yang disimpan, di bagian bawah keluaran yang sama.' },
      ),
      code(
        'bash',
        `
        $ ls test-results/tampilan-katalog-tampil-seperti-yang-disetujui-chromium
        error-context.md
        katalog-actual.png
        katalog-diff.png
        katalog-expected.png
        trace.zip
        `,
      ),
      p(
        'Sebanyak 129 piksel berbeda, satu persen dari gambar. `katalog-expected.png` adalah baseline, `katalog-actual.png` tampilan sekarang, dan `katalog-diff.png` perbedaannya. Di gambar diff, seluruh bagian yang sama dipudarkan menjadi abu-abu, dan hanya tulisan "Stok habis" yang diwarnai merah dan kuning. Laporan HTML menampilkan ketiganya dalam tab Diff, Actual, Expected, Side by side, dan Slider. Tab Slider menumpuk dua gambar dengan penggeser, cara paling cepat melihat apa yang bergeser.',
      ),
      p(
        'Di sini keputusan manusia dibutuhkan. Kalau perubahannya disengaja dan sudah disetujui, perbarui baseline. Kalau tidak, yang diperbaiki adalah aplikasinya.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tampilan.spec.ts --no-deps --update-snapshots

        Running 1 test using 1 worker

        /home/kamu/uji-kedai/tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png is re-generated, writing actual.
          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (577ms)

          1 passed (1.5s)
        $ npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (301ms)

          1 passed (1.2s)
        `,
        { caption: 'Perubahan disetujui, baseline diperbarui, lalu dijalankan sekali lagi.' },
      ),
      p(
        'Karena warna tadi hanya disuntikkan oleh test, kembalikan `tests/tampilan.spec.ts` ke versi pertama, lalu perbarui baseline sekali lagi supaya ia kembali mencerminkan Kedai Buku yang sebenarnya.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tampilan.spec.ts --no-deps --update-snapshots

        Running 1 test using 1 worker

        /home/kamu/uji-kedai/tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png is re-generated, writing actual.
          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (481ms)

          1 passed (1.4s)
        `,
        { caption: 'File test sudah dikembalikan ke versi pertama.' },
      ),

      h2('Baseline milik satu lingkungan'),
      p(
        'Baseline tadi dibuat di komputermu. Sub-bab 5.5 menjalankan test di server CI, dan dokumentasi Playwright memperingatkan bahwa rendering browser bisa berbeda karena sistem operasi, versinya, pengaturan, perangkat keras, dan faktor lain. Untuk screenshot yang konsisten, test harus dijalankan di lingkungan yang sama dengan tempat baseline dibuat.',
      ),
      p(
        'Jalankan test yang sama di image resmi Playwright 1.64.0, yang berbasis Ubuntu 24.04. Image inilah yang dipakai CI di sub-bab 5.5. Kalau Docker belum terpasang, ikuti panduan instalasinya di dokumentasi Docker, atau baca bab 5 kategori Deployment, Docker dan Container.',
      ),
      code(
        'text',
        `
        $ docker run --rm --ipc=host --user "$(id -u):$(id -g)" -e HOME=/tmp -e CI=true -v "$(pwd)":/work -w /work mcr.microsoft.com/playwright:v1.64.0-noble npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (494ms)
          ✘  2 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (retry #1) (572ms)
          ✘  3 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (retry #2) (506ms)


          1) [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui ───────────────

            Error: expect(locator).toHaveScreenshot(expected) failed

            Locator: locator('section').filter({ has: getByRole('heading', { name: 'Katalog' }) })
              Expected an image 760px by 188px, received 760px by 194px. 4363 pixels (ratio 0.03 of all image pixels) are different.
        `,
        { caption: 'Dari folder `uji-kedai`. Potongan awal.' },
      ),
      code(
        'text',
        `
          1 failed
            [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui ────────────────
        [exit 1]
        `,
        { caption: 'Potongan akhir. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Test yang sama, Playwright yang sama, Chromium yang sama, dan nama baseline yang sama-sama berakhiran `linux`, tetapi gagal tiga kali. Tingginya saja sudah berbeda, 188 piksel di baseline dan 194 di image. Saat gambarnya dibuka, penyebabnya terlihat. Kedai Buku memakai font `system-ui`, dan di image Ubuntu font itu jatuh ke huruf yang lain, sedikit lebih tinggi, sehingga seluruh baris bergeser. Retry dari sub-bab 5.2 tidak menolong, karena perbedaan ini tidak pernah hilang sendiri.',
      ),
      table(
        ['Bagian perintah', 'Artinya'],
        [
          ['`docker run --rm`', 'Jalankan sebuah image, lalu hapus container-nya setelah selesai'],
          [
            '`--ipc=host`',
            'Dianjurkan dokumentasi Playwright untuk Chromium, supaya browser tidak kehabisan memori',
          ],
          [
            '`--user "$(id -u):$(id -g)"`',
            'Jalankan sebagai pengguna kamu, supaya file yang ditulis tetap milikmu',
          ],
          ['`-e HOME=/tmp`', 'Folder rumah yang bisa ditulis oleh pengguna itu di dalam image'],
          ['`-e CI=true`', 'Tirukan CI, termasuk retry dan server baru dari sub-bab 5.3'],
          [
            '`-v "$(pwd)":/work -w /work`',
            'Pasang folder `uji-kedai` di dalam container sebagai `/work`, lalu bekerja di sana',
          ],
          [
            '`mcr.microsoft.com/playwright:v1.64.0-noble`',
            'Image resmi untuk Playwright 1.64.0, berbasis Ubuntu 24.04 dengan nama sandi noble',
          ],
        ],
      ),

      h2('Baseline dibuat di image yang sama dengan CI'),
      p(
        'Jalan keluarnya mengikuti saran dokumentasi. Baseline dibuat di image resmi, dan CI menjalankan test di image yang sama. Di komputer sendiri, pemeriksaan snapshot dilewati lewat satu baris konfigurasi, karena di sana baseline-nya memang tidak berlaku.',
      ),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          retries: process.env.CI ? 2 : 0,
          workers: process.env.CI ? 1 : undefined,
          ignoreSnapshots: !process.env.CI,
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
          },
          webServer: {
            command: 'node kedai.mjs --ulang',
            cwd: 'aplikasi',
            url: 'http://localhost:3000/api/versi',
            reuseExistingServer: !process.env.CI,
          },
          projects: [
            { name: 'setup', testMatch: '**/*.setup.ts' },
            { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
          ],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      code(
        'text',
        `
        $ docker run --rm --ipc=host --user "$(id -u):$(id -g)" -e HOME=/tmp -e CI=true -v "$(pwd)":/work -w /work mcr.microsoft.com/playwright:v1.64.0-noble npx playwright test tests/tampilan.spec.ts --no-deps --update-snapshots

        Running 1 test using 1 worker

        /work/tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png is re-generated, writing actual.
          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (487ms)

          1 passed (1.5s)
        `,
        { caption: 'Baseline dibuat ulang di image.' },
      ),
      code(
        'text',
        `
        $ docker run --rm --ipc=host --user "$(id -u):$(id -g)" -e HOME=/tmp -e CI=true -v "$(pwd)":/work -w /work mcr.microsoft.com/playwright:v1.64.0-noble npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (232ms)

          1 passed (1.2s)
        `,
        { caption: 'Dijalankan lagi di image, kini lulus.' },
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/tampilan.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/tampilan.spec.ts:3:1 › katalog tampil seperti yang disetujui (192ms)

          1 passed (1.4s)
        $ CI=true npx playwright test tests/tampilan.spec.ts --no-deps --retries=0 | grep "Expected an image\\|passed\\|failed"
            Error: expect(locator).toHaveScreenshot(expected) failed
              Expected an image 760px by 194px, received 760px by 188px. 4363 pixels (ratio 0.03 of all image pixels) are different.
              - Expected an image 760px by 194px, received 760px by 188px. 4363 pixels (ratio 0.03 of all image pixels) are different.
              - Expected an image 760px by 194px, received 760px by 188px. 4363 pixels (ratio 0.03 of all image pixels) are different.
          1 failed
        `,
        { caption: 'Di komputer sendiri, tanpa dan dengan `CI=true`.' },
      ),
      p(
        'Tanpa `CI`, test-nya tetap berjalan, hanya perbandingan gambarnya yang dilewati. Dengan `CI=true` di komputer sendiri, ia gagal dengan angka yang terbalik, 194 lawan 188. Artinya, sejak test visual ada, `CI=true` di komputermu tidak lagi meniru CI sepenuhnya. Untuk itu pakai perintah docker tadi, karena image-nya sama persis dengan yang dipakai CI.',
      ),

      h2('Rangkuman'),
      ul(
        '`toHaveScreenshot` menangkap perubahan rupa yang lolos dari test fungsional.',
        'Putaran pertama menulis baseline dan gagal, supaya gambarnya diperiksa sebelum disetujui.',
        'Data di screenshot dibuat tetap dengan mock, dan bagian yang berubah setiap rilis seperti nomor versi tidak ikut difoto.',
        '`--update-snapshots` dijalankan hanya setelah perubahan tampilan diputuskan benar.',
        'Baseline hanya berlaku di lingkungan tempat ia dibuat, dan image resmi Playwright membuat lingkungan itu sama di komputermu dan di CI.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang anggota tim mendapati CI merah di test visual menjelang rilis. Ia menjalankan `--update-snapshots`, test-nya hijau, dan perubahan itu ikut di-commit. Dua minggu kemudian pelanggan melapor tombol Tambah tertutup harga di layar tertentu. Saat baseline lama dibandingkan dengan yang baru, perubahan itu sudah terlihat jelas, tetapi tidak ada yang pernah membuka diff-nya.',
      ),
      p(
        'Sub-bab ini sudah memperlihatkan alasannya. `--update-snapshots` menulis tampilan apa pun yang sedang ada, tanpa bertanya. Kebiasaan yang mencegahnya sederhana. Buka `katalog-diff.png` atau laporan HTML-nya dulu, dan perlakukan baseline baru seperti perubahan kode yang perlu di-review. Di pull request, GitHub menampilkan gambar yang berubah dalam tiga mode, 2-up, swipe, dan onion skin, jadi reviewer bisa ikut membandingkannya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`A snapshot doesn't exist at ... writing actual`",
            'Baseline belum dibuat, belum di-commit, atau nama test, project, maupun sistem operasinya berbeda',
            'Periksa gambar yang ditulis, lalu jalankan lagi. Di CI, pastikan baseline sudah di-commit',
          ],
          [
            '`Expected an image 760px by 188px, received 760px by 194px`',
            'Baseline dibuat di lingkungan lain, biasanya font berbeda',
            'Buat baseline di image yang sama dengan CI',
          ],
          [
            '`129 pixels (ratio 0.01 of all image pixels) are different`',
            'Tampilan berubah, disengaja atau tidak, atau data di halaman tidak tetap',
            'Buka gambar diff, lalu putuskan antara memperbarui baseline atau memperbaiki aplikasi',
          ],
          [
            'Test visual gagal saat `CI=true` di komputer sendiri',
            'Baseline dibuat di image, `CI=true` mengaktifkan pemeriksaannya',
            'Jalankan lewat perintah docker',
          ],
        ],
      ),
      p(
        'Baris pertama juga muncul kalau kamu menambah project browser lain atau mengganti nama test, karena nama file baseline ikut berubah. Itu bukan kesalahan, hanya baseline baru yang perlu dibuat dan diperiksa.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan `--update-snapshots` setiap kali test visual merah',
            'Test langsung hijau',
            'Perubahan yang tidak disengaja ikut menjadi baseline',
          ],
          [
            'Membuat baseline di laptop sendiri untuk dipakai CI',
            'Gambarnya terlihat benar',
            'CI gagal karena font dan rendering berbeda, seperti di atas',
          ],
          [
            'Screenshot seluruh halaman dengan data asli',
            'Semua bagian ikut diperiksa',
            'Stok dan nomor versi berubah, dan test gagal tanpa ada yang rusak',
          ],
          [
            'Lupa meng-commit folder `-snapshots`',
            'Test lulus di komputer sendiri',
            'Di CI baseline tidak ada, dan setiap putaran gagal',
          ],
          [
            'Menaikkan toleransi sampai perbedaan font lolos',
            'Test hijau tanpa Docker',
            'Toleransi sebesar itu juga meloloskan perubahan tampilan yang sebenarnya',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir menggoda karena `toHaveScreenshot` memang punya opsi toleransi seperti `maxDiffPixels`. Opsi itu berguna untuk perbedaan anti-aliasing beberapa piksel di lingkungan yang sama. Perbedaan font antar lingkungan menggeser seluruh tata letak, dan menoleransinya sama dengan mematikan test-nya.',
      ),
      callout(
        'warning',
        'Versi image harus sama dengan versi Playwright',
        'Tag image `v1.64.0` berisi browser untuk Playwright 1.64.0. Saat `@playwright/test` di `package.json` dinaikkan, tag image di perintah docker dan di workflow sub-bab 5.5 ikut dinaikkan, lalu baseline dibuat ulang dan diperiksa.',
      ),
      references(
        {
          label: 'Visual comparisons',
          href: 'https://playwright.dev/docs/test-snapshots',
          source: 'Playwright',
          note: 'toHaveScreenshot, nama baseline, --update-snapshots, dan peringatan soal lingkungan.',
        },
        {
          label: 'TestConfig ignoreSnapshots',
          href: 'https://playwright.dev/docs/api/class-testconfig#test-config-ignore-snapshots',
          source: 'Playwright',
          note: 'Contoh resmi ignoreSnapshots dengan process.env.CI.',
        },
        {
          label: 'Docker',
          href: 'https://playwright.dev/docs/docker',
          source: 'Playwright',
          note: 'Image resmi, tag per versi, dan anjuran --ipc=host.',
        },
        {
          label: 'Working with non-code files',
          href: 'https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files',
          source: 'GitHub Docs',
          note: 'Tiga mode perbandingan gambar di pull request.',
        },
        {
          label: 'Get Docker',
          href: 'https://docs.docker.com/get-started/get-docker/',
          source: 'Docker Docs',
          note: 'Panduan memasang Docker di Windows, macOS, dan Linux.',
        },
        {
          label: 'LocatorAssertions toHaveScreenshot',
          href: 'https://playwright.dev/docs/api/class-locatorassertions#locator-assertions-to-have-screenshot-1',
          source: 'Playwright',
          note: 'Opsi toleransi seperti maxDiffPixels dan threshold.',
        },
      ),
    ],
  ),
  written(
    'github-actions',
    'Menjalankan Suite di GitHub Actions',
    22,
    'Menyimpan project test di git dengan .gitignore yang benar, menulis workflow GitHub Actions yang menjalankan suite di image resmi Playwright, memeriksanya dengan actionlint, dan menirukan job-nya di komputer sendiri.',
    [
      p(
        'Sampai sub-bab ini, suite hanya berjalan kalau seseorang ingat menjalankannya. Di tim, itu berarti suite jarang berjalan tepat pada saat paling dibutuhkan, yaitu sebelum perubahan digabung. Continuous integration, disingkat CI, membalik urutannya. Setiap kali ada push atau pull request, sebuah server menjalankan suite secara otomatis dan melaporkan hasilnya di tempat semua orang melihatnya. Bab 6 kategori Deployment membahas CI/CD secara lebih luas, termasuk deploy otomatis. Sub-bab ini hanya memakai bagian yang dibutuhkan tester, menjalankan suite.',
      ),
      p(
        'Bayangkan pos pemeriksaan di gerbang gudang. Setiap truk yang masuk diperiksa dengan daftar yang sama, tanpa peduli siapa sopirnya atau seberapa terburu-buru ia. Batas analoginya, petugas pos bisa memakai akal sehat untuk hal yang tidak ada di daftar, sedangkan CI hanya menjalankan test yang ditulis. Suite yang bolong tetap bolong, hanya kini bolongnya diperiksa secara teratur.',
      ),

      terms(
        {
          term: 'GitHub Actions',
          meaning:
            'Layanan CI milik GitHub yang menjalankan perintah di server GitHub saat terjadi sesuatu di repository, misalnya push, dibaca "git-hab ek-syens".',
        },
        {
          term: 'workflow',
          meaning:
            'File YAML di folder `.github/workflows` yang menjelaskan kapan CI berjalan dan apa yang dikerjakan, dibaca "werk-flou". Satu repository boleh punya beberapa workflow.',
        },
        {
          term: 'job dan step',
          meaning:
            'Job adalah satu rangkaian kerja di satu mesin, dan step adalah satu langkah di dalamnya, entah perintah `run` atau action lain lewat `uses`. Step berjalan berurutan, dan secara bawaan step berikutnya dilewati kalau step sebelumnya gagal.',
        },
        {
          term: 'runner',
          meaning:
            'Mesin yang menjalankan job, dibaca "ra-ner". `runs-on: ubuntu-24.04` meminta mesin Ubuntu 24.04 milik GitHub.',
        },
        {
          term: 'container job',
          meaning:
            'Job yang step-nya berjalan di dalam Docker image tertentu, bukan langsung di runner. Dokumentasi Playwright menyebut cara ini berguna untuk lingkungan screenshot yang konsisten, alasan yang sama dengan sub-bab 5.4.',
        },
        {
          term: 'artifact',
          meaning:
            'File hasil sebuah job yang disimpan GitHub supaya bisa diunduh setelah job selesai, dibaca "ar-ti-fek". Di sini, laporan HTML Playwright.',
        },
        {
          term: 'actionlint',
          meaning:
            'Program pemeriksa file workflow GitHub Actions, dibaca "ek-syen-lint". Ia menemukan salah ketik dan kesalahan struktur sebelum workflow dikirim ke GitHub.',
        },
      ),

      h2('1. Simpan project di git'),
      p(
        'GitHub Actions menjalankan isi repository, jadi project `uji-kedai` harus menjadi repository git lebih dulu. Sebelum itu, tentukan file yang tidak boleh ikut. `node_modules` dipasang ulang oleh `npm ci`, folder hasil test dibuat setiap putaran, token di `playwright/.auth` dari sub-bab 3.5 adalah rahasia, dan `kedai.db` dibuat ulang oleh `webServer`.',
      ),
      code(
        'text',
        `
        node_modules/
        test-results/
        playwright-report/
        playwright/.auth/
        kedai.db
        `,
        { filename: '.gitignore' },
      ),
      code(
        'bash',
        `
        $ git init
        Initialized empty Git repository in /home/kamu/uji-kedai/.git/
        $ git add .
        $ git status --short | grep -v "latihan/\\|tests/"
        A  .github/workflows/test.yml
        A  .gitignore
        A  aplikasi/halaman.html
        A  aplikasi/kedai.mjs
        A  aplikasi/periksa.mjs
        A  package-lock.json
        A  package.json
        A  playwright.config.ts
        A  tsconfig.json
        $ git commit -q -m 'Suite Playwright untuk Kedai Buku' && git log --oneline
        4a67c5e Suite Playwright untuk Kedai Buku
        $ git ls-files tests | grep snapshots
        tests/tampilan.spec.ts-snapshots/katalog-chromium-linux.png
        `,
        {
          caption:
            'Dari folder `uji-kedai`, setelah workflow di bawah ditulis. `grep -v` menyembunyikan baris folder `latihan` dan `tests` supaya daftarnya pendek.',
        },
      ),
      p(
        "Baris terakhir memastikan baseline dari sub-bab 5.4 ikut di-commit. Tanpa file itu, test visual di CI gagal dengan `A snapshot doesn't exist`. Nama pengguna dan email di commit ini milik akun contoh. Atur milikmu sendiri dengan `git config` kalau git memintanya.",
      ),

      h2('2. Tulis workflow'),
      code(
        'yaml',
        `
        name: Test Kedai Buku

        on:
          push:
            branches: [main]
          pull_request:

        permissions:
          contents: read

        jobs:
          test:
            runs-on: ubuntu-24.04
            timeout-minutes: 15
            container:
              image: mcr.microsoft.com/playwright:v1.64.0-noble
              options: --user 1001
            steps:
              - uses: actions/checkout@v7
                with:
                  persist-credentials: false

              - name: Pasang dependency
                run: npm ci

              - name: Periksa tipe
                run: npm run cek

              - name: Jalankan test
                run: npm run e2e

              - name: Simpan laporan
                uses: actions/upload-artifact@v7
                if: \${{ !cancelled() }}
                with:
                  name: laporan-playwright
                  path: playwright-report/
                  retention-days: 14
        `,
        { filename: '.github/workflows/test.yml' },
      ),
      table(
        ['Bagian', 'Artinya', 'Kenapa begini'],
        [
          [
            '`on`',
            'Berjalan saat push ke `main` dan saat ada pull request',
            'Perubahan diperiksa sebelum dan sesudah digabung',
          ],
          [
            '`permissions: contents: read`',
            'Token workflow hanya boleh membaca isi repository',
            'Dokumentasi GitHub menganjurkan izin paling kecil yang dibutuhkan',
          ],
          [
            '`timeout-minutes: 15`',
            'Job dibatalkan setelah 15 menit',
            'Batas bawaannya 360 menit, terlalu lama untuk suite setengah menit',
          ],
          [
            '`container`',
            'Semua step berjalan di image resmi Playwright 1.64.0',
            'Baseline dari sub-bab 5.4 dibuat di image yang sama',
          ],
          [
            '`options: --user 1001`',
            'Berjalan sebagai pengguna 1001',
            'Mengikuti contoh workflow di dokumentasi CI Playwright',
          ],
          [
            '`persist-credentials: false`',
            'Token tidak disimpan di konfigurasi git setelah checkout',
            'Step berikutnya tidak butuh token itu',
          ],
          [
            '`npm ci`',
            'Memasang dependency persis sesuai `package-lock.json`',
            'Versi di CI sama dengan versi di komputermu',
          ],
          [
            '`npm run cek`',
            'Menjalankan `tsc` dari sub-bab 1.6',
            'Kesalahan tipe ditemukan sebelum test berjalan',
          ],
          [
            '`if: ${{ !cancelled() }}`',
            'Laporan diunggah walaupun step sebelumnya gagal',
            'Tanpa ini, laporan justru hilang saat paling dibutuhkan',
          ],
        ],
      ),
      p(
        'Workflow ini tidak memasang Node maupun browser. Image resmi sudah berisi Node 24.21.0, versi yang sama dengan komputermu, dan Chromium untuk Playwright 1.64.0. Satu-satunya versi yang harus dijaga sama adalah tag image dan `@playwright/test` di `package.json`. Retry, satu worker, `forbidOnly`, dan `failOnFlakyTests` dari sub-bab sebelumnya aktif sendiri, karena GitHub Actions selalu mengisi variabel `CI` dengan `true`.',
      ),
      p('Konfigurasinya kini memuat dua baris dari pelajaran sub-bab 5.1 dan 5.2.'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          forbidOnly: !!process.env.CI,
          failOnFlakyTests: !!process.env.CI,
          retries: process.env.CI ? 2 : 0,
          workers: process.env.CI ? 1 : undefined,
          ignoreSnapshots: !process.env.CI,
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
          },
          webServer: {
            command: 'node kedai.mjs --ulang',
            cwd: 'aplikasi',
            url: 'http://localhost:3000/api/versi',
            reuseExistingServer: !process.env.CI,
          },
          projects: [
            { name: 'setup', testMatch: '**/*.setup.ts' },
            { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
          ],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      p(
        '`failOnFlakyTests` adalah keputusan dari sub-bab 5.2, test flaky tidak boleh meloloskan pipeline. `forbidOnly` menjaga hal yang belum dibahas. `test.only` membuat Playwright hanya menjalankan test bertanda itu, praktis saat men-debug satu test, dan sangat mudah lupa dihapus. Tandai test beranda dengan `test.only`, lalu jalankan seluruh suite dua kali.',
      ),
      code(
        'text',
        `
        $ grep -n "test.only" tests/beranda.spec.ts
        3:test.only('beranda menampilkan judul dan versi', async ({ page }) => {
        $ npx playwright test --no-deps | tail -3
          ✓  1 [chromium] › tests/beranda.spec.ts:3:6 › beranda menampilkan judul dan versi (240ms)

          1 passed (1.3s)
        $ CI=true npx playwright test --no-deps
        Error: item focused with '.only' is not allowed due to the 'forbidOnly' option in '../playwright.config.ts': "beranda.spec.ts beranda menampilkan judul dan versi"

           at beranda.spec.ts:3

          1 | import { test, expect } from '@playwright/test';
          2 |
        > 3 | test.only('beranda menampilkan judul dan versi', async ({ page }) => {
            |      ^
          4 |   await page.goto('/');
          5 |
          6 |   await expect(page).toHaveTitle('Kedai Buku');

        [exit 1]
        `,
        {
          caption:
            'Seluruh suite, tanpa dan dengan `CI=true`. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Tanpa CI, seluruh suite menyusut menjadi satu test, dan ringkasannya tetap hijau. Kalau perubahan itu ikut di-commit, CI tanpa `forbidOnly` akan melaporkan suite lulus padahal semua test lain tidak pernah berjalan. Dengan `forbidOnly`, putaran langsung ditolak dan baris yang bermasalah ditunjuk. Hapus kembali `.only` sebelum melanjutkan.',
      ),

      h2('3. Periksa workflow sebelum dikirim'),
      p(
        'Kesalahan di file workflow baru ketahuan setelah push, dan setiap percobaan memakan satu commit. actionlint memeriksanya di komputer sendiri. Cara termudah menjalankannya tanpa memasang apa pun adalah lewat image Docker resminya.',
      ),
      code(
        'bash',
        `
        $ docker run --rm -v "$(pwd):/repo" -w /repo rhysd/actionlint:1.7.12
        `,
        { caption: 'Tidak ada keluaran berarti tidak ada masalah yang ditemukan.' },
      ),
      p('Sekarang coba salah ketik yang sangat mudah terjadi, `run-on` alih-alih `runs-on`.'),
      code(
        'text',
        `
        $ docker run --rm -v "$(pwd):/repo" -w /repo rhysd/actionlint:1.7.12
        .github/workflows/test.yml:12:3: "runs-on" section is missing in job "test" [syntax-check]
           |
        12 |   test:
           |   ^~~~~
        .github/workflows/test.yml:13:5: unexpected key "run-on" for "job" section. expected one of "concurrency", "container", "continue-on-error", "defaults", "env", "environment", "if", "name", "needs", "outputs", "permissions", "runs-on", "secrets", "services", "snapshot", "steps", "strategy", "timeout-minutes", "uses", "with" [syntax-check]
           |
        13 |     run-on: ubuntu-24.04
           |     ^~~~~~~
        [exit 1]
        `,
        { caption: 'Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'actionlint juga mengenal input action populer, tetapi hanya untuk versi yang ada di databasenya. Ganti `persist-credentials` menjadi `persist-credential`, tanpa huruf s, lalu periksa sekali dengan `checkout@v7` dan sekali dengan `checkout@v4`.',
      ),
      code(
        'bash',
        `
        $ docker run --rm -v "$(pwd):/repo" -w /repo rhysd/actionlint:1.7.12
        `,
        { caption: 'Dengan `actions/checkout@v7`. Tidak ada keluaran.' },
      ),
      code(
        'text',
        `
        $ docker run --rm -v "$(pwd):/repo" -w /repo rhysd/actionlint:1.7.12
        .github/workflows/test.yml:21:11: input "persist-credential" is not defined in action "actions/checkout@v4". available inputs are "clean", "fetch-depth", "fetch-tags", "filter", "github-server-url", "lfs", "path", "persist-credentials", "ref", "repository", "set-safe-directory", "show-progress", "sparse-checkout", "sparse-checkout-cone-mode", "ssh-key", "ssh-known-hosts", "ssh-strict", "ssh-user", "submodules", "token" [action]
           |
        21 |           persist-credential: false
           |           ^~~~~~~~~~~~~~~~~~~
        [exit 1]
        `,
        { caption: 'Dengan `actions/checkout@v4`. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Salah ketik yang sama lolos di v7 dan tertangkap di v4. actionlint 1.7.12 belum mengenal daftar input checkout v7, jadi diamnya bukan bukti bahwa input-nya benar. Untuk action versi baru, cocokkan nama input dengan README action itu sendiri.',
      ),

      h2('4. Menirukan job di komputer sendiri'),
      p(
        'Setelah commit, buat repository kosong di GitHub, lalu ikuti perintah push yang ditampilkan GitHub. Workflow langsung berjalan, dan hasilnya terlihat di tab Actions.',
      ),
      callout(
        'info',
        'Tentang keluaran di bawah',
        'Penulis tidak menjalankan workflow ini di server GitHub. Keluaran di bawah berasal dari replay job yang sama di komputer penulis, memakai image yang sama, sebagai pengguna 1001, dengan `CI=true`, dari salinan bersih repository. Karena semua step berjalan di dalam image, replay ini setara dengan isi job-nya. Yang tidak ikut ditirukan adalah step `checkout` dan `upload-artifact`, karena keduanya hanya berjalan di GitHub.',
      ),
      code(
        'text',
        `
        $ id -u; node --version; git log --oneline -1
        1001
        v24.21.0
        4a67c5e Suite Playwright untuk Kedai Buku
        $ npm ci

        added 6 packages, and audited 7 packages in 49s

        found 0 vulnerabilities
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc
        `,
        {
          caption:
            'Replay job. Perintah pertama hanya memastikan pengguna, versi Node, dan commit yang diuji.',
        },
      ),
      code(
        'text',
        `
          52 passed (32.9s)
        $ ls playwright-report
        data
        index.html
        `,
        {
          caption:
            'Akhir step test. Folder ini yang diunggah sebagai artifact `laporan-playwright`.',
        },
      ),
      p(
        'Lima puluh dua test lulus, termasuk test visual, karena baseline-nya dibuat di image yang sama. Di antaranya ada kegagalan yang diharapkan dari `test.fail`, yang di reporter list tampil dengan tanda silang tetapi dihitung sebagai lulus, seperti sejak sub-bab 3.1.',
      ),

      h2('Rangkuman'),
      ul(
        'CI menjalankan suite pada setiap push dan pull request, sehingga tidak ada lagi yang bergantung pada ingatan.',
        '`.gitignore` menahan dependency, hasil test, token, dan database keluar dari repository, sementara baseline screenshot ikut di-commit.',
        'Job berjalan di image resmi Playwright, sehingga Node, browser, dan font sama dengan tempat baseline dibuat.',
        'Izin token dibatasi `contents: read`, dan laporan tetap diunggah walaupun test gagal.',
        'actionlint menangkap kesalahan struktur, tetapi diamnya untuk input action versi baru bukan bukti kebenaran.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Versi pertama `.gitignore` di sebuah tim menulis `aplikasi/kedai.db`, karena di sanalah database Kedai Buku seharusnya berada. Sebelum commit pertama, `git status` diperiksa.',
      ),
      code(
        'bash',
        `
        $ git add .
        $ git status --short | grep -v "latihan/\\|tests/"
        A  .gitignore
        A  aplikasi/halaman.html
        A  aplikasi/kedai.mjs
        A  aplikasi/periksa.mjs
        A  kedai.db
        A  package-lock.json
        A  package.json
        A  playwright.config.ts
        A  tsconfig.json
        $ git rm -q --cached kedai.db
        $ git status --short | grep -v "latihan/\\|tests/"
        AM .gitignore
        A  aplikasi/halaman.html
        A  aplikasi/kedai.mjs
        A  aplikasi/periksa.mjs
        A  package-lock.json
        A  package.json
        A  playwright.config.ts
        A  tsconfig.json
        `,
        {
          caption:
            'Dengan `.gitignore` versi sempit, lalu setelah polanya diganti menjadi `kedai.db`.',
        },
      ),
      p(
        'Ada `kedai.db` di akar folder. Itu sisa dari studi kasus sub-bab 5.3, saat server dijalankan tanpa `cwd` dan menulis database di folder yang salah. Pola `aplikasi/kedai.db` memuat garis miring di tengah, dan menurut dokumentasi git, pola seperti itu hanya berlaku relatif terhadap letak `.gitignore`. Pola `kedai.db` tanpa folder cocok di tingkat mana pun. Setelah polanya diganti, `git rm --cached` mengeluarkan file yang terlanjur ditambahkan tanpa menghapusnya dari disk.',
      ),
      p(
        'Kebiasaan yang menyelamatkan tim ini sederhana, membaca daftar `git status` sebelum commit pertama, bukan langsung `git add .` lalu commit. Database berisi akun dan password hash yang ikut ke GitHub tidak bisa ditarik kembali hanya dengan menghapusnya di commit berikutnya, karena riwayat git tetap menyimpannya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`unexpected key "run-on" for "job" section`',
            'Salah ketik nama kunci di workflow',
            'Ikuti daftar kunci yang disebut actionlint',
          ],
          [
            '`no project was found in any parent directories`',
            'actionlint dijalankan di folder yang belum menjadi repository git',
            'Jalankan `git init` lebih dulu',
          ],
          [
            "`item focused with '.only' is not allowed due to the 'forbidOnly' option`",
            '`test.only` tertinggal di salah satu file',
            'Hapus `.only` di baris yang ditunjuk',
          ],
          [
            "`A snapshot doesn't exist` di CI",
            'Folder `-snapshots` tidak ikut di-commit',
            'Periksa dengan `git ls-files tests` lalu commit baseline-nya',
          ],
          [
            'Test visual gagal di CI dengan ukuran gambar berbeda',
            'Baseline dibuat di luar image',
            'Buat ulang baseline dengan perintah docker sub-bab 5.4',
          ],
        ],
      ),
      p(
        'Kalau actionlint diam tetapi job tetap gagal di GitHub, bacalah log step yang gagal di tab Actions, lalu tirukan step itu di image yang sama. Kesalahan di dalam step, misalnya test yang gagal, tidak pernah ditangkap actionlint karena ia hanya membaca file workflow.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Tidak menulis `permissions`',
            'Workflow tetap berjalan',
            'Token workflow mendapat izin bawaan yang bisa lebih luas dari yang dibutuhkan',
          ],
          [
            'Mengunggah laporan tanpa `!cancelled()`',
            'Step upload sudah ada',
            'Step itu dilewati saat test gagal, tepat saat laporannya dibutuhkan',
          ],
          [
            'Memakai `npm install` di CI',
            'Perintahnya sama dengan di komputer sendiri',
            '`npm install` boleh mengubah lockfile, sedangkan `npm ci` memasang persis isinya',
          ],
          [
            'Meng-commit `playwright/.auth`',
            'Setup lebih cepat di CI',
            'Token login ikut tersimpan di riwayat repository',
          ],
          [
            'Membiarkan workflow tanpa `timeout-minutes`',
            'Suite biasanya cepat',
            'Job yang macet berjalan sampai 360 menit',
          ],
        ],
      ),
      p(
        'Kesalahan keempat paling berbahaya di daftar ini. File di `playwright/.auth` berisi token yang bisa dipakai siapa pun untuk masuk sebagai akun test. Untuk Kedai Buku di komputer sendiri akibatnya kecil, tetapi kebiasaan yang sama di aplikasi sungguhan membocorkan akses ke server bersama.',
      ),
      callout(
        'tip',
        'Rahasia di CI',
        'Kalau suatu saat test butuh password atau API key, simpan di Settings repository bagian Secrets, lalu baca di workflow lewat `secrets`. Jangan pernah menulisnya di file workflow atau di kode test, karena keduanya ikut di-commit.',
      ),
      references(
        {
          label: 'Workflow syntax for GitHub Actions',
          href: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax',
          source: 'GitHub Docs',
          note: 'on, permissions, runs-on, container, timeout-minutes, dan steps.',
        },
        {
          label: 'Running jobs in a container',
          href: 'https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/run-jobs-in-a-container',
          source: 'GitHub Docs',
          note: 'Cara kerja container job.',
        },
        {
          label: 'Use GITHUB_TOKEN for authentication in workflows',
          href: 'https://docs.github.com/en/actions/tutorials/authenticate-with-github_token',
          source: 'GitHub Docs',
          note: 'Anjuran izin paling kecil untuk token workflow.',
        },
        {
          label: 'Expressions',
          href: 'https://docs.github.com/en/actions/reference/workflows-and-actions/expressions',
          source: 'GitHub Docs',
          note: 'success() bawaan dan fungsi cancelled().',
        },
        {
          label: 'Variables',
          href: 'https://docs.github.com/en/actions/reference/workflows-and-actions/variables',
          source: 'GitHub Docs',
          note: 'Variabel CI yang selalu bernilai true.',
        },
        {
          label: 'Continuous Integration',
          href: 'https://playwright.dev/docs/ci',
          source: 'Playwright',
          note: 'Contoh workflow dengan container image resmi.',
        },
        {
          label: 'gitignore',
          href: 'https://git-scm.com/docs/gitignore',
          source: 'Git',
          note: 'Aturan pola dengan dan tanpa garis miring.',
        },
      ),
    ],
  ),
  written(
    'laporan-untuk-tim',
    'Laporan CI yang Terbaca Tim',
    14,
    'Memilih reporter yang berbeda untuk CI dan komputer sendiri, mengubah kegagalan menjadi annotation GitHub, menyimpan hasil JUnit untuk alat lain, dan membuka laporan HTML yang diunduh dari artifact.',
    [
      p(
        'Suite yang berjalan di CI baru berguna kalau kegagalannya terbaca oleh orang yang tidak menjalankannya. Developer yang membuka pull request jarang mau menggulir log ratusan baris untuk mencari satu test yang merah. Manajer rilis ingin tahu berapa yang lulus tanpa membuka apa pun. Tester yang menyelidiki butuh trace dan screenshot. Tiga pembaca ini butuh tiga bentuk laporan.',
      ),
      p(
        'Bayangkan hasil pemeriksaan kesehatan. Pasien menerima ringkasan satu halaman, dokter menerima angka lengkap, dan rumah sakit menyimpan catatan dalam format yang bisa dibaca sistem lain. Isinya sama, bentuknya disesuaikan. Batas analoginya, catatan rumah sakit disimpan bertahun-tahun, sedangkan artifact GitHub punya tanggal kedaluwarsa, dan sub-bab ini akan kembali ke soal itu.',
      ),

      terms(
        {
          term: 'reporter',
          meaning:
            'Bagian Playwright yang mengubah hasil test menjadi keluaran, dibaca "ri-por-ter". Beberapa reporter bisa dipakai sekaligus, misalnya `dot` untuk log, `html` untuk laporan, dan `junit` untuk file XML.',
        },
        {
          term: 'annotation',
          meaning:
            'Pesan yang dibuat GitHub Actions dan dikaitkan ke file serta baris tertentu di repository, dibaca "e-no-tei-syen". Reporter `github` membuatnya dengan mencetak baris berawalan `::error`.',
        },
        {
          term: 'JUnit XML',
          meaning:
            'Format file XML untuk hasil test, dibaca "jei-yunit eks-em-el". Namanya berasal dari framework test Java, tetapi formatnya dibaca banyak layanan CI dan alat pelaporan, apa pun bahasa test-nya.',
        },
        {
          term: 'retention',
          meaning:
            'Lama artifact disimpan sebelum dihapus otomatis, dibaca "ri-ten-syen". `retention-days: 14` berarti laporan bisa diunduh selama dua minggu.',
        },
      ),

      h2('Reporter untuk CI dan untuk komputer sendiri'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          forbidOnly: !!process.env.CI,
          failOnFlakyTests: !!process.env.CI,
          retries: process.env.CI ? 2 : 0,
          workers: process.env.CI ? 1 : undefined,
          ignoreSnapshots: !process.env.CI,
          reporter: process.env.CI
            ? [['dot'], ['github'], ['html', { open: 'never' }], ['junit', { outputFile: 'test-results/junit.xml' }]]
            : [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
          },
          webServer: {
            command: 'node kedai.mjs --ulang',
            cwd: 'aplikasi',
            url: 'http://localhost:3000/api/versi',
            reuseExistingServer: !process.env.CI,
          },
          projects: [
            { name: 'setup', testMatch: '**/*.setup.ts' },
            { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
          ],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      table(
        ['Reporter', 'Di mana', 'Untuk siapa'],
        [
          ['`list`', 'Komputer sendiri', 'Kamu, satu baris per test seperti sejak bab 2'],
          ['`dot`', 'CI', 'Log yang pendek, satu karakter per test'],
          ['`github`', 'CI', 'Developer, lewat annotation di GitHub'],
          ['`html`', 'Keduanya', 'Tester yang menyelidiki, lengkap dengan trace'],
          ['`junit`', 'CI', 'Layanan dan alat lain yang membaca XML'],
        ],
      ),
      p(
        'Untuk melihat hasilnya, buat satu kegagalan yang disengaja. Pakai versi test beranda dari studi kasus sub-bab 2.3, yang mematok nomor versi.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('beranda menampilkan judul dan versi', async ({ page }) => {
          await page.goto('/');

          await expect(page).toHaveTitle('Kedai Buku');
          await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
          await expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.4.2');
        });
        `,
        { filename: 'tests/beranda.spec.ts', caption: 'Sementara, untuk membuat kegagalan.' },
      ),
      code(
        'text',
        `
        $ CI=true npx playwright test tests/beranda.spec.ts tests/katalog.spec.ts --no-deps | cut -c1-110 | grep '^::\\|^[·×F]\\|passed\\|failed'
        ××F
        ::error file=tests/beranda.spec.ts,title=[chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judu
        ::error file=tests/beranda.spec.ts,title=[chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judu
        ::error file=tests/beranda.spec.ts,title=[chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judu
        ······
            Error: expect(locator).toHaveText(expected) failed
            Error: expect(locator).toHaveText(expected) failed
            Error: expect(locator).toHaveText(expected) failed
          1 failed
          6 passed (18.3s)
        ::notice title=🎭 Playwright Run Summary::  1 failed%0A    [chromium] › tests/beranda.spec.ts:3:1 › bera
        `,
        {
          caption:
            'Kedai Buku 1.5.1 dari webServer. Setiap baris `::error` aslinya sangat panjang, jadi `cut` memotongnya di karakter ke-110 dan `grep` hanya menyisakan baris penting.',
        },
      ),
      p(
        'Reporter `dot` mencetak satu karakter per percobaan. Dua tanda silang adalah percobaan yang gagal lalu diulang, dan `F` adalah percobaan ketiga yang juga gagal. Tiga baris `::error` dari reporter `github` mewakili tiga percobaan itu. Baris lengkapnya memuat `file=tests/beranda.spec.ts`, `line=8`, dan seluruh pesan kegagalan, sehingga GitHub bisa menempelkan annotation di baris 8 file itu. Baris terakhir, `::notice`, adalah ringkasan putaran.',
      ),
      code(
        'text',
        `
          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
          6 passed (18.3s)
        ::notice title=🎭 Playwright Run Summary::  1 failed%0A    [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────%0A  6 passed (18.3s)
        [exit 1]
        `,
        {
          caption:
            'Akhir keluaran perintah yang sama tanpa pemotongan. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),

      h2('Hasil JUnit'),
      code(
        'bash',
        `
        $ grep -c "<testcase" test-results/junit.xml
        7
        $ grep -A3 "<failure" test-results/junit.xml
        <failure message="expect(locator).toHaveText(expected) failed" type="expect.toHaveText">
        <![CDATA[  [chromium] › beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────────────

            Error: expect(locator).toHaveText(expected) failed
        `,
        { caption: 'Dari putaran yang sama.' },
      ),
      p(
        'Tujuh `testcase`, satu untuk setiap test, dan satu di antaranya membawa elemen `failure` berisi pesan yang sama dengan log. File ini ditulis untuk mesin, bukan untuk dibaca langsung. Supaya alat lain bisa mengambilnya, simpan sebagai artifact tersendiri.',
      ),
      code(
        'yaml',
        `
        name: Test Kedai Buku

        on:
          push:
            branches: [main]
          pull_request:

        permissions:
          contents: read

        jobs:
          test:
            runs-on: ubuntu-24.04
            timeout-minutes: 15
            container:
              image: mcr.microsoft.com/playwright:v1.64.0-noble
              options: --user 1001
            steps:
              - uses: actions/checkout@v7
                with:
                  persist-credentials: false

              - name: Pasang dependency
                run: npm ci

              - name: Periksa tipe
                run: npm run cek

              - name: Jalankan test
                run: npm run e2e

              - name: Simpan laporan
                uses: actions/upload-artifact@v7
                if: \${{ !cancelled() }}
                with:
                  name: laporan-playwright
                  path: playwright-report/
                  retention-days: 14

              - name: Simpan hasil JUnit
                uses: actions/upload-artifact@v7
                if: \${{ !cancelled() }}
                with:
                  name: hasil-junit
                  path: test-results/junit.xml
                  retention-days: 14
        `,
        { filename: '.github/workflows/test.yml' },
      ),
      p(
        'Hanya step terakhir yang baru. Laporan HTML dan hasil JUnit sengaja dipisah menjadi dua artifact, karena laporan HTML harus berada di akar zip supaya bisa dibuka langsung, seperti di bawah. Periksa lagi workflow-nya dengan actionlint.',
      ),
      code(
        'bash',
        `
        $ docker run --rm -v "$(pwd):/repo" -w /repo rhysd/actionlint:1.7.12
        `,
        { caption: 'Tidak ada keluaran.' },
      ),
      p(
        'Kembalikan `tests/beranda.spec.ts` ke versi yang memeriksa bentuk nomor versi sebelum melanjutkan.',
      ),

      h2('Membuka laporan dari artifact'),
      p(
        'Di halaman ringkasan sebuah putaran workflow, bagian Artifacts berisi `laporan-playwright` dan `hasil-junit`. Artifact diunggah dalam bentuk zip secara bawaan, dan zip laporan HTML bisa dibuka langsung tanpa diekstrak.',
      ),
      code(
        'bash',
        `
        $ npx playwright show-report laporan-playwright.zip

          Serving HTML report at http://localhost:9323. Press Ctrl+C to quit.
        `,
        {
          caption:
            'File zip berisi isi folder `playwright-report`. Tekan tombol Ctrl dan C untuk berhenti.',
        },
      ),
      p(
        'Laporannya sama dengan yang kamu buka sejak sub-bab 2.6, termasuk trace dari percobaan ulang yang direkam `on-first-retry` di CI. Trace itu bisa dibuka dari laporan tanpa mengunduh apa pun lagi.',
      ),

      h2('Rangkuman'),
      ul(
        'Reporter dipilih berdasarkan pembacanya, dan beberapa reporter bisa berjalan sekaligus.',
        'Reporter `github` mengubah kegagalan menjadi annotation yang menunjuk file dan baris.',
        'JUnit XML adalah format untuk alat lain, disimpan sebagai artifact tersendiri.',
        'Laporan HTML dari artifact dibuka langsung dari file zip dengan `show-report`.',
        'Artifact punya masa simpan, jadi bukti penting disalin ke laporan bug selagi masih ada.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang developer menemukan bug di produksi dan bertanya kepada tim QA, apakah test pemesanan pernah gagal tiga minggu lalu, saat perubahan itu digabung. Putaran workflow-nya masih ada di tab Actions dan masih berstatus merah, tetapi laporan HTML-nya sudah tidak bisa diunduh. `retention-days: 14` membuat artifact kedaluwarsa setelah dua minggu, dan trace yang menjelaskan kegagalan itu ikut hilang.',
      ),
      p(
        'Masa simpan pendek bukan kesalahan, karena artifact memakan kuota penyimpanan. Dokumentasi upload-artifact menyebut nilai paling lama 90 hari kecuali diubah di pengaturan repository. Yang perlu diubah adalah kebiasaan tim. Begitu kegagalan di CI dianggap bug, salin pesan kegagalannya, lampirkan trace atau screenshot-nya ke laporan bug seperti QA Basic bab 4, dan tautkan putaran workflow-nya. Laporan bug bertahan lebih lama daripada artifact.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'bash',
        `
        $ npx playwright show-report
        No report found at "/home/kamu/uji-kedai/playwright-report"
        [exit 1]
        $ npx playwright show-report laporan.zip
        No report found at "laporan.zip"
        [exit 1]
        `,
        {
          caption:
            'Folder laporan belum ada, lalu nama zip yang salah. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`No report found at ".../playwright-report"`',
            'Belum ada putaran yang menulis laporan HTML di folder ini',
            'Jalankan test dulu, atau buka file zip dari artifact',
          ],
          [
            '`No report found at "laporan.zip"`',
            'Nama atau letak file zip salah',
            'Periksa nama file hasil unduhan, misalnya dengan `ls`',
          ],
          [
            '`No "index.html" found at the top level of` sebuah zip',
            'Laporan berada di subfolder zip, misalnya karena artifact digabung dengan file lain',
            'Unggah folder `playwright-report/` sebagai artifact sendiri',
          ],
          [
            'Tidak ada annotation di GitHub',
            'Reporter `github` hanya aktif kalau `CI` terisi',
            'Periksa bagian reporter di konfigurasi',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering muncul saat membuka laporan dari komputer lain. Laporan HTML tidak disimpan di repository, karena `playwright-report` ada di `.gitignore`, jadi satu-satunya salinan dari CI adalah artifact.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai reporter `list` di CI',
            'Sama dengan di komputer sendiri',
            'Log CI memanjang satu baris per test, dan baris penting tenggelam',
          ],
          [
            'Hanya membaca ringkasan merah atau hijau',
            'Status sudah jelas',
            'Kegagalan yang diharapkan dari `test.fail` tidak terlihat dari warna saja',
          ],
          [
            'Menyatukan laporan HTML dan JUnit dalam satu artifact',
            'Lebih sedikit file',
            'Laporan tidak lagi berada di akar zip dan tidak bisa langsung dibuka',
          ],
          [
            'Mengandalkan artifact sebagai arsip bukti',
            'Laporannya selalu ada di halaman putaran',
            'Artifact kedaluwarsa sesuai `retention-days`',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sering terjadi di tim yang baru memakai CI. Suite ini menyimpan delapan kegagalan yang diharapkan, dan setiap putaran yang hijau tetap membawa delapan bug yang belum diperbaiki. Sesekali, buka laporan HTML dari putaran yang hijau juga, supaya daftar itu tidak terlupakan.',
      ),
      callout(
        'tip',
        'Satu kalimat untuk developer',
        'Annotation dari reporter `github` memuat pesan assertion apa adanya, misalnya Expected dan Received. Pesan itu hanya sejelas test-nya. Nama test yang menyebut perilaku yang dijanjikan, seperti nama-nama test di kategori ini, membuat annotation terbaca tanpa perlu membuka log.',
      ),
      references(
        {
          label: 'Reporters',
          href: 'https://playwright.dev/docs/test-reporters',
          source: 'Playwright',
          note: 'list, dot, github, html, junit, dan memakai beberapa reporter sekaligus.',
        },
        {
          label: 'Workflow commands',
          href: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands#setting-an-error-message',
          source: 'GitHub Docs',
          note: 'Baris `::error` dan annotation yang dibuatnya.',
        },
        {
          label: 'Downloading workflow artifacts',
          href: 'https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts',
          source: 'GitHub Docs',
          note: 'Bagian Artifacts di ringkasan putaran.',
        },
        {
          label: 'Workflow artifacts',
          href: 'https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts',
          source: 'GitHub Docs',
          note: 'Apa itu artifact dan kapan dipakai.',
        },
      ),
    ],
  ),
  written(
    'praktik-ci-menolak-regresi',
    'Praktik: CI yang Menolak Regresi',
    11,
    'Membuat cabang yang memasang Kedai Buku 1.5.0, membuktikan bahwa job CI menolaknya dengan dua kegagalan yang menunjuk R-02, lalu membandingkannya dengan cabang main yang hijau.',
    [
      p(
        'Sub-bab 4.6 membuktikan bahwa Kedai Buku 1.5.0 membawa regresi R-02, belanja tepat Rp150.000 kembali kena ongkir. Saat itu kamu menemukannya karena sengaja menjalankan suite. Praktik ini menjawab pertanyaan yang lebih penting bagi tim. Kalau seseorang membuka pull request yang memasang 1.5.0, apakah CI menolaknya tanpa ada yang perlu ingat menjalankan apa pun?',
      ),
      p(
        'Praktik ini memakai semua yang dibangun di bab ini. Webserver menyalakan versi di cabang itu, satu worker menghindari bentrokan data, retry membedakan kegagalan tetap dari flaky, baseline visual dibuat di image yang sama, dan reporter CI menunjuk baris yang gagal.',
      ),

      terms(
        {
          term: 'branch',
          meaning:
            'Cabang di git, garis riwayat terpisah yang bisa diubah tanpa menyentuh `main`, dibaca "brenc". Perubahan di cabang digabung lewat pull request setelah diperiksa.',
        },
        {
          term: 'pull request',
          meaning:
            'Permintaan untuk menggabungkan satu cabang ke cabang lain di GitHub, dibaca "pul ri-kwest". Workflow di sub-bab 5.5 berjalan untuk setiap pull request, dan hasilnya tampil di halaman pull request itu.',
        },
      ),

      h2('1. Commit konfigurasi dari sub-bab 5.6'),
      p(
        'Konfigurasi reporter dan workflow dengan artifact JUnit masih berupa perubahan yang belum di-commit. Simpan dulu di `main`, lalu buat cabang baru yang memasang `kedai.mjs` dari folder `kedai-buku-1.5.0` milikmu.',
      ),
      code(
        'bash',
        `
        $ git status --short
         M .github/workflows/test.yml
         M playwright.config.ts
        $ git commit -q -am 'Reporter untuk CI' && git log --oneline
        6ca452b Reporter untuk CI
        4a67c5e Suite Playwright untuk Kedai Buku
        $ git switch -c coba-1.5.0
        Switched to a new branch 'coba-1.5.0'
        $ cp ../kedai-buku-1.5.0/kedai.mjs aplikasi/kedai.mjs
        $ git diff --stat
         aplikasi/kedai.mjs | 4 ++--
         1 file changed, 2 insertions(+), 2 deletions(-)
        $ git commit -q -am 'Kedai Buku 1.5.0' && git log --oneline
        f3be153 Kedai Buku 1.5.0
        6ca452b Reporter untuk CI
        4a67c5e Suite Playwright untuk Kedai Buku
        `,
        { caption: 'Dari folder `uji-kedai`, dimulai di cabang `main`.' },
      ),
      p(
        'Dua baris yang berubah adalah dua baris yang sama dengan sub-bab 4.6, nomor versi dan tanda pembanding ongkir. Di project nyata, cabang seperti ini biasanya berisi perubahan developer, dan kamu tidak tahu sebelumnya bahwa ada regresi di dalamnya.',
      ),

      h2('2. Jalankan job di cabang 1.5.0'),
      p(
        'Kirim cabang ini ke GitHub dan buka pull request ke `main`, maka workflow berjalan dengan sendirinya. Untuk melihat hasilnya di komputer sendiri, jalankan perintah test di image yang sama dengan `CI=true`, seperti perintah docker sub-bab 5.4.',
      ),
      code(
        'text',
        `
        $ docker run --rm --ipc=host --user "$(id -u):$(id -g)" -e HOME=/tmp -e CI=true -v "$(pwd)":/work -w /work mcr.microsoft.com/playwright:v1.64.0-noble npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 52 tests using 1 worker
        ·········································××F
        `,
        {
          caption:
            'Cabang `coba-1.5.0`. Potongan awal. Baris `::error` dari reporter github tidak ditampilkan.',
        },
      ),
      code(
        'text',
        `
          2 failed
            [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir ────────────────
            [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi ───────────────────
          50 passed (51.5s)
        `,
        { caption: 'Potongan ringkasan. Perintahnya keluar dengan exit code 1.' },
      ),
      p(
        'Dua test gagal, masing-masing tiga kali. Pola `××F` dari sub-bab 5.6 berarti kegagalannya tidak hilang saat diulang, jadi ini bukan flaky. Keduanya menguji hal yang sama dari dua lapisan, test UI pesanan dari sub-bab 3.4 dan test API R-02 dari sub-bab 4.6.',
      ),
      code(
        'text',
        `
          1) [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir ───────────────

            Error: expect(locator).toContainText(expected) failed

            Locator: locator('#pesan-pesanan')
            Expected substring: "Subtotal Rp150.000, potongan Rp0, ongkir Rp0, total Rp150.000"
            Received string:    "Pesanan #11 dibuat. Subtotal Rp150.000, potongan Rp0, ongkir Rp15.000, total Rp165.000"
            Timeout: 5000ms
        `,
        { caption: 'Kegagalan pertama, dari halaman.' },
      ),
      code(
        'text',
        `
          2) [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi ──────────────────

            Error: expect(received).toMatchObject(expected)

            - Expected  - 2
            + Received  + 2

              Object {
            -   "ongkir": 0,
            +   "ongkir": 15000,
                "potongan": 0,
            -   "total": 150000,
            +   "total": 165000,
              }
        `,
        { caption: 'Kegagalan kedua, dari API.' },
      ),
      p(
        'Kedua pesan menyebut angka yang sama, ongkir 15.000 dan total 165.000 untuk belanja tepat Rp150.000. Di GitHub, kedua kegagalan ini menjadi annotation di baris yang ditunjuk, dan pull request-nya menampilkan pemeriksaan yang gagal. Kalau repository mewajibkan pemeriksaan itu lulus lewat branch protection, pull request-nya tidak bisa digabung sampai hijau. Laporan HTML di artifact menyimpan trace percobaan ulang pertama untuk keduanya.',
      ),

      h2('3. Bandingkan dengan main'),
      code(
        'text',
        `
        $ docker run --rm --ipc=host --user "$(id -u):$(id -g)" -e HOME=/tmp -e CI=true -v "$(pwd)":/work -w /work mcr.microsoft.com/playwright:v1.64.0-noble npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 52 tests using 1 worker
        ····················································
          52 passed (32.9s)
        `,
        { caption: 'Cabang `main`, Kedai Buku 1.5.1.' },
      ),
      p(
        'Perintah yang sama di `main` hijau, lima puluh dua test termasuk test visual. Satu-satunya perbedaan antara dua putaran adalah dua baris di `kedai.mjs`, dan CI menemukannya tanpa ada yang membaca diff-nya.',
      ),
      callout(
        'info',
        'Tentang keluaran di atas',
        'Kedua putaran dijalankan penulis di komputernya dengan perintah docker di atas. Untuk memastikan hasilnya tidak bergantung pada isi folder kerja, job yang sama juga diulang dari salinan bersih repository sebagai pengguna 1001, dengan `npm ci` lebih dulu seperti di workflow. Ringkasannya sama, 2 gagal dan 50 lulus di cabang 1.5.0, serta 52 lulus di `main`. Penulis tidak menjalankan workflow ini di server GitHub.',
      ),
      table(
        ['Cabang', 'Kedai Buku', 'Hasil', 'Arti untuk pull request'],
        [
          ['`main`', '1.5.1', '52 lulus', 'Aman digabung'],
          ['`coba-1.5.0`', '1.5.0', '2 gagal, 50 lulus', 'Ditahan sampai R-02 diperbaiki'],
        ],
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          ['5.1 Flaky test', 'Membedakan kegagalan tetap dari kegagalan acak'],
          ['5.2 Retry', 'Pola `××F`, tiga percobaan yang semuanya gagal'],
          ['5.3 Paralel dan webServer', 'Versi Kedai Buku diambil dari cabang, satu worker di CI'],
          ['5.4 Visual comparison', 'Test visual lulus karena baseline dibuat di image yang sama'],
          ['5.5 GitHub Actions', 'Job yang sama berjalan untuk setiap pull request'],
          ['5.6 Laporan', 'Ringkasan, annotation, dan artifact untuk tim'],
        ],
      ),
      checklist(
        'qa-automation/andal-dan-ci/praktik',
        'Checklist praktik 5.7',
        'Cabang `coba-1.5.0` hanya mengubah `aplikasi/kedai.mjs`, dan `git diff --stat` menunjukkan dua baris',
        'Di cabang 1.5.0, job gagal dengan test pesanan UI dan R-02, masing-masing tiga percobaan',
        'Kedua pesan kegagalan menyebut ongkir 15.000 untuk belanja tepat Rp150.000',
        'Di cabang `main`, perintah yang sama lulus dengan 52 test',
        'Workflow lolos actionlint, dan baseline visual di repository dibuat dengan image resmi',
        'Latihan tambahan, kalau punya akun GitHub, push kedua cabang, buka pull request dari `coba-1.5.0`, lalu unduh laporan HTML dari artifact-nya',
      ),

      h2('Rangkuman'),
      ul(
        'CI menahan regresi R-02 di pull request tanpa ada yang perlu ingat menjalankan suite.',
        'Kegagalan yang muncul di setiap percobaan adalah kegagalan tetap, bukan flaky.',
        'Satu bug yang tertangkap di dua lapisan, UI dan API, memperkuat buktinya.',
        'Perintah docker dengan image yang sama dengan CI menirukan job di komputer sendiri.',
        'Perbandingan dengan `main` memastikan kegagalan berasal dari perubahan di cabang, bukan dari lingkungan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di sebuah tim, pull request dengan regresi seperti ini ditandai merah, lalu seseorang menekan tombol untuk menjalankan ulang job, berharap hijau. Job itu gagal lagi dengan pesan yang sama. Pengulangan manual seperti itu adalah versi kasar dari retry, dan seperti di sub-bab 5.2, ia tidak mengubah kegagalan yang tetap.',
      ),
      p(
        'Langkah yang benar adalah langkah di praktik ini. Baca pesan kegagalan, bandingkan dengan cabang yang hijau, lalu laporkan sebagai bug dengan bahasa failure dari QA Basic bab 4, misalnya "belanja tepat Rp150.000 dikenai ongkir Rp15.000, padahal R-02 menjanjikan gratis ongkir". Laporan seperti itu langsung menunjuk dua baris di diff, dan developer bisa memperbaikinya tanpa menebak.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            'Cabang 1.5.0 ternyata hijau',
            '`kedai.mjs` tidak tersalin, atau server lain ikut terpakai',
            'Periksa `git diff --stat`, lalu pastikan menjalankan dengan `CI=true` supaya server selalu baru',
          ],
          [
            'Test visual ikut gagal dengan ukuran gambar berbeda',
            'Baseline dibuat di luar image',
            'Buat ulang baseline dengan perintah docker sub-bab 5.4 di `main`',
          ],
          [
            'Kegagalan berbeda di setiap putaran',
            'Ada flaky test, bukan regresi',
            'Kembali ke sub-bab 5.1 dan ulangi dengan `--repeat-each`',
          ],
          [
            '`Your local changes to the following files would be overwritten by checkout`',
            'File yang berbeda di dua cabang masih punya perubahan yang belum di-commit',
            'Commit atau kembalikan perubahan itu dulu, lalu periksa `git status`',
          ],
        ],
      ),
      p(
        'Baris pertama mengingatkan pada sub-bab 5.3. Kalau kamu menjalankan `npm run e2e` langsung, tanpa docker dan tanpa `CI=true`, `reuseExistingServer` memakai server apa pun yang sedang berjalan di port 3000, dan cabang 1.5.0 bisa diuji dengan server 1.5.1 yang tertinggal di terminal lain.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan ulang job merah sampai hijau',
            'Kadang memang berhasil',
            'Kegagalan tetap tidak berubah, dan yang hijau setelah diulang adalah flaky',
          ],
          [
            'Menggabung pull request merah karena "test-nya memang sering gagal"',
            'Suite pernah flaky',
            'Kegagalan tetap ikut lolos bersama kebiasaan itu',
          ],
          [
            'Menandai test R-02 dengan `test.fail` supaya pipeline hijau',
            'Bug-nya sudah diketahui',
            'Regresi yang belum diputuskan ditunda ikut tersembunyi tanpa keputusan siapa pun',
          ],
          [
            'Hanya membaca kegagalan UI',
            'Itu yang terlihat pengguna',
            'Kegagalan API memberi angka yang paling jelas untuk laporan bug',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga berbeda dari pemakaian `test.fail` di bab 3 dan 4. Di sana, bug ditandai setelah ada keputusan untuk menundanya, lengkap dengan alasannya. Regresi yang baru muncul di pull request belum punya keputusan itu, jadi tugas CI adalah menahannya sampai seseorang memutuskan.',
      ),
      references(
        {
          label: 'Pull requests',
          href: 'https://docs.github.com/en/pull-requests/reference/pull-requests',
          source: 'GitHub Docs',
          note: 'Cabang, pull request, dan status pemeriksaan.',
        },
        {
          label: 'About protected branches',
          href: 'https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging',
          source: 'GitHub Docs',
          note: 'Mewajibkan pemeriksaan lulus sebelum pull request digabung.',
        },
        {
          label: 'git-switch',
          href: 'https://git-scm.com/docs/git-switch',
          source: 'Git',
          note: 'Membuat dan berpindah cabang.',
        },
        {
          label: 'Continuous Integration',
          href: 'https://playwright.dev/docs/ci',
          source: 'Playwright',
          note: 'Menjalankan suite Playwright di CI.',
        },
      ),
    ],
  ),
];
