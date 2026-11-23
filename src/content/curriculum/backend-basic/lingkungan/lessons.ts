import { callout, code, h2, p, references, table, terms } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Backend Basic — Chapter 1, five lessons.
 *
 * Every later chapter assumes a terminal, Node, PHP with Composer, a PostgreSQL to connect to, and
 * a way to stop a program mid-run and look inside it. None of that used to be taught, so a reader
 * who had never installed a database stalled at the SQL chapter before learning anything. This
 * chapter exists to remove that wall, and it is placed first because Fondasi already uses `curl`.
 *
 * Every output shown was produced by running the command, not written from memory. Paths under the
 * reader's home folder are shown as `/home/ayu` so the machine the material was written on does not
 * leak into it; the rest of each output is unchanged.
 */
export const lessons: LessonDraft[] = [
  written(
    'terminal-backend',
    'Terminal untuk Backend',
    26,
    'Jendela teks tempat seluruh alat backend dijalankan, dan pesan error yang pertama kali akan kamu temui di sana.',
    [
      p(
        'Bayangkan kamu baru mengikuti sebuah tutorial. Langkah pertamanya tertulis "jalankan `npm run dev`", lalu yang muncul justru tulisan merah `command not found` atau `No such file or directory`. Tutorialnya tidak salah dan komputermu tidak rusak. Yang terjadi hampir selalu satu dari dua hal, yaitu perintahnya dijalankan di folder yang salah, atau terminalnya belum mengenal program yang kamu panggil.',
      ),
      p(
        'Hampir semua alat di kategori Backend dijalankan lewat terminal, mulai dari `node`, `npm`, `php`, `composer`, `psql`, sampai `docker`. Sub-bab ini tidak mengajarkan seluruh isi terminal. Yang diajarkan hanya bagian yang paling sering membuat pemula macet, dan setiap keluaran serta pesan error di sini dihasilkan dengan benar-benar menjalankannya di Linux dengan Bash.',
      ),

      terms(
        {
          term: 'terminal',
          meaning:
            'Jendela tempat kamu mengetik perintah berupa teks lalu membaca balasannya juga dalam bentuk teks. Namanya berasal dari mesin terminal zaman dulu, yaitu layar dan keyboard yang disambungkan ke komputer besar. Di Linux dan macOS aplikasinya memang bernama Terminal. Kamu akan membukanya setiap kali menyalakan server, memasang paket, atau menyambung ke database.',
        },
        {
          term: 'shell (Bash)',
          meaning:
            'Program yang berjalan di dalam terminal, membaca perintah yang kamu ketik, lalu menjalankannya. Terminal hanyalah jendelanya, sedangkan shell adalah yang memahami isinya. Bash, singkatan dari *Bourne Again SHell*, adalah shell yang paling umum di Linux dan di WSL. Pesan error seperti `bash: nodee: command not found` diawali kata `bash` karena yang menolak perintah itu memang shell-nya, bukan programnya.',
        },
        {
          term: 'working directory (direktori kerja)',
          meaning:
            'Folder tempat terminal sedang "berdiri" saat ini. Setiap perintah dijalankan relatif terhadap folder ini, jadi `npm run dev` di folder yang salah gagal menemukan `package.json` meskipun file-nya ada di folder lain. Perintah `pwd`, singkatan dari *print working directory*, menampilkan folder itu.',
        },
        {
          term: 'path absolut dan path relatif',
          meaning:
            'Dua cara menunjuk sebuah file atau folder. Path absolut dimulai dari akar sistem, misalnya `/home/ayu/latihan/api-catatan`, dan artinya selalu sama dari mana pun kamu menjalankannya. Path relatif seperti `api-catatan` atau `../catatan.md` dihitung dari direktori kerja saat itu, sehingga artinya berubah begitu kamu pindah folder. Tanda `..` berarti satu folder di atas, dan `~` berarti folder rumahmu.',
        },
        {
          term: 'PATH',
          meaning:
            'Environment variable berisi daftar folder, dipisahkan titik dua, tempat shell mencari program setiap kali kamu mengetik sebuah nama. Saat kamu mengetik `node`, shell memeriksa folder pertama di daftar itu, lalu yang kedua, dan seterusnya. Bila tidak ketemu di semua folder, hasilnya `command not found`. Itulah sebabnya program yang baru dipasang kadang belum dikenali sampai terminal dibuka ulang.',
        },
        {
          term: 'exit code (kode keluar)',
          meaning:
            'Angka yang dikembalikan sebuah program ketika selesai. Nol berarti berhasil, selain nol berarti ada yang gagal. Angkanya tidak tampil di layar dengan sendirinya, tetapi bisa dibaca lewat `echo $?` sesaat sesudah perintah selesai. Alat otomatis seperti pipeline CI tidak membaca tulisan merah di layar, melainkan angka ini.',
        },
        {
          term: 'process dan PID',
          meaning:
            'Process adalah program yang sedang berjalan. Satu file `server.js` yang kamu jalankan dua kali menjadi dua process yang berbeda. PID, singkatan dari *process identifier*, adalah nomor unik yang diberikan sistem operasi kepada tiap process, misalnya `54350`. Nomor itulah yang kamu pakai untuk menghentikan process tertentu dengan `kill`.',
        },
        {
          term: 'port',
          meaning:
            'Nomor "pintu" di sebuah mesin tempat sebuah program menunggu sambungan masuk, misalnya `3000` untuk server Node latihan atau `5432` untuk PostgreSQL. Satu port hanya boleh dipakai satu program pada satu waktu. Program kedua yang mencoba memakai port yang sama ditolak dengan error `EADDRINUSE`, singkatan dari *address in use*.',
        },
        {
          term: 'sinyal dan Ctrl+C',
          meaning:
            'Pesan singkat yang dikirim sistem operasi kepada sebuah process. Menekan Ctrl+C di terminal mengirim sinyal bernama `SIGINT`, dari kata *interrupt*, yang artinya "tolong berhenti". Server yang dihentikan dengan cara ini keluar dengan kode `130`, yaitu 128 ditambah nomor sinyalnya yang 2.',
        },
        {
          term: 'WSL',
          meaning:
            'Singkatan dari *Windows Subsystem for Linux*, fitur Windows yang menjalankan Linux sungguhan di dalam Windows tanpa mesin virtual terpisah. Dibaca huruf per huruf. Materi ini memakainya untuk pembaca Windows, sehingga seluruh perintah di kategori Backend bisa diketik persis sama di ketiga sistem operasi.',
        },
      ),

      h2('Membuka terminal di tiap sistem operasi'),
      p(
        'Langkah pertama berbeda di tiap sistem, tetapi tujuannya sama, yaitu mendapat terminal yang menjalankan Bash. Pembaca Windows sengaja diarahkan ke WSL, bukan ke Command Prompt atau PowerShell. Alasannya praktis. Perintah di dokumentasi resmi Node, Composer, PostgreSQL, dan Docker hampir selalu ditulis untuk shell bergaya Unix, dan MDN sendiri menyebut WSL sebagai pilihan terbaik untuk Windows saat ini.',
      ),
      table(
        ['Sistem', 'Cara membuka terminal', 'Shell yang kamu dapat'],
        [
          [
            'Linux',
            'Buka aplikasi Terminal dari menu aplikasi',
            'Bash, di hampir semua distribusi',
          ],
          [
            'macOS',
            'Buka aplikasi Terminal',
            'Shell bawaan macOS. Perintah dasar di sub-bab ini seperti `pwd`, `ls`, dan `cd` ditulis sama',
          ],
          [
            'Windows',
            'Buka PowerShell sebagai administrator, jalankan `wsl --install`, mulai ulang komputer, lalu buka aplikasi Ubuntu dari menu Start',
            'Bash di dalam Ubuntu yang berjalan lewat WSL',
          ],
        ],
        'Langkah Windows dan macOS dicocokkan dengan dokumentasi resmi Microsoft dan MDN, dan tidak dijalankan di mesin penyusun materi ini yang memakai Linux.',
      ),
      callout(
        'info',
        'Kenapa tidak memakai PowerShell saja',
        'PowerShell adalah shell yang bagus, tetapi aturannya berbeda. Environment variable ditulis `$env:PORT`, bukan `PORT=4000`, dan banyak perintah Unix tidak ada di sana. Menulis setiap contoh dalam dua versi akan menggandakan materi, sedangkan WSL membuat satu versi cukup untuk semua pembaca.',
      ),

      h2('Kamu selalu berdiri di sebuah folder'),
      p(
        'Hal pertama yang perlu dibiasakan adalah bertanya "aku sedang di folder mana". Terminal tidak menampilkan isi folder seperti jendela file manager. Kamu harus memintanya. Sesi di bawah dijalankan di folder rumah seorang pembaca bernama Ayu yang punya folder `latihan` berisi sebuah project kecil.',
      ),
      code(
        'bash',
        `
        $ pwd
        /home/ayu
        $ ls
        Unduhan  latihan
        $ cd latihan/api-catatan
        $ pwd
        /home/ayu/latihan/api-catatan
        $ ls
        package.json  server.js
        $ cd ..
        $ pwd
        /home/ayu/latihan
        `,
        {
          caption:
            'Tanda `$` di awal baris adalah prompt, jangan ikut diketik. Baris tanpa `$` adalah balasan dari terminal.',
        },
      ),
      p(
        'Tiga perintah itu sudah cukup untuk berpindah ke mana pun. `pwd` menjawab "di mana aku", `ls` menjawab "ada apa di sini", dan `cd` memindahkan kamu. Perhatikan bahwa `cd latihan/api-catatan` adalah path relatif, jadi ia hanya berhasil karena saat itu Ayu sedang berdiri di `/home/ayu`. Dari folder lain, perintah yang sama akan gagal.',
      ),
      code(
        'bash',
        `
        $ cd ~
        $ cd api-catatan
        bash: cd: api-catatan: No such file or directory
        `,
      ),
      p(
        'Pesan itu tidak berarti folder `api-catatan` hilang. Ia berarti tidak ada folder bernama `api-catatan` **di tempat kamu sedang berdiri**, yaitu `/home/ayu`. Foldernya ada di `/home/ayu/latihan/api-catatan`. Jalan keluarnya ada dua, pindah dulu ke `latihan`, atau tulis path absolutnya. Kebiasaan menjalankan `pwd` setiap kali bingung menyelesaikan sebagian besar kasus seperti ini dalam satu detik.',
      ),

      h2('Spasi di nama folder'),
      p(
        'Shell memakai spasi untuk memisahkan perintah dari argumennya. Akibatnya nama folder yang mengandung spasi dibaca sebagai dua argumen terpisah, dan `cd` hanya menerima satu.',
      ),
      code(
        'bash',
        `
        $ cd Project Belajar
        bash: cd: too many arguments
        $ cd "Project Belajar"
        $ pwd
        /home/ayu/latihan/Project Belajar
        `,
      ),
      p(
        'Tanda kutip membuat shell memperlakukan `Project Belajar` sebagai satu nama utuh. Cara lain adalah menulis garis miring terbalik sebelum spasinya, `Project\\ Belajar`, yang artinya sama. Untuk folder project baru, kebiasaan yang lebih tenang adalah tidak memakai spasi sama sekali dan memakai tanda hubung seperti `project-belajar`, sebab banyak skrip dan alat lain mengalami masalah yang sama dengan spasi.',
      ),

      h2('Kenapa terminal tidak mengenal sebuah perintah'),
      p(
        'Setiap kali kamu mengetik sebuah nama seperti `node`, shell mencarinya di folder-folder yang terdaftar di variabel `PATH`, berurutan dari kiri. Perintah `command -v` memperlihatkan di mana shell akhirnya menemukannya.',
      ),
      code(
        'bash',
        `
        $ command -v node
        /home/ayu/.nvm/versions/node/v24.21.0/bin/node
        $ echo $PATH
        /home/ayu/.nvm/versions/node/v24.21.0/bin:/usr/local/bin:/usr/bin:/bin
        `,
        {
          caption:
            'Node di mesin ini dipasang lewat nvm, sehingga foldernya ada di dalam folder rumah. Cara memasangnya dibahas di sub-bab berikutnya.',
        },
      ),
      p(
        'Folder pertama di `PATH` adalah folder milik nvm, dan di situlah `node` ditemukan. Sekarang bandingkan dengan dua kegagalan di bawah. Yang pertama salah ketik, sehingga nama `nodee` memang tidak ada di folder mana pun. Yang kedua dijalankan di shell yang `PATH`-nya tidak memuat folder Node, seperti terminal di mesin yang belum pernah memasang Node.',
      ),
      code(
        'bash',
        `
        $ nodee -v
        bash: nodee: command not found
        $ echo $?
        127

        $ node -v
        bash: node: command not found
        $ echo $?
        127
        `,
      ),
      p(
        'Pesannya sama persis dan exit code-nya juga sama, yaitu `127`, angka yang khusus dipakai Bash untuk "perintah tidak ditemukan". Yang berbeda hanya penyebabnya. Karena itu langkah pertama saat bertemu `command not found` adalah memeriksa ejaan, lalu menjalankan `command -v nama-program`. Bila `command -v` tidak mencetak apa pun, programnya memang belum terpasang atau foldernya belum masuk `PATH`.',
      ),

      h2('Exit code, cara sebuah program melapor'),
      p(
        'Tulisan merah di layar ditujukan untuk manusia. Mesin membaca hal lain, yaitu exit code. Kebiasaan membaca angka ini akan sangat berguna nanti ketika skrip atau pipeline CI berhenti tanpa pesan yang jelas.',
      ),
      code(
        'bash',
        `
        $ ls
        mulai.sh  server.js
        $ echo $?
        0
        $ ls berkas-yang-tidak-ada
        ls: cannot access 'berkas-yang-tidak-ada': No such file or directory
        $ echo $?
        2
        $ ./mulai.sh
        bash: ./mulai.sh: Permission denied
        $ echo $?
        126
        $ chmod +x mulai.sh
        $ ./mulai.sh
        siap
        `,
      ),
      table(
        ['Kode', 'Artinya', 'Contoh di atas'],
        [
          ['`0`', 'Berhasil', '`ls` biasa'],
          [
            '`1` sampai `125`',
            'Gagal, dengan arti yang ditentukan program itu sendiri',
            '`ls` mengembalikan `2` untuk file yang tidak ada',
          ],
          [
            '`126`',
            'Programnya ditemukan tetapi tidak boleh dijalankan',
            '`mulai.sh` sebelum diberi izin eksekusi',
          ],
          ['`127`', 'Programnya tidak ditemukan sama sekali', '`nodee` yang salah ketik'],
          [
            '`128` ditambah nomor sinyal',
            'Program dihentikan oleh sebuah sinyal',
            '`130` untuk Ctrl+C, karena nomor `SIGINT` adalah 2',
          ],
        ],
        'Arti 126, 127, dan 128 ditambah nomor sinyal berasal dari manual resmi Bash. Seluruh contohnya dijalankan.',
      ),

      h2('Server yang menyala, menahan port, lalu dihentikan'),
      p(
        'Sebuah server berbeda dari perintah biasa. Ia tidak selesai dengan sendirinya, melainkan terus berjalan dan menahan sebuah port sampai kamu menghentikannya. File `server.js` di bawah hanya membalas tulisan `halo`, tetapi cukup untuk melihat seluruh siklusnya.',
      ),
      code(
        'js',
        `
        const http = require('node:http');
        const port = Number(process.env.PORT ?? 3000);
        http.createServer((req, res) => res.end('halo\\n')).listen(port, () => {
          console.log(\`Server jalan di http://localhost:\${port} (PID \${process.pid})\`);
        });
        `,
        { filename: 'server.js' },
      ),
      code(
        'bash',
        `
        $ node server.js
        Server jalan di http://localhost:3000 (PID 54350)
        `,
        {
          caption:
            'Terminal ini sekarang dipakai oleh server. Prompt `$` tidak kembali sampai server dihentikan.',
        },
      ),
      p(
        'Buka terminal kedua untuk menguji server itu dengan `curl`. Opsi `-i` membuat `curl` ikut menampilkan header balasan, bukan hanya isinya.',
      ),
      code(
        'bash',
        `
        $ curl -i http://localhost:3000
        HTTP/1.1 200 OK
        Date: Thu, 08 Oct 2026 13:58:13 GMT
        Connection: keep-alive
        Keep-Alive: timeout=5
        Content-Length: 5

        halo
        `,
      ),
      p(
        'Kembali ke terminal pertama dan tekan Ctrl+C. Server berhenti, port 3000 dilepas, dan prompt muncul lagi. Membaca exit code-nya memperlihatkan angka `130`. Bila sesudah itu kamu menjalankan `curl` yang sama, sambungannya ditolak karena tidak ada lagi yang menunggu di port itu.',
      ),
      code(
        'bash',
        `
        $ curl http://localhost:3000
        curl: (7) Failed to connect to localhost port 3000 after 0 ms: Couldn't connect to server
        `,
      ),

      h2('Environment variable untuk satu perintah'),
      p(
        'File `server.js` di atas membaca `process.env.PORT`. Nilai itu bisa diberikan langsung di depan perintah, dan hanya berlaku untuk perintah itu saja. Cara ini akan terus dipakai di bab-bab berikutnya untuk memberi tahu aplikasi port mana, database mana, atau mode apa yang dipakai.',
      ),
      code(
        'bash',
        `
        $ PORT=4000 node -e 'console.log("PORT =", process.env.PORT)'
        PORT = 4000
        $ node -e 'console.log("PORT =", process.env.PORT)'
        PORT = undefined
        `,
      ),
      p(
        'Baris kedua membuktikan nilainya tidak menempel. Begitu perintah pertama selesai, `PORT` lenyap. Bila sebuah nilai harus berlaku untuk banyak perintah dalam satu sesi terminal, pakai `export PORT=4000`. Konfigurasi yang harus bertahan lebih lama dari satu sesi disimpan di file `.env`, yang dibahas di bab Fondasi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Folder project yang dipakai untuk menyusun materi ini bernama `Project VSCode`, lengkap dengan spasinya. Menyalin path itu apa adanya ke perintah `cd` menghasilkan error yang sama persis dengan contoh `Project Belajar` di atas. Hal kecil seperti ini sering terjadi di dunia nyata, sebab nama folder dibuat lewat file manager yang tidak peduli spasi, sedangkan terminal sangat peduli.',
      ),
      p(
        'Kasus yang lebih sering lagi adalah server yang lupa dihentikan. Kamu menjalankan `node server.js` di sebuah tab terminal, pindah ke tab lain, lalu sejam kemudian menjalankan perintah yang sama. Terminal tab kedua langsung menolak.',
      ),
      code(
        'bash',
        `
        $ node server.js
        node:events:487
              throw er; // Unhandled 'error' event
              ^

        Error: listen EADDRINUSE: address already in use :::3000
            at Server.setupListenHandle [as _listen2] (node:net:2167:16)
            at listenInCluster (node:net:2224:12)
            at Server.listen (node:net:2344:7)
            at Object.<anonymous> (/home/ayu/latihan/server.js:3:52)
        ...
          code: 'EADDRINUSE',
          errno: -98,
          syscall: 'listen',
          address: '::',
          port: 3000
        }

        Node.js v26.5.0
        `,
        {
          caption:
            'Baris di tengah jejaknya dipotong. Yang dipertahankan adalah baris pertama dan baris yang menunjuk file-mu sendiri, karena dua baris itulah yang perlu dibaca.',
        },
      ),
      p(
        'Pesan penting ada di baris yang diawali `Error:`, yaitu `address already in use :::3000`. Tiga titik dua di depan angka 3000 adalah cara Node menulis "semua alamat jaringan". Baris `server.js:3:52` menunjuk tempat `listen` dipanggil di file-mu. Langkah berikutnya adalah mencari siapa yang sedang memakai port itu.',
      ),
      code(
        'bash',
        `
        $ ss -ltnp | grep ':3000 '
        LISTEN 0 511 *:3000 *:* users:(("node-MainThread",pid=54350,fd=21))
        $ kill 54350
        `,
        {
          caption:
            'Bila perintah `ss` tidak ada di sistemmu, `lsof -nP -iTCP:3000 -sTCP:LISTEN` memberi jawaban yang sama. Di mesin ini ia menampilkan kolom `COMMAND`, `PID`, dan `NAME` untuk process yang sama.',
        },
      ),
      p(
        'Kolom `pid=54350` adalah nomor yang sama dengan yang dicetak `server.js` saat ia menyala. Itulah sebabnya contoh server di sub-bab ini sengaja mencetak PID-nya sendiri. Sesudah `kill`, port 3000 bebas dan server baru bisa dijalankan. Bila server lama ternyata masih kamu butuhkan, jalan yang lebih baik adalah menjalankan server baru di port lain dengan `PORT=3001 node server.js`.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Seluruh pesan di bawah dihasilkan dengan menjalankannya di Bash. Pola membacanya selalu sama, yaitu cari dulu siapa yang menulis pesan itu, lalu cari kata kunci penyebabnya.',
      ),
      code(
        'text',
        `
        bash: cd: too many arguments
        bash: cd: api-catatan: No such file or directory
        bash: nodee: command not found
        bash: ./mulai.sh: Permission denied
        Error: listen EADDRINUSE: address already in use :::3000
        curl: (7) Failed to connect to localhost port 3000 after 0 ms: Couldn't connect to server
        `,
      ),
      p(
        'Empat pesan pertama diawali `bash:`, artinya yang menolak adalah shell, sebelum programmu sempat berjalan. Kata sesudahnya menyebut perintah yang bermasalah, dan bagian terakhir menyebut alasannya. Pesan kelima datang dari Node, sehingga programmu sudah berjalan dan baru gagal saat meminta port. Pesan keenam datang dari `curl` di sisi pemanggil, dan angka `(7)` adalah exit code `curl` untuk "tidak bisa menyambung".',
      ),
      p(
        'Pembedaan ini penting karena menentukan di mana kamu mencari. Kesalahan dari `bash:` hampir selalu soal folder, ejaan, `PATH`, atau izin file. Kesalahan dari program soal kode atau lingkungannya. Kesalahan dari `curl` soal apakah ada server yang menunggu di alamat itu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cd: too many arguments`',
            'Nama folder berspasi dibaca sebagai dua argumen',
            'Bungkus dengan tanda kutip, atau hindari spasi di nama folder',
          ],
          [
            '`No such file or directory`',
            'Path relatif dihitung dari folder yang salah',
            'Jalankan `pwd` dulu, lalu pindah folder atau pakai path absolut',
          ],
          [
            '`command not found`',
            'Salah ketik, atau programnya belum ada di `PATH`',
            'Periksa ejaan, lalu `command -v nama-program`',
          ],
          [
            '`Permission denied`',
            'File skrip belum diberi izin eksekusi',
            '`chmod +x nama-berkas`',
          ],
          [
            '`EADDRINUSE`',
            'Port sudah ditahan process lain, sering milikmu sendiri',
            'Cari PID dengan `ss` atau `lsof`, lalu `kill`, atau pakai port lain',
          ],
          [
            '`curl: (7) Failed to connect`',
            'Tidak ada server yang menunggu di port itu',
            'Pastikan servernya menyala dan port-nya sama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kebanyakan kesalahan di terminal bukan kesalahan pemahaman, melainkan kebiasaan yang terbawa dari cara memakai komputer dengan mouse.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan perintah tanpa tahu sedang di folder mana',
            'Di file manager, kamu selalu melihat folder yang sedang dibuka',
            'Terminal tidak menampilkan folder dengan sendirinya. Satu `pwd` mencegah sebagian besar error `No such file or directory`',
          ],
          [
            'Menutup jendela terminal untuk menghentikan server',
            'Jendelanya tertutup, jadi programnya pasti berhenti',
            'Di sebagian kasus process-nya tetap hidup di belakang dan terus menahan port. Ctrl+C dulu, baru tutup jendelanya',
          ],
          [
            'Membuka terminal lama sesudah memasang program baru',
            'Programnya sudah terpasang',
            'Terminal yang sudah terbuka memakai `PATH` lama. Buka terminal baru atau muat ulang pengaturan shell',
          ],
          [
            'Menyalin perintah beserta tanda `$`-nya',
            'Itu bagian dari contoh',
            'Tanda `$` adalah prompt, bukan bagian perintah. Bash akan mencoba menjalankan program bernama `$`',
          ],
          [
            'Menganggap tidak ada pesan berarti berhasil',
            'Tidak ada yang merah di layar',
            'Sebagian program gagal dengan diam. Exit code dari `echo $?` adalah jawaban yang pasti',
          ],
          [
            'Membunuh process tanpa memeriksa PID-nya',
            'Yang penting port-nya bebas',
            'PID yang salah bisa menghentikan program lain yang sedang kamu pakai. Pastikan PID dari `ss` atau `lsof` cocok dengan server yang dimaksud',
          ],
        ],
      ),
      p(
        'Baris kedua paling sering membuang waktu, karena gejalanya baru muncul jauh sesudah penyebabnya. Server yang tertinggal tidak memberi tanda apa pun sampai kamu menjalankan server baru di port yang sama, dan pada saat itu kamu sudah lupa pernah membukanya. Biasakan menghentikan server dengan Ctrl+C sebelum menutup apa pun.',
      ),
      callout(
        'tip',
        'Satu kebiasaan yang menyelamatkan paling banyak waktu',
        'Saat sebuah perintah gagal dan kamu tidak tahu kenapa, jalankan tiga perintah ini berurutan sebelum mencari di internet. `pwd` untuk memastikan foldernya, `ls` untuk memastikan file-nya ada, dan `command -v nama-program` untuk memastikan programnya dikenali. Ketiganya menjawab sebagian besar error yang diawali `bash:`.',
      ),

      references(
        {
          label: 'Command line crash course',
          href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line',
          source: 'MDN',
          note: 'Pengantar terminal untuk developer web, termasuk alasan memakai WSL di Windows',
        },
        {
          label: 'How to install Linux on Windows with WSL',
          href: 'https://learn.microsoft.com/en-us/windows/wsl/install',
          source: 'Microsoft Learn',
          note: 'Langkah resmi `wsl --install` untuk pembaca Windows',
        },
        {
          label: 'Exit Status',
          href: 'https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html',
          source: 'GNU Bash Reference Manual',
          note: 'Sumber arti exit code 126, 127, dan 128 ditambah nomor sinyal',
        },
        {
          label: 'Common system errors',
          href: 'https://nodejs.org/api/errors.html',
          source: 'Node.js Docs',
          note: 'Penjelasan resmi `EADDRINUSE` dan error sistem lain yang dilaporkan Node',
        },
        {
          label: 'process.env',
          href: 'https://nodejs.org/api/process.html',
          source: 'Node.js Docs',
          note: 'Cara Node membaca environment variable dan menerima sinyal seperti `SIGINT`',
        },
      ),
    ],
  ),

  written(
    'memasang-node',
    'Memasang Node.js dan npm',
    23,
    'Memilih versi yang tepat, memasangnya lewat version manager, dan mengenali error npm yang paling sering muncul.',
    [
      p(
        'Kamu memasang Node dari situsnya beberapa bulan lalu. Hari ini kamu mengunduh project milik teman, menjalankan `npm install`, lalu langsung ditolak dengan pesan `EBADENGINE` dan `Not compatible with your version of node`. Teman kamu memakai versi yang lebih baru, dan komputermu hanya punya satu versi yang terpasang permanen. Situasi ini sangat biasa, dan cara menghindarinya sejak awal adalah memasang Node lewat sebuah version manager.',
      ),
      p(
        'Sub-bab ini memasang Node versi 24 lewat `nvm`, menyiapkan project pertama dengan `npm`, lalu membahas tiga error npm yang hampir pasti kamu temui. Status versi diambil dari tabel rilis resmi Node.js per 8 Oktober 2026, dan seluruh keluaran dihasilkan dengan menjalankannya.',
      ),

      terms(
        {
          term: 'Node.js',
          meaning:
            'Program yang menjalankan JavaScript di luar browser, sehingga JavaScript bisa dipakai untuk membuat server, skrip, dan alat baris perintah. Dibaca "nod jey es". Bahasanya sama dengan yang kamu pakai di frontend, yang berbeda adalah lingkungannya. Di Node tidak ada `document` atau `window`, tetapi ada akses ke file, jaringan, dan proses, misalnya modul `node:http` yang dipakai `server.js` di sub-bab sebelumnya.',
        },
        {
          term: 'npm',
          meaning:
            'Singkatan dari *Node Package Manager*, alat yang ikut terpasang bersama Node untuk memasang library, mencatat kebutuhan project di `package.json`, dan menjalankan script. Dibaca huruf per huruf. Saat kamu mengetik `npm install express`, npm mengunduh library itu ke folder `node_modules` dan mencatatnya.',
        },
        {
          term: 'npx',
          meaning:
            'Alat pendamping npm untuk menjalankan program dari sebuah paket tanpa memasangnya secara permanen. Contohnya `npx prettier --check .` menjalankan Prettier dari project saat ini. Ia ikut terpasang bersama npm, dan versinya mengikuti versi npm seperti terlihat di keluaran pemasangan di bawah.',
        },
        {
          term: 'LTS',
          meaning:
            'Singkatan dari *Long Term Support*, status versi Node yang dijamin menerima perbaikan bug penting dalam jangka panjang. Dokumentasi resmi Node menyebut perbaikan itu umumnya berlangsung sampai 30 bulan, dan menyatakan aplikasi produksi sebaiknya hanya memakai versi LTS. Per 8 Oktober 2026, versi LTS terbaru adalah 24.21.0 dengan nama sandi *Krypton*.',
        },
        {
          term: 'Current dan EOL',
          meaning:
            'Dua status versi lain di tabel rilis Node. *Current* adalah versi terbaru yang baru dirilis dan belum berstatus LTS, misalnya 26.11.1 per tanggal yang sama. *EOL*, singkatan dari *End of Life*, adalah versi yang sudah tidak menerima perbaikan sama sekali, termasuk perbaikan keamanan, misalnya 25, 23, dan 21. Untuk belajar dan untuk produksi, pilih LTS.',
        },
        {
          term: 'version manager (nvm)',
          meaning:
            'Program untuk memasang beberapa versi Node berdampingan lalu berpindah di antaranya. `nvm` singkatan dari *Node Version Manager*, dan menjadi salah satu cara pemasangan yang tercantum di halaman unduh resmi Node. Setiap versi disimpan di folder sendiri di dalam `~/.nvm`, sehingga memasang versi baru tidak menimpa versi lama.',
        },
        {
          term: '.nvmrc',
          meaning:
            'File teks kecil di folder project yang isinya hanya nomor versi Node, misalnya `24`. Saat kamu menjalankan `nvm use` di folder itu, nvm membaca file ini dan berpindah ke versi yang diminta. File ini ikut di-commit, sehingga semua orang di tim memakai versi yang sama tanpa perlu saling bertanya.',
        },
        {
          term: 'package.json',
          meaning:
            'File JSON di akar project yang menjadi kartu identitasnya. Isinya nama project, daftar library yang dibutuhkan, script yang bisa dijalankan, dan aturan lain seperti `type` dan `engines`. Hampir semua perintah npm mencari file ini di direktori kerja, dan gagal bila tidak menemukannya.',
        },
        {
          term: 'engines',
          meaning:
            'Bagian di `package.json` yang menyebut versi Node yang dibutuhkan project, misalnya `"engines": { "node": ">=24" }`. Secara bawaan npm hanya menampilkan peringatan bila versinya tidak cocok. Dengan opsi `engine-strict`, npm menolak memasang sama sekali dan menampilkan error `EBADENGINE`.',
        },
        {
          term: 'npm script',
          meaning:
            'Perintah pendek yang didaftarkan di bagian `scripts` di `package.json`, lalu dijalankan dengan `npm run nama-script`. Contohnya script `dev` berisi `node --watch server.js`. Gunanya supaya semua orang menjalankan project dengan perintah yang sama, tanpa perlu menghafal opsi panjangnya.',
        },
      ),

      h2('Memilih versi, LTS dan bukan yang terbaru'),
      p(
        'Situs Node selalu menampilkan dua versi, dan pemula sering memilih yang nomornya lebih besar karena terasa lebih baik. Tabel rilis resmi memperlihatkan kenapa itu bukan pilihan yang aman.',
      ),
      table(
        ['Versi', 'Nama sandi', 'Status', 'Artinya untukmu'],
        [
          [
            '26.11.1',
            'tidak ada',
            'Current',
            'Terbaru, belum LTS. Library mungkin belum mendukungnya',
          ],
          ['24.21.0', 'Krypton', 'LTS', 'Pilihan untuk belajar dan untuk produksi'],
          ['22.23.3', 'Jod', 'LTS', 'Masih didukung, dipakai banyak project yang sudah berjalan'],
          [
            '25, 23, 21',
            'tidak ada',
            'EOL',
            'Tidak lagi menerima perbaikan apa pun, jangan dipakai',
          ],
        ],
        'Diambil dari tabel rilis resmi Node.js pada 8 Oktober 2026. Status berubah seiring waktu, jadi periksa tabelnya lagi saat kamu membaca ini.',
      ),
      p(
        'Dokumentasi resmi menuliskannya tanpa ragu, yaitu aplikasi produksi sebaiknya hanya memakai versi LTS. Sampai versi 26, aturannya sederhana. Versi bernomor genap menjadi LTS, sedangkan versi bernomor ganjil berhenti didukung enam bulan sesudah rilis. Halaman yang sama mengumumkan aturan ini berubah mulai Node 27, yaitu setiap versi mayor akan menjadi LTS sesudah enam bulan pertamanya. Karena itu jangan menghafal ganjil dan genap, melainkan biasakan membaca kolom status di tabel resminya. Seluruh materi Backend memakai Node 24.',
      ),

      h2('Kenapa lewat version manager'),
      p(
        'Bayangkan sebuah kotak perkakas berlaci. Tiap laci berisi satu versi Node, dan file `.nvmrc` adalah label di pintu ruang kerja yang menyebut laci mana yang dipakai di ruangan itu. Kamu bisa punya Node 22 untuk project lama dan Node 24 untuk project baru tanpa saling mengganggu. Batas analogi ini perlu diingat. Berbeda dengan laci sungguhan, perpindahan versi lewat `nvm use` hanya berlaku di jendela terminal yang sedang kamu pakai. Terminal lain yang terbuka bersamaan tetap memakai versi bawaannya.',
      ),
      p(
        'Halaman unduh resmi Node menyediakan beberapa cara pemasangan, dan nvm salah satunya. Pembaca macOS, Linux, dan Windows lewat WSL mengetik perintah yang sama. Tiga baris pertama di bawah disalin dari halaman unduh resmi Node.js dan **tidak dijalankan** di mesin penyusun materi ini, sebab mesin ini sudah memakai nvm sejak sebelumnya. Seluruh langkah sesudahnya dijalankan.',
      ),
      code(
        'bash',
        `
        # Download and install nvm:
        curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash

        # in lieu of restarting the shell
        \\. "$HOME/.nvm/nvm.sh"

        # Download and install Node.js:
        nvm install 24
        `,
        {
          caption:
            'Komentar dibiarkan dalam bahasa aslinya karena disalin persis dari halaman unduh resmi. Baris kedua memuat nvm ke terminal yang sedang terbuka, sebagai pengganti membuka terminal baru.',
        },
      ),
      code(
        'bash',
        `
        $ nvm install 24
        Downloading and installing node v24.21.0...
        Downloading https://nodejs.org/dist/v24.21.0/node-v24.21.0-linux-x64.tar.xz...
        Computing checksum with sha256sum
        Checksums matched!
        Now using node v24.21.0 (npm v11.19.0)
        Creating default alias: default -> 24 (-> v24.21.0 *)
        $ node -v
        v24.21.0
        $ npm -v
        11.19.0
        $ npx -v
        11.19.0
        `,
      ),
      p(
        'Perhatikan dua baris tengah. nvm tidak hanya mengunduh, tetapi juga menghitung *checksum*, yaitu sidik jari file yang diunduh, lalu mencocokkannya dengan sidik jari yang diterbitkan Node. `Checksums matched!` berarti file yang sampai di komputermu sama persis dengan yang diterbitkan, tidak rusak di jalan dan tidak diganti pihak lain. Baris terakhir menjadikan versi 24 sebagai bawaan untuk setiap terminal baru.',
      ),

      h2('Satu project, satu versi'),
      p(
        'Simpan nomor versi di file `.nvmrc` di folder project. Siapa pun yang membuka project itu cukup menjalankan `nvm use` tanpa harus tahu versinya.',
      ),
      code(
        'bash',
        `
        $ cd ~/latihan/api-catatan
        $ echo 24 > .nvmrc
        $ nvm use
        Found '/home/ayu/latihan/api-catatan/.nvmrc' with version <24>
        Now using node v24.21.0 (npm v11.19.0)
        $ nvm current
        v24.21.0
        `,
      ),

      h2('package.json, tempat project menyebut kebutuhannya'),
      p(
        'Setiap project Node dimulai dari `package.json`. Perintah `npm init -y` membuatnya dengan nilai bawaan, lalu `npm pkg set` mengubah isinya tanpa perlu membuka editor. Tiga pengaturan di bawah akan kamu pakai sepanjang kategori Backend.',
      ),
      code(
        'bash',
        `
        $ npm init -y
        $ npm pkg set type=module engines.node='>=24' scripts.dev='node --watch server.js'
        $ cat package.json
        {
          "name": "api-catatan",
          "version": "1.0.0",
          "description": "",
          "main": "index.js",
          "scripts": {
            "test": "echo \\"Error: no test specified\\" && exit 1",
            "dev": "node --watch server.js"
          },
          "keywords": [],
          "author": "",
          "license": "ISC",
          "type": "module",
          "engines": {
            "node": ">=24"
          }
        }
        `,
      ),
      table(
        ['Pengaturan', 'Artinya', 'Akibatnya'],
        [
          [
            '`"type": "module"`',
            'File `.js` di project ini ditulis dengan sintaks `import` dan `export`',
            '`require()` tidak lagi tersedia di file `.js`, seperti yang terlihat di bagian error nanti',
          ],
          [
            '`"engines"`',
            'Project ini membutuhkan Node 24 atau lebih baru',
            'npm memberi peringatan, atau menolak bila `engine-strict` dinyalakan',
          ],
          [
            '`"scripts"`',
            'Daftar perintah pendek untuk project ini',
            '`npm run dev` menjalankan `node --watch server.js`',
          ],
        ],
      ),
      p(
        'Opsi `--watch` membuat Node menjalankan ulang server setiap kali file-nya berubah. Kamu tidak perlu menghentikan dan menyalakan server dengan tangan setiap kali menyimpan perubahan.',
      ),
      code(
        'bash',
        `
        $ npm run dev

        > api-catatan@1.0.0 dev
        > node --watch server.js

        Server jalan di http://localhost:3000 (PID 68469)
        `,
        {
          caption:
            'Dua baris yang diawali tanda lebih besar dicetak npm untuk memberi tahu script mana dan perintah apa yang sedang dijalankan.',
        },
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke situasi di pembuka. Project teman kamu menuliskan `"engines": { "node": ">=30" }` di `package.json`. Di bawah ini perintah yang sama dijalankan dua kali dengan Node 24, pertama tanpa `--engine-strict` lalu dengan opsi itu. Bandingkan exit code-nya.',
      ),
      code(
        'bash',
        `
        $ npm install
        npm warn EBADENGINE Unsupported engine {
        npm warn EBADENGINE   package: 'api-catatan@1.0.0',
        npm warn EBADENGINE   required: { node: '>=30' },
        npm warn EBADENGINE   current: { node: 'v24.21.0', npm: '11.19.0' }
        npm warn EBADENGINE }

        up to date in 276ms
        $ echo $?
        0

        $ npm install --engine-strict
        npm error code EBADENGINE
        npm error engine Unsupported engine
        npm error engine Not compatible with your version of node/npm: api-catatan@1.0.0
        npm error notsup Not compatible with your version of node/npm: api-catatan@1.0.0
        npm error notsup Required: {"node":">=30"}
        npm error notsup Actual:   {"node":"v24.21.0","npm":"11.19.0"}
        `,
      ),
      p(
        'Perintah pertama hanya memberi peringatan berawalan `npm warn`, lalu selesai dengan kode `0` seolah tidak ada masalah. Inilah bahayanya, sebab peringatan kuning mudah terlewat di antara ratusan baris keluaran pemasangan. Perintah kedua menolak dengan `npm error`. Pada keluaran kedua, dua baris terakhir adalah jawaban lengkapnya. `Required` menyebut apa yang diminta project, dan `Actual` menyebut apa yang terpasang di komputermu. Bila versi yang diminta memang ada, jalan keluarnya `nvm install` versi itu lalu `nvm use`, tanpa mengganggu project lain. Bila versi yang diminta belum ada, seperti angka 30 di contoh ini, berarti isi `engines`-nya keliru, dan yang perlu diperbaiki adalah `package.json`, bukan komputermu.',
      ),
      p(
        'Kasus kedua sering terjadi sesudah mengikuti tutorial yang menambahkan `"type": "module"`, lalu menyalin contoh server lama yang memakai `require`. Script `dev` menyala, tetapi servernya tidak.',
      ),
      code(
        'bash',
        `
        $ npm run dev

        > api-catatan@1.0.0 dev
        > node --watch server.js

        file:///home/ayu/latihan/api-catatan/server.js:1
        const http = require('node:http');
                     ^

        ReferenceError: require is not defined in ES module scope, you can use import instead
        This file is being treated as an ES module because it has a '.js' file extension and '/home/ayu/latihan/api-catatan/package.json' contains "type": "module". To treat it as a CommonJS script, rename it to use the '.cjs' file extension.
            at file:///home/ayu/latihan/api-catatan/server.js:1:14

        Node.js v24.21.0
        Failed running 'server.js'. Waiting for file changes before restarting...
        Change detected in '/home/ayu/latihan/api-catatan/server.js'
        Restarting 'server.js'
        Server jalan di http://localhost:3000 (PID 70112)
        `,
        {
          caption:
            'Tiga baris terakhir muncul sesudah baris pertama `server.js` diganti menjadi `import` lalu disimpan, tanpa menjalankan ulang `npm run dev`.',
        },
      ),
      p(
        'Pesannya menjelaskan dirinya sendiri dengan sangat lengkap. File `.js` dianggap ES module karena `package.json` berisi `"type": "module"`, dan di ES module tidak ada `require`. Ada dua perbaikan yang ditawarkan, yaitu menulis ulang dengan `import`, atau mengganti nama file menjadi `.cjs`. Untuk project baru, pilih yang pertama. Baris terakhir juga perlu dibaca. Berkat `--watch`, process-nya tidak berhenti, melainkan menunggu file-nya diubah. Tiga baris terakhir memperlihatkan apa yang terjadi begitu baris pertama diganti `import http from \'node:http\';` lalu disimpan. Node mendeteksi perubahannya, menjalankan ulang, dan server menyala tanpa kamu menyentuh terminal. Perbedaan dua sistem modul ini dibahas tuntas di sub-bab Modul pada bab Express.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Tiga error di bawah dihasilkan dengan Node 24.21.0 dan npm 11.19.0. Ketiganya ditulis npm dengan awalan `npm error`, sehingga mudah dibedakan dari error milik programmu sendiri.',
      ),
      code(
        'bash',
        `
        $ cd ~/latihan
        $ npm run dev
        npm error code ENOENT
        npm error syscall open
        npm error path /home/ayu/latihan/package.json
        npm error errno -2
        npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/home/ayu/latihan/package.json'
        npm error enoent This is related to npm not being able to find a file.
        npm error enoent
        npm error A complete log of this run can be found in: /home/ayu/.npm/_logs/2026-10-08T14_01_43_482Z-debug-0.log
        `,
      ),
      p(
        '`ENOENT` singkatan dari *Error NO ENTry*, artinya file yang dicari tidak ada. Baris `path` menyebut persis file apa yang dicari, yaitu `package.json` di folder `latihan`. Project-nya ada satu folder lebih dalam, di `latihan/api-catatan`. Ini kesalahan folder yang sama dengan `No such file or directory` di sub-bab terminal, hanya kali ini yang melaporkan adalah npm.',
      ),
      code(
        'bash',
        `
        $ npm run devv
        npm error Missing script: "devv"
        npm error
        npm error Did you mean this?
        npm error   npm run dev # run the "dev" package script
        npm error
        npm error To see a list of scripts, run:
        npm error   npm run
        `,
      ),
      p(
        'npm cukup baik hati untuk salah ketik. Ia menyebut script yang mirip dan memberi tahu cara melihat seluruh daftar script dengan `npm run` tanpa nama. Biasakan menjalankan `npm run` saja setiap kali membuka project baru, supaya kamu tahu perintah apa saja yang disediakan pembuatnya.',
      ),
      code(
        'bash',
        `
        $ node -v
        bash: node: command not found
        `,
        {
          caption:
            'Terjadi di terminal yang sudah terbuka sebelum nvm dipasang. Terminal itu belum memuat nvm, sehingga folder Node belum ada di PATH-nya.',
        },
      ),
      p(
        'Error ketiga bukan dari npm melainkan dari shell, dan biasanya muncul tepat sesudah pemasangan. Skrip pemasangan nvm menambahkan beberapa baris ke file pengaturan shell, tetapi baris itu baru dibaca oleh terminal yang dibuka sesudahnya. Itulah gunanya baris `\\. "$HOME/.nvm/nvm.sh"` di perintah resmi tadi, yang komentarnya berbunyi *in lieu of restarting the shell*, artinya sebagai pengganti membuka ulang terminal.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`npm error code ENOENT` pada `package.json`',
            'Perintah dijalankan di folder yang bukan akar project',
            'Pindah ke folder yang berisi `package.json`',
          ],
          [
            '`Missing script`',
            'Nama script salah ketik atau memang tidak ada',
            'Jalankan `npm run` untuk melihat daftarnya',
          ],
          [
            '`EBADENGINE`',
            'Versi Node tidak memenuhi `engines` project',
            '`nvm install` versi yang diminta lalu `nvm use`',
          ],
          [
            '`require is not defined in ES module scope`',
            '`package.json` berisi `"type": "module"` tetapi kodenya memakai `require`',
            'Ganti dengan `import`, atau ganti nama file menjadi `.cjs`',
          ],
          [
            '`node: command not found` sesudah memasang nvm',
            'Terminal dibuka sebelum nvm terpasang',
            'Buka terminal baru, atau muat nvm dengan `\\. "$HOME/.nvm/nvm.sh"`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Sebagian besar masalah pemasangan Node berasal dari keputusan kecil di awal yang baru terasa akibatnya berminggu-minggu kemudian.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih versi Current karena nomornya paling besar',
            'Yang terbaru pasti yang terbaik',
            'Versi Current belum LTS. Dokumentasi resmi menganjurkan LTS untuk produksi, dan library kadang belum mendukung versi terbaru',
          ],
          [
            'Memasang Node langsung dari situs tanpa version manager',
            'Lebih sederhana, satu kali pasang selesai',
            'Hanya satu versi yang bisa terpasang. Project yang butuh versi lain memaksamu memasang ulang',
          ],
          [
            'Tidak menulis `engines` dan `.nvmrc`',
            'Toh project-nya jalan di komputerku',
            'Rekan setim memakai versi lain tanpa tahu. Bug yang hanya muncul di satu versi jadi sangat sulit dilacak',
          ],
          [
            'Menjalankan npm di folder induk project',
            'Folder project-nya kan ada di dalam situ',
            'npm mencari `package.json` di direktori kerja saja, tidak di folder-folder di bawahnya',
          ],
          [
            'Mencampur `require` dan `"type": "module"`',
            'Contoh dari tutorial lain bisa langsung disalin',
            'Satu project memakai satu sistem modul. Campuran keduanya menghasilkan `require is not defined`',
          ],
          [
            'Mengabaikan baris `Checksums matched!`',
            'Itu cuma keluaran teknis',
            'Itu bukti file yang diunduh asli. Bila suatu saat checksum tidak cocok, hentikan pemasangan, jangan dicoba lagi sembarangan',
          ],
        ],
      ),
      p(
        'Baris ketiga paling mahal akibatnya. Tanpa `engines` dan `.nvmrc`, perbedaan versi tidak memberi tanda apa pun saat project dibuat. Ia baru muncul sebagai bug aneh di komputer orang lain, dan pada saat itu tidak ada yang curiga bahwa penyebabnya sesederhana nomor versi.',
      ),
      callout(
        'tip',
        'Urutan yang aman untuk project baru',
        'Pindah ke folder project, jalankan `echo 24 > .nvmrc` lalu `nvm use`, kemudian `npm init -y`, dan langsung isi `engines` dengan `npm pkg set engines.node=">=24"`. Empat langkah ini memakan waktu kurang dari satu menit dan menutup seluruh masalah perbedaan versi di depan.',
      ),

      references(
        {
          label: 'Download Node.js',
          href: 'https://nodejs.org/en/download',
          source: 'Node.js',
          note: 'Perintah resmi pemasangan lewat nvm yang disalin ke sub-bab ini',
        },
        {
          label: 'Node.js Releases',
          href: 'https://nodejs.org/en/about/previous-releases',
          source: 'Node.js',
          note: 'Tabel status Current, LTS, dan EOL, beserta anjuran memakai LTS untuk produksi',
        },
        {
          label: 'package.json',
          href: 'https://docs.npmjs.com/cli/v11/configuring-npm/package-json',
          source: 'npm Docs',
          note: 'Arti `engines` dan opsi `engine-strict`',
        },
        {
          label: 'npm run',
          href: 'https://docs.npmjs.com/cli/v11/commands/npm-run',
          source: 'npm Docs',
          note: 'Cara npm menjalankan script dan menampilkan daftarnya',
        },
        {
          label: 'Modules: Packages',
          href: 'https://nodejs.org/api/packages.html',
          source: 'Node.js Docs',
          note: 'Arti `"type": "module"` dan perbedaan file `.js`, `.mjs`, dan `.cjs`',
        },
        {
          label: 'Command-line API',
          href: 'https://nodejs.org/api/cli.html',
          source: 'Node.js Docs',
          note: 'Opsi `--watch` yang menjalankan ulang server saat file berubah',
        },
      ),
    ],
  ),

  written(
    'memasang-php-composer',
    'Memasang PHP dan Composer',
    19,
    'Menyiapkan PHP 8.5 dan Composer, mengunci project Laravel ke versi 13, dan membaca pesan ekstensi yang hilang.',
    [
      p(
        'Komputermu ternyata sudah punya PHP dari pemasangan lama. Kamu mengikuti dokumentasi Laravel, menjalankan Composer, lalu ditolak karena `ext-xml` tidak ada. Kamu memasang ekstensi itu, menjalankan lagi, dan kini yang hilang `ext-dom`. Dipasang lagi, lalu `ext-xmlwriter`. Rasanya seperti dikerjai, padahal Composer memang hanya melaporkan kekurangan pertama yang ia temukan.',
      ),
      p(
        'Sub-bab ini menyiapkan PHP dan Composer lewat jalur yang dianjurkan dokumentasi resmi Laravel 13, membuat project yang dikunci ke versi 13, lalu menyalakannya. Pesan error di sini dihasilkan dengan menjalankannya, sebagian di PHP 8.3.6 yang kekurangan ekstensi, sebagian di PHP 8.5.11 dan Composer 2.10.3 di dalam container resmi.',
      ),

      terms(
        {
          term: 'PHP',
          meaning:
            'Bahasa pemrograman yang dirancang untuk web dan menjadi dasar Laravel. Kepanjangannya rekursif, yaitu *PHP Hypertext Preprocessor*, sehingga huruf P pertama merujuk ke nama PHP itu sendiri. Kode PHP dijalankan oleh program bernama `php`, sama seperti JavaScript dijalankan oleh `node`.',
        },
        {
          term: 'PHP CLI',
          meaning:
            'Program `php` yang dijalankan dari terminal, dengan *CLI* singkatan dari *Command Line Interface*. Inilah yang dipakai Composer dan perintah `php artisan`. Ekstensi yang aktif di PHP CLI bisa berbeda dari PHP yang dipakai web server, sehingga selalu periksa dengan `php -m` di terminal yang sama dengan tempat kamu bekerja.',
        },
        {
          term: 'ekstensi PHP',
          meaning:
            'Modul tambahan yang memberi PHP kemampuan tertentu, misalnya `mbstring` untuk teks berbahasa apa pun, `dom` dan `xml` untuk mengolah dokumen, dan `pdo` untuk berbicara dengan database. Ekstensi dipasang terpisah dari PHP-nya. Perintah `php -m` menampilkan daftar yang sedang aktif.',
        },
        {
          term: 'Composer',
          meaning:
            'Pengelola paket untuk PHP, padanan npm di dunia JavaScript. Ia membaca kebutuhan project dari `composer.json`, mengunduh library ke folder `vendor`, dan memeriksa apakah PHP di komputermu memenuhi syarat setiap library, termasuk ekstensi yang dibutuhkan. Pemeriksaan terakhir inilah yang menghasilkan pesan `it is missing from your system`.',
        },
        {
          term: 'composer.json dan vendor',
          meaning:
            '`composer.json` adalah daftar kebutuhan project PHP, padanan `package.json`. Folder `vendor` adalah tempat Composer menyimpan library yang diunduh, padanan `node_modules`. Folder `vendor` tidak di-commit, sebab isinya bisa dibuat ulang kapan saja dengan `composer install`.',
        },
        {
          term: 'php.new',
          meaning:
            'Skrip pemasangan yang dianjurkan dokumentasi Laravel 13. Satu perintah memasang PHP, Composer, dan Laravel installer sekaligus. Dokumentasinya menulis versi PHP 8.5 di alamat perintahnya, dan meminta terminal dibuka ulang sesudah pemasangan.',
        },
        {
          term: 'Laravel Herd',
          meaning:
            'Aplikasi resmi dari tim Laravel untuk macOS dan Windows. Menurut dokumentasinya, Herd sudah membawa PHP, web server Nginx, dan perintah `php`, `composer`, serta `laravel` untuk terminal. Dianjurkan bagi yang lebih nyaman memasang lewat aplikasi daripada lewat perintah.',
        },
        {
          term: 'version constraint (batasan versi)',
          meaning:
            'Cara menyebut rentang versi yang diterima. Tanda `^` dibaca *caret*. Menurut dokumentasi Composer, `^1.2.3` setara dengan versi 1.2.3 atau lebih baru tetapi di bawah 2.0.0. Jadi `laravel/laravel:^13.0` berarti semua versi 13, dan tidak pernah naik ke 14.',
        },
        {
          term: 'artisan',
          meaning:
            'Program baris perintah bawaan setiap project Laravel, berupa file bernama `artisan` di akar project. Dijalankan dengan `php artisan`, misalnya `php artisan serve` untuk menyalakan server lokal. Karena ia file di dalam project, perintah ini hanya bisa dijalankan dari folder project itu.',
        },
        {
          term: 'APP_KEY',
          meaning:
            'Kunci rahasia aplikasi Laravel yang tersimpan di file `.env`, dipakai untuk mengenkripsi cookie dan data lain. Dibuat dengan `php artisan key:generate`. Dokumentasi resminya menganjurkan perintah itu karena ia memakai pembangkit bilangan acak yang aman secara kriptografis. Tanpa kunci ini, halaman pertama pun gagal dengan status 500.',
        },
      ),

      h2('Yang dibutuhkan Laravel 13'),
      p(
        'Dokumentasi resmi Laravel 13 menyebut syaratnya dengan jelas, yaitu PHP 8.3 atau lebih baru dengan tiga belas ekstensi. Sebelum memasang apa pun, periksa dulu PHP yang mungkin sudah ada di komputermu. Hasil di bawah adalah PHP bawaan mesin penyusun materi ini.',
      ),
      code(
        'bash',
        `
        $ php -v
        PHP 8.3.6 (cli) (built: Sep  2 2026 12:56:02) (NTS)
        Copyright (c) The PHP Group
        Zend Engine v4.3.6, Copyright (c) Zend Technologies
            with Zend OPcache v8.3.6, Copyright (c), by Zend Technologies
        `,
      ),
      table(
        ['Ekstensi yang diminta Laravel 13', 'Ada di PHP 8.3.6 mesin ini'],
        [
          ['Ctype, Fileinfo, Filter, Hash', 'Ada'],
          ['OpenSSL, PCRE, PDO, Session, Tokenizer', 'Ada'],
          ['**cURL**', '**Tidak ada**'],
          ['**DOM**', '**Tidak ada**'],
          ['**Mbstring**', '**Tidak ada**'],
          ['**XML**', '**Tidak ada**'],
        ],
        'Daftar ekstensi diambil dari bagian Server Requirements di dokumentasi deployment Laravel 13. Kolom kanan dihasilkan dengan memeriksa keluaran php -m satu per satu.',
      ),
      p(
        'Versinya sudah cukup, tetapi empat ekstensi tidak ada. Inilah keadaan yang paling sering dialami pemula, yaitu PHP terpasang tetapi tidak lengkap. Daripada menambal satu per satu, jalur yang lebih tenang adalah memasang PHP lengkap lewat cara yang dianjurkan dokumentasi.',
      ),

      h2('Memasang lewat jalur resmi'),
      table(
        ['Sistem', 'Cara yang dianjurkan dokumentasi Laravel 13'],
        [
          [
            'Linux, dan Windows lewat WSL',
            '`/bin/bash -c "$(curl -fsSL https://php.new/install/linux/8.5)"`',
          ],
          [
            'macOS',
            '`/bin/bash -c "$(curl -fsSL https://php.new/install/mac/8.5)"`, atau aplikasi Laravel Herd',
          ],
          ['Windows tanpa WSL', 'Aplikasi Laravel Herd'],
        ],
        'Perintah disalin dari dokumentasi instalasi Laravel 13 dan tidak dijalankan di mesin penyusun materi ini, sebab skripnya mengubah pengaturan sistem. Hasil sesudahnya dihasilkan dengan PHP 8.5.11 dan Composer di dalam container resmi.',
      ),
      p(
        'Dokumentasi menambahkan satu kalimat yang mudah terlewat, yaitu sesudah menjalankan perintah itu kamu sebaiknya membuka ulang sesi terminal. Alasannya sama dengan nvm di sub-bab sebelumnya. Folder PHP yang baru baru masuk `PATH` di terminal yang dibuka sesudahnya.',
      ),
      callout(
        'info',
        'Membaca dulu sebelum menjalankan perintah yang mengunduh skrip',
        'Bentuk `curl ... | bash` atau `bash -c "$(curl ...)"` menjalankan skrip dari internet di komputermu. Itu wajar untuk sumber resmi yang alamatnya kamu salin dari dokumentasi pembuatnya, seperti di sini. Biasakan membuka alamat skripnya di browser dan membaca isinya sekilas sebelum menjalankan, dan jangan pernah menjalankan bentuk ini dari sumber yang tidak kamu kenal.',
      ),

      h2('Membuat project dan mengunci versinya'),
      p(
        'Dokumentasi Laravel menganjurkan `laravel new nama-project`. Perintah itu selalu memasang versi Laravel **terbaru**. Per 8 Oktober 2026 versi terbaru adalah 13, sama dengan versi yang dipakai materi ini, sehingga hasilnya cocok.',
      ),
      code(
        'bash',
        `
        $ laravel --version
        Laravel Installer 5.32.0
        $ laravel new contoh-terbaru --no-interaction --database=sqlite
        $ cd contoh-terbaru && php artisan --version
        Laravel Framework 13.35.0

        $ laravel new --help
        Usage:
          new [options] [--] <name>
              --dev                        Install the latest "development" release
              --using[=USING]              Install a custom starter kit from a community maintained package
        `,
        {
          caption:
            'Daftar opsi dipotong ke baris yang relevan. Tidak ada satu pun opsi untuk memilih versi Laravel.',
        },
      ),
      p(
        'Kata **terbaru** itulah yang perlu diwaspadai. Catatan rilis resmi Laravel menyebut versi mayor dirilis setiap tahun, sekitar kuartal pertama, dan Laravel installer 5.32.0 tidak punya opsi untuk memilih versi. Artinya `laravel new` yang sama, dijalankan tahun depan, bisa menghasilkan versi yang berbeda dari materi ini. Untuk mengunci versinya, pakai perintah `create-project` dari Composer yang terdokumentasi resmi, dengan batasan `^13.0`.',
      ),
      code(
        'bash',
        `
        $ composer create-project laravel/laravel:^13.0 api-catatan-laravel
        $ cd api-catatan-laravel
        $ php artisan --version
        Laravel Framework 13.35.0
        `,
      ),
      p(
        'Hasilnya Laravel 13.35.0. Batasan `^13.0` akan menerima pembaruan 13.36, 13.37, dan seterusnya bila kamu menjalankan `composer update`, tetapi tidak akan pernah melompat ke 14. Pindah ke versi mayor berikutnya menjadi keputusan yang disengaja, bukan kejutan. Catatan rilis yang sama juga menganjurkan batasan seperti `^13.0` setiap kali merujuk ke framework, karena versi mayor Laravel memang membawa perubahan yang merusak.',
      ),

      h2('Menyalakan aplikasi'),
      code(
        'bash',
        `
        $ php artisan serve
           INFO  Server running on [http://127.0.0.1:8000].
          Press Ctrl+C to stop the server
        `,
      ),
      p(
        'Dari terminal kedua, minta header halaman depannya. Beberapa baris dipilih supaya fokus pada yang penting.',
      ),
      code(
        'bash',
        `
        $ curl -I http://127.0.0.1:8000
        HTTP/1.1 200 OK
        X-Powered-By: PHP/8.5.11
        Content-Type: text/html; charset=utf-8
        Set-Cookie: XSRF-TOKEN=<acak>; expires=Thu, 08 Oct 2026 17:25:06 GMT; Max-Age=7200; path=/; samesite=lax
        Set-Cookie: laravel-session=<acak>; expires=Thu, 08 Oct 2026 17:25:06 GMT; Max-Age=7200; path=/; httponly; samesite=lax
        `,
        {
          caption:
            'Isi cookie diganti tulisan acak karena nilainya memang acak dan berbeda setiap kali.',
        },
      ),
      p(
        'Tiga hal sudah bisa dibaca dari header ini. Status `200 OK` berarti aplikasinya berjalan. Cookie `laravel-session` diberi tanda `httponly`, artinya JavaScript di browser tidak bisa membacanya, dan masa berlakunya `Max-Age=7200` atau dua jam. Header `X-Powered-By: PHP/8.5.11` menyebut versi PHP persis kepada siapa pun yang meminta. Itu tidak masalah di komputermu sendiri, tetapi di server sungguhan ia membantu penyerang memilih celah yang cocok. Cara menyembunyikannya dibahas di bab Keamanan Backend.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke situasi pembuka. PHP 8.3.6 di mesin ini kekurangan empat ekstensi, dan Composer dijalankan di atasnya untuk membuat project Laravel 13. Versinya sendiri memenuhi syarat minimal 8.3, yang kurang hanya ekstensinya.',
      ),
      code(
        'bash',
        `
        $ composer create-project laravel/laravel:^13.0 contoh-host
        Your requirements could not be resolved to an installable set of packages.

          Problem 1
            - Root composer.json requires laravel/pint ^1.27 -> satisfiable by laravel/pint[v1.27.0, ..., v1.32.1].
            - laravel/pint[v1.27.0, ..., v1.32.1] require ext-xml * -> it is missing from your system. Install or enable PHP's xml extension.

        To enable extensions, verify that they are enabled in your .ini files:
            - /etc/php/8.3/cli/php.ini
        Alternatively, you can run Composer with \`--ignore-platform-req=ext-xml\` to temporarily ignore these required extensions.
        `,
        {
          caption:
            'Daftar file .ini dipotong dari dua puluh baris menjadi satu. Tiga titik di dalam kurung siku ditulis Composer sendiri untuk meringkas daftar versi.',
        },
      ),
      p(
        'Dari empat ekstensi yang kurang, Composer hanya menyebut satu. Untuk membuktikan bahwa sisanya baru terungkap satu per satu, perintah yang sama dijalankan lagi sambil mengabaikan ekstensi yang sudah ketahuan, lewat opsi yang disarankan pesannya sendiri.',
      ),
      table(
        ['Yang diabaikan', 'Yang dilaporkan hilang berikutnya'],
        [
          ['Tidak ada', '`ext-xml`'],
          ['`ext-xml`', '`ext-dom`'],
          ['`ext-xml` dan `ext-dom`', '`ext-xmlwriter`'],
        ],
      ),
      p(
        'Dua pelajaran keluar dari tabel itu. Pertama, Composer tidak memberikan daftar lengkap, jadi bandingkan sendiri keluaran `php -m` dengan daftar di dokumentasi sebelum mulai. Kedua, `ext-xmlwriter` bahkan **tidak ada** di daftar tiga belas ekstensi dokumentasi Laravel. Pesan lengkapnya menyebut siapa yang meminta, yaitu `phpunit/phpunit`, library untuk menjalankan test yang ikut terpasang di setiap project Laravel baru. Daftar di dokumentasi adalah syarat minimum framework-nya, bukan jaminan untuk seluruh project.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'bash',
        `
        $ php artisan --version
        Could not open input file: artisan
        `,
        { caption: 'Dijalankan di folder induk, satu tingkat di atas folder project.' },
      ),
      p(
        'Pesan ini datang dari PHP, bukan dari Laravel. `artisan` adalah file di akar project, dan PHP tidak menemukannya di direktori kerja. Perbaikannya sama dengan `ENOENT` di npm, yaitu pindah ke folder project dulu.',
      ),
      code(
        'bash',
        `
        $ curl -s -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:8000
        500
        `,
        {
          caption:
            'Dijalankan sesudah baris APP_KEY di .env dikosongkan. Halaman error-nya memuat pesan No application encryption key has been specified dan nama kelas MissingAppKeyException.',
        },
      ),
      p(
        'Error 500 di halaman pertama hampir selalu soal `APP_KEY` pada project yang `.env`-nya disalin dari tempat lain atau dibuat dengan tangan. Laravel menolak berjalan tanpa kunci enkripsi. Perbaikannya satu perintah, dan sesudahnya halaman yang sama kembali `200`.',
      ),
      code(
        'bash',
        `
        $ php artisan key:generate
           INFO  Application key set successfully.
        `,
      ),
      code(
        'bash',
        `
        $ php artisan serve
           Failed to listen on 0.0.0.0:8000 (reason: Address already in use)
           INFO  Server running on [http://0.0.0.0:8001].
          Press Ctrl+C to stop the server

        $ php artisan serve --port=8000
           Failed to listen on 0.0.0.0:8000 (reason: Address already in use)
        `,
        {
          caption:
            'Keduanya dijalankan saat server lain sedang memakai port 8000. Alamat 0.0.0.0 muncul karena pengujiannya di dalam container memakai opsi host.',
        },
      ),
      p(
        'Perilaku ini berbeda dari Node dan perlu diperhatikan. Tanpa `--port`, Laravel mencoba port berikutnya dengan sendirinya dan berhasil di 8001. Dengan `--port=8000` yang ditulis jelas, ia menyerah saja. Jebakannya ada di kasus pertama. Kamu membuka `http://127.0.0.1:8000` seperti biasa, dan yang menjawab adalah server **lama** yang masih menyala, bukan yang baru saja kamu jalankan. Baca baris `Server running on` setiap kali, jangan mengandalkan ingatan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`it is missing from your system`',
            'Ekstensi PHP yang diminta sebuah library belum aktif',
            'Bandingkan `php -m` dengan daftar dokumentasi, lalu pasang PHP lengkap lewat jalur resmi',
          ],
          [
            '`Could not open input file: artisan`',
            'Perintah dijalankan di luar folder project',
            'Pindah ke folder yang berisi file `artisan`',
          ],
          [
            'Status `500` dengan `MissingAppKeyException`',
            '`APP_KEY` di `.env` kosong',
            '`php artisan key:generate`',
          ],
          [
            '`Failed to listen on ... Address already in use`',
            'Port 8000 sudah dipakai server lain',
            'Baca baris `Server running on` untuk port sebenarnya, atau hentikan server lama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengikuti saran `--ignore-platform-req` di pesan Composer',
            'Saran itu ditulis Composer sendiri',
            'Diuji di PHP mesin ini. Pemasangan lolos dan `php artisan --version` menjawab, tetapi `php artisan serve` langsung jatuh dengan `Class "DOMDocument" not found`. Errornya hanya pindah dari waktu pasang ke waktu jalan',
          ],
          [
            'Memasang ekstensi satu per satu mengikuti pesan error',
            'Pesannya menyebut ekstensi mana yang kurang',
            'Composer hanya menyebut satu setiap kali. Bandingkan dulu `php -m` dengan daftar lengkapnya',
          ],
          [
            'Mengabaikan semua syarat sekaligus dengan `--ignore-platform-reqs`',
            'Lebih cepat daripada menyebut ekstensinya satu per satu',
            'Diuji di sini. Bentuk jamak ini ikut mengabaikan syarat versi PHP, sehingga Composer memasang `symfony/http-foundation` v8.1.8 yang butuh PHP 8.4.1. Di PHP 8.3.6, `php artisan --version` pun gagal dengan `syntax error, unexpected token "{"`',
          ],
          [
            'Memakai `laravel new` untuk mengikuti materi versi tertentu',
            'Itu perintah yang ada di dokumentasi',
            '`laravel new` selalu memasang versi terbaru, dan Laravel merilis versi mayor setiap tahun. Untuk versi tertentu pakai `composer create-project laravel/laravel:^13.0`',
          ],
          [
            'Menyalin `.env` dari project lain lalu langsung menjalankan',
            'Isinya kan sama-sama Laravel',
            '`APP_KEY` milik project lain atau yang kosong membuat aplikasi gagal. Buat kunci baru dengan `key:generate`',
          ],
          [
            'Meng-commit `.env` ke repository',
            'Supaya rekan setim tidak perlu menyiapkan ulang',
            'File `.gitignore` project Laravel 13 sudah mengecualikan `.env`, karena isinya rahasia seperti `APP_KEY` dan password database. Yang di-commit adalah `.env.example`',
          ],
          [
            'Mengandalkan alamat `:8000` dari ingatan',
            'Biasanya memang di situ',
            'Bila port 8000 terpakai, Laravel pindah ke 8001 tanpa menghentikanmu. Yang menjawab di 8000 adalah server lama',
          ],
        ],
      ),
      p(
        'Baris pertama paling berbahaya karena terlihat seperti berhasil. Pemasangan selesai, perintah versi menjawab dengan benar, dan masalahnya baru meledak ketika server dinyalakan. Saran `--ignore-platform-req` memang berguna dalam situasi khusus, misalnya saat memasang di satu mesin untuk dijalankan di mesin lain yang ekstensinya lengkap. Untuk komputer tempat kamu menjalankan aplikasinya sendiri, saran itu hampir selalu salah.',
      ),
      callout(
        'tip',
        'Periksa sekali, lalu pasang sekali',
        'Sebelum membuat project Laravel, jalankan `php -v` dan `php -m`, lalu cocokkan dengan bagian Server Requirements di dokumentasi versimu. Lima menit membandingkan daftar menghemat satu jam bolak-balik antara pesan error dan pemasangan ekstensi.',
      ),

      references(
        {
          label: 'Installation',
          href: 'https://laravel.com/docs/13.x/installation',
          source: 'Laravel Docs',
          note: 'Perintah php.new per sistem operasi, Laravel Herd, dan laravel new',
        },
        {
          label: 'Deployment: Server Requirements',
          href: 'https://laravel.com/docs/13.x/deployment',
          source: 'Laravel Docs',
          note: 'Versi PHP minimum dan tiga belas ekstensi yang dibutuhkan Laravel 13',
        },
        {
          label: 'Encryption',
          href: 'https://laravel.com/docs/13.x/encryption',
          source: 'Laravel Docs',
          note: 'Peran `APP_KEY` dan kenapa dibuat dengan `key:generate`',
        },
        {
          label: 'Command-line interface: create-project',
          href: 'https://getcomposer.org/doc/03-cli.md',
          source: 'Composer Docs',
          note: 'Perintah yang dipakai untuk membuat project dengan versi terkunci',
        },
        {
          label: 'Versions and constraints',
          href: 'https://getcomposer.org/doc/articles/versions.md',
          source: 'Composer Docs',
          note: 'Arti batasan caret, misalnya `^13.0`',
        },
        {
          label: 'Download Composer',
          href: 'https://getcomposer.org/download/',
          source: 'Composer',
          note: 'Cara memasang Composer secara manual beserta pemeriksaan keasliannya',
        },
      ),
    ],
  ),

  written(
    'postgresql-docker',
    'PostgreSQL lewat Docker dan psql',
    23,
    'Menyalakan PostgreSQL 16 di dalam container, menyambung dengan psql, dan menyiapkan data latihan yang dipakai di bab SQL.',
    [
      p(
        'Kamu menyalin satu perintah Docker dari sebuah tutorial, PostgreSQL menyala, kamu membuat tabel dan mengisinya. Besok kamu menyalakan ulang container-nya, dan tabelnya hilang tanpa pesan apa pun. Kejadian seperti ini nyata dan sudah dijalankan di sub-bab ini. Penyebabnya satu baris path yang disalin dari tutorial untuk versi PostgreSQL yang berbeda.',
      ),
      p(
        'Sub-bab ini memakai Docker untuk menjalankan PostgreSQL karena langkahnya sama persis di Windows lewat WSL, macOS, dan Linux, dan karena container mudah dibuang lalu dibuat ulang saat kamu bereksperimen. Di akhir sub-bab kamu punya database bernama `belajar` berisi data latihan kecil yang akan dipakai seluruh bab Database SQL. Semua keluaran di bawah dihasilkan dengan Docker 29.8.2 dan image resmi `postgres:16-alpine`.',
      ),

      terms(
        {
          term: 'Docker',
          meaning:
            'Program untuk menjalankan aplikasi di dalam container, yaitu lingkungan terpisah yang membawa sendiri semua yang dibutuhkan aplikasinya. Dengan Docker kamu tidak perlu memasang PostgreSQL ke sistem operasimu. Cukup satu perintah `docker run`, dan PostgreSQL menyala di dalam container. Pembahasan Docker yang lengkap ada di kategori Deployment, sedangkan sub-bab ini hanya memakai bagian yang perlu untuk menyalakan database.',
        },
        {
          term: 'image',
          meaning:
            'Cetakan siap pakai berisi program beserta lingkungannya, misalnya `postgres:16-alpine`. Bagian sesudah titik dua disebut *tag* dan menyebut versinya. Angka `16` adalah versi PostgreSQL, sedangkan `alpine` berarti dibangun di atas Alpine Linux yang ukurannya kecil. Image tidak berjalan sendiri, ia dipakai untuk membuat container.',
        },
        {
          term: 'container',
          meaning:
            'Satu salinan image yang sedang berjalan, lengkap dengan nama, misalnya `pg-belajar`. Satu image bisa dipakai untuk banyak container. Container bisa dihentikan, dinyalakan lagi, atau dihapus, dan menghapusnya tidak menghapus image-nya.',
        },
        {
          term: 'volume',
          meaning:
            'Tempat penyimpanan yang hidupnya terpisah dari container. Data PostgreSQL disimpan di volume supaya tetap ada meskipun container-nya dihapus dan dibuat ulang. Volume yang diberi nama sendiri, misalnya `pgdata-belajar`, disebut *named volume*, dan bisa dipasang lagi ke container baru dengan nama yang sama.',
        },
        {
          term: 'port mapping (-p)',
          meaning:
            'Penghubung antara port di komputermu dan port di dalam container, ditulis `-p 5433:5432`. Angka kiri adalah port di komputermu, angka kanan port di dalam container. PostgreSQL di dalam container selalu memakai 5432, sedangkan port luarnya bebas dipilih asal belum dipakai program lain.',
        },
        {
          term: 'POSTGRES_PASSWORD',
          meaning:
            'Environment variable yang wajib diisi saat pertama kali menyalakan image PostgreSQL resmi. Dokumentasi image-nya menyebut variabel ini tidak boleh kosong, dan nilainya menjadi password pengguna utama bernama `postgres`. Diberikan lewat opsi `-e` di perintah `docker run`.',
        },
        {
          term: 'psql',
          meaning:
            'Program klien bawaan PostgreSQL di terminal, tempat kamu mengetik query dan membaca hasilnya. Dibaca "pe-es-kyu-el". Image PostgreSQL sudah membawanya, sehingga kamu bisa memakainya lewat `docker exec` tanpa memasang apa pun di komputermu.',
        },
        {
          term: 'meta-command psql',
          meaning:
            'Perintah khusus psql yang diawali garis miring terbalik, misalnya `\\dt` untuk daftar tabel, `\\d catatan` untuk struktur tabel `catatan`, `\\conninfo` untuk melihat kamu tersambung ke mana, dan `\\q` untuk keluar. Perintah ini bukan SQL, sehingga tidak diakhiri titik koma dan hanya dikenali psql.',
        },
        {
          term: 'pg_isready',
          meaning:
            'Program kecil bawaan PostgreSQL yang menjawab satu pertanyaan, yaitu apakah server sudah siap menerima sambungan. Berguna tepat sesudah container dinyalakan, sebab PostgreSQL butuh beberapa detik untuk menyiapkan diri sebelum menerima query.',
        },
        {
          term: 'ON_ERROR_STOP',
          meaning:
            'Variabel psql yang membuatnya berhenti di error pertama saat menjalankan file SQL. Dokumentasi resminya menyatakan bahwa secara bawaan psql terus menjalankan perintah berikutnya meski ada yang gagal. Dinyalakan dengan opsi `-v ON_ERROR_STOP=1`.',
        },
      ),

      h2('Memasang Docker'),
      table(
        ['Sistem', 'Yang dipasang menurut dokumentasi resmi Docker'],
        [
          ['Linux', 'Docker Engine'],
          ['macOS', 'Docker Desktop'],
          ['Windows', 'Docker Desktop, yang memakai WSL di belakangnya'],
        ],
        'Mesin penyusun materi ini memakai Linux dengan Docker 29.8.2. Langkah macOS dan Windows tidak dijalankan di sini.',
      ),
      p(
        'Sesudah terpasang, periksa dengan `docker --version`. Bila perintah itu dikenali, kamu siap. Seluruh langkah sesudahnya sama di ketiga sistem.',
      ),

      h2('Menyalakan PostgreSQL 16'),
      code(
        'bash',
        `
        $ docker run -d --name pg-belajar \\
            -e POSTGRES_PASSWORD=rahasia-latihan \\
            -e POSTGRES_DB=belajar \\
            -p 5433:5432 \\
            -v pgdata-belajar:/var/lib/postgresql/data \\
            postgres:16-alpine
        e60dde9411bb
        `,
        {
          caption:
            'Garis miring terbalik di akhir baris berarti perintahnya berlanjut ke baris berikutnya. Deretan huruf terakhir adalah awal ID container yang baru dibuat.',
        },
      ),
      table(
        ['Bagian', 'Artinya'],
        [
          ['`-d`', 'Jalankan di belakang, sehingga terminal langsung bisa dipakai lagi'],
          [
            '`--name pg-belajar`',
            'Beri nama container supaya mudah dipanggil, alih-alih memakai ID acak',
          ],
          ['`-e POSTGRES_PASSWORD=...`', 'Password pengguna `postgres`, wajib diisi'],
          ['`-e POSTGRES_DB=belajar`', 'Buat database bernama `belajar` saat pertama kali menyala'],
          ['`-p 5433:5432`', 'Port 5433 di komputermu diteruskan ke port 5432 di dalam container'],
          [
            '`-v pgdata-belajar:/var/lib/postgresql/data`',
            'Simpan data di volume bernama `pgdata-belajar`, di lokasi data PostgreSQL 16',
          ],
          ['`postgres:16-alpine`', 'Image resmi PostgreSQL versi 16'],
        ],
      ),
      p(
        'Port luar sengaja dipilih 5433, bukan 5432. Banyak komputer sudah punya PostgreSQL lain yang memakai 5432, termasuk mesin penyusun materi ini, dan alasannya terlihat jelas di bagian error nanti. Password `rahasia-latihan` hanya untuk latihan di komputermu sendiri. Untuk server sungguhan, password tidak pernah ditulis langsung di perintah.',
      ),
      code(
        'bash',
        `
        $ docker ps --filter name=pg-belajar
        CONTAINER ID   IMAGE                COMMAND                  CREATED          STATUS          PORTS                                         NAMES
        9ae733bb07a6   postgres:16-alpine   "docker-entrypoint.s…"   36 minutes ago   Up 36 minutes   0.0.0.0:5433->5432/tcp, [::]:5433->5432/tcp   pg-belajar
        $ docker exec pg-belajar pg_isready -U postgres -d belajar
        /var/run/postgresql:5432 - accepting connections
        `,
        {
          caption:
            'Opsi `--filter` dipakai karena di mesin ini ada container lain. ID-nya berbeda dari keluaran `docker run` di atas karena container ini sempat dibuat ulang saat menguji volume di bagian bawah.',
        },
      ),
      p(
        'Kolom `STATUS` berisi `Up` berarti container berjalan, dan kolom `PORTS` membuktikan penghubung port-nya terpasang. Jawaban `accepting connections` dari `pg_isready` berarti PostgreSQL di dalamnya sudah siap.',
      ),

      h2('Menyambung dengan psql'),
      p(
        'Cara paling seragam adalah memakai psql yang ada di dalam container lewat `docker exec`. Opsi `-it` membuat sesinya interaktif, sehingga kamu bisa mengetik query dan membaca hasilnya langsung.',
      ),
      code(
        'bash',
        `
        $ docker exec -it pg-belajar psql -U postgres -d belajar
        belajar=# \\conninfo
        You are connected to database "belajar" as user "postgres" via socket in "/var/run/postgresql" at port "5432".
        belajar=# SELECT version();
                                                 version
        ------------------------------------------------------------------------------------------
         PostgreSQL 16.15 on x86_64-pc-linux-musl, compiled by gcc (Alpine 15.2.0) 15.2.0, 64-bit
        (1 row)

        belajar=# \\q
        `,
        {
          caption:
            'Prompt berubah menjadi belajar=# begitu kamu masuk ke psql. Tanda # menandakan kamu tersambung sebagai pengguna utama.',
        },
      ),
      p(
        'Perhatikan bahwa psql tidak menanyakan password. Dokumentasi image PostgreSQL menjelaskan bahwa sambungan dari dalam container yang sama dipercaya tanpa password, sedangkan sambungan dari luar container tetap wajib memakai password. Kalau komputermu sudah punya psql sendiri, sambungan dari luar terlihat seperti ini.',
      ),
      code(
        'bash',
        `
        $ PGPASSWORD=rahasia-latihan psql -h localhost -p 5433 -U postgres -d belajar -c '\\conninfo'
        You are connected to database "belajar" as user "postgres" on host "localhost" (address "127.0.0.1") at port "5433".
        `,
      ),

      h2('Data latihan untuk bab berikutnya'),
      p(
        'Bab Database SQL memakai data yang sama di setiap sub-bab, supaya setiap query bisa kamu jalankan dan hasilnya bisa kamu cocokkan. Datanya sengaja kecil sehingga muat di satu layar, dan sengaja tidak rata sehingga kasus-kasus menariknya ada. Ada penulis tanpa catatan, kota yang kosong, catatan yang diarsipkan, dan dua catatan yang dibuat pada detik yang sama.',
      ),
      code(
        'sql',
        `
        CREATE TABLE penulis (
          id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          nama           TEXT        NOT NULL,
          kota           TEXT,
          bergabung_pada DATE        NOT NULL
        );

        CREATE TABLE catatan (
          id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          penulis_id  BIGINT      NOT NULL REFERENCES penulis (id),
          judul       TEXT        NOT NULL,
          diarsipkan  BOOLEAN     NOT NULL DEFAULT FALSE,
          dibuat_pada TIMESTAMPTZ NOT NULL
        );

        INSERT INTO penulis (nama, kota, bergabung_pada) VALUES
          ('Ayu',   'Bandung',  '2026-01-10'),
          ('Bima',  'Surabaya', '2026-02-03'),
          ('Citra', NULL,       '2026-03-15'),
          ('Dodi',  'Bandung',  '2026-04-20');

        INSERT INTO catatan (penulis_id, judul, diarsipkan, dibuat_pada) VALUES
          (1, 'Belajar SELECT',      FALSE, '2026-05-01 09:00+07'),
          (1, 'Catatan JOIN',        FALSE, '2026-05-03 10:30+07'),
          (2, 'Rencana liburan',     TRUE,  '2026-05-04 08:15+07'),
          (2, 'Daftar belanja',      FALSE, '2026-05-06 19:45+07'),
          (3, 'Ide proyek',          FALSE, '2026-05-06 19:45+07'),
          (1, 'Ringkasan transaksi', FALSE, '2026-05-08 14:00+07'),
          (3, 'Draf artikel REST',   TRUE,  '2026-05-09 16:20+07');
        `,
        { filename: 'belajar.sql' },
      ),
      code(
        'bash',
        `
        $ docker exec -i pg-belajar psql -U postgres -d belajar -v ON_ERROR_STOP=1 < belajar.sql
        CREATE TABLE
        CREATE TABLE
        INSERT 0 4
        INSERT 0 7
        `,
        {
          caption:
            'Opsi `-i` tanpa `-t` dipakai karena isi file-nya dialirkan dari komputermu ke psql di dalam container. Alasan memakai `ON_ERROR_STOP` dibahas di bagian kesalahan umum.',
        },
      ),
      p(
        'Setiap baris keluaran adalah laporan satu perintah. `INSERT 0 4` berarti empat baris dimasukkan, dan angka nol di depannya adalah peninggalan lama yang selalu bernilai nol pada versi PostgreSQL sekarang. Sekarang periksa hasilnya.',
      ),
      code(
        'text',
        `
        belajar=# \\dt
                  List of relations
         Schema |  Name   | Type  |  Owner
        --------+---------+-------+----------
         public | catatan | table | postgres
         public | penulis | table | postgres
        (2 rows)

        belajar=# TABLE penulis;
         id | nama  |   kota   | bergabung_pada
        ----+-------+----------+----------------
          1 | Ayu   | Bandung  | 2026-01-10
          2 | Bima  | Surabaya | 2026-02-03
          3 | Citra |          | 2026-03-15
          4 | Dodi  | Bandung  | 2026-04-20
        (4 rows)
        `,
      ),
      p(
        'Kota milik Citra tampil kosong, padahal isinya `NULL`, bukan teks kosong. Bagi psql keduanya terlihat sama. Meta-command `\\pset null` membuat perbedaannya terlihat, dan kebiasaan ini akan sangat menolong di bab SQL ketika `NULL` mulai berperilaku tidak terduga.',
      ),
      code(
        'text',
        `
        belajar=# \\pset null (null)
        Null display is "(null)".
        belajar=# SELECT nama, kota FROM penulis;
         nama  |   kota
        -------+----------
         Ayu   | Bandung
         Bima  | Surabaya
         Citra | (null)
         Dodi  | Bandung
        (4 rows)
        `,
      ),
      callout(
        'info',
        'Kenapa jamnya berbeda dari yang kamu masukkan',
        'Bila kamu menjalankan `TABLE catatan;`, catatan pertama yang dimasukkan dengan jam `09:00+07` akan tampil sebagai `02:00:00+00`. Datanya tidak berubah. PostgreSQL menyimpan satu titik waktu yang sama, lalu menampilkannya dalam zona waktu sesi, dan zona waktu di dalam container ini adalah UTC. Cara mengaturnya dibahas di bab Database SQL.',
      ),

      h2('Data yang bertahan saat container dibuat ulang'),
      p(
        'Inilah gunanya volume. Container di bawah dihapus total lalu dibuat ulang dengan perintah `docker run` yang sama, dan datanya tetap ada.',
      ),
      code(
        'bash',
        `
        $ docker rm -f pg-belajar
        $ docker run -d --name pg-belajar -e POSTGRES_PASSWORD=rahasia-latihan -e POSTGRES_DB=belajar \\
            -p 5433:5432 -v pgdata-belajar:/var/lib/postgresql/data postgres:16-alpine
        $ docker exec pg-belajar psql -U postgres -d belajar -c 'SELECT count(*) AS jumlah_catatan FROM catatan'
         jumlah_catatan
        ----------------
                      7
        (1 row)
        `,
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke situasi pembuka. Dokumentasi image PostgreSQL resmi menjelaskan bahwa mulai PostgreSQL 18, lokasi volume berubah menjadi `/var/lib/postgresql`. Tutorial yang ditulis untuk versi 18 akan memakai path itu. Di bawah, path versi 18 itu dipakai pada image versi 16, persis seperti orang yang menyalin perintah dari tutorial versi lain.',
      ),
      code(
        'bash',
        `
        $ docker run -d --name pg-salah -e POSTGRES_PASSWORD=rahasia-latihan -p 5434:5432 \\
            -v pgdata-salah:/var/lib/postgresql postgres:16-alpine
        $ PGPASSWORD=rahasia-latihan psql -h localhost -p 5434 -U postgres \\
            -c 'CREATE TABLE catatan (id int)' -c 'INSERT INTO catatan VALUES (1)'
        CREATE TABLE
        INSERT 0 1
        $ docker rm -f pg-salah
        $ docker run -d --name pg-salah -e POSTGRES_PASSWORD=rahasia-latihan -p 5434:5432 \\
            -v pgdata-salah:/var/lib/postgresql postgres:16-alpine
        $ PGPASSWORD=rahasia-latihan psql -h localhost -p 5434 -U postgres -c 'SELECT * FROM catatan'
        ERROR:  relation "catatan" does not exist
        LINE 1: SELECT * FROM catatan
                              ^
        `,
      ),
      p(
        'Volume bernama `pgdata-salah` ada dan terpasang, tetapi datanya hilang. Penyebabnya terlihat dari daftar tempat penyimpanan yang terpasang ke container itu.',
      ),
      code(
        'bash',
        `
        $ docker inspect -f '{{range .Mounts}}{{.Type}} {{.Destination}}{{"\\n"}}{{end}}' pg-salah
        volume /var/lib/postgresql
        volume /var/lib/postgresql/data
        `,
      ),
      p(
        'Ada dua volume. Yang pertama milikmu, terpasang di `/var/lib/postgresql`. Yang kedua dibuat sendiri oleh image versi 16 tanpa nama, di `/var/lib/postgresql/data`, yaitu tempat PostgreSQL 16 benar-benar menyimpan datanya. Saat container-nya dihapus, volume tanpa nama itu tidak ikut terhapus, tetapi tertinggal sebagai volume yatim yang tidak lagi terpasang ke mana pun. Container baru mendapat volume tanpa nama yang baru dan kosong, sehingga datanya seolah hilang. Pelajarannya, path volume adalah bagian dari versi. Selalu cocokkan dengan dokumentasi image untuk versi yang benar-benar kamu pakai.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'bash',
        `
        $ docker run --name pg-tanpa-sandi postgres:16-alpine
        Error: Database is uninitialized and superuser password is not specified.
               You must specify POSTGRES_PASSWORD to a non-empty value for the
               superuser. For example, "-e POSTGRES_PASSWORD=password" on "docker run".
               You may also use "POSTGRES_HOST_AUTH_METHOD=trust" to allow all
               connections without a password. This is *not* recommended.
               See PostgreSQL documentation about "trust":
               https://www.postgresql.org/docs/current/auth-trust.html
        `,
      ),
      p(
        'Container langsung berhenti dengan exit code 1. Pesannya menyebut dua jalan, dan hanya yang pertama yang pantas dipakai. `POSTGRES_HOST_AUTH_METHOD=trust` membuat siapa pun yang bisa menjangkau port-nya masuk tanpa password, dan pesannya sendiri menulis bahwa cara itu tidak dianjurkan.',
      ),
      code(
        'bash',
        `
        $ docker run -d --name pg-bentrok -e POSTGRES_PASSWORD=rahasia-latihan -p 5432:5432 postgres:16-alpine
        docker: Error response from daemon: failed to set up container networking: driver failed programming external connectivity on endpoint pg-bentrok (b74feeb6031a45e2c824f5b8eab11853993053d04b5696b2bda5c55eeaec4706): failed to bind host port 0.0.0.0:5432/tcp: address already in use
        `,
      ),
      p(
        'Bagian penting ada di ujung, `failed to bind host port 0.0.0.0:5432/tcp: address already in use`. Ini masalah port yang sama dengan `EADDRINUSE` di sub-bab terminal. Di mesin ini port 5432 sudah dipakai PostgreSQL lain yang terpasang langsung di sistem. Jalan keluarnya mengganti angka kiri di `-p`, misalnya `5433:5432`.',
      ),
      code(
        'bash',
        `
        $ docker exec pg-belajar psql -U postgres -d belajar -c 'select 1'
        psql: error: connection to server on socket "/var/run/postgresql/.s.PGSQL.5432" failed: No such file or directory
        	Is the server running locally and accepting connections on that socket?
        `,
        {
          caption:
            'Dijalankan beberapa saat sesudah docker run, sebelum PostgreSQL selesai menyiapkan diri.',
        },
      ),
      p(
        'Container sudah berjalan, tetapi PostgreSQL di dalamnya belum siap. Tunggu sampai `pg_isready` menjawab `accepting connections`, atau sampai `docker logs pg-belajar` memuat baris `database system is ready to accept connections`.',
      ),
      code(
        'bash',
        `
        $ PGPASSWORD=salah psql -h localhost -p 5433 -U postgres -d belajar -c 'select 1'
        psql: error: connection to server at "localhost" (127.0.0.1), port 5433 failed: FATAL:  password authentication failed for user "postgres"

        $ PGPASSWORD=rahasia-latihan psql -h localhost -U postgres -d belajar -c 'select 1'
        psql: error: connection to server at "localhost" (127.0.0.1), port 5432 failed: FATAL:  password authentication failed for user "postgres"
        `,
      ),
      p(
        'Dua perintah ini menghasilkan pesan yang sama persis, padahal penyebabnya berbeda. Yang pertama memang salah password. Yang kedua memakai password yang **benar**, tetapi lupa menulis `-p 5433`, sehingga psql memakai port bawaan 5432 dan tersambung ke PostgreSQL lain yang terpasang di mesin ini. Server itu tidak mengenal password `rahasia-latihan`. Baca angka port di dalam pesannya sebelum mengganti password.',
      ),
      code(
        'bash',
        `
        $ docker exec -it pg-belajar psql -U postgres -d belajar < belajar.sql
        cannot attach stdin to a TTY-enabled container because stdin is not a terminal
        `,
      ),
      p(
        'Opsi `-t` meminta Docker menyiapkan terminal interaktif, sedangkan tanda `<` mengalirkan isi file, bukan ketikan dari terminal. Keduanya bertentangan, dan Docker menolak. Pakai `-it` untuk sesi yang kamu ketik sendiri, dan `-i` saja untuk mengalirkan file.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`superuser password is not specified`',
            '`POSTGRES_PASSWORD` tidak diberikan',
            'Tambahkan `-e POSTGRES_PASSWORD=...`',
          ],
          [
            '`failed to bind host port ... address already in use`',
            'Port luar sudah dipakai program lain',
            'Ganti angka kiri di `-p`, misalnya `5433:5432`',
          ],
          [
            '`connection to server on socket ... No such file or directory`',
            'PostgreSQL di dalam container belum siap',
            'Tunggu `pg_isready` menjawab `accepting connections`',
          ],
          [
            '`password authentication failed`',
            'Password salah, atau tersambung ke server yang salah',
            'Periksa angka port di pesannya lebih dulu, baru periksa password-nya',
          ],
          [
            '`cannot attach stdin to a TTY-enabled container`',
            'Memakai `-it` sambil mengalirkan file dengan tanda `<`',
            'Pakai `-i` saja untuk file',
          ],
          [
            '`relation "..." does not exist` sesudah container dibuat ulang',
            'Volume dipasang di path yang bukan lokasi data versi itu',
            'Pakai `/var/lib/postgresql/data` untuk PostgreSQL 16',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan file SQL yang sama dua kali',
            'Error-nya muncul, jadi pasti tidak ada yang berubah',
            'Diuji di sini. Pembuatan tabel gagal tetapi `INSERT`-nya tetap jalan, dan datanya menjadi 8 penulis dan 14 catatan tanpa disadari',
          ],
          [
            'Tidak memakai volume sama sekali',
            'Untuk latihan, data tidak penting',
            'Data hilang setiap kali container dihapus. Latihan berikutnya harus mulai dari nol',
          ],
          [
            'Menyalin path volume dari tutorial versi lain',
            'Perintahnya sama-sama untuk PostgreSQL',
            'Mulai versi 18 path-nya berubah. Path yang salah membuat data hilang tanpa pesan error',
          ],
          [
            'Memakai `latest` alih-alih versi tertentu',
            'Selalu dapat yang terbaru',
            'Versi bisa melompat tanpa kamu sadari, termasuk perubahan path data. Tulis versinya, misalnya `postgres:16-alpine`',
          ],
          [
            'Mengganti password setiap kali muncul `password authentication failed`',
            'Pesannya jelas menyebut password',
            'Penyebabnya bisa port yang salah. Mengganti password tidak menolong bila yang kamu hubungi server lain',
          ],
          [
            'Memakai `POSTGRES_HOST_AUTH_METHOD=trust` supaya tidak repot',
            'Pesan error-nya sendiri menawarkannya',
            'Siapa pun yang menjangkau port itu bisa masuk tanpa password. Pesannya sendiri menyebut cara ini tidak dianjurkan',
          ],
        ],
      ),
      p(
        'Baris pertama paling diam-diam merusak. Dokumentasi psql menyatakan bahwa secara bawaan psql terus menjalankan perintah berikutnya sesudah ada yang gagal. Dua pesan `already exists` terlihat seperti tanda bahwa tidak ada yang terjadi, padahal dua perintah `INSERT` di bawahnya berhasil dan menggandakan data. Opsi `-v ON_ERROR_STOP=1` menghentikannya di error pertama. Diuji dengan file yang sama, psql berhenti dengan exit code 3 dan datanya tetap 4 penulis dan 7 catatan.',
      ),
      callout(
        'tip',
        'Membuang dan memulai dari awal tanpa takut',
        'Salah satu keuntungan container adalah kamu bisa mengulang dari nol kapan saja. `docker rm -f pg-belajar` lalu `docker volume rm pgdata-belajar` menghapus database latihan beserta datanya, dan perintah `docker run` di atas membuatnya lagi dalam beberapa detik. Gunakan ini ketika data latihanmu sudah berantakan.',
      ),

      references(
        {
          label: 'Get Docker',
          href: 'https://docs.docker.com/get-started/get-docker/',
          source: 'Docker Docs',
          note: 'Pilihan pemasangan Docker untuk Linux, macOS, dan Windows',
        },
        {
          label: 'postgres',
          href: 'https://hub.docker.com/_/postgres',
          source: 'Docker Hub',
          note: 'Dokumentasi image resmi, termasuk POSTGRES_PASSWORD dan perubahan path data di versi 18',
        },
        {
          label: 'docker container run',
          href: 'https://docs.docker.com/reference/cli/docker/container/run/',
          source: 'Docker Docs',
          note: 'Arti opsi -d, --name, -e, -p, dan -v',
        },
        {
          label: 'docker container exec',
          href: 'https://docs.docker.com/reference/cli/docker/container/exec/',
          source: 'Docker Docs',
          note: 'Arti opsi -i dan -t saat menjalankan psql di dalam container',
        },
        {
          label: 'Volumes',
          href: 'https://docs.docker.com/engine/storage/volumes/',
          source: 'Docker Docs',
          note: 'Cara data bertahan melewati penghapusan container',
        },
        {
          label: 'psql',
          href: 'https://www.postgresql.org/docs/16/app-psql.html',
          source: 'PostgreSQL Docs',
          note: 'Meta-command, ON_ERROR_STOP, dan arti exit code psql',
        },
        {
          label: 'pg_isready',
          href: 'https://www.postgresql.org/docs/16/app-pg-isready.html',
          source: 'PostgreSQL Docs',
          note: 'Memeriksa apakah server sudah menerima sambungan',
        },
      ),
    ],
  ),

  written(
    'debugger-backend',
    'Debugger, Bukan Sekadar console.log',
    21,
    'Menghentikan program di tengah jalan, melihat isi variabel saat itu, dan menemukan bug yang tidak terlihat dari hasil akhirnya.',
    [
      p(
        'Keranjang belanja berisi buku seharga 45.000 dan pena seharga 5.000. Programmu mencetak totalnya, dan yang keluar `0450005000`. Kamu menambahkan `console.log(total)` di akhir fungsi, dan ia hanya mengulang angka aneh yang sama. Kamu tahu hasilnya salah, tetapi tidak tahu **kapan** ia mulai salah.',
      ),
      p(
        'Debugger menjawab pertanyaan "kapan" itu. Ia menghentikan program di baris yang kamu pilih, lalu membiarkanmu memeriksa isi setiap variabel saat itu juga, maju satu baris, dan memeriksa lagi. Sub-bab ini memakai debugger bawaan Node yang tidak perlu dipasang apa pun, lalu padanannya di Laravel. Seluruh sesi debugger di bawah dijalankan sungguhan dengan Node 26.5.0, serta Laravel 13.35.0 di PHP 8.5.11.',
      ),

      terms(
        {
          term: 'debugger',
          meaning:
            'Program yang menjalankan programmu sambil memberi kendali kepadamu, yaitu menghentikannya di tengah jalan, memperlihatkan isi variabel, dan menjalankannya baris demi baris. Namanya dari *bug*, istilah lama untuk kesalahan program, sehingga *debug* berarti membuang bug. Berbeda dari `console.log` yang hanya mencetak apa yang sudah kamu duga perlu dicetak, debugger membiarkanmu bertanya apa saja saat program sedang berhenti.',
        },
        {
          term: 'breakpoint',
          meaning:
            'Titik di kode tempat program akan berhenti saat dijalankan lewat debugger. Cara paling sederhana di JavaScript adalah menulis pernyataan `debugger;` di baris itu. Tanpa debugger yang tersambung, pernyataan itu diabaikan dan program berjalan biasa, seperti terlihat saat `total.js` dijalankan dengan `node` saja.',
        },
        {
          term: 'node inspect',
          meaning:
            'Debugger berbasis teks yang ikut terpasang bersama Node. Dijalankan dengan `node inspect nama-berkas.js`, dan prompt-nya berubah menjadi `debug>`. Di prompt itu kamu mengetik perintah seperti `cont`, `next`, dan `exec`.',
        },
        {
          term: 'cont, next, dan exec',
          meaning:
            'Tiga perintah paling sering dipakai di `node inspect`. `cont`, dari *continue*, menjalankan program sampai breakpoint berikutnya. `next` maju satu baris di fungsi yang sama. `exec` menghitung sebuah ekspresi saat itu juga, misalnya `exec total` untuk melihat isi `total`, atau `exec typeof total` untuk melihat tipenya.',
        },
        {
          term: '--inspect',
          meaning:
            'Opsi Node yang menyalakan inspector, yaitu pintu bagi debugger grafis seperti Chrome DevTools atau Visual Studio Code untuk menyambung. Secara bawaan ia hanya mendengarkan di `127.0.0.1:9229`, artinya hanya bisa disambung dari komputer yang sama. Variasinya, `--inspect-brk`, langsung berhenti sebelum baris pertama kodemu dijalankan.',
        },
        {
          term: 'inspector',
          meaning:
            'Bagian dari Node yang menerima sambungan debugger lewat alamat berbentuk `ws://127.0.0.1:9229/...`. Awalan `ws` berarti WebSocket, jalur komunikasi dua arah yang tetap terbuka. Siapa pun yang tersambung ke alamat ini bisa menjalankan kode apa saja di dalam programmu, dan itulah sebabnya ia tidak boleh dibuka ke jaringan.',
        },
        {
          term: 'dd() dan dump()',
          meaning:
            'Dua fungsi bantuan Laravel untuk memeriksa isi variabel. `dd()`, singkatan dari *dump and die*, mencetak lalu langsung menghentikan permintaan dengan status 500. `dump()` mencetak lalu membiarkan kode berikutnya berjalan. Di rute HTTP Laravel 13, keluaran `dump()` terkirim lebih dulu sehingga respons asli rutenya hilang, jadi ia lebih cocok dipakai di terminal. Keduanya menunjukkan file dan nomor baris tempat ia dipanggil, misalnya `routes/web.php:17`.',
        },
        {
          term: 'log',
          meaning:
            'Catatan yang ditulis program ke sebuah file atau ke keluaran terminal selama berjalan. Di Laravel, `Log::debug(...)` menulis ke file `storage/logs/laravel.log`. Berbeda dari `dd()`, log tidak menghentikan apa pun dan tetap ada sesudah permintaan selesai, sehingga cocok untuk memeriksa apa yang terjadi beberapa langkah sebelumnya.',
        },
        {
          term: 'Xdebug',
          meaning:
            'Ekstensi PHP untuk debugging langkah demi langkah, padanan `--inspect` di dunia PHP. Dinyalakan dengan pengaturan `xdebug.mode=debug`, lalu disambungkan ke editor seperti Visual Studio Code atau PhpStorm. Sub-bab ini hanya memperkenalkannya dan tidak menjalankannya, sebab pemasangannya berbeda di setiap sistem.',
        },
      ),

      h2('Bug yang tidak terlihat dari hasil akhirnya'),
      code(
        'js',
        `
        // Prices arrive as strings because they come from a form or a query string.
        const keranjang = [
          { nama: 'Buku', harga: '45000' },
          { nama: 'Pena', harga: '5000' },
        ];

        function hitungTotal(barang) {
          let total = 0;
          for (const b of barang) {
            debugger;
            total = total + b.harga;
          }
          return total;
        }

        console.log('Total:', hitungTotal(keranjang));
        `,
        { filename: 'total.js' },
      ),
      code(
        'bash',
        `
        $ node total.js
        Total: 0450005000
        `,
      ),
      p(
        'Harga dikirim sebagai teks karena datang dari formulir atau dari query string, dan itu sangat lazim di backend. Pernyataan `debugger;` di baris 10 sudah ada, tetapi diabaikan karena programnya dijalankan dengan `node` biasa. Hasilnya salah, dan hasil akhir itu tidak memberi petunjuk di putaran mana kesalahannya terjadi.',
      ),

      h2('Menelusurinya dengan node inspect'),
      p(
        'Jalankan file yang sama lewat `node inspect`. Node berhenti di baris pertama, lalu kamu mengetik perintah di prompt `debug>`. Sesi di bawah adalah keluaran asli. Baris yang dimulai `debug>` adalah tempat perintah diketik, dan perintahnya ditulis di catatan sesudah tanda pagar.',
      ),
      code(
        'text',
        `
        $ node inspect total.js
        < Debugger listening on ws://127.0.0.1:9229/<id-acak>
        < For help, see: https://nodejs.org/learn/getting-started/debugging
        connecting to 127.0.0.1:9229 ... ok
        < Debugger attached.
        debug> Break on start in total.js:2
          1 // Prices arrive as strings because they come from a form or a query string.
        > 2 const keranjang = [
          3   { nama: 'Buku', harga: '45000' },
          4   { nama: 'Pena', harga: '5000' },
        debug> break in total.js:10                     # cont
          8   let total = 0;
          9   for (const b of barang) {
        >10     debugger;
         11     total = total + b.harga;
         12   }
        debug> 'Buku'                                   # exec b.nama
        debug> '45000'                                  # exec b.harga
        debug> 'string'                                 # exec typeof b.harga
        debug> 0                                        # exec total
        debug> step in total.js:11                      # next
          9   for (const b of barang) {
         10     debugger;
        >11     total = total + b.harga;
         12   }
         13   return total;
        debug> 0                                        # exec total
        debug> 'number'                                 # exec typeof total
        debug> break in total.js:10                     # cont
          8   let total = 0;
          9   for (const b of barang) {
        >10     debugger;
         11     total = total + b.harga;
         12   }
        debug> '045000'                                 # exec total
        `,
        {
          caption:
            'ID di alamat `ws://` diganti tulisan `<id-acak>` karena berbeda setiap kali. Catatan sesudah tanda pagar ditambahkan untuk menunjukkan perintah yang diketik, karena di terminal ketikannya tidak tercetak ulang.',
        },
      ),
      p(
        "Bacalah dari atas ke bawah seperti cerita. Pada putaran pertama `b.harga` bertipe `'string'`, sedangkan `total` masih angka `0` bertipe `'number'`. Begitu baris 11 dijalankan dan program berhenti lagi di putaran kedua, `total` sudah menjadi teks `'045000'`. Di JavaScript, angka ditambah teks menghasilkan teks yang digabung, bukan dijumlahkan. Bug-nya terjadi tepat di baris 11 pada putaran pertama, dan debugger memperlihatkan momen itu secara langsung.",
      ),
      p(
        'Perbaikannya mengubah teks menjadi angka sebelum dijumlahkan, lalu baris `debugger;` dihapus karena tugasnya sudah selesai.',
      ),
      code(
        'bash',
        `
        $ node total-benar.js
        Total: 50000
        `,
        {
          caption:
            'Isi `total-benar.js` sama dengan `total.js`, dengan baris 11 menjadi `total = total + Number(b.harga)` dan baris `debugger;` dihapus.',
        },
      ),

      h2('Debugger grafis lewat --inspect'),
      p(
        '`node inspect` cukup untuk file kecil. Untuk server yang lebih besar, kebanyakan developer memakai debugger grafis di editor atau browser. Caranya menyalakan server dengan `--inspect`, lalu menyambung dari alat grafisnya. Panduan resmi Node mendaftar beberapa alat yang bisa menyambung, di antaranya Chrome DevTools dan Visual Studio Code.',
      ),
      code(
        'bash',
        `
        $ PORT=3002 node --inspect server.js
        Debugger listening on ws://127.0.0.1:9229/<id-acak>
        For help, see: https://nodejs.org/learn/getting-started/debugging
        Server jalan di http://localhost:3002 (PID 65463)
        `,
      ),
      callout(
        'danger',
        'Jangan pernah membuka inspector ke jaringan',
        'Panduan resmi Node memperingatkan bahwa bila inspector diikat ke alamat `0.0.0.0`, siapa pun yang bisa menjangkau alamat IP-mu dapat menyambung ke debugger tanpa batasan apa pun dan menjalankan kode apa saja. Bawaannya `127.0.0.1` sudah aman. Jangan mengubahnya, apalagi di server sungguhan.',
      ),

      h2('Padanannya di Laravel'),
      p(
        'Bug serupa di PHP punya bentuk yang khas Indonesia. Harga diketik dengan titik sebagai pemisah ribuan, misalnya `45.000`. PHP membaca titik itu sebagai tanda desimal.',
      ),
      code(
        'php',
        `
        Route::get('/cek-total', function () {
            // Prices typed the Indonesian way, with a dot as the thousands separator.
            $keranjang = [['nama' => 'Buku', 'harga' => '45.000'], ['nama' => 'Pena', 'harga' => '5.000']];
            $total = 0;
            foreach ($keranjang as $b) {
                \\Illuminate\\Support\\Facades\\Log::debug('menambah', ['harga' => $b['harga'], 'jadi' => $total + $b['harga']]);
                $total = $total + $b['harga'];
            }
            dd($total, gettype($total));
        });
        `,
        { filename: 'routes/web.php' },
      ),
      code(
        'text',
        `
        $ curl -s -o halaman.html -w 'status=%{http_code}\\n' http://127.0.0.1:8000/cek-total
        status=500

        Isi halaman.html sesudah tag HTML-nya dibuang:
        50.0 // routes/web.php:17
        "double" // routes/web.php:17

        $ cat storage/logs/laravel.log
        [2026-10-08 15:25:31] local.DEBUG: menambah {"harga":"45.000","jadi":45.0}
        [2026-10-08 15:25:31] local.DEBUG: menambah {"harga":"5.000","jadi":50.0}
        `,
      ),
      p(
        'Totalnya 50.0, bukan 50.000, dan tidak ada satu pun peringatan. `dd()` menunjukkan hasil akhir beserta tipenya, `double`, yaitu nama PHP untuk bilangan pecahan. Log menunjukkan langkah demi langkahnya, persis seperti `exec` di debugger Node tadi. Teks `45.000` dibaca sebagai empat puluh lima koma nol, bukan empat puluh lima ribu.',
      ),
      code(
        'php',
        `
        Route::get('/cek-dump', function () {
            dump('45.000' + '5.000');
            return 'lanjut';
        });
        `,
        { filename: 'routes/web.php' },
      ),
      code(
        'text',
        `
        $ curl -s -w '\nstatus=%{http_code}\n' http://127.0.0.1:8000/cek-dump
        Isi halamannya sesudah tag HTML dibuang:
        50.0 // routes/web.php:21
        status=200
        `,
      ),
      p(
        'Perhatikan bahwa tulisan `lanjut` **tidak muncul**, padahal rutenya mengembalikan teks itu. Di Laravel 13, `dump()` di sebuah rute HTTP langsung mengirim keluarannya ke browser, sehingga respons asli rute itu tidak lagi bisa dikirim. Kodenya sendiri tetap berjalan. Percobaan terpisah dengan rute yang menulis log sesudah `dump()` lalu mengembalikan status 201 membuktikannya. Baris lognya tercatat, tetapi browser menerima status 200 berisi keluaran dump saja, dan log mencatat `Cannot modify header information - headers already sent`. Di Laravel 12, tulisan `lanjut` masih ikut tampil, jadi contoh lama di internet bisa menyesatkan.',
      ),
      p(
        'Karena itu, di rute HTTP pakai `Log::debug()` seperti contoh sebelumnya, yang mencatat tanpa mengganggu respons. Simpan `dump()` untuk terminal, misalnya di `php artisan tinker`, tempat ia mencetak nilainya lalu membiarkan kode berikutnya berjalan normal.',
      ),
      code(
        'bash',
        `
        $ php artisan tinker --execute="dump('45.000' + '5.000'); echo 'lanjut' . PHP_EOL;"
        50.0 // vendor/psy/psysh/src/ExecutionClosure.php(41) : eval()'d code:1
        lanjut
        `,
      ),
      p(
        'Perhatikan juga status `500`. `dd()` di Laravel menjawab dengan status 500, sehingga bila kamu lupa menghapusnya, frontend akan mengira server-nya rusak. Perbaikan sederhana di bawah membuang titik pemisah ribuan sebelum mengubah teks menjadi bilangan bulat, dan hanya benar untuk harga tanpa sen. Cara menyimpan uang dengan aman di database dibahas di bab Database SQL.',
      ),
      code(
        'bash',
        `
        $ php -r '
        $keranjang = [["nama" => "Buku", "harga" => "45.000"], ["nama" => "Pena", "harga" => "5.000"]];
        $total = 0;
        foreach ($keranjang as $b) {
            $total += (int) str_replace(".", "", $b["harga"]);
        }
        var_dump($total);'
        int(50000)
        `,
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kamu sedang men-debug sebuah server Node dengan `--inspect`, lalu membuka terminal lain dan menjalankan server kedua untuk dibandingkan, juga dengan `--inspect`. Server kedua terlihat menyala normal. Kamu memasang breakpoint di editor, mengirim permintaan ke server kedua, dan tidak ada yang berhenti.',
      ),
      code(
        'bash',
        `
        $ PORT=3003 node --inspect server.js
        Starting inspector on 127.0.0.1:9229 failed: address already in use
        Server jalan di http://localhost:3003 (PID 65472)
        `,
      ),
      p(
        'Baris pertama mudah terlewat karena baris kedua terlihat seperti kabar baik. Port 9229 sudah dipakai inspector server pertama, sehingga inspector server kedua gagal menyala. Node tidak menghentikan program karena itu. Server-nya tetap berjalan, hanya tanpa inspector. Editormu tersambung ke server **pertama**, sehingga breakpoint tidak pernah tersentuh oleh permintaan ke server kedua. Jalan keluarnya memberi port inspector sendiri.',
      ),
      code(
        'bash',
        `
        $ PORT=3004 node --inspect=9230 server.js
        Debugger listening on ws://127.0.0.1:9230/<id-acak>
        For help, see: https://nodejs.org/learn/getting-started/debugging
        Server jalan di http://localhost:3004 (PID 65481)
        `,
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Starting inspector on 127.0.0.1:9229 failed: address already in use
        `,
      ),
      p(
        'Inspector gagal, tetapi program tetap berjalan. Ini satu-satunya error di sub-bab ini yang tidak menghentikan apa pun, dan karena itu paling berbahaya. Periksa selalu baris `Debugger listening on` sebelum memasang breakpoint.',
      ),
      code(
        'text',
        `
        HTTP/1.1 500 Internal Server Error
        `,
        { caption: 'Status yang diterima frontend ketika `dd()` tertinggal di sebuah rute.' },
      ),
      p(
        'Status 500 dari rute yang tadinya sehat, tanpa pesan error di log, sering berarti ada `dd()` yang lupa dihapus. Cari dengan `grep -rn "dd(" app routes` sebelum menyimpulkan ada yang rusak.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Starting inspector on 127.0.0.1:9229 failed: address already in use`',
            'Port inspector sudah dipakai program lain yang juga di-debug',
            'Pakai port lain dengan `--inspect=9230`',
          ],
          [
            'Breakpoint tidak pernah berhenti',
            'Debugger tersambung ke process yang berbeda, atau program dijalankan tanpa `--inspect`',
            'Periksa baris `Debugger listening on` dan port-nya',
          ],
          [
            'Status `500` tanpa error di log',
            '`dd()` tertinggal di kode',
            'Hapus `dd()` sesudah selesai memeriksa',
          ],
          [
            'Total berupa teks yang digabung, misalnya `0450005000`',
            'Angka dari formulir masih bertipe teks',
            'Ubah dengan `Number()` sebelum dijumlahkan',
          ],
          [
            'Total PHP berupa pecahan kecil, misalnya `50.0`',
            'Titik pemisah ribuan dibaca sebagai tanda desimal',
            'Buang pemisah ribuan sebelum diubah menjadi bilangan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya memakai `console.log` di akhir fungsi',
            'Hasilnya kan terlihat',
            'Yang terlihat hanya hasil akhir. Bug di contoh ini terjadi di putaran pertama, dan baru terlihat lewat debugger',
          ],
          [
            'Menebak penyebab lalu langsung mengubah kode',
            'Rasanya sudah tahu masalahnya',
            'Tebakan yang salah menambah bug baru. Debugger memperlihatkan nilai sebenarnya sebelum kamu mengubah apa pun',
          ],
          [
            'Mengabaikan baris pertama keluaran `--inspect`',
            'Server-nya tetap menyala',
            'Inspector bisa gagal tanpa menghentikan server. Breakpoint tidak akan pernah berhenti',
          ],
          [
            'Mengikat inspector ke `0.0.0.0` supaya bisa disambung dari mana saja',
            'Lebih praktis',
            'Panduan resmi Node memperingatkan siapa pun di jaringan bisa menjalankan kode apa saja di program itu',
          ],
          [
            'Meninggalkan `dd()` atau `debugger;` di kode yang di-commit',
            'Tidak berbahaya kalau tidak ada debugger tersambung',
            '`debugger;` memang diabaikan tanpa debugger, tetapi `dd()` menghentikan permintaan dengan status 500',
          ],
          [
            'Menganggap PHP selalu menjumlahkan teks berisi angka dengan benar',
            'Teks `45000` ditambah `5000` memang menghasilkan 50000',
            'Teks `45.000` dibaca sebagai 45, sehingga totalnya 50.0 tanpa peringatan',
          ],
        ],
      ),
      p(
        "Baris kedua menyangkut cara berpikir, bukan alat. Saat bug muncul, dorongan pertama adalah menebak lalu mengubah kode. Debugger menggeser urutannya menjadi melihat dulu, baru mengubah. Pada contoh di sub-bab ini, nilai `'045000'` di putaran kedua langsung menunjuk penyebabnya, dan tidak ada tebakan yang diperlukan.",
      ),
      callout(
        'tip',
        'Tiga pertanyaan untuk setiap breakpoint',
        'Saat program berhenti, tanyakan tiga hal dengan `exec`. Berapa isi variabel ini, apa tipenya, dan apakah itu yang kamu harapkan. Jawaban "tidak" pada pertanyaan ketiga adalah tempat bug-nya, atau tepat sesudahnya.',
      ),

      references(
        {
          label: 'Debugging Node.js',
          href: 'https://nodejs.org/en/learn/getting-started/debugging',
          source: 'Node.js',
          note: 'Opsi `--inspect` dan `--inspect-brk`, daftar debugger grafis, dan peringatan keamanan inspector',
        },
        {
          label: 'Debugger',
          href: 'https://nodejs.org/api/debugger.html',
          source: 'Node.js Docs',
          note: 'Debugger bawaan `node inspect` beserta perintah `cont`, `next`, dan `exec`',
        },
        {
          label: 'Helpers',
          href: 'https://laravel.com/docs/13.x/helpers',
          source: 'Laravel Docs',
          note: 'Fungsi bantuan untuk memeriksa isi variabel',
        },
        {
          label: 'Logging',
          href: 'https://laravel.com/docs/13.x/logging',
          source: 'Laravel Docs',
          note: '`Log::debug` dan file `storage/logs/laravel.log`',
        },
        {
          label: 'Step Debugging',
          href: 'https://xdebug.org/docs/step_debug',
          source: 'Xdebug',
          note: 'Debugger langkah demi langkah untuk PHP lewat `xdebug.mode=debug`',
        },
      ),
    ],
  ),
];
