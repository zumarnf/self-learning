import {
  callout,
  checklist,
  code,
  h2,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * QA Basic — Chapter 3, eight lessons.
 *
 * The reader stops reading Kedai Buku's output and starts running it: the browser, DevTools, curl,
 * and SQL against the same app. The full source of the app is printed in lesson 3.1 by
 * plans/jalur-qa-engineer/sisipkan-kode-aplikasi.py, so it is byte-identical to the files the
 * material was validated against.
 *
 * Every output is copied from plans/jalur-qa-engineer/keluaran/bab3-*.txt. Browser observations
 * come from Chromium 153 driven by Playwright 1.64.0 in a scratch folder, never a dependency of
 * this project. Paths are shown as `/home/ayu/kedai-buku`.
 */
export const lessons: LessonDraft[] = [
  written(
    'menyiapkan-aplikasi-uji',
    'Menyiapkan Aplikasi yang Diuji',
    38,
    'Menjalankan Kedai Buku di komputermu sendiri, mengenal data awalnya, dan mengembalikannya ke keadaan bersih kapan pun dibutuhkan.',
    [
      p(
        'Di tempat kerja, tester jarang menguji aplikasi di komputer developer. Biasanya ada alamat khusus seperti `staging.kedaibuku.test` yang berisi versi terbaru, dan tester diberi akun di sana. Suatu pagi kamu mencoba memesan buku dan gagal, lalu melaporkannya. Siang harinya developer membalas, "tadi pagi database staging sedang dipindah, coba lagi sekarang." Pagi itu kamu menguji environment yang sedang rusak, bukan aplikasinya.',
      ),
      p(
        'Kejadian seperti itu mengajarkan sesuatu yang penting. Sebelum menguji apa pun, kamu harus tahu persis di mana aplikasinya berjalan, versi berapa, dengan data apa, dan bagaimana mengembalikannya ke keadaan awal. Tanpa itu, kamu tidak bisa membedakan bug aplikasi dari environment yang sedang bermasalah, dan sub-bab 2.8 sudah memperlihatkan bagaimana data sisa bisa membuat test lulus dengan alasan yang salah.',
      ),
      p(
        'Sub-bab ini menyiapkan Kedai Buku di komputermu sendiri. Mulai dari sini kamu tidak lagi hanya membaca keluarannya, melainkan menjalankannya sendiri. Kamu tidak perlu bisa memprogram. Yang dibutuhkan hanya menyalin tiga file, menjalankan satu perintah, dan memahami apa yang terjadi.',
      ),

      terms(
        {
          term: 'test environment',
          meaning:
            'Tempat aplikasi dijalankan untuk diuji, lengkap dengan server, database, dan pengaturannya, dibaca "tes envaironmen". Glosarium ISTQB menyebutnya lingkungan berisi perangkat keras, alat, dan pendukung lain yang dibutuhkan untuk menjalankan test. Untuk kategori ini, test environment-nya adalah Kedai Buku yang berjalan di komputermu.',
        },
        {
          term: 'development, staging, dan production',
          meaning:
            'Tiga environment yang paling sering disebut. Development adalah komputer developer. Staging adalah salinan yang dibuat semirip mungkin dengan aslinya untuk diuji sebelum rilis. Production adalah aplikasi sungguhan yang dipakai pembeli. Nama dan jumlahnya berbeda di setiap perusahaan, tetapi aturannya sama, yaitu jangan menguji hal yang merusak data di production.',
        },
        {
          term: 'localhost dan port',
          meaning:
            '`localhost` adalah nama untuk komputermu sendiri. Port adalah nomor pintu tempat sebuah program menunggu sambungan, misalnya 3000 untuk Kedai Buku. Jadi `http://localhost:3000` artinya "program di komputer ini yang menunggu di pintu 3000". Penjelasan lengkapnya ada di [bab Menyiapkan Lingkungan Kerja](/kelas/backend-basic/lingkungan-kerja).',
        },
        {
          term: 'SQLite dan file database',
          meaning:
            'SQLite, dibaca "es-kyu-lait", adalah database yang seluruh isinya disimpan dalam satu file biasa. Kedai Buku menyimpan datanya di file `kedai.db` di folder tempat ia dijalankan. Node versi 22.5 ke atas sudah membawa SQLite di dalamnya lewat modul `node:sqlite`, sehingga kamu tidak perlu memasang apa pun lagi.',
        },
        {
          term: 'keadaan awal (reset)',
          meaning:
            'Keadaan data yang sudah diketahui pasti sebelum test dijalankan. Kedai Buku punya cara mengembalikan datanya ke keadaan awal, yaitu dijalankan dengan `node kedai.mjs --ulang`. Pilihan ini menghapus `kedai.db` lalu membuatnya lagi dengan data contoh yang sama setiap kali.',
        },
        {
          term: 'read-only (baca saja)',
          meaning:
            'Mode membuka data tanpa izin mengubahnya, dibaca "rid onli". Skrip `periksa.mjs` membuka database dalam mode ini, sehingga query yang mencoba mengubah atau menghapus data akan ditolak. Ini melindungimu dari salah ketik yang menghapus data uji.',
        },
      ),

      h2('Di mana aplikasi diuji'),
      p(
        'Setiap environment punya tujuan sendiri, dan tester harus selalu tahu sedang berada di mana.',
      ),
      table(
        ['Environment', 'Dipakai untuk', 'Boleh merusak data?'],
        [
          [
            'Development',
            'Developer membangun dan mencoba fiturnya',
            'Boleh, milik developer sendiri',
          ],
          [
            'Testing atau QA',
            'Tester menguji versi yang sudah diserahkan',
            'Boleh, asalkan bisa dikembalikan ke keadaan awal',
          ],
          [
            'Staging',
            'Uji terakhir di keadaan yang paling mirip aslinya',
            'Hati-hati, sering dipakai bersama banyak tim',
          ],
          [
            'Production',
            'Pembeli sungguhan berbelanja',
            'Tidak. Uji di sini hanya yang tidak mengubah data, dan hanya dengan izin',
          ],
        ],
      ),
      p(
        'Untuk kategori ini, komputermu berperan sebagai environment testing. Kamu boleh membuat pesanan aneh, mendaftar ratusan akun, atau sengaja merusak stok, karena semuanya bisa dikembalikan dengan satu perintah.',
      ),

      h2('Yang kamu butuhkan'),
      ul(
        '**Node.js.** Kedai Buku sudah diuji di Node 22.23, 24.18, dan 26.5. Node 24 LTS paling disarankan. Di Node 22 akan muncul satu baris `ExperimentalWarning` tentang SQLite yang tidak mengganggu jalannya aplikasi. Cara memasang Node ada di [bab Menyiapkan Lingkungan Kerja](/kelas/backend-basic/lingkungan-kerja).',
        '**Terminal**, untuk menjalankan aplikasi dan perintah `curl`. Di Windows pakai WSL seperti dijelaskan di bab yang sama.',
        '**Browser**, Chrome atau Chromium paling disarankan karena sub-bab 3.2 memakai DevTools-nya.',
        '**Editor teks** untuk menyimpan tiga file di bawah. Editor apa pun bisa, termasuk Notepad.',
      ),

      h2('Tiga file Kedai Buku'),
      p(
        'Buat satu folder bernama `kedai-buku`, lalu simpan tiga file berikut di dalamnya. Salin isinya persis, termasuk tanda kutip dan tanda baca.',
      ),
      callout(
        'warning',
        'Kode ini sengaja berisi bug',
        'Kedai Buku ditulis untuk latihan menemukan bug, jadi jangan dipakai sebagai contoh kode yang baik. Kalau ingin latihan yang jujur, salin saja tanpa membacanya terlalu teliti. Tester sungguhan juga lebih sering menguji aplikasi yang kodenya tidak ia baca.',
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

        const VERSI = '1.4.2';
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
          dikirim: ['selesai', 'dibatalkan'],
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
          if (!Number.isInteger(umur) || umur <= 17 || umur > 100) {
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
            if (!Number.isInteger(jumlah) || jumlah > 10) {
              return kirim(res, 422, { error: 'Jumlah tiap buku harus 1 sampai 10' });
            }
            if (jumlah > buku.stok) {
              return kirim(res, 409, { error: \`Stok "\${buku.judul}" tinggal \${buku.stok}\` });
            }
            subtotal += buku.harga * jumlah;
          }

          let potongan = 0;
          if (kodeDiskon !== undefined && kodeDiskon !== '') {
            if (kodeDiskon !== 'HEMAT10') return kirim(res, 422, { error: 'Kode diskon tidak dikenal' });
            if (subtotal >= 100000) potongan = Math.round(subtotal * 0.1);
          }
          const ongkir = subtotal >= 150000 ? 0 : 15000;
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

        function lihatPesanan(res, id) {
          const pesanan = db.prepare('SELECT * FROM pesanan WHERE id = ?').get(id);
          if (!pesanan) return kirim(res, 404, { error: 'Pesanan tidak ditemukan' });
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
              return lihatPesanan(res, Number(cocokPesanan[1]));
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
        { filename: 'kedai.mjs' },
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>Kedai Buku</title>
            <style>
              body { font-family: system-ui, sans-serif; max-width: 760px; margin: 0 auto; padding: 16px; }
              section { border: 1px solid #ccc; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; }
              label { display: block; margin-top: 8px; }
              .habis { color: #c4c4c4; }
              .keranjang table { width: 640px; border-collapse: collapse; }
              .keranjang td { border-bottom: 1px solid #eee; padding: 4px; }
              .tombol { display: inline-block; background: #1d4ed8; color: #fff; padding: 8px 16px;
                border-radius: 6px; cursor: pointer; margin-top: 12px; }
              .pesan { color: #1d4ed8; min-height: 1.2em; }
            </style>
          </head>
          <body>
            <h1>Kedai Buku</h1>

            <section>
              <h2>Daftar akun</h2>
              <form id="form-daftar">
                <label>Nama <input name="nama" required minlength="2" maxlength="50" /></label>
                <label>Email <input name="email" type="email" required /></label>
                <label>Umur <input name="umur" type="number" required min="17" max="100" /></label>
                <label>Password <input name="password" type="password" required minlength="8" /></label>
                <button type="submit">Daftar</button>
              </form>
              <p id="pesan-daftar" class="pesan"></p>
            </section>

            <section>
              <h2>Masuk</h2>
              <form id="form-masuk">
                <label>Email <input name="email" type="email" required /></label>
                <label>Password <input name="password" type="password" required /></label>
                <button type="submit">Masuk</button>
              </form>
              <p id="pesan-masuk" class="pesan"></p>
            </section>

            <section>
              <h2>Katalog</h2>
              <input id="cari" placeholder="Cari judul buku" />
              <ul id="katalog"></ul>
            </section>

            <section class="keranjang">
              <h2>Keranjang</h2>
              <table><tbody id="isi-keranjang"></tbody></table>
              <label>Kode diskon <input id="kode-diskon" /></label>
              <div class="tombol" onclick="pesan()">Pesan sekarang</div>
              <p id="pesan-pesanan" class="pesan"></p>
            </section>

            <footer>Kedai Buku versi <span id="versi"></span></footer>

            <script>
              let token = sessionStorage.getItem('token');
              let buku = [];
              let keranjang = [];
              const rupiah = (angka) => 'Rp' + new Intl.NumberFormat('id-ID').format(angka);

              async function api(metode, alamat, isi) {
                const headers = { 'Content-Type': 'application/json' };
                if (token) headers.Authorization = \`Bearer \${token}\`;
                const res = await fetch(alamat, {
                  method: metode,
                  headers,
                  body: isi === undefined ? undefined : JSON.stringify(isi),
                });
                return { status: res.status, data: await res.json() };
              }

              function tampilkan(id, teks) {
                document.getElementById(id).textContent = teks;
              }

              function buat(tag, teks, kelas) {
                const elemen = document.createElement(tag);
                if (teks !== undefined) elemen.textContent = teks;
                if (kelas) elemen.className = kelas;
                return elemen;
              }

              document.getElementById('form-daftar').addEventListener('submit', async (event) => {
                event.preventDefault();
                const form = new FormData(event.target);
                const { status, data } = await api('POST', '/api/daftar', {
                  nama: form.get('nama'),
                  email: form.get('email'),
                  umur: Number(form.get('umur')),
                  password: form.get('password'),
                });
                tampilkan(
                  'pesan-daftar',
                  status === 201
                    ? \`Akun \${data.email} berhasil dibuat\`
                    : [data.error, ...(data.masalah ?? [])].join('. '),
                );
              });

              document.getElementById('form-masuk').addEventListener('submit', async (event) => {
                event.preventDefault();
                const form = new FormData(event.target);
                const { status, data } = await api('POST', '/api/masuk', {
                  email: form.get('email'),
                  password: form.get('password'),
                });
                if (status !== 200) return tampilkan('pesan-masuk', data.error);
                token = data.token;
                sessionStorage.setItem('token', token);
                tampilkan('pesan-masuk', \`Masuk sebagai \${data.nama}\`);
              });

              function renderKatalog() {
                const kata = document.getElementById('cari').value.toLowerCase();
                const daftar = buku
                  .filter((satu) => satu.judul.toLowerCase().includes(kata))
                  .map((satu) => {
                    const baris = buat('li', \`\${satu.judul}, \${rupiah(satu.harga)} \`);
                    if (satu.stok === 0) {
                      baris.append(buat('span', 'Stok habis', 'habis'));
                    } else {
                      const tombol = buat('button', 'Tambah');
                      tombol.addEventListener('click', () => tambah(satu));
                      baris.append(tombol);
                    }
                    return baris;
                  });
                document.getElementById('katalog').replaceChildren(...daftar);
              }

              function tambah(satu) {
                const ada = keranjang.find((baris) => baris.bukuId === satu.id);
                if (ada) ada.jumlah += 1;
                else keranjang.push({ bukuId: satu.id, judul: satu.judul, harga: satu.harga, jumlah: 1 });
                renderKeranjang();
              }

              function hapus(bukuId) {
                keranjang = keranjang.filter((baris) => baris.buku.id !== bukuId);
                renderKeranjang();
              }

              function renderKeranjang() {
                const baris = keranjang.map((item) => {
                  const tr = buat('tr');
                  const jumlah = buat('input');
                  jumlah.type = 'number';
                  jumlah.min = '1';
                  jumlah.max = '10';
                  jumlah.value = String(item.jumlah);
                  jumlah.addEventListener('change', () => (item.jumlah = Number(jumlah.value)));
                  const tombolHapus = buat('button', 'Hapus');
                  tombolHapus.addEventListener('click', () => hapus(item.bukuId));
                  const kolom = [buat('td', item.judul), buat('td'), buat('td', rupiah(item.harga)), buat('td')];
                  kolom[1].append(jumlah);
                  kolom[3].append(tombolHapus);
                  tr.append(...kolom);
                  return tr;
                });
                document.getElementById('isi-keranjang').replaceChildren(...baris);
              }

              async function pesan() {
                if (!token) return tampilkan('pesan-pesanan', 'Masuk dulu sebelum memesan');
                if (keranjang.length === 0) return tampilkan('pesan-pesanan', 'Keranjang masih kosong');
                if (keranjang.some((item) => item.jumlah < 1 || item.jumlah > 10)) {
                  return tampilkan('pesan-pesanan', 'Jumlah tiap buku harus 1 sampai 10');
                }
                const { status, data } = await api('POST', '/api/pesanan', {
                  item: keranjang.map(({ bukuId, jumlah }) => ({ bukuId, jumlah })),
                  kodeDiskon: document.getElementById('kode-diskon').value.trim(),
                });
                if (status !== 201) return tampilkan('pesan-pesanan', data.error);
                tampilkan(
                  'pesan-pesanan',
                  \`Pesanan #\${data.id} dibuat. Subtotal \${rupiah(data.subtotal)}, potongan \` +
                    \`\${rupiah(data.potongan)}, ongkir \${rupiah(data.ongkir)}, total \${rupiah(data.total)}\`,
                );
                keranjang = [];
                renderKeranjang();
                muat();
              }

              async function muat() {
                buku = (await api('GET', '/api/buku')).data;
                renderKatalog();
                tampilkan('versi', (await api('GET', '/api/versi')).data.versi);
              }

              document.getElementById('cari').addEventListener('input', renderKatalog);
              muat();
            </script>
          </body>
        </html>
        `,
        { filename: 'halaman.html' },
      ),
      code(
        'js',
        `
        // Menjalankan satu query SQL ke database Kedai Buku dalam mode baca saja.
        // Contoh: node periksa.mjs "SELECT id, judul, stok FROM buku"
        import { DatabaseSync } from 'node:sqlite';

        const query = process.argv[2];
        if (!query) {
          console.error('Tulis query-nya, misalnya: node periksa.mjs "SELECT * FROM buku"');
          process.exit(1);
        }

        const db = new DatabaseSync('kedai.db', { readOnly: true });
        const baris = db.prepare(query).all();
        if (baris.length === 0) {
          console.log('(tidak ada baris)');
          process.exit(0);
        }

        const kolom = Object.keys(baris[0]);
        const lebar = kolom.map((nama) =>
          Math.max(nama.length, ...baris.map((satu) => String(satu[nama]).length)),
        );
        const susun = (nilai) => nilai.map((isi, i) => String(isi).padEnd(lebar[i])).join(' | ');

        console.log(susun(kolom));
        console.log(lebar.map((n) => '-'.repeat(n)).join('-+-'));
        for (const satu of baris) console.log(susun(kolom.map((nama) => satu[nama])));
        console.log(\`(\${baris.length} baris)\`);
        `,
        { filename: 'periksa.mjs' },
      ),
      p(
        '`kedai.mjs` adalah server, yaitu program yang menerima permintaan dan menyimpan data. `halaman.html` adalah halaman web yang kamu buka di browser. `periksa.mjs` adalah alat kecil untuk membaca isi database, dan dipakai di sub-bab 3.6.',
      ),

      h2('Menjalankan dan menghentikan'),
      steps(
        {
          title: 'Masuk ke folder kedai-buku',
          body: 'Di terminal, pindah ke folder tempat ketiga file disimpan, misalnya `cd ~/kedai-buku`. Jalankan `ls` untuk memastikan ketiga file terlihat.',
        },
        {
          title: 'Nyalakan server',
          body: 'Jalankan `node kedai.mjs`. Terminal akan mencetak alamatnya dan tidak kembali ke prompt selama server menyala.',
        },
        {
          title: 'Buka halamannya',
          body: 'Buka `http://localhost:3000` di browser. Untuk perintah `curl`, buka terminal kedua, karena terminal pertama sedang dipakai server.',
        },
        {
          title: 'Hentikan dengan Ctrl+C',
          body: 'Tekan Ctrl+C di terminal pertama. Data tetap tersimpan di `kedai.db` dan masih ada saat server dinyalakan lagi.',
        },
        {
          title: 'Kembalikan ke keadaan awal bila perlu',
          body: 'Jalankan `node kedai.mjs --ulang`. Seluruh pesanan dan akun baru hilang, dan data contoh dibuat ulang.',
        },
      ),
      code(
        'bash',
        `
        $ node kedai.mjs
        Kedai Buku 1.4.2 jalan di http://localhost:3000
        $ ls
        halaman.html
        kedai.db
        kedai.mjs
        periksa.mjs
        `,
        {
          caption:
            '`ls` dijalankan di terminal kedua. File kedai.db muncul begitu server pertama kali dinyalakan.',
        },
      ),

      h2('Data awal'),
      p(
        'Setiap kali Kedai Buku dinyalakan dengan database baru, isinya selalu sama. Data inilah yang dipakai di seluruh kategori, sehingga hasil yang kamu dapat bisa dicocokkan dengan materi.',
      ),
      table(
        ['Akun', 'Email', 'Password', 'Umur'],
        [
          ['Ayu', '`ayu@contoh.id`', '`rahasia123`', '24'],
          ['Budi', '`budi@contoh.id`', '`budi12345`', '31'],
        ],
      ),
      table(
        ['Id', 'Judul', 'Harga', 'Stok'],
        [
          ['1', 'Belajar SQL dari Nol', 'Rp85.000', '5'],
          ['2', 'Dasar Pengujian Perangkat Lunak', 'Rp120.000', '3'],
          ['3', 'Kumpulan Cerpen Senja', 'Rp45.000', '10'],
          ['4', 'Atlas Nusantara', 'Rp150.000', '2'],
          ['5', 'Resep Masakan Rumahan', 'Rp60.000', '0'],
        ],
      ),
      p(
        'Selain itu ada satu pesanan nomor 1 milik Budi, berisi dua Belajar SQL dari Nol dan berstatus dibayar. Pesanan ini sengaja ada sejak awal, dan perannya akan terlihat di sub-bab 3.5.',
      ),

      h2('Memastikan environment siap'),
      p(
        'Sebelum menguji apa pun, jalankan smoke test kecil dari sub-bab 1.6. Kalau salah satu gagal, perbaiki environment-nya dulu, jangan mulai menguji.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.4.2"}
        $ node periksa.mjs "SELECT id, judul, stok FROM buku"
        id | judul                           | stok
        ---+---------------------------------+-----
        1  | Belajar SQL dari Nol            | 5
        2  | Dasar Pengujian Perangkat Lunak | 3
        3  | Kumpulan Cerpen Senja           | 10
        4  | Atlas Nusantara                 | 2
        5  | Resep Masakan Rumahan           | 0
        (5 baris)
        `,
      ),

      h2('Rangkuman'),
      ul(
        'Sebelum menguji, ketahui di environment mana aplikasinya berjalan, versi berapa, dan dengan data apa.',
        'Jangan menguji hal yang mengubah data di production.',
        'Kedai Buku cukup tiga file dan Node, tanpa memasang apa pun lagi, dan sudah diuji di Node 22, 24, dan 26.',
        'Jalankan dari dalam folder kedai-buku, hentikan dengan Ctrl+C, dan kembalikan ke keadaan awal dengan `--ulang`.',
        'Data awalnya selalu sama, sehingga hasilmu bisa dicocokkan dengan materi.',
        'Jalankan smoke test sebelum mulai menguji, supaya masalah environment tidak dikira bug aplikasi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Saat materi ini disusun, Kedai Buku pernah dijalankan dari folder yang salah, yaitu dari folder rumah dengan perintah `node kedai-buku/kedai.mjs`. Hasilnya membingungkan, dan justru karena itu layak dipelajari.',
      ),
      code(
        'bash',
        `
        $ node kedai-buku/kedai.mjs
        Kedai Buku 1.4.2 jalan di http://localhost:3000
        `,
        { caption: 'Dijalankan dari folder `/home/ayu`, bukan dari `/home/ayu/kedai-buku`.' },
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.4.2"}
        $ curl -sS http://localhost:3000/
        curl: (52) Empty reply from server
        $ curl -sS http://localhost:3000/api/versi
        curl: (7) Failed to connect to localhost port 3000 after 0 ms: Couldn't connect to server
        `,
        { caption: 'Dijalankan di terminal kedua.' },
      ),
      p(
        'Permintaan pertama berhasil, sehingga sekilas semuanya tampak baik. Permintaan kedua, membuka halaman utama, tidak mendapat jawaban sama sekali. Permintaan ketiga, alamat yang sama persis dengan yang pertama dan tadi berhasil, kini gagal tersambung. Servernya sudah mati. Terminal server menjelaskan kenapa.',
      ),
      code(
        'text',
        `
        Kedai Buku 1.4.2 jalan di http://localhost:3000
        node:_http_server:411
            throw new ERR_HTTP_HEADERS_SENT('write');
                  ^

        Error [ERR_HTTP_HEADERS_SENT]: Cannot write headers after they are sent to the client
            at ServerResponse.writeHead (node:_http_server:411:11)
            at kirim (file:///home/ayu/kedai-buku/kedai.mjs:70:7)
            at Server.<anonymous> (file:///home/ayu/kedai-buku/kedai.mjs:222:5)
            at Server.emit (node:events:509:20)
            at parserOnIncoming (node:_http_server:1383:12)
            at HTTPParser.parserOnHeadersComplete (node:_http_common:125:17) {
          code: 'ERR_HTTP_HEADERS_SENT'
        }

        Node.js v26.5.0
        `,
      ),
      p(
        'Ada dua masalah yang bertumpuk di sini. Masalah pertama milik tester. Kedai Buku mencari `halaman.html` dan `kedai.db` di folder tempat perintah dijalankan, bukan di folder tempat `kedai.mjs` berada. Dari folder rumah, `halaman.html` tidak ditemukan, dan `kedai.db` baru justru dibuat di folder rumah. Perintah `ls` di folder rumah memperlihatkannya.',
      ),
      code(
        'bash',
        `
        $ ls
        kedai-buku
        kedai.db
        `,
      ),
      p(
        'Masalah kedua milik aplikasi, dan ini bug sungguhan yang tidak sengaja ditanam. Ketika `halaman.html` tidak ditemukan, server mencoba membalas dengan pesan error 500. Tetapi ia sudah terlanjur mengirim awal balasan dengan kode 200 sebelum membaca file itu, sehingga balasan kedua ditolak oleh Node, dan penolakan itu tidak ditangani di mana pun. Akibatnya satu permintaan halaman mematikan server untuk semua orang. Aplikasi yang sehat seharusnya cukup membalas error untuk permintaan itu saja, lalu tetap melayani permintaan berikutnya.',
      ),
      p(
        'Pelajaran untuk tester ada dua. Pertama, kesalahan environment bisa memicu bug aplikasi yang sungguhan, jadi jangan buru-buru membuang temuan dengan alasan "itu salah setup". Kedua, catat urutan permintaan dengan teliti. Seandainya Rina hanya mencoba permintaan ketiga, ia akan melaporkan "server tidak bisa dihubungi" tanpa tahu bahwa permintaan sebelumnyalah yang mematikannya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Empat pesan berikut paling mungkin kamu temui saat menyiapkan Kedai Buku. Semuanya dihasilkan dengan benar-benar melakukan kesalahannya.',
      ),
      code(
        'text',
        `
        Error: unable to open database file
          code: 'ERR_SQLITE_ERROR',
          errcode: 14,
        Error: listen EADDRINUSE: address already in use :::3000
        curl: (52) Empty reply from server
        Error [ERR_HTTP_HEADERS_SENT]: Cannot write headers after they are sent to the client
        `,
      ),
      p(
        'Pesan pertama muncul kalau `periksa.mjs` dijalankan sebelum `kedai.mjs` pernah dinyalakan. File `kedai.db` belum ada, dan karena `periksa.mjs` membukanya dalam mode baca saja, ia tidak boleh membuat file baru. Pesan kedua muncul kalau `node kedai.mjs` dijalankan dua kali, misalnya karena server di terminal lain lupa dihentikan. Port 3000 sudah dipakai, persis seperti yang dibahas di bab Lingkungan Kerja. Dua pesan terakhir adalah rangkaian bug di studi kasus tadi.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`unable to open database file`',
            '`kedai.db` belum ada, atau `periksa.mjs` dijalankan di folder lain',
            'Nyalakan `node kedai.mjs` sekali, dan jalankan `periksa.mjs` dari folder kedai-buku',
          ],
          [
            '`EADDRINUSE` di port 3000',
            'Server Kedai Buku lain masih menyala',
            'Hentikan yang lama dengan Ctrl+C, atau jalankan di port lain dengan `PORT=3001 node kedai.mjs`',
          ],
          [
            '`curl: (52) Empty reply from server`',
            'Server menerima permintaan tetapi mati sebelum sempat membalas',
            'Baca terminal server. Untuk Kedai Buku, jalankan dari dalam folder kedai-buku',
          ],
          [
            '`ERR_HTTP_HEADERS_SENT`',
            'Server mencoba membalas dua kali untuk satu permintaan',
            'Laporkan sebagai bug. Satu permintaan yang gagal tidak boleh mematikan seluruh server',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Hampir semua kesalahan menyiapkan environment berakar pada satu hal, yaitu tidak memeriksa keadaan sebelum mulai menguji.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan server dari folder mana saja',
            'Path-nya sudah ditulis lengkap',
            'Kedai Buku mencari file relatif dari folder kerja, dan server mati saat halaman dibuka',
          ],
          [
            'Langsung menguji tanpa smoke test',
            'Servernya sudah menyala',
            'Masalah environment dilaporkan sebagai bug aplikasi',
          ],
          [
            'Tidak pernah memakai `--ulang`',
            'Datanya masih bisa dipakai',
            'Data sisa membuat test lulus atau gagal dengan alasan yang salah',
          ],
          [
            'Menguji di production karena di sana datanya lengkap',
            'Lebih mirip kenyataan',
            'Pesanan uji, stok yang berubah, dan email palsu mengganggu pembeli sungguhan',
          ],
          [
            'Tidak mencatat versi aplikasi',
            'Hanya ada satu versi',
            'Hasil hari ini tidak bisa dibandingkan dengan hasil setelah perbaikan',
          ],
        ],
      ),
      p(
        'Baris pertama terjadi sungguhan saat materi ini disusun, dan studi kasus di atas adalah hasilnya. Kebiasaan sederhana mencegahnya, yaitu jalankan `pwd` dan `ls` sebelum menyalakan server, lalu pastikan ketiga file Kedai Buku terlihat.',
      ),
      callout(
        'tip',
        'Tiga pemeriksaan sebelum setiap sesi uji',
        'Pastikan `curl -s http://localhost:3000/api/versi` membalas versi yang kamu harapkan, pastikan datanya dalam keadaan yang kamu harapkan dengan `periksa.mjs`, dan catat keduanya di catatan sesi. Satu menit ini menyelamatkan berjam-jam menebak penyebab hasil yang aneh.',
      ),

      references(
        {
          label: 'SQLite',
          href: 'https://nodejs.org/api/sqlite.html',
          source: 'Node.js Docs',
          note: 'Modul `node:sqlite` yang dipakai Kedai Buku, termasuk pilihan `readOnly` di `periksa.mjs`',
        },
        {
          label: 'HTTP',
          href: 'https://nodejs.org/api/http.html',
          source: 'Node.js Docs',
          note: 'Server bawaan Node yang dipakai Kedai Buku, termasuk `writeHead` yang memicu error di studi kasus',
        },
        {
          label: 'test environment',
          href: 'https://glossary.istqb.org/en_US/term/test-environment',
          source: 'ISTQB Glossary',
        },
      ),
    ],
  ),
  written(
    'devtools-untuk-tester',
    'DevTools untuk Tester',
    12,
    'Empat panel DevTools yang paling sering dipakai tester untuk melihat apa yang sebenarnya terjadi di balik halaman.',
    [
      p(
        'Seorang pembeli Kedai Buku menulis keluhan. "Saya menghapus Kumpulan Cerpen Senja dari keranjang, lalu memesan. Ternyata buku itu tetap tertagih." Rina mencoba di browsernya. Ia menambahkan buku itu, menekan Hapus, dan tidak terjadi apa-apa. Tidak ada pesan, tidak ada tulisan merah, barisnya tetap di keranjang. Dari layar, kelihatannya pembeli itu hanya lupa menekan Hapus.',
      ),
      p(
        'Halaman web hanya menampilkan sebagian kecil dari apa yang sebenarnya terjadi. Error JavaScript, permintaan ke server, data yang dikirim, dan data yang disimpan browser semuanya tersembunyi di balik tampilan. Setiap browser modern menyediakan alat untuk melihat bagian tersembunyi itu, dan di Chrome alat itu bernama DevTools. Bagi tester, DevTools adalah perbedaan antara "tombolnya tidak bekerja" dan laporan yang langsung menunjuk penyebabnya.',
      ),

      terms(
        {
          term: 'DevTools',
          meaning:
            'Singkatan dari *Developer Tools*, kumpulan alat yang sudah ada di dalam browser Chrome, Edge, dan Chromium, dibaca "dev-tuls". Walau namanya untuk developer, tester memakainya sama seringnya. Firefox dan Safari punya alat serupa dengan nama dan tata letak yang sedikit berbeda.',
        },
        {
          term: 'Console',
          meaning:
            'Panel DevTools yang menampilkan pesan dari halaman, termasuk error JavaScript dan permintaan jaringan yang gagal, dibaca "konsol". Dokumentasi Chrome menyebut empat level pesan, yaitu Verbose, Info, Warning, dan Error. Level yang ditampilkan bisa diatur lewat menu Log Levels.',
        },
        {
          term: 'Network',
          meaning:
            'Panel yang mencatat setiap permintaan browser ke server beserta jawabannya, dibaca "netwerk". Untuk setiap permintaan kamu bisa melihat alamat, kode status, data yang dikirim di tab Payload, dan balasan server di tab Response.',
        },
        {
          term: 'Elements',
          meaning:
            'Panel yang menampilkan HTML halaman yang sedang berjalan, dibaca "elemen". Berguna untuk melihat atribut yang tidak terlihat di layar, misalnya batas `min="17"` pada kolom umur.',
        },
        {
          term: 'Application dan Session storage',
          meaning:
            'Panel Application menampilkan data yang disimpan browser untuk sebuah situs. Session storage adalah salah satu tempat penyimpanannya. Menurut MDN, isinya bertahan selama tab terbuka, tetap ada saat halaman dimuat ulang, dan hilang saat tab ditutup. Kedai Buku menyimpan kode login di sana.',
        },
        {
          term: 'Uncaught error',
          meaning:
            'Error JavaScript yang tidak ditangani oleh kode mana pun, sehingga menghentikan proses yang sedang berjalan, dibaca "ankot eror". Di Console, pesannya diawali kata `Uncaught`. Bagi pengguna, akibatnya biasanya tombol yang tampak tidak melakukan apa-apa.',
        },
        {
          term: 'payload',
          meaning:
            'Data yang dikirim bersama sebuah permintaan, dibaca "peilod". Contohnya `{"item":[{"bukuId":3,"jumlah":1}],"kodeDiskon":""}` saat memesan. Membandingkan payload dengan apa yang terlihat di layar adalah salah satu cara tercepat menemukan bug tampilan.',
        },
        {
          term: 'favicon',
          meaning:
            'Ikon kecil yang tampil di tab browser, dibaca "fav-ikon". Browser memintanya otomatis dari alamat `/favicon.ico`. Kedai Buku tidak punya ikon, sehingga permintaan itu selalu gagal dengan kode 404 dan tercatat di Console.',
        },
      ),

      h2('Membuka DevTools'),
      p(
        'Buka halaman Kedai Buku di Chrome, lalu pakai salah satu pintasan berikut. Pintasan ini diambil dari dokumentasi resmi Chrome DevTools.',
      ),
      table(
        ['Panel yang dibuka', 'Windows dan Linux', 'macOS'],
        [
          ['Elements', 'Ctrl+Shift+C', 'Cmd+Option+C'],
          ['Console', 'Ctrl+Shift+J', 'Cmd+Option+J'],
          ['Panel terakhir yang dipakai', 'F12 atau Ctrl+Shift+I', 'Cmd+Option+I'],
        ],
      ),
      p(
        'Cara tanpa pintasan juga ada, yaitu klik kanan di bagian mana pun halaman lalu pilih Inspect. DevTools muncul di sisi atau bawah jendela. Panelnya berupa tab di bagian atas, dan sub-bab ini memakai empat di antaranya.',
      ),

      h2('Console, tempat error JavaScript muncul'),
      p(
        'Begitu halaman Kedai Buku dimuat, Console sudah berisi beberapa pesan. Berikut yang tercatat di Chromium 153 saat materi ini disusun.',
      ),
      code(
        'text',
        `
        [DOM] Input elements should have autocomplete attributes (suggested: "current-password"): (More info: https://goo.gl/9p2vKq)
        Failed to load resource: the server responded with a status of 404 (Not Found)
        `,
      ),
      p(
        'Pesan pertama berlevel Verbose, berupa saran dari Chrome supaya kolom password diberi atribut `autocomplete`. Itu saran perbaikan, bukan error. Kalau pesan ini tidak terlihat di Console-mu, nyalakan level Verbose lewat menu Log Levels. Pesan kedua berlevel Error dan berasal dari permintaan `/favicon.ico`. Dokumentasi Chrome menyebut browser mencatat pesan jaringan seperti 404 di Console secara bawaan.',
      ),
      p(
        'Sekarang tambahkan Kumpulan Cerpen Senja ke keranjang, lalu tekan Hapus. Satu pesan baru muncul.',
      ),
      code(
        'text',
        `
        Uncaught TypeError: Cannot read properties of undefined (reading 'id')
            at http://localhost:3000/:144:60
            at Array.filter (<anonymous>)
            at hapus (http://localhost:3000/:144:31)
            at HTMLButtonElement.<anonymous> (http://localhost:3000/:158:55)
        `,
      ),
      p(
        'Baris pertama berkata kode mencoba membaca `id` dari sesuatu yang tidak ada. Baris-baris di bawahnya adalah stack trace, yaitu jalur panggilan yang menuju error itu, dibaca dari bawah ke atas. Tombol diklik di baris 158, yang memanggil fungsi `hapus`, dan error terjadi di baris 144 kolom 60. Di DevTools, alamat di setiap baris bisa diklik untuk melompat ke kode sumbernya.',
      ),
      callout(
        'tip',
        'Nyalakan Preserve log',
        'Console dan Network menghapus isinya setiap kali halaman berpindah. Kalau error terjadi tepat sebelum halaman berganti, ia hilang sebelum sempat dibaca. Centang Preserve log di pengaturan Console dan di panel Network supaya catatannya bertahan.',
      ),

      h2('Network, percakapan browser dengan server'),
      p(
        'Panel Network mencatat setiap permintaan. Filter `Fetch/XHR` menyembunyikan file gambar dan gaya, sehingga yang tersisa hanya permintaan data, yang paling sering menarik bagi tester. Berikut yang tercatat saat halaman dimuat, Ayu login, lalu memesan.',
      ),
      table(
        ['Metode', 'Alamat', 'Status', 'Kapan'],
        [
          ['GET', '`/`', '200', 'Memuat halaman'],
          ['GET', '`/api/buku`', '200', 'Mengambil katalog'],
          ['GET', '`/favicon.ico`', '404', 'Browser meminta ikon secara otomatis'],
          ['GET', '`/api/versi`', '200', 'Mengambil nomor versi untuk kaki halaman'],
          ['POST', '`/api/masuk`', '200', 'Ayu login'],
          ['POST', '`/api/pesanan`', '201', 'Ayu menekan Pesan sekarang'],
          ['GET', '`/api/buku`', '200', 'Katalog dimuat ulang sesudah pesanan'],
        ],
      ),
      p(
        'Klik satu baris untuk melihat rinciannya. Tab Payload menampilkan data yang dikirim, dan tab Response menampilkan balasan server. Untuk login, isinya seperti ini.',
      ),
      code(
        'text',
        `
        Payload   {"email":"ayu@contoh.id","password":"rahasia123"}
        Response  {"token":"(32 karakter acak)","nama":"Ayu"}
        `,
        {
          caption:
            'Token disingkat di materi ini. Di DevTools-mu isinya 32 karakter acak yang berbeda setiap login.',
        },
      ),
      p(
        'Perhatikan password tampil apa adanya di Payload. Itu bukan bug. DevTools menampilkan apa yang dikirim browser milikmu sendiri, dan di environment sungguhan koneksinya memakai HTTPS sehingga isinya terenkripsi di jalan. Tetapi ini pengingat penting. Tangkapan layar DevTools yang kamu lampirkan di laporan bug bisa memuat password dan token, jadi periksa dulu sebelum membagikannya.',
      ),

      h2('Elements, isi halaman yang tidak terlihat'),
      p(
        'Panel Elements memperlihatkan HTML yang sedang berjalan. Klik kanan kolom Umur di form pendaftaran lalu pilih Inspect, dan baris HTML-nya langsung tersorot.',
      ),
      code(
        'html',
        `
        <input name="umur" type="number" required="" min="17" max="100">
        `,
      ),
      p(
        'Atribut `min="17"` dan `max="100"` membuat browser menolak angka di luar rentang itu sebelum form dikirim. Kolom jumlah di keranjang punya atribut serupa, `min="1"` dan `max="10"`. Pemeriksaan seperti ini terjadi di browser pembeli, dan sub-bab 3.3 membahas kenapa itu sama sekali tidak cukup.',
      ),

      h2('Application, data yang disimpan browser'),
      p(
        'Buka panel Application, lalu di sisi kiri pilih Session storage dan alamat `http://localhost:3000`. Setelah Ayu login, isinya satu baris.',
      ),
      code(
        'text',
        `
        Key     Value
        token   (32 karakter acak)
        `,
      ),
      p(
        'Token inilah yang membuat Kedai Buku tahu siapa yang sedang login. Setiap permintaan pesanan mengirimnya ke server. Menghapus baris ini sama dengan logout, dan menutup tab juga menghapusnya, sesuai perilaku Session storage yang dijelaskan MDN. Bagi tester, panel ini berguna untuk menguji keadaan seperti "apa yang terjadi kalau token kedaluwarsa atau dihapus di tengah jalan" tanpa harus menunggu.',
      ),

      h2('Rangkuman'),
      ul(
        'DevTools memperlihatkan hal yang tersembunyi di balik halaman, dan dibuka dengan F12, Ctrl+Shift+I, atau Cmd+Option+I.',
        'Console menampilkan error JavaScript lengkap dengan stack trace yang menunjuk baris kodenya.',
        'Network mencatat setiap permintaan, dengan tab Payload untuk data yang dikirim dan Response untuk balasan server.',
        'Elements memperlihatkan atribut yang tidak terlihat di layar, seperti batas angka di sebuah kolom.',
        'Application menampilkan data simpanan browser seperti token login di Session storage.',
        'Tidak setiap baris merah adalah bug fitur, dan tangkapan layar DevTools bisa memuat data rahasia.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke keluhan pembeli di awal sub-bab. Rina mengulang langkahnya dengan DevTools terbuka. Begitu Hapus ditekan, Console menampilkan `Uncaught TypeError` tadi, dan baris Kumpulan Cerpen Senja tetap di keranjang. Fungsi `hapus` gagal sebelum sempat menghapus apa pun dan sebelum sempat menampilkan apa pun, sehingga dari layar tombolnya tampak tidak bereaksi.',
      ),
      p(
        'Lalu ia menekan Pesan sekarang, seperti yang dilakukan pembeli. Tab Network memperlihatkan permintaan pesanan beserta payload-nya.',
      ),
      code(
        'text',
        `
        POST /api/pesanan  201
        Payload   {"item":[{"bukuId":3,"jumlah":1}],"kodeDiskon":""}
        Response  {"id":2,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        `,
      ),
      p(
        'Buku nomor 3, Kumpulan Cerpen Senja, tetap ikut terpesan dengan total Rp60.000. Keluhan pembeli terbukti, dan penyebabnya jelas. Bukan pembeli yang lupa, melainkan tombol Hapus yang gagal diam-diam. Laporan Rina memuat tiga hal yang hanya bisa didapat dari DevTools, yaitu pesan error lengkap dengan nomor barisnya, payload pesanan yang membuktikan buku yang dihapus tetap terkirim, dan catatan bahwa tidak ada pesan apa pun di layar.',
      ),

      h2('Saat error-nya muncul'),
      p('Console Kedai Buku memuat tiga jenis pesan, dan hanya satu yang bug fitur.'),
      code(
        'text',
        `
        [DOM] Input elements should have autocomplete attributes (suggested: "current-password")
        Failed to load resource: the server responded with a status of 404 (Not Found)
        Uncaught TypeError: Cannot read properties of undefined (reading 'id')
        `,
      ),
      p(
        'Pesan pertama adalah saran Chrome. Atribut `autocomplete` membantu pengelola password mengisi kolom dengan benar, sehingga layak dicatat sebagai saran perbaikan berprioritas rendah. Pesan kedua adalah favicon yang tidak ada. Pembeli melihatnya sebagai ikon kosong di tab browser, sehingga juga perbaikan kecil, bukan alasan menahan rilis. Pesan ketiga adalah bug yang membuat pembeli membayar buku yang sudah ia hapus.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Input elements should have autocomplete attributes`',
            'Kolom password tidak punya atribut `autocomplete`',
            'Saran perbaikan berprioritas rendah',
          ],
          [
            '`Failed to load resource` untuk `/favicon.ico`',
            'Kedai Buku tidak menyediakan ikon situs',
            'Perbaikan kecil, catat tetapi jangan dicampur dengan bug fitur',
          ],
          [
            '`Uncaught TypeError` saat Hapus',
            'Fungsi hapus membaca data keranjang dengan bentuk yang salah, lalu berhenti',
            'Laporkan sebagai bug, lampirkan stack trace dan payload pesanan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan memakai DevTools kebanyakan berupa tidak membukanya sama sekali, atau membacanya tanpa memilah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji tanpa membuka Console',
            'Yang penting tampilannya',
            'Bug Hapus tidak terlihat sama sekali dari layar',
          ],
          [
            'Melaporkan setiap baris merah sebagai bug penting',
            'Ada tulisan error',
            'Favicon yang hilang ikut dilaporkan sejajar dengan bug yang membuat pembeli membayar lebih',
          ],
          [
            'Hanya melampirkan tangkapan layar halaman',
            'Gambar lebih mudah dipahami',
            'Developer tetap harus mereproduksi sendiri untuk tahu penyebabnya',
          ],
          [
            'Membagikan tangkapan layar tab Network atau Application',
            'Itu bukti yang lengkap',
            'Password dan token ikut terbagi',
          ],
          [
            'Tidak menyalakan Preserve log',
            'Pengaturan bawaan pasti sudah tepat',
            'Error sebelum perpindahan halaman hilang sebelum sempat dibaca',
          ],
        ],
      ),
      p(
        'Baris pertama adalah alasan sub-bab ini ada. Bug Hapus di Kedai Buku tidak memberi tanda apa pun di layar. Tester yang tidak membuka Console akan menyimpulkan seperti kesimpulan awal Rina, bahwa pembeli lupa menekan tombol, lalu menutup keluhan itu sebagai bukan bug.',
      ),
      callout(
        'tip',
        'Biasakan DevTools selalu terbuka',
        'Saat menguji halaman web, buka DevTools sebelum mulai dan biarkan Console terlihat. Error yang muncul di tengah langkah langsung terlihat saat terjadi, sehingga kamu tahu persis klik mana yang memicunya.',
      ),

      references(
        {
          label: 'Open Chrome DevTools',
          href: 'https://developer.chrome.com/docs/devtools/open',
          source: 'Chrome for Developers',
          note: 'Sumber pintasan keyboard di sub-bab ini',
        },
        {
          label: 'Console features reference',
          href: 'https://developer.chrome.com/docs/devtools/console/reference',
          source: 'Chrome for Developers',
          note: 'Empat level pesan, Log Levels, dan Preserve log',
        },
        {
          label: 'Network features reference',
          href: 'https://developer.chrome.com/docs/devtools/network/reference',
          source: 'Chrome for Developers',
          note: 'Tab Payload, Response, Preserve log, dan Disable cache',
        },
        {
          label: 'View and edit session storage',
          href: 'https://developer.chrome.com/docs/devtools/storage/sessionstorage',
          source: 'Chrome for Developers',
        },
        {
          label: 'Window: sessionStorage property',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage',
          source: 'MDN',
          note: 'Kapan isi Session storage bertahan dan kapan hilang',
        },
      ),
    ],
  ),
  written(
    'validasi-form-bukan-pengaman',
    'Validasi di Form Bukan Pengaman',
    11,
    'Kenapa pemeriksaan di browser hanya membantu pengguna, dan bagaimana tester membuktikan pemeriksaan yang sama ada di server.',
    [
      p(
        'Developer Kedai Buku yakin kolom jumlah di keranjang sudah aman. Ia memasang batas `min="1"` dan `max="10"`, lalu menambahkan pemeriksaan JavaScript yang menolak pesanan dengan jumlah di luar rentang itu. Ia sudah mencobanya sendiri. Ketik nol, tekan Pesan sekarang, dan halaman menolak dengan pesan yang jelas. "Sudah dites, tidak mungkin ada pesanan dengan jumlah nol," katanya.',
      ),
      p(
        'Kalimat itu benar untuk satu hal, yaitu orang yang memesan lewat halaman web itu. Tetapi server Kedai Buku tidak hanya bisa diajak bicara lewat halaman web. Siapa pun bisa mengirim permintaan langsung ke alamat `/api/pesanan` dengan `curl`, aplikasi ponsel yang ditulis tim lain, atau sekadar kode yang diketik di Console browser. Permintaan seperti itu tidak pernah melewati form, sehingga tidak pernah diperiksa oleh batas di form.',
      ),
      p(
        'Sub-bab ini membuktikan kalimat tadi pada Kedai Buku, lalu mengajarkan kebiasaan yang mencegah bug jenis ini lolos, yaitu menguji setiap aturan di form sekali lagi langsung di server.',
      ),

      terms(
        {
          term: 'client-side validation',
          meaning:
            'Pemeriksaan data yang terjadi di browser pengguna sebelum data dikirim, dibaca "klaien said validesyen". Contohnya atribut `min="17"` di kolom umur atau fungsi JavaScript yang menolak jumlah nol. Tujuannya kenyamanan pengguna, yaitu memberi tahu kesalahan seketika tanpa menunggu server.',
        },
        {
          term: 'server-side validation',
          meaning:
            'Pemeriksaan data yang terjadi di server setelah data diterima, dibaca "server said validesyen". Inilah satu-satunya pemeriksaan yang tidak bisa dilewati pengguna, karena server dikendalikan pemilik aplikasi, bukan pengguna. Di Kedai Buku, pemeriksaan ini ada di fungsi `daftar` dan `buatPesanan` di `kedai.mjs`.',
        },
        {
          term: 'constraint validation',
          meaning:
            'Fitur bawaan HTML yang memeriksa isi form berdasarkan atribut seperti `required`, `min`, `max`, `minlength`, dan `type="email"`. Browser menolak mengirim form dan menampilkan pesan bawaannya sendiri. Teks pesannya ditentukan browser, sehingga bisa berbeda antar browser dan bahasa.',
        },
        {
          term: 'trust boundary',
          meaning:
            'Garis tempat data berpindah dari pihak yang tidak bisa dikendalikan ke pihak yang bisa dikendalikan, dibaca "trast baundari". Antara browser pengguna dan server adalah trust boundary yang paling umum. Data yang melewati garis ini wajib diperiksa ulang di sisi yang bisa dikendalikan. Dibahas tuntas di [bab Batas Aplikasi Web](/kelas/keamanan-fullstack/batas-aplikasi-web) pada jalur Fullstack.',
        },
        {
          term: 'bypass',
          meaning:
            'Melewati sebuah pemeriksaan tanpa memenuhinya, dibaca "baipas". Mengirim permintaan langsung ke server dengan `curl` adalah cara bypass yang paling sederhana untuk validasi di form. Tester melakukannya bukan untuk merusak, melainkan untuk membuktikan apakah server ikut memeriksa.',
        },
        {
          term: 'API langsung',
          meaning:
            'Alamat server yang menerima data, seperti `POST /api/pesanan`, dipanggil tanpa lewat halaman web. Halaman web Kedai Buku sendiri juga hanya memanggil alamat-alamat ini. Bedanya, halaman web memeriksa datanya dulu, sedangkan pemanggil lain tidak harus.',
        },
      ),

      h2('Dua tempat validasi'),
      p('Validasi bisa terjadi di dua tempat, dan keduanya punya tugas yang berbeda.'),
      table(
        ['', 'Di browser', 'Di server'],
        [
          ['Dikendalikan oleh', 'Pengguna dan browsernya', 'Pemilik aplikasi'],
          ['Bisa dilewati?', 'Ya, dengan mudah', 'Tidak, selama kodenya benar'],
          [
            'Tujuan utama',
            'Kenyamanan, pesan kesalahan seketika',
            'Melindungi data dan aturan bisnis',
          ],
          [
            'Contoh di Kedai Buku',
            '`min="1"` dan pemeriksaan di fungsi `pesan()`',
            'Pemeriksaan di fungsi `buatPesanan`',
          ],
        ],
      ),
      p(
        'MDN merumuskannya dengan tegas. Validasi di sisi klien tidak boleh dianggap sebagai pengaman yang lengkap, aplikasi harus selalu memvalidasi data di server, karena validasi di sisi klien terlalu mudah dilewati. Bagi tester, kalimat itu berubah menjadi kebiasaan kerja. Setiap aturan yang terlihat di form adalah petunjuk tentang aturan yang **harus** ada juga di server, dan harus dibuktikan.',
      ),

      h2('Yang dilakukan form Kedai Buku'),
      p(
        'Pertama, lihat apa yang dilakukan form saat diisi dengan benar-benar mengisinya. Di form pendaftaran, umur 16 ditolak browser sebelum dikirim. Di keranjang, jumlah nol dan minus dua ditolak fungsi `pesan()`. Tab Network membuktikan bahwa ketiganya tidak pernah sampai ke server.',
      ),
      code(
        'text',
        `
        umur 16 lewat form -> pesan browser: "Value must be greater than or equal to 17." | permintaan terkirim: 0
        jumlah 0 lewat halaman -> "Jumlah tiap buku harus 1 sampai 10" | permintaan pesanan terkirim: 0
        jumlah -2 lewat halaman -> "Jumlah tiap buku harus 1 sampai 10" | permintaan pesanan terkirim: 0
        `,
        {
          caption:
            'Dicatat di Chromium 153. Pesan pertama dibuat browser, dua pesan berikutnya dibuat JavaScript Kedai Buku.',
        },
      ),
      p(
        'Sejauh ini developer benar. Pembeli yang memakai halaman web tidak bisa memesan nol buku atau minus dua buku. Pertanyaannya sekarang, apakah server juga menolak kalau permintaan yang sama datang dari jalan lain?',
      ),

      h2('Melewati form'),
      p(
        'Rina mengirim permintaan yang sama langsung ke server dengan `curl`. Pertama untuk pendaftaran umur 16.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/daftar -H 'Content-Type: application/json' -d '{"nama":"Tari","email":"tari@contoh.id","umur":16,"password":"rahasia123"}'
        {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        `,
      ),
      p(
        'Server menolak. Aturan umur ada di dua tempat, dan itu benar. Lalu untuk pesanan, dengan jumlah nol, minus dua, dan sebelas.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":3,"jumlah":0}]}'
        {"id":2,"subtotal":0,"potongan":0,"ongkir":15000,"total":15000,"status":"dibuat"}
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":3,"jumlah":-2}]}'
        {"id":3,"subtotal":-90000,"potongan":0,"ongkir":15000,"total":-75000,"status":"dibuat"}
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":3,"jumlah":11}]}'
        {"error":"Jumlah tiap buku harus 1 sampai 10"}
        `,
      ),
      p(
        'Jumlah sebelas ditolak, sehingga batas atas ada di server. Jumlah nol dan minus dua diterima. Batas bawah hanya ada di browser. Ini persis jenis bug yang disebut silabus ISTQB di sub-bab 2.3, yaitu batas yang terlupa sama sekali, dan ia tidak akan pernah ditemukan oleh tester yang hanya menguji lewat halaman web.',
      ),

      h2('Cara menguji validasi dengan benar'),
      steps(
        {
          title: 'Kumpulkan aturan di form',
          body: 'Lihat atribut di panel Elements, coba isian yang salah, dan catat setiap aturan yang ditegakkan halaman.',
        },
        {
          title: 'Cocokkan dengan requirement',
          body: 'Setiap aturan form seharusnya berasal dari requirement. Aturan jumlah berasal dari R3.1.',
        },
        {
          title: 'Kirim pelanggaran yang sama langsung ke server',
          body: 'Pakai `curl` atau alat API lain. Kirim tepat satu pelanggaran per permintaan, seperti satu partisi invalid per test case di sub-bab 2.2.',
        },
        {
          title: 'Periksa balasan dan datanya',
          body: 'Server harus menolak dengan kode 4xx. Kalau diterima, periksa juga akibatnya di database, karena di situlah kerugiannya terlihat.',
        },
      ),

      h2('Rangkuman'),
      ul(
        'Validasi di browser membantu pengguna, validasi di server melindungi data. Hanya yang kedua tidak bisa dilewati.',
        'Server bisa dihubungi tanpa halaman web, sehingga aturan di form tidak melindungi apa pun dari pemanggil lain.',
        'Setiap aturan yang terlihat di form adalah petunjuk aturan yang wajib ada di server, dan harus dibuktikan.',
        'Uji setiap aturan form sekali lagi dengan mengirim pelanggarannya langsung ke server.',
        'Kalau server menerima data yang salah, periksa akibatnya di database.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah pesanan minus dua diterima, Rina memeriksa database untuk melihat akibatnya. Stok Kumpulan Cerpen Senja sebelum percobaan adalah 10.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE id = 3"
        id | judul                 | stok
        ---+-----------------------+-----
        3  | Kumpulan Cerpen Senja | 12
        (1 baris)
        $ node periksa.mjs "SELECT id, subtotal, ongkir, total FROM pesanan"
        id | subtotal | ongkir | total
        ---+----------+--------+-------
        1  | 170000   | 0      | 153000
        2  | 0        | 15000  | 15000
        3  | -90000   | 15000  | -75000
        (3 baris)
        `,
      ),
      p(
        'Stok bertambah dua buku yang tidak pernah ada di gudang. Kalau tidak ada yang memeriksa, toko kelak menerima pesanan untuk dua buku itu dan tidak bisa mengirimnya. Pesanan nomor 3 bernilai minus Rp75.000. Tergantung bagaimana sistem keuangan membaca angka itu, pesanan ini bisa tercatat sebagai uang yang harus dikembalikan ke pembeli. Pesanan nomor 2 meminta pembeli membayar ongkir Rp15.000 untuk nol buku.',
      ),
      p(
        'Rina melaporkan ketiganya sebagai satu bug terhadap R3.1, karena akar masalahnya satu, yaitu server tidak memeriksa batas bawah jumlah. Di laporannya ia menyertakan satu kalimat yang mencegah perdebatan, yaitu "halaman web memang menolak jumlah ini, tetapi server menerimanya kalau dikirim langsung, lihat perintah `curl` berikut". Kalimat itu menjawab sanggahan "di halaman kan sudah ditolak" sebelum sempat diucapkan.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Sub-bab ini mempertemukan tiga sumber pesan untuk aturan yang mirip, dan membedakan sumbernya adalah kuncinya.',
      ),
      code(
        'text',
        `
        Value must be greater than or equal to 17.
        Jumlah tiap buku harus 1 sampai 10
        {"error":"Jumlah tiap buku harus 1 sampai 10"}
        `,
      ),
      p(
        'Pesan pertama dibuat browser dari atribut `min="17"`, dan teksnya bergantung pada browser, bukan pada Kedai Buku. Pesan kedua dibuat JavaScript halaman, dan hanya muncul di layar tanpa permintaan apa pun ke server. Pesan ketiga berbentuk JSON dan datang dari server. Kalimat pesan kedua dan ketiga sama persis, padahal yang satu mudah dilewati dan yang lain tidak. Pesan yang sama tidak berarti pemeriksaan yang sama, sehingga selalu periksa dari mana sebuah pesan berasal.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Value must be greater than or equal to 17.`',
            'Constraint validation browser dari atribut `min`',
            'Bukan bug. Pastikan aturan yang sama ada di server',
          ],
          [
            '`Jumlah tiap buku harus 1 sampai 10` di layar',
            'Pemeriksaan JavaScript di halaman',
            'Bukan bug. Kirim pelanggaran yang sama langsung ke server',
          ],
          [
            'Pesanan jumlah 0 atau -2 diterima dengan status 201',
            'Server hanya memeriksa batas atas jumlah',
            'Laporkan sebagai bug terhadap R3.1, sertakan akibatnya pada stok',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan di sub-bab ini hampir selalu berupa mempercayai apa yang terlihat di layar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap aturan sudah aman karena form menolaknya',
            'Pembeli tidak bisa memasukkan angka itu',
            'Server menerima jumlah minus dari siapa pun yang mengirimnya langsung',
          ],
          [
            'Hanya menguji lewat halaman web',
            'Itu cara pengguna memakai aplikasi',
            'Bug yang paling merugikan justru hanya terlihat lewat API',
          ],
          [
            'Menyimpulkan dari kalimat pesan yang sama',
            'Pesannya identik',
            'Pesan di layar dan pesan dari server bisa sama kalimatnya tetapi berbeda kekuatannya',
          ],
          [
            'Berhenti setelah server menerima data yang salah',
            'Bug-nya sudah terbukti',
            'Akibat di database, seperti stok yang bertambah, adalah alasan bug ini penting',
          ],
          [
            'Menganggap tester tidak boleh memakai curl karena itu bukan cara pengguna',
            'Tester mewakili pengguna',
            'Tester juga mewakili setiap pemanggil yang mungkin, termasuk yang berniat buruk',
          ],
        ],
      ),
      p(
        'Baris terakhir patut ditegaskan. Di sub-bab 1.1, salah satu tujuan testing adalah menurunkan risiko mutu yang buruk sampai ke pengguna. Risiko itu tidak hanya datang dari pembeli yang mengeklik tombol, tetapi juga dari siapa pun yang tahu alamat API-nya.',
      ),
      callout(
        'tip',
        'Satu aturan, dua test',
        'Setiap kali menulis test case untuk aturan yang ditegakkan form, tulis pasangannya yang mengirim pelanggaran yang sama langsung ke server. Test pertama memeriksa kenyamanan pengguna, test kedua memeriksa perlindungan data.',
      ),

      references(
        {
          label: 'Client-side form validation',
          href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
          source: 'MDN',
          note: 'Sumber kalimat bahwa validasi di sisi klien bukan pengaman yang lengkap',
        },
        {
          label: 'HTML attribute: min',
          href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/min',
          source: 'MDN',
        },
        {
          label: 'Input Validation Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
          source: 'OWASP Cheat Sheet Series',
          note: 'Bagian Common Pitfalls menegaskan validasi di server tetap wajib walau browser sudah memeriksa kolom yang sama',
        },
      ),
    ],
  ),
  written(
    'http-untuk-tester',
    'HTTP yang Perlu Dikuasai Tester',
    14,
    'Bagian HTTP yang paling sering dibaca tester, dari metode dan header sampai arti setiap kode status yang dibalas Kedai Buku.',
    [
      p(
        'Dua tester menguji form pendaftaran yang sama. Yang pertama melapor, "pendaftaran gagal kalau datanya rusak." Yang kedua melapor, "data rusak dibalas kode 500, padahal kesalahannya ada di data kiriman, seharusnya 400, dan balasannya membocorkan stack trace beserta lokasi file di server." Keduanya melihat kejadian yang sama. Hanya laporan kedua yang bisa langsung dikerjakan developer, dan hanya laporan kedua yang menangkap masalah keamanannya.',
      ),
      p(
        'Perbedaannya ada pada kemampuan membaca HTTP. HTTP adalah bahasa yang dipakai browser dan server untuk bercakap-cakap, dan setiap percakapan yang kamu lihat di tab Network maupun lewat `curl` ditulis dalam bahasa ini. Kamu tidak perlu menguasai seluruh HTTP. Sub-bab ini hanya membahas bagian yang paling sering dibaca tester, dan semua contohnya adalah balasan sungguhan dari Kedai Buku.',
      ),

      terms(
        {
          term: 'HTTP',
          meaning:
            'Singkatan dari *Hypertext Transfer Protocol*, aturan percakapan antara browser atau program lain dengan server web, dibaca huruf per huruf "ha-te-te-pe". Setiap percakapan terdiri dari satu request yang dikirim klien dan satu response yang dibalas server. Definisi resminya ada di RFC 9110.',
        },
        {
          term: 'request dan response',
          meaning:
            'Request adalah permintaan yang dikirim ke server, berisi metode, alamat, header, dan kadang body. Response adalah balasan server, berisi kode status, header, dan body. Di tab Network, keduanya terlihat untuk setiap baris permintaan.',
        },
        {
          term: 'method (metode)',
          meaning:
            'Kata di awal request yang menyebut jenis tindakannya. `GET` untuk mengambil data, `POST` untuk mengirim data baru, `PATCH` untuk mengubah sebagian data, dan `DELETE` untuk menghapus. Kedai Buku memakai `GET`, `POST`, dan `PATCH`.',
        },
        {
          term: 'header',
          meaning:
            'Baris-baris keterangan tambahan di request maupun response, berbentuk nama dan nilai, misalnya `Content-Type: application/json`. Header memberi tahu hal seperti jenis data di body, kapan balasan dibuat, dan identitas login lewat `Authorization`.',
        },
        {
          term: 'body',
          meaning:
            'Isi utama sebuah request atau response, dibaca "bodi". Di Kedai Buku, body request pendaftaran berisi data akun dalam format JSON, dan body response berisi hasilnya, misalnya `{"id":3,"nama":"Wati","email":"wati@contoh.id"}`.',
        },
        {
          term: 'status code (kode status)',
          meaning:
            'Angka tiga digit di baris pertama response yang meringkas hasilnya. Digit pertamanya menyebut golongan. 2xx berarti berhasil, 4xx berarti kesalahan ada di pihak pengirim, dan 5xx berarti kesalahan ada di server. Tester membaca angka ini sebelum membaca apa pun yang lain.',
        },
        {
          term: 'JSON',
          meaning:
            'Singkatan dari *JavaScript Object Notation*, format teks untuk menulis data berstruktur, dibaca "jei-son". Contohnya `{"versi":"1.4.2"}`. Hampir semua API modern, termasuk Kedai Buku, memakai JSON untuk body request dan response.',
        },
        {
          term: 'RFC',
          meaning:
            'Singkatan dari *Request for Comments*, nama seri dokumen standar internet, dibaca huruf per huruf. RFC 9110 adalah dokumen yang mendefinisikan arti metode dan kode status HTTP. Kalau tester dan developer berdebat arti sebuah kode status, RFC inilah yang menjadi rujukan bersama.',
        },
      ),

      h2('Request, apa yang dikirim'),
      p(
        'Opsi `-v` membuat `curl` memperlihatkan request yang ia kirim. Baris yang diawali tanda lebih besar adalah request, baris yang diawali tanda lebih kecil adalah response, dan baris berkurung kurawal adalah catatan `curl` tentang jumlah data yang diterima.',
      ),
      code(
        'bash',
        `
        $ curl -v http://localhost:3000/api/versi
        > GET /api/versi HTTP/1.1
        > Host: localhost:3000
        > User-Agent: curl/8.5.0
        > Accept: */*
        >
        < HTTP/1.1 200 OK
        < Content-Type: application/json; charset=utf-8
        < Date: Fri, 09 Oct 2026 14:06:10 GMT
        < Connection: keep-alive
        < Keep-Alive: timeout=5
        < Transfer-Encoding: chunked
        <
        { [17 bytes data]
        {"versi":"1.4.2"}
        `,
      ),
      p(
        'Baris pertama request adalah inti percakapannya, yaitu metode `GET`, alamat `/api/versi`, dan versi protokol `HTTP/1.1`. Sisanya header. `Host` menyebut server yang dituju, `User-Agent` menyebut program pengirimnya, dan `Accept` menyebut jenis balasan yang bisa diterima. Request ini tidak punya body, karena `GET` hanya mengambil data.',
      ),

      h2('Response, apa yang dibalas'),
      p(
        'Opsi `-i` membuat `curl` menampilkan response lengkap, yaitu kode status, header, lalu body, tanpa rincian request.',
      ),
      code(
        'bash',
        `
        $ curl -i -X POST http://localhost:3000/api/daftar -H 'Content-Type: application/json' -d '{"nama":"Wati","email":"wati@contoh.id","umur":30,"password":"rahasia123"}'
        HTTP/1.1 201 Created
        Content-Type: application/json; charset=utf-8
        Date: Fri, 09 Oct 2026 14:06:10 GMT
        Connection: keep-alive
        Keep-Alive: timeout=5
        Transfer-Encoding: chunked

        {"id":3,"nama":"Wati","email":"wati@contoh.id"}
        `,
      ),
      p(
        'Baris pertama berisi kode status 201 beserta teks pendeknya, Created. Header `Content-Type` memberi tahu bahwa body berformat JSON. Baris kosong memisahkan header dari body. Bagi tester, urutan membacanya selalu sama. Kode status dulu untuk tahu hasil umumnya, lalu body untuk rinciannya, dan header kalau ada yang janggal.',
      ),

      h2('Kode status yang dipakai Kedai Buku'),
      p(
        'Setiap kode di tabel berikut didapat dengan benar-benar memancingnya. Arti resminya dirangkum dari RFC 9110.',
      ),
      table(
        ['Kode', 'Arti menurut RFC 9110', 'Kapan Kedai Buku membalasnya'],
        [
          [
            '200 OK',
            'Permintaan berhasil',
            'Mengambil versi, katalog, atau mengubah status pesanan',
          ],
          ['201 Created', 'Berhasil dan sesuatu yang baru dibuat', 'Akun atau pesanan baru dibuat'],
          [
            '401 Unauthorized',
            'Tidak ada bukti identitas yang sah',
            'Meminta data pesanan tanpa login',
          ],
          [
            '404 Not Found',
            'Yang diminta tidak ditemukan',
            'Alamat tidak dikenal, atau pesanan tidak ada',
          ],
          [
            '409 Conflict',
            'Bertentangan dengan keadaan data saat ini',
            'Email sudah terdaftar, stok tidak cukup, atau status tidak bisa berpindah',
          ],
          [
            '422 Unprocessable Content',
            'Formatnya benar, tetapi isinya tidak bisa diproses',
            'Umur, nama, password, atau jumlah tidak sesuai aturan',
          ],
          [
            '500 Internal Server Error',
            'Server mengalami keadaan tak terduga',
            'Data kiriman bukan JSON yang utuh',
          ],
        ],
      ),
      p(
        'Perhatikan baris 422. RFC 9110 menamainya *Unprocessable Content*, sedangkan Node menuliskannya *Unprocessable Entity*, nama dari dokumen yang lebih lama. Angkanya sama dan artinya sama, jadi ini bukan bug. Kalau kamu melihat dua nama berbeda untuk angka yang sama di berbagai alat, sekarang kamu tahu sebabnya.',
      ),
      code(
        'text',
        `
        HTTP/1.1 409 Conflict
        {"error":"Email sudah terdaftar"}

        HTTP/1.1 422 Unprocessable Entity
        {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}

        HTTP/1.1 401 Unauthorized
        {"error":"Perlu masuk dulu"}
        `,
        { caption: 'Header di antara baris status dan body tidak ditampilkan supaya ringkas.' },
      ),

      h2('Kode yang salah golongan'),
      p(
        'Kode status bukan hanya soal berhasil atau gagal, tetapi juga soal **siapa** yang salah. Golongan 4xx berkata pengirimnya yang salah dan bisa memperbaiki permintaannya. Golongan 5xx berkata servernya yang bermasalah. Memakai golongan yang keliru menyesatkan siapa pun yang membaca, termasuk sistem pemantauan yang membangunkan developer tengah malam setiap kali angka 5xx naik.',
      ),
      p(
        'Menurut RFC 9110, kode 400 Bad Request dipakai ketika server tidak bisa memproses permintaan karena sesuatu yang dianggap kesalahan klien, misalnya sintaks permintaan yang rusak. JSON yang terpotong adalah contoh persisnya. Kedai Buku membalasnya dengan 500, sehingga kesalahan klien tercatat sebagai kesalahan server.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap percakapan HTTP terdiri dari request dan response, masing-masing dengan header dan body.',
        'Baris pertama request berisi metode dan alamat. Baris pertama response berisi kode status.',
        '`curl -v` memperlihatkan request, `curl -i` memperlihatkan response lengkap beserta header.',
        'Kode 2xx berarti berhasil, 4xx berarti kesalahan pengirim, 5xx berarti kesalahan server. Golongan yang keliru adalah temuan tersendiri.',
        'RFC 9110 adalah rujukan bersama arti setiap kode status, termasuk kenapa 422 punya dua nama.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina sengaja mengirim JSON yang terpotong ke alamat pendaftaran, salah satu serangan dari daftar di sub-bab 2.6.',
      ),
      code(
        'bash',
        `
        $ curl -i -X POST http://localhost:3000/api/daftar -H 'Content-Type: application/json' -d '{"nama":"Rusak",'
        HTTP/1.1 500 Internal Server Error
        Content-Type: application/json; charset=utf-8
        Date: Fri, 09 Oct 2026 14:06:10 GMT
        Connection: keep-alive
        Keep-Alive: timeout=5
        Transfer-Encoding: chunked

        {"error":"Terjadi kesalahan di server","detail":"SyntaxError: Expected double-quoted property name in JSON at position 16 (line 1 column 17)\\n    at JSON.parse (<anonymous>)\\n    at bacaJson (file:///home/ayu/kedai-buku/kedai.mjs:77:34)\\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)\\n    at async Server.<anonymous> (file:///home/ayu/kedai-buku/kedai.mjs:205:57)"}
        `,
      ),
      p(
        'Satu balasan memuat dua temuan berbeda. Yang pertama soal golongan. Kesalahannya ada di data kiriman, sehingga balasan yang tepat adalah 400, bukan 500. Yang kedua soal keamanan, dan ini lebih serius. Kolom `detail` membocorkan stack trace, nama fungsi di dalam server, dan lokasi lengkap file di komputer server. Informasi seperti ini membantu orang yang ingin menyerang aplikasi memahami bagian dalamnya. Pesan error untuk klien seharusnya umum, dan rinciannya cukup dicatat di log server.',
      ),
      p(
        'Rina menulisnya sebagai dua laporan terpisah, karena keduanya bisa diperbaiki terpisah dan tingkat keparahannya berbeda. Ia juga mencatat dua temuan kecil yang didapat dari membaca header, dibahas di bagian berikutnya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Selain dua temuan di studi kasus, membaca response dengan teliti memperlihatkan dua penyimpangan kecil dari RFC 9110.',
      ),
      code(
        'bash',
        `
        $ curl -i -X DELETE http://localhost:3000/api/buku
        HTTP/1.1 404 Not Found
        Content-Type: application/json; charset=utf-8
        Date: Fri, 09 Oct 2026 14:06:10 GMT
        Connection: keep-alive
        Keep-Alive: timeout=5
        Transfer-Encoding: chunked

        {"error":"Rute tidak ditemukan"}
        `,
      ),
      p(
        'Alamat `/api/buku` jelas ada, karena `GET` ke alamat yang sama berhasil. Yang tidak didukung hanya metodenya. RFC 9110 punya kode khusus untuk itu, yaitu 405 Method Not Allowed, lengkap dengan kewajiban mengirim header `Allow` yang menyebut metode yang didukung. Kedai Buku membalas 404, seolah-olah alamatnya tidak ada. Penyimpangan kedua ada di balasan 401 untuk permintaan tanpa login. RFC 9110 mewajibkan balasan 401 membawa header `WWW-Authenticate`, dan header itu tidak ada di balasan Kedai Buku.',
      ),
      p(
        'Keduanya tidak melanggar requirement Kedai Buku dan tidak merugikan pembeli, sehingga dicatat sebagai temuan berprioritas rendah. Menyebutkannya tetap berguna, karena alat dan pustaka lain kadang bergantung pada perilaku yang ditetapkan RFC.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`500 Internal Server Error` untuk JSON terpotong',
            'Error membaca JSON tidak ditangani sebagai kesalahan klien',
            'Laporkan sebagai bug. Balas 400 dengan pesan umum',
          ],
          [
            'Kolom `detail` berisi stack trace dan path file',
            'Rincian error dikirim ke klien, bukan dicatat di log server',
            'Laporkan sebagai bug keamanan terpisah',
          ],
          [
            '`404 Not Found` untuk `DELETE /api/buku`',
            'Server tidak membedakan alamat yang tidak ada dari metode yang tidak didukung',
            'Temuan berprioritas rendah. RFC 9110 menetapkan 405 dengan header `Allow`',
          ],
          [
            '`401 Unauthorized` tanpa header `WWW-Authenticate`',
            'Balasan 401 dibuat seperti balasan JSON biasa',
            'Temuan berprioritas rendah, catat tanpa menahan rilis',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca HTTP biasanya berupa membaca terlalu sedikit, atau membaca hanya body tanpa kode statusnya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya membaca body, tidak melihat kode status',
            'Pesannya sudah jelas',
            'Body bisa menulis sukses dengan kode 500, atau error dengan kode 200. Kode status yang dibaca mesin',
          ],
          [
            'Menganggap semua kegagalan sama',
            'Toh sama-sama gagal',
            'Kesalahan klien yang dibalas 500 menyesatkan pemantauan server',
          ],
          [
            'Memakai `curl` tanpa `-i`',
            'Body-nya sudah terlihat',
            'Kode status dan header tidak terlihat, padahal dua temuan di sub-bab ini ada di sana',
          ],
          [
            'Melaporkan nama status yang berbeda sebagai bug',
            'Namanya tidak sama dengan dokumentasi',
            'Unprocessable Entity dan Unprocessable Content adalah kode 422 yang sama',
          ],
          [
            'Mengabaikan isi pesan error yang terlalu lengkap',
            'Pesan lengkap kan membantu',
            'Stack trace dan path file di balasan adalah kebocoran informasi',
          ],
        ],
      ),
      p(
        'Baris kelima sering terlewat oleh tester baru, karena pesan error yang rinci terasa seperti bantuan. Bantuan itu memang berguna, tetapi untuk developer yang membaca log server, bukan untuk siapa pun di internet yang mengirim permintaan rusak. Pembahasan lengkapnya ada di [bab Data, Rahasia, dan Jejak](/kelas/keamanan-fullstack/data-rahasia-jejak) pada jalur Fullstack.',
      ),
      callout(
        'tip',
        'Biasakan curl -i',
        'Tambahkan `-i` setiap kali memakai `curl` untuk menguji. Dua karakter itu membuat kode status dan header selalu terlihat, dan banyak temuan penting, seperti golongan kode yang salah atau header yang hilang, hanya terlihat di sana.',
      ),

      references(
        {
          label: 'RFC 9110, HTTP Semantics, Status Codes',
          href: 'https://www.rfc-editor.org/rfc/rfc9110.html#name-status-codes',
          source: 'IETF',
          note: 'Arti resmi setiap kode status, termasuk 400, 405, dan 422 Unprocessable Content',
        },
        {
          label: 'HTTP response status codes',
          href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
          source: 'MDN',
          note: 'Penjelasan kode status yang lebih ramah pemula',
        },
        {
          label: 'curl man page',
          href: 'https://curl.se/docs/manpage.html',
          source: 'curl',
          note: 'Arti opsi `-i`, `-v`, `-X`, `-H`, dan `-d`',
        },
        {
          label: 'Error Handling Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html',
          source: 'OWASP Cheat Sheet Series',
          note: 'Kenapa rincian error tidak boleh dikirim ke klien',
        },
      ),
    ],
  ),
  written(
    'menguji-api-dengan-curl',
    'Menguji API dengan curl',
    12,
    'Login, membawa token di setiap permintaan, dan menguji aturan hak akses dengan dua akun yang berbeda.',
    [
      p(
        'Sub-bab 2.7 berakhir dengan satu celah di traceability matrix. Requirement R3.5, "pengguna hanya bisa melihat pesanannya sendiri", belum punya satu pun test case. Tidak ada form di halaman Kedai Buku untuk melihat pesanan orang lain, jadi tidak ada yang bisa dicoba dengan mengeklik. Aturan seperti ini hanya bisa diuji dengan berbicara langsung ke server.',
      ),
      p(
        'Kamu sudah memakai `curl` sejak Bab 1, tetapi selalu untuk permintaan yang tidak butuh login. Sub-bab ini melengkapinya, yaitu cara login lewat API, menyimpan token, membawanya di setiap permintaan, lalu memakai dua akun sekaligus untuk menguji apakah satu pengguna bisa menyentuh data milik pengguna lain. Jenis pengujian ini termasuk yang paling penting di aplikasi mana pun, dan paling sering terlewat.',
      ),

      terms(
        {
          term: 'API',
          meaning:
            'Singkatan dari *Application Programming Interface*, kumpulan alamat yang bisa dipanggil program lain untuk bercakap dengan sebuah aplikasi, dibaca "a-pe-i". API Kedai Buku adalah alamat seperti `/api/masuk` dan `/api/pesanan`. Halaman web Kedai Buku sendiri juga hanya salah satu pemakai API ini.',
        },
        {
          term: 'endpoint',
          meaning:
            'Satu alamat API beserta metodenya, dibaca "endpoin". `POST /api/pesanan` dan `GET /api/pesanan/1` adalah dua endpoint berbeda walau alamatnya mirip, karena yang satu membuat pesanan dan yang lain membaca pesanan.',
        },
        {
          term: 'token dan Bearer',
          meaning:
            'Token adalah kode yang diberikan server setelah login berhasil, sebagai bukti siapa yang sedang memanggil. Di Kedai Buku bentuknya 32 karakter acak. Token dikirim di header `Authorization` dengan awalan kata `Bearer`, dibaca "berer", yang artinya pembawa. Siapa pun yang membawa token itu dianggap sebagai pemiliknya, sehingga token harus dijaga seperti password.',
        },
        {
          term: 'authentication dan authorization',
          meaning:
            'Dua pertanyaan berbeda yang sering tertukar. Authentication, dibaca "otentikeisyen", menjawab "kamu siapa", dan dibuktikan dengan login. Authorization, dibaca "otorisasi", menjawab "kamu boleh melakukan apa", dan diperiksa di setiap permintaan. Kedai Buku bisa tahu bahwa yang memanggil adalah Ayu, lalu tetap salah membiarkan Ayu membaca data yang bukan miliknya.',
        },
        {
          term: 'IDOR',
          meaning:
            'Singkatan dari *Insecure Direct Object Reference*, dibaca huruf per huruf atau "ai-dor". Menurut OWASP, IDOR terjadi saat penyerang bisa membaca atau mengubah sebuah objek hanya dengan mengganti nomor pengenalnya di alamat atau parameter, karena pemeriksaan hak akses untuk objek itu tidak ada. Mengganti `/api/pesanan/2` menjadi `/api/pesanan/1` adalah contoh paling sederhananya.',
        },
        {
          term: 'shell variable',
          meaning:
            'Nama yang menyimpan sebuah nilai di terminal selama sesi itu, misalnya `TOKEN=2615df...`. Setelah itu `$TOKEN` di perintah mana pun diganti dengan isinya. Variabel ini hilang begitu jendela terminal ditutup, dan hanya berlaku di terminal tempat ia dibuat.',
        },
        {
          term: 'negative authorization test',
          meaning:
            'Test yang memastikan pengguna yang **tidak** berhak benar-benar ditolak, bukan sekadar tidak melihat tombolnya. Contohnya Ayu mencoba membaca pesanan milik Budi. Test seperti ini wajib memakai minimal dua akun, karena dengan satu akun kamu hanya bisa membuktikan bahwa pemilik bisa mengakses miliknya sendiri.',
        },
      ),

      h2('Opsi curl yang dipakai'),
      p(
        'Seluruh opsi berikut sudah muncul di sub-bab sebelumnya. Tabel ini mengumpulkannya di satu tempat.',
      ),
      table(
        ['Opsi', 'Artinya', 'Contoh'],
        [
          [
            '`-s`',
            'Diam, tidak menampilkan progress meter',
            '`curl -s http://localhost:3000/api/versi`',
          ],
          ['`-S`', 'Tetap tampilkan pesan error walau memakai `-s`', '`curl -sS ...`'],
          ['`-i`', 'Tampilkan kode status dan header response', '`curl -i ...`'],
          ['`-X`', 'Pilih metode', '`-X POST`, `-X PATCH`'],
          ['`-H`', 'Tambahkan satu header', "`-H 'Content-Type: application/json'`"],
          ['`-d`', 'Kirim body', '`-d \'{"status":"dibayar"}\'`'],
          [
            '`-o /dev/null`',
            'Buang body, berguna kalau hanya butuh kode status',
            'Dipakai bersama `-w`',
          ],
          ['`-w`', 'Cetak informasi tambahan setelah selesai', "`-w '%{http_code}'`"],
        ],
      ),
      p(
        'Kalau kamu lebih nyaman dengan tampilan grafis, alat seperti Postman, Bruno, atau Insomnia melakukan hal yang sama lewat jendela dan tombol. Konsepnya identik, yaitu metode, alamat, header, dan body. Kategori ini memakai `curl` karena perintahnya bisa ditulis persis di materi dan diulang siapa saja.',
      ),

      h2('Login dan menyimpan token'),
      p(
        'Langkah pertama adalah login lewat API. Body-nya berisi email dan password, sama dengan yang dikirim form Masuk.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/masuk -H 'Content-Type: application/json' -d '{"email":"ayu@contoh.id","password":"rahasia123"}'
        {"token":"2615dfe805fcbda3ac58fdd0122b26c6","nama":"Ayu"}
        $ TOKEN=2615dfe805fcbda3ac58fdd0122b26c6
        `,
        {
          caption:
            'Tokenmu akan berbeda karena dibuat acak setiap login. Salin token dari balasanmu sendiri, tanpa tanda kutip.',
        },
      ),
      p(
        'Baris kedua menyimpan token ke variabel bernama `TOKEN`. Mulai sekarang, setiap permintaan yang butuh login membawa header `Authorization: Bearer $TOKEN`. Perhatikan tanda kutip ganda di sekitar header itu. Di dalam tanda kutip ganda, terminal mengganti `$TOKEN` dengan isinya. Di dalam tanda kutip tunggal, `$TOKEN` dikirim apa adanya sebagai tulisan, dan server akan menolaknya.',
      ),

      h2('Positive test, pemilik membaca miliknya'),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":3,"jumlah":1}]}'
        {"id":2,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        $ curl -s http://localhost:3000/api/pesanan/2 -H "Authorization: Bearer $TOKEN"
        {"id":2,"pengguna_id":1,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat","item":[{"bukuId":3,"jumlah":1,"harga":45000}]}
        `,
      ),
      p(
        'Ayu membuat pesanan nomor 2, lalu membacanya kembali. Kolom `pengguna_id` bernilai 1, yaitu nomor akun Ayu. Positive test ini lulus, tetapi ia hanya membuktikan setengah dari R3.5. Ia membuktikan Ayu **bisa** melihat pesanannya sendiri, bukan bahwa Ayu **hanya** bisa melihat pesanannya sendiri.',
      ),

      h2('Negative test, membaca milik orang lain'),
      p('Untuk setengah yang lain, Rina menulis test case dari celah di sub-bab 2.7.'),
      table(
        ['ID', 'Langkah', 'Expected'],
        [
          [
            'TC-AKSES-01',
            'Dengan token Ayu, baca pesanan nomor 1 milik Budi',
            'Ditolak, tidak ada data Budi yang terlihat',
          ],
          [
            'TC-AKSES-02',
            'Dengan token Ayu, ubah status pesanan nomor 1 milik Budi',
            'Ditolak, status tidak berubah',
          ],
          [
            'TC-AKSES-03',
            'Dengan token Budi, baca pesanan nomor 2 milik Ayu',
            'Ditolak, tidak ada data Ayu yang terlihat',
          ],
          ['TC-AKSES-04', 'Dengan token palsu, baca pesanan nomor 1', 'Ditolak karena belum login'],
        ],
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/pesanan/1 -H "Authorization: Bearer $TOKEN"
        {"id":1,"pengguna_id":2,"subtotal":170000,"potongan":17000,"ongkir":0,"total":153000,"status":"dibayar","item":[{"bukuId":1,"jumlah":2,"harga":85000}]}
        $ curl -s -X PATCH http://localhost:3000/api/pesanan/1/status -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"status":"dibatalkan"}'
        {"error":"Pesanan tidak ditemukan"}
        $ curl -s http://localhost:3000/api/pesanan/1 -H "Authorization: Bearer tokenpalsu123"
        {"error":"Perlu masuk dulu"}
        `,
      ),
      p(
        'TC-AKSES-01 gagal. Dengan token Ayu, pesanan nomor 1 milik Budi terbaca lengkap, termasuk `pengguna_id` 2, total belanja, dan buku yang dibeli. TC-AKSES-02 lulus, karena mengubah status pesanan Budi ditolak. TC-AKSES-04 juga lulus. Rina lalu login sebagai Budi untuk TC-AKSES-03, dan hasilnya sama dengan TC-AKSES-01, yaitu Budi bisa membaca pesanan Ayu.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/pesanan/2 -H "Authorization: Bearer $TOKEN_BUDI"
        {"id":2,"pengguna_id":1,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat","item":[{"bukuId":3,"jumlah":1,"harga":45000}]}
        `,
        {
          caption:
            '`TOKEN_BUDI` dibuat dengan cara yang sama setelah login sebagai budi@contoh.id.',
        },
      ),

      h2('Rangkuman'),
      ul(
        'API bisa diuji langsung tanpa halaman web, dan beberapa aturan hanya bisa diuji dengan cara ini.',
        'Login lewat API menghasilkan token, yang lalu dibawa di header `Authorization: Bearer` di setiap permintaan.',
        'Authentication menjawab siapa yang memanggil, authorization menjawab apa yang boleh ia lakukan. Keduanya diuji terpisah.',
        'Aturan hak akses diuji dengan minimal dua akun, dan dengan negative test yang membuktikan pengguna yang tidak berhak benar-benar ditolak.',
        'Pemeriksaan hak akses harus ada di setiap endpoint. Ada di satu endpoint tidak menjamin ada di endpoint lain.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Temuan TC-AKSES-01 cocok persis dengan tiga bahan IDOR yang disebut OWASP. Ada objeknya, yaitu pesanan. Ada rujukannya, yaitu nomor pesanan di alamat. Dan ada pemeriksaan hak akses yang hilang. Yang membuatnya makin serius, nomor pesanan Kedai Buku berurutan. Rina membuktikannya dengan perulangan kecil memakai token Budi.',
      ),
      code(
        'bash',
        `
        $ for id in 1 2 3; do curl -s -o /dev/null -w "pesanan $id -> %{http_code}\\n" http://localhost:3000/api/pesanan/$id -H "Authorization: Bearer $TOKEN_BUDI"; done
        pesanan 1 -> 200
        pesanan 2 -> 200
        pesanan 3 -> 404
        `,
      ),
      p(
        'Dengan satu akun biasa dan perulangan sederhana, siapa pun bisa membaca seluruh pesanan di toko satu per satu sampai menemui 404, lalu tahu persis berapa pesanan yang pernah dibuat. Untuk toko sungguhan, itu berarti kebocoran data belanja seluruh pelanggan.',
      ),
      p(
        'Ada satu hal yang membuat Rina yakin bug ini bisa diperbaiki dengan cepat. TC-AKSES-02 lulus, artinya rute pengubah status sudah memeriksa kepemilikan dengan benar. Pemeriksaan yang sama hanya belum dipasang di rute pembaca pesanan. Di laporannya, ia menyebut kedua hasil berdampingan, sehingga developer langsung tahu bahwa pola yang benar sudah ada dan tinggal disalin ke rute yang lupa.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Tiga pesan di sub-bab ini terlihat mirip, tetapi masing-masing menceritakan hal yang berbeda.',
      ),
      code(
        'text',
        `
        {"error":"Perlu masuk dulu"}
        {"error":"Pesanan tidak ditemukan"}
        {"id":1,"pengguna_id":2,"subtotal":170000,...}
        `,
        {
          caption: 'Baris ketiga dipotong. Lengkapnya ada di bagian negative test di atas.',
        },
      ),
      p(
        '`Perlu masuk dulu` adalah penolakan authentication. Server tidak mengenali token yang dibawa, sehingga tidak tahu siapa yang memanggil. `Pesanan tidak ditemukan` untuk pesanan Budi yang diubah oleh Ayu adalah penolakan authorization yang sengaja disamarkan sebagai tidak ditemukan, perilaku baik yang sudah dibahas di sub-bab 1.8. Baris ketiga bukan pesan error sama sekali. Ia adalah balasan sukses, dan itulah bug-nya. Pada negative authorization test, balasan sukses adalah kegagalan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Perlu masuk dulu` padahal sudah login',
            'Token salah salin, kedaluwarsa, atau `$TOKEN` ditulis di dalam tanda kutip tunggal',
            'Login ulang, salin token tanpa tanda kutip, dan pakai tanda kutip ganda di header',
          ],
          [
            '`Pesanan tidak ditemukan` untuk pesanan milik orang lain',
            'Pemeriksaan kepemilikan bekerja dan sengaja tidak membocorkan keberadaan pesanan',
            'Bukan bug',
          ],
          [
            'Data pesanan orang lain terbaca dengan status 200',
            'Endpoint pembaca pesanan tidak memeriksa kepemilikan',
            'Laporkan sebagai bug keamanan terhadap R3.5, sertakan hasil TC-AKSES-02 sebagai pembanding',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menguji API paling sering terjadi karena hanya memakai satu akun.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji hak akses dengan satu akun saja',
            'Akunnya bisa membaca pesanannya',
            'Hanya membuktikan pemilik bisa membaca, bukan bahwa orang lain tidak bisa',
          ],
          [
            'Menyimpulkan semua endpoint aman karena satu endpoint menolak',
            'Pemeriksaannya terbukti ada',
            'Kedai Buku memeriksa di rute pengubah status tetapi tidak di rute pembaca',
          ],
          [
            'Menulis `$TOKEN` di dalam tanda kutip tunggal',
            'Tanda kutipnya sama-sama tanda kutip',
            'Server menerima tulisan `$TOKEN` dan menolak dengan `Perlu masuk dulu`',
          ],
          [
            'Menempelkan token sungguhan di laporan atau grup obrolan',
            'Itu hanya token uji',
            'Di staging atau production, token itu bisa dipakai siapa saja yang membacanya',
          ],
          [
            'Menganggap tidak ada bug karena tidak ada form untuk melihat pesanan orang lain',
            'Pengguna tidak bisa melakukannya lewat halaman',
            'Siapa pun bisa memanggil API langsung, persis seperti di sub-bab 3.3',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua adalah alasan bug ini lolos dari seluruh Bab 2. Teknik di Bab 2 berangkat dari masukan form, sehingga tidak pernah menghasilkan test dengan dua akun. Begitu traceability matrix memperlihatkan R3.5 kosong, test dengan dua akun langsung menemukannya.',
      ),
      callout(
        'tip',
        'Siapkan dua akun sejak awal',
        'Setiap kali menguji fitur yang menyimpan data milik pengguna, siapkan dua akun uji sebelum mulai. Untuk setiap data yang dibuat akun pertama, coba baca, ubah, dan hapus dengan akun kedua. Kebiasaan sederhana ini menangkap salah satu kerentanan yang paling sering ditemukan di aplikasi web.',
      ),

      references(
        {
          label: 'Insecure Direct Object Reference Prevention Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
          source: 'OWASP Cheat Sheet Series',
          note: 'Definisi IDOR dan tiga bahannya yang dipakai di studi kasus',
        },
        {
          label: 'curl tutorial',
          href: 'https://curl.se/docs/tutorial.html',
          source: 'curl',
          note: 'Tutorial resmi curl, termasuk mengirim header dan body',
        },
        {
          label: 'RFC 9110, Authorization',
          href: 'https://www.rfc-editor.org/rfc/rfc9110.html#name-authorization',
          source: 'IETF',
          note: 'Definisi resmi header Authorization',
        },
      ),
    ],
  ),
  written(
    'memeriksa-data-dengan-sql',
    'Memeriksa Data dengan SQL',
    13,
    'Membaca isi database untuk membuktikan apa yang benar-benar tersimpan, lalu menyusun query pemeriksa yang menemukan bekas bug.',
    [
      p(
        'Balasan server Kedai Buku untuk pesanan terakhirmu berkata `"status":"dibuat"` dan totalnya masuk akal. Halaman web menampilkan pesan sukses. Semua yang terlihat dari luar mengatakan pesanan itu baik-baik saja. Tetapi balasan dan halaman hanyalah cerita yang disampaikan aplikasi tentang dirinya sendiri. Yang benar-benar terjadi tersimpan di tempat lain, yaitu di database.',
      ),
      p(
        'Sub-bab 2.6 dan 3.3 sudah memperlihatkan dua bug yang paling merugikan justru baru terlihat di database, yaitu stok yang menjadi minus dan stok yang bertambah dari pesanan berjumlah negatif. Keduanya dibalas server dengan status sukses. Sub-bab ini mengajarkan cara membaca database sendiri dengan SQL, lalu menyusun query yang bisa dijalankan setelah setiap sesi uji untuk menemukan bekas bug semacam itu dalam hitungan detik.',
      ),
      p(
        'Kalau kamu sudah membaca [bab Database Relasional dan SQL Dasar](/kelas/backend-basic/database-sql-dasar) di jalur Fullstack, sebagian besar perintahnya sudah kamu kenal. Kalau belum, sub-bab ini cukup untuk keperluan tester, karena tester hampir selalu hanya membaca.',
      ),

      terms(
        {
          term: 'SQL',
          meaning:
            'Singkatan dari *Structured Query Language*, bahasa untuk meminta dan mengubah data di database relasional, dibaca "es-kyu-el" atau "sikuel". Kedai Buku memakai SQLite, tetapi perintah dasar di sub-bab ini ditulis sama di PostgreSQL dan MySQL.',
        },
        {
          term: 'query',
          meaning:
            'Satu perintah SQL, dibaca "kweri". Contohnya `SELECT id, judul, stok FROM buku`. Di Kedai Buku, query dijalankan lewat `node periksa.mjs "..."` dengan query di dalam tanda kutip ganda.',
        },
        {
          term: 'SELECT, FROM, WHERE, ORDER BY',
          meaning:
            'Empat bagian query membaca yang paling sering dipakai. `SELECT` memilih kolom yang ditampilkan, `FROM` memilih tabelnya, `WHERE` menyaring baris dengan syarat seperti `stok < 0`, dan `ORDER BY` mengurutkan hasilnya.',
        },
        {
          term: 'JOIN',
          meaning:
            'Menggabungkan baris dari dua tabel berdasarkan kolom yang berhubungan, dibaca "join". Tabel `pesanan` hanya menyimpan `pengguna_id`, misalnya angka 2. Dengan JOIN ke tabel `pengguna`, angka itu bisa ditampilkan sebagai nama Budi.',
        },
        {
          term: 'GROUP BY, HAVING, COUNT, SUM',
          meaning:
            '`GROUP BY` mengelompokkan baris yang nilainya sama. `COUNT` menghitung baris di tiap kelompok, `SUM` menjumlahkan sebuah kolom. `HAVING` menyaring kelompok, sama seperti `WHERE` menyaring baris. Gabungannya dipakai untuk pertanyaan seperti "email mana yang dipakai lebih dari satu akun".',
        },
        {
          term: 'data integrity check',
          meaning:
            'Query yang mencari data yang seharusnya mustahil ada kalau aplikasinya benar, dibaca "deita integriti cek". Contohnya stok minus atau item pesanan berjumlah nol. Kalau query seperti ini mengembalikan baris, ada bug yang meninggalkan bekasnya di database.',
        },
        {
          term: 'postcondition check',
          meaning:
            'Memeriksa keadaan setelah test dijalankan, sesuai bagian pascasyarat test case di sub-bab 2.1. Contohnya memastikan stok berkurang tepat sejumlah buku yang dipesan. Pemeriksaan ini hampir selalu dilakukan di database, karena di sanalah keadaan yang sebenarnya tersimpan.',
        },
      ),

      h2('Kenapa tester membaca database'),
      p(
        'Balasan server dibuat oleh kode yang sama dengan kode yang sedang diuji. Kalau kodenya keliru, balasannya bisa ikut keliru, atau benar tetapi menyembunyikan akibat sampingan. Database adalah saksi yang lebih jujur, karena ia hanya mencatat apa yang benar-benar terjadi.',
      ),
      table(
        ['Yang terlihat dari luar', 'Yang terlihat di database'],
        [
          [
            'Pesanan dua baris Atlas Nusantara diterima dengan status 201',
            'Stok Atlas Nusantara menjadi minus',
          ],
          [
            'Pesanan jumlah minus dua diterima dengan status 201',
            'Stok Kumpulan Cerpen Senja bertambah',
          ],
          ['Pendaftaran `AYU@contoh.id` berhasil', 'Dua akun untuk satu kotak masuk yang sama'],
        ],
      ),

      h2('Membaca satu tabel'),
      p(
        '`periksa.mjs` menerima satu query dan mencetak hasilnya sebagai tabel. Ia membuka database dalam mode baca saja, sehingga kamu tidak mungkin merusak data uji karena salah ketik.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, judul, stok FROM buku"
        id | judul                           | stok
        ---+---------------------------------+-----
        1  | Belajar SQL dari Nol            | 5
        2  | Dasar Pengujian Perangkat Lunak | 2
        3  | Kumpulan Cerpen Senja           | 11
        4  | Atlas Nusantara                 | -1
        5  | Resep Masakan Rumahan           | 0
        (5 baris)
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE stok < 0"
        id | judul           | stok
        ---+-----------------+-----
        4  | Atlas Nusantara | -1
        (1 baris)
        `,
        {
          caption:
            'Dijalankan setelah sesi uji yang memuat pesanan dua baris Atlas Nusantara dan pesanan jumlah minus dua.',
        },
      ),
      p(
        'Query pertama membaca seluruh tabel. Query kedua menambahkan `WHERE stok < 0` sehingga hanya baris yang mustahil yang tampil. Untuk lima buku, membaca semuanya dengan mata masih mudah. Untuk lima ribu buku, hanya query kedua yang masuk akal.',
      ),

      h2('Menggabungkan tabel'),
      p(
        'Tabel `pesanan` menyimpan nomor pemiliknya, bukan namanya. JOIN menyambungkannya ke tabel `pengguna`.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT pesanan.id, pengguna.nama, pesanan.total FROM pesanan JOIN pengguna ON pengguna.id = pesanan.pengguna_id ORDER BY pesanan.id"
        id | nama | total
        ---+------+-------
        1  | Budi | 153000
        2  | Ayu  | 148500
        3  | Ayu  | 450000
        4  | Ayu  | -75000
        (4 baris)
        `,
      ),
      p(
        'Bagian `ON pengguna.id = pesanan.pengguna_id` adalah syarat penyambungnya, yaitu baris pesanan dipasangkan dengan baris pengguna yang nomornya sama. Hasilnya langsung terbaca. Ada pesanan Ayu bernilai minus Rp75.000, dan itu bekas bug jumlah negatif dari sub-bab 3.3.',
      ),

      h2('Mengelompokkan dan menghitung'),
      p(
        'Pertanyaan "adakah email yang dipakai lebih dari satu akun" dijawab dengan `GROUP BY`. Karena pemilik toko memutuskan huruf besar dan kecil dianggap sama, email diubah dulu menjadi huruf kecil semua dengan fungsi `lower` sebelum dikelompokkan.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT lower(email) AS email, COUNT(*) AS jumlah_akun FROM pengguna GROUP BY lower(email) HAVING COUNT(*) > 1"
        email         | jumlah_akun
        --------------+------------
        ayu@contoh.id | 2
        (1 baris)
        `,
      ),
      p(
        'Satu kotak masuk punya dua akun. Kata `AS` memberi nama baru pada kolom hasil supaya lebih mudah dibaca. `HAVING COUNT(*) > 1` membuang kelompok yang hanya berisi satu akun, sehingga yang tersisa hanya yang bermasalah.',
      ),

      h2('Query pemeriksa kesehatan data'),
      p(
        'Kumpulan query yang mencari data mustahil bisa disimpan lalu dijalankan setelah setiap sesi uji. Berikut daftar untuk Kedai Buku. Setiap baris yang dihasilkan query-query ini adalah petunjuk sebuah bug.',
      ),
      table(
        ['Pertanyaan', 'Query', 'Requirement yang dijaga'],
        [
          ['Adakah stok minus?', '`SELECT id, judul, stok FROM buku WHERE stok < 0`', 'R3.2'],
          [
            'Adakah item berjumlah nol atau minus?',
            '`SELECT pesanan_id, buku_id, jumlah FROM item_pesanan WHERE jumlah <= 0`',
            'R3.1',
          ],
          [
            'Adakah email ganda?',
            '`SELECT lower(email), COUNT(*) FROM pengguna GROUP BY lower(email) HAVING COUNT(*) > 1`',
            'R1.2',
          ],
          [
            'Adakah potongan di atas batas?',
            '`SELECT id, potongan FROM pesanan WHERE potongan > 25000`',
            'R3.3',
          ],
          ['Adakah total minus?', '`SELECT id, total FROM pesanan WHERE total < 0`', 'R3.1'],
        ],
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT pesanan_id, buku_id, jumlah, harga FROM item_pesanan WHERE jumlah <= 0"
        pesanan_id | buku_id | jumlah | harga
        -----------+---------+--------+------
        4          | 3       | -2     | 45000
        (1 baris)
        `,
      ),

      h2('SQL sebagai oracle'),
      p(
        'SQL juga bisa menghitung ulang expected result langsung dari aturan requirement, lalu membandingkannya dengan yang tersimpan. Query berikut menghitung ongkir yang seharusnya menurut R3.4 versi 1.3, yaitu gratis kalau subtotal dikurangi potongan minimal Rp150.000, dan menampilkan pesanan yang ongkirnya tidak cocok.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, subtotal, potongan, ongkir, CASE WHEN subtotal - potongan >= 150000 THEN 0 ELSE 15000 END AS seharusnya FROM pesanan WHERE ongkir != CASE WHEN subtotal - potongan >= 150000 THEN 0 ELSE 15000 END"
        id | subtotal | potongan | ongkir | seharusnya
        ---+----------+----------+--------+-----------
        2  | 165000   | 16500    | 0      | 15000
        (1 baris)
        `,
      ),
      p(
        'Bagian `CASE WHEN ... THEN ... ELSE ... END` adalah cara SQL menulis "kalau begini, hasilnya ini, kalau tidak, hasilnya itu". Query ini menemukan bug ongkir dari sub-bab 2.4 di antara seluruh pesanan sekaligus, termasuk pesanan yang dibuat orang lain di sesi yang tidak kamu ikuti. Rumus seperti ini adalah test oracle yang ditulis dalam SQL.',
      ),

      h2('Rangkuman'),
      ul(
        'Balasan server bisa keliru atau menyembunyikan akibat sampingan. Database mencatat apa yang benar-benar terjadi.',
        '`SELECT`, `WHERE`, dan `ORDER BY` cukup untuk sebagian besar pemeriksaan tester.',
        '`JOIN` menyambungkan tabel, `GROUP BY` dengan `HAVING` menemukan data ganda.',
        'Query pemeriksa kesehatan data mencari data yang mustahil, dan bisa dijalankan setelah setiap sesi uji.',
        'SQL bisa menjadi test oracle dengan menghitung ulang aturan requirement langsung dari data.',
        'Tester membuka database dalam mode baca saja supaya tidak merusak data uji.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah satu sesi uji panjang, Rina menjalankan kelima query pemeriksa kesehatan data ditambah query oracle ongkir. Seluruhnya selesai dalam kurang dari satu menit.',
      ),
      table(
        ['Pemeriksaan', 'Hasil', 'Bug yang ditandai'],
        [
          [
            'Stok minus',
            'Atlas Nusantara, stok minus 1',
            'Pemeriksaan stok per baris, sub-bab 2.6',
          ],
          [
            'Item berjumlah nol atau minus',
            'Pesanan 4, jumlah minus 2',
            'Batas bawah jumlah tidak ada di server, sub-bab 3.3',
          ],
          [
            'Email ganda',
            'ayu@contoh.id, 2 akun',
            'Perbandingan email membedakan huruf, sub-bab 2.2',
          ],
          [
            'Potongan di atas batas',
            'Tidak ada baris',
            'Belum ada pesanan di atas Rp250.000 pada sesi ini',
          ],
          ['Total minus', 'Pesanan 4, minus Rp75.000', 'Sama dengan item berjumlah minus'],
          ['Oracle ongkir', 'Pesanan 2', 'Ongkir dari subtotal sebelum potongan, sub-bab 2.4'],
        ],
      ),
      p(
        'Perhatikan baris "potongan di atas batas". Query itu tidak menemukan apa pun, tetapi bukan karena bug batas potongan sudah tidak ada. Sesi ini kebetulan tidak memuat pesanan di atas Rp250.000, sehingga bug itu tidak sempat meninggalkan bekas. Query pemeriksa hanya menemukan bekas bug yang pernah terpicu. Ia melengkapi test case, bukan menggantikannya. Ini wujud lain dari prinsip pertama di sub-bab 1.3.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Dua kesalahan yang paling sering terjadi saat menulis query, dan keduanya aman berkat mode baca saja.',
      ),
      code(
        'text',
        `
        Error: no such column: judl
          code: 'ERR_SQLITE_ERROR',
          errcode: 1,
          errstr: 'SQL logic error'

        Error: attempt to write a readonly database
          code: 'ERR_SQLITE_ERROR',
          errcode: 8,
          errstr: 'attempt to write a readonly database'
        `,
        { caption: 'Diringkas dari keluaran lengkapnya. Baris stack trace tidak ditampilkan.' },
      ),
      p(
        'Pesan pertama muncul untuk `SELECT judl FROM buku`, yaitu salah ketik nama kolom `judul`. SQLite menyebut kolom yang tidak dikenalnya dengan jelas. Pesan kedua muncul untuk `DELETE FROM pesanan`. Perintah itu akan menghapus seluruh pesanan, dan mode baca saja menolaknya. Di database sungguhan tanpa perlindungan seperti ini, satu salah ketik serupa bisa menghapus data uji seluruh tim.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`no such column: judl`',
            'Nama kolom salah ketik',
            'Lihat nama kolom yang benar dengan `SELECT * FROM buku`',
          ],
          [
            '`attempt to write a readonly database`',
            'Query mencoba mengubah data, sedangkan `periksa.mjs` hanya boleh membaca',
            'Bukan error yang perlu diperbaiki. Untuk mengembalikan data, pakai `node kedai.mjs --ulang`',
          ],
          [
            '`(tidak ada baris)`',
            'Tidak ada data yang memenuhi syarat',
            'Bukan error. Untuk query pemeriksa, ini hasil yang diharapkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan memeriksa database berkisar antara terlalu percaya pada balasan server dan terlalu berani mengubah data.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya memeriksa balasan server',
            'Server sendiri yang menyimpan datanya',
            'Stok minus dan stok bertambah tidak terlihat di balasan mana pun',
          ],
          [
            'Memakai akun database yang bisa mengubah data',
            'Sekalian bisa memperbaiki data uji',
            'Satu salah ketik bisa menghapus data seluruh tim. Pakai akses baca saja',
          ],
          [
            'Menyimpulkan bug sudah hilang karena query pemeriksa kosong',
            'Tidak ada bekas bug',
            'Bug batas potongan tetap ada, hanya belum terpicu di sesi itu',
          ],
          [
            'Membandingkan email dengan `=` biasa',
            'Teksnya sama',
            'Perbandingan biasa membedakan huruf besar, persis bug yang sedang dicari',
          ],
          [
            'Menjalankan query berat di database production',
            'Datanya paling lengkap',
            'Query yang membaca seluruh tabel bisa memperlambat toko yang sedang dipakai pembeli',
          ],
        ],
      ),
      p(
        'Baris keempat menarik karena kesalahan tester bisa persis sama dengan kesalahan developer. Query pemeriksa email ganda yang ditulis tanpa `lower` tidak akan menemukan `Ayu@contoh.id`, sama seperti kode pendaftaran Kedai Buku. Saat menulis query oracle, pastikan ia mengikuti requirement, bukan mengikuti cara aplikasi bekerja.',
      ),
      callout(
        'tip',
        'Simpan query pemeriksa sebagai file',
        'Tulis query pemeriksa kesehatan data di satu file teks dan jalankan semuanya setelah setiap sesi uji. Setiap kali menemukan bug baru yang meninggalkan bekas di database, tambahkan query untuk mendeteksinya. Lama-lama file itu menjadi jaring pengaman yang menangkap bug sebelum pembeli melihatnya.',
      ),

      references(
        {
          label: 'SELECT',
          href: 'https://www.sqlite.org/lang_select.html',
          source: 'SQLite',
          note: 'Sintaks lengkap SELECT, JOIN, GROUP BY, dan HAVING di SQLite',
        },
        {
          label: 'Aggregate Functions',
          href: 'https://www.sqlite.org/lang_aggfunc.html',
          source: 'SQLite',
          note: 'COUNT dan SUM',
        },
        {
          label: 'Core Functions',
          href: 'https://www.sqlite.org/lang_corefunc.html',
          source: 'SQLite',
          note: 'Fungsi lower yang dipakai untuk membandingkan email tanpa membedakan huruf',
        },
        {
          label: 'SQLite',
          href: 'https://nodejs.org/api/sqlite.html',
          source: 'Node.js Docs',
          note: 'Pilihan readOnly yang membuat periksa.mjs tidak bisa mengubah data',
        },
      ),
    ],
  ),
  written(
    'responsive-browser-aksesibilitas',
    'Responsive, Lintas Browser, dan Dasar Aksesibilitas',
    12,
    'Menguji apakah aplikasi tetap bisa dipakai di layar kecil, di browser lain, lewat keyboard, dan oleh pembaca layar.',
    [
      p(
        'Seorang pelanggan Kedai Buku berbelanja dari ponselnya. Ia menambahkan satu buku ke keranjang, lalu halamannya tiba-tiba bisa digeser ke samping. Tombol Hapus dan kolom jumlah berada di luar layar, dan ia harus menggeser bolak-balik untuk mengubah pesanannya. Pelanggan lain tidak memakai mouse karena tangannya sedang cedera, dan hanya memakai keyboard. Ia bisa mengisi kode diskon, tetapi tidak pernah bisa menekan Pesan sekarang.',
      ),
      p(
        'Kedua pelanggan ini tidak akan menulis laporan bug. Mereka hanya pergi. Tidak ada requirement Kedai Buku yang menyebut ponsel atau keyboard, sehingga test berbasis requirement di Bab 2 tidak akan pernah menangkap masalah mereka. Ini wilayah non-functional testing dari sub-bab 1.6, tepatnya karakteristik compatibility dan usability, dan sub-bab 1.8 sudah menandai kosongnya requirement di bagian ini sebagai pertanyaan untuk pemilik toko.',
      ),
      p(
        'Sub-bab ini mengajarkan pemeriksaan dasar yang bisa dilakukan tester tanpa alat khusus selain browser dan keyboard. Pemeriksaan aksesibilitas yang lengkap butuh keahlian dan alat tersendiri, tetapi pemeriksaan dasar ini saja sudah menemukan empat masalah di Kedai Buku.',
      ),

      terms(
        {
          term: 'responsive',
          meaning:
            'Sifat halaman yang menyesuaikan tata letaknya dengan lebar layar, dibaca "rispons-if". Halaman yang responsive tetap bisa dipakai di ponsel tanpa harus digeser ke samping. Contoh kegagalannya adalah tabel keranjang Kedai Buku yang lebarnya dipatok 640 piksel.',
        },
        {
          term: 'Device Mode',
          meaning:
            'Fitur DevTools yang meniru layar perangkat lain, misalnya ponsel selebar 375 piksel, dibuka lewat tombol Toggle device toolbar di bagian atas DevTools. Ia meniru ukuran layar, bukan perangkat sungguhan. Dokumentasi Chrome sendiri menyebut hasilnya perkiraan, dan untuk kepastian tetap perlu dicoba di ponsel sungguhan.',
        },
        {
          term: 'cross-browser testing',
          meaning:
            'Menguji halaman yang sama di beberapa browser, karena setiap browser punya mesin tampilan sendiri, dibaca "kros brauser testing". Chrome dan Edge memakai Chromium, Firefox memakai Gecko, dan Safari memakai WebKit. Perilaku yang sama di satu browser belum tentu sama di browser lain.',
        },
        {
          term: 'aksesibilitas (a11y)',
          meaning:
            'Sejauh mana aplikasi bisa dipakai oleh semua orang, termasuk yang memakai pembaca layar, hanya keyboard, atau punya penglihatan terbatas. Sering disingkat a11y, karena ada sebelas huruf di antara huruf a dan y pada kata *accessibility*. Standar yang paling banyak dipakai adalah WCAG.',
        },
        {
          term: 'WCAG',
          meaning:
            'Singkatan dari *Web Content Accessibility Guidelines*, pedoman aksesibilitas web dari W3C, dibaca "wi-kag". Versi terbarunya 2.2. Isinya berupa kriteria bernomor, misalnya 2.1.1 Keyboard, yang masing-masing punya tingkat A, AA, atau AAA. Tingkat AA paling sering dijadikan target.',
        },
        {
          term: 'accessible name',
          meaning:
            'Nama sebuah elemen yang dibacakan pembaca layar, dibaca "aksesibel neim". Untuk tombol biasanya teksnya, untuk kolom isian biasanya label-nya. Kolom tanpa accessible name dibacakan hanya sebagai "kolom isian" tanpa keterangan apa pun.',
        },
        {
          term: 'pembaca layar',
          meaning:
            'Program yang membacakan isi layar dengan suara untuk pengguna tunanetra, misalnya NVDA di Windows atau VoiceOver di macOS dan iPhone. Pembaca layar membaca accessibility tree, yaitu versi halaman yang disusun browser khusus untuk alat bantu seperti ini.',
        },
        {
          term: 'contrast ratio',
          meaning:
            'Perbandingan terang antara warna teks dan warna latarnya, dari 1 banding 1 untuk warna yang sama sampai 21 banding 1 untuk hitam di atas putih. WCAG 1.4.3 meminta minimal 4,5 banding 1 untuk teks biasa. Teks "Stok habis" di Kedai Buku hanya 1,74 banding 1.',
        },
      ),

      h2('Responsive, layar kecil'),
      p(
        'Buka DevTools, klik tombol Toggle device toolbar di bagian atas, lalu atur lebarnya menjadi 375 piksel, ukuran layar banyak ponsel. Rina mengukur lebar halaman Kedai Buku di beberapa ukuran dengan cara membaca lebar dokumen yang sebenarnya.',
      ),
      code(
        'text',
        `
        lebar layar 1280 -> lebar halaman 1280
        lebar layar 375 -> lebar halaman 673
        lebar layar 320 -> lebar halaman 673
        `,
        {
          caption:
            'Diukur setelah satu buku ditambahkan ke keranjang. Lebar halaman lebih besar dari lebar layar berarti halaman harus digeser ke samping.',
        },
      ),
      p(
        'Di layar 375 piksel, halamannya selebar 673 piksel, hampir dua kali layar. WCAG 1.4.10 Reflow meminta konten bisa dipakai tanpa menggulir ke dua arah pada lebar setara 320 piksel CSS, dan Kedai Buku gagal di ukuran itu. Ada detail penting. Sebelum keranjang diisi, lebar halaman di 375 piksel tetap 375. Masalahnya baru muncul setelah ada isi di keranjang, karena tabel kosong tidak memakan tempat. Tester yang hanya membuka halaman lalu memeriksa tampilannya tidak akan melihat masalah ini.',
      ),

      h2('Lintas browser'),
      p('Rina mengulang pengukuran yang sama di Firefox, dengan dua keadaan keranjang.'),
      code(
        'text',
        `
        chromium 153.0.8010.12 | lebar layar 375 | keranjang kosong -> 375 | keranjang berisi -> 673
        firefox 151.0 | lebar layar 375 | keranjang kosong -> 375 | keranjang berisi -> 673
        `,
      ),
      p(
        'Hasilnya sama di kedua browser, sehingga masalah ini milik halaman Kedai Buku, bukan kekhasan satu browser. Itu informasi yang berguna untuk laporan. Tanpanya, developer bisa membuang waktu mencari perbaikan khusus untuk Chrome. Saat materi ini disusun, WebKit, mesin di balik Safari, tidak bisa dijalankan di komputer penyusun, sehingga perilaku di Safari tidak diperiksa. Keterbatasan seperti ini ditulis apa adanya di laporan, bukan dianggap sama dengan browser lain.',
      ),
      callout(
        'info',
        'Browser mana yang perlu diuji',
        'Tidak ada daftar yang berlaku untuk semua aplikasi. Pilih berdasarkan data pengunjung aplikasimu sendiri, misalnya dari alat analitik yang dipakai tim. Prinsip keenam di sub-bab 1.3 berlaku di sini. Konteks yang menentukan, bukan kebiasaan.',
      ),

      h2('Keyboard'),
      p(
        'Pemeriksaan aksesibilitas paling sederhana tidak butuh alat apa pun. Letakkan mouse, lalu coba selesaikan satu pesanan hanya dengan Tab untuk berpindah, Enter atau Spasi untuk menekan, dan Shift+Tab untuk mundur. WCAG 2.1.1 Keyboard, tingkat A, meminta seluruh fungsi bisa dijalankan lewat keyboard.',
      ),
      code(
        'text',
        `
        urutan Tab mulai dari kolom cari:
          1. button "Tambah"
          2. button "Tambah"
          3. button "Tambah"
          4. button "Tambah"
          5. input ""
          6. button "Hapus"
          7. input#kode-diskon "Kode diskon"
          8. BODY, fokus keluar dari isi halaman
        `,
        { caption: 'Keranjang berisi satu buku. Baris 5 adalah kolom jumlah di keranjang.' },
      ),
      p(
        'Sesudah kolom kode diskon, Tab berikutnya meninggalkan isi halaman. Tombol Pesan sekarang tidak pernah mendapat fokus, karena ia dibuat dari elemen `div` biasa, bukan `button`. Pemeriksaan langsung memastikannya, yaitu `div` itu tidak bisa menerima fokus sama sekali. Pembeli yang hanya memakai keyboard bisa mengisi seluruh keranjang tetapi tidak pernah bisa memesan.',
      ),

      h2('Nama untuk pembaca layar'),
      p(
        'Pembaca layar tidak melihat tata letak, ia membaca accessibility tree. Panel Elements punya tab Accessibility yang menampilkan nama setiap elemen. Berikut beberapa nama yang dibaca dari accessibility tree Kedai Buku.',
      ),
      code(
        'text',
        `
        textbox "Cari judul buku"
        textbox "Kode diskon "
        spinbutton "Umur "
        button "Tambah"
        spinbutton ""
        button "Hapus"
        `,
      ),
      p(
        'Kolom jumlah di keranjang, `spinbutton ""`, tidak punya nama sama sekali. Pembaca layar hanya akan berkata sesuatu seperti "kolom angka", tanpa menyebut buku mana yang jumlahnya sedang diubah. Kalau keranjang berisi tiga buku, ketiganya terdengar sama persis. WCAG 4.1.2 Name, Role, Value meminta setiap komponen punya nama yang bisa dibaca alat bantu.',
      ),
      p(
        'Kolom pencarian perlu dicermati dengan jujur. Kolom itu tidak punya label, tetapi Chrome tetap memberinya nama "Cari judul buku" dari teks placeholder-nya. Jadi pembaca layar tidak diam. Masalahnya ada di tempat lain. Placeholder menghilang begitu pengguna mulai mengetik, sehingga pengguna yang lupa sedang mengisi apa tidak punya petunjuk lagi. Ini layak dicatat sebagai saran perbaikan dengan rujukan WCAG 3.3.2 Labels or Instructions, bukan sebagai kolom tanpa nama.',
      ),

      h2('Kontras warna'),
      p(
        'Teks "Stok habis" di katalog berwarna abu-abu muda di atas putih. Warna sebenarnya bisa dilihat di panel Elements, dan DevTools menampilkan contrast ratio di pemilih warnanya. Rina menghitungnya dengan rumus WCAG.',
      ),
      code(
        'text',
        `
        warna "Stok habis": rgb(196, 196, 196) | tombol Pesan: rgb(255, 255, 255) di atas rgb(29, 78, 216)
        kontras #c4c4c4 di atas putih: 1.74
        kontras putih di atas #1d4ed8: 6.70
        `,
      ),
      p(
        'Teks "Stok habis" hanya 1,74 banding 1, jauh di bawah batas 4,5 banding 1 dari WCAG 1.4.3. Pembeli dengan penglihatan terbatas, atau siapa pun yang membaca di bawah sinar matahari, mungkin tidak melihatnya dan bingung kenapa tombol Tambah tidak ada untuk buku itu. Tombol Pesan sekarang, putih di atas biru, mencapai 6,70 banding 1 dan lulus.',
      ),

      h2('Rangkuman'),
      ul(
        'Masalah responsive, browser, dan aksesibilitas jarang disebut requirement, sehingga harus dicari dengan sengaja.',
        'Ukur lebar halaman di layar kecil dalam beberapa keadaan, karena masalah tata letak sering baru muncul setelah ada isi.',
        'Uji di lebih dari satu browser, dan tulis apa adanya kalau ada browser yang tidak bisa diuji.',
        'Coba selesaikan alur utama hanya dengan keyboard. Elemen yang tidak bisa difokus memutus alur itu.',
        'Periksa nama di accessibility tree, dan bedakan kolom tanpa nama dari kolom yang namanya hanya dari placeholder.',
        'Hitung contrast ratio, jangan menaksirnya. Teks biasa butuh minimal 4,5 banding 1.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pemeriksaan di sub-bab ini memakan waktu sekitar dua puluh menit dan menghasilkan empat temuan. Rina menuliskannya dengan rujukan WCAG supaya tidak terbaca sebagai selera pribadi.',
      ),
      table(
        ['Temuan', 'Bukti', 'Rujukan'],
        [
          [
            'Halaman melebar menjadi 673 piksel di layar 320 dan 375 setelah keranjang diisi',
            'Diukur di Chromium 153 dan Firefox 151',
            'WCAG 1.4.10 Reflow, AA',
          ],
          [
            'Tombol Pesan sekarang tidak bisa dijangkau keyboard',
            'Urutan Tab melompatinya, dan elemennya tidak bisa menerima fokus',
            'WCAG 2.1.1 Keyboard, A',
          ],
          [
            'Kolom jumlah di keranjang tidak punya nama',
            'Accessibility tree menampilkan `spinbutton ""`',
            'WCAG 4.1.2 Name, Role, Value, A',
          ],
          [
            'Teks "Stok habis" kontrasnya 1,74 banding 1',
            'Warna `rgb(196, 196, 196)` di atas putih',
            'WCAG 1.4.3 Contrast (Minimum), AA',
          ],
        ],
      ),
      p(
        'Temuan kedua adalah yang paling berat, karena ia memutus alur utama toko untuk sekelompok pembeli. Pembeli itu bisa memilih buku, tetapi tidak bisa membelinya. Rina juga mencatat satu saran, yaitu kolom pencarian sebaiknya punya label yang tetap terlihat, dan satu keterbatasan, yaitu perilaku di Safari tidak diperiksa.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Masalah di sub-bab ini tidak memunculkan satu pun pesan error di Console. Yang perlu dibaca adalah keluaran alat pemeriksa.',
      ),
      code(
        'text',
        `
        lebar layar 375 -> lebar halaman 673
        8. BODY, fokus keluar dari isi halaman
        spinbutton ""
        kontras #c4c4c4 di atas putih: 1.74
        `,
      ),
      p(
        'Setiap baris ini terlihat seperti angka atau nama teknis biasa, dan justru karena itu mudah dilewatkan. Lebar halaman yang lebih besar dari lebar layar berarti geser ke samping. Fokus yang keluar ke BODY sebelum mencapai tombol pesan berarti tombol itu tidak terjangkau. Tanda kutip kosong setelah nama peran berarti tidak ada nama. Angka kontras di bawah 4,5 berarti teks terlalu samar.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Lebar halaman 673 di layar 375',
            'Tabel keranjang dipatok selebar 640 piksel di CSS',
            'Laporkan dengan rujukan WCAG 1.4.10, sertakan keadaan keranjang saat diukur',
          ],
          [
            'Fokus keluar ke BODY sebelum tombol Pesan',
            'Tombol dibuat dari `div`, bukan `button`',
            'Laporkan dengan rujukan WCAG 2.1.1',
          ],
          [
            '`spinbutton ""`',
            'Kolom jumlah dibuat tanpa label dan tanpa nama lain',
            'Laporkan dengan rujukan WCAG 4.1.2',
          ],
          [
            'Kontras 1,74',
            'Warna teks abu-abu terlalu terang untuk latar putih',
            'Laporkan dengan rujukan WCAG 1.4.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di wilayah ini biasanya berupa menganggapnya urusan selera, atau mengujinya dalam keadaan yang terlalu bersih.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menguji halaman saat baru dibuka',
            'Tampilannya sudah terlihat',
            'Masalah lebar halaman baru muncul setelah keranjang diisi',
          ],
          [
            'Menganggap Device Mode sama dengan ponsel sungguhan',
            'Ukurannya sudah sama',
            'Ia hanya meniru ukuran. Sentuhan, keyboard layar, dan kinerja ponsel tetap berbeda',
          ],
          [
            'Menganggap aksesibilitas urusan desainer',
            'Ini soal tampilan',
            'Tombol yang tidak bisa dijangkau keyboard adalah fungsi yang hilang, bukan soal tampilan',
          ],
          [
            'Menaksir kontras dengan mata',
            'Teksnya masih terbaca olehku',
            'Penglihatanmu dan layarmu bukan ukuran. Hitung dengan rumus atau alat',
          ],
          [
            'Melaporkan kolom pencarian sebagai tanpa nama',
            'Tidak ada label di HTML-nya',
            'Chrome memberinya nama dari placeholder. Laporannya keliru dan merusak kepercayaan pada laporan lain',
          ],
        ],
      ),
      p(
        'Baris kelima mengulang pelajaran dari kunci jawaban penyusun materi ini sendiri. Saat Kedai Buku dirancang, kolom pencarian sengaja dibuat tanpa label dengan anggapan namanya akan kosong. Pemeriksaan accessibility tree membuktikan anggapan itu salah. Seandainya anggapan itu langsung ditulis sebagai temuan, laporannya keliru. Periksa dulu, baru laporkan.',
      ),
      callout(
        'tip',
        'Tiga pemeriksaan lima menit',
        'Untuk setiap halaman baru, lakukan tiga hal ini. Kecilkan layar ke 320 piksel setelah halaman diisi data. Selesaikan alur utama hanya dengan keyboard. Buka tab Accessibility pada setiap kolom isian. Ketiganya tidak butuh alat tambahan dan menangkap sebagian besar masalah dasar.',
      ),

      references(
        {
          label: 'Simulate mobile devices with device mode',
          href: 'https://developer.chrome.com/docs/devtools/device-mode',
          source: 'Chrome for Developers',
        },
        {
          label: 'Understanding SC 1.4.10 Reflow',
          href: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
          source: 'W3C WAI',
          note: 'Sumber batas lebar 320 piksel CSS',
        },
        {
          label: 'Understanding SC 2.1.1 Keyboard',
          href: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',
          source: 'W3C WAI',
        },
        {
          label: 'Understanding SC 4.1.2 Name, Role, Value',
          href: 'https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html',
          source: 'W3C WAI',
        },
        {
          label: 'Understanding SC 1.4.3 Contrast (Minimum)',
          href: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
          source: 'W3C WAI',
          note: 'Sumber batas 4,5 banding 1 untuk teks biasa',
        },
        {
          label: 'Understanding SC 3.3.2 Labels or Instructions',
          href: 'https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html',
          source: 'W3C WAI',
        },
        {
          label: 'Accessibility features reference',
          href: 'https://developer.chrome.com/docs/devtools/accessibility/reference',
          source: 'Chrome for Developers',
          note: 'Tab Accessibility dan accessibility tree di DevTools',
        },
      ),
    ],
  ),
  written(
    'praktik-sesi-uji-checkout',
    'Praktik: Sesi Uji Menyeluruh Fitur Checkout',
    10,
    'Menggabungkan browser, DevTools, curl, dan SQL dalam satu sesi uji berwaktu tetap untuk fitur pesanan Kedai Buku.',
    [
      p(
        'Pemilik Kedai Buku akan membuka toko untuk umum hari Senin. Ia meminta satu hal sebelum itu. "Tolong uji fitur pesanan dari awal sampai akhir sekali lagi, dengan semua cara yang kamu tahu, dan beri tahu saya apa yang kamu temukan." Kamu punya satu setengah jam.',
      ),
      p(
        'Sub-bab ini adalah latihan menyeluruh untuk Bab 3. Kamu akan menjalankan satu sesi uji berstruktur seperti di sub-bab 2.6, tetapi kali ini dengan seluruh alat yang sudah dipelajari, yaitu browser dengan DevTools, `curl`, dan SQL lewat `periksa.mjs`. Kerjakan setiap langkah sendiri pada Kedai Buku-mu, lalu bandingkan dengan hasil Rina di bawahnya. Hasilmu seharusnya sama persis kalau kamu memulai dari database yang baru direset.',
      ),

      terms(
        {
          term: 'end-to-end',
          meaning:
            'Menguji satu alur dari titik awal pengguna sampai hasil akhirnya tersimpan, dibaca "end tu end". Untuk checkout Kedai Buku, ujungnya dari pembeli membuka halaman sampai pesanan dan stok tercatat di database. Ini bentuk system testing dari sub-bab 1.5.',
        },
        {
          term: 'time box',
          meaning:
            'Batas waktu yang ditetapkan sebelum sebuah pekerjaan dimulai, dibaca "taim boks". Sesi di sub-bab ini diberi time box 90 menit. Begitu waktunya habis, sesi ditutup dan sisanya dicatat sebagai belum dikerjakan, bukan diperpanjang diam-diam.',
        },
        {
          term: 'happy path',
          meaning:
            'Alur yang berjalan tanpa hambatan, yaitu pengguna melakukan semuanya dengan benar, dibaca "hepi path". Menguji happy path lebih dulu memastikan fitur dasar bekerja sebelum kamu menghabiskan waktu pada keadaan yang aneh.',
        },
        {
          term: 'debriefing',
          meaning:
            'Pembahasan singkat setelah sesi bersama orang yang berkepentingan pada hasilnya, seperti dibahas di sub-bab 2.6. Di sini debriefing dilakukan bersama pemilik toko, sehingga temuan disampaikan dalam bahasa akibatnya bagi toko.',
        },
      ),

      h2('Langkah 1, siapkan environment'),
      p(
        'Hentikan Kedai Buku kalau sedang menyala, lalu jalankan `node kedai.mjs --ulang` supaya datanya kembali ke keadaan awal. Di terminal kedua, pastikan versinya benar sebelum mulai.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.4.2"}
        `,
      ),
      p(
        'Buka `http://localhost:3000` di Chrome, buka DevTools, dan pastikan Console terlihat dan Preserve log menyala. Catat versi dan waktu mulai di lembar sesimu.',
      ),

      h2('Langkah 2, tulis charter'),
      code(
        'text',
        `
        Charter : Jelajahi alur pesanan dari halaman sampai database, dengan data
                  wajar dan data di batas aturan, untuk menemukan pesanan yang
                  tersimpan berbeda dari requirement versi 1.3
        Waktu   : 90 menit
        Alat    : Chrome dengan DevTools, curl, periksa.mjs
        `,
      ),

      h2('Langkah 3, happy path lewat halaman'),
      p(
        'Lakukan alur yang paling umum seperti pembeli sungguhan, sambil memperhatikan Console. Tambahkan Belajar SQL dari Nol ke keranjang, lalu coba memesan sebelum login. Setelah ditolak, login sebagai Ayu, ubah jumlahnya menjadi 2, isi kode HEMAT10, lalu pesan.',
      ),
      code(
        'text',
        `
        1. pesan tanpa login -> Masuk dulu sebelum memesan
        2. login -> Masuk sebagai Ayu
        3. pesan 2 SQL + HEMAT10 -> Pesanan #2 dibuat. Subtotal Rp170.000, potongan Rp17.000, ongkir Rp0, total Rp153.000
           error JavaScript selama sesi: 0
        `,
      ),
      p(
        'Hitung expected result-nya sendiri sebelum membaca hasilnya. Subtotal 2 kali Rp85.000 adalah Rp170.000, potongan 10 persen Rp17.000, belanja sesudah potongan Rp153.000, sehingga ongkir gratis. Hasilnya cocok, dan Console bersih. Happy path bekerja.',
      ),

      h2('Langkah 4, periksa yang tersimpan'),
      p(
        'Balasan di layar baru separuh bukti. Periksa pascasyaratnya di database, yaitu pesanan tersimpan dengan angka yang sama dan stok berkurang dua.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, pengguna_id, subtotal, potongan, ongkir, total, status FROM pesanan"
        id | pengguna_id | subtotal | potongan | ongkir | total  | status
        ---+-------------+----------+----------+--------+--------+--------
        1  | 2           | 170000   | 17000    | 0      | 153000 | dibayar
        2  | 1           | 170000   | 17000    | 0      | 153000 | dibuat
        (2 baris)
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE id IN (1, 4)"
        id | judul                | stok
        ---+----------------------+-----
        1  | Belajar SQL dari Nol | 3
        4  | Atlas Nusantara      | 2
        (2 baris)
        `,
      ),
      p(
        'Pesanan nomor 2 milik Ayu tersimpan dengan angka yang sama dengan yang tampil di layar, dan stok Belajar SQL dari Nol turun dari 5 menjadi 3. Kata `IN (1, 4)` di query artinya id-nya 1 atau 4.',
      ),

      h2('Langkah 5, keadaan yang tidak biasa lewat halaman'),
      p(
        'Sekarang coba hal yang kurang wajar lewat halaman. Tekan Pesan sekarang lagi dengan keranjang kosong, lalu tambahkan tiga Atlas Nusantara padahal stoknya dua.',
      ),
      code(
        'text',
        `
        4. pesan dengan keranjang kosong -> Keranjang masih kosong
        5. pesan 3 Atlas (stok 2) -> Stok "Atlas Nusantara" tinggal 2
        `,
      ),
      p(
        'Keduanya ditolak dengan pesan yang jelas. Pesan pertama dibuat halaman, pesan kedua datang dari server dan ditampilkan halaman. Di tab Network, permintaan kedua terlihat dengan kode 409.',
      ),

      h2('Langkah 6, batas aturan lewat API'),
      p(
        'Beberapa batas lebih mudah dan lebih tajam diuji langsung lewat API, seperti di sub-bab 3.3 dan 3.5. Pilih dua yang paling berisiko, yaitu jumlah maksimal tepat 10 dan potongan di atas batas Rp25.000.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":3,"jumlah":10}]}'
        {"id":3,"subtotal":450000,"potongan":0,"ongkir":0,"total":450000,"status":"dibuat"}
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":1,"jumlah":3}],"kodeDiskon":"HEMAT10"}'
        {"id":4,"subtotal":255000,"potongan":25500,"ongkir":0,"total":229500,"status":"dibuat"}
        `,
      ),
      p(
        'Jumlah tepat 10 diterima, sesuai R3.1. Pesanan Rp255.000 mendapat potongan Rp25.500, padahal batasnya Rp25.000. Ini bug batas potongan dari sub-bab 2.4, kini terbukti masih ada di versi yang akan dirilis.',
      ),

      h2('Langkah 7, pemeriksaan kesehatan data dan penutupan'),
      p(
        'Sebelum menutup sesi, jalankan query pemeriksa dari sub-bab 3.6. Query ini menangkap bekas bug dari seluruh sesi, termasuk yang mungkin terlewat saat kamu fokus pada hal lain.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE stok < 0"
        (tidak ada baris)
        $ node periksa.mjs "SELECT id, potongan FROM pesanan WHERE potongan > 25000"
        id | potongan
        ---+---------
        4  | 25500
        (1 baris)
        `,
      ),
      checklist(
        'qa-basic/daftar-periksa-sesi-uji',
        'Daftar periksa satu sesi uji',
        'Data dikembalikan ke keadaan awal dan versi aplikasi dicatat',
        'Charter dan time box ditulis sebelum mulai',
        'DevTools terbuka dengan Console terlihat dan Preserve log menyala',
        'Happy path diuji lebih dulu, dengan expected result dihitung sebelum menjalankan',
        'Setiap hasil penting diperiksa juga di database',
        'Batas aturan yang berisiko diuji langsung lewat API',
        'Query pemeriksa kesehatan data dijalankan sebelum sesi ditutup',
        'Temuan, pertanyaan, dan bagian yang belum dijelajahi dicatat',
      ),

      h2('Rangkuman'),
      ul(
        'Sesi uji yang baik dimulai dari environment yang diketahui keadaannya, charter tertulis, dan time box.',
        'Happy path diuji lebih dulu lewat halaman, sambil memperhatikan Console.',
        'Setiap hasil penting dibuktikan dua kali, di layar dan di database.',
        'Batas aturan yang berisiko lebih tajam diuji langsung lewat API.',
        'Query pemeriksa kesehatan data menutup sesi dan menangkap bekas bug dari seluruh sesi.',
        'Hasil sesi disampaikan dalam bahasa akibatnya bagi pengguna dan pemilik aplikasi.',
      ),

      h2('Studi kasus di project nyata'),
      p('Lembar sesi Rina setelah 90 menit, ditulis untuk debriefing bersama pemilik toko.'),
      code(
        'text',
        `
        Sesi    : Alur pesanan, Kedai Buku 1.4.2, data awal direset
        Charter : Pesanan yang tersimpan berbeda dari requirement versi 1.3

        Terbukti bekerja
          - Pesan tanpa login dan dengan keranjang kosong ditolak dengan pesan jelas
          - Happy path 2 SQL dengan HEMAT10, angka di layar sama dengan di database
          - Stok berkurang sesuai jumlah, penolakan stok tidak cukup tampil di halaman
          - Jumlah tepat 10 diterima

        Bug yang masih ada di versi ini
          - Potongan di atas Rp25.000 tidak dibatasi (pesanan 4, potongan Rp25.500)

        Belum dijelajahi di sesi ini
          - Pembatalan pesanan, hak akses antar akun, tampilan di ponsel
            (sudah diuji di sesi lain, lihat sub-bab 2.5, 3.5, dan 3.7)
        `,
      ),
      p(
        'Perhatikan bentuknya. Bagian "terbukti bekerja" sama pentingnya dengan bagian bug, karena pemilik toko perlu tahu apa yang boleh ia andalkan hari Senin. Bagian "belum dijelajahi" mencegah kesan bahwa satu sesi sudah menguji segalanya. Saat debriefing, Rina menyampaikan bug potongan dalam bahasa toko, yaitu "setiap pesanan di atas Rp250.000 dengan HEMAT10 memberi potongan lebih besar dari yang Bapak tetapkan, dan selisihnya bertambah seiring besar belanja".',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Hampir semua pesan di sesi ini adalah perilaku yang benar, dan membedakannya dengan cepat adalah tanda sesi yang efisien.',
      ),
      code(
        'text',
        `
        Masuk dulu sebelum memesan
        Keranjang masih kosong
        Stok "Atlas Nusantara" tinggal 2
        `,
      ),
      p(
        'Pesan pertama dan kedua dibuat oleh JavaScript halaman, tanpa permintaan apa pun ke server. Pesan ketiga datang dari server dengan kode 409 lalu ditampilkan halaman. Ketiganya penolakan yang benar. Satu-satunya temuan di sesi ini justru tidak berupa pesan sama sekali, melainkan angka 25500 di kolom potongan. Sekali lagi, bug yang menyangkut uang terlihat sebagai balasan sukses dengan angka yang sedikit keliru.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['`Masuk dulu sebelum memesan`', 'Belum login. Perilaku yang benar', 'Bukan bug'],
          [
            '`Keranjang masih kosong`',
            'Keranjang dikosongkan setelah pesanan berhasil. Perilaku yang benar',
            'Bukan bug',
          ],
          [
            '`Stok "Atlas Nusantara" tinggal 2`',
            'Jumlah melebihi stok dalam satu baris. Perilaku yang benar',
            'Bukan bug',
          ],
          [
            'Potongan `25500` untuk subtotal Rp255.000',
            'Batas potongan Rp25.000 tidak diterapkan',
            'Laporkan sebagai bug terhadap R3.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan dalam sesi menyeluruh biasanya soal urutan dan soal apa yang dicatat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung mencoba hal aneh sebelum happy path',
            'Bug ada di keadaan aneh',
            'Kalau happy path sendiri rusak, seluruh temuan aneh sulit ditafsirkan',
          ],
          [
            'Tidak mereset data sebelum sesi',
            'Datanya masih bisa dipakai',
            'Hasil tidak bisa dicocokkan dengan sesi sebelumnya, seperti di sub-bab 2.8',
          ],
          [
            'Memperpanjang sesi diam-diam karena belum selesai',
            'Masih ada yang ingin dicoba',
            'Pemilik toko tidak tahu sesi mana yang sudah selesai dan mana yang belum',
          ],
          [
            'Hanya melaporkan bug',
            'Itu yang dicari',
            'Pemilik toko tidak tahu bagian mana yang sudah terbukti bisa diandalkan',
          ],
          [
            'Melewatkan query pemeriksa karena sesi terasa bersih',
            'Tidak ada yang aneh selama sesi',
            'Bug potongan hanya terlihat jelas di angka, dan query-lah yang menandainya',
          ],
        ],
      ),
      p(
        'Baris ketiga dan keempat sama-sama soal kejujuran laporan. Sesi berwaktu tetap dan laporan yang memuat "terbukti bekerja" serta "belum dijelajahi" membuat orang yang membaca tahu persis seberapa banyak yang sudah diuji. Bab 4 membahas cara mengubah lembar sesi seperti ini menjadi laporan bug dan laporan penutup yang dipakai tim sungguhan.',
      ),
      callout(
        'tip',
        'Mulai dan akhiri dengan bukti',
        'Buka setiap sesi dengan memeriksa versi dan keadaan data, dan tutup dengan query pemeriksa. Dua kebiasaan ini membuat setiap sesi bisa diulang orang lain, dan membuat setiap temuan bisa dipertanggungjawabkan.',
      ),

      references(
        {
          label: 'session-based testing',
          href: 'https://glossary.istqb.org/en_US/term/session-based-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test charter',
          href: 'https://glossary.istqb.org/en_US/term/test-charter',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Network features reference',
          href: 'https://developer.chrome.com/docs/devtools/network/reference',
          source: 'Chrome for Developers',
        },
      ),
    ],
  ),
];
