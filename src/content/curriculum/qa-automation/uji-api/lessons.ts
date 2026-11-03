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
 * QA Automation — Chapter 4, seven lessons.
 *
 * The API layer under Kedai Buku's pages: the request fixture, authorization tested from both
 * sides, response shape checked at run time (the promise lesson 1.4 makes), API calls preparing
 * state for UI tests, network mocking with page.route, the QA Basic regression suite as data-driven
 * tests run against 1.4.2, 1.5.0, and 1.5.1, and a practice for the bugs no page can trigger.
 *
 * Same environment as chapters 2 and 3. Kedai Buku 1.5.0 is built by the reader from 1.5.1 by
 * changing two lines, and that copy was compared byte for byte with the 1.5.0 QA Basic tested.
 * Kedai Buku runs from /home/kamu/<folder> so server stack traces show the reader's paths.
 * Transcripts are in plans/kategori-qa-automation/keluaran/bab4-*.txt. Results that contradicted the
 * first design are taught as found: a non-JSON string sent with a JSON content type is re-encoded
 * by Playwright 1.64.0, so B10 is triggered with a Buffer; the mocked 500 on /api/buku surfaced a
 * finding outside QA Basic's list (TypeError at line 121, version footer never filled); and the B8
 * test leaves one shipped order per run on 1.5.1 that no teardown can cancel.
 */
