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
 * QA Automation — Chapter 3, eight lessons.
 *
 * Testing the rest of Kedai Buku through the browser: login and a deferred bug kept as test.fail,
 * form validation in the browser and on the server, the catalogue and the phone layout, the cart
 * and orders, logging in once through a setup project, Page Object and fixtures, test data
 * isolation, and a practice that turns the HEMAT10 decision table into four tests.
 *
 * Same environment as chapter 2 (node:24-bookworm, Playwright 1.64.0, Chrome for Testing 156),
 * same cumulative uji-kedai folder, Kedai Buku 1.4.2 and 1.5.1 restarted with --ulang before every
 * capture that orders books. Transcripts are in plans/kategori-qa-automation/keluaran/bab3-*.txt.
 * Several results contradicted the first design and are taught as found: storageState is empty
 * because Kedai Buku keeps its token in sessionStorage, expected failures do not keep a trace under
 * retain-on-failure, test.fail does not absorb a timeout, and B13 only appears once the cart has a
 * row.
 */
export const lessons: LessonDraft[] = [
  written(
    'menguji-masuk',
    'Menguji Masuk dan Bug yang Sengaja Ditunda',
    13,
    'Menulis test formulir Masuk termasuk requirement pesan gagal yang sama, lalu menyimpan test untuk bug yang belum akan diperbaiki dengan test.fail supaya tetap berjalan tanpa membuat suite merah.',
    [
      p(
        'Bab 2 menguji formulir Daftar akun. Bab ini menguji sisa halaman Kedai Buku satu per satu, dimulai dari formulir Masuk. Formulir ini kecil, tetapi menyimpan satu requirement yang sering terlewat, R2.2, bila gagal masuk tampilkan pesan yang sama tanpa memberi tahu bagian mana yang salah. Di QA Basic, pelanggaran requirement itu dicatat sebagai bug B4, dan laporan penutup sub-bab 4.7 menyebutnya masih ada di 1.5.1, karena pemilik toko sengaja menundanya.',
      ),
      p(
        'Itu memunculkan pertanyaan baru yang tidak ada di pengujian manual. Test otomatis untuk B4 akan merah di setiap putaran sampai bug-nya diperbaiki, mungkin berbulan-bulan. Suite yang selalu merah cepat diabaikan, seperti studi kasus sub-bab 2.3. Menghapus test-nya berarti kehilangan pengingat. Playwright punya jalan ketiga. Bayangkan papan pengumuman di kantor yang mencatat lampu lorong yang memang rusak dan sedang menunggu suku cadang. Orang yang lewat tidak perlu melapor lagi, tetapi begitu lampunya menyala, catatan itu harus dicabut. Batas analoginya, catatan di papan tidak mencabut dirinya sendiri, sedangkan Playwright akan memberi tahu saat bug-nya ternyata sudah diperbaiki.',
      ),

      terms(
        {
          term: 'test.fail',
          meaning:
            'Anotasi yang menyatakan sebuah test memang diharapkan gagal, dibaca "tes feil". Playwright tetap menjalankannya, menghitungnya lulus kalau ia gagal, dan menghitungnya gagal kalau ia ternyata lulus. Argumen kedua adalah alasan yang dicatat di laporan.',
        },
        {
          term: 'expected failure',
          meaning:
            'Kegagalan yang sudah diketahui dan disengaja dicatat, dibaca "ekspek-ted feilyer". Dalam pengujian, biasanya untuk bug yang sudah dilaporkan tetapi ditunda perbaikannya.',
        },
        {
          term: 'test.skip dan test.fixme',
          meaning:
            'Dua anotasi yang membuat test tidak dijalankan sama sekali, dibaca "tes skip" dan "tes fiks-mi". `skip` dipakai saat test tidak relevan di suatu keadaan, misalnya browser tertentu. `fixme` dipakai saat test-nya sendiri belum bisa dijalankan.',
        },
        {
          term: 'innerText',
          meaning:
            'Method locator untuk membaca teks yang tampil di sebuah elemen, dibaca "iner-teks". Seperti `textContent()`, ia membaca sekali dan tidak menunggu. Aman dipakai setelah web-first assertion memastikan teksnya sudah ada.',
        },
      ),

      h2('Test untuk formulir Masuk'),
      p(
        'Formulir Masuk punya kolom Email dan Password yang namanya sama dengan formulir Daftar akun, jadi pencariannya dipersempit ke kotak berjudul Masuk, sesuai sub-bab 2.4. Simpan file berikut di folder `tests`.',
      ),
      code(
        'ts',
        `
        import { test, expect, type Page } from '@playwright/test';

        async function masuk(page: Page, email: string, password: string) {
          await page.goto('/');
          const kotak = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Masuk' }) });
          await kotak.getByLabel('Email').fill(email);
          await kotak.getByLabel('Password').fill(password);
          await kotak.getByRole('button', { name: 'Masuk' }).click();
        }

        test('Ayu berhasil masuk', async ({ page }) => {
          await masuk(page, 'ayu@contoh.id', 'rahasia123');

          await expect(page.locator('#pesan-masuk')).toHaveText('Masuk sebagai Ayu');
        });

        test('pesan gagal masuk sama untuk email dan password yang salah', async ({ page }) => {
          const pesan = page.locator('#pesan-masuk');

          await masuk(page, 'ayu@contoh.id', 'salah12345');
          await expect(pesan).not.toHaveText('');
          const pesanPasswordSalah = await pesan.innerText();

          await masuk(page, 'tidakada@contoh.id', 'salah12345');
          await expect(pesan).toHaveText(pesanPasswordSalah);
        });
        `,
        { filename: 'tests/masuk.spec.ts' },
      ),
      p(
        'Test pertama memastikan akun contoh Ayu bisa masuk. Test kedua menerjemahkan R2.2 menjadi langkah. Masuk dengan password yang salah, simpan pesan yang muncul, lalu masuk dengan email yang tidak terdaftar dan harapkan pesan yang persis sama. Isi pesannya tidak ditentukan requirement, jadi test ini tidak menulis teks apa pun sebagai harapan. Ia hanya menuntut kedua pesan sama.',
      ),
      p(
        'Perhatikan urutan di tengah test kedua. `await expect(pesan).not.toHaveText(\'\')` menunggu sampai pesan pertama muncul. Baru sesudah itu `innerText()` membacanya. Kalau urutannya dibalik, `innerText()` membaca paragraf yang masih kosong, persis kegagalan "membaca tanpa menunggu" di sub-bab 2.5.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/masuk.spec.ts

        Running 2 tests using 1 worker

          ✓  1 [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk (298ms)
          ✘  2 [chromium] › tests/masuk.spec.ts:17:1 › pesan gagal masuk sama untuk email dan password yang salah (5.4s)


          1) [chromium] › tests/masuk.spec.ts:17:1 › pesan gagal masuk sama untuk email dan password yang salah 

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('#pesan-masuk')
            Expected: "Password salah"
            Received: "Email tidak terdaftar"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('#pesan-masuk') with timeout 5000ms
              - waiting for locator('#pesan-masuk')
                - locator resolved to <p class="pesan" id="pesan-masuk"></p>
                - unexpected value ""
                13 × locator resolved to <p class="pesan" id="pesan-masuk">Email tidak terdaftar</p>
                   - unexpected value "Email tidak terdaftar"


              23 |
              24 |   await masuk(page, 'tidakada@contoh.id', 'salah12345');
            > 25 |   await expect(pesan).toHaveText(pesanPasswordSalah);
                 |                       ^
              26 | });
              27 |
                at /home/kamu/uji-kedai/tests/masuk.spec.ts:25:23

            Error Context: test-results/masuk-pesan-gagal-masuk-sa-f80c4-ail-dan-password-yang-salah-chromium/error-context.md
        `,
        { caption: 'Kedai Buku 1.4.2, potongan sampai kegagalan pertama.' },
      ),
      p(
        '`Expected` adalah pesan pertama, "Password salah". `Received` adalah pesan kedua, "Email tidak terdaftar". Call log menceritakan urutannya. Paragraf sempat kosong setelah halaman dibuka ulang, lalu 13 kali berturut-turut berisi pesan kedua. Pesannya berbeda, jadi siapa pun yang mencoba masuk bisa tahu apakah sebuah email terdaftar di Kedai Buku. Di Kedai Buku 1.5.1 hasilnya sama.',
      ),
      code(
        'text',
        `
            Expected: "Password salah"
            Received: "Email tidak terdaftar"
        `,
        { caption: 'Kedai Buku 1.5.1, dua baris dari kegagalan yang sama.' },
      ),

      h2('Menyimpan test untuk bug yang ditunda'),
      p(
        'Ada empat pilihan untuk test yang menangkap bug yang tidak akan diperbaiki dalam waktu dekat. Dokumentasi Playwright membedakannya dengan jelas.',
      ),
      table(
        ['Pilihan', 'Test dijalankan?', 'Yang terjadi saat bug-nya diperbaiki'],
        [
          [
            'Menghapus test',
            'Tidak',
            'Tidak ada yang tahu, dan regression berikutnya tidak tertangkap',
          ],
          ['`test.skip()`', 'Tidak', 'Tidak ada yang tahu sampai seseorang membaca ulang kodenya'],
          ['`test.fixme()`', 'Tidak', 'Sama dengan `skip`, hanya alasannya berbeda'],
          [
            '`test.fail()`',
            'Ya, dan harus gagal',
            'Test lulus, Playwright melaporkannya sebagai gagal, dan tim tahu anotasinya harus dicabut',
          ],
        ],
      ),
      p(
        'Hanya `test.fail()` yang tetap memeriksa bug-nya setiap putaran. Tambahkan satu baris di awal test kedua, dengan alasan yang menyebut nomor bug, sama seperti nomor laporan di QA Basic bab 4.',
      ),
      code(
        'ts',
        `
        test.fail(true, 'B4, belum diperbaiki sampai 1.5.1');
        `,
        {
          caption:
            'Baris pertama di dalam test "pesan gagal masuk sama untuk email dan password yang salah".',
        },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/masuk.spec.ts

        Running 2 tests using 1 worker

          ✓  1 [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk (283ms)
          ✘  2 [chromium] › tests/masuk.spec.ts:17:1 › pesan gagal masuk sama untuk email dan password yang salah (5.4s)

          2 passed (6.2s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),
      p(
        'Hasilnya mungkin membingungkan pada pembacaan pertama. Test kedua masih bertanda ✘, tetapi ringkasannya `2 passed`, dan tidak ada rincian kegagalan. Simbol di reporter `list` menunjukkan apa yang sebenarnya terjadi, yaitu test itu gagal. Ringkasan menghitung berdasarkan harapan, dan kegagalan yang diharapkan dihitung lulus. Exit code-nya 0, jadi pipeline CI di bab 5 tidak terhenti oleh B4, sementara B4 tetap diperiksa di setiap putaran.',
      ),

      h2('Rangkuman'),
      ul(
        'Requirement tentang kesamaan dua hal diuji dengan membandingkan keduanya, bukan dengan menebak teks persisnya.',
        'Baca teks dengan `innerText()` hanya setelah web-first assertion memastikan teksnya sudah tampil.',
        '`test.fail()` menjaga test untuk bug yang ditunda tetap berjalan tanpa membuat suite merah.',
        'Di reporter `list`, simbol menunjukkan hasil sebenarnya, ringkasan menunjukkan hasil dibanding harapan.',
        'Alasan di `test.fail()` menyebut nomor bug, supaya siapa pun tahu kapan anotasinya boleh dicabut.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kenapa pemilik toko menulis R2.2? Keluaran test di atas menjawabnya. Dengan pesan yang berbeda, seseorang bisa mengirim seribu email dari daftar yang ia punya ke formulir Masuk, lalu memisahkan mana yang dijawab "Password salah". Hasilnya daftar pelanggan Kedai Buku, tanpa satu password pun ditebak. Teknik ini disebut account enumeration, dan pedoman OWASP untuk autentikasi menyarankan pesan gagal yang sama persis karena alasan itu.',
      ),
      p(
        'Di QA Basic sub-bab 4.2, B4 diberi severity dan priority tinggi dengan alasan yang sama, daftar pelanggan bisa dikumpulkan orang lain. Meski begitu, sub-bab 4.5 mencatat pemilik toko sengaja menundanya, dan laporan penutup sub-bab 4.7 memastikan ia masih ada di 1.5.1. Test otomatis tidak mengubah keputusan itu, dan memang bukan tugasnya. Yang berubah, keputusan itu kini tercatat di kode test dengan alasannya, dan setiap putaran membuktikan bahwa risikonya masih ada. Kalau developer memperbaiki B4 di versi berikutnya tanpa memberi tahu siapa pun, suite akan merah dengan pesan yang menyuruh mencabut anotasinya, dan itulah saat yang tepat untuk menutup laporan B4.',
      ),

      h2('Saat error-nya muncul'),
      p(
        "Untuk melihat pesan yang muncul saat bug yang ditandai ternyata sudah diperbaiki, tambahkan sementara `test.fail(true, 'percobaan')` di test pertama, yang pasti lulus.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/masuk.spec.ts

        Running 2 tests using 1 worker

          ✓  1 [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk (325ms)
          ✘  2 [chromium] › tests/masuk.spec.ts:18:1 › pesan gagal masuk sama untuk email dan password yang salah (5.4s)


          1) [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk ────────────────────────────────────

            Expected to fail, but passed.

            attachment #1: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/masuk-Ayu-berhasil-masuk-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/masuk-Ayu-berhasil-masuk-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk ─────────────────────────────────────
          1 passed (6.7s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.5.1. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        '`Expected to fail, but passed.` adalah satu-satunya isi rinciannya. Simbol test pertama ✓ karena ia memang lulus, dan justru karena itu ia dihitung gagal. Hapus baris percobaan itu sebelum melanjutkan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            '`Expected to fail, but passed.`',
            'Bug yang ditandai `test.fail` sudah diperbaiki, atau test-nya tidak lagi memeriksa bug itu',
            'Pastikan dulu bug-nya memang diperbaiki, lalu cabut anotasinya dan tutup laporannya',
          ],
          [
            'Test bertanda ✘ tetapi ringkasan menyebut semua lulus',
            'Test itu memakai `test.fail` dan gagal seperti yang diharapkan',
            'Tidak ada yang salah. Baca alasan anotasinya di kode',
          ],
          [
            '`Expected` berisi teks kosong pada test pembanding',
            'Pesan pertama dibaca sebelum muncul',
            "Tunggu dengan `not.toHaveText('')` sebelum `innerText()`",
          ],
          [
            "`strict mode violation: getByLabel('Email')`",
            'Kolom dicari di seluruh halaman, bukan di kotak Masuk',
            'Persempit dengan `section` berjudul Masuk',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis test B4 yang mengharapkan teks "Password salah" untuk keduanya',
            'Itu salah satu pesan yang ada',
            'Requirement tidak menentukan teksnya. Pesan seragam lain yang sah akan membuat test merah',
          ],
          [
            'Memakai `test.skip` untuk bug yang ditunda',
            'Suite jadi hijau',
            'Test tidak pernah dijalankan, dan perbaikan atau kerusakan berikutnya tidak terlihat',
          ],
          [
            '`test.fail` tanpa alasan',
            'Anotasinya sudah cukup jelas hari ini',
            'Setahun lagi tidak ada yang tahu bug mana yang dimaksud',
          ],
          [
            'Menandai `test.fail` pada test yang gagal karena test-nya sendiri salah',
            'Suite jadi hijau',
            'Kesalahan test disamarkan sebagai bug aplikasi',
          ],
          [
            'Membandingkan pesan dengan `textContent()` tanpa menunggu',
            'Pesannya terlihat di layar saat dicoba manual',
            'Paragraf dibaca saat masih kosong',
          ],
        ],
      ),
      p(
        'Kesalahan keempat paling berbahaya. `test.fail` adalah pernyataan bahwa aplikasinya salah dan test-nya benar. Sebelum menulisnya, pastikan kegagalannya sudah diselidiki seperti laporan bug di QA Basic, termasuk membaca trace bila perlu, dan sudah ada laporan yang nomornya bisa disebut di alasan.',
      ),
      callout(
        'tip',
        'Cari semua bug yang ditunda dengan satu perintah',
        'Karena setiap alasan diawali nomor bug, `grep -rn "test.fail" tests` mencetak daftar semua bug yang sedang ditunda beserta file dan barisnya. Daftar itu bisa dicocokkan dengan laporan penutup QA Basic sub-bab 4.7.',
      ),
      references(
        {
          label: 'Annotations',
          href: 'https://playwright.dev/docs/test-annotations',
          source: 'Playwright',
          note: 'Perbedaan test.skip, test.fail, dan test.fixme.',
        },
        {
          label: 'Authentication Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html#authentication-and-error-messages',
          source: 'OWASP',
          note: 'Kenapa pesan gagal masuk harus sama untuk email dan password yang salah.',
        },
        {
          label: 'innerText',
          href: 'https://playwright.dev/docs/api/class-locator#locator-inner-text',
          source: 'Playwright',
          note: 'Membaca teks yang tampil di sebuah elemen.',
        },
      ),
    ],
  ),
  written(
    'validasi-formulir',
    'Validasi Formulir di Browser dan di Server',
    18,
    'Menguji aturan pendaftaran R1.1 sampai R1.4 di dua lapisan, validasi bawaan browser yang menahan formulir dan validasi server yang menolak permintaan, serta jebakan assertion negatif yang lulus terlalu cepat.',
    [
      p(
        'Di QA Basic bab 2, kamu merancang test case pendaftaran dengan equivalence partitioning dan boundary value analysis, lalu menjalankannya dengan tangan dan dengan curl. Formulir Daftar akun ternyata punya dua penjaga. Penjaga pertama adalah browser, yang membaca atribut seperti `min="17"` dan `minlength="8"` di HTML dan menolak mengirim formulir yang melanggarnya. Penjaga kedua adalah server, yang memeriksa ulang setiap permintaan apa pun asalnya.',
      ),
      p(
        'Keduanya punya tugas berbeda, dan test-nya pun berbeda. Penjaga di browser adalah kenyamanan, memberi tahu pengguna sebelum menunggu server. Penjaga di server adalah aturan sebenarnya, karena permintaan bisa dikirim tanpa browser sama sekali, seperti yang kamu lakukan dengan curl di QA Basic sub-bab 3.3. Bayangkan satpam di pintu depan gedung dan kunci di pintu ruangan. Satpam menghentikan sebagian besar orang yang salah alamat, tetapi kunci ruangan tetap harus terpasang, karena ada pintu samping. Batas analoginya, di Kedai Buku "pintu samping" itu terbuka untuk siapa saja yang tahu alamat API-nya, bukan hanya untuk orang yang menyelinap.',
      ),

      terms(
        {
          term: 'constraint validation',
          meaning:
            'Pemeriksaan bawaan browser terhadap atribut kolom seperti `required`, `min`, `max`, `minlength`, dan `type="email"`, dibaca "kon-streint validasi". Kalau ada kolom yang melanggar, browser tidak mengirim formulir dan menampilkan gelembung pesan di dekat kolom itu.',
        },
        {
          term: 'validationMessage',
          meaning:
            'Property kolom isian yang berisi pesan validasi dari browser, dibaca "validasi-on mesej". Kosong kalau isinya valid. Teksnya ditulis browser dalam bahasa antarmukanya, sehingga Chrome berbahasa Inggris menulis "Value must be greater than or equal to 17.".',
        },
        {
          term: 'toHaveJSProperty',
          meaning:
            'Web-first assertion yang membaca property JavaScript sebuah elemen, dibaca "tu hev jei-es properti". Dipakai untuk hal yang tidak tampil sebagai teks di halaman, seperti `validationMessage`.',
        },
        {
          term: 'nilai bawaan parameter',
          meaning:
            "Nilai yang dipakai sebuah parameter function kalau pemanggil tidak mengisinya. `password = 'rahasia123'` membuat `daftarkan(page, email, umur)` tetap bekerja seperti di sub-bab 2.8, sementara test password bisa mengisi password lain.",
        },
        {
          term: 'assertion negatif',
          meaning:
            'Assertion yang memastikan sesuatu tidak terjadi, misalnya `not.toHaveText(...)`. Di halaman yang berubah setelah menunggu server, assertion seperti ini bisa lulus seketika, sebelum perubahan yang ditakutkan sempat muncul.',
        },
      ),

      h2('Mengembangkan test pendaftaran'),
      p(
        'Ubah `tests/daftar.spec.ts` dari sub-bab 2.8 menjadi berikut. Fungsi `daftarkan` mendapat parameter password dengan nilai bawaan, dan kini mengembalikan kotak Daftar akun supaya test bisa memeriksa kolom di dalamnya. Dua test lama tidak berubah, dan empat test baru ditambahkan di bawahnya.',
      ),
      code(
        'ts',
        `
        import { test, expect, type Page } from '@playwright/test';

        async function daftarkan(page: Page, email: string, umur: string, password = 'rahasia123') {
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill(umur);
          await daftar.getByLabel('Password').fill(password);
          await daftar.getByRole('button', { name: 'Daftar' }).click();
          return daftar;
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

        test('umur 16 ditahan formulir sebelum dikirim', async ({ page }) => {
          const daftar = await daftarkan(page, \`rina\${Date.now()}@contoh.id\`, '16');

          await expect(daftar.getByLabel('Umur')).toHaveJSProperty(
            'validationMessage',
            'Value must be greater than or equal to 17.',
          );
        });

        test('password tanpa angka ditolak', async ({ page }) => {
          await daftarkan(page, \`rina\${Date.now()}@contoh.id\`, '20', 'rahasiaaja');

          await expect(page.locator('#pesan-daftar')).toHaveText(
            'Data tidak valid. password minimal 8 karakter dan memuat angka',
          );
        });

        test('password lebih dari 64 karakter ditolak', async ({ page }) => {
          test.fail(true, 'B3, belum diperbaiki sampai 1.5.1');
          await daftarkan(page, \`rina\${Date.now()}@contoh.id\`, '20', 'a1'.repeat(40));

          await expect(page.locator('#pesan-daftar')).toContainText('Data tidak valid');
        });

        test('email yang sama dengan huruf besar tidak bisa didaftarkan lagi', async ({ page }) => {
          test.fail(true, 'B2, belum diperbaiki sampai 1.5.1');
          const nomor = Date.now();
          await daftarkan(page, \`rina\${nomor}@contoh.id\`, '20');
          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun rina\${nomor}@contoh.id berhasil dibuat\`);

          await daftarkan(page, \`Rina\${nomor}@contoh.id\`, '20');
          await expect(page.locator('#pesan-daftar')).toHaveText('Email sudah terdaftar');
        });
        `,
        { filename: 'tests/daftar.spec.ts' },
      ),
      p(
        'Test umur 16 memeriksa penjaga di browser. Kolom Umur punya atribut `min="17"`, jadi saat Daftar diklik, browser menolak mengirim dan mengisi `validationMessage`. Assertion menunggu property itu berisi pesan yang tepat. Kalau browser tidak menahan formulir, property itu tetap kosong dan test-nya gagal. Pesan yang diharapkan berbahasa Inggris karena browser Playwright berbahasa Inggris secara bawaan.',
      ),
      p(
        'Test password tanpa angka memeriksa penjaga di server. HTML formulir hanya meminta minimal 8 karakter, tanpa aturan tentang angka, jadi `rahasiaaja` lolos dari browser dan sampai ke server, yang menolaknya dengan pesan R1.4. Dua test terakhir adalah bug yang ditunda di QA Basic, B3 untuk password lebih dari 64 karakter dan B2 untuk email yang sama dengan huruf besar berbeda, sehingga keduanya ditandai `test.fail` seperti sub-bab 3.1.',
      ),
      p(
        'Test B2 mendaftarkan dua email yang sama kecuali huruf pertamanya. Angka yang sama dari `Date.now()` disimpan di `nomor` dan dipakai untuk keduanya, supaya pasangan email itu baru di setiap putaran tetapi tetap berpasangan. Test B3 memakai `\'a1\'.repeat(40)`, yaitu "a1" diulang 40 kali, password 80 karakter yang memuat angka sehingga hanya melanggar batas panjang.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/daftar.spec.ts

        Running 6 tests using 1 worker

          ✓  1 [chromium] › tests/daftar.spec.ts:15:1 › umur 20 berhasil mendaftar (320ms)
          ✘  2 [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar (5.2s)
          ✓  3 [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim (253ms)
          ✓  4 [chromium] › tests/daftar.spec.ts:38:1 › password tanpa angka ditolak (212ms)
          ✘  5 [chromium] › tests/daftar.spec.ts:46:1 › password lebih dari 64 karakter ditolak (5.2s)
          ✘  6 [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi (5.4s)


          1) [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar ──────────────────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('#pesan-daftar')
            Expected: "Akun rina1791951283896@contoh.id berhasil dibuat"
            Received: "Data tidak valid. umur harus 17 sampai 100 tahun"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('#pesan-daftar') with timeout 5000ms
              - waiting for locator('#pesan-daftar')
                14 × locator resolved to <p class="pesan" id="pesan-daftar">Data tidak valid. umur harus 17 sampai 100 tahun</p>
                   - unexpected value "Data tidak valid. umur harus 17 sampai 100 tahun"


              24 |   await daftarkan(page, email, '17');
              25 |
            > 26 |   await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
                 |                                               ^
              27 | });
              28 |
              29 | test('umur 16 ditahan formulir sebelum dikirim', async ({ page }) => {
                at /home/kamu/uji-kedai/tests/daftar.spec.ts:26:47

            Error Context: test-results/daftar-umur-17-boleh-mendaftar-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/daftar-umur-17-boleh-mendaftar-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/daftar-umur-17-boleh-mendaftar-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar ───────────────────────────────
          5 passed (17.7s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Satu kegagalan sungguhan, bug umur 17 yang sudah kamu kenal dari sub-bab 2.8. Test B3 dan B2 bertanda ✘ dan dihitung lulus karena memang diharapkan gagal. Di Kedai Buku 1.5.1, umur 17 ikut lulus.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/daftar.spec.ts

        Running 6 tests using 1 worker

          ✓  1 [chromium] › tests/daftar.spec.ts:15:1 › umur 20 berhasil mendaftar (306ms)
          ✓  2 [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar (269ms)
          ✓  3 [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim (205ms)
          ✓  4 [chromium] › tests/daftar.spec.ts:38:1 › password tanpa angka ditolak (215ms)
          ✘  5 [chromium] › tests/daftar.spec.ts:46:1 › password lebih dari 64 karakter ditolak (5.2s)
          ✘  6 [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi (5.4s)

          6 passed (12.2s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),
      table(
        ['Test', 'Requirement', 'Penjaga yang diuji', 'Hasil di 1.4.2 dan 1.5.1'],
        [
          ['umur 20 berhasil mendaftar', 'R1.3', 'Server', 'Lulus di keduanya'],
          ['umur 17 boleh mendaftar', 'R1.3', 'Server', 'Gagal di 1.4.2, lulus di 1.5.1'],
          ['umur 16 ditahan formulir', 'R1.3', 'Browser', 'Lulus di keduanya'],
          ['password tanpa angka ditolak', 'R1.4', 'Server', 'Lulus di keduanya'],
          [
            'password lebih dari 64 karakter ditolak',
            'R1.4',
            'Server, karena HTML tidak membatasi panjang',
            'Bug B3 di keduanya',
          ],
          ['email beda huruf tidak bisa didaftarkan lagi', 'R1.2', 'Server', 'Bug B2 di keduanya'],
        ],
      ),
      p(
        'Kolom terakhir menunjukkan kenapa test umur 16 tidak cukup untuk aturan umur. Ia hanya membuktikan browser menahan formulir. Apakah server juga menolak umur 16 kalau permintaan dikirim langsung, itu urusan test API di bab 4, yang mengirim permintaan tanpa melewati browser.',
      ),

      h2('Rangkuman'),
      ul(
        'Formulir punya dua penjaga, validasi bawaan browser untuk kenyamanan dan validasi server sebagai aturan sebenarnya.',
        "`toHaveJSProperty('validationMessage', ...)` membuktikan browser menahan formulir dan menunggu sampai pesannya terisi.",
        'Aturan yang tidak tertulis di HTML, seperti password harus memuat angka, hanya bisa diuji di sisi server.',
        'Test UI yang lulus di penjaga browser belum membuktikan server menolak. Itu tugas test API.',
        'Assertion negatif di halaman yang menunggu server harus didahului assertion yang memastikan jawabannya sudah datang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Versi pertama test B3 di sebuah tim ditulis dengan assertion negatif. Logikanya terasa benar, password 80 karakter tidak boleh menghasilkan pesan "berhasil dibuat". Test itu ditulis tanpa `test.fail`, karena penulisnya berharap ia merah selama bug-nya ada.',
      ),
      code(
        'ts',
        `
        await expect(page.locator('#pesan-daftar')).not.toHaveText(/berhasil dibuat/);
        `,
        {
          caption:
            "Baris assertion test B3 di versi pertama, menggantikan `toContainText('Data tidak valid')`.",
        },
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/daftar.spec.ts -g "64 karakter"

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/daftar.spec.ts:46:1 › password lebih dari 64 karakter ditolak (225ms)

          1 passed (711ms)
        `,
        { caption: 'Kedai Buku 1.4.2, yang menerima password 80 karakter.' },
      ),
      p(
        'Hijau dalam 225 milidetik, di versi yang punya bug B3. Assertion itu dijalankan tepat setelah klik Daftar, saat paragraf pesan masih kosong. Teks kosong memang tidak memuat "berhasil dibuat", jadi assertion-nya lulus seketika dan test selesai. Pesan "Akun ... berhasil dibuat" baru muncul sesudahnya, saat tidak ada lagi yang memeriksa.',
      ),
      p(
        "Assertion positif menunggu sampai keadaan yang diharapkan muncul. Assertion negatif lulus pada keadaan pertama yang tidak cocok, dan keadaan pertama di halaman ini selalu kosong. Perbaikannya, tunggu dulu sampai server menjawab dengan assertion positif, misalnya `toContainText('Data tidak valid')`, atau `not.toHaveText('')` sebelum assertion negatifnya. Kebiasaan dari sub-bab 2.1 juga menangkapnya, test baru yang hijau di versi yang diketahui punya bug harus dicurigai lebih dulu.",
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kegagalan pertama terjadi kalau test umur 16 tanpa sengaja mengisi angka yang valid, misalnya 17.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/daftar.spec.ts -g "umur 16"

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim (5.3s)


          1) [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim ─────────────

            Error: expect(locator).toHaveJSProperty(expected) failed

            Locator:  locator('section').filter({ has: getByRole('heading', { name: 'Daftar akun' }) }).getByLabel('Umur')
            Expected: "Value must be greater than or equal to 17."
            Received: ""
            Timeout:  5000ms

            Call log:
              - Expect "toHaveJSProperty" locator('section').filter({ has: getByRole('heading', { name: 'Daftar akun' }) }).getByLabel('Umur') with timeout 5000ms
              - waiting for locator('section').filter({ has: getByRole('heading', { name: 'Daftar akun' }) }).getByLabel('Umur')
                14 × locator resolved to <input min="17" max="100" name="umur" required="" type="number"/>
                   - unexpected value ""


              30 |   const daftar = await daftarkan(page, \`rina\${Date.now()}@contoh.id\`, '17');
              31 |
            > 32 |   await expect(daftar.getByLabel('Umur')).toHaveJSProperty(
                 |                                           ^
              33 |     'validationMessage',
              34 |     'Value must be greater than or equal to 17.',
              35 |   );
                at /home/kamu/uji-kedai/tests/daftar.spec.ts:32:43

            Error Context: test-results/daftar-umur-16-ditahan-formulir-sebelum-dikirim-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/daftar-umur-16-ditahan-formulir-sebelum-dikirim-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/daftar-umur-16-ditahan-formulir-sebelum-dikirim-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim ──────────────
        [exit 1]
        `,
        {
          caption:
            "Test umur 16 dengan `'17'` di argumen umur. Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.",
        },
      ),
      p(
        '`Received: ""` berarti browser tidak menemukan pelanggaran di kolom itu. Formulir terkirim dan server yang memutuskan. Kegagalan kedua lebih licin. Versi awal test B2 memakai email tetap, `Budi@contoh.id`, dan dijalankan dua kali berturut-turut tanpa menjalankan ulang Kedai Buku.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/daftar.spec.ts -g "huruf besar"

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi (5.2s)

          1 passed (5.8s)
        $ npx playwright test tests/daftar.spec.ts -g "huruf besar"

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi (298ms)


          1) [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi 

            Expected to fail, but passed.

            attachment #1: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/daftar-email-yang-sama-den-35b76-tidak-bisa-didaftarkan-lagi-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/daftar-email-yang-sama-den-35b76-tidak-bisa-didaftarkan-lagi-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi 
        [exit 1]
        `,
        {
          caption:
            'Test B2 dengan email tetap. Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Putaran pertama berjalan seperti harapan. `Budi@contoh.id` diterima walau `budi@contoh.id` sudah ada, jadi test gagal sesuai anotasi. Putaran kedua menemukan `Budi@contoh.id` yang baru saja dibuat putaran pertama, dengan huruf yang persis sama, sehingga server menolaknya dengan "Email sudah terdaftar". Test lulus, dan `test.fail` melaporkannya seolah bug B2 sudah diperbaiki. Penyebabnya sama dengan studi kasus sub-bab 1.6, data sisa putaran sebelumnya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`toHaveJSProperty` dengan `Received: ""`',
            'Nilai yang diisi ternyata valid bagi browser',
            'Periksa nilai yang diisi dan atribut kolomnya di HTML',
          ],
          [
            '`Expected to fail, but passed.` di putaran kedua',
            'Data tetap tertinggal dari putaran pertama',
            'Buat data unik di setiap putaran',
          ],
          [
            'Test negatif hijau di versi yang punya bug',
            'Assertion negatif dijalankan sebelum server menjawab',
            'Tunggu jawaban dengan assertion positif lebih dulu',
          ],
          [
            '`validationMessage` berbahasa lain dari yang diharapkan',
            'Browser memakai bahasa antarmuka lain',
            'Samakan bahasa browser untuk seluruh tim, atau periksa property validity lain selain teksnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap aturan umur sudah teruji karena test umur 16 lulus',
            'Pengguna memang tidak bisa mengirim umur 16',
            'Server belum diperiksa, dan permintaan bisa dikirim tanpa browser',
          ],
          [
            'Menunggu pesan server untuk umur 16',
            'Kasus lain juga menunggu pesan server',
            'Formulir tidak pernah dikirim, dan test menunggu sampai timeout',
          ],
          [
            'Memakai assertion negatif sebagai satu-satunya pemeriksaan',
            'Kalimatnya sama dengan requirement',
            'Assertion lulus sebelum halaman sempat berubah',
          ],
          [
            'Memakai email tetap untuk test `test.fail`',
            'Kegagalannya diharapkan, jadi datanya tidak penting',
            'Putaran berikutnya bisa lulus karena data sisa, dan melaporkan bug yang tidak diperbaiki',
          ],
          [
            'Menyalin teks gelembung validasi dari browser sendiri',
            'Teksnya terlihat jelas di layar',
            'Browser berbahasa Indonesia menulis teks lain dari browser Playwright',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah alasan validasi browser tidak pernah dihitung sebagai bukti aturan bisnis. QA Basic sub-bab 3.3 menemukan bug B5 justru karena formulir keranjang menolak jumlah minus sedangkan server menerimanya. Test UI menguji pengalaman pengguna, test API di bab 4 menguji aturannya.',
      ),
      callout(
        'tip',
        'Lihat atributnya sebelum menulis test',
        'ARIA snapshot di sub-bab 2.4 tidak menampilkan atribut validasi. Buka sumber halaman atau DevTools, lalu catat `required`, `min`, `max`, dan `minlength` setiap kolom. Daftar itu langsung menjadi pembagian antara test yang berhenti di browser dan test yang sampai ke server.',
      ),
      references(
        {
          label: 'Client-side form validation',
          href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
          source: 'MDN',
          note: 'Atribut validasi bawaan dan kenapa server tetap harus memeriksa.',
        },
        {
          label: 'validationMessage',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/validationMessage',
          source: 'MDN',
          note: 'Property yang berisi pesan validasi dari browser.',
        },
        {
          label: 'toHaveJSProperty',
          href: 'https://playwright.dev/docs/api/class-locatorassertions#locator-assertions-to-have-js-property',
          source: 'Playwright',
          note: 'Assertion untuk property JavaScript sebuah elemen.',
        },
      ),
    ],
  ),
  written(
    'katalog-dan-pencarian',
    'Katalog, Pencarian, dan Layar Ponsel',
    14,
    'Menguji pencarian katalog, tombol Tambah, dan tampilan di layar 375 piksel, sambil memisahkan apa yang dijanjikan requirement dari apa yang hanya kebetulan dilakukan halaman.',
    [
      p(
        'Katalog Kedai Buku punya tiga perilaku yang bisa dilihat pengguna. Kolom pencarian menyaring daftar buku saat diketik. Tombol Tambah memasukkan buku ke tabel keranjang, dan klik kedua menaikkan jumlahnya. Buku yang stoknya nol tidak punya tombol Tambah. Di layar ponsel, QA Basic sub-bab 3.7 menemukan halaman melebar ke samping begitu keranjang berisi, bug B13 yang masih ada di 1.5.1.',
      ),
      p(
        'Dokumen requirement Kedai Buku tidak punya satu pun nomor untuk pencarian. Itu tidak berarti pencarian tidak boleh diuji. Itu berarti setiap test pencarian harus jujur tentang dari mana harapannya berasal. Bayangkan memeriksa rumah baru bersama pemiliknya. Retak di dinding jelas salah walau tidak ada di kontrak. Warna cat yang tidak kamu sukai bukan kesalahan, itu pertanyaan untuk pemiliknya. Batas analoginya, di software pertanyaan seperti itu sering terlewat karena halaman tetap "berjalan", dan sub-bab ini memperlihatkan cara mencatatnya tanpa mengarang jawabannya.',
      ),

      terms(
        {
          term: 'toHaveValue',
          meaning:
            'Web-first assertion untuk isi kolom isian, dibaca "tu hev velyu". `toHaveValue(\'2\')` menunggu sampai kolom berisi teks 2. Isi kolom tidak terbaca oleh `toHaveText`, karena ia bukan teks halaman melainkan nilai yang bisa diubah pengguna.',
        },
        {
          term: 'test.describe',
          meaning:
            'Pengelompokan beberapa test di dalam satu file, dibaca "tes dis-kraib". Nama kelompoknya ikut tercetak di laporan sebelum nama test. Pengaturan yang ditulis di dalamnya hanya berlaku untuk test di kelompok itu.',
        },
        {
          term: 'test.use',
          meaning:
            'Mengubah pengaturan dari `use` di konfigurasi untuk sebagian test saja, dibaca "tes yus". `test.use({ viewport: { width: 375, height: 800 } })` di dalam `test.describe` membuat test di kelompok itu berjalan di layar selebar 375 piksel.',
        },
        {
          term: 'viewport',
          meaning:
            'Ukuran bagian browser yang menampilkan halaman, dibaca "vyu-port". Profil `Desktop Chrome` memakai 1280 kali 720 piksel. Lebar 375 piksel mewakili ponsel kecil, angka yang sama dengan device mode di QA Basic sub-bab 3.7.',
        },
        {
          term: 'scrollWidth',
          meaning:
            'Lebar seluruh isi halaman termasuk bagian yang harus digulir ke samping, dibaca "skrol-widt". Kalau lebih besar dari lebar layar, pengguna ponsel harus menggeser halaman ke kiri dan kanan untuk membaca isinya.',
        },
      ),

      h2('Mengembangkan test katalog'),
      p(
        'Ganti `tests/katalog.spec.ts` dari sub-bab 2.4 dengan versi berikut. Dua test pertama tidak berubah, dan empat test baru ditambahkan.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('buku yang stoknya habis tidak bisa ditambah', async ({ page }) => {
          await page.goto('/');
          const resep = page.getByRole('listitem').filter({ hasText: 'Resep Masakan Rumahan' });

          await expect(resep).toContainText('Stok habis');
          await expect(resep.getByRole('button', { name: 'Tambah' })).toHaveCount(0);
        });

        test('pencarian menyaring katalog', async ({ page }) => {
          await page.goto('/');
          await page.getByPlaceholder('Cari judul buku').fill('atlas');

          await expect(page.getByRole('listitem')).toHaveCount(1);
          await expect(page.getByRole('listitem')).toContainText('Atlas Nusantara');
        });

        test('pencarian tidak membedakan huruf besar dan kecil', async ({ page }) => {
          await page.goto('/');
          await page.getByPlaceholder('Cari judul buku').fill('ATLAS');

          await expect(page.getByRole('listitem')).toHaveCount(1);
          await expect(page.getByRole('listitem')).toContainText('Atlas Nusantara');
        });

        test('pencarian tanpa hasil mengosongkan daftar', async ({ page }) => {
          await page.goto('/');
          await page.getByPlaceholder('Cari judul buku').fill('novel detektif');

          await expect(page.getByRole('listitem')).toHaveCount(0);
        });

        test('Tambah dua kali menjadi satu baris berjumlah 2', async ({ page }) => {
          await page.goto('/');
          const tambah = page
            .getByRole('listitem')
            .filter({ hasText: 'Atlas Nusantara' })
            .getByRole('button', { name: 'Tambah' });
          await tambah.click();
          await tambah.click();

          await expect(page.getByRole('row')).toHaveCount(1);
          await expect(page.getByRole('row').getByRole('spinbutton')).toHaveValue('2');
        });

        test.describe('di layar ponsel', () => {
          test.use({ viewport: { width: 375, height: 800 } });

          test('keranjang berisi tidak membuat halaman melebar', async ({ page }) => {
            test.fail(true, 'B13, belum diperbaiki sampai 1.5.1');
            await page.goto('/');
            await page.getByRole('listitem').filter({ hasText: 'Atlas Nusantara' }).getByRole('button', { name: 'Tambah' }).click();
            await expect(page.getByRole('row')).toHaveCount(1);

            const lebar = await page.evaluate(() => document.documentElement.scrollWidth);
            expect(lebar).toBeLessThanOrEqual(375);
          });
        });
        `,
        { filename: 'tests/katalog.spec.ts' },
      ),
      p(
        "Test huruf besar mengetik `ATLAS` dan mengharapkan hasil yang sama dengan `atlas`. Test pencarian tanpa hasil mengetik judul yang tidak ada dan hanya memastikan tidak ada buku yang tersisa di daftar, alasannya dibahas di studi kasus. Test Tambah dua kali memeriksa dua hal, tabel keranjang tetap berisi satu baris, dan kolom jumlah di baris itu berisi 2. Kolom jumlah ditunjuk lewat barisnya, `getByRole('row').getByRole('spinbutton')`, karena kolom itu tidak punya nama aksesibel, salah satu bagian bug B12 dari QA Basic.",
      ),
      p(
        'Test terakhir ada di dalam `test.describe` dengan `test.use`, sehingga hanya test itu yang berjalan di layar 375 piksel. Ia menambah satu buku dan menunggu barisnya muncul di keranjang, lalu membaca `scrollWidth` lewat `page.evaluate`, yaitu menjalankan sepotong JavaScript di dalam halaman dan mengambil hasilnya. Assertion sesudahnya assertion biasa, karena angkanya sudah jadi dan tidak akan berubah. Test ini ditandai `test.fail` untuk B13.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/katalog.spec.ts

        Running 6 tests using 1 worker

          ✓  1 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (150ms)
          ✓  2 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (125ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:19:1 › pencarian tidak membedakan huruf besar dan kecil (125ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:27:1 › pencarian tanpa hasil mengosongkan daftar (114ms)
          ✓  5 [chromium] › tests/katalog.spec.ts:34:1 › Tambah dua kali menjadi satu baris berjumlah 2 (165ms)
          ✘  6 [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar (143ms)

          6 passed (1.4s)
        `,
        { caption: 'Kedai Buku 1.4.2. Hasilnya sama persis di 1.5.1.' },
      ),

      h2('Dari mana harapan setiap test berasal'),
      table(
        ['Test', 'Sumber harapannya', 'Catatan'],
        [
          [
            'stok habis tidak bisa ditambah',
            'R3.2, jumlah tidak boleh melebihi stok',
            'Stok nol berarti tidak ada yang bisa dipesan',
          ],
          [
            'pencarian menyaring katalog',
            'Perilaku yang dijanjikan kolom pencarian itu sendiri',
            'Tidak ada nomor requirement',
          ],
          [
            'pencarian tidak membedakan huruf',
            'Kesepakatan dengan pemilik toko, dicatat sebagai pertanyaan terbuka',
            'Lihat studi kasus',
          ],
          [
            'pencarian tanpa hasil',
            'Hanya bagian yang pasti, tidak ada buku yang salah ditampilkan',
            'Lihat studi kasus',
          ],
          [
            'Tambah dua kali',
            'R3.1, satu pesanan berisi buku beserta jumlahnya',
            'Satu buku satu baris',
          ],
          ['layar ponsel', 'Bug B13 dari QA Basic sub-bab 3.7', 'Ditandai `test.fail`'],
        ],
      ),
      p(
        'Tabel seperti ini adalah traceability dari QA Basic sub-bab 2.7, ditulis untuk test otomatis. Baris yang sumbernya bukan requirement bernomor perlu dibaca dua kali. Ia bukan test yang salah, tetapi test yang harapannya bisa berubah begitu pemilik toko menjawab pertanyaannya.',
      ),

      h2('Rangkuman'),
      ul(
        '`toHaveValue` memeriksa isi kolom isian, `toHaveText` memeriksa teks halaman.',
        '`test.describe` dengan `test.use` mengubah pengaturan seperti viewport untuk sebagian test saja.',
        '`page.evaluate` mengambil angka dari dalam halaman, lalu assertion biasa memeriksanya.',
        'Bug yang hanya muncul dalam keadaan tertentu, seperti keranjang berisi, harus diuji dalam keadaan itu.',
        'Test tanpa requirement bernomor tetap boleh ditulis, asalkan sumber harapannya dicatat dan bagian yang belum pasti tidak dikarang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Saat mengetik judul yang tidak ada, katalog Kedai Buku menjadi kosong begitu saja, tanpa tulisan apa pun. Seorang tester yang menulis test untuk keadaan ini punya tiga pilihan. Ia bisa menulis harapan "muncul pesan Buku tidak ditemukan", yang terdengar wajar tetapi tidak pernah diminta siapa pun. Ia bisa menulis harapan "daftar kosong tanpa pesan", yang persis perilaku hari ini. Atau ia memeriksa bagian yang pasti benar apa pun keputusannya nanti, tidak ada buku yang tidak cocok ikut tampil, lalu mengajukan pertanyaannya.',
      ),
      p(
        'Pilihan pertama mengarang requirement, dan test-nya merah tanpa ada yang salah. Pilihan kedua membakukan perilaku yang belum disetujui, persis peringatan studi kasus sub-bab 2.1. Test di sub-bab ini mengambil pilihan ketiga, `toHaveCount(0)`, dan pertanyaannya dicatat seperti di QA Basic sub-bab 1.7, apa yang harus dilihat pembeli saat pencariannya tidak menemukan apa pun. Pencarian huruf besar diperlakukan sama. Perilakunya masuk akal dan pengguna mengandalkannya, tetapi tetap dicatat sebagai pertanyaan sampai pemilik toko menyetujuinya. Kalau jawabannya kelak "tampilkan pesan", test pencarian tanpa hasil ditambah satu assertion, bukan ditulis ulang.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Untuk melihat angka B13 sebenarnya, hapus sementara baris `test.fail` dari test layar ponsel, lalu jalankan test itu saja.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/katalog.spec.ts -g "melebar"

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar (219ms)


          1) [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar 

            Error: expect(received).toBeLessThanOrEqual(expected)

            Expected: <= 375
            Received:    673

              54 |
              55 |     const lebar = await page.evaluate(() => document.documentElement.scrollWidth);
            > 56 |     expect(lebar).toBeLessThanOrEqual(375);
                 |                   ^
              57 |   });
              58 | });
              59 |
                at /home/kamu/uji-kedai/tests/katalog.spec.ts:56:19

            Error Context: test-results/katalog-di-layar-ponsel-ke-a3f7b-dak-membuat-halaman-melebar-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/katalog-di-layar-ponsel-ke-a3f7b-dak-membuat-halaman-melebar-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/katalog-di-layar-ponsel-ke-a3f7b-dak-membuat-halaman-melebar-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar 
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        '673 piksel, sama dengan angka di QA Basic sub-bab 3.7. Kegagalan sebaliknya muncul kalau langkah Tambah tidak ditulis. Di keranjang kosong, tabelnya tidak memiliki baris, halaman muat di 375 piksel, dan test yang ditandai `test.fail` justru lulus.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/katalog.spec.ts -g "melebar"

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar (127ms)


          1) [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar 

            Expected to fail, but passed.

            attachment #1: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/katalog-di-layar-ponsel-ke-a3f7b-dak-membuat-halaman-melebar-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/katalog-di-layar-ponsel-ke-a3f7b-dak-membuat-halaman-melebar-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar 
        [exit 1]
        `,
        {
          caption:
            'Test layar ponsel tanpa langkah Tambah dan tanpa menunggu baris keranjang. Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Pesan `Expected to fail, but passed.` di sini bukan tanda B13 diperbaiki. Test-nya hanya tidak lagi menciptakan keadaan tempat bug itu muncul. Inilah alasan kenapa sub-bab 3.1 meminta kegagalan yang ditandai `test.fail` diselidiki sebelum anotasinya dicabut.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Expected: <= 375` dan `Received: 673`',
            'Bug B13, tabel keranjang dipatok 640 piksel',
            'Laporkan, atau biarkan ditandai `test.fail` selama ditunda',
          ],
          [
            '`Expected to fail, but passed.` pada test layar ponsel',
            'Keadaan pemicu bug tidak dibuat, misalnya keranjang kosong',
            'Buat keadaannya lebih dulu, lalu tunggu sampai keadaan itu terlihat',
          ],
          [
            "`strict mode violation: getByRole('spinbutton')` di seluruh halaman",
            'Kolom Umur juga berperan `spinbutton`',
            'Cari kolom jumlah di dalam baris keranjang',
          ],
          [
            '`toHaveText` pada kolom jumlah selalu gagal',
            'Isi kolom isian bukan teks halaman',
            'Pakai `toHaveValue`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengarang pesan untuk keadaan yang tidak diatur requirement',
            'Aplikasi yang baik seharusnya punya pesan itu',
            'Test merah tanpa ada yang salah, dan tim berdebat soal test, bukan soal produk',
          ],
          [
            'Mengubah viewport di konfigurasi untuk satu test',
            'Pengaturannya di satu tempat',
            'Semua test ikut berjalan di layar ponsel',
          ],
          [
            'Mengukur lebar sebelum keadaan pemicunya dibuat',
            'Halaman sudah terbuka',
            'Bug yang hanya muncul dengan keranjang berisi tidak pernah terlihat',
          ],
          [
            'Memakai `.first()` untuk kolom jumlah',
            'Hanya ada satu baris di keranjang',
            'Kolom Umur di formulir Daftar akun ikut cocok dan bisa terpilih',
          ],
          [
            'Menghitung jumlah buku di katalog untuk menguji pencarian',
            'Angkanya terlihat',
            'Test patah setiap kali katalog bertambah, seperti di sub-bab 2.1',
          ],
        ],
      ),
      p(
        'Kesalahan keempat dicegah strict mode, tetapi hanya kalau `.first()` tidak dipakai. Kolom Umur dan kolom jumlah sama-sama `spinbutton`. Dengan `.first()`, test mengisi kolom yang paling atas di halaman, yaitu Umur, dan test keranjang gagal dengan cara yang sulit dijelaskan.',
      ),
      callout(
        'info',
        'Ukuran layar lain',
        "Playwright punya daftar profil perangkat seperti `devices['iPhone 13']` yang sekaligus mengatur viewport, user agent, dan sentuhan. Untuk B13, lebarnya saja yang penting, jadi `viewport` lebih jelas. Kalau tim memutuskan menguji di profil ponsel tertentu, profil itu ditambahkan sebagai project kedua di konfigurasi.",
      ),
      references(
        {
          label: 'Emulation',
          href: 'https://playwright.dev/docs/emulation',
          source: 'Playwright',
          note: 'viewport, profil perangkat, dan test.use.',
        },
        {
          label: 'toHaveValue',
          href: 'https://playwright.dev/docs/api/class-locatorassertions#locator-assertions-to-have-value',
          source: 'Playwright',
          note: 'Assertion untuk isi kolom isian.',
        },
        {
          label: 'Element.scrollWidth',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollWidth',
          source: 'MDN',
          note: 'Lebar isi elemen termasuk bagian yang harus digulir.',
        },
      ),
    ],
  ),
  written(
    'keranjang-dan-pesanan',
    'Keranjang dan Pesanan',
    11,
    'Menguji alur pemesanan dari masuk, menambah buku, sampai pesan pesanan, termasuk aturan ongkos kirim, tombol Pesan sekarang yang bukan tombol, dan cara menyelidiki bug yang ditandai test.fail.',
    [
      p(
        'Pemesanan adalah alur terpanjang di Kedai Buku. Pembeli harus masuk lebih dulu, menambah buku ke keranjang, boleh mengisi kode diskon, lalu mengklik Pesan sekarang. Halaman mengirim isi keranjang ke server, dan server menjawab dengan rincian subtotal, potongan, ongkos kirim, dan total. Di QA Basic sub-bab 4.6, area pesanan dan harga menyumbang 8 dari 21 temuan, dan test plan sub-bab 4.4 menilainya sebagai risiko tinggi.',
      ),
      p(
        'Sub-bab ini menulis test untuk aturan ongkos kirim R3.4 dan untuk perilaku keranjang. Aturan potongan R3.3 menyusul di praktik sub-bab 3.8, setelah sub-bab 3.5 sampai 3.7 merapikan cara test masuk dan membersihkan pesanan. Bayangkan simulasi kebakaran di kantor. Setiap peserta harus turun lewat tangga darurat dari mejanya sendiri, jadi simulasinya selalu dimulai dari keadaan yang sama. Batas analoginya, di sini "turun dari meja sendiri" berarti setiap test masuk sebagai Ayu lewat formulir, dan itu lambat. Sub-bab 3.5 memperbaikinya.',
      ),

      terms(
        {
          term: 'alur end-to-end',
          meaning:
            'Rangkaian langkah yang menyambungkan beberapa bagian aplikasi menjadi satu tujuan pengguna, dibaca "en tu en". Di sini masuk, menambah buku, dan memesan. Satu test end-to-end melewati formulir, keranjang, dan server sekaligus.',
        },
        {
          term: 'toContainText',
          meaning:
            'Web-first assertion yang cukup menemukan potongan teks di dalam elemen, dibaca "tu kon-tein teks". Dipakai saat sebagian teksnya berubah-ubah, seperti nomor pesanan, sedangkan bagian yang diperiksa tetap.',
        },
        {
          term: 'getByText',
          meaning:
            'Locator yang mencari elemen berdasarkan teks yang tampil, dibaca "get bai teks". Di urutan sub-bab 2.4 ia di bawah `getByRole`. Di Kedai Buku ia dipakai untuk Pesan sekarang karena elemen itu tidak punya peran tombol.',
        },
        {
          term: 'tab Console di trace',
          meaning:
            'Bagian Trace Viewer yang mencatat pesan console dan error JavaScript dari halaman selama test, sama dengan tab Console di DevTools yang kamu pakai di QA Basic sub-bab 3.2.',
        },
      ),

      h2('Menulis test pemesanan'),
      code(
        'ts',
        `
        import { test, expect, type Page } from '@playwright/test';

        async function masukSebagaiAyu(page: Page) {
          await page.goto('/');
          const kotak = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Masuk' }) });
          await kotak.getByLabel('Email').fill('ayu@contoh.id');
          await kotak.getByLabel('Password').fill('rahasia123');
          await kotak.getByRole('button', { name: 'Masuk' }).click();
          await expect(page.locator('#pesan-masuk')).toHaveText('Masuk sebagai Ayu');
        }

        async function tambah(page: Page, judul: string) {
          await page.getByRole('listitem').filter({ hasText: judul }).getByRole('button', { name: 'Tambah' }).click();
        }

        async function pesan(page: Page) {
          // B12: "Pesan sekarang" masih div, bukan button. Kembalikan ke getByRole setelah diperbaiki.
          await page.getByText('Pesan sekarang').click();
        }

        test('belanja di bawah Rp150.000 kena ongkir', async ({ page }) => {
          await masukSebagaiAyu(page);
          await tambah(page, 'Kumpulan Cerpen Senja');
          await pesan(page);

          await expect(page.locator('#pesan-pesanan')).toContainText(
            'Subtotal Rp45.000, potongan Rp0, ongkir Rp15.000, total Rp60.000',
          );
        });

        test('belanja tepat Rp150.000 gratis ongkir', async ({ page }) => {
          await masukSebagaiAyu(page);
          await tambah(page, 'Atlas Nusantara');
          await pesan(page);

          await expect(page.locator('#pesan-pesanan')).toContainText(
            'Subtotal Rp150.000, potongan Rp0, ongkir Rp0, total Rp150.000',
          );
        });

        test('memesan tanpa masuk diminta masuk dulu', async ({ page }) => {
          await page.goto('/');
          await tambah(page, 'Kumpulan Cerpen Senja');
          await pesan(page);

          await expect(page.locator('#pesan-pesanan')).toHaveText('Masuk dulu sebelum memesan');
        });

        test('tombol Hapus mengosongkan baris keranjang', async ({ page }) => {
          test.fail(true, 'B11, belum diperbaiki sampai 1.5.1');
          await page.goto('/');
          await tambah(page, 'Atlas Nusantara');
          await page.getByRole('button', { name: 'Hapus' }).click();

          await expect(page.getByRole('row')).toHaveCount(0);
        });
        `,
        { filename: 'tests/pesanan.spec.ts' },
      ),
      p(
        'Tiga fungsi bantu mewakili tiga langkah pengguna. `masukSebagaiAyu` mengisi formulir Masuk dan menunggu pesan "Masuk sebagai Ayu", supaya langkah berikutnya tidak dimulai sebelum login selesai. `tambah` mengklik tombol Tambah di baris buku yang judulnya disebut. `pesan` mengklik Pesan sekarang lewat `getByText`, dengan komentar yang menyebut bug B12, sesuai keputusan di studi kasus sub-bab 2.4. Begitu B12 diperbaiki, komentar itu memberi tahu baris mana yang dikembalikan ke `getByRole`.',
      ),
      p(
        'Dua test pertama adalah dua sisi aturan R3.4 versi 1.3. Kumpulan Cerpen Senja seharga Rp45.000 kena ongkir Rp15.000. Atlas Nusantara seharga tepat Rp150.000 gratis ongkir, test yang sama dengan R-02 di regression suite QA Basic sub-bab 4.5, yang menangkap regression di 1.5.0. Keduanya memakai `toContainText`, karena pesan diawali "Pesanan #" dan nomor pesanan bertambah setiap kali ada yang memesan. Bagian yang diperiksa adalah rincian uangnya, yang tidak bergantung pada nomor itu.',
      ),
      p(
        'Test ketiga memeriksa pesan untuk pembeli yang belum masuk. Test keempat adalah bug B11 dari QA Basic, tombol Hapus yang tidak menghapus apa pun, ditandai `test.fail`. Harapannya ditulis dari sisi pengguna, tabel keranjang kosong setelah Hapus diklik.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/pesanan.spec.ts

        Running 4 tests using 1 worker

          ✓  1 [chromium] › tests/pesanan.spec.ts:21:1 › belanja di bawah Rp150.000 kena ongkir (433ms)
          ✓  2 [chromium] › tests/pesanan.spec.ts:31:1 › belanja tepat Rp150.000 gratis ongkir (351ms)
          ✓  3 [chromium] › tests/pesanan.spec.ts:41:1 › memesan tanpa masuk diminta masuk dulu (167ms)
          ✘  4 [chromium] › tests/pesanan.spec.ts:49:1 › tombol Hapus mengosongkan baris keranjang (5.2s)

          4 passed (6.7s)
        `,
        { caption: 'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Hasilnya sama di 1.5.1.' },
      ),
      p(
        'Lihat lamanya. Dua test yang masuk lebih dulu butuh sekitar 350 sampai 430 milidetik, sedangkan test yang tidak masuk 167 milidetik. Sebagian besar selisihnya adalah mengisi formulir Masuk dan menunggu jawabannya, langkah yang diulang di setiap test. Dengan puluhan test pesanan, waktu itu terkumpul, dan sub-bab 3.5 memangkasnya.',
      ),
      callout(
        'warning',
        'Mulai dari Kedai Buku yang segar',
        'Setiap putaran test ini membuat pesanan sungguhan dan mengurangi stok. Jalankan Kedai Buku dengan `--ulang` sebelum mencoba. Sub-bab 3.7 memperlihatkan apa yang terjadi kalau tidak, lalu memperbaikinya.',
      ),

      h2('Rangkuman'),
      ul(
        'Satu test end-to-end menyambungkan masuk, keranjang, dan pemesanan, dan menunggu setiap langkah selesai sebelum melanjutkan.',
        'Fungsi bantu diberi nama sesuai langkah pengguna, dan komentar menyebut bug yang memaksa locator kurang ideal.',
        '`toContainText` memeriksa bagian pesan yang tetap, saat bagian lain seperti nomor pesanan berubah.',
        'Harapan untuk ongkir diambil dari R3.4 versi 1.3, termasuk tepat di batas Rp150.000.',
        'Login lewat formulir di setiap test memperlambat suite, dan masalah itu diselesaikan di sub-bab berikutnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang developer bertanya kenapa Hapus tidak bekerja dan meminta bukti dari suite. Test B11 hanya bertanda ✘, dan karena kegagalannya sesuai harapan, tidak ada rincian di keluaran. Folder hasilnya pun hanya berisi `error-context.md`, tanpa trace. Ternyata `retain-on-failure` menyimpan trace untuk kegagalan yang tidak diharapkan saja. Kegagalan yang diharapkan dianggap hasil normal, jadi rekamannya dibuang.',
      ),
      p('Untuk menyelidikinya, rekam trace secara paksa untuk test itu saja.'),
      code(
        'bash',
        `
        $ npx playwright test tests/pesanan.spec.ts -g "Hapus" --trace on

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/pesanan.spec.ts:49:1 › tombol Hapus mengosongkan baris keranjang (5.3s)

          1 passed (5.8s)
        $ ls test-results/pesanan-tombol-Hapus-mengosongkan-baris-keranjang-chromium
        error-context.md
        trace.zip
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        "Di Trace Viewer, tab Console untuk test ini mencatat `TypeError: Cannot read properties of undefined (reading 'id')` di `http://localhost:3000/:144:60`, di dalam fungsi `hapus`. Itu baris yang sama dengan temuan QA Basic sub-bab 3.2, kini ditemukan tanpa membuka DevTools. Trace ini yang dilampirkan ke laporan B11, bersama nama test yang membuktikannya masih terjadi di setiap putaran.",
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Received: "Masuk dulu sebelum memesan"` pada test yang seharusnya masuk',
            'Langkah masuk belum selesai saat Pesan sekarang diklik, atau tidak dipanggil',
            'Tunggu pesan "Masuk sebagai Ayu" di dalam fungsi masuk',
          ],
          [
            "`Test timeout of 30000ms exceeded` dengan `waiting for getByRole('button', { name: 'Pesan sekarang' })`",
            'Pesan sekarang bukan button, bug B12',
            'Pakai `getByText` dengan komentar yang menyebut B12, seperti sub-bab 2.4',
          ],
          [
            "`Test timeout of 30000ms exceeded` dengan `waiting for ... getByRole('button', { name: 'Tambah' })`",
            'Stok buku itu habis oleh putaran sebelumnya, sehingga tombol Tambah hilang',
            'Jalankan Kedai Buku dengan `--ulang`, lalu baca sub-bab 3.7',
          ],
          [
            '`toHaveText` pada pesan pesanan gagal di putaran kedua',
            'Nomor pesanan berubah setiap kali ada pesanan baru',
            'Pakai `toContainText` untuk bagian rincian uangnya',
          ],
          [
            'Test `test.fail` gagal tetapi tidak ada `trace.zip`',
            'Trace kegagalan yang diharapkan tidak disimpan `retain-on-failure`',
            'Jalankan test itu dengan `--trace on`',
          ],
        ],
      ),
      p(
        'Baris ketiga akan sering kamu temui kalau Kedai Buku tidak dijalankan ulang di antara putaran. Pesannya tidak menyebut stok sama sekali. Ia hanya berkata tombol Tambah tidak ditemukan, karena buku yang stoknya nol memang tidak punya tombol itu. Kalau timeout seperti ini muncul pada buku yang tadinya bisa ditambah, periksa stoknya lebih dulu.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Tidak menunggu pesan "Masuk sebagai Ayu"',
            'Klik Masuk sudah dikerjakan',
            'Pemesanan bisa dimulai sebelum token tersimpan',
          ],
          [
            'Memeriksa pesan pesanan dengan teks lengkap termasuk nomornya',
            'Teksnya terlihat jelas',
            'Nomor berubah di setiap putaran',
          ],
          [
            'Mengganti locator Pesan sekarang ke CSS tanpa komentar',
            'Test jadi lulus',
            'Tidak ada yang ingat bahwa locator itu menutupi bug B12',
          ],
          [
            'Memeriksa B11 dari tidak adanya error di Console',
            'Error itu penyebabnya',
            'Pengguna tidak melihat Console. Yang ia alami adalah baris yang tidak hilang',
          ],
          [
            'Menjalankan test pesanan berulang tanpa menjalankan ulang Kedai Buku',
            'Test-nya tidak mengubah apa pun',
            'Setiap pesanan mengurangi stok, dan test berikutnya kehilangan tombol Tambah',
          ],
        ],
      ),
      p(
        'Kesalahan keempat soal sudut pandang. Error di Console adalah penyebab yang dicari developer, sedangkan baris yang tetap ada di keranjang adalah akibat yang dialami pembeli. Test UI memeriksa akibat, sama seperti laporan bug di QA Basic yang ditulis dalam bahasa failure. Penyebabnya dicari lewat trace, seperti di studi kasus.',
      ),
      callout(
        'tip',
        'Hitungan uang dari requirement',
        'Sebelum menulis angka di assertion, hitung sendiri dari requirement. Rp45.000 di bawah Rp150.000, jadi ongkir Rp15.000 dan total Rp60.000. Kalau angka di test disalin dari layar, test itu mengulang kesalahan studi kasus sub-bab 2.1.',
      ),
      references(
        {
          label: 'Locators',
          href: 'https://playwright.dev/docs/locators#locate-by-text',
          source: 'Playwright',
          note: 'getByText dan kapan memakainya.',
        },
        {
          label: 'toContainText',
          href: 'https://playwright.dev/docs/api/class-locatorassertions#locator-assertions-to-contain-text',
          source: 'Playwright',
          note: 'Memeriksa potongan teks di dalam elemen.',
        },
        {
          label: 'Trace viewer',
          href: 'https://playwright.dev/docs/trace-viewer',
          source: 'Playwright',
          note: 'Tab Console berisi error JavaScript dari halaman.',
        },
      ),
    ],
  ),
  written(
    'masuk-sekali',
    'Masuk Sekali untuk Banyak Test',
    20,
    'Mencoba storageState, cara bawaan Playwright untuk memakai ulang login, membuktikan kenapa ia tidak bekerja untuk Kedai Buku, lalu menggantinya dengan setup project yang menyimpan token dan addInitScript yang memasangnya.',
    [
      p(
        'Di sub-bab 3.4, setiap test pesanan mengisi formulir Masuk lebih dulu. Untuk dua test, itu tidak terasa. Untuk dua puluh test, langkah yang sama diulang dua puluh kali, dan setiap pengulangan juga membuka kesempatan test gagal karena formulir Masuk, padahal yang ingin diuji adalah pesanan. Formulir Masuk sudah punya test-nya sendiri di sub-bab 3.1.',
      ),
      p(
        'Playwright punya cara bawaan untuk ini. Masuk sekali, simpan keadaan browser sesudah login ke sebuah file, lalu setiap test mulai dari keadaan itu. Bayangkan gelang tiket konser. Kamu antre dan menunjukkan tiket sekali di gerbang, lalu keluar masuk area konser cukup dengan gelang. Batas analoginya, gelang itu hanya berguna kalau penjaga di dalam memeriksa gelang. Kalau aplikasi menyimpan tanda login di tempat yang tidak ikut disimpan Playwright, gelangnya kosong, dan itulah yang terjadi di Kedai Buku.',
      ),

      terms(
        {
          term: 'storageState',
          meaning:
            'Keadaan penyimpanan browser yang bisa disimpan ke file lalu dipakai lagi, dibaca "storij steit". Menurut dokumentasi Playwright, isinya cookie, local storage, dan IndexedDB. Session storage tidak termasuk.',
        },
        {
          term: 'sessionStorage',
          meaning:
            'Tempat penyimpanan kecil di browser yang hanya berlaku untuk satu tab, dibaca "sesyen storij". Isinya hilang saat tab ditutup. Kedai Buku menyimpan token login di sini, dengan baris `sessionStorage.setItem(\'token\', token)` di halamannya.',
        },
        {
          term: 'setup project',
          meaning:
            'Project di konfigurasi Playwright yang tugasnya menyiapkan sesuatu sebelum test lain berjalan, dibaca "setap projek". Di sini ia masuk sebagai Ayu sekali dan menyimpan token-nya ke file.',
        },
        {
          term: 'dependencies',
          meaning:
            'Pengaturan project yang menyebut project lain yang harus selesai lebih dulu, dibaca "di-pen-den-sis". `dependencies: [\'setup\']` membuat project chromium selalu menunggu setup project selesai.',
        },
        {
          term: 'addInitScript',
          meaning:
            'Method `page` yang memasang potongan JavaScript untuk dijalankan di setiap halaman sebelum script halaman itu sendiri, dibaca "ed inis-skrip". Dipakai untuk menaruh token ke session storage sebelum Kedai Buku membacanya.',
        },
        {
          term: '--no-deps',
          meaning:
            'Pilihan baris perintah untuk menjalankan test tanpa menjalankan project yang menjadi dependency-nya, dibaca "no deps". Menghemat waktu saat mengulang satu test, dengan risiko yang dibahas di bagian error.',
        },
      ),

      h2('Mencoba cara bawaan'),
      p(
        'Test sementara berikut masuk lewat formulir, menyimpan keadaan browser dengan `storageState()`, mencetaknya, lalu membuka tab baru dengan keadaan itu dan mencoba memesan.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('sesi tersimpan bisa dipakai tab baru', async ({ page, browser }) => {
          await page.goto('/');
          const kotak = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Masuk' }) });
          await kotak.getByLabel('Email').fill('ayu@contoh.id');
          await kotak.getByLabel('Password').fill('rahasia123');
          await kotak.getByRole('button', { name: 'Masuk' }).click();
          await expect(page.locator('#pesan-masuk')).toHaveText('Masuk sebagai Ayu');

          const sesi = await page.context().storageState();
          console.log(JSON.stringify(sesi));

          const konteksBaru = await browser.newContext({ storageState: sesi, baseURL: 'http://localhost:3000' });
          const tabBaru = await konteksBaru.newPage();
          await tabBaru.goto('/');
          await tabBaru.getByRole('listitem').filter({ hasText: 'Kumpulan Cerpen Senja' }).getByRole('button', { name: 'Tambah' }).click();
          await tabBaru.getByText('Pesan sekarang').click();

          await expect(tabBaru.locator('#pesan-pesanan')).toContainText('Pesanan #');
        });
        `,
        { filename: 'tests/sesi.spec.ts' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/sesi.spec.ts

        Running 1 test using 1 worker

        {"cookies":[],"origins":[]}
          ✘  1 [chromium] › tests/sesi.spec.ts:3:1 › sesi tersimpan bisa dipakai tab baru (5.6s)


          1) [chromium] › tests/sesi.spec.ts:3:1 › sesi tersimpan bisa dipakai tab baru ────────────────────

            Error: expect(locator).toContainText(expected) failed

            Locator: locator('#pesan-pesanan')
            Expected substring: "Pesanan #"
            Received string:    "Masuk dulu sebelum memesan"
            Timeout: 5000ms

            Call log:
              - Expect "toContainText" locator('#pesan-pesanan') with timeout 5000ms
              - waiting for locator('#pesan-pesanan')
                14 × locator resolved to <p class="pesan" id="pesan-pesanan">Masuk dulu sebelum memesan</p>
                   - unexpected value "Masuk dulu sebelum memesan"


              18 |   await tabBaru.getByText('Pesan sekarang').click();
              19 |
            > 20 |   await expect(tabBaru.locator('#pesan-pesanan')).toContainText('Pesanan #');
                 |                                                   ^
              21 | });
              22 |
                at /home/kamu/uji-kedai/tests/sesi.spec.ts:20:51

            Error Context: test-results/sesi-sesi-tersimpan-bisa-dipakai-tab-baru-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/sesi-sesi-tersimpan-bisa-dipakai-tab-baru-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/sesi-sesi-tersimpan-bisa-dipakai-tab-baru-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/sesi.spec.ts:3:1 › sesi tersimpan bisa dipakai tab baru ─────────────────────
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Baris kedua keluaran adalah keadaan yang tersimpan, `{"cookies":[],"origins":[]}`. Kosong. Tidak ada cookie dan tidak ada local storage, karena Kedai Buku menyimpan token di session storage. Tab baru mulai tanpa token, dan Pesan sekarang dijawab "Masuk dulu sebelum memesan". Dokumentasi Playwright menulis hal yang sama, Playwright tidak menyediakan API untuk menyimpan session storage, lalu memberi contoh cara menyimpannya sendiri. Hapus `tests/sesi.spec.ts` sebelum melanjutkan.',
      ),

      h2('Setup project yang menyimpan token'),
      p(
        'Cara yang disarankan dokumentasi, dibagi dua bagian. Bagian pertama masuk sekali dan menyimpan token ke file. Bagian kedua memasang token itu ke session storage di setiap test. Simpan file berikut di folder `tests`, dengan akhiran `.setup.ts`.',
      ),
      code(
        'ts',
        `
        import { test as setup, expect } from '@playwright/test';
        import { mkdirSync, writeFileSync } from 'node:fs';

        setup('masuk sebagai Ayu', async ({ page }) => {
          await page.goto('/');
          const kotak = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Masuk' }) });
          await kotak.getByLabel('Email').fill('ayu@contoh.id');
          await kotak.getByLabel('Password').fill('rahasia123');
          await kotak.getByRole('button', { name: 'Masuk' }).click();
          await expect(page.locator('#pesan-masuk')).toHaveText('Masuk sebagai Ayu');

          const token = await page.evaluate(() => sessionStorage.getItem('token'));
          mkdirSync('playwright/.auth', { recursive: true });
          writeFileSync('playwright/.auth/ayu.json', JSON.stringify({ token }));
        });
        `,
        { filename: 'tests/masuk.setup.ts' },
      ),
      p(
        'Isinya test biasa, hanya `test` diimpor dengan nama `setup` supaya terbaca sebagai persiapan. Setelah masuk, `page.evaluate` membaca token dari session storage halaman itu. `mkdirSync` membuat folder `playwright/.auth` kalau belum ada, dan `writeFileSync` menulis token ke `ayu.json`. Keduanya dari modul `node:fs` bawaan Node. Lalu ubah bagian `projects` di konfigurasi.',
      ),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: 'retain-on-failure',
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
        'Project `setup` punya `testMatch` sendiri yang hanya mengambil file `.setup.ts`, menggantikan pola `.spec.ts` dari bagian atas untuk project itu saja. Project `chromium` menyebut `setup` di `dependencies`, sehingga setiap kali test chromium dijalankan, setup berjalan lebih dulu, termasuk saat kamu hanya menjalankan satu file.',
      ),
      p('Terakhir, ubah `tests/pesanan.spec.ts` dari sub-bab 3.4.'),
      code(
        'ts',
        `
        import { test, expect, type Page } from '@playwright/test';
        import { readFileSync } from 'node:fs';

        async function tambah(page: Page, judul: string) {
          await page.getByRole('listitem').filter({ hasText: judul }).getByRole('button', { name: 'Tambah' }).click();
        }

        async function pesan(page: Page) {
          // B12: "Pesan sekarang" masih div, bukan button. Kembalikan ke getByRole setelah diperbaiki.
          await page.getByText('Pesan sekarang').click();
        }

        test.describe('sebagai Ayu', () => {
          test.beforeEach(async ({ page }) => {
            const { token } = JSON.parse(readFileSync('playwright/.auth/ayu.json', 'utf-8'));
            await page.addInitScript((t) => sessionStorage.setItem('token', t), token);
            await page.goto('/');
          });

          test('belanja di bawah Rp150.000 kena ongkir', async ({ page }) => {
            await tambah(page, 'Kumpulan Cerpen Senja');
            await pesan(page);

            await expect(page.locator('#pesan-pesanan')).toContainText(
              'Subtotal Rp45.000, potongan Rp0, ongkir Rp15.000, total Rp60.000',
            );
          });

          test('belanja tepat Rp150.000 gratis ongkir', async ({ page }) => {
            await tambah(page, 'Atlas Nusantara');
            await pesan(page);

            await expect(page.locator('#pesan-pesanan')).toContainText(
              'Subtotal Rp150.000, potongan Rp0, ongkir Rp0, total Rp150.000',
            );
          });
        });

        test('memesan tanpa masuk diminta masuk dulu', async ({ page }) => {
          await page.goto('/');
          await tambah(page, 'Kumpulan Cerpen Senja');
          await pesan(page);

          await expect(page.locator('#pesan-pesanan')).toHaveText('Masuk dulu sebelum memesan');
        });

        test('tombol Hapus mengosongkan baris keranjang', async ({ page }) => {
          test.fail(true, 'B11, belum diperbaiki sampai 1.5.1');
          await page.goto('/');
          await tambah(page, 'Atlas Nusantara');
          await page.getByRole('button', { name: 'Hapus' }).click();

          await expect(page.getByRole('row')).toHaveCount(0);
        });
        `,
        { filename: 'tests/pesanan.spec.ts' },
      ),
      p(
        "Fungsi `masukSebagaiAyu` hilang. Dua test yang butuh login dikelompokkan dalam `test.describe('sebagai Ayu')`, dan `test.beforeEach` di dalamnya berjalan sebelum masing-masing. Ia membaca token dari file, memasangnya dengan `addInitScript`, lalu membuka beranda. Karena script itu berjalan sebelum script Kedai Buku, baris `sessionStorage.getItem('token')` di halaman langsung menemukan token-nya. Dua test lain tetap di luar kelompok, karena yang satu justru menguji pembeli yang belum masuk.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts

        Running 5 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (337ms)
          ✓  2 [chromium] › tests/pesanan.spec.ts:20:3 › sebagai Ayu › belanja di bawah Rp150.000 kena ongkir (248ms)
          ✓  3 [chromium] › tests/pesanan.spec.ts:29:3 › sebagai Ayu › belanja tepat Rp150.000 gratis ongkir (194ms)
          ✓  4 [chromium] › tests/pesanan.spec.ts:39:1 › memesan tanpa masuk diminta masuk dulu (185ms)
          ✘  5 [chromium] › tests/pesanan.spec.ts:47:1 › tombol Hapus mengosongkan baris keranjang (5.2s)

          5 passed (7.2s)
        $ ls playwright/.auth
        ayu.json
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc
        `,
        { caption: 'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`.' },
      ),
      p(
        'Baris pertama adalah setup project, dengan label `[setup]`. Dua test pesanan yang masuk sekarang butuh 248 dan 194 milidetik, dibanding 433 dan 351 milidetik di sub-bab 3.4. Satu kali login menggantikan login di setiap test.',
      ),
      callout(
        'warning',
        'Token di file adalah kunci akun',
        'Siapa pun yang memegang isi `playwright/.auth/ayu.json` bisa memesan atas nama Ayu selama Kedai Buku itu berjalan. Untuk akun contoh di komputermu tidak masalah. Untuk aplikasi kantor, file seperti ini tidak boleh ikut ke git, dan bab 5 menambahkan foldernya ke `.gitignore` sebelum folder test mulai disimpan di repository.',
      ),

      h2('Rangkuman'),
      ul(
        'storageState menyimpan cookie, local storage, dan IndexedDB, tetapi tidak session storage.',
        'Kedai Buku menyimpan token di session storage, sehingga storageState-nya kosong.',
        'Setup project masuk sekali dan menulis token ke file, `dependencies` memastikannya berjalan lebih dulu.',
        '`addInitScript` memasang token ke session storage sebelum script halaman membacanya.',
        'File sesi berisi kredensial dan diperlakukan seperti rahasia.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester sedang memperbaiki satu test pesanan dan menjalankannya berkali-kali dengan `--no-deps`, supaya setup project tidak ikut berjalan setiap kali. Di tengah pekerjaan, ia menjalankan ulang Kedai Buku dengan `--ulang` untuk mengembalikan stok, lalu menjalankan test-nya lagi.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --no-deps

        Running 4 tests using 1 worker

          ✘  1 [chromium] › tests/pesanan.spec.ts:20:3 › sebagai Ayu › belanja di bawah Rp150.000 kena ongkir (5.3s)
          ✘  2 [chromium] › tests/pesanan.spec.ts:29:3 › sebagai Ayu › belanja tepat Rp150.000 gratis ongkir (5.3s)
          ✓  3 [chromium] › tests/pesanan.spec.ts:39:1 › memesan tanpa masuk diminta masuk dulu (204ms)
          ✘  4 [chromium] › tests/pesanan.spec.ts:47:1 › tombol Hapus mengosongkan baris keranjang (5.2s)


          1) [chromium] › tests/pesanan.spec.ts:20:3 › sebagai Ayu › belanja di bawah Rp150.000 kena ongkir 

            Error: expect(locator).toContainText(expected) failed

            Locator: locator('#pesan-pesanan')
            Expected substring: "Subtotal Rp45.000, potongan Rp0, ongkir Rp15.000, total Rp60.000"
            Received string:    "Perlu masuk dulu"
            Timeout: 5000ms

            Call log:
              - Expect "toContainText" locator('#pesan-pesanan') with timeout 5000ms
              - waiting for locator('#pesan-pesanan')
                14 × locator resolved to <p class="pesan" id="pesan-pesanan">Perlu masuk dulu</p>
                   - unexpected value "Perlu masuk dulu"


              22 |     await pesan(page);
              23 |
            > 24 |     await expect(page.locator('#pesan-pesanan')).toContainText(
                 |                                                  ^
              25 |       'Subtotal Rp45.000, potongan Rp0, ongkir Rp15.000, total Rp60.000',
              26 |     );
              27 |   });
                at /home/kamu/uji-kedai/tests/pesanan.spec.ts:24:50

            Error Context: test-results/pesanan-sebagai-Ayu-belanja-di-bawah-Rp150-000-kena-ongkir-chromium/error-context.md
        `,
        {
          caption:
            'Kedai Buku 1.4.2 setelah dijalankan ulang dengan `--ulang`, potongan sampai kegagalan pertama.',
        },
      ),
      p(
        '"Perlu masuk dulu" adalah jawaban server untuk token yang tidak dikenalnya. `--ulang` menghapus database, termasuk tabel sesi, sehingga token di `ayu.json` sudah tidak berlaku. File-nya masih ada, isinya masih terlihat benar, dan test tidak punya cara tahu bahwa token itu basi. Tanpa `--no-deps`, setup project akan masuk lagi dan menulis token baru. Kebiasaan yang mencegahnya, setiap kali Kedai Buku dijalankan ulang, jalankan suite tanpa `--no-deps` sekali.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kesalahan yang paling sering terjadi saat pertama kali memakai `--no-deps`, sebelum setup project pernah berjalan.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --no-deps

        Running 4 tests using 1 worker

          ✘  1 [chromium] › tests/pesanan.spec.ts:20:3 › sebagai Ayu › belanja di bawah Rp150.000 kena ongkir (91ms)
          ✘  2 [chromium] › tests/pesanan.spec.ts:29:3 › sebagai Ayu › belanja tepat Rp150.000 gratis ongkir (91ms)
          ✓  3 [chromium] › tests/pesanan.spec.ts:39:1 › memesan tanpa masuk diminta masuk dulu (250ms)
          ✘  4 [chromium] › tests/pesanan.spec.ts:47:1 › tombol Hapus mengosongkan baris keranjang (5.2s)


          1) [chromium] › tests/pesanan.spec.ts:20:3 › sebagai Ayu › belanja di bawah Rp150.000 kena ongkir 

            Error: ENOENT: no such file or directory, open 'playwright/.auth/ayu.json'

              13 | test.describe('sebagai Ayu', () => {
              14 |   test.beforeEach(async ({ page }) => {
            > 15 |     const { token } = JSON.parse(readFileSync('playwright/.auth/ayu.json', 'utf-8'));
                 |                                  ^
              16 |     await page.addInitScript((t) => sessionStorage.setItem('token', t), token);
              17 |     await page.goto('/');
              18 |   });
                at /home/kamu/uji-kedai/tests/pesanan.spec.ts:15:34

            Error Context: test-results/pesanan-sebagai-Ayu-belanja-di-bawah-Rp150-000-kena-ongkir-chromium/error-context.md
        `,
        { caption: 'Folder `playwright/.auth` belum ada. Potongan sampai kegagalan pertama.' },
      ),
      p(
        '`ENOENT` adalah kode Node untuk file yang tidak ditemukan, dan path di pesannya menyebut file mana. Perhatikan juga dua test lain. Test pembeli yang belum masuk tetap lulus karena ia tidak butuh token, dan test B11 tetap gagal sesuai harapan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ENOENT: no such file or directory, open 'playwright/.auth/ayu.json'`",
            'Setup project belum pernah berjalan, atau dilewati dengan `--no-deps`',
            'Jalankan suite tanpa `--no-deps` sekali',
          ],
          [
            '`Received: "Perlu masuk dulu"`',
            'Token di file sudah tidak dikenal server, misalnya setelah `--ulang`',
            'Jalankan ulang setup project dengan menjalankan suite tanpa `--no-deps`',
          ],
          [
            '`{"cookies":[],"origins":[]}` dari storageState',
            'Aplikasi menyimpan tanda login di session storage',
            'Simpan dan pasang session storage sendiri, seperti sub-bab ini',
          ],
          [
            '`Received: "Masuk dulu sebelum memesan"` padahal token sudah dipasang',
            'Token dipasang setelah halaman dibuka, atau di tab lain',
            'Panggil `addInitScript` sebelum `page.goto`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai storageState tanpa memeriksa isinya',
            'Itu cara yang ditulis di dokumentasi',
            'File-nya kosong untuk aplikasi yang memakai session storage, dan login diam-diam tidak terjadi',
          ],
          [
            'Menghapus test formulir Masuk karena login sudah lewat setup',
            'Setup sudah membuktikan login bekerja',
            'Setup hanya membuktikan satu jalur. Pesan gagal dan R2.2 tidak pernah diuji lagi',
          ],
          [
            'Memasang token setelah `page.goto`',
            'Urutannya terasa wajar, buka dulu lalu atur',
            'Script halaman sudah membaca session storage yang masih kosong',
          ],
          [
            'Selalu menjalankan dengan `--no-deps` supaya cepat',
            'Setup memakan waktu',
            'Token basi atau file hilang membuat test gagal dengan pesan yang menyesatkan',
          ],
          [
            'Commit folder `playwright/.auth`',
            'Supaya rekan setim tidak perlu login',
            'Token ikut tersebar, dan tetap basi di server lain',
          ],
        ],
      ),
      p(
        'Kesalahan kedua mengingatkan pembagian tugas. Setup project adalah persiapan, bukan test. Ia berhenti kalau login gagal, tetapi ia tidak memeriksa pesan gagal, R2.2, atau B4. Test di sub-bab 3.1 tetap dibutuhkan.',
      ),
      callout(
        'tip',
        'Aplikasi yang memakai cookie',
        'Sebagian besar aplikasi menyimpan login di cookie. Untuk aplikasi seperti itu, setup project cukup memanggil `page.context().storageState({ path: ... })`, dan project test memakai `storageState` di bagian `use`. Periksa dulu di mana aplikasi yang kamu uji menyimpan login, lewat tab Application di DevTools, sebelum memilih caranya.',
      ),
      references(
        {
          label: 'Authentication',
          href: 'https://playwright.dev/docs/auth',
          source: 'Playwright',
          note: 'storageState, setup project, dan contoh menyimpan session storage.',
        },
        {
          label: 'Project dependencies',
          href: 'https://playwright.dev/docs/test-projects#dependencies',
          source: 'Playwright',
          note: 'dependencies dan setup project yang berjalan lebih dulu.',
        },
        {
          label: 'Window.sessionStorage',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage',
          source: 'MDN',
          note: 'Session storage berlaku per tab dan hilang saat tab ditutup.',
        },
      ),
    ],
  ),
  written(
    'fixture-dan-page-object',
    'Fixture dan Page Object',
    17,
    'Memindahkan langkah yang berulang ke class Page Object dan persiapan login ke fixture buatan sendiri, supaya setiap file test cukup meminta kedai yang sudah siap pakai.',
    [
      p(
        'Fungsi `tambah` dan `pesan` di `tests/pesanan.spec.ts` hanya bisa dipakai di file itu. Praktik sub-bab 3.8 menulis file test kedua untuk kode diskon, dan file itu membutuhkan langkah yang sama, ditambah mengisi kode diskon dan mengubah jumlah buku. Menyalin fungsi ke file kedua berarti dua salinan yang harus diubah bersamaan setiap kali halaman berubah. Lupa satu, dan dua file test memakai dua cara berbeda untuk mengklik tombol yang sama.',
      ),
      p(
        'Komunitas Playwright memakai dua pola untuk ini, dan keduanya sering dipakai bersama. Page Object adalah class yang mengumpulkan cara berinteraksi dengan sebuah halaman. Fixture adalah persiapan yang diminta test lewat namanya, seperti `page` yang selama ini kamu pakai. Bayangkan dapur restoran. Page Object adalah resep, langkah-langkah yang ditulis sekali dan dipakai semua juru masak. Fixture adalah meja yang sudah disiapkan sebelum juru masak datang, bahan sudah dipotong dan kompor sudah menyala. Batas analoginya, fixture di Playwright juga membereskan mejanya setelah selesai, dan sub-bab 3.7 memakai kemampuan itu.',
      ),

      terms(
        {
          term: 'Page Object',
          meaning:
            'Class yang mewakili sebuah halaman atau bagiannya, dibaca "peij objek". Isinya locator dan method untuk aksi pengguna, misalnya `tambah` dan `pesan`. Pola penulisannya disebut Page Object Model, sering disingkat POM.',
        },
        {
          term: 'class',
          meaning:
            'Cetakan untuk membuat object yang punya data dan method sendiri, dibaca "klas". `new KedaiBuku(page)` membuat satu object dari cetakan `KedaiBuku`. Frontend Basic membahasnya di bab tentang OOP JavaScript.',
        },
        {
          term: 'constructor',
          meaning:
            'Method khusus di class yang dijalankan saat object dibuat, dibaca "kon-strak-tor". Di sini ia menyimpan `page` dan menyiapkan locator pesan pesanan.',
        },
        {
          term: 'fixture',
          meaning:
            'Sesuatu yang disiapkan Playwright untuk test sebelum test dimulai, dibaca "fiks-cer". `page`, `browser`, dan `request` adalah fixture bawaan. Fixture buatan sendiri didefinisikan dengan `test.extend`.',
        },
        {
          term: 'test.extend',
          meaning:
            'Membuat versi baru `test` yang punya fixture tambahan, dibaca "tes eks-ten". File test yang mengimpor `test` versi baru ini bisa meminta fixture itu dengan menulis namanya di dalam kurung kurawal parameter.',
        },
        {
          term: 'use',
          meaning:
            'Function yang diterima fixture, dibaca "yus". Semua yang ditulis sebelum `await use(...)` adalah persiapan. Nilai yang diberikan ke `use` diterima test. Semua yang ditulis sesudahnya berjalan setelah test selesai.',
        },
      ),

      h2('Page Object untuk Kedai Buku'),
      p(
        'Buat `tests/kedai.ts`. Nama file-nya tidak berakhiran `.spec.ts`, jadi Playwright tidak menganggapnya file test, tetapi ia tetap diperiksa `npm run cek`.',
      ),
      code(
        'ts',
        `
        import { test as base, expect, type Locator, type Page } from '@playwright/test';
        import { readFileSync } from 'node:fs';

        export class KedaiBuku {
          readonly page: Page;
          readonly pesanPesanan: Locator;

          constructor(page: Page) {
            this.page = page;
            this.pesanPesanan = page.locator('#pesan-pesanan');
          }

          async tambah(judul: string, jumlah = 1) {
            await this.page.getByRole('listitem').filter({ hasText: judul }).getByRole('button', { name: 'Tambah' }).click();
            if (jumlah > 1) {
              await this.page.getByRole('row').filter({ hasText: judul }).getByRole('spinbutton').fill(String(jumlah));
            }
          }

          async pesan(kodeDiskon = '') {
            await this.page.getByLabel('Kode diskon').fill(kodeDiskon);
            // B12: "Pesan sekarang" masih div, bukan button. Kembalikan ke getByRole setelah diperbaiki.
            await this.page.getByText('Pesan sekarang').click();
          }
        }

        export const test = base.extend<{ kedai: KedaiBuku }>({
          kedai: async ({ page }, use) => {
            const { token } = JSON.parse(readFileSync('playwright/.auth/ayu.json', 'utf-8'));
            await page.addInitScript((t) => sessionStorage.setItem('token', t), token);
            await page.goto('/');

            await use(new KedaiBuku(page));
          },
        });

        export { expect };
        `,
        { filename: 'tests/kedai.ts' },
      ),
      p(
        'Class `KedaiBuku` punya dua field, `page` dan `pesanPesanan`, yang diisi di constructor. Method `tambah` menggabungkan dua langkah, mengklik Tambah lalu mengubah jumlah kalau lebih dari satu, dengan `jumlah = 1` sebagai nilai bawaan. Method `pesan` mengisi kode diskon, kosong secara bawaan, lalu mengklik Pesan sekarang. Komentar tentang B12 kini ada di satu tempat, dan memperbaiki locator-nya kelak cukup di satu baris.',
      ),
      p(
        'Bagian bawah file membuat `test` versi baru dengan satu fixture bernama `kedai`. Persiapannya sama dengan `beforeEach` di sub-bab 3.5, membaca token, memasangnya, membuka beranda. Lalu `await use(new KedaiBuku(page))` menyerahkan Page Object yang sudah siap ke test. Baris terakhir mengekspor ulang `expect`, supaya file test cukup mengimpor dari satu tempat.',
      ),

      h2('File test yang memakainya'),
      p('Ganti seluruh isi `tests/pesanan.spec.ts`.'),
      code(
        'ts',
        `
        import { test, expect, KedaiBuku } from './kedai.ts';

        test('belanja di bawah Rp150.000 kena ongkir', async ({ kedai }) => {
          await kedai.tambah('Kumpulan Cerpen Senja');
          await kedai.pesan();

          await expect(kedai.pesanPesanan).toContainText('Subtotal Rp45.000, potongan Rp0, ongkir Rp15.000, total Rp60.000');
        });

        test('belanja tepat Rp150.000 gratis ongkir', async ({ kedai }) => {
          await kedai.tambah('Atlas Nusantara');
          await kedai.pesan();

          await expect(kedai.pesanPesanan).toContainText('Subtotal Rp150.000, potongan Rp0, ongkir Rp0, total Rp150.000');
        });

        test('memesan tanpa masuk diminta masuk dulu', async ({ page }) => {
          const kedai = new KedaiBuku(page);
          await page.goto('/');
          await kedai.tambah('Kumpulan Cerpen Senja');
          await kedai.pesan();

          await expect(kedai.pesanPesanan).toHaveText('Masuk dulu sebelum memesan');
        });

        test('tombol Hapus mengosongkan baris keranjang', async ({ kedai }) => {
          test.fail(true, 'B11, belum diperbaiki sampai 1.5.1');
          await kedai.tambah('Atlas Nusantara');
          await kedai.page.getByRole('button', { name: 'Hapus' }).click();

          await expect(kedai.page.getByRole('row')).toHaveCount(0);
        });
        `,
        { filename: 'tests/pesanan.spec.ts' },
      ),
      p(
        'Impornya dari `./kedai.ts`, dengan akhiran `.ts` seperti aturan impor di sub-bab 1.4. Test yang menulis `async ({ kedai })` meminta fixture itu, dan Playwright menyiapkan Ayu yang sudah masuk di beranda sebelum baris pertama test dijalankan. Test pembeli yang belum masuk meminta `page` biasa dan membuat `KedaiBuku` sendiri, karena ia justru tidak boleh mendapat token. Setiap test kini hanya berisi langkah dan harapannya, seperti test case di QA Basic.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/pesanan.spec.ts

        Running 5 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (316ms)
          ✓  2 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (256ms)
          ✓  3 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (207ms)
          ✓  4 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (220ms)
          ✘  5 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (5.2s)

          5 passed (7.1s)
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc
        `,
        { caption: 'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`.' },
      ),

      h2('Fungsi bantu, Page Object, atau fixture'),
      table(
        ['Bentuk', 'Cocok untuk', 'Tidak cocok untuk'],
        [
          [
            'Fungsi bantu di file test',
            'Langkah yang hanya dipakai satu file, seperti `daftarkan` di `daftar.spec.ts`',
            'Langkah yang dipakai banyak file',
          ],
          [
            'Page Object',
            'Cara berinteraksi dengan halaman yang dipakai banyak file',
            'Assertion. Page Object mengerjakan langkah, test yang memutuskan benar atau salah',
          ],
          [
            'Fixture',
            'Persiapan dan pembersihan, seperti login dan membuka halaman',
            'Langkah yang berbeda di setiap test',
          ],
        ],
      ),
      p(
        'Dokumentasi Playwright menyebut kedua pola dan tidak mewajibkan salah satunya. Pilihan di kategori ini, Page Object untuk langkah dan fixture untuk persiapan, adalah kombinasi yang sering dipakai karena keduanya mengerjakan hal yang berbeda. `daftar.spec.ts` dan `masuk.spec.ts` tetap memakai fungsi bantunya sendiri, karena langkahnya hanya dipakai di file itu. Membuat class untuk sesuatu yang hanya dipakai sekali menambah satu file yang harus dibaca tanpa mengurangi apa pun.',
      ),

      h2('Rangkuman'),
      ul(
        'Page Object mengumpulkan locator dan aksi sebuah halaman di satu class.',
        'Fixture buatan sendiri didefinisikan dengan `test.extend`, dan diminta test lewat namanya.',
        'Kode sebelum `await use(...)` adalah persiapan, kode sesudahnya berjalan setelah test selesai.',
        'Assertion tetap ditulis di test, bukan di Page Object.',
        'Impor file sendiri ditulis dengan akhiran `.ts`, dan `npm run cek` memeriksanya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        "Seorang tester menulis impor tanpa akhiran, `from './kedai'`, seperti contoh di banyak artikel. Ia menjalankan suite, dan semuanya lulus.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --reporter=dot

        Running 5 tests using 1 worker
        ·····
          5 passed (7.3s)
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        tests/pesanan.spec.ts(1,41): error TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './kedai.js'?
        tests/pesanan.spec.ts(3,57): error TS7031: Binding element 'kedai' implicitly has an 'any' type.
        tests/pesanan.spec.ts(10,56): error TS7031: Binding element 'kedai' implicitly has an 'any' type.
        tests/pesanan.spec.ts(17,57): error TS7031: Binding element 'page' implicitly has an 'any' type.
        tests/pesanan.spec.ts(26,60): error TS7031: Binding element 'kedai' implicitly has an 'any' type.
        [exit 2]
        `,
        {
          caption:
            'Impor `./kedai` tanpa akhiran. Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Baris `[exit 2]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Playwright menemukan file-nya karena ia mencari sendiri akhiran yang cocok, sehingga suite hijau. `tsc` tidak sekonservatif itu. Dengan pengaturan `module: nodenext` dari sub-bab 1.4, impor relatif wajib menyebut akhirannya, sehingga ia menolak impor itu dengan TS2835. Akibatnya lebih dari satu baris. `tsc` tidak bisa membaca `kedai.ts`, jadi ia tidak tahu tipe fixture `kedai`, dan setiap test yang memintanya dilaporkan TS7031. Artinya salah ketik nama method seperti `kedai.tambahh` tidak akan ditangkap.',
      ),
      p(
        'TS2835 menyarankan `./kedai.js`, saran untuk project yang dibuild menjadi JavaScript lebih dulu. Folder ini menjalankan file `.ts` langsung, jadi tulis `./kedai.ts`, seperti keputusan di sub-bab 1.4. Pelajaran besarnya, test yang hijau tidak membuktikan kodenya diperiksa. `npm run cek` harus dijalankan bersama `npm run e2e`, dan bab 5 menjalankan keduanya di CI.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Banyak contoh Page Object di internet menulis constructor yang lebih singkat, dengan `readonly` langsung di parameter.',
      ),
      code(
        'ts',
        `
        constructor(readonly page: Page) {
          this.pesanPesanan = page.locator('#pesan-pesanan');
        }
        `,
        { caption: 'Bentuk singkat, menggantikan field `page` dan baris `this.page = page`.' },
      ),
      code(
        'text',
        `
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        tests/kedai.ts(7,15): error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
        [exit 2]
        `,
        { caption: 'Baris `[exit 2]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Bentuk itu disebut parameter property. Ia bukan JavaScript, melainkan fitur TypeScript yang menghasilkan kode tambahan, dan Node yang menjalankan file `.ts` langsung tidak bisa sekadar membuang tipenya. `erasableSyntaxOnly` dari sub-bab 1.4 menolaknya lebih dulu dengan TS1294. Tulis field dan isinya terpisah, seperti di `kedai.ts` di atas.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TS2835: Relative import paths need explicit file extensions`',
            'Impor relatif tanpa akhiran',
            'Tulis `./kedai.ts`',
          ],
          [
            "`TS7031: Binding element 'kedai' implicitly has an 'any' type`",
            '`tsc` tidak bisa membaca file fixture karena impornya gagal',
            'Perbaiki impornya lebih dulu, biasanya akhiran `.ts`',
          ],
          [
            "`TS2339: Property 'kedai' does not exist on type 'PlaywrightTestArgs & ...'`",
            '`test` diimpor dari `@playwright/test`, bukan dari file fixture',
            'Impor `test` dari `./kedai.ts`',
          ],
          [
            "`TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled`",
            'Parameter property di constructor',
            'Tulis field dan isinya terpisah',
          ],
          [
            '`Test has unknown parameter "kedai".` saat dijalankan',
            'Penyebab yang sama dengan TS2339, ditemukan Playwright sebelum test dimulai',
            'Impor `test` dari `./kedai.ts`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh `expect` di dalam method Page Object',
            'Setiap aksi langsung diperiksa',
            'Page Object tidak bisa dipakai untuk test yang mengharapkan hasil lain, seperti penolakan',
          ],
          [
            'Membuat satu Page Object raksasa untuk seluruh aplikasi',
            'Semua ada di satu tempat',
            'Class sulit dibaca dan setiap perubahan halaman menyentuh file yang sama',
          ],
          [
            'Lupa `await` di depan `use`',
            'Bentuknya mirip function biasa, dan suite tetap lulus',
            'Hari ini tidak terlihat karena belum ada pembersihan. Di sub-bab 3.7, pembersihannya berjalan sebelum test selesai',
          ],
          [
            'Mengimpor `test` dari `@playwright/test` di file yang memakai fixture',
            'Itu impor yang dipakai sejak bab 2',
            'Fixture `kedai` tidak dikenal, dan test gagal sebelum dimulai',
          ],
          [
            'Memindahkan semua fungsi bantu ke Page Object sekaligus',
            'Lebih rapi',
            'Kode yang hanya dipakai satu file menjadi lebih jauh dari tempat ia dipakai',
          ],
        ],
      ),
      p(
        "Kesalahan pertama paling sering ditemukan di project nyata. Method seperti `pesanDanPastikanBerhasil` terasa praktis, sampai seseorang perlu menguji pesanan yang seharusnya ditolak, misalnya HEMAT10 di bawah Rp100.000 di sub-bab 3.8. Dengan pembagian di sub-bab ini, test itu cukup memanggil `kedai.pesan('HEMAT10')` lalu menulis harapannya sendiri.",
      ),
      callout(
        'tip',
        'Page Object juga dokumentasi',
        'Daftar method di `KedaiBuku` adalah daftar hal yang bisa dilakukan pengguna di halaman itu, menurut test. Kalau ada aksi pengguna yang tidak punya method, kemungkinan besar aksi itu belum diuji.',
      ),
      references(
        {
          label: 'Page object models',
          href: 'https://playwright.dev/docs/pom',
          source: 'Playwright',
          note: 'Pola Page Object dengan contoh class.',
        },
        {
          label: 'Fixtures',
          href: 'https://playwright.dev/docs/test-fixtures',
          source: 'Playwright',
          note: 'test.extend, use, serta persiapan dan pembersihan.',
        },
        {
          label: 'erasableSyntaxOnly',
          href: 'https://www.typescriptlang.org/tsconfig/#erasableSyntaxOnly',
          source: 'TypeScript',
          note: 'Fitur TypeScript yang ditolak, termasuk parameter property.',
        },
      ),
    ],
  ),
  written(
    'data-test-dan-isolasi',
    'Data Test dan Isolasi',
    16,
    'Membuktikan bagaimana test pesanan saling mengganggu lewat stok yang habis, lalu membuat fixture yang membatalkan pesanannya sendiri setelah test selesai sehingga suite bisa diulang berkali-kali dengan hasil yang sama.',
    [
      p(
        'Setiap test pesanan membuat pesanan sungguhan di database Kedai Buku dan mengurangi stok. Atlas Nusantara hanya punya stok dua. Test R-02 dari sub-bab 3.4 memesan satu Atlas di setiap putaran, sehingga setelah dua putaran stoknya habis dan tombol Tambah-nya hilang. Sejak sub-bab 3.4, satu-satunya cara mengembalikan keadaan adalah menjalankan ulang Kedai Buku dengan `--ulang`, yang juga membuat token di sub-bab 3.5 basi.',
      ),
      p(
        'Isolasi test berarti setiap test bisa dijalankan sendirian, berkali-kali, dalam urutan apa pun, dengan hasil yang sama. Dokumentasi Playwright menyebutnya salah satu praktik terpenting. Bayangkan dapur bersama di kos. Kalau setiap penghuni mencuci piringnya sendiri setelah makan, siapa pun bisa memasak kapan saja. Kalau tidak, penghuni ketiga mendapati dapur penuh piring kotor dan tidak bisa memasak, padahal ia tidak berbuat salah. Batas analoginya, di Kedai Buku "mencuci piring" berarti membatalkan pesanan, dan itu hanya mungkin karena aplikasinya mengembalikan stok saat pesanan dibatalkan.',
      ),

      terms(
        {
          term: 'isolasi test',
          meaning:
            'Sifat test yang tidak bergantung pada test lain atau pada sisa putaran sebelumnya, dibaca "iso-lasi". Test yang terisolasi bisa dijalankan sendirian, diulang, dan diacak urutannya tanpa mengubah hasil.',
        },
        {
          term: 'shared state',
          meaning:
            'Data yang dipakai bersama oleh beberapa test, dibaca "syerd steit". Di Kedai Buku, stok buku, daftar akun, dan daftar pesanan adalah shared state, karena semua test memakai satu database yang sama.',
        },
        {
          term: 'teardown',
          meaning:
            'Langkah pembersihan setelah test selesai, dibaca "teer-daun". Di fixture Playwright, teardown adalah kode yang ditulis sesudah `await use(...)`. Ia tetap berjalan walau test-nya gagal.',
        },
        {
          term: '--repeat-each',
          meaning:
            'Pilihan baris perintah untuk menjalankan setiap test beberapa kali dalam satu putaran, dibaca "ri-pit ich". `--repeat-each=3` adalah cara cepat membuktikan test tidak meninggalkan sisa yang mengganggu putaran berikutnya.',
        },
        {
          term: 'request',
          meaning:
            'Fixture bawaan Playwright untuk mengirim permintaan HTTP langsung tanpa browser, dibaca "ri-kwes". Ia memakai `baseURL` dari konfigurasi. Bab 4 memakainya untuk test API, di sini ia membatalkan pesanan.',
        },
      ),

      h2('Membuktikan masalahnya'),
      p(
        'Jalankan Kedai Buku 1.4.2 dengan `--ulang`, lalu jalankan file test pesanan tiga kali dalam satu putaran.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --repeat-each=3

        Running 13 tests using 2 workers

          ✓   1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (333ms)
          ✓   2 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (338ms)
          ✓   3 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (383ms)
          ✓   4 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (290ms)
          ✓   5 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (288ms)
          ✓   6 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (287ms)
          ✓   7 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (255ms)
          ✘   9 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (30.1s)
          ✘   8 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (30.1s)
          ✓  10 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (253ms)
          ✘  11 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (30.0s)
          ✓  12 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (221ms)
          ✘  13 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (30.0s)
        `,
        { caption: 'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Potongan awal.' },
      ),
      code(
        'text',
        `
          4 failed
            [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ────────────
            [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ────────────
            [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir ────────────────
            [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ────────────
          9 passed (1.6m)
        [exit 1]
        $ curl -s http://localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":7},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":0},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
        { caption: 'Potongan akhir, diikuti stok yang tersisa.' },
      ),
      p(
        'Empat test gagal, masing-masing setelah 30 detik menunggu tombol Tambah Atlas Nusantara. Dua putaran pertama test R-02 menghabiskan kedua Atlas. Sesudah itu, test apa pun yang butuh Atlas, termasuk test Hapus yang tidak memesan apa pun, tidak menemukan tombolnya. Daftar buku di akhir mengonfirmasi, stok Atlas 0 dan Kumpulan Cerpen Senja tinggal 7 dari 10. Seluruh putaran memakan 1,6 menit, hampir semuanya untuk menunggu.',
      ),

      h2('Fixture yang membereskan pesanannya sendiri'),
      p(
        'Requirement R4.3 membolehkan pesanan dibatalkan selama belum dikirim, dan Kedai Buku mengembalikan stok saat pesanan dibatalkan. Jadi setiap pesanan yang dibuat sebuah test bisa dibatalkan setelah test itu selesai. Ubah fixture `kedai` di `tests/kedai.ts`.',
      ),
      code(
        'ts',
        `
        import { test as base, expect, type Locator, type Page } from '@playwright/test';
        import { readFileSync } from 'node:fs';

        export class KedaiBuku {
          readonly page: Page;
          readonly pesanPesanan: Locator;

          constructor(page: Page) {
            this.page = page;
            this.pesanPesanan = page.locator('#pesan-pesanan');
          }

          async tambah(judul: string, jumlah = 1) {
            await this.page.getByRole('listitem').filter({ hasText: judul }).getByRole('button', { name: 'Tambah' }).click();
            if (jumlah > 1) {
              await this.page.getByRole('row').filter({ hasText: judul }).getByRole('spinbutton').fill(String(jumlah));
            }
          }

          async pesan(kodeDiskon = '') {
            await this.page.getByLabel('Kode diskon').fill(kodeDiskon);
            // B12: "Pesan sekarang" masih div, bukan button. Kembalikan ke getByRole setelah diperbaiki.
            await this.page.getByText('Pesan sekarang').click();
          }
        }

        export const test = base.extend<{ kedai: KedaiBuku }>({
          kedai: async ({ page, request }, use) => {
            const { token } = JSON.parse(readFileSync('playwright/.auth/ayu.json', 'utf-8'));
            await page.addInitScript((t) => sessionStorage.setItem('token', t), token);

            const idPesanan: Promise<number>[] = [];
            page.on('response', (res) => {
              if (res.url().endsWith('/api/pesanan') && res.status() === 201) {
                idPesanan.push(res.json().then((data) => data.id));
              }
            });
            await page.goto('/');

            await use(new KedaiBuku(page));

            for (const id of await Promise.all(idPesanan)) {
              await request.patch(\`/api/pesanan/\${id}/status\`, {
                headers: { Authorization: \`Bearer \${token}\` },
                data: { status: 'dibatalkan' },
              });
            }
          },
        });

        export { expect };
        `,
        { filename: 'tests/kedai.ts' },
      ),
      p(
        "Ada tiga tambahan, semuanya di fixture. Pertama, `page.on('response', ...)` mendengarkan setiap jawaban yang diterima halaman. Kalau jawaban itu dari `/api/pesanan` dengan status 201, artinya pesanan baru dibuat, maka id-nya dibaca dari isi jawaban dan disimpan. Yang disimpan adalah Promise dari `res.json()`, bukan id-nya, karena membaca isi jawaban butuh waktu, dan listener tidak boleh menahan halaman.",
      ),
      p(
        'Kedua, fixture meminta fixture bawaan `request`. Ketiga, setelah `await use(...)`, `Promise.all` menunggu semua id terbaca, lalu setiap pesanan dibatalkan dengan `PATCH /api/pesanan/{id}/status`, membawa token Ayu di header `Authorization`, persis permintaan yang kamu kirim dengan curl di QA Basic sub-bab 3.5. Bagian ini teardown, dan ia berjalan walau test-nya gagal. Keempat test potongan di sub-bab 3.8 yang gagal di Kedai Buku 1.4.2 tetap meninggalkan stok yang utuh. File test tidak perlu diubah sama sekali.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --repeat-each=3

        Running 13 tests using 2 workers

          ✓   1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (300ms)
          ✓   2 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (381ms)
          ✓   3 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (385ms)
          ✓   4 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (340ms)
          ✓   5 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (317ms)
          ✓   6 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (271ms)
          ✓   7 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (257ms)
          ✘   8 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (5.3s)
          ✘   9 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (5.3s)
          ✓  10 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (304ms)
          ✓  11 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (255ms)
          ✓  12 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (226ms)
          ✘  13 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (5.2s)

          13 passed (14.1s)
        $ curl -s http://localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":10},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":2},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc
        `,
        { caption: 'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`.' },
      ),
      p(
        'Tiga belas test lulus dalam 14,1 detik, termasuk tiga kegagalan Hapus yang memang diharapkan. Stok di akhir sama persis dengan data awal Kedai Buku, Atlas 2 dan Cerpen 10. Suite ini sekarang bisa dijalankan berkali-kali tanpa menjalankan ulang Kedai Buku.',
      ),

      h2('Aturan isolasi lain di suite ini'),
      table(
        ['Data bersama', 'Masalah kalau dibiarkan', 'Cara suite ini menanganinya'],
        [
          [
            'Stok buku',
            'Habis setelah beberapa putaran',
            'Fixture membatalkan setiap pesanan yang dibuat',
          ],
          [
            'Email akun',
            'Email yang sama ditolak di putaran kedua',
            'Email unik dengan `Date.now()`, sejak sub-bab 1.6',
          ],
          [
            'Token sesi',
            'Basi setelah Kedai Buku dijalankan ulang',
            'Setup project membuat token baru di setiap putaran',
          ],
          [
            'Urutan test',
            'Test yang hanya lulus setelah test lain berjalan',
            'Setiap test membuka beranda dan menyiapkan keranjangnya sendiri',
          ],
        ],
      ),
      p(
        'Ada data yang sengaja tidak dibersihkan. Akun yang dibuat test pendaftaran tetap ada, karena Kedai Buku tidak menyediakan cara menghapus akun dan email unik sudah cukup mencegah tabrakan. Pesanan yang dibatalkan juga tetap tercatat dengan status dibatalkan. Isolasi tidak menuntut database kembali bersih seperti semula, hanya menuntut sisa yang ada tidak mengubah hasil test berikutnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Test yang mengubah data bersama harus membereskan perubahannya, atau memakai data yang tidak dipakai test lain.',
        'Teardown fixture ditulis sesudah `await use(...)`, dan berjalan walau test gagal.',
        "`page.on('response')` mencatat apa yang dibuat test, `request` membereskannya lewat API.",
        '`--repeat-each` adalah cara cepat membuktikan test tidak meninggalkan sisa yang mengganggu.',
        'Timeout menunggu tombol yang hilang sering berarti data habis, bukan halaman yang rusak.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum fixture-nya diperbaiki, seorang tester menjalankan file test pesanan, lalu langsung menjalankannya lagi untuk memastikan hasilnya sama.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --reporter=dot

        Running 5 tests using 1 worker
        ·····
          5 passed (7.2s)
        $ npx playwright test tests/pesanan.spec.ts --reporter=dot

        Running 5 tests using 1 worker
        ····T

          1) [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ───────────

            Test timeout of 30000ms exceeded.

            Error: locator.click: Test timeout of 30000ms exceeded.
        `,
        {
          caption:
            'Fixture tanpa pembersihan. Kedai Buku 1.4.2, dijalankan ulang dengan `--ulang` hanya sebelum putaran pertama. Potongan.',
        },
      ),
      p(
        'Putaran kedua merah di tempat yang tidak terduga, test Hapus yang ditandai `test.fail`. Huruf T di reporter `dot` berarti timeout. Putaran pertama memesan satu Atlas, putaran kedua test R-02 memesan Atlas terakhir, lalu test Hapus tidak menemukan tombol Tambah Atlas dan menunggu 30 detik.',
      ),
      p(
        'Kenapa `test.fail` tidak menyerapnya? Anotasi itu mengharapkan test gagal karena assertion atau error di dalam test. Timeout adalah status lain, dan Playwright menganggapnya bukan kegagalan yang diharapkan. Ini kabar baik, karena kalau timeout ikut diserap, bug data seperti ini tersembunyi di balik anotasi bug yang sama sekali tidak berhubungan. Pelajaran lainnya, test yang ditandai `test.fail` tetap butuh keadaan yang benar untuk bisa gagal dengan cara yang benar.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kalau `await` di depan `use` hilang, fixture tidak menunggu test selesai. Teardown langsung berjalan saat test baru dimulai, saat daftar id masih kosong, sehingga tidak ada yang dibatalkan.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/pesanan.spec.ts --repeat-each=3 --reporter=dot

        Running 13 tests using 2 workers
        ·······TT·T·T
        `,
        {
          caption:
            'Fixture dengan `use(...)` tanpa `await`. Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Potongan awal.',
        },
      ),
      code(
        'text',
        `
          4 failed
            [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ────────────
            [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ────────────
            [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir ────────────────
            [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang ────────────
          9 passed (1.6m)
        [exit 1]
        $ curl -s http://localhost:3000/api/buku; echo
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":7},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":0},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
        { caption: 'Potongan akhir dan stok yang tersisa.' },
      ),
      p(
        'Hasilnya sama dengan sebelum fixture diperbaiki, empat timeout dan Atlas tersisa 0. Tidak ada pesan apa pun yang menyebut `use`. `tsc` juga diam, karena Promise yang tidak ditunggu bukan kesalahan tipe, sama seperti di sub-bab 2.5. Satu-satunya tanda adalah stok yang tidak kembali, dan karena itu memeriksa stok di akhir putaran, seperti `curl` di atas, adalah cara membuktikan teardown benar-benar bekerja.',
      ),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Timeout menunggu tombol Tambah buku yang tadinya ada',
            'Stok buku itu habis oleh putaran atau test lain',
            'Bereskan pesanan di teardown fixture',
          ],
          [
            'Suite lulus sekali, gagal di putaran kedua',
            'Test meninggalkan sisa data yang mengubah hasil berikutnya',
            'Buktikan dengan `--repeat-each`, lalu cari sisa yang tertinggal',
          ],
          [
            'Stok tidak kembali walau ada teardown',
            '`await` hilang di depan `use`',
            'Tambahkan `await`',
          ],
          [
            'Test `test.fail` dilaporkan gagal dengan huruf T',
            'Timeout tidak dianggap kegagalan yang diharapkan',
            'Cari sebab timeout-nya, biasanya data atau locator',
          ],
          [
            'Pembatalan menjawab 401 di teardown',
            'Token di header basi atau salah',
            'Pakai token yang sama dengan yang dipasang ke halaman',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan ulang aplikasi sebelum setiap putaran sebagai satu-satunya cara bersih',
            'Data pasti kembali ke awal',
            'Tidak mungkin di server bersama, dan tidak menolong saat dua test berjalan bersamaan',
          ],
          [
            'Membuat test kedua yang bergantung pada pesanan dari test pertama',
            'Hemat langkah',
            'Test kedua gagal kalau dijalankan sendiri atau urutannya berubah',
          ],
          [
            'Menaruh pembersihan di akhir test, bukan di teardown',
            'Lebih dekat dengan langkah yang membuat pesanan',
            'Kalau test gagal di tengah, baris pembersihan tidak pernah dijalankan',
          ],
          [
            'Mematikan worker paralel supaya test tidak bertabrakan',
            'Masalahnya hilang',
            'Suite melambat, dan sisa data antar putaran tetap ada',
          ],
          [
            'Menganggap teardown bekerja karena suite hijau',
            'Tidak ada error',
            'Teardown yang tidak berjalan tidak menghasilkan error. Periksa datanya',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga adalah alasan pembersihan ditulis di fixture. Test pesanan yang gagal di tengah, misalnya karena assertion potongan di sub-bab 3.8, tetap sudah membuat pesanan. Kalau pembatalannya ditulis di baris terakhir test, baris itu tidak pernah dijalankan saat assertion sebelumnya gagal, dan stok berkurang tepat ketika suite sedang menemukan bug.',
      ),
      callout(
        'info',
        'Kalau aplikasi tidak menyediakan cara membereskan',
        'Kedai Buku kebetulan bisa membatalkan pesanan dan mengembalikan stok. Aplikasi lain mungkin tidak. Pilihannya, pakai data yang dibuat khusus untuk setiap test, misalnya produk baru per test, atau minta tim menyediakan environment test yang database-nya bisa dikembalikan ke keadaan awal sebelum suite berjalan. Bab 5 membahas pilihan ini bersama flaky test.',
      ),
      references(
        {
          label: 'Make tests as isolated as possible',
          href: 'https://playwright.dev/docs/best-practices#make-tests-as-isolated-as-possible',
          source: 'Playwright',
          note: 'Kenapa setiap test harus berdiri sendiri.',
        },
        {
          label: 'Fixtures',
          href: 'https://playwright.dev/docs/test-fixtures',
          source: 'Playwright',
          note: 'Teardown sesudah use, yang berjalan walau test gagal.',
        },
        {
          label: 'Page events',
          href: 'https://playwright.dev/docs/api/class-page#page-event-response',
          source: 'Playwright',
          note: 'Event response yang dipakai untuk mencatat pesanan.',
        },
      ),
    ],
  ),
  written(
    'praktik-menangkap-bug-ui',
    'Praktik: Menangkap Bug Potongan dan Ongkir',
    20,
    'Mengubah decision table HEMAT10 dan ongkos kirim dari QA Basic menjadi empat test UI yang merah di Kedai Buku 1.4.2 dan hijau di 1.5.1, lalu membaca seluruh suite bab 3 sebagai matriks bug.',
    [
      p(
        'Di QA Basic sub-bab 2.4, kamu menyusun decision table untuk kode diskon HEMAT10 dan ongkos kirim, lalu sub-bab 1.7 menetapkan aturannya sebagai requirement versi 1.3. Empat bug lahir dari tabel itu. B6, potongan tidak dibatasi Rp25.000. B14, ongkir dihitung sebelum potongan. B15, HEMAT10 di bawah Rp100.000 diterima tanpa pesan. B16, `hemat10` dengan huruf kecil ditolak. Keempatnya diperbaiki di 1.5.0 dan tetap benar di 1.5.1.',
      ),
      p(
        'Praktik ini menulis satu test untuk setiap bug dengan Page Object dan fixture dari sub-bab 3.6 dan 3.7, lalu menjalankan seluruh suite bab 3 di kedua versi. Hasilnya adalah regression suite UI yang bisa dijalankan siapa pun dengan satu perintah, menggantikan putaran manual yang di QA Basic sub-bab 4.4 diperkirakan memakan berjam-jam.',
      ),

      terms(
        {
          term: 'decision table',
          meaning:
            'Tabel yang memetakan kombinasi kondisi ke hasil yang diharapkan, dibaca "di-si-syen teibel", dari QA Basic sub-bab 2.4. Setiap kolom kombinasi menjadi satu test case, dan di sini satu test otomatis.',
        },
        {
          term: 'matriks bug',
          meaning:
            'Tabel yang menyandingkan setiap bug dengan test yang memeriksanya dan hasilnya di setiap versi. Dipakai untuk menjawab pertanyaan rilis, bug mana yang sudah diperbaiki, mana yang masih ada, dan mana yang belum punya test.',
        },
      ),

      h2('1. Hitung harapannya dari requirement'),
      p(
        'Sebelum menulis kode, hitung setiap harapan dari bunyi R3.3 dan R3.4 versi 1.3, seperti tip di sub-bab 3.4. Harga buku diambil dari katalog.',
      ),
      table(
        [
          'Bug',
          'Isi keranjang dan kode',
          'Hitungan menurut requirement 1.3',
          'Pesan yang diharapkan',
        ],
        [
          [
            'B6',
            'Belajar SQL dari Nol 3 buah, HEMAT10',
            'Subtotal 255.000, 10 persen 25.500 dibatasi 25.000, sisa 230.000 gratis ongkir',
            'Subtotal Rp255.000, potongan Rp25.000, ongkir Rp0, total Rp230.000',
          ],
          [
            'B14',
            'Dasar Pengujian dan Cerpen Senja, HEMAT10',
            'Subtotal 165.000, potongan 16.500, sisa 148.500 di bawah 150.000 kena ongkir',
            'Subtotal Rp165.000, potongan Rp16.500, ongkir Rp15.000, total Rp163.500',
          ],
          [
            'B15',
            'Cerpen Senja, HEMAT10',
            'Subtotal 45.000 di bawah 100.000, kode ditolak dengan pesan',
            'HEMAT10 hanya berlaku untuk belanja minimal Rp100.000',
          ],
          [
            'B16',
            'Dasar Pengujian, `hemat10`',
            'Huruf tidak dibedakan, potongan 12.000, sisa 108.000 kena ongkir',
            'Subtotal Rp120.000, potongan Rp12.000, ongkir Rp15.000, total Rp123.000',
          ],
        ],
      ),
      p(
        'Pesan untuk B15 adalah satu-satunya yang teksnya tidak bisa dihitung. R3.3 versi 1.3 hanya menyebut "pesan bahwa kode hanya berlaku untuk belanja minimal Rp100.000". Teks persisnya diambil dari 1.5.1, versi yang memperbaikinya, dan itu sah karena isinya sesuai bunyi requirement. Ini berbeda dengan studi kasus sub-bab 2.1, yang menyalin perilaku versi yang salah.',
      ),

      h2('2. Tulis test-nya'),
      code(
        'ts',
        `
        import { test, expect } from './kedai.ts';

        test('potongan HEMAT10 paling banyak Rp25.000', async ({ kedai }) => {
          await kedai.tambah('Belajar SQL dari Nol', 3);
          await kedai.pesan('HEMAT10');

          await expect(kedai.pesanPesanan).toContainText('Subtotal Rp255.000, potongan Rp25.000, ongkir Rp0, total Rp230.000');
        });

        test('ongkir dihitung dari subtotal sesudah potongan', async ({ kedai }) => {
          await kedai.tambah('Dasar Pengujian Perangkat Lunak');
          await kedai.tambah('Kumpulan Cerpen Senja');
          await kedai.pesan('HEMAT10');

          await expect(kedai.pesanPesanan).toContainText('Subtotal Rp165.000, potongan Rp16.500, ongkir Rp15.000, total Rp163.500');
        });

        test('HEMAT10 di bawah Rp100.000 ditolak dengan pesan', async ({ kedai }) => {
          await kedai.tambah('Kumpulan Cerpen Senja');
          await kedai.pesan('HEMAT10');

          await expect(kedai.pesanPesanan).toHaveText('HEMAT10 hanya berlaku untuk belanja minimal Rp100.000');
        });

        test('kode diskon tidak membedakan huruf besar dan kecil', async ({ kedai }) => {
          await kedai.tambah('Dasar Pengujian Perangkat Lunak');
          await kedai.pesan('hemat10');

          await expect(kedai.pesanPesanan).toContainText('Subtotal Rp120.000, potongan Rp12.000, ongkir Rp15.000, total Rp123.000');
        });
        `,
        { filename: 'tests/diskon.spec.ts' },
      ),
      p(
        "Setiap test berbentuk sama, langkah lewat Page Object lalu satu harapan. `kedai.tambah('Belajar SQL dari Nol', 3)` memakai parameter jumlah yang dari tadi menunggu dipakai. `kedai.pesan('hemat10')` mengisi kode dengan huruf kecil. Test B15 memakai `toHaveText` karena pesannya utuh, sedangkan tiga lainnya memakai `toContainText` karena nomor pesanan. Fixture membatalkan setiap pesanan yang dibuat, termasuk pesanan dari test yang gagal.",
      ),

      h2('3. Jalankan seluruh suite di 1.4.2'),
      code(
        'text',
        `
        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 24 tests using 2 workers

          ✓   1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (325ms)
          ✓   3 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (236ms)
          ✓   2 [chromium] › tests/daftar.spec.ts:15:1 › umur 20 berhasil mendaftar (456ms)
          ✘   4 [chromium] › tests/diskon.spec.ts:3:1 › potongan HEMAT10 paling banyak Rp25.000 (5.4s)
          ✘   5 [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar (5.3s)
          ✓   7 [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim (332ms)
          ✓   8 [chromium] › tests/daftar.spec.ts:38:1 › password tanpa angka ditolak (217ms)
          ✘   6 [chromium] › tests/diskon.spec.ts:10:1 › ongkir dihitung dari subtotal sesudah potongan (5.5s)
          ✘   9 [chromium] › tests/daftar.spec.ts:46:1 › password lebih dari 64 karakter ditolak (5.2s)
          ✘  10 [chromium] › tests/diskon.spec.ts:18:1 › HEMAT10 di bawah Rp100.000 ditolak dengan pesan (5.4s)
          ✘  11 [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi (5.5s)
          ✓  12 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (131ms)
          ✓  13 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (147ms)
          ✓  14 [chromium] › tests/katalog.spec.ts:19:1 › pencarian tidak membedakan huruf besar dan kecil (157ms)
          ✓  16 [chromium] › tests/katalog.spec.ts:27:1 › pencarian tanpa hasil mengosongkan daftar (222ms)
          ✓  17 [chromium] › tests/katalog.spec.ts:34:1 › Tambah dua kali menjadi satu baris berjumlah 2 (229ms)
          ✘  18 [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar (152ms)
          ✓  19 [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk (248ms)
          ✘  15 [chromium] › tests/diskon.spec.ts:25:1 › kode diskon tidak membedakan huruf besar dan kecil (5.4s)
          ✓  21 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (252ms)
          ✘  20 [chromium] › tests/masuk.spec.ts:17:1 › pesan gagal masuk sama untuk email dan password yang salah (5.4s)
          ✓  22 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (248ms)
          ✓  23 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (214ms)
          ✘  24 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (5.2s)
        `,
        {
          caption:
            'Kedai Buku 1.4.2, baru dijalankan dengan `--ulang`. Potongan awal, rincian kegagalan tidak ditampilkan.',
        },
      ),
      code(
        'text',
        `
          5 failed
            [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar ───────────────────────────────
            [chromium] › tests/diskon.spec.ts:3:1 › potongan HEMAT10 paling banyak Rp25.000 ────────────────
            [chromium] › tests/diskon.spec.ts:10:1 › ongkir dihitung dari subtotal sesudah potongan ────────
            [chromium] › tests/diskon.spec.ts:18:1 › HEMAT10 di bawah Rp100.000 ditolak dengan pesan ───────
            [chromium] › tests/diskon.spec.ts:25:1 › kode diskon tidak membedakan huruf besar dan kecil ────
          19 passed (31.4s)
        [exit 1]
        `,
        { caption: 'Potongan akhir. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Lima kegagalan sungguhan, dan kelimanya bug yang sudah kamu kenal. Rincian kegagalan menyebut harapan dan kenyataannya.',
      ),
      table(
        ['Test', 'Diharapkan', 'Diterima di 1.4.2', 'Bug'],
        [
          [
            'umur 17 boleh mendaftar',
            'Akun ... berhasil dibuat',
            'Data tidak valid. umur harus 17 sampai 100 tahun',
            'B1',
          ],
          [
            'potongan paling banyak Rp25.000',
            'potongan Rp25.000, total Rp230.000',
            'potongan Rp25.500, total Rp229.500',
            'B6',
          ],
          [
            'ongkir dari subtotal sesudah potongan',
            'ongkir Rp15.000, total Rp163.500',
            'ongkir Rp0, total Rp148.500',
            'B14',
          ],
          [
            'HEMAT10 di bawah Rp100.000 ditolak',
            'HEMAT10 hanya berlaku untuk belanja minimal Rp100.000',
            'Pesanan #4 dibuat. Subtotal Rp45.000, potongan Rp0',
            'B15',
          ],
          [
            'kode tidak membedakan huruf',
            'potongan Rp12.000, total Rp123.000',
            'Kode diskon tidak dikenal',
            'B16',
          ],
        ],
      ),

      h2('4. Jalankan di 1.5.1'),
      p('Hentikan 1.4.2, jalankan Kedai Buku 1.5.1, lalu jalankan suite yang sama.'),
      code(
        'text',
        `
        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 24 tests using 2 workers

          ✓   1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (330ms)
          ✓   3 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (262ms)
          ✓   2 [chromium] › tests/daftar.spec.ts:15:1 › umur 20 berhasil mendaftar (438ms)
          ✓   4 [chromium] › tests/diskon.spec.ts:3:1 › potongan HEMAT10 paling banyak Rp25.000 (388ms)
          ✓   5 [chromium] › tests/daftar.spec.ts:22:1 › umur 17 boleh mendaftar (389ms)
          ✓   6 [chromium] › tests/diskon.spec.ts:10:1 › ongkir dihitung dari subtotal sesudah potongan (358ms)
          ✓   7 [chromium] › tests/daftar.spec.ts:29:1 › umur 16 ditahan formulir sebelum dikirim (323ms)
          ✓   8 [chromium] › tests/diskon.spec.ts:18:1 › HEMAT10 di bawah Rp100.000 ditolak dengan pesan (301ms)
          ✓   9 [chromium] › tests/daftar.spec.ts:38:1 › password tanpa angka ditolak (285ms)
          ✓  10 [chromium] › tests/diskon.spec.ts:25:1 › kode diskon tidak membedakan huruf besar dan kecil (298ms)
          ✓  12 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (138ms)
          ✓  13 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (116ms)
          ✓  14 [chromium] › tests/katalog.spec.ts:19:1 › pencarian tidak membedakan huruf besar dan kecil (108ms)
          ✓  15 [chromium] › tests/katalog.spec.ts:27:1 › pencarian tanpa hasil mengosongkan daftar (100ms)
          ✓  16 [chromium] › tests/katalog.spec.ts:34:1 › Tambah dua kali menjadi satu baris berjumlah 2 (184ms)
          ✘  17 [chromium] › tests/katalog.spec.ts:50:3 › di layar ponsel › keranjang berisi tidak membuat halaman melebar (148ms)
          ✓  18 [chromium] › tests/masuk.spec.ts:11:1 › Ayu berhasil masuk (253ms)
          ✘  11 [chromium] › tests/daftar.spec.ts:46:1 › password lebih dari 64 karakter ditolak (5.3s)
          ✘  19 [chromium] › tests/masuk.spec.ts:17:1 › pesan gagal masuk sama untuk email dan password yang salah (5.4s)
          ✓  21 [chromium] › tests/pesanan.spec.ts:3:1 › belanja di bawah Rp150.000 kena ongkir (211ms)
          ✓  22 [chromium] › tests/pesanan.spec.ts:10:1 › belanja tepat Rp150.000 gratis ongkir (209ms)
          ✓  23 [chromium] › tests/pesanan.spec.ts:17:1 › memesan tanpa masuk diminta masuk dulu (172ms)
          ✘  20 [chromium] › tests/daftar.spec.ts:53:1 › email yang sama dengan huruf besar tidak bisa didaftarkan lagi (5.5s)
          ✘  24 [chromium] › tests/pesanan.spec.ts:26:1 › tombol Hapus mengosongkan baris keranjang (5.2s)

          24 passed (15.5s)
        `,
        { caption: 'Kedai Buku 1.5.1, baru dijalankan dengan `--ulang`.' },
      ),
      p(
        'Dua puluh empat lulus, termasuk lima kegagalan yang diharapkan dengan tanda ✘. Lalu buktikan isolasinya dengan menjalankan setiap test dua kali.',
      ),
      code(
        'bash',
        `
        $ npm run e2e -- --repeat-each=2 --reporter=dot

        > uji-kedai@1.0.0 e2e
        > playwright test --repeat-each=2 --reporter=dot


        Running 47 tests using 2 workers
        ···············································
          47 passed (29.5s)
        `,
        { caption: 'Kedai Buku 1.5.1, tanpa dijalankan ulang di antara putaran.' },
      ),
      p(
        'Empat puluh tujuh, yaitu satu setup project ditambah 23 test yang masing-masing dijalankan dua kali, semuanya lulus tanpa menjalankan ulang Kedai Buku. Terakhir, cetak daftar bug yang ditunda.',
      ),
      code(
        'bash',
        `
        $ grep -rn "test.fail" tests
        tests/pesanan.spec.ts:27:  test.fail(true, 'B11, belum diperbaiki sampai 1.5.1');
        tests/katalog.spec.ts:51:    test.fail(true, 'B13, belum diperbaiki sampai 1.5.1');
        tests/masuk.spec.ts:18:  test.fail(true, 'B4, belum diperbaiki sampai 1.5.1');
        tests/daftar.spec.ts:47:  test.fail(true, 'B3, belum diperbaiki sampai 1.5.1');
        tests/daftar.spec.ts:54:  test.fail(true, 'B2, belum diperbaiki sampai 1.5.1');
        `,
      ),

      h2('5. Susun matriks bug-nya'),
      table(
        ['Bug', 'Test', 'Kedai Buku 1.4.2', 'Kedai Buku 1.5.1'],
        [
          ['B1 umur 17', 'daftar.spec.ts', 'Gagal', 'Lulus'],
          ['B2 email beda huruf', 'daftar.spec.ts, `test.fail`', 'Masih ada', 'Masih ada'],
          ['B3 password lebih dari 64', 'daftar.spec.ts, `test.fail`', 'Masih ada', 'Masih ada'],
          ['B4 pesan gagal masuk', 'masuk.spec.ts, `test.fail`', 'Masih ada', 'Masih ada'],
          ['B6 batas potongan', 'diskon.spec.ts', 'Gagal', 'Lulus'],
          ['B11 tombol Hapus', 'pesanan.spec.ts, `test.fail`', 'Masih ada', 'Masih ada'],
          [
            'B12 Pesan sekarang bukan tombol',
            'Komentar di kedai.ts, belum ada test',
            'Tidak diuji',
            'Tidak diuji',
          ],
          ['B13 halaman melebar', 'katalog.spec.ts, `test.fail`', 'Masih ada', 'Masih ada'],
          ['B14 ongkir sesudah potongan', 'diskon.spec.ts', 'Gagal', 'Lulus'],
          ['B15 HEMAT10 di bawah batas', 'diskon.spec.ts', 'Gagal', 'Lulus'],
          ['B16 huruf kecil', 'diskon.spec.ts', 'Gagal', 'Lulus'],
        ],
      ),
      p(
        'Matriks ini cocok dengan laporan penutup QA Basic sub-bab 4.7 untuk setiap bug yang punya test UI. Baris B12 penting justru karena kosong. Locator `getByText` menutupinya, dan tidak ada test yang akan merah saat B12 diperbaiki atau saat ia tambah parah. Bug B5, B7, B8, B9, B10, dan B17 tidak muncul sama sekali, karena semuanya hanya bisa dipicu lewat API atau di luar browser, dan bab 4 yang menanganinya.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          ['3.1 Menguji masuk', '`test.fail` dengan nomor bug untuk bug yang ditunda'],
          [
            '3.2 Validasi formulir',
            'Pembagian penjaga browser dan server, assertion yang menunggu jawaban',
          ],
          ['3.3 Katalog dan ponsel', 'Sumber harapan setiap test dicatat, termasuk pesan B15'],
          ['3.4 Keranjang dan pesanan', '`toContainText` untuk pesan yang memuat nomor pesanan'],
          ['3.5 Masuk sekali', 'Setup project yang membuat token sebelum test diskon'],
          [
            '3.6 Fixture dan Page Object',
            '`kedai.tambah` dan `kedai.pesan` tanpa menyalin langkah',
          ],
          ['3.7 Isolasi', 'Pesanan dibatalkan di teardown, terbukti dengan `--repeat-each=2`'],
        ],
      ),
      checklist(
        'qa-automation/uji-ui-kedai-buku/praktik',
        'Checklist praktik 3.8',
        'Setiap angka harapan di `diskon.spec.ts` dihitung dari R3.3 dan R3.4 versi 1.3, bukan disalin dari layar',
        '`npm run cek` diam',
        'Di Kedai Buku 1.4.2 tepat lima test gagal, untuk B1, B6, B14, B15, dan B16',
        'Di Kedai Buku 1.5.1 seluruh suite lulus, dan `--repeat-each=2` juga lulus tanpa menjalankan ulang Kedai Buku',
        'Daftar `test.fail` cocok dengan bug yang ditunda di laporan penutup QA Basic sub-bab 4.7',
        'Latihan tambahan, tulis test untuk R-01 dan R-03 dari regression suite QA Basic sub-bab 4.5 dengan Page Object yang sama',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap kolom decision table menjadi satu test, dengan harapan yang dihitung dari requirement.',
        'Satu perintah menjalankan seluruh suite UI dan menghasilkan daftar bug yang tertangkap di versi itu.',
        'Kegagalan yang diharapkan dan kegagalan sungguhan dibedakan oleh anotasi, bukan oleh ingatan.',
        'Matriks bug memperlihatkan apa yang diuji, apa yang belum, dan di mana test UI berhenti.',
        'Bug yang hanya bisa dipicu lewat API membutuhkan test API, bukan test UI yang lebih rumit.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Lihat lagi baris B6 di tabel hasil 1.4.2. Potongan yang diterima Rp25.500, harapannya Rp25.000. Selisihnya lima ratus rupiah. Di layar, pesan "Subtotal Rp255.000, potongan Rp25.500" terlihat masuk akal bagi siapa pun yang tidak sedang memegang requirement, dan pengujian manual yang sibuk bisa melewatkannya. Test otomatis tidak lelah dan tidak menilai apakah selisihnya penting. Ia membandingkan karakter demi karakter.',
      ),
      p(
        'Pesanan ini sama persis dengan aturan A6 di decision table QA Basic sub-bab 2.4, dan di sana QA Basic sudah mencatat bahwa selisih Rp500 hanya terlihat oleh orang yang menghitung expected result-nya lebih dulu. Test otomatis membawa kebiasaan itu ke setiap putaran. Angka harapannya dihitung sekali dari requirement, ditulis persis, lalu dibandingkan ulang setiap kali suite dijalankan, termasuk di rilis ketika tidak ada yang sempat menghitung lagi. Nilai Rp255.000 dipilih karena sedikit di atas Rp250.000, titik di mana 10 persen mulai melewati batas Rp25.000, sesuai prinsip boundary value analysis di QA Basic sub-bab 2.3.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Saat menambah test sendiri, misalnya untuk latihan tambahan, dua penolakan berikut sering muncul karena jumlah buku yang dipilih.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/jumlah.spec.ts

        Running 3 tests using 1 worker

          ✓  1 [setup] › tests/masuk.setup.ts:4:1 › masuk sebagai Ayu (304ms)
          ✘  2 [chromium] › tests/jumlah.spec.ts:3:1 › enam buku SQL (5.3s)
          ✘  3 [chromium] › tests/jumlah.spec.ts:10:1 › sebelas buku Cerpen (5.3s)


          1) [chromium] › tests/jumlah.spec.ts:3:1 › enam buku SQL ─────────────────────────────────────────

            Error: expect(locator).toContainText(expected) failed

            Locator: locator('#pesan-pesanan')
            Expected substring: "Subtotal Rp510.000"
            Received string:    "Stok \\"Belajar SQL dari Nol\\" tinggal 5"
            Timeout: 5000ms

            Call log:
              - Expect "toContainText" locator('#pesan-pesanan') with timeout 5000ms
              - waiting for locator('#pesan-pesanan')
                14 × locator resolved to <p class="pesan" id="pesan-pesanan">Stok "Belajar SQL dari Nol" tinggal 5</p>
                   - unexpected value "Stok "Belajar SQL dari Nol" tinggal 5"


               5 |   await kedai.pesan('HEMAT10');
               6 |
            >  7 |   await expect(kedai.pesanPesanan).toContainText('Subtotal Rp510.000');
                 |                                    ^
               8 | });
               9 |
              10 | test('sebelas buku Cerpen', async ({ kedai }) => {
                at /home/kamu/uji-kedai/tests/jumlah.spec.ts:7:36

            Error Context: test-results/jumlah-enam-buku-SQL-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/jumlah-enam-buku-SQL-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/jumlah-enam-buku-SQL-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          2) [chromium] › tests/jumlah.spec.ts:10:1 › sebelas buku Cerpen ──────────────────────────────────

            Error: expect(locator).toContainText(expected) failed

            Locator: locator('#pesan-pesanan')
            Expected substring: "Subtotal Rp495.000"
            Received string:    "Jumlah tiap buku harus 1 sampai 10"
            Timeout: 5000ms

            Call log:
              - Expect "toContainText" locator('#pesan-pesanan') with timeout 5000ms
              - waiting for locator('#pesan-pesanan')
                14 × locator resolved to <p class="pesan" id="pesan-pesanan">Jumlah tiap buku harus 1 sampai 10</p>
                   - unexpected value "Jumlah tiap buku harus 1 sampai 10"


              12 |   await kedai.pesan();
              13 |
            > 14 |   await expect(kedai.pesanPesanan).toContainText('Subtotal Rp495.000');
                 |                                    ^
              15 | });
              16 |
                at /home/kamu/uji-kedai/tests/jumlah.spec.ts:14:36

            Error Context: test-results/jumlah-sebelas-buku-Cerpen-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/jumlah-sebelas-buku-Cerpen-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/jumlah-sebelas-buku-Cerpen-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          2 failed
            [chromium] › tests/jumlah.spec.ts:3:1 › enam buku SQL ──────────────────────────────────────────
            [chromium] › tests/jumlah.spec.ts:10:1 › sebelas buku Cerpen ───────────────────────────────────
          1 passed (12.3s)
        [exit 1]
        `,
        {
          caption:
            'Test sementara yang memesan 6 Belajar SQL dan 11 Cerpen Senja. Kedai Buku 1.5.1. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Pesan pertama datang dari server, karena stok Belajar SQL hanya lima, aturan R3.2. Pesan kedua datang dari halaman itu sendiri, yang memeriksa jumlah 1 sampai 10 sebelum mengirim apa pun, sama seperti penjaga browser di sub-bab 3.2. Keduanya bukan bug. Pilih data test yang muat di stok dan di batas jumlah, atau jadikan penolakan itu sendiri harapan test-nya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Stok "Belajar SQL dari Nol" tinggal 5`',
            'Jumlah yang dipesan melebihi stok',
            'Pilih jumlah yang muat, atau ingat stok dipakai juga oleh test lain yang berjalan bersamaan',
          ],
          [
            '`Jumlah tiap buku harus 1 sampai 10`',
            'Pemeriksaan di halaman sebelum mengirim',
            'Jumlah maksimal 10 per buku',
          ],
          [
            'Test potongan gagal dengan `Kode diskon tidak dikenal` di 1.5.1',
            'Kode diskon diketik salah, misalnya HEMATIO dengan huruf O',
            'Bandingkan kodenya dengan requirement',
          ],
          [
            'Test diskon lulus di 1.4.2',
            'Harapan disalin dari layar 1.4.2',
            'Hitung ulang dari requirement 1.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis satu test besar untuk keempat aturan',
            'Satu keranjang bisa memeriksa banyak hal',
            'Kegagalan pertama menghentikan test, dan tiga aturan lain tidak diperiksa',
          ],
          [
            'Memakai jumlah besar supaya selisih potongan terlihat jelas',
            'Bug lebih mudah dilihat',
            'Stok habis untuk test lain, dan nilai di dekat batas sudah cukup',
          ],
          [
            'Mengandalkan matriks dari ingatan',
            'Hasilnya baru saja dilihat',
            'Matriks berbeda dari keluaran suite tanpa ada yang sadar',
          ],
          [
            'Mencabut `test.fail` karena suite di 1.5.1 hijau',
            'Semua lulus',
            'Lulus itu justru karena kegagalannya diharapkan. Bug-nya masih ada',
          ],
          [
            'Menambah test UI untuk bug yang hanya terjadi lewat API',
            'Test UI terasa paling lengkap',
            'Halaman tidak bisa memicu bug itu, dan test-nya tidak pernah merah',
          ],
        ],
      ),
      p(
        'Kesalahan pertama mengulang prinsip satu test case satu tujuan dari QA Basic sub-bab 2.1, yang di sana disebut mencegah defect masking. Empat test kecil memberi empat jawaban terpisah di setiap putaran. Satu test besar memberi satu jawaban, dan jawaban itu berhenti di kegagalan pertama.',
      ),
      callout(
        'tip',
        'Simpan laporan untuk rilis',
        'Laporan HTML dari putaran di 1.4.2 dan 1.5.1 adalah bukti untuk laporan penutup. Salin folder `playwright-report` setelah setiap putaran dengan nama versinya, karena putaran berikutnya menimpanya, seperti di sub-bab 2.6.',
      ),
      references(
        {
          label: 'Page object models',
          href: 'https://playwright.dev/docs/pom',
          source: 'Playwright',
          note: 'Pola yang dipakai test diskon.',
        },
        {
          label: 'Annotations',
          href: 'https://playwright.dev/docs/test-annotations',
          source: 'Playwright',
          note: 'test.fail untuk bug yang ditunda di matriks.',
        },
        {
          label: 'Command line',
          href: 'https://playwright.dev/docs/test-cli',
          source: 'Playwright',
          note: '--repeat-each untuk membuktikan isolasi.',
        },
      ),
    ],
  ),
];