export const lessons: LessonDraft[] = [
  written(
    'fixture-request',
    'Test API dengan Fixture request',
    18,
    'Menulis test API di Playwright dengan fixture request, membandingkannya dengan suite node:test dari bab 1, dan memahami kenapa status 201 saja tidak membuktikan jawaban yang benar.',
    [
      p(
        'Bab 3 berhenti di batas yang jelas. Bug B5, B7, B8, B9, dan B10 tidak bisa dipicu dari halaman, karena formulir menolak jumlah minus, keranjang menggabungkan baris yang sama, dan halaman tidak punya tombol untuk mengubah status pesanan. Bab ini menguji lapisan di bawah halaman, yaitu API Kedai Buku, persis seperti yang kamu lakukan dengan curl di QA Basic sub-bab 3.5 dan dengan `fetch` di bab 1.',
      ),
      p(
        'Playwright punya fixture bawaan untuk ini, `request`. Ia mengirim permintaan HTTP tanpa membuka browser, tetapi tetap memakai semua yang sudah kamu siapkan, yaitu `baseURL`, laporan HTML, trace, dan fixture buatan sendiri. Bayangkan dua cara memeriksa mesin kasir di toko. Cara pertama, berdiri di depan kasir sebagai pembeli, seperti test UI. Cara kedua, membuka panel belakang mesin dan memasukkan angka langsung, seperti test API. Batas analoginya, panel belakang API Kedai Buku terbuka untuk siapa saja yang tahu alamatnya, dan itulah sebabnya bug di lapisan ini sering lebih berbahaya daripada bug di halaman.',
      ),

      terms(
        {
          term: 'request',
          meaning:
            'Fixture bawaan Playwright untuk mengirim permintaan HTTP tanpa browser, dibaca "ri-kwes". Method-nya mengikuti metode HTTP, yaitu `get`, `post`, `patch`, `put`, dan `delete`. Alamat yang diawali garis miring digabung dengan `baseURL`.',
        },
        {
          term: 'APIResponse',
          meaning:
            'Jawaban yang dikembalikan `request`, dibaca "ei-pi-ai ri-spons". `res.status()` adalah kode status, `res.json()` membaca isinya sebagai object, `res.text()` sebagai teks, dan `res.headers()` berisi header-nya.',
        },
        {
          term: 'data',
          meaning:
            'Pilihan di `request.post` untuk isi permintaan, dibaca "deta". Kalau isinya object, Playwright mengubahnya menjadi JSON dan memasang header `Content-Type: application/json` sendiri, jadi tidak perlu `JSON.stringify` seperti di bab 1.',
        },
        {
          term: 'toBeOK',
          meaning:
            'Assertion untuk jawaban yang statusnya 200 sampai 299, dibaca "tu bi o-kei". Kalau gagal, pesannya memuat permintaan, header jawaban, dan isinya, sehingga sebab kegagalan langsung terlihat.',
        },
        {
          term: 'pesan custom assertion',
          meaning:
            'Argumen kedua `expect`, seperti `expect(res.status(), await res.text())`. Teks itu dicetak di baris `Error` saat assertion gagal, sama dengan argumen terakhir `assert.equal` di sub-bab 1.6.',
        },
      ),

      h2('Dua file test API pertama'),
      p(
        'Test API ditulis di folder `tests` dengan akhiran `.spec.ts` seperti test UI, supaya ikut `npm run e2e`. Awalan `api-` di nama file memudahkan menjalankannya terpisah.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('versi aplikasi bisa dibaca', async ({ request }) => {
          const res = await request.get('/api/versi');

          await expect(res).toBeOK();
          expect(await res.json()).toEqual({ versi: expect.stringMatching(/^\\d+\\.\\d+\\.\\d+$/) });
        });

        test('setiap buku punya harga positif', async ({ request }) => {
          const res = await request.get('/api/buku');
          await expect(res).toBeOK();

          const buku = await res.json();
          expect(buku.length).toBeGreaterThan(0);
          for (const b of buku) {
            expect(b.harga, \`harga \${b.judul}\`).toBeGreaterThan(0);
          }
        });
        `,
        { filename: 'tests/api-katalog.spec.ts' },
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('umur 17 boleh mendaftar', async ({ request }) => {
          const res = await request.post('/api/daftar', {
            data: { nama: 'Rina', email: \`rina\${Date.now()}@contoh.id\`, umur: 17, password: 'rahasia123' },
          });

          expect(res.status(), await res.text()).toBe(201);
        });

        test('umur 16 ditolak server', async ({ request }) => {
          const res = await request.post('/api/daftar', {
            data: { nama: 'Rina', email: \`rina\${Date.now()}@contoh.id\`, umur: 16, password: 'rahasia123' },
          });

          expect(res.status()).toBe(422);
          expect(await res.json()).toEqual({
            error: 'Data tidak valid',
            masalah: ['umur harus 17 sampai 100 tahun'],
          });
        });
        `,
        { filename: 'tests/api-daftar.spec.ts' },
      ),
      p(
        "Test meminta `request` di kurung kurawal, seperti meminta `page`. `request.get('/api/versi')` mengirim `GET` ke `http://localhost:3000/api/versi`. `toEqual` dengan `expect.stringMatching(...)` memeriksa bentuk isinya, sebuah object dengan satu property `versi` yang berisi tiga angka bertitik, tanpa mengunci nomor versinya. Test harga memakai pesan custom `harga ${b.judul}`, supaya kegagalan menyebut buku mana yang bermasalah.",
      ),
      p(
        'Test umur 17 adalah test bab 1 yang ditulis ulang. Bedanya hanya tiga. Alamatnya cukup `/api/daftar`, isi permintaan ditulis sebagai object di `data`, dan pesan custom berisi `await res.text()`, isi jawaban apa adanya. Test umur 16 melengkapi sub-bab 3.2. Di sana browser menahan umur 16. Di sini permintaan dikirim langsung ke server, dan server juga harus menolaknya dengan pesan yang tepat.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/api-katalog.spec.ts tests/api-daftar.spec.ts --no-deps

        Running 4 tests using 2 workers

          ✓  2 [chromium] › tests/api-katalog.spec.ts:3:1 › versi aplikasi bisa dibaca (41ms)
          ✘  1 [chromium] › tests/api-daftar.spec.ts:3:1 › umur 17 boleh mendaftar (57ms)
          ✓  3 [chromium] › tests/api-katalog.spec.ts:10:1 › setiap buku punya harga positif (23ms)
          ✓  4 [chromium] › tests/api-daftar.spec.ts:11:1 › umur 16 ditolak server (32ms)


          1) [chromium] › tests/api-daftar.spec.ts:3:1 › umur 17 boleh mendaftar ───────────────────────────

            Error: {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}

            expect(received).toBe(expected) // Object.is equality

            Expected: 201
            Received: 422

               6 |   });
               7 |
            >  8 |   expect(res.status(), await res.text()).toBe(201);
                 |                                          ^
               9 | });
              10 |
              11 | test('umur 16 ditolak server', async ({ request }) => {
                at /home/kamu/uji-kedai/tests/api-daftar.spec.ts:8:42

            Error Context: test-results/api-daftar-umur-17-boleh-mendaftar-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/api-daftar-umur-17-boleh-mendaftar-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/api-daftar-umur-17-boleh-mendaftar-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/api-daftar.spec.ts:3:1 › umur 17 boleh mendaftar ────────────────────────────
          3 passed (959ms)
        [exit 1]
        `,
        {
          caption:
            'Kedai Buku 1.4.2. `--no-deps` melewati setup project, karena test API tidak memakai file sesi. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Kegagalan umur 17 selesai dalam 57 milidetik, dibanding 5,3 detik untuk bug yang sama lewat browser di sub-bab 2.8. Tidak ada assertion yang menunggu, karena jawaban server sudah lengkap saat dibaca. Baris `Error` di atas `Expected` adalah pesan custom, isi jawaban yang menyebut alasannya.',
      ),

      h2('Kenapa tidak cukup suite bab 1'),
      p('Suite `node:test` dari bab 1 masih ada dan masih menangkap bug yang sama.'),
      code(
        'text',
        `
        $ npm test

        > uji-kedai@1.0.0 test
        > node --test 'tests/**/*.test.ts'

        ✔ katalog berisi lima buku dengan harga positif (34.881878ms)
        ✖ umur 17 boleh mendaftar (6.221696ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 162.344531

        ✖ failing tests:

        test at tests/api.test.ts:19:1
        ✖ umur 17 boleh mendaftar (6.221696ms)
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
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      table(
        ['Hal', 'Suite node:test bab 1', 'Test API Playwright'],
        [
          ['Alamat', 'Ditulis lengkap di setiap file', '`baseURL` dari konfigurasi'],
          ['Isi permintaan', '`JSON.stringify` dan header ditulis sendiri', 'Object di `data`'],
          ['Laporan', 'Hanya terminal', 'Terminal dan laporan HTML'],
          [
            'Saat gagal',
            'Pesan dan stack trace',
            'Pesan, ditambah trace yang mencatat permintaan dan jawabannya',
          ],
          ['Persiapan bersama', 'Ditulis ulang di setiap file', 'Fixture, mulai sub-bab 4.2'],
          ['Dijalankan dengan', '`npm test`', '`npm run e2e`, bersama test UI'],
        ],
      ),
      p(
        'Trace test API mencatat setiap permintaan sebagai langkah. Untuk kegagalan umur 17, daftar langkahnya berisi `POST /api/daftar` dengan isi jawaban 422 di sebelahnya, dan tab Network memuat permintaan itu. Suite bab 1 tetap boleh dipertahankan sebagai contoh, tetapi mulai sekarang test API baru ditulis dengan Playwright, supaya satu laporan berisi semua lapisan.',
      ),

      h2('Rangkuman'),
      ul(
        'Fixture `request` mengirim permintaan HTTP tanpa browser dan memakai `baseURL` dari konfigurasi.',
        'Object di `data` dikirim sebagai JSON, lengkap dengan header-nya.',
        '`toBeOK` memeriksa status 200 sampai 299, dan pesannya memuat seluruh permintaan dan jawaban.',
        'Pesan custom `await res.text()` membuat kegagalan langsung menyebut isi jawaban server.',
        'Test API jauh lebih cepat saat gagal karena tidak ada yang perlu ditunggu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester mengotomasi pemesanan dengan HEMAT10 lewat API. Ia memeriksa status jawaban, karena 201 berarti pesanan dibuat.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('pesanan dengan HEMAT10 diterima', async ({ request }) => {
          const masuk = await request.post('/api/masuk', { data: { email: 'ayu@contoh.id', password: 'rahasia123' } });
          const { token } = await masuk.json();

          const res = await request.post('/api/pesanan', {
            headers: { Authorization: \`Bearer \${token}\` },
            data: { item: [{ bukuId: 2, jumlah: 1 }, { bukuId: 3, jumlah: 1 }], kodeDiskon: 'HEMAT10' },
          });

          expect(res.status()).toBe(201);
        });
        `,
        { filename: 'tests/status-saja.spec.ts' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/status-saja.spec.ts --no-deps

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/status-saja.spec.ts:3:1 › pesanan dengan HEMAT10 diterima (82ms)

          1 passed (544ms)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        'Hijau, di versi yang punya bug B14. Pesanan Dasar Pengujian ditambah Cerpen Senja dengan HEMAT10 adalah aturan A4 di decision table QA Basic sub-bab 2.4, dan di 1.4.2 pesanan itu dibuat dengan ongkir Rp0 padahal seharusnya Rp15.000. Status 201 hanya membuktikan server menerima permintaan dan membuat sesuatu. Ia tidak membuktikan yang dibuat itu benar.',
      ),
      p(
        'Test API yang berguna memeriksa isi jawaban dengan nilai yang dihitung dari requirement, seperti test UI di sub-bab 3.8 memeriksa rincian uang, bukan hanya munculnya pesan. Sub-bab 4.6 menulis ulang pemesanan ini dengan harapan lengkap. Kebiasaan yang mencegahnya, setiap assertion status diikuti satu assertion isi.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ npx playwright test tests/salah-alamat.spec.ts --no-deps

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/salah-alamat.spec.ts:3:1 › daftar buku bisa dibaca (38ms)


          1) [chromium] › tests/salah-alamat.spec.ts:3:1 › daftar buku bisa dibaca ─────────────────────────

            Error: expect(response).toBeOK() failed


            Call log:
            → GET http://localhost:3000/api/bukuu
              user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.8078.4 Safari/537.36
              accept: */*
              accept-encoding: gzip,deflate,br
            ← 404 Not Found
              content-type: application/json; charset=utf-8
              date: Wed, 14 Oct 2026 04:49:27 GMT
              connection: keep-alive
              keep-alive: timeout=5
              transfer-encoding: chunked

            Response text:
            {"error":"Rute tidak ditemukan"}
        `,
        { caption: 'Alamat salah ketik, `/api/bukuu`. Kedai Buku 1.4.2, potongan.' },
      ),
      p(
        'Pesan `toBeOK` adalah yang paling lengkap di antara assertion Playwright. Baris yang diawali `→` adalah permintaan yang dikirim, lengkap dengan alamat dan header-nya. Baris `←` adalah jawaban, `404 Not Found`. `Response text` adalah isinya, "Rute tidak ditemukan", pesan Kedai Buku untuk alamat yang tidak dikenalnya. Ketiganya menjawab pertanyaan pertama setiap kegagalan API, apa yang benar-benar dikirim dan apa yang benar-benar diterima.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`toBeOK() failed` dengan `404 Not Found` dan "Rute tidak ditemukan"',
            'Alamat atau metode salah',
            'Bandingkan alamat di baris `→` dengan dokumentasi API',
          ],
          [
            '`Expected: 201`, `Received: 422` dengan pesan "Data tidak valid"',
            'Server menolak isi permintaan',
            'Baca daftar `masalah` di pesan custom, lalu bandingkan dengan requirement',
          ],
          [
            '`AggregateError: apiRequestContext.get: connect ECONNREFUSED ::1:3000`',
            'Kedai Buku tidak berjalan',
            'Jalankan Kedai Buku',
          ],
          [
            '`SyntaxError: Unexpected token \'<\', "<!doctype "... is not valid JSON`',
            'Jawaban bukan JSON, misalnya halaman HTML dari alamat `/`',
            'Baca dulu dengan `res.text()` untuk melihat isinya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya memeriksa status',
            'Status adalah ringkasan hasil',
            'Pesanan dengan angka salah tetap 201',
          ],
          [
            'Menulis alamat lengkap `http://localhost:3000/...` di setiap test',
            'Begitu cara di bab 1',
            'Pindah port atau server berarti mengubah semua file, padahal `baseURL` cukup satu baris',
          ],
          [
            'Tidak memakai pesan custom',
            'Diff angka sudah terlihat',
            '`422 !== 201` tidak menyebut alasan penolakan',
          ],
          [
            'Menguji aturan bisnis lewat UI padahal bisa lewat API',
            'Lebih mirip pengguna',
            'Lebih lambat, dan bug di server tidak bisa dipisahkan dari bug di halaman',
          ],
          [
            'Membaca `res.json()` sebelum memeriksa status',
            'Isinya yang menarik',
            'Jawaban error bisa berbentuk lain, dan assertion isi gagal dengan pesan yang membingungkan',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah versi API dari studi kasus `toBeVisible()` di sub-bab 2.5. Pemeriksaan yang lulus untuk jawaban sukses maupun jawaban salah tidak memeriksa apa pun yang penting. Status adalah syarat awal, bukan bukti.',
      ),
      callout(
        'tip',
        'Jalankan test API saja',
        'Karena semua file test API diawali `api-`, `npx playwright test tests/api- --no-deps` menjalankan test API saja. Playwright memperlakukan argumen itu sebagai pola nama file. `--no-deps` aman di sini karena test API memakai token sendiri, berbeda dengan peringatan untuk test UI di sub-bab 3.5.',
      ),
      references(
        {
          label: 'API testing',
          href: 'https://playwright.dev/docs/api-testing',
          source: 'Playwright',
          note: 'Fixture request, data, dan contoh test API.',
        },
        {
          label: 'APIResponse',
          href: 'https://playwright.dev/docs/api/class-apiresponse',
          source: 'Playwright',
          note: 'status, json, text, dan headers.',
        },
        {
          label: 'toBeOK',
          href: 'https://playwright.dev/docs/api/class-apiresponseassertions#api-response-assertions-to-be-ok',
          source: 'Playwright',
          note: 'Assertion untuk status 200 sampai 299.',
        },
      ),
    ],
  ),
  written(
    'pesanan-dan-otorisasi',
    'Pesanan dan Otorisasi lewat API',
    16,
    'Membuat fixture ayu dan budi yang masuk lewat API dan membereskan pesanannya sendiri, lalu menguji R3.5 dengan otorisasi negatif, yaitu memastikan Ayu benar-benar ditolak saat membaca pesanan Budi.',
    [
      p(
        'Requirement R3.5 berbunyi pendek, pengguna hanya bisa melihat pesanannya sendiri. Di QA Basic sub-bab 3.5, kamu membuktikan dengan curl bahwa Kedai Buku 1.4.2 melanggarnya. Ayu bisa membaca pesanan nomor 1 milik Budi, lengkap dengan isi dan totalnya. Itu bug B9, yang di QA Basic sub-bab 4.2 diberi severity dan priority kritis karena data pelanggan bocor ke siapa saja.',
      ),
      p(
        'Test untuk aturan seperti ini disebut otorisasi negatif. Test positif membuktikan pengguna yang berhak bisa masuk. Test negatif membuktikan pengguna yang tidak berhak benar-benar ditolak, dan yang kedua inilah yang paling sering tidak pernah ditulis. Bayangkan menguji kunci kamar hotel. Mencoba kartu kamarmu sendiri di pintumu membuktikan kartunya bekerja. Mencoba kartumu di pintu kamar sebelah yang membuktikan kuncinya bekerja. Batas analoginya, di Kedai Buku "pintu sebelah" adalah angka di alamat, dan siapa pun bisa mengganti angka itu tanpa menyentuh halaman.',
      ),

      terms(
        {
          term: 'otorisasi negatif',
          meaning:
            'Test yang memastikan pengguna yang tidak berhak ditolak, dibaca "otori-sasi negatif". Contohnya Ayu meminta pesanan milik Budi. Hasil yang benar adalah penolakan di server, bukan sekadar tombol yang disembunyikan di halaman.',
        },
        {
          term: 'IDOR',
          meaning:
            'Insecure Direct Object Reference, dibaca "ai-dor". Kerentanan saat server memberikan data hanya berdasarkan id yang dikirim pengguna, tanpa memeriksa apakah data itu miliknya. B9 adalah IDOR. OWASP menyebut kelompok kerentanan ini Broken Access Control.',
        },
        {
          term: 'token Bearer',
          meaning:
            'Token login yang dikirim di header `Authorization: Bearer ...`, dibaca "beerer". Kedai Buku mengembalikan token dari `POST /api/masuk`, dan setiap permintaan pesanan harus membawanya.',
        },
        {
          term: '401 dan 404',
          meaning:
            'Dua status penolakan yang dipakai Kedai Buku. 401 berarti permintaan tidak membawa login yang sah. Untuk pesanan milik orang lain, 1.5.1 menjawab 404 "Pesanan tidak ditemukan", sama dengan pesanan yang memang tidak ada, sehingga penyerang tidak bisa menebak nomor pesanan mana yang ada.',
        },
        {
          term: 'getter',
          meaning:
            'Method class yang dipanggil seperti property, ditulis dengan kata `get`, dibaca "geter". `get header()` membuat `this.header` menghasilkan object header berisi token pembeli itu, ditulis tanpa tanda kurung.',
        },
      ),

      h2('Fixture pembeli lewat API'),
      p(
        'Test pesanan butuh token, dan setiap pesanan yang dibuat harus dibatalkan, seperti pelajaran sub-bab 3.7. Kali ini semuanya lewat API, tanpa halaman. Buat `tests/api-kedai.ts`.',
      ),
      code(
        'ts',
        `
        import { test as base, expect, type APIRequestContext, type APIResponse } from '@playwright/test';

        type Item = { bukuId: number; jumlah: number };

        export class PembeliApi {
          readonly request: APIRequestContext;
          readonly token: string;
          readonly pesananDibuat: number[] = [];

          constructor(request: APIRequestContext, token: string) {
            this.request = request;
            this.token = token;
          }

          get header() {
            return { Authorization: \`Bearer \${this.token}\` };
          }

          async pesan(item: Item[], kodeDiskon?: string): Promise<APIResponse> {
            const res = await this.request.post('/api/pesanan', { headers: this.header, data: { item, kodeDiskon } });
            if (res.status() === 201) this.pesananDibuat.push((await res.json()).id);
            return res;
          }

          lihat(id: number) {
            return this.request.get(\`/api/pesanan/\${id}\`, { headers: this.header });
          }

          ubahStatus(id: number, status: string) {
            return this.request.patch(\`/api/pesanan/\${id}/status\`, { headers: this.header, data: { status } });
          }
        }

        async function masuk(request: APIRequestContext, email: string, password: string) {
          const res = await request.post('/api/masuk', { data: { email, password } });
          expect(res.status(), await res.text()).toBe(200);
          const data: { token: string } = await res.json();
          return data.token;
        }

        export const test = base.extend<{ ayu: PembeliApi; budi: PembeliApi }>({
          ayu: async ({ request }, use) => {
            const ayu = new PembeliApi(request, await masuk(request, 'ayu@contoh.id', 'rahasia123'));
            await use(ayu);
            for (const id of ayu.pesananDibuat) await ayu.ubahStatus(id, 'dibatalkan');
          },
          budi: async ({ request }, use) => {
            const budi = new PembeliApi(request, await masuk(request, 'budi@contoh.id', 'budi12345'));
            await use(budi);
            for (const id of budi.pesananDibuat) await budi.ubahStatus(id, 'dibatalkan');
          },
        });

        export { expect };
        `,
        { filename: 'tests/api-kedai.ts' },
      ),
      p(
        'Class `PembeliApi` menyimpan `request` dan token seorang pembeli, lalu menyediakan tiga aksi API, `pesan`, `lihat`, dan `ubahStatus`. `pesan` mencatat id setiap pesanan yang berhasil dibuat. Function `masuk` di luar class mengirim email dan password ke `/api/masuk`, memastikan statusnya 200 dengan isi jawaban sebagai pesan, lalu mengembalikan token-nya. Tipe `{ token: string }` di sana adalah janji yang kamu tulis sendiri tentang isi jawaban, seperti pelajaran sub-bab 1.4.',
      ),
      p(
        'Fixture `ayu` dan `budi` masing-masing masuk dengan akun contoh Kedai Buku, menyerahkan `PembeliApi` ke test, lalu membatalkan semua pesanan yang dicatat. Kalau satu test meminta keduanya, Playwright menyiapkan dua pembeli dengan dua token berbeda. Itulah yang dibutuhkan test otorisasi, dua orang yang saling mencoba membaca milik yang lain.',
      ),

      h2('Test otorisasi'),
      code(
        'ts',
        `
        import { test, expect } from './api-kedai.ts';

        test('pesanan tanpa token ditolak', async ({ request }) => {
          const res = await request.get('/api/pesanan/1');

          expect(res.status()).toBe(401);
          expect(await res.json()).toEqual({ error: 'Perlu masuk dulu' });
        });

        test('Budi bisa membaca pesanannya sendiri', async ({ budi }) => {
          const res = await budi.lihat(1);

          expect(res.status()).toBe(200);
          expect(await res.json()).toMatchObject({ id: 1, pengguna_id: 2 });
        });

        test('Ayu tidak bisa membaca pesanan Budi', async ({ ayu }) => {
          const res = await ayu.lihat(1);

          expect(res.status(), await res.text()).toBe(404);
        });

        test('Ayu bisa membaca pesanan yang baru ia buat', async ({ ayu }) => {
          const dibuat = await ayu.pesan([{ bukuId: 3, jumlah: 1 }]);
          const { id } = await dibuat.json();

          const res = await ayu.lihat(id);
          expect(res.status()).toBe(200);
          expect(await res.json()).toMatchObject({ id, status: 'dibuat', item: [{ bukuId: 3, jumlah: 1, harga: 45000 }] });
        });
        `,
        { filename: 'tests/api-pesanan.spec.ts' },
      ),
      p(
        'Empat test, empat sisi R3.5. Tanpa token, permintaan ditolak 401. Budi bisa membaca pesanan nomor 1, pesanan miliknya dari data contoh Kedai Buku. Ayu tidak bisa membaca pesanan yang sama, dan jawaban yang diharapkan 404. Ayu bisa membaca pesanan yang baru ia buat sendiri, dan `toMatchObject` memeriksa bagian isinya yang penting, termasuk daftar buku di dalamnya. Test kedua dan keempat menjaga agar perbaikan B9 tidak berlebihan, misalnya ikut menolak pemilik yang sah.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/api-pesanan.spec.ts --no-deps

        Running 4 tests using 1 worker

          ✓  1 [chromium] › tests/api-pesanan.spec.ts:3:1 › pesanan tanpa token ditolak (33ms)
          ✓  2 [chromium] › tests/api-pesanan.spec.ts:10:1 › Budi bisa membaca pesanannya sendiri (64ms)
          ✘  3 [chromium] › tests/api-pesanan.spec.ts:17:1 › Ayu tidak bisa membaca pesanan Budi (60ms)
          ✓  4 [chromium] › tests/api-pesanan.spec.ts:23:1 › Ayu bisa membaca pesanan yang baru ia buat (96ms)


          1) [chromium] › tests/api-pesanan.spec.ts:17:1 › Ayu tidak bisa membaca pesanan Budi ─────────────

            Error: {"id":1,"pengguna_id":2,"subtotal":170000,"potongan":17000,"ongkir":0,"total":153000,"status":"dibayar","item":[{"bukuId":1,"jumlah":2,"harga":85000}]}

            expect(received).toBe(expected) // Object.is equality

            Expected: 404
            Received: 200

              18 |   const res = await ayu.lihat(1);
              19 |
            > 20 |   expect(res.status(), await res.text()).toBe(404);
                 |                                          ^
              21 | });
              22 |
              23 | test('Ayu bisa membaca pesanan yang baru ia buat', async ({ ayu }) => {
                at /home/kamu/uji-kedai/tests/api-pesanan.spec.ts:20:42

            Error Context: test-results/api-pesanan-Ayu-tidak-bisa-membaca-pesanan-Budi-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/api-pesanan-Ayu-tidak-bisa-membaca-pesanan-Budi-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/api-pesanan-Ayu-tidak-bisa-membaca-pesanan-Budi-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/api-pesanan.spec.ts:17:1 › Ayu tidak bisa membaca pesanan Budi ──────────────
          3 passed (1.1s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'B9 tertangkap. `Received: 200`, dan pesan custom berisi seluruh pesanan Budi. Di Kedai Buku 1.5.1, keempatnya lulus.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/api-pesanan.spec.ts --no-deps

        Running 4 tests using 1 worker

          ✓  1 [chromium] › tests/api-pesanan.spec.ts:3:1 › pesanan tanpa token ditolak (33ms)
          ✓  2 [chromium] › tests/api-pesanan.spec.ts:10:1 › Budi bisa membaca pesanannya sendiri (64ms)
          ✓  3 [chromium] › tests/api-pesanan.spec.ts:17:1 › Ayu tidak bisa membaca pesanan Budi (49ms)
          ✓  4 [chromium] › tests/api-pesanan.spec.ts:23:1 › Ayu bisa membaca pesanan yang baru ia buat (68ms)

          4 passed (683ms)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),

      h2('Rangkuman'),
      ul(
        'Otorisasi negatif menguji bahwa pengguna yang tidak berhak ditolak di server.',
        'Setiap aturan akses diuji dari beberapa sisi, tanpa login, pemilik, dan orang lain.',
        'Fixture yang masuk lewat API memberi setiap test pembeli dengan token sendiri.',
        'Pesanan yang dibuat lewat API dibatalkan di teardown, sama seperti fixture UI di sub-bab 3.7.',
        'Status penolakan mengikuti desain aplikasi. Kedai Buku 1.5.1 sengaja memakai 404 untuk pesanan orang lain.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Baca lagi baris `Error` di kegagalan B9. Isinya pesanan Budi lengkap, subtotal, total, status, dan buku yang dibelinya. Pesan custom `await res.text()` sangat membantu di sini, karena membuktikan bug-nya tanpa langkah tambahan. Tetapi pesan yang sama ikut tercetak di terminal, tersimpan di laporan HTML, di `error-context.md`, dan di trace.',
      ),
      p(
        'Untuk data contoh Kedai Buku, tidak ada yang dirugikan. Di aplikasi kantor yang diuji terhadap environment berisi data pelanggan sungguhan, test otorisasi yang gagal akan menyalin data pelanggan itu ke laporan, lalu laporan itu dibagikan ke grup chat atau diunggah server CI. Bug kebocoran data ikut membocorkan datanya ke tempat lain. Kebiasaan yang mencegahnya, test otorisasi selalu memakai akun dan data yang dibuat khusus untuk pengujian, seperti Ayu dan Budi, dan environment dengan data sungguhan tidak dijadikan target suite otomatis.',
      ),

      h2('Saat error-nya muncul'),
      p('Kalau password di fixture salah ketik, test gagal sebelum baris pertamanya dijalankan.'),
      code(
        'text',
        `
        $ npx playwright test tests/api-pesanan.spec.ts --no-deps -g "Budi bisa"

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/api-pesanan.spec.ts:10:1 › Budi bisa membaca pesanannya sendiri (73ms)


          1) [chromium] › tests/api-pesanan.spec.ts:10:1 › Budi bisa membaca pesanannya sendiri ────────────

            Error: {"error":"Password salah"}

            expect(received).toBe(expected) // Object.is equality

            Expected: 200
            Received: 401

               at api-kedai.ts:36

              34 | async function masuk(request: APIRequestContext, email: string, password: string) {
              35 |   const res = await request.post('/api/masuk', { data: { email, password } });
            > 36 |   expect(res.status(), await res.text()).toBe(200);
                 |                                          ^
              37 |   const data: { token: string } = await res.json();
              38 |   return data.token;
              39 | }
                at masuk (/home/kamu/uji-kedai/tests/api-kedai.ts:36:42)
                at Object.budi (/home/kamu/uji-kedai/tests/api-kedai.ts:48:42)

            Error Context: test-results/api-pesanan-Budi-bisa-membaca-pesanannya-sendiri-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/api-pesanan-Budi-bisa-membaca-pesanannya-sendiri-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/api-pesanan-Budi-bisa-membaca-pesanannya-sendiri-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/api-pesanan.spec.ts:10:1 › Budi bisa membaca pesanannya sendiri ─────────────
        [exit 1]
        `,
        {
          caption:
            'Password Budi di `api-kedai.ts` diganti `budi1234`. Kedai Buku 1.5.1. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Kegagalannya ditunjuk ke `api-kedai.ts:36`, di dalam function `masuk`, dan baris `at Object.budi` memberi tahu fixture mana yang memanggilnya. Pesan custom "Password salah" langsung menyebut sebabnya. Membaca stack trace seperti sub-bab 1.5, dari atas sampai baris pertama milikmu, berlaku juga untuk kegagalan di dalam fixture.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Expected: 200`, `Received: 401`, "Password salah" di dalam `masuk`',
            'Email atau password akun contoh salah ketik',
            'Samakan dengan data awal Kedai Buku',
          ],
          [
            '`{"error":"Perlu masuk dulu"}` pada test yang memakai fixture',
            'Header `Authorization` tidak terkirim, misalnya memanggil `request.get` langsung',
            'Pakai method `PembeliApi`, yang selalu membawa header',
          ],
          [
            '`Expected: 404`, `Received: 200` dengan isi pesanan orang lain',
            'Bug B9, server tidak memeriksa pemilik pesanan',
            'Laporkan sebagai kritis, seperti QA Basic sub-bab 4.2',
          ],
          [
            '`Expected: 404`, `Received: 403`',
            'Aplikasi memilih 403 untuk menolak',
            'Ikuti keputusan desain aplikasi. Yang penting penolakannya, bukan angka persisnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menguji bahwa pemilik bisa membaca pesanannya',
            'Fiturnya bekerja',
            'Kebocoran ke orang lain tidak pernah diperiksa',
          ],
          [
            'Menguji otorisasi dengan menyembunyikan tombol di halaman',
            'Pengguna tidak bisa mengklik',
            'Permintaan API tetap bisa dikirim langsung',
          ],
          [
            'Menulis token hasil login ke kode test',
            'Lebih cepat daripada login setiap kali',
            'Token basi setelah server dijalankan ulang, dan kode test kini berisi kredensial',
          ],
          [
            'Memakai satu akun untuk semua peran',
            'Lebih sedikit yang perlu disiapkan',
            'Test otorisasi butuh dua orang yang berbeda',
          ],
          [
            'Mengharapkan 403 karena itu kode untuk dilarang',
            'Namanya Forbidden',
            'Banyak aplikasi sengaja menjawab 404 supaya keberadaan data tidak terungkap',
          ],
        ],
      ),
      p(
        'Kesalahan kedua mengulang pelajaran sub-bab 3.2 dengan taruhan yang lebih besar. Validasi di browser adalah kenyamanan, dan menyembunyikan tombol juga hanya kenyamanan. Kontrol akses yang sebenarnya hanya ada di server, dan hanya test API yang bisa membuktikannya.',
      ),
      callout(
        'warning',
        'Token tidak dicetak',
        'Fixture ini tidak pernah mencetak token, dan pesan custom di `masuk` hanya berisi jawaban server saat login gagal. Kalau kamu menambahkan `console.log` untuk men-debug, hapus sebelum test disimpan di git, karena keluaran console ikut masuk laporan dan log CI.',
      ),
      references(
        {
          label: 'API testing',
          href: 'https://playwright.dev/docs/api-testing',
          source: 'Playwright',
          note: 'Mengirim header, data, dan memakai request di fixture.',
        },
        {
          label: 'Insecure Direct Object Reference Prevention Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
          source: 'OWASP',
          note: 'Apa itu IDOR seperti B9 dan cara server mencegahnya.',
        },
        {
          label: 'Authorization Testing Automation Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html',
          source: 'OWASP',
          note: 'Mengotomasi test otorisasi dengan beberapa peran pengguna.',
        },
      ),
    ],
  ),
  written(
    'memeriksa-bentuk-respons',
    'Memeriksa Bentuk Respons',
    17,
    'Memeriksa bahwa jawaban API punya bentuk yang dijanjikan saat program berjalan, memilih antara toEqual dan toMatchObject, dan menguji jawaban error yang membocorkan isi server, termasuk jebakan cara Playwright mengirim string.',
    [
      p(
        'Di sub-bab 1.4, kamu menulis tipe `Buku` untuk isi `GET /api/buku`, dan materinya menyebut satu batas penting. Tipe adalah janji yang kamu tulis sendiri. Kalau server suatu hari mengirim `harga` sebagai teks, `tsc` tetap diam, karena tipe sudah dibuang saat program berjalan. Sub-bab itu berjanji pemeriksaan saat berjalan dibahas di bab 4. Inilah tempatnya.',
      ),
      p(
        'Memeriksa bentuk jawaban berbeda dari memeriksa nilainya. Test harga di sub-bab 4.1 memastikan setiap harga lebih dari nol. Test bentuk memastikan setiap buku punya tepat empat property dengan jenis yang benar, sehingga halaman dan aplikasi lain yang membaca jawaban itu tidak tiba-tiba rusak. Bayangkan memeriksa paket kiriman. Membuka dan menghitung isinya adalah memeriksa nilai. Memastikan setiap paket punya label alamat, berat, dan nomor resi di tempat yang sama adalah memeriksa bentuk. Batas analoginya, paket yang bentuknya benar tetap bisa berisi barang yang salah, jadi keduanya tetap dibutuhkan.',
      ),

      terms(
        {
          term: 'kontrak respons',
          meaning:
            'Kesepakatan tentang bentuk jawaban API, yaitu property apa saja yang ada dan apa jenisnya, dibaca "kon-trak ri-spons". Halaman Kedai Buku bergantung padanya, misalnya ia membaca `harga` sebagai angka untuk ditulis dalam rupiah.',
        },
        {
          term: 'expect.any',
          meaning:
            'Pencocok yang menerima nilai apa pun dari jenis tertentu, dibaca "ekspek eni". `expect.any(Number)` cocok dengan 45000 maupun 120000, tetapi tidak dengan teks "45000". Dipakai saat nilainya berubah-ubah tetapi jenisnya tidak.',
        },
        {
          term: 'toEqual dan toMatchObject',
          meaning:
            '`toEqual` menuntut object yang persis sama, tidak boleh ada property kurang atau lebih. `toMatchObject` hanya memeriksa property yang ditulis di harapan, dan mengabaikan sisanya.',
        },
        {
          term: 'Content-Type',
          meaning:
            'Header yang menyebut jenis isi jawaban, dibaca "kon-ten taip". Kedai Buku menjawab `application/json; charset=utf-8`. Header yang salah bisa membuat aplikasi lain salah membaca isinya walau isinya benar.',
        },
        {
          term: 'Buffer',
          meaning:
            'Wadah byte mentah di Node, dibaca "baf-fer". `Buffer.from(\'...\')` mengubah teks menjadi byte yang dikirim persis apa adanya. Dipakai saat test sengaja mengirim isi yang rusak.',
        },
      ),

      h2('Test bentuk'),
      code(
        'ts',
        `
        import { test, expect } from './api-kedai.ts';

        test('setiap buku punya bentuk yang dijanjikan', async ({ request }) => {
          const res = await request.get('/api/buku');
          const buku = await res.json();

          for (const b of buku) {
            expect(b).toEqual({
              id: expect.any(Number),
              judul: expect.any(String),
              harga: expect.any(Number),
              stok: expect.any(Number),
            });
          }
        });

        test('jawaban pesanan baru lengkap dan berupa JSON', async ({ ayu }) => {
          const res = await ayu.pesan([{ bukuId: 3, jumlah: 1 }]);

          expect(res.status()).toBe(201);
          expect(res.headers()['content-type']).toBe('application/json; charset=utf-8');
          expect(await res.json()).toEqual({
            id: expect.any(Number),
            subtotal: 45000,
            potongan: 0,
            ongkir: 15000,
            total: 60000,
            status: 'dibuat',
          });
        });

        test('JSON rusak tidak membocorkan isi server', async ({ request }) => {
          test.fail(true, 'B10, belum diperbaiki sampai 1.5.1');
          const res = await request.post('/api/daftar', {
            headers: { 'Content-Type': 'application/json' },
            data: Buffer.from('{"nama": "Rina",'),
          });

          expect(await res.json()).not.toHaveProperty('detail');
        });
        `,
        { filename: 'tests/api-bentuk.spec.ts' },
      ),
      p(
        'Test pertama memeriksa setiap buku dengan `toEqual` dan `expect.any`. Bentuknya harus persis empat property dengan jenis yang benar, tidak boleh ada yang hilang dan tidak boleh ada yang bertambah, karena property tambahan seperti harga modal bisa jadi data yang tidak seharusnya terlihat pembeli. Test kedua memeriksa jawaban pesanan baru secara lengkap, termasuk header `Content-Type`, dengan `expect.any(Number)` hanya untuk id yang berubah setiap kali.',
      ),
      p(
        'Test ketiga adalah bug B10 dari QA Basic sub-bab 3.4. Kedai Buku menjawab permintaan dengan JSON rusak memakai status 500 dan property `detail` berisi stack trace server. Tidak ada requirement tentang JSON rusak, jadi test ini tidak menebak status apa yang seharusnya. Ia hanya menuntut satu hal yang jelas dari sisi keamanan, jawaban tidak memuat `detail`. B10 belum diperbaiki sampai 1.5.1, sehingga test ini ditandai `test.fail`. Isi permintaannya dikirim sebagai `Buffer`, alasannya ada di studi kasus.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/api-bentuk.spec.ts --no-deps

        Running 3 tests using 1 worker

          ✓  1 [chromium] › tests/api-bentuk.spec.ts:3:1 › setiap buku punya bentuk yang dijanjikan (36ms)
          ✓  2 [chromium] › tests/api-bentuk.spec.ts:17:1 › jawaban pesanan baru lengkap dan berupa JSON (80ms)
          ✘  3 [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server (12ms)

          3 passed (581ms)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        'Untuk melihat apa yang bocor, hapus sementara baris `test.fail` dan jalankan test B10 saja.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/api-bentuk.spec.ts --no-deps -g "JSON rusak"

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server (47ms)


          1) [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server ──────────

            Error: expect(received).not.toHaveProperty(path)

            Expected path: not "detail"

            Received value: "SyntaxError: Expected double-quoted property name in JSON at position 16 (line 1 column 17)
                at JSON.parse (<anonymous>)
                at bacaJson (file:///home/kamu/kedai-buku/kedai.mjs:77:34)
                at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
                at async Server.<anonymous> (file:///home/kamu/kedai-buku/kedai.mjs:205:57)"

              36 |   });
              37 |
            > 38 |   expect(await res.json()).not.toHaveProperty('detail');
                 |                                ^
              39 | });
              40 |
                at /home/kamu/uji-kedai/tests/api-bentuk.spec.ts:38:32

            Error Context: test-results/api-bentuk-JSON-rusak-tidak-membocorkan-isi-server-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/api-bentuk-JSON-rusak-tidak-membocorkan-isi-server-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/api-bentuk-JSON-rusak-tidak-membocorkan-isi-server-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server ───────────
        [exit 1]
        `,
        {
          caption:
            'Tanpa `test.fail`. Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        '`Received value` adalah isi `detail` di jawaban server, stack trace lengkap dengan path file `/home/kamu/kedai-buku/kedai.mjs`, nama function, dan nomor baris. Itu peta isi server yang diberikan cuma-cuma ke siapa pun yang mengirim satu kurung kurawal yang tidak ditutup. Kembalikan baris `test.fail` sesudahnya.',
      ),
      table(
        ['Kebutuhan', 'Assertion', 'Contoh di Kedai Buku'],
        [
          [
            'Bentuk persis, tanpa property tambahan',
            '`toEqual` dengan `expect.any`',
            'Setiap buku di `/api/buku`',
          ],
          [
            'Sebagian property, sisanya tidak penting',
            '`toMatchObject`',
            'Pesanan yang dibaca kembali di sub-bab 4.2',
          ],
          [
            'Satu property ada atau tidak ada',
            '`toHaveProperty` atau `not.toHaveProperty`',
            '`detail` di jawaban error',
          ],
          [
            'Teks yang bentuknya tetap',
            '`expect.stringMatching(...)`',
            'Nomor versi di sub-bab 4.1',
          ],
        ],
      ),

      h2('Rangkuman'),
      ul(
        'Tipe TypeScript tidak memeriksa jawaban server. Assertion saat test berjalan yang memeriksanya.',
        '`toEqual` dengan `expect.any` mengunci bentuk, `toMatchObject` hanya memeriksa bagian yang disebut.',
        'Header seperti `Content-Type` adalah bagian kontrak dan ikut diperiksa.',
        'Jawaban error juga punya kontrak, dan yang terpenting adalah tidak membocorkan isi server.',
        'Isi permintaan yang sengaja rusak dikirim sebagai `Buffer` supaya terkirim apa adanya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Versi pertama test B10 mengirim JSON rusak sebagai teks biasa, karena itulah yang ditulis di curl QA Basic.',
      ),
      code(
        'ts',
        `
        data: '{"nama": "Rina",',
        `,
        { caption: 'Baris `data` di versi pertama, menggantikan `Buffer.from(...)`.' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/api-bentuk.spec.ts --no-deps -g "JSON rusak"

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server (37ms)


          1) [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server ──────────

            Expected to fail, but passed.

            attachment #1: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/api-bentuk-JSON-rusak-tidak-membocorkan-isi-server-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/api-bentuk-JSON-rusak-tidak-membocorkan-isi-server-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/api-bentuk.spec.ts:32:1 › JSON rusak tidak membocorkan isi server ───────────
        [exit 1]
        `,
        {
          caption:
            'Kedai Buku 1.4.2, yang diketahui punya B10. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        '`Expected to fail, but passed.` di versi yang jelas punya B10. Untuk mencari sebabnya, isi jawaban dicetak di test sementara. Dengan teks biasa, server menjawab 422 dengan empat masalah sekaligus, nama, email, umur, dan password. Dengan `Buffer`, server menjawab 500 dengan `detail`. Di Playwright 1.64.0, string yang bukan JSON sah dan dikirim dengan header `application/json` diubah menjadi string JSON sebelum dikirim. Server menerima teks itu sebagai JSON yang sah, sebuah string, sehingga JSON.parse tidak pernah gagal dan B10 tidak pernah terpicu.',
      ),
      p(
        'Dua pelajaran dari sini. Pertama, `test.fail` menangkap kesalahan test itu sendiri. Tanpa anotasi itu, test bertuliskan "tidak membocorkan isi server" akan hijau selamanya dan memberi rasa aman palsu. Kedua, saat test mengirim sesuatu yang sengaja aneh, pastikan yang sampai ke server memang yang dimaksud. Trace menunjukkannya di tab Network bagian Payload, seperti di sub-bab 2.8.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kegagalan yang paling sering di test bentuk adalah memakai `toEqual` untuk object yang punya lebih banyak property dari yang dipedulikan.',
      ),
      code(
        'ts',
        `
        import { test, expect } from './api-kedai.ts';

        test('pesanan yang dibaca kembali', async ({ ayu }) => {
          const { id } = await (await ayu.pesan([{ bukuId: 3, jumlah: 1 }])).json();
          const res = await ayu.lihat(id);

          expect(await res.json()).toEqual({ id, status: 'dibuat', total: 60000 });
        });
        `,
        { filename: 'tests/bentuk-terlalu-ketat.spec.ts' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/bentuk-terlalu-ketat.spec.ts --no-deps

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/bentuk-terlalu-ketat.spec.ts:3:1 › pesanan yang dibaca kembali (112ms)


          1) [chromium] › tests/bentuk-terlalu-ketat.spec.ts:3:1 › pesanan yang dibaca kembali ─────────────

            Error: expect(received).toEqual(expected) // deep equality

            - Expected  -  0
            + Received  + 11

              Object {
                "id": 3,
            +   "item": Array [
            +     Object {
            +       "bukuId": 3,
            +       "harga": 45000,
            +       "jumlah": 1,
            +     },
            +   ],
            +   "ongkir": 15000,
            +   "pengguna_id": 1,
            +   "potongan": 0,
                "status": "dibuat",
            +   "subtotal": 45000,
                "total": 60000,
              }

              5 |   const res = await ayu.lihat(id);
              6 |
            > 7 |   expect(await res.json()).toEqual({ id, status: 'dibuat', total: 60000 });
                |                            ^
              8 | });
              9 |
                at /home/kamu/uji-kedai/tests/bentuk-terlalu-ketat.spec.ts:7:28

            Error Context: test-results/bentuk-terlalu-ketat-pesanan-yang-dibaca-kembali-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/bentuk-terlalu-ketat-pesanan-yang-dibaca-kembali-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/bentuk-terlalu-ketat-pesanan-yang-dibaca-kembali-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/bentuk-terlalu-ketat.spec.ts:3:1 › pesanan yang dibaca kembali ──────────────
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Diff-nya membaca dari sudut harapan. Baris dengan `+` ada di jawaban tetapi tidak di harapan, yaitu `item`, `ongkir`, `pengguna_id`, `potongan`, dan `subtotal`. Ketiga property yang ditulis di harapan sebenarnya cocok semua. Test ini ingin memeriksa sebagian, jadi `toMatchObject` yang tepat, seperti di sub-bab 4.2. Pakai `toEqual` hanya saat property tambahan memang harus dianggap salah, seperti di test bentuk buku.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`toEqual` dengan banyak baris `+` di diff',
            'Jawaban punya property yang tidak disebut di harapan',
            'Pakai `toMatchObject`, atau tambahkan property itu kalau memang bagian kontrak',
          ],
          [
            'Diff berisi `- "harga": Any<Number>` dan `+ "harga": "45000"`',
            'Server mengirim angka sebagai teks',
            'Itu pelanggaran kontrak yang dicari test bentuk. Laporkan',
          ],
          [
            '`Expected to fail, but passed.` pada test JSON rusak',
            'Isi rusak dikirim sebagai string dan diubah Playwright menjadi string JSON',
            'Kirim sebagai `Buffer.from(...)`',
          ],
          [
            'Header `content-type` tidak ditemukan',
            'Nama header ditulis dengan huruf besar',
            '`res.headers()` memakai nama huruf kecil, seperti `content-type`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap tipe TypeScript sudah memeriksa jawaban',
            'Tipe ditulis lengkap',
            'Tipe hilang saat test berjalan, dan jawaban yang salah bentuk tetap lolos',
          ],
          [
            'Menulis nilai persis untuk semua property',
            'Lebih ketat lebih aman',
            'Test patah setiap kali id atau data contoh berubah',
          ],
          [
            'Hanya menguji jawaban sukses',
            'Jawaban error tidak dipakai pengguna',
            'Jawaban error justru tempat stack trace dan detail server bocor',
          ],
          [
            'Menguji JSON rusak dengan mengirim string tanpa memeriksa Payload',
            'Kode test terlihat mengirim isi rusak',
            'Yang sampai ke server bisa berbeda dari yang ditulis di test',
          ],
          [
            'Mengunci status 400 untuk JSON rusak',
            'Itu status yang biasanya dipakai',
            'Requirement tidak menyebutnya, dan test merah karena tebakan, bukan bug',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir mengulang pelajaran sub-bab 3.3 untuk API. Hal yang tidak diatur requirement tidak dijadikan harapan. Test B10 hanya menuntut apa yang jelas dari sisi keamanan, dan pertanyaan tentang status yang tepat diajukan ke pemilik toko.',
      ),
      callout(
        'info',
        'Library validasi skema',
        'Untuk API besar, tim sering memakai library seperti Zod yang dibahas di Frontend Basic sub-bab 8.4, supaya skema ditulis sekali dan dipakai di test maupun aplikasi. Kategori ini tidak menambah dependency baru, karena `toEqual` dan `expect.any` sudah cukup untuk lima jenis jawaban Kedai Buku.',
      ),
      references(
        {
          label: 'GenericAssertions',
          href: 'https://playwright.dev/docs/api/class-genericassertions',
          source: 'Playwright',
          note: 'toEqual, toMatchObject, toHaveProperty, dan expect.any.',
        },
        {
          label: 'APIRequestContext post',
          href: 'https://playwright.dev/docs/api/class-apirequestcontext#api-request-context-post',
          source: 'Playwright',
          note: 'Pilihan data dan cara isinya dikirim.',
        },
        {
          label: 'Error Handling Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html',
          source: 'OWASP',
          note: 'Kenapa jawaban error tidak boleh memuat stack trace.',
        },
      ),
    ],
  ),
  written(
    'menyiapkan-data-lewat-api',
    'Menyiapkan Data lewat API untuk Test UI',
    12,
    'Menggabungkan API dan browser dalam satu test, API untuk menyiapkan keadaan dan browser untuk memeriksa yang dilihat pengguna, termasuk setup project yang masuk lewat API dan bentrokan data saat dua putaran berjalan bersamaan.',
    [
      p(
        'Banyak test UI butuh keadaan tertentu sebelum langkah pertamanya. Test masuk butuh akun yang sudah terdaftar. Test "Stok habis" butuh buku yang stoknya nol. Menyiapkan keadaan itu lewat halaman berarti mengisi formulir pendaftaran dulu, atau mengklik Tambah dan Pesan sekarang berkali-kali, padahal bagian itu bukan yang sedang diuji. Kalau formulir pendaftaran rusak, test masuk ikut merah, dan laporannya menunjuk tempat yang salah.',
      ),
      p(
        'Pola yang dipakai banyak tim adalah menyiapkan keadaan lewat API dan menguji yang dilihat pengguna lewat browser. Bayangkan syuting adegan restoran untuk film. Kru menata meja, piring, dan lilin sebelum kamera menyala, dan yang direkam hanya adegannya. Batas analoginya, kru film merapikan set setelah syuting, sedangkan test baru rapi kalau kamu menulis pembersihannya sendiri, seperti fixture di sub-bab 3.7 dan 4.2.',
      ),

      terms(
        {
          term: 'prasyarat',
          meaning:
            'Keadaan yang harus benar sebelum langkah test dimulai, istilah dari test case di QA Basic sub-bab 2.1. Contohnya akun Rina sudah terdaftar, atau stok Atlas Nusantara nol.',
        },
        {
          term: 'test gabungan',
          meaning:
            'Test yang memakai API untuk menyiapkan prasyarat dan browser untuk langkah serta pemeriksaannya. Ia lebih cepat dan lebih fokus daripada test yang melewati seluruh alur lewat halaman.',
        },
        {
          term: 'environment bersama',
          meaning:
            'Server yang dipakai beberapa orang atau beberapa putaran test sekaligus, misalnya server staging tim. Data di dalamnya bisa berubah oleh siapa pun saat test-mu sedang berjalan.',
        },
      ),

      h2('Setup project lewat API'),
      p(
        'Setup project di sub-bab 3.5 masuk lewat formulir. Formulir Masuk sudah punya test sendiri di sub-bab 3.1, jadi setup cukup meminta token langsung ke API. Ganti isi `tests/masuk.setup.ts`.',
      ),
      code(
        'ts',
        `
        import { test as setup, expect } from '@playwright/test';
        import { mkdirSync, writeFileSync } from 'node:fs';

        setup('masuk sebagai Ayu', async ({ request }) => {
          const res = await request.post('/api/masuk', { data: { email: 'ayu@contoh.id', password: 'rahasia123' } });
          expect(res.status(), await res.text()).toBe(200);

          const { token } = await res.json();
          mkdirSync('playwright/.auth', { recursive: true });
          writeFileSync('playwright/.auth/ayu.json', JSON.stringify({ token }));
        });
        `,
        { filename: 'tests/masuk.setup.ts' },
      ),
      p(
        'Setup ini meminta fixture `request`, bukan `page`, jadi tidak ada browser yang dibuka. File yang ditulisnya sama persis dengan sebelumnya, sehingga fixture `kedai` dari sub-bab 3.6 tidak perlu diubah. Bandingkan waktunya dengan menjalankan project setup saja, sebelum dan sesudah file itu diganti.',
      ),
      code(
        'bash',
        `
        $ npx playwright test --project=setup

        Running 1 test using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (322ms)

          1 passed (791ms)
        `,
        { caption: 'Sebelum, setup lewat formulir. Kedai Buku 1.4.2.' },
      ),
      code(
        'bash',
        `
        $ npx playwright test --project=setup

        Running 1 test using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (75ms)

          1 passed (532ms)
        `,
        { caption: 'Sesudah, setup lewat API.' },
      ),
      p(
        '322 milidetik menjadi 75. Selisihnya kecil untuk satu putaran, tetapi setup ini berjalan di setiap putaran suite, termasuk saat kamu menjalankan satu test berulang kali.',
      ),

      h2('Dua test gabungan'),
      code(
        'ts',
        `
        import { test, expect } from './api-kedai.ts';

        test('akun yang dibuat lewat API bisa masuk lewat formulir', async ({ page, request }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          const res = await request.post('/api/daftar', {
            data: { nama: 'Rina', email, umur: 25, password: 'rahasia123' },
          });
          expect(res.status(), await res.text()).toBe(201);

          await page.goto('/');
          const kotak = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Masuk' }) });
          await kotak.getByLabel('Email').fill(email);
          await kotak.getByLabel('Password').fill('rahasia123');
          await kotak.getByRole('button', { name: 'Masuk' }).click();

          await expect(page.locator('#pesan-masuk')).toHaveText('Masuk sebagai Rina');
        });

        test('buku yang habis dipesan orang lain tampil Stok habis', async ({ page, budi }) => {
          const res = await budi.pesan([{ bukuId: 4, jumlah: 2 }]);
          expect(res.status(), await res.text()).toBe(201);

          await page.goto('/');
          const atlas = page.getByRole('listitem').filter({ hasText: 'Atlas Nusantara' });
          await expect(atlas).toContainText('Stok habis');
          await expect(atlas.getByRole('button', { name: 'Tambah' })).toHaveCount(0);
        });
        `,
        { filename: 'tests/data-api.spec.ts' },
      ),
      p(
        'Test pertama mendaftarkan akun baru lewat `POST /api/daftar`, lalu memeriksa bahwa akun itu bisa masuk lewat formulir. Satu-satunya bagian yang diuji di browser adalah formulir Masuk, dan pendaftaran yang rusak akan terlihat jelas di assertion status 201 dengan pesan custom-nya, bukan sebagai kegagalan aneh di formulir Masuk.',
      ),
      p(
        'Test kedua meminta `page` dan `budi` sekaligus. Budi membeli kedua Atlas Nusantara lewat API, lalu halaman dibuka dan baris Atlas harus menampilkan "Stok habis" tanpa tombol Tambah. Ini keadaan yang mustahil dibuat dengan data contoh lewat halaman tanpa memesan berulang kali. Fixture `budi` membatalkan pesanannya setelah test selesai, sehingga stok Atlas kembali dua untuk test lain.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/data-api.spec.ts

        Running 3 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (74ms)
          ✓  2 [chromium] › tests/data-api.spec.ts:3:1 › akun yang dibuat lewat API bisa masuk lewat formulir (371ms)
          ✓  3 [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis (179ms)

          3 passed (1.6s)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),

      h2('Rangkuman'),
      ul(
        'Prasyarat disiapkan lewat API, langkah dan pemeriksaan yang dilihat pengguna lewat browser.',
        'Setup project tidak perlu membuka browser kalau token bisa diminta langsung ke API.',
        'Satu test boleh meminta `page` dan fixture API sekaligus.',
        'Data yang dibuat lewat API dibereskan di teardown, sama seperti data yang dibuat lewat halaman.',
        'Halaman dibuka setelah data disiapkan, karena halaman tidak memuat ulang datanya sendiri.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dua tester menjalankan suite yang sama di waktu yang sama terhadap satu server Kedai Buku bersama. Keadaan itu ditirukan dengan menjalankan test Stok habis dua kali dalam satu putaran, di dua worker.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/data-api.spec.ts --repeat-each=2 -g "Stok habis"

        Running 3 tests using 2 workers

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (77ms)
          ✓  2 [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis (323ms)
          ✘  3 [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis (259ms)


          1) [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 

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

            Error Context: test-results/data-api-buku-yang-habis-d-2ec7f-rang-lain-tampil-Stok-habis-chromium/error-context.md
        `,
        {
          caption:
            'Kedai Buku 1.4.2, satu server untuk dua salinan test. Potongan sampai kegagalan pertama.',
        },
      ),
      p(
        'Salinan pertama membeli kedua Atlas. Salinan kedua, yang berjalan bersamaan, meminta dua Atlas lagi dan ditolak dengan `Stok "Atlas Nusantara" tinggal 0`. Tidak ada yang salah dengan test-nya, dan tidak ada yang salah dengan aplikasinya. Penolakan itu justru perilaku yang benar menurut R3.2. Yang salah adalah anggapan bahwa stok hanya diubah oleh test ini.',
      ),
      p(
        'Teardown tidak menolong di sini, karena bentrokannya terjadi selama kedua test masih berjalan. Jalan keluarnya ada di luar kode test. Setiap putaran suite mendapat server dan database sendiri, sehingga tidak ada data yang dipakai bersama. Bab 5 melakukan itu di CI, dengan Kedai Buku baru di setiap putaran. Sampai saat itu, jangan jalankan suite yang mengubah stok terhadap server yang sedang dipakai orang lain.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kesalahan urutan paling sering di test gabungan adalah membuka halaman sebelum datanya disiapkan.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/data-api.spec.ts -g "Stok habis"

        Running 2 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (80ms)
          ✘  2 [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis (5.2s)


          1) [chromium] › tests/data-api.spec.ts:19:1 › buku yang habis dipesan orang lain tampil Stok habis 

            Error: expect(locator).toContainText(expected) failed

            Locator: getByRole('listitem').filter({ hasText: 'Atlas Nusantara' })
            Expected substring: "Stok habis"
            Received string:    "Atlas Nusantara, Rp150.000 Tambah"
            Timeout: 5000ms

            Call log:
              - Expect "toContainText" getByRole('listitem').filter({ hasText: 'Atlas Nusantara' }) with timeout 5000ms
              - waiting for getByRole('listitem').filter({ hasText: 'Atlas Nusantara' })
                14 × locator resolved to <li>…</li>
                   - unexpected value "Atlas Nusantara, Rp150.000 Tambah"


              23 |
              24 |   const atlas = page.getByRole('listitem').filter({ hasText: 'Atlas Nusantara' });
            > 25 |   await expect(atlas).toContainText('Stok habis');
                 |                       ^
              26 |   await expect(atlas.getByRole('button', { name: 'Tambah' })).toHaveCount(0);
              27 | });
              28 |
                at /home/kamu/uji-kedai/tests/data-api.spec.ts:25:23

            Error Context: test-results/data-api-buku-yang-habis-d-2ec7f-rang-lain-tampil-Stok-habis-chromium/error-context.md
        `,
        {
          caption:
            'Baris `page.goto` dipindah ke sebelum pemesanan Budi. Kedai Buku 1.4.2, potongan.',
        },
      ),
      p(
        'Halaman memuat katalog sekali saat dibuka. Budi membeli Atlas sesudahnya, tetapi halaman tidak tahu, dan tetap menampilkan tombol Tambah. Assertion menunggu lima detik untuk perubahan yang tidak akan pernah datang. Siapkan data dulu, baru buka halaman. Kalau halaman sudah terbuka, `page.reload()` memuat ulang datanya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Received string: "Atlas Nusantara, Rp150.000 Tambah"` saat mengharapkan Stok habis',
            'Halaman dibuka sebelum data disiapkan',
            'Pindahkan `page.goto` ke sesudah persiapan, atau `page.reload()`',
          ],
          [
            '`Received: 409` dengan `Stok ... tinggal 0` di persiapan',
            'Test lain atau putaran lain sedang memakai stok yang sama',
            'Jangan berbagi server, seperti studi kasus',
          ],
          [
            '`Received: 409` dengan "Email sudah terdaftar" di persiapan',
            'Email tetap dipakai ulang',
            'Buat email unik dengan `Date.now()`',
          ],
          [
            'Test berikutnya kehilangan tombol Tambah',
            'Data dari persiapan tidak dibereskan',
            'Buat pesanan lewat fixture yang membatalkannya di teardown',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyiapkan semua prasyarat lewat halaman',
            'Paling mirip pengguna',
            'Test lambat, dan kegagalan di persiapan disangka kegagalan fitur yang diuji',
          ],
          [
            'Menyiapkan data lewat API tanpa memeriksa statusnya',
            'Persiapan bukan bagian yang diuji',
            'Persiapan yang gagal diam-diam membuat test gagal dengan pesan yang menyesatkan',
          ],
          [
            'Mengubah database langsung untuk menyiapkan data',
            'Cara paling cepat',
            'Melewati aturan server, dan data yang dibuat bisa berbentuk mustahil bagi aplikasi',
          ],
          [
            'Menguji semuanya lewat API',
            'Paling cepat dan stabil',
            'Hal yang hanya terlihat di halaman, seperti teks Stok habis, tidak pernah diperiksa',
          ],
          [
            'Menjalankan suite terhadap server bersama tim',
            'Servernya sudah ada',
            'Data berubah karena orang lain, dan hasil test tidak bisa dipercaya',
          ],
        ],
      ),
      p(
        'Kesalahan kedua alasan setiap persiapan di file ini diikuti `expect(res.status(), await res.text())`. Kalau Budi tidak berhasil membeli Atlas, test harus berhenti di sana dengan alasan yang jelas, bukan berlanjut ke halaman lalu gagal dengan "Stok habis tidak ditemukan".',
      ),
      callout(
        'tip',
        'Persiapan lewat API juga menguji API',
        'Setiap kali persiapan lewat API gagal dengan status yang tidak diharapkan, kamu baru saja menemukan sesuatu di API. Jangan sembunyikan dengan try dan catch. Biarkan test berhenti dan baca pesannya.',
      ),
      references(
        {
          label: 'Establishing preconditions',
          href: 'https://playwright.dev/docs/api-testing#establishing-preconditions',
          source: 'Playwright',
          note: 'Contoh menyiapkan data lewat API sebelum test UI.',
        },
        {
          label: 'Authentication',
          href: 'https://playwright.dev/docs/auth',
          source: 'Playwright',
          note: 'Setup project yang masuk lewat API.',
        },
        {
          label: 'Parallelism',
          href: 'https://playwright.dev/docs/test-parallel',
          source: 'Playwright',
          note: 'Worker yang berjalan bersamaan dan data yang dipakai bersama.',
        },
      ),
    ],
  ),
  written(
    'mock-jaringan',
    'Mock Jaringan dengan page.route',
    14,
    'Mencegat permintaan halaman dengan page.route untuk menguji keadaan yang sulit dibuat di server, seperti katalog kosong, harga besar, dan server yang gagal, lalu menangani temuan baru yang muncul dari situ.',
    [
      p(
        'Sebagian keadaan hampir mustahil dibuat di Kedai Buku sungguhan. Katalog yang benar-benar kosong, buku seharga jutaan rupiah, atau server yang menjawab 500 untuk daftar buku. Data contoh tidak punya keadaan seperti itu, dan API Kedai Buku tidak menyediakan cara membuatnya. Padahal halaman tetap harus berperilaku masuk akal saat keadaan itu terjadi.',
      ),
      p(
        'Playwright bisa mencegat permintaan yang dikirim halaman dan menjawabnya sendiri, sebelum permintaan itu sampai ke server. Teknik ini disebut mock. Bayangkan latihan pemadam kebakaran yang memakai asap buatan. Petugas bisa berlatih menghadapi ruangan penuh asap tanpa membakar gedung. Batas analoginya, asap buatan hanya menguji petugasnya, bukan alarm gedung. Begitu juga mock, ia menguji halaman, sementara server sungguhan sama sekali tidak tersentuh, sehingga bug di server tidak akan pernah terlihat lewat test yang memakai mock.',
      ),

      terms(
        {
          term: 'mock',
          meaning:
            'Jawaban palsu yang menggantikan jawaban server sungguhan selama test, dibaca "mok". Dipakai untuk menguji bagaimana halaman menangani jawaban tertentu, tanpa harus membuat keadaan itu di server.',
        },
        {
          term: 'page.route',
          meaning:
            'Method untuk mencegat permintaan halaman yang alamatnya cocok dengan sebuah pola, dibaca "peij rut". Setiap permintaan yang cocok diserahkan ke function yang kamu tulis, yang memutuskan apa yang terjadi selanjutnya.',
        },
        {
          term: 'route.fulfill',
          meaning:
            'Menjawab permintaan yang dicegat dengan jawaban buatan, dibaca "rut ful-fil". `route.fulfill({ json: [] })` menjawab dengan status 200 dan isi JSON array kosong. Pilihan `status` mengganti kode statusnya.',
        },
        {
          term: 'pola glob alamat',
          meaning:
            'Pola dengan tanda bintang untuk mencocokkan alamat, sama dengan glob pattern di sub-bab 1.6. `**/api/buku` cocok dengan `http://localhost:3000/api/buku` dari server mana pun.',
        },
        {
          term: 'pageerror',
          meaning:
            'Event `page` yang muncul setiap kali JavaScript di halaman melempar error yang tidak ditangkap, dibaca "peij error". `page.on(\'pageerror\', ...)` mengumpulkannya, sama dengan baris merah di tab Console DevTools.',
        },
      ),

      h2('Tiga keadaan katalog'),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('katalog kosong tampil tanpa buku', async ({ page }) => {
          await page.route('**/api/buku', (route) => route.fulfill({ json: [] }));
          await page.goto('/');

          await expect(page.getByRole('listitem')).toHaveCount(0);
          await expect(page.locator('footer')).toHaveText(/versi \\d+\\.\\d+\\.\\d+$/);
        });

        test('harga besar ditulis dengan pemisah ribuan', async ({ page }) => {
          await page.route('**/api/buku', (route) =>
            route.fulfill({ json: [{ id: 9, judul: 'Ensiklopedia Lengkap', harga: 1250000, stok: 1 }] }),
          );
          await page.goto('/');

          await expect(page.getByRole('listitem')).toHaveText('Ensiklopedia Lengkap, Rp1.250.000 Tambah');
        });

        test('katalog yang gagal dimuat tidak merusak halaman', async ({ page }) => {
          const galat: string[] = [];
          page.on('pageerror', (err) => galat.push(err.message));
          await page.route('**/api/buku', (route) =>
            route.fulfill({ status: 500, json: { error: 'Terjadi kesalahan di server' } }),
          );
          await page.goto('/');

          await expect(page.locator('footer')).toHaveText(/versi \\d+\\.\\d+\\.\\d+$/);
          expect(galat).toEqual([]);
        });
        `,
        { filename: 'tests/katalog-mock.spec.ts' },
      ),
      p(
        'Setiap test memasang `page.route` sebelum `page.goto`, karena halaman meminta daftar buku begitu dibuka. Test pertama menjawab dengan array kosong. Halaman harus tetap utuh, tanpa satu pun buku, dan footer tetap menampilkan versi karena `/api/versi` tidak dicegat dan dijawab server sungguhan. Test kedua menjawab dengan satu buku seharga Rp1.250.000, untuk memastikan halaman menulis harga jutaan dengan pemisah ribuan yang benar.',
      ),
      p(
        "Test ketiga menjawab daftar buku dengan status 500, seperti server yang sedang bermasalah. Tidak ada requirement tentang keadaan ini. Harapan yang ditulis adalah harapan paling sederhana yang bisa dipertahankan, halaman tetap menampilkan bagian yang tidak bergantung pada daftar buku, dan tidak ada error JavaScript. `page.on('pageerror', ...)` dipasang di awal untuk mengumpulkan error itu.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/katalog-mock.spec.ts

        Running 4 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (81ms)
          ✓  2 [chromium] › tests/katalog-mock.spec.ts:3:1 › katalog kosong tampil tanpa buku (142ms)
          ✓  3 [chromium] › tests/katalog-mock.spec.ts:11:1 › harga besar ditulis dengan pemisah ribuan (98ms)
          ✘  4 [chromium] › tests/katalog-mock.spec.ts:20:1 › katalog yang gagal dimuat tidak merusak halaman (5.1s)


          1) [chromium] › tests/katalog-mock.spec.ts:20:1 › katalog yang gagal dimuat tidak merusak halaman 

            Error: expect(locator).toHaveText(expected) failed

            Locator: locator('footer')
            Expected pattern: /versi \\d+\\.\\d+\\.\\d+$/
            Received string:  "Kedai Buku versi "
            Timeout: 5000ms

            Call log:
              - Expect "toHaveText" locator('footer') with timeout 5000ms
              - waiting for locator('footer')
                14 × locator resolved to <footer>…</footer>
                   - unexpected value "Kedai Buku versi "


              26 |   await page.goto('/');
              27 |
            > 28 |   await expect(page.locator('footer')).toHaveText(/versi \\d+\\.\\d+\\.\\d+$/);
                 |                                        ^
              29 |   expect(galat).toEqual([]);
              30 | });
              31 |
                at /home/kamu/uji-kedai/tests/katalog-mock.spec.ts:28:40

            Error Context: test-results/katalog-mock-katalog-yang-gagal-dimuat-tidak-merusak-halaman-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/katalog-mock-katalog-yang-gagal-dimuat-tidak-merusak-halaman-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/katalog-mock-katalog-yang-gagal-dimuat-tidak-merusak-halaman-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/katalog-mock.spec.ts:20:1 › katalog yang gagal dimuat tidak merusak halaman ─
          3 passed (6.3s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Dua test pertama lulus. Test ketiga gagal di assertion pertamanya, footer berhenti di "Kedai Buku versi " tanpa nomor, padahal `/api/versi` sama sekali tidak dicegat. Trace kegagalan ini menjelaskan sebabnya. Tab Console mencatat `Failed to load resource: the server responded with a status of 500`, lalu `TypeError: buku.filter is not a function` di `renderKatalog`, baris 121, yang dipanggil `muat` di baris 191. Halaman menganggap setiap jawaban `/api/buku` adalah array buku. Jawaban error berbentuk object, sehingga `buku.filter` gagal, `muat` berhenti di tengah, dan permintaan versi yang ada di baris sesudahnya tidak pernah dikirim.',
      ),

      h2('Menangani temuan baru'),
      p(
        'Ini bukan salah satu bug B1 sampai B17 dari QA Basic. Ia temuan baru, dan menemukannya adalah tujuan pengujian. Langkahnya sama dengan QA Basic bab 4. Tulis laporan dalam bahasa failure, misalnya "saat daftar buku gagal dimuat, halaman tidak menampilkan pesan apa pun, katalog kosong, versi tidak muncul, dan Console mencatat TypeError", lampirkan trace-nya, lalu biarkan pemilik toko menentukan priority. Sambil menunggu keputusan, tandai test-nya dengan alasan yang menyebut temuan itu.',
      ),
      code(
        'ts',
        `
        test.fail(true, 'Temuan sub-bab 4.5, halaman rusak saat /api/buku gagal');
        `,
        { caption: 'Baris pertama di dalam test ketiga, sebelum `const galat`.' },
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/katalog-mock.spec.ts

        Running 4 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (76ms)
          ✓  2 [chromium] › tests/katalog-mock.spec.ts:3:1 › katalog kosong tampil tanpa buku (128ms)
          ✓  3 [chromium] › tests/katalog-mock.spec.ts:11:1 › harga besar ditulis dengan pemisah ribuan (102ms)
          ✘  4 [chromium] › tests/katalog-mock.spec.ts:20:1 › katalog yang gagal dimuat tidak merusak halaman (5.1s)

          4 passed (6.3s)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),

      h2('Rangkuman'),
      ul(
        '`page.route` mencegat permintaan halaman, `route.fulfill` menjawabnya dengan isi buatan.',
        'Route dipasang sebelum `page.goto`, karena halaman meminta datanya saat dibuka.',
        'Mock menguji perilaku halaman, bukan server. Bug di server tidak terlihat lewat mock.',
        "`page.on('pageerror')` mengumpulkan error JavaScript yang tidak terlihat di layar.",
        'Keadaan yang tidak diatur requirement bisa memunculkan temuan baru yang dilaporkan seperti bug lain.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Temuan dari sub-bab ini terdengar kecil, karena server Kedai Buku jarang menjawab 500. Penilaiannya berubah kalau dilihat dari sisi pembeli. Saat itu terjadi, halaman tidak memberi tahu apa pun. Katalog kosong dan tidak ada tulisan "coba lagi nanti", sehingga pembeli bisa mengira toko tutup atau tidak punya buku. Pedoman frontend di banyak tim mewajibkan setiap tampilan yang memuat data punya keadaan error dengan pesan dan cara mencoba lagi, persis karena kegagalan seperti ini tidak terlihat sampai server benar-benar bermasalah.',
      ),
      p(
        'Test sudah memberi semua bahan laporan. Langkah reproduksinya adalah kode test itu sendiri. Expected dan actual ada di pesan kegagalan. Bukti teknisnya ada di trace, termasuk nomor baris error. Satu hal yang tidak bisa diberikan test adalah keputusan. Apakah halaman harus menampilkan pesan, dan apa isinya, adalah requirement baru yang harus ditulis pemilik toko, seperti R3.3 dan R3.4 versi 1.3 di QA Basic sub-bab 1.7. Begitu requirement-nya ada, `test.fail` dicabut dan test ditambah satu assertion untuk pesan itu.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kesalahan paling umum adalah pola alamat yang tidak cocok. Playwright tidak memberi peringatan apa pun, permintaan hanya diteruskan ke server sungguhan.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/katalog-mock.spec.ts -g "kosong" --no-deps

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/katalog-mock.spec.ts:3:1 › katalog kosong tampil tanpa buku (5.2s)


          1) [chromium] › tests/katalog-mock.spec.ts:3:1 › katalog kosong tampil tanpa buku ────────────────

            Error: expect(locator).toHaveCount(expected) failed

            Locator:  getByRole('listitem')
            Expected: 0
            Received: 5
            Timeout:  5000ms

            Call log:
              - Expect "toHaveCount" getByRole('listitem') with timeout 5000ms
              - waiting for getByRole('listitem')
                14 × locator resolved to 5 elements
                   - unexpected value "5"


               5 |   await page.goto('/');
               6 |
            >  7 |   await expect(page.getByRole('listitem')).toHaveCount(0);
                 |                                            ^
               8 |   await expect(page.locator('footer')).toHaveText(/versi \\d+\\.\\d+\\.\\d+$/);
               9 | });
              10 |
                at /home/kamu/uji-kedai/tests/katalog-mock.spec.ts:7:44

            Error Context: test-results/katalog-mock-katalog-kosong-tampil-tanpa-buku-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/katalog-mock-katalog-kosong-tampil-tanpa-buku-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/katalog-mock-katalog-kosong-tampil-tanpa-buku-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/katalog-mock.spec.ts:3:1 › katalog kosong tampil tanpa buku ─────────────────
        [exit 1]
        `,
        {
          caption:
            'Pola `**/api/buku/` dengan garis miring di akhir. Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        '`Received: 5` adalah lima buku dari server sungguhan. Halaman meminta `/api/buku` tanpa garis miring di akhir, dan pola yang menuntut garis miring tidak pernah cocok. Kalau sebuah test mock gagal dengan data yang tampak seperti data asli, periksa polanya lebih dulu. Playwright juga menafsirkan pola relatif seperti `api/buku` terhadap `baseURL`, sehingga pola itu tetap cocok.',
      ),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Test mock menerima data asli dari server',
            'Pola alamat tidak cocok dengan permintaan',
            'Bandingkan pola dengan alamat di tab Network trace',
          ],
          [
            'Mock tidak berpengaruh pada permintaan pertama',
            '`page.route` dipasang setelah `page.goto`',
            'Pasang route sebelum membuka halaman',
          ],
          [
            '`TypeError: buku.filter is not a function` di Console trace',
            'Halaman tidak menangani jawaban error dari `/api/buku`',
            'Temuan sub-bab ini. Laporkan',
          ],
          [
            'Test API tetap menerima data asli walau ada `page.route`',
            '`page.route` hanya mencegat permintaan halaman, bukan fixture `request`',
            'Test API menguji server sungguhan. Pakai mock hanya untuk test halaman',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai mock untuk semua test UI',
            'Test cepat dan tidak bergantung pada server',
            'Integrasi halaman dengan server tidak pernah diuji',
          ],
          [
            'Menulis data mock dengan bentuk berbeda dari server',
            'Bentuknya terlihat masuk akal',
            'Test lulus terhadap jawaban yang tidak pernah dikirim server sungguhan',
          ],
          [
            'Mengunci perilaku halaman saat error padahal requirement belum ada',
            'Butuh harapan supaya test bisa ditulis',
            'Test mengarang requirement, seperti studi kasus sub-bab 3.3',
          ],
          [
            'Hanya memeriksa layar saat menguji keadaan error',
            'Yang penting yang dilihat pengguna',
            'Error JavaScript yang merusak bagian lain halaman terlewat',
          ],
          [
            'Mengira mock membuktikan server menangani keadaan itu',
            'Keadaannya sudah diuji',
            'Server tidak tersentuh sama sekali',
          ],
        ],
      ),
      p(
        'Kesalahan kedua dicegah test bentuk dari sub-bab 4.3. Data mock di file ini mengikuti bentuk yang dikunci test bentuk buku, empat property dengan jenis yang sama. Kalau server suatu hari mengubah bentuknya, test bentuk merah lebih dulu dan memberi tahu bahwa data mock juga harus diperbarui.',
      ),
      callout(
        'info',
        'Mencegat jaringan untuk keadaan lain',
        '`route.abort()` memutus permintaan seperti jaringan yang putus, dan di Kedai Buku halaman melempar `Failed to fetch` tanpa pesan apa pun. `route.continue()` meneruskan permintaan ke server, dan bisa dipakai bersama jeda untuk menirukan server yang lambat. Keduanya ada di dokumentasi Network Playwright.',
      ),
      references(
        {
          label: 'Mock APIs',
          href: 'https://playwright.dev/docs/mock',
          source: 'Playwright',
          note: 'page.route dan route.fulfill dengan JSON buatan.',
        },
        {
          label: 'Network',
          href: 'https://playwright.dev/docs/network',
          source: 'Playwright',
          note: 'Pola alamat, route.abort, dan route.continue.',
        },
        {
          label: 'Page pageerror',
          href: 'https://playwright.dev/docs/api/class-page#page-event-page-error',
          source: 'Playwright',
          note: 'Event untuk error JavaScript yang tidak tertangkap di halaman.',
        },
      ),
    ],
  ),
  written(
    'regresi-antar-versi',
    'Regression Suite dari 1.4.2 ke 1.5.1',
    14,
    'Mengubah regression suite pesanan dari QA Basic menjadi test berbasis data dengan tag, lalu menjalankannya di Kedai Buku 1.4.2, 1.5.0, dan 1.5.1 untuk menangkap regression ongkir secara otomatis.',
    [
      p(
        'Di QA Basic sub-bab 4.5, Rina menjalankan regression suite terhadap Kedai Buku 1.5.0 dan menemukan satu test yang tadinya lulus kini gagal. R-02, pesanan Atlas Nusantara seharga tepat Rp150.000 tanpa kode, tiba-tiba kena ongkir Rp15.000. Developer mengubah `>=` menjadi `>` saat memperbaiki aturan ongkir, dan versi 1.5.1 mengembalikannya. Suite itu ditulis sebagai skrip Node sekali jalan.',
      ),
      p(
        'Sub-bab ini menulis ulang bagian pesanan dari suite itu dengan Playwright, lalu menjalankannya di tiga versi. Kalau polanya sama dengan QA Basic, suite ini siap menggantikan putaran manual di setiap rilis berikutnya. Bayangkan daftar periksa pesawat sebelum terbang. Isinya sama untuk setiap penerbangan, dan pilot membacanya baris demi baris walau kemarin semuanya beres. Batas analoginya, daftar periksa pilot ditulis di kertas, sedangkan daftar ini berupa data yang bisa ditambah satu baris tanpa menulis test baru.',
      ),

      terms(
        {
          term: 'test berbasis data',
          meaning:
            'Satu bentuk test yang dijalankan untuk banyak baris data, sering disebut data-driven test dan dibaca "deta drifen tes". Setiap baris berisi masukan dan harapan, dan loop membuat satu test untuk setiap baris.',
        },
        {
          term: 'tag',
          meaning:
            'Label pada test yang diawali `@`, dibaca "teg". Ditulis di argumen kedua `test`, misalnya `{ tag: \'@regresi\' }`, dan ikut tercetak di nama test. `--grep @regresi` menjalankan semua test yang berlabel itu.',
        },
        {
          term: 'regression dan confirmation',
          meaning:
            'Dua pola dari QA Basic sub-bab 4.5. Test regression lulus di versi lama dan harus tetap lulus di versi baru. Test confirmation gagal di versi lama karena bug-nya, lalu lulus setelah diperbaiki.',
        },
      ),

      h2('1. Siapkan Kedai Buku 1.5.0'),
      p(
        "Kamu punya 1.4.2 dan 1.5.1, tetapi belum 1.5.0. Selisih 1.5.0 dan 1.5.1 hanya dua baris, nomor versi dan tanda pembanding ongkir. Dari folder home, salin folder 1.5.1, lalu buka `kedai-buku-1.5.0/kedai.mjs` di editor dan ubah dua baris itu. Baris 9 menjadi `const VERSI = '1.5.0';`, dan di baris 149 ganti `>=` menjadi `>`. Periksa hasilnya dengan `diff`.",
      ),
      code(
        'bash',
        `
        $ cp -r kedai-buku-1.5.1 kedai-buku-1.5.0
        $ diff kedai-buku-1.5.1/kedai.mjs kedai-buku-1.5.0/kedai.mjs
        9c9
        < const VERSI = '1.5.1';
        ---
        > const VERSI = '1.5.0';
        149c149
        <   const ongkir = subtotal - potongan >= 150000 ? 0 : 15000;
        ---
        >   const ongkir = subtotal - potongan > 150000 ? 0 : 15000;
        [exit 1]
        `,
        { caption: 'Dari folder home. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Keluaran `diff` membaca dari file pertama ke file kedua. `9c9` berarti baris 9 diubah, baris berawalan `<` dari 1.5.1, baris berawalan `>` dari 1.5.0. Exit code 1 di sini bukan kegagalan, `diff` memang keluar dengan 1 kalau kedua file berbeda. Hanya dua perbedaan, dan keduanya yang dimaksud. Hasilnya sama dengan 1.5.0 yang diuji di QA Basic.',
      ),

      h2('2. Tulis suite-nya'),
      code(
        'ts',
        `
        import { test, expect } from './api-kedai.ts';

        const kasus = [
          { id: 'R-01', nama: 'Rp45.000 tanpa kode', item: [{ bukuId: 3, jumlah: 1 }], harapan: { potongan: 0, ongkir: 15000, total: 60000 } },
          { id: 'R-02', nama: 'Rp150.000 tanpa kode', item: [{ bukuId: 4, jumlah: 1 }], harapan: { potongan: 0, ongkir: 0, total: 150000 } },
          { id: 'R-03', nama: 'Rp170.000 dengan HEMAT10', item: [{ bukuId: 1, jumlah: 2 }], kode: 'HEMAT10', harapan: { potongan: 17000, ongkir: 0, total: 153000 } },
          { id: 'R-04', nama: 'Rp120.000 dengan HEMAT10', item: [{ bukuId: 2, jumlah: 1 }], kode: 'HEMAT10', harapan: { potongan: 12000, ongkir: 15000, total: 123000 } },
          { id: 'K-04', nama: 'potongan Rp255.000 dibatasi', item: [{ bukuId: 1, jumlah: 3 }], kode: 'HEMAT10', harapan: { potongan: 25000, ongkir: 0, total: 230000 } },
          { id: 'K-05', nama: 'ongkir sesudah potongan', item: [{ bukuId: 2, jumlah: 1 }, { bukuId: 3, jumlah: 1 }], kode: 'HEMAT10', harapan: { potongan: 16500, ongkir: 15000, total: 163500 } },
          { id: 'K-07', nama: 'hemat10 huruf kecil diterima', item: [{ bukuId: 2, jumlah: 1 }], kode: 'hemat10', harapan: { potongan: 12000, ongkir: 15000, total: 123000 } },
        ];

        for (const k of kasus) {
          test(\`\${k.id} \${k.nama}\`, { tag: '@regresi' }, async ({ ayu }) => {
            const res = await ayu.pesan(k.item, k.kode);

            expect(res.status(), await res.text()).toBe(201);
            expect(await res.json()).toMatchObject(k.harapan);
          });
        }
        `,
        { filename: 'tests/regresi.spec.ts' },
      ),
      p(
        '`kasus` adalah array object, bentuk data dari sub-bab 1.2. Setiap baris punya id dan nama dari QA Basic, isi keranjang dalam bentuk yang diterima API, kode diskon kalau ada, dan harapan rincian uang. Empat baris R adalah test regression yang lulus di 1.4.2. Tiga baris K adalah confirmation test untuk B6, B14, dan B16, yang gagal di 1.4.2.',
      ),
      p(
        'Loop `for...of` memanggil `test` sekali untuk setiap baris. Nama test disusun dari id dan nama baris dengan template literal, sehingga setiap test punya nama sendiri yang langsung menunjuk baris datanya. Argumen kedua memberi tag `@regresi`. Isi test-nya tiga baris, pesan lewat fixture `ayu` dari sub-bab 4.2, pastikan statusnya 201, lalu `toMatchObject` dengan harapan dari baris itu. Menambah kasus baru berarti menambah satu baris data.',
      ),

      h2('3. Jalankan di tiga versi'),
      code(
        'text',
        `
        $ npx playwright test --grep @regresi

        Running 8 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (79ms)
          ✓  2 [chromium] › tests/regresi.spec.ts:14:3 › R-01 Rp45.000 tanpa kode @regresi (93ms)
          ✓  3 [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi (72ms)
          ✓  4 [chromium] › tests/regresi.spec.ts:14:3 › R-03 Rp170.000 dengan HEMAT10 @regresi (64ms)
          ✓  5 [chromium] › tests/regresi.spec.ts:14:3 › R-04 Rp120.000 dengan HEMAT10 @regresi (72ms)
          ✘  6 [chromium] › tests/regresi.spec.ts:14:3 › K-04 potongan Rp255.000 dibatasi @regresi (76ms)
          ✘  7 [chromium] › tests/regresi.spec.ts:14:3 › K-05 ongkir sesudah potongan @regresi (112ms)
          ✘  8 [chromium] › tests/regresi.spec.ts:14:3 › K-07 hemat10 huruf kecil diterima @regresi (91ms)
        `,
        { caption: 'Kedai Buku 1.4.2. Potongan awal.' },
      ),
      code(
        'text',
        `
          3 failed
            [chromium] › tests/regresi.spec.ts:14:3 › K-04 potongan Rp255.000 dibatasi @regresi ────────────
            [chromium] › tests/regresi.spec.ts:14:3 › K-05 ongkir sesudah potongan @regresi ────────────────
            [chromium] › tests/regresi.spec.ts:14:3 › K-07 hemat10 huruf kecil diterima @regresi ───────────
          5 passed (2.4s)
        [exit 1]
        `,
        { caption: 'Potongan akhir. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Hentikan 1.4.2, jalankan Kedai Buku 1.5.0 dari folder `kedai-buku-1.5.0`, lalu jalankan perintah yang sama.',
      ),
      code(
        'text',
        `
        $ npx playwright test --grep @regresi

        Running 8 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (79ms)
          ✓  2 [chromium] › tests/regresi.spec.ts:14:3 › R-01 Rp45.000 tanpa kode @regresi (99ms)
          ✘  3 [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi (87ms)
          ✓  4 [chromium] › tests/regresi.spec.ts:14:3 › R-03 Rp170.000 dengan HEMAT10 @regresi (94ms)
          ✓  5 [chromium] › tests/regresi.spec.ts:14:3 › R-04 Rp120.000 dengan HEMAT10 @regresi (69ms)
          ✓  6 [chromium] › tests/regresi.spec.ts:14:3 › K-04 potongan Rp255.000 dibatasi @regresi (65ms)
          ✓  7 [chromium] › tests/regresi.spec.ts:14:3 › K-05 ongkir sesudah potongan @regresi (72ms)
          ✓  8 [chromium] › tests/regresi.spec.ts:14:3 › K-07 hemat10 huruf kecil diterima @regresi (62ms)


          1) [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi ──────────────────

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

              16 |
              17 |     expect(res.status(), await res.text()).toBe(201);
            > 18 |     expect(await res.json()).toMatchObject(k.harapan);
                 |                              ^
              19 |   });
              20 | }
              21 |
                at /home/kamu/uji-kedai/tests/regresi.spec.ts:18:30

            Error Context: test-results/regresi-R-02-Rp150-000-tanpa-kode-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/regresi-R-02-Rp150-000-tanpa-kode-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/regresi-R-02-Rp150-000-tanpa-kode-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi ───────────────────
          7 passed (2.0s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.5.0. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p('Terakhir, Kedai Buku 1.5.1.'),
      code(
        'bash',
        `
        $ npx playwright test --grep @regresi

        Running 8 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (79ms)
          ✓  2 [chromium] › tests/regresi.spec.ts:14:3 › R-01 Rp45.000 tanpa kode @regresi (99ms)
          ✓  3 [chromium] › tests/regresi.spec.ts:14:3 › R-02 Rp150.000 tanpa kode @regresi (74ms)
          ✓  4 [chromium] › tests/regresi.spec.ts:14:3 › R-03 Rp170.000 dengan HEMAT10 @regresi (67ms)
          ✓  5 [chromium] › tests/regresi.spec.ts:14:3 › R-04 Rp120.000 dengan HEMAT10 @regresi (71ms)
          ✓  6 [chromium] › tests/regresi.spec.ts:14:3 › K-04 potongan Rp255.000 dibatasi @regresi (65ms)
          ✓  7 [chromium] › tests/regresi.spec.ts:14:3 › K-05 ongkir sesudah potongan @regresi (71ms)
          ✓  8 [chromium] › tests/regresi.spec.ts:14:3 › K-07 hemat10 huruf kecil diterima @regresi (63ms)

          8 passed (1.5s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),
      table(
        ['Test', '1.4.2', '1.5.0', '1.5.1', 'Pola'],
        [
          ['R-01, R-03, R-04', 'Lulus', 'Lulus', 'Lulus', 'Regression, tidak ada yang rusak'],
          [
            'R-02 Rp150.000 tanpa kode',
            'Lulus',
            'Gagal',
            'Lulus',
            'Regression di 1.5.0, diperbaiki di 1.5.1',
          ],
          [
            'K-04, K-05, K-07',
            'Gagal',
            'Lulus',
            'Lulus',
            'Confirmation, bug B6, B14, B16 diperbaiki di 1.5.0',
          ],
        ],
      ),
      p(
        'Polanya sama persis dengan tabel di QA Basic sub-bab 4.5. Diff kegagalan R-02 di 1.5.0 menyebut angkanya, ongkir Rp15.000 alih-alih Rp0 dan total Rp165.000 alih-alih Rp150.000, angka yang sama dengan temuan Rina.',
      ),

      h2('Rangkuman'),
      ul(
        'Test berbasis data memisahkan data kasus dari langkah test, sehingga kasus baru cukup satu baris.',
        'Nama test disusun dari data supaya setiap test punya nama unik yang menunjuk barisnya.',
        'Tag `@regresi` dan `--grep` menjalankan regression suite saja.',
        'Suite yang sama di tiga versi memperlihatkan pola regression dan confirmation sekaligus.',
        'Regression suite otomatis menjawab pertanyaan rilis dalam hitungan detik, bukan jam.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di QA Basic, regression R-02 di 1.5.0 ditemukan karena Rina menjalankan seluruh suite, bukan hanya test untuk bug yang diperbaiki. Perbaikan B14 menyentuh baris ongkir, dan baris yang sama dipakai setiap pesanan. Estimasi di sub-bab 4.4 memperkirakan putaran regression manual untuk area pesanan memakan 4,3 sampai 6,7 jam. Suite di sub-bab ini menjalankan delapan test dalam sekitar dua detik di setiap versi, termasuk setup project.',
      ),
      p(
        'Angka itu tidak berarti tester selesai dalam dua detik. Menyusun suite ini butuh pekerjaan QA Basic bab 2 sampai 4, yaitu decision table, nilai batas, dan perhitungan setiap harapan dari requirement. Yang berubah adalah biaya mengulangnya. Developer bisa menjalankan suite ini sebelum mengirim 1.5.0, dan regression R-02 akan tertangkap di komputernya sendiri, bukan di meja tester sehari kemudian. Bab 5 membuat itu terjadi otomatis di setiap perubahan.',
      ),

      h2('Saat error-nya muncul'),
      p(
        "Versi pertama loop ini memberi nama yang sama untuk semua test, `test('regresi pesanan', ...)`, karena isinya memang sama.",
      ),
      code(
        'text',
        `
        $ npx playwright test --grep @regresi
        Error: duplicate test title "regresi pesanan", first declared in regresi.spec.ts:14

           at regresi.spec.ts:14

          12 |
          13 | for (const k of kasus) {
        > 14 |   test('regresi pesanan', { tag: '@regresi' }, async ({ ayu }) => {
             |   ^
        `,
        {
          caption:
            'Potongan. Pesan yang sama tercetak sekali untuk setiap baris data selain yang pertama.',
        },
      ),
      p(
        'Playwright menolak menjalankan apa pun selama ada nama test yang kembar di satu file, karena laporan, `--last-failed`, dan trace semuanya menunjuk test lewat namanya. Pesannya menyebut baris tempat nama itu pertama kali dipakai. Sertakan sesuatu yang unik dari data di nama test, seperti id kasus.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Error: duplicate test title "regresi pesanan"`',
            'Nama test di dalam loop tidak memuat data yang membedakan',
            'Masukkan id kasus ke nama test',
          ],
          [
            '`Error: No tests found` dengan `--grep @regresi`',
            'Tag tidak ditulis, atau ditulis tanpa `@`',
            "Tulis `{ tag: '@regresi' }` di argumen kedua `test`",
          ],
          [
            'Diff `toMatchObject` di satu kasus saja',
            'Harapan baris itu tidak cocok dengan jawaban versi ini',
            'Bandingkan dengan hitungan dari requirement, lalu putuskan regression atau salah data',
          ],
          [
            'Semua kasus gagal dengan 409 stok',
            'Stok habis karena putaran sebelumnya tidak membereskan pesanan',
            'Periksa fixture `ayu`, dan jalankan Kedai Buku dengan `--ulang` bila perlu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menjalankan test untuk bug yang diperbaiki',
            'Itu bagian yang berubah',
            'Regression di bagian lain, seperti R-02, tidak tertangkap',
          ],
          [
            'Menulis tujuh test terpisah dengan isi yang sama',
            'Lebih mudah dibaca satu per satu',
            'Perubahan cara memesan harus diulang tujuh kali',
          ],
          [
            'Menyalin harapan dari jawaban 1.5.1',
            'Versi itu sudah benar',
            'Kalau 1.5.1 ternyata salah, suite ikut membakukan kesalahannya',
          ],
          [
            'Menjalankan suite hanya di versi terbaru',
            'Versi lama tidak dirilis lagi',
            'Tidak ada bukti suite itu bisa merah, seperti peringatan sub-bab 1.6',
          ],
          [
            'Menghapus kasus yang lulus di semua versi',
            'Kasus itu tidak pernah menemukan apa pun',
            'Kasus itu yang menangkap regression berikutnya',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir paling menggoda, karena R-02 lulus di 1.4.2 dan terlihat tidak berguna sampai 1.5.0 datang. Test regression bernilai justru karena biasanya hijau. Ia adalah asuransi untuk perubahan yang belum terjadi.',
      ),
      callout(
        'tip',
        'Menambah kasus dari QA Basic',
        'Regression suite QA Basic punya kasus lain, seperti batas umur R-05 sampai R-07 dan jalur status R-10. Kasus pendaftaran bisa ditambahkan sebagai array kedua dengan loop sendiri di file yang sama, memakai fixture `request`, dengan tag yang sama.',
      ),
      references(
        {
          label: 'Parameterize tests',
          href: 'https://playwright.dev/docs/test-parameterize',
          source: 'Playwright',
          note: 'Membuat test dari data dengan loop.',
        },
        {
          label: 'Tag tests',
          href: 'https://playwright.dev/docs/test-annotations#tag-tests',
          source: 'Playwright',
          note: 'Menulis tag dan menjalankannya dengan --grep.',
        },
        {
          label: 'diff',
          href: 'https://www.gnu.org/software/diffutils/manual/html_node/Detailed-Normal.html',
          source: 'GNU',
          note: 'Membaca keluaran normal diff seperti 9c9.',
        },
      ),
    ],
  ),
  written(
    'praktik-bug-api',
    'Praktik: Bug yang Hanya Terlihat lewat API',
    14,
    'Menulis test API untuk jumlah minus dan nol, buku yang sama di dua baris, dan pembatalan setelah dikirim, lalu menjalankan seluruh suite UI dan API di Kedai Buku 1.4.2 dan 1.5.1 sebagai satu matriks bug.',
    [
      p(
        'Tiga bug dari QA Basic belum punya test sama sekali, karena halaman tidak bisa memicunya. B5, server menerima jumlah minus dan nol, padahal formulir keranjang menolaknya. B7, buku yang sama di dua baris lolos dari pemeriksaan stok, sedangkan keranjang di halaman selalu menggabungkannya menjadi satu baris. B8, pesanan yang sudah dikirim masih bisa dibatalkan, padahal halaman tidak punya tombol untuk mengubah status sama sekali.',
      ),
      p(
        'Ketiganya ditemukan di QA Basic dengan curl, di sub-bab 3.3, 2.6, dan 2.5. Praktik ini menjadikannya test API dengan fixture dari sub-bab 4.2, lalu menjalankan seluruh suite kategori ini, UI dan API, sebagai satu laporan untuk dua versi.',
      ),

      terms(
        {
          term: 'jalur status',
          meaning:
            'Urutan perpindahan status pesanan yang diizinkan R4.2 dan R4.3, dari QA Basic sub-bab 2.5. Dibuat, dibayar, dikirim, selesai, dengan pembatalan hanya sebelum dikirim. Test B8 menempuh jalur ini lewat `ubahStatus`.',
        },
        {
          term: 'data yang tidak bisa dibereskan',
          meaning:
            'Perubahan yang tidak bisa dibatalkan lewat aplikasi, misalnya pesanan yang sudah dikirim di versi yang benar. Test yang membuatnya meninggalkan sisa di database, dan sisa itu harus dikelola dengan cara lain.',
        },
      ),

      h2('1. Tulis test-nya'),
      code(
        'ts',
        `
        import { test, expect } from './api-kedai.ts';

        test('jumlah minus ditolak', async ({ ayu }) => {
          const res = await ayu.pesan([{ bukuId: 3, jumlah: -2 }]);

          expect(res.status(), await res.text()).toBe(422);
        });

        test('jumlah nol ditolak', async ({ ayu }) => {
          const res = await ayu.pesan([{ bukuId: 3, jumlah: 0 }]);

          expect(res.status(), await res.text()).toBe(422);
        });

        test('buku yang sama di dua baris tidak boleh melebihi stok', async ({ ayu }) => {
          test.fail(true, 'B7, belum diperbaiki sampai 1.5.1');
          const res = await ayu.pesan([
            { bukuId: 4, jumlah: 2 },
            { bukuId: 4, jumlah: 2 },
          ]);

          expect(res.status(), await res.text()).toBe(409);
        });

        test('pesanan yang sudah dikirim tidak bisa dibatalkan', async ({ ayu }) => {
          const { id } = await (await ayu.pesan([{ bukuId: 3, jumlah: 1 }])).json();
          await ayu.ubahStatus(id, 'dibayar');
          await ayu.ubahStatus(id, 'dikirim');

          const res = await ayu.ubahStatus(id, 'dibatalkan');
          expect(res.status(), await res.text()).toBe(409);
        });
        `,
        { filename: 'tests/api-bug.spec.ts' },
      ),
      p(
        'Dua test pertama mengirim jumlah -2 dan 0. R3.1 meminta jumlah 1 sampai 10, jadi keduanya harus ditolak dengan 422, status yang dipakai Kedai Buku untuk data tidak valid. Test ketiga mengirim Atlas Nusantara dua kali di dua baris, masing-masing 2, sedangkan stoknya 2. R3.2 melarang total jumlah melebihi stok, jadi harapannya 409, status yang dipakai Kedai Buku untuk stok tidak cukup. B7 belum diperbaiki sampai 1.5.1, sehingga test ini ditandai `test.fail`.',
      ),
      p(
        'Test keempat menempuh jalur status sampai dikirim, lalu mencoba membatalkan, dan mengharapkan 409, status yang dipakai Kedai Buku untuk perpindahan status yang tidak diizinkan. Langkah dibayar dan dikirim tidak diperiksa satu per satu karena bukan bagian yang diuji. Kalau salah satunya gagal, pembatalan di akhir tetap ditolak, tetapi dengan pesan yang menyebut status yang berbeda, dan pesan custom akan memperlihatkannya.',
      ),

      h2('2. Jalankan di 1.4.2'),
      code(
        'text',
        `
        $ npx playwright test tests/api-bug.spec.ts

        Running 5 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (79ms)
          ✘  2 [chromium] › tests/api-bug.spec.ts:3:1 › jumlah minus ditolak (105ms)
          ✘  3 [chromium] › tests/api-bug.spec.ts:9:1 › jumlah nol ditolak (103ms)
          ✘  4 [chromium] › tests/api-bug.spec.ts:15:1 › buku yang sama di dua baris tidak boleh melebihi stok (99ms)
          ✘  5 [chromium] › tests/api-bug.spec.ts:25:1 › pesanan yang sudah dikirim tidak bisa dibatalkan (97ms)
        `,
        { caption: 'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Potongan awal.' },
      ),
      code(
        'text',
        `
          3 failed
            [chromium] › tests/api-bug.spec.ts:3:1 › jumlah minus ditolak ──────────────────────────────────
            [chromium] › tests/api-bug.spec.ts:9:1 › jumlah nol ditolak ────────────────────────────────────
            [chromium] › tests/api-bug.spec.ts:25:1 › pesanan yang sudah dikirim tidak bisa dibatalkan ─────
          2 passed (2.1s)
        [exit 1]
        `,
        { caption: 'Potongan akhir. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      table(
        ['Test', 'Diterima di 1.4.2', 'Bug'],
        [
          ['jumlah minus ditolak', '201, subtotal -90.000 dan total -75.000', 'B5'],
          ['jumlah nol ditolak', '201, subtotal 0 dan total 15.000, hanya ongkir', 'B5'],
          ['dua baris melebihi stok', '201, gagal sesuai harapan `test.fail`', 'B7'],
          ['batal setelah dikirim', '200, status menjadi dibatalkan', 'B8'],
        ],
      ),
      p(
        'Angka di kolom tengah diambil dari pesan custom setiap kegagalan, yang berisi jawaban server lengkap. Pesanan dengan total minus tujuh puluh lima ribu rupiah adalah bukti yang langsung bisa ditempel ke laporan B5.',
      ),

      h2('3. Jalankan di 1.5.1'),
      code(
        'bash',
        `
        $ npx playwright test tests/api-bug.spec.ts

        Running 5 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (83ms)
          ✓  2 [chromium] › tests/api-bug.spec.ts:3:1 › jumlah minus ditolak (79ms)
          ✓  3 [chromium] › tests/api-bug.spec.ts:9:1 › jumlah nol ditolak (56ms)
          ✘  4 [chromium] › tests/api-bug.spec.ts:15:1 › buku yang sama di dua baris tidak boleh melebihi stok (70ms)
          ✓  5 [chromium] › tests/api-bug.spec.ts:25:1 › pesanan yang sudah dikirim tidak bisa dibatalkan (79ms)

          5 passed (1.2s)
        $ curl -s http://localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":9},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":2},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
        { caption: 'Kedai Buku 1.5.1, baru dijalankan dengan `--ulang`.' },
      ),
      p(
        'B5 dan B8 lulus, B7 gagal sesuai harapan. Perhatikan stok di baris terakhir. Kumpulan Cerpen Senja tinggal 9, padahal semua pesanan lain dikembalikan. Test B8 di 1.5.1 meninggalkan satu pesanan berstatus dikirim, dan fixture tidak bisa membatalkannya karena 1.5.1 sudah benar menolak pembatalan itu. Penolakan di teardown tidak dilaporkan sebagai kegagalan, jadi satu-satunya tanda adalah stok yang berkurang satu di setiap putaran.',
      ),

      h2('4. Seluruh suite di dua versi'),
      p('Jalankan semua test kategori ini, UI dan API, dengan satu perintah.'),
      code(
        'text',
        `
          13 failed
            [chromium] › tests/api-bug.spec.ts:3:1 › jumlah minus ditolak ──────────────────────────────────
            [chromium] › tests/api-bug.spec.ts:9:1 › jumlah nol ditolak ────────────────────────────────────
            [chromium] › tests/api-bug.spec.ts:25:1 › pesanan yang sudah dikirim tidak bisa dibatalkan ─────
            [chromium] › tests/api-daftar.spec.ts:3:1 › umur 17 boleh mendaftar ────────────────────────────
            [chromium] › tests/api-pesanan.spec.ts:17:1 › Ayu tidak bisa membaca pesanan Budi ──────────────
            [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar ───────────────────────────────
            [chromium] › tests/diskon.spec.ts:3:1 › potongan HEMAT10 paling banyak Rp25.000 ────────────────
            [chromium] › tests/diskon.spec.ts:10:1 › ongkir dihitung dari subtotal sesudah potongan ────────
            [chromium] › tests/diskon.spec.ts:18:1 › HEMAT10 di bawah Rp100.000 ditolak dengan pesan ───────
            [chromium] › tests/diskon.spec.ts:25:1 › kode diskon tidak membedakan huruf besar dan kecil ────
            [chromium] › tests/regresi.spec.ts:14:3 › K-04 potongan Rp255.000 dibatasi @regresi ────────────
            [chromium] › tests/regresi.spec.ts:14:3 › K-05 ongkir sesudah potongan @regresi ────────────────
            [chromium] › tests/regresi.spec.ts:14:3 › K-07 hemat10 huruf kecil diterima @regresi ───────────
          38 passed (33.2s)
        [exit 1]
        `,
        {
          caption:
            'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Potongan akhir. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      code(
        'bash',
        `
          51 passed (20.0s)
        $ curl -s http://localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":9},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":2},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
        {
          caption:
            'Kedai Buku 1.5.1, baru dijalankan dengan `--ulang`. Potongan akhir, diikuti stok.',
        },
      ),
      table(
        ['Bug', 'Lapisan', 'Kedai Buku 1.4.2', 'Kedai Buku 1.5.1'],
        [
          ['B1 umur 17', 'UI dan API', 'Gagal', 'Lulus'],
          ['B5 jumlah minus dan nol', 'API', 'Gagal', 'Lulus'],
          ['B6, B14, B15, B16 potongan dan ongkir', 'UI dan API', 'Gagal', 'Lulus'],
          ['B8 batal setelah dikirim', 'API', 'Gagal', 'Lulus'],
          ['B9 pesanan orang lain', 'API', 'Gagal', 'Lulus'],
          ['B2, B3, B4, B11, B13', 'UI, `test.fail`', 'Masih ada', 'Masih ada'],
          ['B7 dua baris', 'API, `test.fail`', 'Masih ada', 'Masih ada'],
          ['B10 stack trace bocor', 'API, `test.fail`', 'Masih ada', 'Masih ada'],
          [
            'Temuan 4.5 katalog gagal dimuat',
            'UI dengan mock, `test.fail`',
            'Masih ada',
            'Masih ada',
          ],
          [
            'B12 Pesan sekarang bukan tombol',
            'Komentar di `kedai.ts`',
            'Tidak diuji',
            'Tidak diuji',
          ],
          [
            'B17 server mati dari folder salah',
            'Di luar jangkauan test',
            'Tidak diuji',
            'Tidak diuji',
          ],
        ],
      ),
      p(
        'Tiga belas kegagalan di 1.4.2, semuanya bug yang diperbaiki di 1.5.0. Lima puluh satu test lulus di 1.5.1, termasuk delapan kegagalan yang diharapkan. Matriks ini menjawab pertanyaan pemilik toko di QA Basic sub-bab 4.7 dengan bukti yang bisa diulang siapa pun, dan B17 tetap tercatat sebagai bug yang hanya bisa diperiksa dengan tangan, karena ia terjadi saat server dijalankan dari folder yang salah.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          [
            '4.1 Fixture request',
            'Pesan custom `await res.text()` sebagai bukti di setiap kegagalan',
          ],
          ['4.2 Otorisasi', 'Fixture `ayu` yang masuk lewat API dan membatalkan pesanannya'],
          ['4.3 Bentuk respons', 'Pesan jawaban dibaca untuk mengisi tabel hasil'],
          ['4.4 Data lewat API', 'Setup project lewat API yang dipakai seluruh suite'],
          ['4.5 Mock', 'Temuan baru yang ikut tercatat di matriks'],
          ['4.6 Regresi', 'Pola gagal di 1.4.2 dan lulus di 1.5.1 untuk confirmation test'],
        ],
      ),
      checklist(
        'qa-automation/uji-api/praktik',
        'Checklist praktik 4.7',
        'Setiap harapan di `api-bug.spec.ts` merujuk requirement, R3.1, R3.2, atau R4.3',
        'Di Kedai Buku 1.4.2, test B5 dan B8 gagal dengan jawaban server di pesannya',
        'Di Kedai Buku 1.5.1, seluruh suite lulus, termasuk kegagalan yang diharapkan',
        'Stok setelah putaran di 1.5.1 diperiksa lewat `/api/buku`, dan sisa dari test B8 dipahami sebabnya',
        'Matriks bug mencatat setiap bug dari QA Basic beserta lapisan test-nya, termasuk yang tidak diuji',
        'Latihan tambahan, tulis test untuk perpindahan status dari selesai ke dibatalkan, yang dilarang R4.4',
      ),

      h2('Rangkuman'),
      ul(
        'Bug yang tidak bisa dipicu dari halaman diuji lewat API, dengan harapan dari requirement.',
        'Satu `npm run e2e` menjalankan test UI dan API, dan hasilnya membentuk satu matriks bug.',
        'Kegagalan di teardown tidak dilaporkan, sehingga sisa data harus diperiksa sendiri.',
        'Test yang meninggalkan data yang tidak bisa dibereskan dicatat, bukan disembunyikan.',
        'Bug yang terjadi di luar jangkauan test, seperti cara menjalankan server, tetap dicatat di matriks.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Lihat lagi stok setelah putaran di 1.4.2. Cerpen Senja kembali 10, walau test B5 membuat pesanan dengan jumlah -2 yang di QA Basic sub-bab 3.3 terbukti menaikkan stok dari 10 menjadi 12. Teardown fixture membatalkan pesanan itu, dan pembatalan menambahkan jumlahnya kembali ke stok, yaitu -2, sehingga stok turun lagi ke 10. Fixture membereskan bahkan data yang lahir dari bug, karena ia tidak peduli apakah pesanannya masuk akal, hanya bahwa pesanan itu dibuat test.',
      ),
      p(
        'Test B8 di 1.5.1 adalah kebalikannya. Data yang dibuatnya sah, dan justru karena aplikasinya benar, data itu tidak bisa dibatalkan. Ada tiga pilihan jujur. Menerima sisanya dan menjalankan Kedai Buku dengan `--ulang` sebelum putaran penting. Memakai server baru di setiap putaran, seperti bab 5. Atau meminta tim menyediakan cara membereskan data test, misalnya endpoint khusus environment test. Pilihan yang tidak jujur adalah menghapus test B8 karena merepotkan, karena ialah satu-satunya test yang membuktikan aturan R4.3.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Stok Cerpen Senja turun satu di setiap putaran di 1.5.1',
            'Pesanan berstatus dikirim dari test B8 tidak bisa dibatalkan',
            'Jalankan Kedai Buku dengan `--ulang` sebelum putaran penting, atau server baru per putaran',
          ],
          [
            'Test B8 gagal dengan `Status tidak bisa berpindah dari "dibuat" ke "dikirim"`',
            'Langkah dibayar terlewat atau gagal',
            'Baca pesan custom, lalu periksa urutan `ubahStatus`',
          ],
          [
            'Test B7 dilaporkan `Expected to fail, but passed.`',
            'Server menolak dengan 409, artinya B7 diperbaiki, atau stok Atlas sudah kurang dari 2 sebelum test',
            'Periksa stok lewat `/api/buku` sebelum menyimpulkan B7 diperbaiki',
          ],
          [
            'Test UI yang memakai Cerpen Senja kehilangan tombol Tambah',
            'Sisa dari test B8 sudah menghabiskan stoknya setelah banyak putaran',
            'Jalankan Kedai Buku dengan `--ulang`',
          ],
        ],
      ),
      p(
        'Baris ketiga penting. `test.fail` yang tiba-tiba lulus bisa berarti bug diperbaiki, bisa juga berarti keadaan awal test berubah. Kalau stok Atlas sudah 1, dua baris berisi 2 ditolak 409 karena baris pertama saja sudah melebihi stok, dan test lulus tanpa B7 diperbaiki. Pelajaran sub-bab 3.3 berlaku lagi, selidiki dulu sebelum mencabut anotasi.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menguji jumlah minus, tidak nol',
            'Minus adalah kasus yang ekstrem',
            'Perbaikan setengah jadi seperti 1.4.4 di QA Basic menolak minus tetapi menerima nol',
          ],
          [
            'Menghapus test yang meninggalkan sisa data',
            'Suite jadi bersih',
            'Aturan R4.3 tidak lagi diuji',
          ],
          [
            'Mengabaikan stok setelah putaran',
            'Semua test lulus',
            'Sisa data menumpuk dan suatu hari membuat test lain gagal tanpa sebab jelas',
          ],
          [
            'Menganggap bug yang tidak bisa diuji sudah aman',
            'Tidak ada test yang merah',
            'Tidak ada test berarti tidak ada bukti apa pun, ke arah mana pun',
          ],
          [
            'Menyebut matriks lengkap padahal ada bug di luar jangkauan',
            'Semua yang bisa diuji sudah diuji',
            'Pemilik toko perlu tahu bagian mana yang tidak diperiksa suite',
          ],
        ],
      ),
      p(
        'Kesalahan pertama mengulang pelajaran QA Basic sub-bab 4.3. Perbaikan yang hanya menolak nilai yang tertulis di laporan, minus dua, lolos dari confirmation test yang hanya mengulang nilai itu. Test jumlah nol ada untuk menangkap perbaikan setengah jadi seperti itu.',
      ),
      callout(
        'tip',
        'Simpan matriksnya bersama laporan',
        'Tabel matriks di langkah 4 dan dua laporan HTML dari kedua versi adalah lampiran untuk laporan penutup rilis. Salin folder `playwright-report` setelah setiap putaran, seperti saran di sub-bab 3.8.',
      ),
      references(
        {
          label: 'API testing',
          href: 'https://playwright.dev/docs/api-testing',
          source: 'Playwright',
          note: 'Test API dengan fixture request.',
        },
        {
          label: 'Fixtures',
          href: 'https://playwright.dev/docs/test-fixtures',
          source: 'Playwright',
          note: 'Teardown yang membatalkan pesanan.',
        },
        {
          label: 'HTTP response status codes',
          href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
          source: 'MDN',
          note: 'Arti 200, 201, 401, 404, 409, dan 422 yang dipakai Kedai Buku.',
        },
      ),
    ],
  ),
];
