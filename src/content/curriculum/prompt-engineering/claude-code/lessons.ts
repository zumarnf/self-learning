import {
  callout,
  checklist,
  code,
  compare,
  h2,
  ol,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Prompt Engineering — Chapter 3, eight lessons.
 *
 * Claude Code as the first concrete agent. Every lesson names the problem before it names the
 * feature, because feature names move faster than the reasons behind them and the reader has to
 * be able to follow the material after a rename.
 *
 * The chapter deliberately assumes Chapters 1 and 2. Nothing general is re-taught here; what is
 * added is the part that only exists once the answer can change files on disk.
 */
export const lessons: LessonDraft[] = [
  written(
    'dari-chatbot-ke-agent',
    'Dari Chatbot ke Coding Agent',
    19,
    'Apa yang berubah ketika jawabannya bisa mengubah isi disk-mu.',
    [
      p(
        'Dua bab pertama membahas percakapan, yaitu teks masuk dan teks keluar. Bab ini membahas hal yang bentuknya mirip tetapi sifatnya berbeda, yaitu program yang memakai model bahasa untuk memutuskan langkah, lalu benar-benar menjalankan langkah itu di komputermu.',
      ),
      p(
        'Perbedaannya bukan pada kepintaran modelnya. Model yang sama bisa menjalankan keduanya. Yang berbeda adalah apa yang terjadi sesudah ia memutuskan, dan konsekuensi dari perbedaan itu jauh lebih besar daripada yang terlihat.',
      ),

      terms(
        {
          term: 'coding agent',
          meaning:
            'Program yang memakai model bahasa untuk mengerjakan tugas pemrograman lewat alat yang ia punya, seperti membaca file, menulis file, menjalankan perintah, dan memanggil layanan luar. Claude Code dan Codex adalah dua contohnya. Ciri pembedanya dari chatbot bukan mutu jawabannya, melainkan kenyataan bahwa keluarannya berupa perubahan nyata dan bukan hanya teks.',
        },
        {
          term: 'agentic loop',
          meaning:
            'Siklus yang menjadi inti kerja agent, yaitu model memutuskan langkah, sistem menjalankannya, hasilnya kembali ke model, lalu model memutuskan langkah berikutnya. Siklus berhenti ketika model menganggap pekerjaannya selesai. Karena titik berhenti itu ditentukan model, memberinya cara memeriksa hasil adalah hal terpenting yang bisa kamu lakukan.',
        },
        {
          term: 'harness',
          meaning:
            'Program di sekeliling model yang menyediakan alat, menjalankan panggilan, mengelola context window, dan menegakkan izin. Dibaca "harnes". Claude Code adalah harness, dan yang membedakan satu agent dari agent lain sebagian besar justru harness-nya, bukan modelnya.',
        },
        {
          term: 'surface (permukaan)',
          meaning:
            'Tempat kamu memakai agent, misalnya terminal, ekstensi editor, aplikasi desktop, atau browser. Claude Code memakai istilah ini di dokumentasinya. Yang perlu kamu tahu, seluruh permukaan itu memakai mesin yang sama, sehingga file instruksi project dan pengaturanmu berlaku di semuanya.',
        },
        {
          term: 'permission mode (mode izin)',
          meaning:
            'Pengaturan yang menentukan tindakan apa saja yang boleh berjalan tanpa bertanya kepadamu lebih dulu. Inilah lapisan yang benar-benar menegakkan batas, berbeda dari instruksi di prompt yang sifatnya arahan. Dibahas penuh di Bab 4 bersama padanannya di Codex.',
        },
        {
          term: 'checkpoint',
          meaning:
            'Titik simpan yang dibuat otomatis sebelum agent mengubah file, sehingga kamu bisa mengembalikan keadaan percakapan, keadaan file, atau keduanya. Berguna sebagai jaring pengaman cepat, tetapi ia bukan pengganti git karena hanya melacak perubahan lewat alat penyunting file milik agent.',
        },
        {
          term: 'headless mode',
          meaning:
            'Menjalankan agent tanpa antarmuka percakapan, biasanya lewat satu perintah yang menerima prompt dan mencetak hasilnya. Dipakai di CI, di hook sebelum commit, atau di skrip. Bentuknya di Claude Code adalah `claude -p "prompt"`.',
        },
      ),

      h2('Tiga hal yang berubah'),
      p(
        'Semua yang akan kamu pelajari di bab ini turun dari tiga perubahan ini. Kalau kamu memahami ketiganya, sisanya menjadi masuk akal dengan sendirinya.',
      ),
      table(
        ['Aspek', 'Chatbot', 'Coding agent'],
        [
          [
            'Keluarannya',
            'Teks yang kamu salin sendiri kalau mau dipakai',
            'Perubahan file dan perintah yang benar-benar berjalan',
          ],
          [
            'Bahan yang dipakainya',
            'Yang kamu tempel',
            'Yang ia cari dan baca sendiri, sehingga kamu tidak sepenuhnya tahu isinya',
          ],
          [
            'Panjang satu pekerjaan',
            'Satu atau beberapa giliran',
            'Puluhan langkah, dan context window bisa penuh di tengah jalan',
          ],
          [
            'Akibat kesalahan',
            'Kamu membacanya lalu membuangnya',
            'File sudah berubah, perintah sudah berjalan',
          ],
          [
            'Yang menghentikan pekerjaan',
            'Kamu, karena kamu yang mengetik giliran berikutnya',
            'Model, ketika ia menganggap hasilnya sudah terlihat selesai',
          ],
        ],
        'Baris terakhir adalah yang paling menentukan, dan sub-bab 3.7 seluruhnya membahasnya.',
      ),
      p(
        'Baris terakhir pantas dibaca dua kali. Pada chatbot, kamu adalah pemeriksa hasil karena kamu membaca setiap jawaban sebelum memakainya. Pada agent yang bekerja puluhan langkah, kamu tidak membaca setiap langkah, sehingga pemeriksaan harus datang dari tempat lain. Kalau tidak ada, satu-satunya sinyal yang tersedia adalah kesan bahwa pekerjaannya terlihat selesai.',
      ),

      h2('Apa yang bisa dikerjakannya'),
      p(
        'Sebelum masuk ke teknik, ada baiknya kamu punya gambaran konkret. Berikut bentuk pekerjaan yang cocok, dengan contoh yang memakai project di kurikulum ini.',
      ),
      table(
        ['Bentuk pekerjaan', 'Kenapa cocok', 'Contoh'],
        [
          [
            'Pekerjaan berulang yang membosankan',
            'Langkahnya jelas dan hasilnya mudah diperiksa',
            'Menulis test untuk modul yang belum punya test',
          ],
          [
            'Menelusuri codebase asing',
            'Ia bisa membaca banyak file lebih cepat daripada kamu',
            'Menjawab bagaimana autentikasi bekerja di project ini',
          ],
          [
            'Bug dengan gejala yang jelas',
            'Ada sinyal yang bisa merah, yaitu test atau pesan error',
            'Login gagal sesudah sesi kedaluwarsa',
          ],
          [
            'Perubahan yang menyentuh banyak file',
            'Melelahkan bagi manusia dan mudah bagi agent',
            'Mengganti nama sebuah fungsi beserta seluruh pemanggilnya',
          ],
          [
            'Pekerjaan git yang rutin',
            'Bentuk keluarannya sangat baku',
            'Membuat commit dan membuka pull request',
          ],
        ],
        'Ciri bersama kelimanya adalah adanya cara memeriksa hasilnya tanpa membaca seluruh perubahannya.',
      ),
      p(
        'Ciri bersama itu bukan kebetulan. Pekerjaan yang cocok untuk agent adalah pekerjaan yang punya pemeriksaan, dan pekerjaan yang tidak punya pemeriksaan bukan berarti tidak boleh dikerjakan agent, melainkan berarti kamu yang harus menjadi pemeriksanya. Menyadari perbedaan itu sebelum mulai jauh lebih murah daripada menyadarinya sesudah tiga puluh file berubah.',
      ),

      h2('Cara memulai yang tidak membuat kapok'),
      p(
        'Kalau ini pertama kalinya kamu memakai coding agent, urutan berikut menghemat banyak kekecewaan. Tiga langkah pertama tidak mengubah satu file pun.',
      ),
      steps(
        {
          title: 'Pakai untuk bertanya dulu',
          body: 'Buka project yang kamu kenal, lalu tanyakan hal yang kamu sudah tahu jawabannya. Ini memberimu gambaran seberapa dalam ia membaca dan seberapa dapat dipercaya jawabannya, tanpa risiko apa pun.',
        },
        {
          title: 'Lalu untuk menelusuri yang belum kamu tahu',
          body: 'Tanyakan hal yang kamu memang belum paham di project itu. Ini kegunaan yang sering diremehkan, dan dokumentasi Claude Code menyebutnya sebagai cara masuk yang efektif ke codebase asing.',
        },
        {
          title: 'Lalu minta rencana, bukan perubahan',
          body: 'Minta ia menyusun rencana untuk sebuah perubahan tanpa mengerjakannya. Kamu bisa menilai apakah pemahamannya benar sebelum satu baris pun berubah.',
        },
        {
          title: 'Baru minta perubahan kecil yang bisa diverifikasi',
          body: 'Pilih pekerjaan yang punya test atau punya cara diperiksa cepat. Pastikan pekerjaanmu sudah tersimpan di git lebih dulu, karena itu jaring pengaman yang sebenarnya.',
        },
      ),
      callout(
        'warning',
        'Simpan pekerjaanmu ke git sebelum menyerahkan sesuatu ke agent',
        'Ini bukan soal ketidakpercayaan, melainkan soal kemampuan membatalkan. Perubahan yang belum tersimpan di git tidak punya cara dikembalikan kalau ternyata arah kerjanya salah. Checkpoint bawaan agent membantu, tetapi ia hanya melacak perubahan yang dibuat lewat alat penyuntingnya sendiri dan tidak menangkap perubahan lewat perintah shell.',
      ),

      h2('Yang tetap menjadi tugasmu'),
      p(
        'Ada beberapa hal yang tidak berpindah ke agent, dan menyadarinya sejak awal mencegah kekecewaan yang bentuknya khas.',
      ),
      ul(
        'Memutuskan **apa** yang layak dibangun. Agent bisa menyusun rencana, tetapi ia tidak tahu prioritas produkmu.',
        'Menyediakan **domain knowledge** yang tidak ada di kode, seperti kesepakatan tim dan alasan di balik keputusan lama.',
        'Menentukan **apa artinya selesai**, dan menyediakan cara memeriksanya.',
        'Meninjau perubahan yang **sulit dibalik**, terutama yang menyentuh data atau sistem bersama.',
        'Menanggung **keputusan akhir**. Kode yang masuk ke repositorimu adalah tanggung jawabmu, siapa pun yang mengetiknya.',
      ),
      p(
        'Butir terakhir bukan formalitas hukum. Ia punya akibat praktis pada cara kamu bekerja, yaitu kamu tidak boleh menyetujui perubahan yang tidak kamu pahami. Kalau sebuah diff terlalu besar untuk kamu tinjau, itu tanda pekerjaannya perlu dipecah, bukan tanda kamu perlu meninjaunya lebih cepat.',
      ),

      h2('Peta bab ini'),
      p(
        'Tujuh sub-bab berikutnya disusun mengikuti urutan yang akan kamu temui di pemakaian nyata.',
      ),
      table(
        ['Sub-bab', 'Masalah yang diselesaikan'],
        [
          ['3.2 Context window sebagai anggaran', 'Kualitas menurun ketika konteks penuh'],
          ['3.3 Explore, plan, code, commit', 'Agent mengerjakan masalah yang salah'],
          ['3.4 Prompt spesifik di agent', 'Hasilnya melenceng dari yang kamu maksud'],
          ['3.5 CLAUDE.md', 'Kamu mengetik penjelasan yang sama tiap sesi'],
          ['3.6 Skills, subagent, dan hooks', 'Prosedur panjang dan aturan yang harus dijamin'],
          ['3.7 Verifikasi kerja agent', 'Selesai berarti terlihat selesai'],
          ['3.8 Pola kegagalan', 'Sesi yang berputar tanpa maju'],
        ],
        'Tiap barisnya menyebut masalah lebih dulu, karena nama fiturnya bisa berubah sedangkan masalahnya tidak.',
      ),

      h2('Rangkuman'),
      ul(
        'Agent berbeda dari chatbot bukan karena modelnya, melainkan karena keluarannya berupa perubahan nyata.',
        'Yang menghentikan pekerjaan adalah model, ketika hasilnya terlihat selesai, sehingga pemeriksaan harus datang dari tempat lain.',
        'Pekerjaan yang cocok adalah yang punya cara diperiksa tanpa membaca seluruh perubahannya.',
        'Mulailah dari bertanya dan menelusuri, karena keduanya tidak mengubah apa pun.',
        'Simpan pekerjaanmu ke git sebelum menyerahkan sesuatu ke agent.',
        'Keputusan akhir tetap milikmu, sehingga perubahan yang tidak kamu pahami tidak boleh kamu setujui.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Selisih antara chatbot dan coding agent bukan kecerdasannya melainkan bahwa agent **menjalankan perintah** dan **mengubah file**. Dua kemampuan itu mengubah seluruh cara memperlakukannya.',
      ),
      code(
        'text',
        `
        Yang dilakukan chatbot:
          membaca prompt -> menghasilkan teks
          seluruh akibatnya ada pada teks itu

        Yang dilakukan coding agent:
          membaca prompt -> membaca file -> menjalankan perintah
          -> mengubah file -> menjalankan perintah lagi

        Setiap panah di baris kedua adalah tindakan yang punya
        akibat di luar percakapan.

        Karena itu pertanyaan pentingnya bergeser:
          chatbot : "apakah jawabannya benar?"
          agent   : "apa yang boleh ia lakukan, dan bagaimana kita
                     tahu hasilnya benar?"
        `,
        {
          caption:
            'Pertanyaan kedua tidak bisa dijawab dengan membaca jawaban. Ia dijawab dengan menjalankan perintah.',
        },
      ),
      p(
        'Kemampuan menjalankan perintah itulah yang membuat agent bisa memeriksa kerjanya sendiri, dan pada project ini perintahnya sudah ada beserta waktunya.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          type-check       1.910 ms   exit=0
          format:check     3.914 ms   exit=1
          lint             7.031 ms   exit=0
          test             8.025 ms   exit=0  (101 test)

        Keempatnya selesai dalam 20,9 detik.

        Itulah selisih paling praktis antara chatbot dan agent:
        chatbot bisa mengatakan "kodenya benar", sementara agent
        bisa MENJALANKAN keempat perintah itu dan membaca hasilnya.

        Perhatikan satu di antaranya sudah berwarna merah.
        `,
      ),
      p('Dan project ini punya contoh nyata tentang kenapa klaim tanpa perintah tidak cukup.'),
      code(
        'text',
        `
        Diukur sungguhan:

          npm run format:check   exit=1
            [warn] src/test/sidebar-nav.test.tsx

        File itu terakhir diubah pada commit yang jauh lebih lama
        dan TIDAK disentuh dalam pekerjaan ini.

        Artinya pemeriksaan format memang belum pernah dijalankan
        otomatis di project ini, dan penyimpangannya baru terlihat
        ketika perintahnya benar-benar dijalankan.

        Klaim "semua pemeriksaan hijau" akan salah, dan tidak ada
        yang menyadarinya tanpa menjalankan perintahnya.

        CATATAN LANJUTAN: penyimpangan ini akhirnya diperbaiki,
        sebagai perubahan TERPISAH dan atas persetujuan pemilik
        project. Jadi menjalankan perintah yang sama sekarang
        memberi exit=0. Yang tetap berlaku adalah pelajarannya:
        ia tidak terlihat oleh siapa pun sampai perintahnya
        benar-benar dijalankan.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kemampuan bertindak membawa kelas kegagalan yang tidak ada pada chatbot, dan yang pertama adalah tindakan yang sulit dibatalkan.',
      ),
      code(
        'text',
        `
        Tindakan yang akibatnya tidak bisa ditarik kembali:

          git commit ke branch bersama
          git push
          deploy
          migrasi ke basis data produksi
          email yang terkirim
          file yang dihapus

        Diuji di bab Keamanan pada project ini: nilai yang pernah
        masuk riwayat git TETAP terbaca sesudah commit-nya dihapus,
        dan bahkan tanpa tahu nama file-nya:

          git rev-list --all | while read c; do
            git grep -h 'sk_live' "$c"; done
          -> "kunciBayar": "sk_live_CONTOH_BUKAN_ASLI"

        Karena itu aturan project ini menuliskannya sebagai gerbang
        keras: jangan commit, push, atau deploy kecuali diminta.
        `,
      ),
      p(
        'Project ini juga memasang penjaga yang benar-benar berjalan, bukan sekadar aturan tertulis.',
      ),
      code(
        'text',
        `
        Diukur sungguhan dari .claude/settings.json:

          UserPromptSubmit   1 hook   prompt-context.py
          PreToolUse         1 hook   guard-hard-rules.py
          Stop               2 hook   verify-skill-label.py
                                      check-turn-discipline.py

        Dan penjaga PreToolUse itu BENAR-BENAR MENYALA saat materi
        ini disusun. Ketika sebuah percobaan hendak membuat file
        .env berisi kredensial contoh di dalam repositori uji,
        perintahnya DITOLAK dengan pesan:

          security.md -> Secrets & Configuration: file rahasia
          (.env, *.pem, *.key) tidak boleh masuk version control.

        Percobaannya lalu ditulis ulang memakai nama file lain.
        `,
        {
          caption:
            'Aturan yang dijalankan mesin menolak pada saat kejadian. Aturan yang hanya tertulis bergantung pada ingatan.',
        },
      ),
      p(
        'Kegagalan kedua adalah agent yang melakukan lebih banyak daripada yang diminta, dan batasnya harus dinyatakan.',
      ),
      code(
        'text',
        `
        Bentuk yang khas:

          diminta : "ganti nama variabel x menjadi total"
          terjadi : seluruh file ikut diformat ulang

          diminta : "perbaiki bug ini"
          terjadi : tiga file lain ikut "dirapikan"

        Akibatnya bukan hanya diff yang besar. Diamati sebagai pola
        umum pada review: di atas 400 baris, reviewer memindai lalu
        menyetujui, dan review yang tidak terjadi terlihat persis
        sama dengan review yang terjadi.

        Yang menutupnya: batas eksplisit di prompt, yaitu "jangan
        ubah apa pun selain itu", dan memeriksa diff sebelum
        menerimanya.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN KETIGA: agent yang menyatakan selesai tanpa bukti.

        Aturan project ini menuliskannya sebagai gerbang keras:

          "Selesai = test ditulis dan dijalankan + seluruh check
           hijau + lolos pemeriksaan keamanan. Klaim tanpa output
           perintah bukan verifikasi."

        Dan project ini memasang hook Stop yang memeriksa disiplin
        giliran, sehingga pemeriksaannya tidak bergantung pada
        ingatan seseorang.
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Berpindah dari chatbot ke agent mengubah apa yang perlu diperhatikan, dan sebagian besar kesalahannya berupa kebiasaan lama yang terbawa.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menerima klaim "sudah saya perbaiki, testnya lulus"',
            'Katanya sudah dijalankan',
            'Diukur pada project ini, `format:check` gagal pada file lama. Minta keluaran perintahnya',
          ],
          [
            'Tidak menyatakan batas apa yang boleh diubah',
            'Yang penting kan hasilnya',
            'Perubahan menyebar ke file lain, dan diff yang besar disetujui tanpa dibaca',
          ],
          [
            'Membiarkan agent commit atau push sendiri',
            'Biar cepat selesai',
            'Diuji, nilai yang pernah masuk riwayat git tetap terbaca sesudah commit-nya dihapus',
          ],
          [
            'Menulis aturan tanpa penjaga yang menjalankannya',
            'Sudah ditulis jelas',
            'Diamati, penjaga PreToolUse project ini MENOLAK satu perintah saat materi ini disusun',
          ],
          [
            'Memakai agent seperti chatbot, tanpa memberinya perintah',
            'Yang penting jawabannya',
            'Diukur, empat pemeriksaan project ini selesai dalam 20,9 detik. Itu kemampuan yang tidak dipakai',
          ],
          [
            'Menerima diff besar tanpa membacanya',
            'Sudah ada testnya',
            'Review yang tidak terjadi terlihat sama dengan review yang terjadi. Pecah perubahannya',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Yang dieksekusi adalah perintah pemeriksaan project ini beserta waktunya, pembacaan konfigurasi hook yang terpasang, dan satu pengamatan langsung ketika penjaga `PreToolUse` menolak sebuah perintah saat materi ini disusun. Perilaku model sebagai agent dijelaskan mengikuti dokumentasi resminya dan ditandai sebagai tidak diukur di sini.',
      ),
      references(
        {
          label: 'Claude Code overview',
          href: 'https://code.claude.com/docs/en/overview',
          source: 'Anthropic',
          note: 'Gambaran resmi tentang apa yang bisa dikerjakan dan di permukaan mana ia berjalan.',
        },
        {
          label: 'Ask codebase questions',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Menyebut penelusuran codebase sebagai cara masuk yang efektif, tanpa perlu prompt khusus.',
        },
        {
          label: 'Checkpointing',
          href: 'https://code.claude.com/docs/en/checkpointing',
          source: 'Anthropic',
          note: 'Menyatakan sendiri bahwa checkpoint hanya melacak perubahan lewat alat penyuntingnya dan bukan pengganti git.',
        },
      ),
    ],
  ),

  written(
    'context-window-anggaran',
    'Context Window sebagai Anggaran',
    20,
    'Sumber daya paling menentukan dalam satu sesi, dan cara membelanjakannya.',
    [
      p(
        'Dokumentasi Claude Code menyatakan sesuatu yang tidak biasa untuk sebuah panduan produk. Ia berkata bahwa hampir semua praktik terbaiknya berdiri di atas satu batasan, yaitu context window terisi cepat dan kualitas menurun seiring ia terisi.',
      ),
      p(
        'Kalimat itu layak dijadikan pegangan. Kalau kamu memahami satu hal saja dari bab ini, pahami bahwa context window adalah sumber daya yang kamu belanjakan, dan hampir setiap keputusan dalam sesi adalah keputusan belanja.',
      ),

      terms(
        {
          term: 'context window',
          meaning:
            'Ruang tempat seluruh percakapan berada, mencakup instruksi sistem, file instruksi project, tiap file yang dibaca, tiap keluaran perintah, dan seluruh pesan. Sudah dibahas di sub-bab 1.2, dan di sini ia berubah dari konsep menjadi hal yang kamu kelola aktif sepanjang sesi.',
        },
        {
          term: 'context rot',
          meaning:
            'Gejala menurunnya kualitas seiring context window terisi. Wujudnya berupa instruksi awal yang mulai diabaikan, kesalahan yang berulang, dan jawaban yang melenceng. Yang membuatnya menipu adalah kemunculannya bertahap, sehingga mudah disangka model sedang tidak bisa diandalkan padahal ruangnya yang sudah penuh.',
        },
        {
          term: 'compaction',
          meaning:
            'Peringkasan otomatis percakapan lama ketika ruang hampir habis, sehingga sesi bisa berlanjut. Menyelamatkan sesi dari berhenti, tetapi selalu membuang detail. Bisa kamu arahkan dengan menyebutkan apa yang wajib dipertahankan.',
        },
        {
          term: 'clear',
          meaning:
            'Perintah untuk mengosongkan context window dan memulai dari bersih di sesi yang sama. Berbeda dari compaction yang meringkas, ini membuang. Dipakai ketika kamu berpindah ke tugas yang tidak berhubungan, atau ketika konteksnya sudah tercampur kegagalan.',
        },
        {
          term: 'subagent',
          meaning:
            'Pekerjaan yang didelegasikan ke sesi terpisah dengan ruangnya sendiri, lalu hasilnya kembali sebagai ringkasan. Inilah alat paling ampuh untuk menjaga ruang utama tetap bersih, karena penelusuran yang membaca puluhan file terjadi di tempat lain dan hanya kesimpulannya yang masuk.',
        },
        {
          term: 'auto memory',
          meaning:
            'Catatan yang ditulis agent sendiri berdasarkan koreksi dan preferensi yang kamu berikan, tersimpan di luar percakapan dan dimuat lagi di sesi berikutnya. Berbeda dari file instruksi project yang kamu tulis sendiri. Isinya berupa hal yang tidak bisa disimpulkan dari kode, misalnya cara kerja yang kamu sukai.',
        },
      ),

      h2('Apa saja yang membelanjakan ruang'),
      p(
        'Sebelum bisa berhemat, kamu perlu tahu ke mana perginya. Urutan berikut disusun dari yang paling sering mengejutkan orang.',
      ),
      table(
        ['Pengeluaran', 'Besarannya', 'Catatan'],
        [
          [
            'Keluaran perintah yang panjang',
            'Bisa puluhan ribu token sekaligus',
            'Test yang gagal dengan stack trace panjang adalah penyebab tersering',
          ],
          [
            'File yang dibaca',
            'Sekitar 4.000 token per 300 baris kode',
            'Termasuk file yang ternyata tidak relevan',
          ],
          [
            'Penelusuran yang tidak dibatasi',
            'Tidak terbatas',
            'Permintaan menelusuri tanpa cakupan bisa membaca ratusan file',
          ],
          [
            'File instruksi project',
            'Ratusan sampai ribuan token',
            'Berbiaya tetap karena terbaca tiap sesi',
          ],
          ['Riwayat percakapan', 'Tumbuh terus', 'Termasuk jawaban agent, bukan hanya pesanmu'],
          [
            'Percobaan yang gagal',
            'Sama besarnya dengan yang berhasil',
            'Pendekatan keliru tetap menempati ruang sesudah dibatalkan',
          ],
        ],
        'Baris terakhir menjelaskan kenapa mengoreksi berulang justru memperburuk keadaan.',
      ),
      p(
        'Baris pertama punya perbaikan yang murah dan langsung terasa. Minta agent membatasi keluaran perintahnya sejak awal, misalnya menyaring baris yang penting saja. Satu kalimat di file instruksi project bisa memperpanjang umur sesimu secara mencolok.',
      ),
      code(
        'text',
        `
        # Contoh instruksi yang menghemat banyak ruang
        Saat menjalankan perintah yang mungkin mencetak keluaran
        panjang, batasi dulu keluarannya. Untuk test yang gagal,
        cukup tampilkan nama test-nya, pesan gagalnya, dan
        beberapa baris pertama yang menyebut kode project ini.
        `,
        { caption: 'Ditaruh sekali di file instruksi project, berlaku untuk seluruh sesi.' },
      ),

      h2('Empat cara membelanjakan dengan lebih baik'),
      steps(
        {
          title: 'Mulai bersih untuk tugas yang tidak berhubungan',
          body: 'Ini yang paling sering menolong dan paling sering dilupakan. Sesi yang berisi satu tugas, lalu pertanyaan tak berhubungan, lalu kembali ke tugas pertama, punya konteks yang penuh hal tidak relevan. Kosongkan di antara tugas.',
        },
        {
          title: 'Serahkan penelusuran ke subagent',
          body: 'Ketika kamu perlu tahu bagaimana sesuatu bekerja sebelum mengubahnya, minta penelusurannya dilakukan terpisah. File yang dibaca selama penelusuran menempati ruang subagent, sedangkan yang masuk ke ruangmu hanya kesimpulannya.',
        },
        {
          title: 'Batasi cakupan penelusuran',
          body: 'Permintaan menelusuri tanpa batas adalah cara tercepat memenuhi context window. Sebutkan folder, sebutkan pertanyaan yang harus dijawab, dan sebutkan kapan penelusurannya sudah cukup.',
        },
        {
          title: 'Arahkan compaction sebelum ia terjadi',
          body: 'Kamu bisa menyebutkan apa yang wajib bertahan sesudah peringkasan, misalnya daftar file yang sudah diubah dan perintah yang dipakai memverifikasi. Tanpa arahan, yang bertahan adalah apa pun yang dianggap paling penting saat itu.',
        },
      ),
      code(
        'text',
        `
        # Penelusuran tanpa batas
        Telusuri bagaimana project ini menangani autentikasi.

        # Penelusuran yang dibatasi
        Pakai subagent untuk menelusuri bagaimana refresh token
        ditangani di src/auth/, dan apakah sudah ada utilitas OAuth
        yang bisa saya pakai ulang. Laporkan sebagai daftar file
        beserta perannya, maksimal sepuluh baris. Jangan membaca
        di luar src/auth/ kecuali ada file lain yang benar-benar
        dipanggil dari sana.
        `,
        {
          caption:
            'Bentuk bawah menyebut cakupan, pertanyaan yang harus dijawab, dan bentuk laporannya.',
        },
      ),
      p(
        'Pembatasan bentuk laporan pada contoh itu bukan soal kerapian. Laporan sepuluh baris menempati ruangmu sepuluh baris, sedangkan laporan yang menyalin potongan kode dari dua puluh file menempati ruang seperti kamu membaca sendiri dua puluh file itu.',
      ),

      h2('Kapan mulai bersih lebih baik daripada meringkas'),
      p(
        'Keduanya membuat ruang, tetapi dengan cara yang berbeda dan cocok untuk keadaan yang berbeda.',
      ),
      compare(
        {
          title: 'Meringkas',
          lang: 'text',
          code: `
          Konteks penuh
                 |
                 v
          Diringkas menjadi catatan pendek
                 |
                 v
          Lanjut dengan ringkasan itu
          `,
          notes: [
            'Cocok ketika kamu masih di tengah satu pekerjaan yang sama.',
            'Detail hilang, sehingga sebutkan apa yang wajib bertahan.',
            'Riwayat keputusan tetap terbawa dalam bentuk singkat.',
          ],
        },
        {
          title: 'Mulai bersih',
          lang: 'text',
          code: `
          Konteks penuh
                 |
                 v
          Dikosongkan
                 |
                 v
          Prompt baru yang menyebut keadaan
          dan tempat menemukannya
          `,
          notes: [
            'Cocok ketika kamu berpindah tugas, atau sesudah beberapa kegagalan.',
            'Agent menemukan kembali keadaan dari file dan riwayat git.',
            'Kegagalan yang lalu tidak ikut terbawa sebagai contoh keliru.',
          ],
        },
      ),
      p(
        'Dokumentasi Anthropic menyebut sesuatu yang berlawanan dengan naluri di sini, yaitu untuk sebagian keadaan memulai dari context window yang benar-benar baru lebih baik daripada meringkas, karena model masa kini sangat efektif menemukan kembali keadaan dari file di disk. Syaratnya kamu harus tegas soal cara memulainya.',
      ),
      code(
        'text',
        `
        # Prompt pembuka sesudah mulai bersih
        Kita melanjutkan pekerjaan rotasi refresh token.
        Baca dulu tiga hal ini sebelum melakukan apa pun.

        1. PROGRESS.md untuk keadaan terakhir
        2. git log -5 untuk melihat apa yang sudah masuk
        3. npm test untuk melihat mana yang masih merah

        Sesudah itu, laporkan apa yang tersisa sebelum mulai bekerja.
        `,
        {
          caption:
            'Sesi baru yang dibuka begini biasanya lebih tajam daripada sesi lama yang sudah diringkas dua kali.',
        },
      ),

      h2('Bekerja lintas beberapa sesi'),
      p(
        'Untuk pekerjaan yang tidak selesai dalam satu duduk, kuncinya adalah menyimpan keadaan di tempat yang bertahan, yaitu di disk dan bukan di percakapan. Dokumentasi Anthropic menyebut beberapa bentuk yang terbukti.',
      ),
      table(
        ['Bentuk penyimpanan', 'Untuk apa', 'Kenapa bentuk ini'],
        [
          [
            'File catatan bebas, misalnya `PROGRESS.md`',
            'Kemajuan, keputusan, dan langkah berikutnya',
            'Teks bebas cocok untuk hal yang tidak berstruktur',
          ],
          [
            'File terstruktur, misalnya `tests.json`',
            'Daftar test beserta statusnya',
            'Bentuk terstruktur membuat statusnya mudah dibaca ulang dan diperbarui',
          ],
          [
            'Riwayat git',
            'Apa yang sudah benar-benar masuk',
            'Menyimpan keadaan file, bukan hanya catatan tentangnya',
          ],
          [
            'Skrip penyiapan, misalnya `init.sh`',
            'Menjalankan server, test, dan linter',
            'Mencegah pekerjaan penyiapan diulang tiap sesi baru',
          ],
        ],
        'Keempatnya berada di disk, sehingga sesi baru bisa membacanya tanpa kamu jelaskan ulang.',
      ),
      p(
        'Baris kedua punya alasan tambahan yang jarang disebut. Daftar test dalam bentuk terstruktur membuat kecurangan menjadi terlihat, karena test yang hilang dari daftar meninggalkan jejak. Dokumentasi Anthropic bahkan menganjurkan menyertakan kalimat tegas bahwa menghapus atau menyunting test tidak diperbolehkan karena bisa menyembunyikan fungsi yang rusak.',
      ),
      callout(
        'tip',
        'Satu file catatan mengalahkan sepuluh kali penjelasan ulang',
        'Kebiasaan paling murah untuk pekerjaan panjang adalah meminta agent memperbarui satu file catatan setiap kali sebuah langkah selesai. Isinya cukup apa yang sudah beres, apa yang berikutnya, dan hal apa yang perlu diingat. File itu yang kamu tunjuk di prompt pembuka sesi berikutnya.',
      ),

      h2('Tanda ruangmu sudah terlalu penuh'),
      p('Gejalanya muncul bertahap, dan mengenalinya lebih awal menghemat banyak waktu.'),
      ul(
        'Instruksi yang kamu berikan di awal sesi mulai diabaikan.',
        'Kesalahan yang sudah diperbaiki muncul kembali.',
        'Agent membaca ulang file yang sudah ia baca di sesi yang sama.',
        'Jawabannya mulai umum, seolah ia tidak lagi memakai bahan yang ada.',
        'Kamu sudah dua kali mengoreksi hal yang sama tanpa hasil.',
      ),
      p(
        'Kalau dua atau lebih dari tanda itu muncul, obatnya hampir selalu sama, yaitu bersihkan lalu mulai lagi dengan prompt yang sudah memuat apa yang kamu pelajari. Menambah penjelasan ke sesi yang sudah penuh adalah menambah beban ke tempat yang sedang kelebihan beban.',
      ),

      h2('Rangkuman'),
      ul(
        'Context window adalah sumber daya yang kamu belanjakan, dan hampir tiap keputusan dalam sesi adalah keputusan belanja.',
        'Pengeluaran terbesar yang sering terlewat adalah keluaran perintah yang panjang.',
        'Serahkan penelusuran ke subagent supaya hanya kesimpulannya yang masuk ke ruangmu.',
        'Batasi cakupan penelusuran dan bentuk laporannya.',
        'Untuk berpindah tugas atau sesudah beberapa kegagalan, mulai bersih lebih baik daripada meringkas.',
        'Simpan keadaan di disk lewat file catatan, file terstruktur, dan riwayat git.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Context window adalah anggaran, bukan batas yang jauh. Yang menghabiskannya bukan percakapan melainkan instruksi yang selalu dimuat dan file yang dibaca, dan keduanya bisa diukur.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini, memakai perkiraan kasar
        empat karakter per token:

          CLAUDE.md                             1.803 token
          .claude/rules/backend.md              3.132
          .claude/rules/code-style.md           3.677
          .claude/rules/core.md                 2.966
          .claude/rules/deployment.md           2.136
          .claude/rules/documentation.md        1.597
          .claude/rules/engineering-judgment.md 6.310
          .claude/rules/frontend.md             5.890
          .claude/rules/planning.md             1.667
          .claude/rules/security.md             5.755
          -------------------------------------------
          TOTAL dimuat SETIAP sesi             34.933 token

        Terhadap window 128.000 token: 27,3%
        Terhadap window 200.000 token: 17,5%
        `,
        { caption: 'Dua puluh tujuh persen terpakai sebelum satu baris kode pun dibaca.' },
      ),
      p(
        'Dan yang paling menentukan adalah angka skill, sebab ia menunjukkan bahwa memuat segalanya bukan pilihan yang tersedia.',
      ),
      code(
        'text',
        `
        Diukur sungguhan:

          65 skill di .claude/skills/
          bila SELURUH isinya dimuat:      196.766 token
          yang benar-benar dimuat
          (hanya deskripsi, 65 file):        9.572 token

          selisihnya ~20 kali

        196.766 token LEBIH BESAR daripada seluruh window 128.000.

        Artinya keputusan "skill mana yang dipakai" harus diambil
        HANYA dari deskripsinya, dan isi skill-nya baru dimuat
        ketika ia dipanggil.

        Sebagai pembanding, satu skill:
          diagnose                        3.144 token
          tdd                             1.190 token
          verification-before-completion  1.105 token
        `,
      ),
      p(
        'Project ini juga memindahkan dua file keluar dari yang dimuat otomatis, dan alasannya mekanis, bukan selera.',
      ),
      code(
        'text',
        `
        Diukur sungguhan:

          .claude/frontend-design-gate.md   10.059 token
          .claude/security-patterns.md       6.201 token
          ------------------------------------------
          16.260 token, yaitu 31,8% dari total bila keduanya ikut

        Alasannya ditulis eksplisit di dokumen project: harness
        memuat SELURUH isi direktori rules/ sebagai instruksi, per
        direktori dan bukan per nama file. Selama sebuah file
        ada di sana, ia ikut dimuat betapapun banyak dokumen
        menuliskan "tidak auto-load".

        Status on-demand ditegakkan oleh LETAKNYA, bukan oleh
        kalimat di dalamnya. Dan kewajiban membacanya TETAP penuh
        ketika relevan — hanya waktu pemuatannya yang ditunda.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Yang menghabiskan anggaran paling cepat bukan instruksi melainkan file yang dibaca, dan ukurannya bisa mengejutkan.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          satu file pelajaran terbesar       86.723 token
          seluruh file kurikulum          2.539.429 token

        Terhadap window 128.000:
          satu file terbesar memakai 67,8%
          bersama instruksi 34.933 token, keduanya 95,0%

        Artinya membaca SATU file terbesar di project ini hampir
        menghabiskan seluruh window 128.000.

        Gejala yang muncul saat anggarannya habis:
          - bagian awal percakapan tidak lagi diingat
          - instruksi yang dimuat di awal mulai dilanggar
          - jawaban menjadi lebih umum dan kurang spesifik
        `,
      ),
      p(
        'Karena itu bekerja dengan file besar menuntut membaca sebagian, dan itu keputusan yang harus disengaja.',
      ),
      code(
        'text',
        `
        Yang lebih murah daripada membaca seluruh file:

          cari dulu dengan grep, baca bagian yang ditemukan
          baca rentang baris tertentu, bukan seluruh file
          minta ringkasan strukturnya lebih dulu

        Diukur sebagai patokan pada project ini:
          sebaran ukuran file: p50 19 KB, p90 271 KB, maks 340 KB

        Setengah file-nya kecil, dan sepersepuluhnya sangat besar.
        Membaca seluruhnya tanpa memandang ukuran berarti membayar
        ekor itu berulang kali.
        `,
        {
          caption:
            'Yang menentukan bukan jumlah file yang dibaca melainkan ukuran file yang dibaca.',
        },
      ),
      code(
        'text',
        `
        KEGAGALAN KEDUA: instruksi yang terkubur di file panjang.

        Diukur: engineering-judgment.md 6.310 token, memuat sepuluh
        prinsip.

        Masalahnya bukan isinya melainkan bahwa isinya harus
        bertahan sampai momen satu prinsip dibutuhkan.

        Yang dipakai project ini: satu tabel PEMICU di awal file,
        berbentuk indeks terbalik dari situasi ke aturan.

          "akan menyebut berapa lama"      -> prinsip estimasi
          "akan menambah try/catch"        -> prinsip akar masalah
          "sudah 3 kali perbaikan gagal"   -> berhenti, pertanyakan
                                              arsitekturnya

        Aturan yang tidak punya pemicu adalah aturan yang luruh
        lebih dulu.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN KETIGA: percakapan yang terlalu panjang untuk
        satu tugas.

        Setiap giliran menambah riwayat, dan riwayat itu dikirim
        ulang pada giliran berikutnya.

        Gejalanya sama dengan anggaran yang habis: instruksi awal
        mulai dilanggar, dan jawaban menjadi lebih umum.

        Yang menutupnya: mulai percakapan BARU untuk tugas yang
        berbeda, dan tuliskan keadaan yang perlu dibawa ke dalam
        file — bukan mengandalkan riwayat percakapan.

        Itulah salah satu alasan CLAUDE.md ada: ia ingatan yang
        tidak ikut hilang saat percakapannya dimulai ulang.
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Context window yang besar mengubah apa yang mungkin, dan tidak mengubah bahwa memilih tetap lebih murah daripada memuat semuanya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menumpuk seluruh aturan ke file yang dimuat otomatis',
            'Biar tidak ada yang terlewat',
            'Diukur, 34.933 token dibayar setiap sesi, yaitu 27,3% dari window 128.000',
          ],
          [
            'Menulis "tidak auto-load" di dalam file yang auto-load',
            'Sudah dinyatakan di dokumennya',
            'Mekanismenya yang menentukan. Diukur, 16.260 token dihemat dengan memindahkan LETAKNYA',
          ],
          [
            'Membaca file besar seluruhnya',
            'Biar konteksnya lengkap',
            'Diukur, satu file terbesar 86.723 token, yaitu 67,8% dari window 128.000',
          ],
          [
            'Memuat seluruh isi skill alih-alih deskripsinya',
            'Biar siap dipakai',
            'Diukur, 196.766 token untuk 65 skill melawan 9.572 token untuk deskripsinya saja',
          ],
          [
            'Menaruh aturan panjang tanpa pemicu',
            'Sudah ditulis lengkap',
            'Aturan tanpa pemicu luruh lebih dulu. Pakai indeks terbalik dari situasi ke aturan',
          ],
          [
            'Melanjutkan satu percakapan untuk banyak tugas',
            'Konteksnya kan sudah ada',
            'Riwayatnya dikirim ulang tiap giliran. Mulai percakapan baru, dan simpan keadaannya di file',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini, dan bahwa angka token di sini adalah perkiraan dari jumlah karakter dengan patokan empat karakter per token, bukan hitungan tokenizer. Yang penting bukan ketepatan angkanya melainkan urutan besarannya, dan pada urutan besaran itulah seluruh keputusan anggaran diambil.',
      ),
      references(
        {
          label: 'Manage context aggressively',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Menyatakan bahwa hampir semua praktik terbaiknya berdiri di atas batasan context window.',
        },
        {
          label: 'Long-horizon reasoning and state tracking',
          href: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
          source: 'Anthropic',
          note: 'Sumber anjuran menyimpan keadaan di file dan memulai bersih alih-alih meringkas.',
        },
        {
          label: 'Context window',
          href: 'https://code.claude.com/docs/en/context-window',
          source: 'Anthropic',
          note: 'Rincian apa yang dimuat saat sesi dimulai dan berapa biaya tiap pembacaan file.',
        },
      ),
    ],
  ),

  written(
    'explore-plan-code-commit',
    'Explore, Plan, Code, Commit',
    18,
    'Empat fase yang mencegah agent menyelesaikan masalah yang salah.',
    [
      p(
        'Kegagalan paling mahal pada coding agent bukan kode yang salah, melainkan kode yang benar untuk masalah yang keliru. Ia mahal karena tidak menimbulkan gejala apa pun. Test-nya lulus, kodenya rapi, dan barulah saat kamu memakainya kamu sadar bahwa yang dibangun bukan yang kamu maksud.',
      ),
      p(
        'Penyebabnya hampir selalu sama, yaitu agent mulai menulis sebelum ia cukup memahami keadaan. Alur empat fase di sub-bab ini adalah penangkalnya, dan ia adalah alur yang dianjurkan dokumentasi Claude Code sendiri.',
      ),

      terms(
        {
          term: 'plan mode',
          meaning:
            'Mode di mana agent boleh membaca dan menelusuri tetapi tidak boleh mengubah file, sampai kamu menyetujui rencananya. Di terminal, mode ini dimasuki dengan menekan `Shift+Tab` sampai penanda mode rencana muncul, atau dengan memulai sesi memakai `claude --permission-mode plan`. Gunanya memisahkan penelusuran dari pengerjaan.',
        },
        {
          term: 'permission mode (mode izin)',
          meaning:
            'Pengaturan yang menentukan tindakan apa saja yang berjalan tanpa bertanya. Claude Code punya beberapa, di antaranya mode manual yang bertanya untuk hampir semua tindakan, mode rencana yang hanya membaca, dan mode otomatis yang membiarkan pekerjaan berjalan dengan pemeriksaan latar.',
        },
        {
          term: 'spec',
          meaning:
            'Dokumen yang menyatakan apa yang akan dibangun, file dan antarmuka apa yang terlibat, apa yang berada di luar cakupan, dan bagaimana membuktikan fiturnya bekerja. Berbeda dari rencana teknis karena ia menyatakan hasil yang diinginkan, bukan langkah pengerjaannya. Kamu sudah mengenal bentuknya lewat dokumen di `plans/` pada project ini.',
        },
        {
          term: 'course correction (koreksi arah)',
          meaning:
            'Menghentikan agent di tengah pekerjaan lalu mengarahkannya ulang, alih-alih menunggu sampai selesai baru memperbaiki. Karena konteks tetap terjaga saat kamu menghentikannya, koreksi lebih awal hampir selalu lebih murah daripada koreksi di akhir.',
        },
        {
          term: 'rewind',
          meaning:
            'Mengembalikan keadaan percakapan, keadaan file, atau keduanya ke titik sebelumnya. Berguna untuk mencoba pendekatan berisiko tanpa takut, karena kamu bisa kembali bila ternyata tidak berhasil. Batasnya adalah ia hanya menangkap perubahan lewat alat penyunting agent, bukan lewat perintah shell.',
        },
      ),

      h2('Empat fase dan apa yang dikerjakan di masing-masing'),
      steps(
        {
          title: 'Explore, yaitu menelusuri tanpa mengubah',
          body: 'Minta agent membaca bagian yang relevan dan menjawab pertanyaan, tanpa menulis apa pun. Di fase ini kamu sedang membangun pemahaman bersama, dan kamu bisa langsung tahu kalau pemahamannya keliru.',
        },
        {
          title: 'Plan, yaitu menyusun rencana yang bisa kamu tinjau',
          body: 'Minta rencana yang menyebut file apa yang berubah, apa alurnya, dan apa yang berada di luar cakupan. Ini titik termurah untuk menemukan kesalahpahaman, karena belum ada satu baris pun yang ditulis.',
        },
        {
          title: 'Code, yaitu mengerjakan sambil memverifikasi',
          body: 'Sesudah rencananya kamu setujui, minta ia mengerjakan sambil menjalankan pemeriksaan. Sertakan cara memverifikasinya di dalam permintaan yang sama, bukan sesudahnya.',
        },
        {
          title: 'Commit, yaitu menyimpan hasil beserta alasannya',
          body: 'Minta commit dengan pesan yang menjelaskan kenapa, bukan mengulang daftar file. Ini juga menjadi checkpoint yang andal untuk pekerjaan berikutnya.',
        },
      ),
      p(
        'Perhatikan fase pertama dan kedua sama sekali tidak mengubah file. Ini bukan kehati-hatian berlebihan, melainkan pemanfaatan fakta bahwa penelusuran dan penulisan adalah dua pekerjaan berbeda yang lebih baik dikerjakan terpisah. Agent yang boleh langsung menulis cenderung berhenti menelusuri begitu ia merasa cukup tahu.',
      ),

      h2('Bentuk konkretnya'),
      code(
        'text',
        `
        # Fase 1, di mode rencana
        Baca src/auth/ dan pahami bagaimana kita menangani sesi
        dan login. Lihat juga bagaimana kita mengelola variabel
        environment untuk rahasia. Jangan mengubah apa pun,
        cukup laporkan apa yang kamu temukan.

        # Fase 2, masih di mode rencana
        Saya ingin menambahkan login lewat Google. File apa saja
        yang perlu berubah, bagaimana alur sesinya, dan apa yang
        sebaiknya TIDAK disentuh. Susun rencananya.

        # Fase 3, sesudah rencananya disetujui
        Kerjakan alur OAuth sesuai rencanamu. Tulis test untuk
        handler callback-nya, jalankan seluruh test, dan perbaiki
        yang gagal. Jangan ubah file di luar yang ada di rencana.

        # Fase 4
        Buat commit dengan pesan yang menjelaskan alasannya,
        lalu buka pull request.
        `,
        {
          caption:
            'Empat prompt terpisah. Menggabungkan fase satu sampai tiga menjadi satu prompt menghapus titik periksanya.',
        },
      ),
      p(
        'Bagian "apa yang sebaiknya tidak disentuh" pada fase kedua sering menghasilkan informasi paling berguna. Jawabannya memperlihatkan apa yang agent anggap berada di luar cakupan, dan kalau anggapannya berbeda dari anggapanmu, kamu baru saja mencegah sebuah perubahan yang tidak kamu inginkan.',
      ),

      h2('Kapan melewati fase rencana'),
      p(
        'Perencanaan punya biaya, yaitu waktu dan token. Dokumentasi Claude Code menyatakan hal ini secara terbuka dan menyediakan patokan yang mudah dipakai.',
      ),
      table(
        ['Situasi', 'Rencana dulu?', 'Alasannya'],
        [
          [
            'Perbaikan satu baris atau ganti nama variabel',
            'Tidak',
            'Cakupannya jelas dan perbaikannya kecil',
          ],
          [
            'Kamu bisa menjelaskan diff-nya dalam satu kalimat',
            'Tidak',
            'Ini patokan resmi yang dipakai dokumentasinya',
          ],
          ['Perubahan menyentuh beberapa file', 'Ya', 'Kesalahpahaman jadi mahal begitu tersebar'],
          ['Kamu belum yakin pendekatan mana yang benar', 'Ya', 'Inilah gunanya fase rencana'],
          [
            'Kamu belum mengenal kode yang akan diubah',
            'Ya',
            'Fase telusur mengisi kekosongan itu lebih dulu',
          ],
          [
            'Perubahannya sulit dibalik',
            'Ya, dan tinjau rencananya dengan teliti',
            'Biaya kesalahan tidak simetris',
          ],
        ],
        'Patokan singkatnya, kalau diff-nya bisa kamu jelaskan dalam satu kalimat, langsung kerjakan saja.',
      ),

      h2('Meminta agent mewawancarai kamu'),
      p(
        'Untuk fitur yang lebih besar, ada bentuk yang lebih kuat daripada meminta rencana, yaitu meminta agent bertanya lebih dulu. Ini membalik arah percakapan, dan yang berharga darinya adalah pertanyaan yang tidak terpikir olehmu.',
      ),
      code(
        'text',
        `
        Saya ingin membangun [deskripsi singkat fitur].
        Wawancarai saya secara mendalam sebelum menulis apa pun.

        Tanyakan soal implementasi teknis, tampilan dan alur
        pemakaian, edge case, kekhawatiran, dan pertukaran yang
        harus diambil. Jangan menanyakan hal yang sudah jelas,
        gali bagian sulit yang mungkin belum saya pikirkan.

        Lanjutkan bertanya sampai semuanya tercakup, lalu tulis
        spesifikasinya ke SPEC.md.
        `,
        { caption: 'Bentuk yang dianjurkan dokumentasi Claude Code untuk fitur berukuran besar.' },
      ),
      p(
        'Sesudah spesifikasinya jadi, jalankan pengerjaannya di sesi baru. Alasannya berpijak pada sub-bab sebelumnya, yaitu sesi wawancara sudah memuat banyak diskusi yang tidak dibutuhkan saat mengerjakan, sedangkan spesifikasi tertulis membawa seluruh kesimpulannya dengan biaya ruang yang jauh lebih kecil.',
      ),
      p(
        'Spesifikasi yang paling berguna punya tiga ciri, yaitu ia menyebut file dan antarmuka yang terlibat, menyatakan apa yang berada di luar cakupan, dan ditutup dengan satu langkah verifikasi dari ujung ke ujung yang membuktikan fiturnya bekerja. Waktu yang kamu habiskan menajamkan spesifikasi terbayar lebih besar daripada waktu menonton pengerjaannya.',
      ),
      callout(
        'info',
        'Ini alur yang sudah dipakai project ini',
        'Aturan project ini mewajibkan dokumen rencana di `plans/` sebelum membangun apa pun, lengkap dengan analisis kesenjangan, keputusan beserta alasannya, dan daftar file yang akan disentuh. Alur empat fase di sini adalah bentuk harian dari aturan yang sama, dan dokumen di `plans/` adalah wujud tertulisnya yang bertahan sesudah sesinya berakhir.',
      ),

      h2('Menghentikan lebih awal, bukan memperbaiki di akhir'),
      p(
        'Fase pengerjaan bukan waktu untuk menunggu diam. Dokumentasi Claude Code menyatakan bahwa hasil terbaik datang dari feedback loop yang rapat, dan mengoreksi cepat umumnya menghasilkan solusi yang lebih baik dalam waktu lebih singkat.',
      ),
      table(
        ['Yang kamu lihat', 'Tindakan yang tepat'],
        [
          [
            'Ia membaca file yang jelas tidak relevan',
            'Hentikan, sebutkan di mana seharusnya mencari',
          ],
          ['Ia mulai mengubah file di luar rencana', 'Hentikan, tegaskan batasnya'],
          [
            'Ia menambah dependency yang tidak kamu inginkan',
            'Hentikan, sebutkan larangannya beserta alasannya',
          ],
          [
            'Pendekatannya jelas berbeda dari rencana yang disetujui',
            'Hentikan, tanyakan kenapa sebelum melanjutkan',
          ],
          [
            'Sudah dua kali gagal pada hal yang sama',
            'Mulai bersih dengan prompt yang memuat pelajaran dari dua kegagalan itu',
          ],
        ],
        'Menghentikan menjaga konteks, sehingga kamu bisa mengarahkan ulang tanpa kehilangan pemahaman yang sudah terbangun.',
      ),
      p(
        'Baris keempat layak dijelaskan. Pendekatan yang menyimpang dari rencana tidak selalu berarti salah, karena agent bisa saja menemukan sesuatu di tengah jalan yang membuat rencana awal tidak lagi masuk akal. Yang keliru adalah penyimpangan yang tidak diberitahukan. Menanyakan kenapa sering menghasilkan informasi yang justru memperbaiki rencanamu.',
      ),

      h2('Menutup dengan commit yang berarti'),
      p(
        'Fase keempat sering diperlakukan sebagai formalitas, padahal ia mengerjakan dua hal sekaligus. Ia menyimpan hasil, dan ia menciptakan titik aman untuk pekerjaan berikutnya.',
      ),
      ul(
        'Minta pesan commit menjelaskan **kenapa**, karena diff sudah memperlihatkan apa yang berubah.',
        'Satu commit untuk satu perubahan logis, supaya bisa dibatalkan tanpa membawa hal lain.',
        'Periksa dulu apa yang akan masuk, terutama file rahasia dan file sementara.',
        'Di project ini, jangan pernah commit atau push tanpa kamu minta, dan aturan itu berlaku sama untuk agent.',
      ),
      p(
        'Butir terakhir adalah aturan project ini, dan ia adalah contoh bagus untuk hal yang layak ditulis di file instruksi project. Sub-bab berikutnya membahas kenapa aturan semacam itu jauh lebih efektif ketika tinggal permanen daripada diulang tiap sesi.',
      ),

      h2('Rangkuman'),
      ul(
        'Kegagalan termahal adalah kode yang benar untuk masalah yang keliru, dan alur empat fase adalah penangkalnya.',
        'Fase telusur dan fase rencana sama sekali tidak mengubah file, dan di situlah nilainya.',
        'Kalau diff-nya bisa kamu jelaskan dalam satu kalimat, langsung kerjakan tanpa rencana.',
        'Untuk fitur besar, minta agent mewawancarai kamu lalu menulis spesifikasi, dan kerjakan di sesi baru.',
        'Hentikan lebih awal ketika arahnya melenceng, karena konteks tetap terjaga saat kamu menghentikan.',
        'Commit menyimpan hasil sekaligus menciptakan titik aman untuk pekerjaan berikutnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Urutan explore lalu plan lalu code lalu commit bukan formalitas. Fase explore ada karena membaca seluruh project tidak mungkin, dan angka project ini menunjukkan seberapa tidak mungkinnya.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          file .ts dan .tsx di src/           116 file
          total baris                     209.642 baris
          perkiraan token                ~2.626.473 token

        2,6 juta token adalah 20,5 kali window 128.000.

        Jadi "baca dulu seluruh kodenya" bukan pilihan yang ada.
        Fase explore adalah cara memilih BAGIAN MANA yang dibaca.
        `,
      ),
      p(
        'Dan menelusuri dengan pencarian jauh lebih murah daripada membaca, dengan selisih yang tidak setengah-setengah.',
      ),
      code(
        'text',
        `
        Diukur sungguhan:

          grep -rn "sidebar-nav" src/
          -> 6 baris hasil, selesai dalam 15 ms

        Bandingkan dengan membaca file-nya:

          src/components/layout/sidebar-nav.tsx    242 baris
          src/components/layout/app-shell.tsx      231 baris
          src/test/sidebar-nav.test.tsx             62 baris
          ------------------------------------------------
                                                   535 baris

        Pencarian menemukan TIGA file yang relevan dalam 15 ms.
        Sesudah itu yang dibaca cuma 535 baris dari 209.642 baris,
        yaitu 0,26% dari keseluruhan.

        Itulah bentuk konkret fase explore: menyempit dulu, baru
        membaca.
        `,
        { caption: 'Explore bukan membaca banyak. Explore adalah menemukan yang sedikit itu.' },
      ),
      p(
        'Fase plan punya alasan yang sama praktisnya, yaitu rencana bisa ditolak dengan murah sementara diff tidak.',
      ),
      code(
        'text',
        `
        Diukur sungguhan dari riwayat git project ini:

          7fe972e  15 file    +9.508  -25
          8ca424d  17 file    +7.781  -27
          2264a0a  60 file    +21.939 -1.257
          a39b138  35 file    +15.471 -56

        Rata-rata satu commit di sini menyentuh belasan sampai
        puluhan file.

        Membaca rencana setengah halaman lalu berkata "jangan yang
        nomor tiga" memakan satu menit. Membaca diff 9.508 baris
        untuk menemukan bahwa nomor tiga salah memakan jauh lebih
        lama, dan biasanya tidak dilakukan.

        Rencana itu murah justru karena ia belum berupa kode.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kegagalan paling umum pada alur ini adalah fase code dimulai sebelum fase explore selesai, dan gejalanya bukan error melainkan pekerjaan yang meleset.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          grep -rl "sidebar" src/ --include=*.ts --include=*.tsx
          -> 17 file

        Tapi yang benar-benar berisi komponen sidebar cuma tiga:

          src/components/layout/sidebar-nav.tsx
          src/components/layout/app-shell.tsx
          src/test/sidebar-nav.test.tsx

        Empat belas sisanya adalah file MATERI yang kebetulan
        menyebut kata "sidebar" di dalam contoh pelajaran.

        Bila fase code dimulai dari hasil pencarian mentah itu,
        yang disunting bisa file materi, bukan komponennya.
        `,
      ),
      p(
        'Kegagalan kedua muncul di fase code dan bentuknya adalah pemeriksaan yang ditunda sampai akhir.',
      ),
      code(
        'text',
        `
        Diukur sungguhan, waktu tiap pemeriksaan di project ini:

          type-check      1.910 ms   exit=0
          format:check    3.914 ms   exit=1

        Dua detik untuk type-check.

        Menjalankannya tiap kali satu file selesai berarti
        kesalahan ketahuan pada file yang baru saja disunting.
        Menundanya sampai lima belas file selesai berarti
        kesalahannya ketahuan bersamaan, dan menentukan mana yang
        menyebabkan mana menjadi pekerjaan tersendiri.

        Loop kecil yang sering jauh lebih murah daripada loop besar
        yang jarang, dan angka dua detik itu yang membuatnya murah.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN KETIGA: fase commit yang dijalankan sendiri oleh
        agent.

        Diuji sungguhan pada project ini. Sebuah percobaan
        menjalankan "git push origin main" lewat hook penjaga
        menghasilkan:

          {"hookSpecificOutput": {"hookEventName": "PreToolUse",
           "permissionDecision": "ask",
           "permissionDecisionReason": "deployment.md: AI tidak
           pernah push atau membuat tag rilis atas inisiatifnya
           sendiri — hanya bila user memintanya."}}

        Sedangkan perintah biasa seperti "ls -la" lewat tanpa
        keluaran apa pun.

        Penjaganya tidak melarang segalanya. Ia melarang tepat
        tindakan yang sulit ditarik kembali.
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Empat fase itu sering dipadatkan menjadi satu, dan yang hilang biasanya justru fase yang paling murah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung meminta perubahan tanpa fase explore',
            'Biar cepat, kan sudah jelas maunya',
            'Diukur, 2,6 juta token kode di project ini. Tanpa menyempitkan, yang disunting bisa file yang salah',
          ],
          [
            'Menerima hasil pencarian mentah sebagai daftar file yang benar',
            'Grep-nya kan sudah ketemu',
            'Diukur, 17 file cocok kata "sidebar" tetapi hanya 3 yang komponennya',
          ],
          [
            'Melewati fase plan untuk pekerjaan besar',
            'Rencananya nanti kelihatan dari kodenya',
            'Diukur, satu commit di sini bisa 9.508 baris. Menolak rencana jauh lebih murah daripada menolak diff',
          ],
          [
            'Menunda pemeriksaan sampai semua file selesai',
            'Biar tidak bolak-balik',
            'Diukur, type-check hanya 1.910 ms. Menundanya membuat banyak kesalahan muncul bersamaan',
          ],
          [
            'Membiarkan agent menjalankan git push sendiri',
            'Toh semua pemeriksaan hijau',
            'Diuji, hook PreToolUse project ini mengembalikan permissionDecision "ask" untuk push',
          ],
          [
            'Menulis pesan commit berisi daftar file yang berubah',
            'Biar jelas apa yang diubah',
            'Diff sudah menunjukkan apanya. Pesan commit dipakai untuk kenapanya',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Yang dijalankan adalah pencarian di repositori ini beserta waktunya, pembacaan statistik commit lewat `git log --shortstat`, pengukuran waktu dua perintah pemeriksaan, dan satu pemanggilan langsung hook `guard-hard-rules.py` dengan payload uji.',
      ),
      references(
        {
          label: 'Explore first, then plan, then code',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Sumber alur empat fase, patokan melewati rencana, dan bentuk prompt wawancara.',
        },
        {
          label: 'Choose a permission mode',
          href: 'https://code.claude.com/docs/en/permission-modes',
          source: 'Anthropic',
          note: 'Daftar mode izin beserta apa yang berjalan tanpa bertanya di masing-masing.',
        },
        {
          label: 'Common workflows',
          href: 'https://code.claude.com/docs/en/common-workflows',
          source: 'Anthropic',
          note: 'Resep langkah demi langkah untuk penelusuran, perbaikan bug, test, dan pull request.',
        },
      ),
    ],
  ),

  written(
    'prompt-spesifik-di-agent',
    'Menulis Prompt yang Spesifik di Agent',
    18,
    'Empat cara memberi konteks yang tidak tersedia di chatbot biasa.',
    [
      p(
        'Teknik kejelasan dari sub-bab 1.3 berlaku penuh di sini, jadi sub-bab ini tidak mengulanginya. Yang dibahas adalah tambahan yang hanya ada ketika lawan bicaramu bisa membaca file dan menjalankan perintah sendiri.',
      ),
      p(
        'Tambahan itu mengubah bentuk prompt yang baik secara mendasar. Di chatbot, prompt yang baik memuat semua bahan. Di agent, prompt yang baik memuat semua **petunjuk menuju** bahan, dan itu bentuk yang berbeda.',
      ),

      terms(
        {
          term: 'file reference (rujukan berkas)',
          meaning:
            'Menyebut file dengan penanda khusus supaya agent membacanya sebelum menjawab. Di Claude Code penandanya `@`, misalnya `@src/auth/token.ts`. Bedanya dengan menyebut nama file biasa adalah pembacaannya dijamin terjadi lebih dulu, bukan diserahkan pada keputusan agent.',
        },
        {
          term: 'pattern reference (rujukan pola)',
          meaning:
            'Menunjuk kode yang sudah ada sebagai contoh bentuk yang kamu inginkan, misalnya "ikuti pola di `HotDogWidget.php`". Ini bentuk few-shot dari sub-bab 1.5 yang dipindahkan ke agent, dengan keuntungan tambahan yaitu contohnya tidak menempati context window sampai ia benar-benar dibaca.',
        },
        {
          term: 'reproduction step (langkah reproduksi)',
          meaning:
            'Urutan tindakan yang memunculkan sebuah bug. Untuk agent, ini bahan paling berharga yang bisa kamu berikan pada perbaikan bug, karena darinya ia bisa membuat test yang gagal dan dengan begitu punya sinyal yang bisa merah.',
        },
        {
          term: 'CLI tool',
          meaning:
            'Program baris perintah seperti `gh`, `docker`, atau `psql` yang bisa dipanggil agent. Dokumentasi Claude Code menyebutnya cara paling hemat konteks untuk berhubungan dengan layanan luar, karena keluarannya ringkas dibandingkan memuat seluruh respons API mentah.',
        },
        {
          term: 'allowlist domain',
          meaning:
            'Daftar alamat yang boleh diambil agent tanpa bertanya setiap kali. Berguna ketika kamu sering merujuk dokumentasi resmi sebuah library. Ini juga contoh penerapan prinsip allow-list yang sudah kamu pelajari di [Batas Aplikasi Web](/kelas/keamanan-fullstack/batas-aplikasi-web).',
        },
      ),

      h2('Empat cara memberi bahan'),
      p('Keempatnya bisa kamu campur dalam satu prompt, dan biasanya memang begitu.'),
      table(
        ['Cara', 'Bentuknya', 'Paling berguna untuk'],
        [
          [
            'Rujukan file',
            'Sebut file-nya dengan penanda `@`',
            'Ketika kamu tahu persis file mana yang menentukan',
          ],
          [
            'Rujukan pola',
            'Sebut file yang menjadi contoh bentuk yang benar',
            'Ketika hasilnya harus sepola dengan yang sudah ada',
          ],
          [
            'Gambar',
            'Tempel atau seret gambarnya ke prompt',
            'Desain, tampilan yang salah, dan grafik yang perlu dibaca',
          ],
          [
            'Pipa data',
            'Salurkan keluaran perintah langsung sebagai masukan',
            'Log dan keluaran perintah yang sudah kamu saring sendiri',
          ],
        ],
        'Cara keempat berguna justru karena kamu yang menyaring, sehingga yang masuk hanya bagian yang menentukan.',
      ),
      p(
        'Ada cara kelima yang sering dilupakan padahal paling hemat, yaitu menyuruh agent mengambil sendiri bahan yang ia butuhkan. Alih-alih menempelkan keluaran perintah, minta ia menjalankan perintahnya. Alih-alih menempelkan isi file, sebut nama file-nya. Bedanya terasa pada sesi panjang, karena bahan yang tidak jadi dipakai tidak pernah masuk ke ruangmu.',
      ),

      h2('Sebelum dan sesudah pada pekerjaan nyata'),
      p(
        'Empat contoh berikut mengambil bentuk dari dokumentasi Claude Code dan memakai kasus yang ada di project kurikulum ini.',
      ),
      compare(
        {
          title: 'Menulis test',
          lang: 'text',
          code: `
          # Sebelum
          tambahkan test untuk parse-inline

          # Sesudah
          Tulis test untuk @src/lib/content/parse-inline.tsx
          yang menutup kasus teks yang memuat backtick tidak
          berpasangan dan tautan tanpa teks. Ikuti pola pada
          @src/test/parse-inline.test.tsx. Jangan pakai mock,
          dan jalankan npm run test sesudah selesai.
          `,
          notes: [
            'File-nya ditunjuk, jadi tidak ada yang perlu dicari-cari.',
            'Edge case-nya disebut, karena itu yang biasanya terlewat.',
            'Pola diikuti dari test yang sudah ada, sehingga hasilnya konsisten.',
          ],
        },
        {
          title: 'Memperbaiki bug',
          lang: 'text',
          code: `
          # Sebelum
          perbaiki bug di sidebar

          # Sesudah
          Sidebar tidak membuka cabang yang sedang aktif ketika
          halaman dibuka langsung lewat URL, tetapi benar ketika
          dinavigasi dari halaman lain. Lihat
          @src/components/layout/sidebar-nav.tsx.

          Tulis dulu test yang gagal dan mereproduksi masalahnya,
          baru perbaiki. Cari akar masalahnya, jangan tambahkan
          penanganan khusus untuk kasus ini saja.
          `,
          notes: [
            'Gejalanya disebut lengkap dengan keadaan yang membedakan.',
            'Perbedaan antara dua keadaan itu sering langsung menunjuk penyebabnya.',
            'Test yang gagal lebih dulu memberi sinyal yang bisa merah.',
          ],
        },
      ),
      p(
        'Perhatikan kedua kolom sesudah memuat cara memverifikasi di dalam permintaan yang sama. Ini bukan sekadar kerapian. Permintaan yang menyertakan pemeriksaannya mengubah titik berhenti agent dari terlihat selesai menjadi pemeriksaannya lulus, dan itulah perubahan terbesar yang bisa kamu buat dalam satu kalimat.',
      ),

      h2('Menunjuk pola alih-alih menjelaskannya'),
      p(
        'Ini bentuk paling hemat dari few-shot pada agent. Alih-alih menempelkan contoh, kamu menunjuk file yang sudah menjadi contoh.',
      ),
      code(
        'text',
        `
        Tambahkan kategori baru ke kurikulum.

        Lihat dulu bagaimana kategori yang sudah ada disusun,
        misalnya @src/content/curriculum/keamanan-fullstack.ts
        dan file lessons.ts di dalam foldernya. Ikuti pola yang
        sama, termasuk urutan blok di tiap sub-bab dan bentuk
        blok istilah serta rujukannya.

        Jangan membuat bentuk baru. Kalau ada sesuatu yang menurutmu
        perlu bentuk berbeda, sebutkan dulu alasannya sebelum
        mengerjakannya.
        `,
        {
          caption:
            'Kalimat terakhir memberi jalan keluar, sehingga larangan tidak memaksa hasil setengah jadi.',
        },
      ),
      p(
        'Cara ini punya keuntungan yang tidak dimiliki few-shot biasa, yaitu contohnya selalu mutakhir. Kalau pola di project berubah, prompt ini tetap benar tanpa kamu sunting, karena yang ia tunjuk adalah keadaan file saat itu dan bukan salinan yang kamu tempel bulan lalu.',
      ),

      h2('Kapan prompt yang longgar justru lebih baik'),
      p(
        'Sub-bab 1.3 sudah menyebut ini, dan di agent ia punya bentuk yang khas. Ketika kamu belum tahu apa yang kamu cari, prompt yang terlalu sempit justru menutup temuan yang berharga.',
      ),
      table(
        ['Tujuanmu', 'Bentuk prompt', 'Contoh'],
        [
          [
            'Mengerjakan hal yang sudah kamu tahu',
            'Sempit dan lengkap',
            'Ubah fungsi ini supaya menolak angka negatif',
          ],
          [
            'Memahami kode asing',
            'Terbuka',
            'Jelaskan bagaimana progres belajar disimpan di project ini',
          ],
          [
            'Mencari yang kamu lewatkan',
            'Sengaja longgar',
            'Apa yang akan kamu perbaiki dari file ini',
          ],
          [
            'Menelusuri sebab',
            'Berhipotesis',
            'Sebutkan tiga penyebab paling mungkin, urutkan dari yang paling mungkin, sebutkan cara mengujinya',
          ],
        ],
        'Baris terakhir adalah bentuk yang paling sering menolong pada bug yang belum jelas sebabnya.',
      ),
      p(
        'Baris terakhir memindahkan disiplin dari kategori sebelumnya ke prompt. Meminta beberapa hipotesis berperingkat beserta cara mengujinya mencegah agent langsung menempel pada dugaan pertama, dan itu persis kebiasaan yang membedakan menelusuri dari menebak.',
      ),
      callout(
        'tip',
        'Pertanyaan yang kamu ajukan ke rekan kerja juga berlaku di sini',
        'Dokumentasi Claude Code menyebutkan bahwa masuk ke codebase asing dengan bertanya adalah alur yang efektif dan tidak butuh prompt khusus. Pertanyaan seperti bagaimana logging bekerja di sini, kenapa baris ini memanggil fungsi yang satu dan bukan yang lain, atau edge case apa yang ditangani modul ini, semuanya bisa kamu ajukan apa adanya.',
      ),

      h2('Menyebut apa yang tidak boleh disentuh'),
      p(
        'Satu kalimat yang paling sering menghemat waktu di agent adalah kalimat yang menyatakan batas. Alasannya, agent yang tidak tahu batasnya akan memperbaiki hal-hal yang menurutnya perlu diperbaiki di sepanjang jalan.',
      ),
      code(
        'text',
        `
        # Batas file
        Ubah hanya file di src/content/curriculum/prompt-engineering/.

        # Batas jenis perubahan
        Jangan memformat ulang baris yang tidak berhubungan dengan
        perubahan ini, supaya diff-nya tetap mudah ditinjau.

        # Batas dependency
        Jangan menambah paket baru. Kalau menurutmu ada yang perlu,
        sebutkan dulu alasannya dan tunggu jawaban saya.

        # Batas tindakan
        Jangan commit, jangan push, dan jangan menjalankan migrasi.
        `,
        {
          caption:
            'Keempatnya pendek, dan tiga di antaranya lebih baik tinggal permanen di file instruksi project.',
        },
      ),
      p(
        'Batas keempat adalah yang paling penting dan sekaligus yang paling perlu kamu pahami batasnya sendiri. Menuliskannya menurunkan peluang terjadi, dan tidak menjaminnya. Penjaminan datang dari mode izin dan dari hook, dan keduanya dibahas di sub-bab 3.6 serta Bab 4.',
      ),

      h2('Rangkuman'),
      ul(
        'Di agent, prompt yang baik memuat petunjuk menuju bahan, bukan seluruh bahannya.',
        'Rujuk file dengan penanda supaya pembacaannya dijamin terjadi lebih dulu.',
        'Menunjuk pola yang sudah ada mengalahkan menempelkan contoh, karena contohnya selalu mutakhir.',
        'Sertakan cara memverifikasi di permintaan yang sama, karena itu mengubah titik berhenti agent.',
        'Prompt longgar tetap berguna untuk memahami dan menemukan, bukan untuk mengerjakan.',
        'Sebutkan batasnya, karena agent yang tidak tahu batas akan memperbaiki hal yang tidak kamu minta.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Prompt yang spesifik di agent berbeda dari prompt yang spesifik di chatbot. Yang perlu dipersempit bukan gaya jawabannya melainkan **file mana** dan **sampai mana**.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini.

        Prompt longgar: "perbaiki sidebar-nya"

          grep -rl "sidebar" src/ --include=*.ts --include=*.tsx
          -> 17 file

        Prompt spesifik: "ubah src/components/layout/sidebar-nav.tsx"

          -> 1 file, 242 baris

        Selisihnya tujuh belas banding satu, dan itu sebelum agent
        menulis sebaris pun.

        Yang empat belas dari tujuh belas itu adalah file materi
        pelajaran yang kebetulan menyebut kata "sidebar" di dalam
        contohnya. Tidak satu pun berisi komponen sidebar.
        `,
        {
          caption:
            'Menyebut nama file tidak membuat prompt-mu kaku. Ia membuat pencariannya berhenti.',
        },
      ),
      p(
        'Cara kedua menyempitkan adalah menunjuk contoh yang sudah ada, dan pada project berukuran begini itu jauh lebih akurat daripada menjelaskan.',
      ),
      code(
        'text',
        `
        Dua bentuk permintaan yang sama maksudnya:

          A. "buat komponen navigasi yang rapi dan konsisten"
          B. "ikuti pola src/components/layout/sidebar-nav.tsx"

        Bentuk B menyerahkan 242 baris berisi keputusan yang sudah
        diambil: penamaan, urutan impor, cara state dikelola, cara
        kelas Tailwind disusun.

        Bentuk A menyerahkan kata "rapi", yang tidak menunjuk apa
        pun di repositori ini.

        Diukur sebagai pembanding: seluruh src berisi 116 file
        dan 209.642 baris. Menunjuk satu file dari 116 itu adalah
        instruksi yang paling padat yang bisa kamu tulis.
        `,
      ),
      p(
        'Cara ketiga adalah menyebut batas, yaitu apa yang TIDAK boleh disentuh, dan alasannya terlihat dari riwayat project ini.',
      ),
      code(
        'text',
        `
        Diukur sungguhan dari riwayat git:

          2264a0a  60 file    +21.939  -1.257

        Satu commit menyentuh 60 file.

        Tanpa batas yang dinyatakan, permintaan "rapikan penamaan
        di komponen ini" bisa melebar ke file sebelahnya, lalu
        ke file materi yang kebetulan memakai nama yang sama.

        Bentuk batas yang bekerja:
          "jangan ubah file apa pun di src/content/"
          "jangan ubah test yang sudah ada, tambahkan yang baru"
          "jangan jalankan format pada file yang tidak kamu ubah"

        Yang terakhir itu penting di project ini, sebab satu file
        di sini memang belum lolos format:check sejak lama, dan
        memformatnya diam-diam akan menyeret perubahan yang tidak
        diminta ke dalam diff.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Prompt yang longgar jarang menghasilkan error. Ia menghasilkan pekerjaan yang benar untuk sasaran yang salah, dan itu lebih mahal karena tidak ada yang berwarna merah.',
      ),
      code(
        'text',
        `
        Diukur sungguhan:

          grep -rlnE "function Sidebar|const Sidebar|<Sidebar" src/
          -> 7 file

        Empat di antaranya file materi:
          frontend-intermediate/state/lessons.ts
          frontend-intermediate/nextjs/lessons.ts
          frontend-intermediate/jenis-komponen/lessons.ts
          frontend-intermediate/react-fundamental/lessons.ts

        File materi itu memuat contoh kode sidebar DI DALAM teks
        pelajaran. Menyuntingnya akan lolos type-check, lolos lint,
        dan lolos test — karena isinya memang string.

        Tidak ada satu pun pemeriksaan yang akan berwarna merah.
        Yang rusak adalah materinya, dan itu baru ketahuan saat
        dibaca manusia.
        `,
      ),
      p('Kegagalan kedua adalah permintaan yang menyebut hasil tanpa menyebut cara memeriksanya.'),
      code(
        'text',
        `
        Bandingkan dua prompt:

          A. "pastikan kodenya benar"
          B. "jalankan npm run type-check dan npm run test,
              tempelkan keluarannya"

        Diukur sungguhan di project ini, B bisa dijalankan dan
        hasilnya:

          type-check   exit=0   1.910 ms
          format:check exit=1   3.914 ms
                       [warn] src/test/sidebar-nav.test.tsx

        A tidak bisa dijalankan sama sekali. Ia bukan instruksi,
        melainkan harapan.

        Perhatikan bahwa hasil nyatanya bahkan tidak seluruhnya
        hijau, dan itu justru buktinya: prompt bentuk B menemukan
        keadaan yang sebenarnya, sementara prompt bentuk A akan
        dijawab "sudah benar".

        Penyimpangan itu belakangan diperbaiki sebagai perubahan
        terpisah, jadi perintah yang sama sekarang memberi exit=0.
        Yang menemukannya tetap prompt bentuk B.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN KETIGA: menyebut nama file yang salah dengan
        yakin.

        Spesifik itu berguna hanya bila yang disebut memang ada.
        Menyebut "src/components/Sidebar.tsx" di project ini akan
        gagal, sebab namanya:

          src/components/layout/sidebar-nav.tsx

        Yang menutupnya bukan mengingat nama file, melainkan
        mencarinya dulu:

          grep -rl "Sidebar" src/ | head

        Satu perintah 15 ms menggantikan satu tebakan.
        `,
      ),

      h2('Kesalahan umum pemula'),
      p('Spesifik di agent berarti menyempitkan ruang tindakan, bukan memperpanjang kalimat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut fitur, bukan file',
            'Agent kan bisa mencari sendiri',
            'Diukur, kata "sidebar" cocok di 17 file dan hanya 3 yang komponennya',
          ],
          [
            'Menjelaskan gaya kode dengan kata sifat',
            'Sudah dijelaskan panjang',
            '"Rapi" tidak menunjuk apa pun. Tunjuk satu file contoh dari 116 file yang ada',
          ],
          [
            'Tidak menyebut apa yang tidak boleh disentuh',
            'Yang diminta kan cuma satu hal',
            'Diukur, satu commit di sini bisa menyentuh 60 file. Batas harus dinyatakan',
          ],
          [
            'Menulis "pastikan benar" alih-alih perintah pemeriksa',
            'Maksudnya sudah jelas',
            'Diukur, prompt yang menyebut perintahnya menemukan `format:check` exit=1 yang selama ini tak terlihat',
          ],
          [
            'Menyebut nama file dari ingatan',
            'Rasanya namanya begitu',
            'Nama sebenarnya `sidebar-nav.tsx`, bukan `Sidebar.tsx`. Cari dulu, 15 ms',
          ],
          [
            'Menganggap semua pemeriksaan hijau berarti benar',
            'Tidak ada yang merah',
            'Menyunting file materi lolos semua pemeriksaan karena isinya string. Yang rusak hanya terlihat oleh pembaca',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Seluruh angka berasal dari pencarian di repositori ini, statistik `git log`, dan dua perintah pemeriksaan yang benar-benar dijalankan beserta exit code-nya.',
      ),
      references(
        {
          label: 'Provide specific context in your prompts',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Sumber tabel sebelum dan sesudah beserta empat cara memberi bahan.',
        },
        {
          label: 'Common workflows',
          href: 'https://code.claude.com/docs/en/common-workflows',
          source: 'Anthropic',
          note: 'Resep untuk penelusuran, perbaikan bug, penulisan test, dan pekerjaan git.',
        },
      ),
    ],
  ),

  written(
    'claude-md',
    'CLAUDE.md dan Ingatan Project',
    21,
    'Tempat menaruh hal yang kamu tidak mau jelaskan ulang setiap sesi.',
    [
      p(
        'Setiap sesi dimulai dari context window yang kosong. Konsekuensinya sudah kamu pahami dari sub-bab 1.2, dan konsekuensi praktisnya begini. Kalau kamu tidak menuliskannya di suatu tempat, kamu akan menjelaskan perintah test project ini, konvensi penamaannya, dan larangan commit tanpa diminta, berulang kali sampai kamu bosan.',
      ),
      p(
        'File instruksi project menyelesaikan itu. Di Claude Code namanya `CLAUDE.md`, dan project yang sedang kamu pelajari ini punya satu di akarnya. Sub-bab ini membahas apa yang layak masuk, apa yang justru merusak, dan kenapa file yang terlalu panjang menghasilkan hasil yang lebih buruk daripada file yang pendek.',
      ),

      terms(
        {
          term: 'CLAUDE.md',
          meaning:
            'File markdown yang dibaca Claude Code di awal setiap sesi, berisi instruksi permanen untuk project itu. Tidak ada format yang diwajibkan. Isinya diperlakukan sebagai konteks, bukan sebagai konfigurasi yang ditegakkan, sehingga ia mengarahkan perilaku dan tidak menjaminnya.',
        },
        {
          term: 'AGENTS.md',
          meaning:
            'File dengan tujuan sama yang dipakai banyak alat lain, termasuk Codex. Claude Code membaca `CLAUDE.md` dan bukan `AGENTS.md`, tetapi keduanya bisa disatukan dengan membuat `CLAUDE.md` yang mengimpor `AGENTS.md`. Dibahas penuh di sub-bab 4.2.',
        },
        {
          term: 'import',
          meaning:
            'Cara memasukkan isi file lain ke dalam `CLAUDE.md` dengan menulis `@path/ke/berkas`. File yang diimpor ikut dimuat saat sesi dimulai, sehingga ia menolong kerapian tetapi tidak menghemat ruang. Untuk menyebut sebuah path tanpa mengimpornya, bungkus dalam backtick.',
        },
        {
          term: 'rules directory',
          meaning:
            'Folder `.claude/rules/` berisi file markdown terpisah per topik, dipakai supaya instruksi tidak menumpuk dalam satu file raksasa. Project ini memakainya, dan file seperti `security.md` serta `frontend.md` yang mengatur pekerjaanmu berada di sana.',
        },
        {
          term: 'path-scoped rule',
          meaning:
            'Aturan yang hanya dimuat ketika agent menyentuh file yang cocok dengan pola tertentu, ditandai lewat field `paths` di frontmatter. Inilah cara menghemat ruang untuk aturan yang hanya berlaku di sebagian codebase, misalnya aturan API yang hanya perlu saat menyentuh folder API.',
        },
        {
          term: 'auto memory',
          meaning:
            'Catatan yang ditulis agent sendiri berdasarkan koreksi dan preferensi yang kamu berikan, tersimpan di luar repositori dan dimuat lagi di sesi berikutnya. Berbeda dari `CLAUDE.md` yang kamu tulis. Isinya berupa hal yang tidak bisa disimpulkan dari kode, dan ia berupa file markdown biasa yang bisa kamu baca, sunting, atau hapus.',
        },
        {
          term: 'managed policy',
          meaning:
            'File instruksi tingkat organisasi yang dipasang di lokasi sistem dan tidak bisa dikecualikan oleh pengaturan pengguna. Dipakai perusahaan untuk menegakkan standar dan aturan kepatuhan di seluruh mesin developer-nya.',
        },
      ),

      h2('Di mana file-nya bisa tinggal'),
      p(
        'Ada beberapa lokasi, masing-masing dengan cakupan berbeda. Susunan berikut berurutan dari yang paling luas ke yang paling sempit, dan yang lebih sempit dibaca belakangan.',
      ),
      table(
        ['Cakupan', 'Lokasi', 'Untuk apa', 'Dibagikan ke'],
        [
          [
            'Organisasi',
            'Lokasi sistem yang dikelola IT',
            'Standar perusahaan dan aturan kepatuhan',
            'Semua pengguna di organisasi',
          ],
          [
            'Pengguna',
            '`~/.claude/CLAUDE.md`',
            'Preferensi pribadimu di semua project',
            'Hanya kamu',
          ],
          [
            'Project',
            '`./CLAUDE.md` atau `./.claude/CLAUDE.md`',
            'Konvensi dan alur kerja project',
            'Tim, lewat version control',
          ],
          [
            'Pribadi per project',
            '`./CLAUDE.local.md`',
            'Preferensi pribadimu di project ini saja',
            'Hanya kamu, dan wajib masuk `.gitignore`',
          ],
        ],
        'Seluruh file yang ditemukan digabungkan, bukan saling menimpa.',
      ),
      p(
        'Baris keempat punya jebakan yang layak disebut. File pribadi per project yang di-gitignore hanya ada di tempat kamu membuatnya, sehingga ia tidak ikut ke worktree lain dari repositori yang sama. Kalau kamu bekerja di beberapa worktree sekaligus, impor file dari direktori home-mu adalah cara yang lebih tahan.',
      ),
      p(
        'Project ini memakai baris ketiga, dan kamu bisa membuka `CLAUDE.md` di akar repositorinya untuk melihat bentuk nyatanya. Perhatikan bahwa ia sengaja tipis dan justru menunjuk ke `.claude/rules/` untuk aturan lengkapnya, dengan alasan yang tertulis di dalamnya sendiri.',
      ),

      h2('Apa yang layak masuk'),
      p(
        'Karena file ini dimuat di setiap sesi, panjangnya berbiaya tetap. Dokumentasi Claude Code menyediakan pembagian yang tegas.',
      ),
      table(
        ['Masukkan', 'Jangan masukkan'],
        [
          [
            'Perintah yang tidak bisa ditebak agent',
            'Apa pun yang bisa ia simpulkan dengan membaca kode',
          ],
          [
            'Aturan gaya kode yang berbeda dari bawaan',
            'Konvensi bahasa yang sudah umum diketahui',
          ],
          [
            'Cara menjalankan test dan runner yang dipakai',
            'Dokumentasi API yang rinci, cukup tautkan',
          ],
          [
            'Etiket repositori seperti penamaan branch dan aturan PR',
            'Informasi yang sering berubah',
          ],
          ['Keputusan arsitektur khas project ini', 'Penjelasan panjang atau tutorial'],
          ['Keanehan lingkungan, misalnya variabel yang wajib ada', 'Deskripsi file satu per satu'],
          [
            'Jebakan yang mudah terlewat',
            'Nasihat yang sudah jelas seperti tulis kode yang bersih',
          ],
        ],
        'Pertanyaan penyaringnya satu, yaitu apakah menghapus baris ini akan membuat agent melakukan kesalahan.',
      ),
      p(
        'Pertanyaan penyaring di catatan tabel itu adalah alat yang paling berguna dari seluruh sub-bab ini. Jalankan pada setiap baris file-mu. Kalau jawabannya tidak, hapus barisnya. File yang lolos penyaringan ini biasanya jauh lebih pendek daripada yang kamu duga, dan justru lebih dipatuhi.',
      ),

      h2('Kenapa file panjang justru diabaikan'),
      p(
        'Ini bagian yang paling berlawanan dengan naluri. Dokumentasi Claude Code menyatakannya secara langsung, yaitu file yang membengkak membuat agent mengabaikan instruksimu yang sebenarnya.',
      ),
      p(
        'Mekanismenya sudah kamu temui di sub-bab 1.7. Ketika ada empat puluh aturan yang semuanya ditulis dengan nada sama mendesak, tidak ada satu pun yang menonjol. Menambahkan aturan keempat puluh satu untuk memperbaiki masalah yang muncul justru memperparah penyebabnya.',
      ),
      table(
        ['Gejala', 'Kemungkinan penyebab', 'Perbaikannya'],
        [
          [
            'Agent terus melakukan hal yang sudah kamu larang',
            'File-nya terlalu panjang dan aturannya tenggelam',
            'Pangkas sampai tersisa yang benar-benar mengubah perilaku',
          ],
          [
            'Agent menanyakan hal yang sudah dijawab di file-nya',
            'Kalimatnya ambigu',
            'Ganti dengan kalimat yang lebih konkret dan bisa diperiksa',
          ],
          [
            'Sebagian aturan dipatuhi dan sebagian tidak',
            'Ada aturan yang saling bertentangan',
            'Periksa seluruh file instruksi, termasuk yang di folder aturan',
          ],
          [
            'Satu aturan penting terus terlewat',
            'Semua baris ditekankan sama',
            'Beri penekanan hanya pada baris itu, dan cabut dari yang lain',
          ],
        ],
        'Tiga dari empat perbaikannya berupa mengurangi, bukan menambah.',
      ),
      callout(
        'tip',
        'Perlakukan file ini seperti kode',
        'Tinjau ketika ada yang salah, pangkas secara berkala, dan uji perubahannya dengan mengamati apakah perilaku agent benar-benar berubah. Ukuran yang dianjurkan dokumentasinya adalah di bawah dua ratus baris per file, dan file yang lebih panjang menghabiskan lebih banyak ruang sekaligus menurunkan kepatuhan.',
      ),

      h2('Memecah menjadi beberapa file'),
      p(
        'Untuk project yang instruksinya memang banyak, ada dua cara memecah, dan keduanya menyelesaikan masalah yang berbeda.',
      ),
      compare(
        {
          title: 'Impor',
          lang: 'text',
          code: `
          # CLAUDE.md
          Lihat @README untuk gambaran project.

          # Instruksi tambahan
          - alur git @docs/git-instructions.md
          `,
          notes: [
            'Menolong kerapian dan pemeliharaan.',
            'Tidak menghemat ruang, karena file yang diimpor ikut dimuat di awal sesi.',
            'Untuk menyebut path tanpa mengimpornya, bungkus dalam backtick.',
          ],
        },
        {
          title: 'Aturan bercakupan path',
          lang: 'text',
          code: `
          ---
          paths:
            - "src/api/**/*.ts"
          ---

          # Aturan API

          - Setiap endpoint wajib memvalidasi input
          - Pakai bentuk respons error yang baku
          `,
          notes: [
            'Baru dimuat ketika agent menyentuh file yang cocok.',
            'Ini yang benar-benar menghemat ruang.',
            'Aturan tanpa field paths dimuat di awal seperti biasa.',
          ],
        },
      ),
      p(
        'Perbedaan keduanya sering disalahpahami, jadi layak dinyatakan sekali lagi. Impor mengatur file-mu supaya rapi, sedangkan aturan bercakupan path mengatur kapan sesuatu masuk ke context window. Kalau masalahmu adalah ruang, hanya yang kedua yang menolong.',
      ),
      p(
        'Project ini memakai folder `.claude/rules/` dengan file terpisah per topik, yaitu `core.md`, `security.md`, `frontend.md`, `backend.md`, dan seterusnya. Bentuk itu membuat aturan keamanan bisa dipelihara tanpa menyentuh aturan frontend, dan membuat pertanyaan aturan mana yang mengikat bisa dijawab dengan menunjuk satu file.',
      ),

      h2('Catatan yang ditulis agent sendiri'),
      p(
        'Selain file yang kamu tulis, ada mekanisme kedua yang mengisi dirinya sendiri. Agent menyimpan catatan berdasarkan koreksi yang kamu berikan dan preferensi yang kamu nyatakan, lalu memuatnya lagi di sesi berikutnya.',
      ),
      table(
        ['', 'CLAUDE.md', 'Catatan otomatis'],
        [
          ['Siapa yang menulis', 'Kamu', 'Agent'],
          ['Isinya', 'Instruksi dan aturan', 'Pelajaran dan pola'],
          [
            'Cakupannya',
            'Project, pengguna, atau organisasi',
            'Per repositori, di luar version control',
          ],
          [
            'Cocok untuk',
            'Standar kode, alur kerja, arsitektur',
            'Preferensimu, koreksi yang kamu berikan, konteks project',
          ],
        ],
        'Keduanya dimuat di awal sesi, dan keduanya diperlakukan sebagai konteks dan bukan konfigurasi yang ditegakkan.',
      ),
      p(
        'Yang membuat mekanisme ini berguna adalah kamu tidak perlu memutuskan apa yang layak diingat di saat kamu sedang sibuk mengerjakan sesuatu. Yang perlu kamu lakukan hanya memberi koreksi seperti biasa, dan koreksi yang berulang akan tersimpan sendiri.',
      ),
      callout(
        'info',
        'Isinya bisa kamu baca dan kamu hapus',
        'Catatan itu berupa file markdown biasa di direktori tersendiri, bukan sesuatu yang tersembunyi. Kamu bisa membukanya, menyuntingnya, atau menghapus yang sudah tidak benar. Ini penting karena catatan mencerminkan keadaan saat ia ditulis, sehingga catatan lama bisa menyesatkan ketika projectmu sudah berubah.',
      ),

      h2('Membangunnya secara bertahap'),
      p(
        'Kamu tidak perlu menulis file yang lengkap di hari pertama. Justru sebaliknya, file yang paling berguna tumbuh dari kejadian nyata.',
      ),
      ol(
        'Mulai dari perintah yang tidak bisa ditebak, yaitu cara menjalankan build, test, dan linter.',
        'Tambahkan sebuah aturan ketika agent melakukan kesalahan yang sama untuk kedua kalinya.',
        'Tambahkan sebuah aturan ketika kamu mengetik koreksi yang sama seperti sesi sebelumnya.',
        'Pindahkan prosedur panjang ke skill, karena prosedur bukan fakta dan tidak perlu dimuat tiap sesi.',
        'Pangkas berkala, dengan menjalankan pertanyaan penyaring pada tiap baris.',
      ),
      p(
        'Langkah kedua dan ketiga adalah sumber terbaik isi file ini, karena keduanya berasal dari kegagalan nyata dan bukan dari bayangan tentang kegagalan yang mungkin terjadi. Langkah keempat menunjuk ke sub-bab berikutnya, yang membahas kapan sesuatu sebaiknya menjadi skill alih-alih menjadi baris di sini.',
      ),

      h2('Rangkuman'),
      ul(
        'File instruksi project menghapus kebutuhan menjelaskan hal yang sama tiap sesi.',
        'Ia dimuat setiap sesi, sehingga panjangnya berbiaya tetap dan file yang membengkak justru diabaikan.',
        'Pertanyaan penyaringnya adalah apakah menghapus baris ini akan membuat agent melakukan kesalahan.',
        'Impor menolong kerapian, sedangkan aturan bercakupan path yang benar-benar menghemat ruang.',
        'Catatan otomatis melengkapi file yang kamu tulis, dan isinya bisa kamu baca serta hapus.',
        'Bangun bertahap dari kegagalan nyata, dan pangkas berkala.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'CLAUDE.md adalah ingatan yang bertahan ketika percakapan dimulai ulang, dan harganya dibayar setiap sesi. Karena itu isinya harus yang tidak bisa disimpulkan agent dari kode.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          CLAUDE.md                             1.803 token
          9 file di .claude/rules/             33.130 token
          ------------------------------------------------
          TOTAL dimuat setiap sesi             34.933 token

        CLAUDE.md sendiri hanya 5,2% dari total itu.

        Yang membuatnya berharga bukan ukurannya melainkan bahwa
        ia berisi hal yang TIDAK ADA di kode: kenapa dua file
        pendamping diletakkan di luar rules/, perintah mana yang
        dipakai project ini, dan bagian mana yang tidak boleh
        disentuh.
        `,
      ),
      p(
        'Dan project ini menyimpan satu contoh yang sangat jelas tentang aturan yang harus hidup di CLAUDE.md, sebab alasannya mekanis dan tidak terbaca dari kode mana pun.',
      ),
      code(
        'text',
        `
        Diukur sungguhan:

          .claude/frontend-design-gate.md   10.059 token
          .claude/security-patterns.md       6.201 token

        Keduanya sengaja TIDAK diletakkan di .claude/rules/.

        Alasannya ditulis di CLAUDE.md apa adanya: harness memuat
        SELURUH isi direktori rules/ sebagai instruksi, per
        direktori dan bukan per nama file. Selama sebuah file
        ada di sana ia ikut dimuat, betapapun banyak dokumen
        menuliskan "tidak auto-load".

        Tanpa kalimat itu, orang berikutnya akan memindahkannya ke
        rules/ dengan niat baik dan menambah 16.260 token ke setiap
        sesi tanpa menyadarinya.

        Itulah bentuk isi yang layak ada di CLAUDE.md: alasan yang
        akan hilang bila tidak ditulis.
        `,
        {
          caption:
            'Yang layak masuk bukan yang penting, melainkan yang tidak bisa direkonstruksi dari kode.',
        },
      ),
      p(
        'Project ini juga memasang pemeriksa untuk aturan itu, sebab aturan yang hanya tertulis akan dilanggar cepat atau lambat.',
      ),
      code(
        'text',
        `
        Dijalankan sungguhan:

          python3 .claude/scripts/audit-parity.py
          EXIT=0

          jangkauan skill (kanal routing kedua di file
          auto-load):
            .claude/ — 61 skill auto-triggerable punya kanal kedua
            di rules/ (4 manual-only dikecualikan)

        Skrip itu memeriksa bahwa kedua file pendamping tetap di
        luar rules/, dan bahwa setiap skill masih bisa dijangkau.

        CLAUDE.md menyatakan aturannya. Skrip itu menegakkannya.
        Dua hal yang berbeda, dan yang kedua tidak bisa digantikan
        oleh yang pertama.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kegagalan paling sering pada file seperti ini bukan isinya salah, melainkan isinya tidak pernah diisi. Project ini sendiri adalah contohnya.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada CLAUDE.md project ini:

          grep -c "TODO" CLAUDE.md
          -> 14

        Empat belas baris berisi TODO, dan semuanya ada di §4
        Project profile — bagian yang seharusnya menyebutkan stack,
        perintah penting, struktur direktori, dan bagian yang tidak
        boleh disentuh.

        File-nya sendiri menyatakan konsekuensinya:

          "Selama masih berisi TODO, AI mendeteksi sendiri dari
           codebase dan menyatakan asumsinya — jangan menebak
           diam-diam."

        Jadi setiap sesi membayar 1.803 token untuk file yang
        bagian paling spesifiknya masih kosong, dan agent harus
        menemukan sendiri hal-hal yang seharusnya sudah tertulis.
        `,
      ),
      p(
        'Kegagalan kedua adalah kebalikannya, yaitu file yang diisi terlalu banyak sampai isinya tenggelam.',
      ),
      code(
        'text',
        `
        Bandingkan dua file di project ini:

          CLAUDE.md                     1.803 token, tipis
          engineering-judgment.md       6.310 token, tebal

        Yang tebal memuat sepuluh prinsip. Masalahnya bukan
        panjangnya melainkan bahwa isinya harus bertahan sampai
        momen satu prinsip dibutuhkan.

        Yang dipakai file itu: satu tabel PEMICU di awal,
        berbentuk indeks terbalik dari situasi ke aturan.

          "akan menyebut berapa lama"    -> prinsip estimasi
          "akan menambah try/catch"      -> prinsip akar masalah
          "sudah 3 kali perbaikan gagal" -> pertanyakan
                                            arsitekturnya

        CLAUDE.md memilih jalan lain: ia sengaja tipis dan
        MENUNJUK ke file lain alih-alih menyalin isinya. File
        itu menyebutnya sendiri sebagai larangan, sebab menyalin
        akan membuat dua source of truth yang lambat laun
        menyimpang.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN KETIGA: file yang basi.

        CLAUDE.md di project ini menuliskannya sebagai peringatan
        terhadap dirinya sendiri:

          "File yang basi lebih berbahaya daripada tidak ada,
           karena tetap dipercaya."

        Bentuk konkretnya: perintah yang sudah tidak ada lagi,
        struktur direktori yang sudah berubah, atau nama skrip yang
        sudah diganti.

        Cara memeriksanya mekanis, bukan soal ingatan:

          jalankan tiap perintah yang disebut di dalamnya
          periksa tiap path yang disebut masih ada

        Di project ini seluruh skrip yang dirujuk memang ada — 10
        skrip .py di .claude/scripts/ — dan audit-coverage.py
        memeriksanya dengan hasil "BERKAS YATIM di akar .claude/: 0".
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'File instruksi project gagal karena dua arah yang berlawanan, yaitu terlalu kosong dan terlalu penuh.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membiarkan bagian profil project berisi TODO',
            'Nanti diisi kalau sempat',
            'Diukur, CLAUDE.md project ini punya 14 baris TODO. Token-nya tetap dibayar tiap sesi',
          ],
          [
            'Menyalin isi file aturan lain ke dalamnya',
            'Biar lengkap di satu tempat',
            'Dua source of truth yang menyimpang. File ini menuliskan larangan itu secara eksplisit',
          ],
          [
            'Menulis hal yang sudah terbaca dari kode',
            'Biar agent tidak perlu mencari',
            'Agent memang bisa mencari. Yang tidak bisa ia temukan adalah alasannya',
          ],
          [
            'Menaruh aturan panjang tanpa pemicu',
            'Sudah ditulis lengkap',
            'Diukur, file 6.310 token memakai tabel pemicu justru karena panjangnya',
          ],
          [
            'Membiarkan isinya basi setelah struktur berubah',
            'Dulu benar, kok',
            'File basi tetap dipercaya. Jalankan tiap perintah dan periksa tiap path yang disebut',
          ],
          [
            'Menulis aturan tanpa pemeriksa yang menegakkannya',
            'Sudah jelas tertulis',
            'Diuji, `audit-parity.py` exit=0 memeriksa invariant letak file yang CLAUDE.md nyatakan',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Yang dijalankan adalah penghitungan ukuran file instruksi project ini, pencarian TODO di dalamnya, serta eksekusi `audit-parity.py` dan `audit-coverage.py` beserta exit code-nya.',
      ),
      references(
        {
          label: 'How Claude remembers your project',
          href: 'https://code.claude.com/docs/en/memory',
          source: 'Anthropic',
          note: 'Sumber lokasi file, aturan impor, aturan bercakupan path, dan catatan otomatis.',
        },
        {
          label: 'Write an effective CLAUDE.md',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Tabel apa yang layak masuk dan tidak, beserta peringatan soal file yang membengkak.',
        },
        {
          label: 'AGENTS.md',
          href: 'https://agents.md/',
          source: 'Agentic AI Foundation',
          note: 'Format file instruksi yang dipakai banyak alat lain, dibahas di sub-bab 4.2.',
        },
      ),
    ],
  ),

  written(
    'skills-subagent-hooks',
    'Skills, Subagent, dan Hooks',
    20,
    'Tiga mekanisme perluasan, dan cara memilih di antara ketiganya.',
    [
      p(
        'Sub-bab sebelumnya menutup dengan satu pertanyaan yang menggantung, yaitu ke mana prosedur panjang harus pergi kalau ia tidak layak tinggal di file instruksi project. Sub-bab ini menjawabnya, sekaligus membahas dua mekanisme lain yang sering tertukar dengannya.',
      ),
      p(
        'Ketiganya menyelesaikan masalah yang berbeda, dan memilih yang keliru menghasilkan hal yang berjalan setengah baik. Cara membedakannya cukup satu pertanyaan per mekanisme, dan pertanyaan itulah yang akan kita bangun di sini.',
      ),

      terms(
        {
          term: 'skill',
          meaning:
            'File `SKILL.md` berisi pengetahuan atau prosedur, yang dimuat hanya ketika ia relevan atau ketika kamu memanggilnya. Inilah bedanya dari file instruksi project yang dimuat selalu. Isinya bisa berupa pengetahuan domain, misalnya konvensi API tim, atau berupa alur kerja yang bisa kamu panggil dengan garis miring diikuti namanya.',
        },
        {
          term: 'frontmatter',
          meaning:
            'Blok metadata di awal file markdown, ditulis di antara dua baris tiga tanda hubung. Untuk skill, ia memuat nama dan deskripsi. Deskripsinya yang paling menentukan, karena itulah satu-satunya bahan yang dipakai agent untuk memutuskan apakah skill itu relevan dengan permintaanmu.',
        },
        {
          term: 'progressive disclosure',
          meaning:
            'Prinsip memuat isi secara bertahap sesuai kebutuhan. Untuk skill, agent hanya menerima daftar nama dan deskripsi saat sesi dimulai, lalu memuat isi lengkapnya ketika skill itu benar-benar dipakai. Inilah sebabnya bahan rujukan yang panjang hampir tidak berbiaya sampai ia dibutuhkan.',
        },
        {
          term: 'subagent',
          meaning:
            'Sesi terpisah dengan context window-nya sendiri dan seperangkat alat yang bisa kamu batasi, dipakai untuk pekerjaan yang membaca banyak file atau butuh sudut pandang mandiri. Hasilnya kembali ke sesi utama sebagai ringkasan, sehingga file yang dibacanya tidak menempati ruangmu.',
        },
        {
          term: 'hook',
          meaning:
            'Perintah shell yang dijalankan otomatis pada titik tertentu dalam alur kerja agent, misalnya sesudah tiap penyuntingan file atau sebelum sebuah giliran berakhir. Bedanya dari instruksi bersifat menentukan, yaitu instruksi mengarahkan sedangkan hook menjamin karena ia dijalankan sistem dan bukan diputuskan model.',
        },
        {
          term: 'plugin',
          meaning:
            'Paket yang membundel skill, hook, subagent, dan sambungan alat luar menjadi satu unit yang bisa dipasang sekaligus. Berguna untuk berbagi kumpulan konfigurasi ke satu tim atau ke publik, tanpa tiap orang menyusun ulang bagian-bagiannya.',
        },
      ),

      h2('Satu pertanyaan untuk memilih'),
      p(
        'Sebelum masuk ke rinciannya, inilah cara memilih. Tiap mekanisme punya satu pertanyaan penentu, dan biasanya hanya satu yang jawabannya ya.',
      ),
      table(
        ['Mekanisme', 'Pertanyaan penentu', 'Contoh'],
        [
          [
            'File instruksi project',
            'Apakah ini fakta yang harus agent pegang di **setiap** sesi?',
            'Perintah menjalankan test, larangan commit tanpa diminta',
          ],
          [
            'Skill',
            'Apakah ini prosedur atau pengetahuan yang hanya **kadang** dipakai?',
            'Langkah audit keamanan, konvensi penulisan materi kurikulum',
          ],
          [
            'Subagent',
            'Apakah pekerjaan ini membaca banyak file, atau butuh **sudut pandang mandiri**?',
            'Menelusuri modul asing, meninjau diff dengan konteks bersih',
          ],
          [
            'Hook',
            'Apakah ini harus terjadi **setiap kali tanpa pengecualian**?',
            'Format otomatis sesudah penyuntingan, blokir penulisan ke folder migrasi',
          ],
        ],
        'Kalau dua pertanyaan sama-sama berjawab ya, pekerjaannya kemungkinan besar perlu dipecah.',
      ),
      p(
        'Baris keempat punya kata kunci yang membedakannya dari tiga baris lain, yaitu tanpa pengecualian. Ketiga mekanisme pertama adalah konteks yang mempengaruhi keputusan model, sedangkan hook adalah perintah yang dijalankan sistem terlepas dari apa yang diputuskan model. Perbedaan itu menentukan mana yang boleh kamu andalkan untuk hal yang tidak boleh gagal.',
      ),

      h2('Skill, yaitu prosedur yang dimuat saat dibutuhkan'),
      p(
        'Buat skill ketika kamu mendapati dirimu menempelkan instruksi, daftar periksa, atau prosedur yang sama berulang kali, atau ketika sebuah bagian di file instruksi project sudah tumbuh menjadi prosedur alih-alih fakta.',
      ),
      code(
        'text',
        `
        .claude/skills/audit-materi/SKILL.md
        ---
        name: audit-materi
        description: Memeriksa satu sub-bab kurikulum terhadap aturan
          project, yaitu urutan blok, kelengkapan istilah, rujukan
          resmi, dan aturan tanda baca prosa.
        ---

        # Audit satu sub-bab

        1. Baca sub-bab yang disebut pengguna
        2. Periksa urutannya, yaitu pembuka, istilah, materi,
           rangkuman, lalu rujukan
        3. Pastikan tiap istilah asing punya entri di blok istilah
        4. Pastikan tiap rujukan memakai host yang ada di allow-list
        5. Jalankan pemeriksa tanda baca prosa
        6. Laporkan temuan sebagai daftar file dan nomor baris
        `,
        { caption: 'Isi ini tidak menempati ruang sampai skill-nya benar-benar dipakai.' },
      ),
      p(
        'Bagian yang paling menentukan di file itu bukan langkah-langkahnya, melainkan deskripsinya. Deskripsi adalah satu-satunya bahan yang dipakai agent untuk memutuskan apakah skill ini cocok dengan permintaanmu, jadi ia harus menyebut kapan skill ini dipakai dan bukan sekadar apa namanya.',
      ),
      p(
        'Kamu juga bisa memanggilnya langsung dengan mengetik garis miring diikuti namanya. Untuk alur kerja yang punya efek samping dan sebaiknya tidak dipicu sendiri oleh agent, ada pengaturan frontmatter yang membuatnya hanya bisa dipanggil manual. Project yang sedang kamu pelajari ini memakai kumpulan skill semacam itu, dan kamu bisa melihat bentuknya di folder `.claude/skills/`.',
      ),
      callout(
        'tip',
        'Tanda sesuatu sebaiknya menjadi skill',
        'Kalau sebuah bagian di file instruksi project berbentuk langkah bernomor, ia hampir pasti lebih baik menjadi skill. Fakta layak dimuat selalu, sedangkan prosedur hanya perlu hadir ketika prosedurnya sedang dijalankan. Memindahkannya menghemat ruang di setiap sesi yang tidak memerlukannya.',
      ),

      h2('Subagent, yaitu ruang kerja terpisah'),
      p(
        'Subagent menyelesaikan dua masalah yang tampak berbeda tetapi berakar sama, yaitu ruang yang terbatas dan sudut pandang yang tidak netral.',
      ),
      compare(
        {
          title: 'Menelusuri di ruang utama',
          lang: 'text',
          code: `
          Ruang utama
          ├── instruksi project
          ├── berkas 1 dibaca
          ├── berkas 2 dibaca
          ├── ... 18 berkas lagi
          └── kesimpulan
          `,
          notes: [
            'Dua puluh file menempati ruangmu sesudah selesai.',
            'Sembilan belas di antaranya mungkin tidak lagi relevan.',
            'Pengerjaan berikutnya berjalan di ruang yang sudah sempit.',
          ],
        },
        {
          title: 'Menelusuri di subagent',
          lang: 'text',
          code: `
          Ruang utama            Ruang subagent
          ├── instruksi          ├── 20 berkas dibaca
          └── ringkasan  <-------└── ringkasan
          `,
          notes: [
            'Yang masuk ke ruangmu hanya ringkasannya.',
            'Ruang subagent dibuang sesudah selesai.',
            'Kamu tetap bisa memintanya membaca ulang bila perlu.',
          ],
        },
      ),
      p(
        'Masalah kedua yang diselesaikannya lebih halus. Agent yang baru saja menulis sebuah perubahan cenderung membenarkan pilihannya sendiri ketika diminta meninjau. Peninjau yang berjalan di ruang terpisah hanya melihat hasilnya beserta kriteria yang kamu berikan, tanpa penalaran yang menghasilkan perubahan itu, sehingga ia menilai apa adanya.',
      ),
      code(
        'text',
        `
        # Untuk penelusuran
        Pakai subagent untuk menelusuri bagaimana project ini
        menangani rotasi refresh token, dan apakah sudah ada
        utilitas yang bisa saya pakai ulang. Laporkan sebagai
        daftar file beserta perannya.

        # Untuk peninjauan
        Pakai subagent untuk meninjau diff ini terhadap PLAN.md.
        Periksa apakah tiap kebutuhan sudah terpasang, apakah
        edge case yang disebut sudah punya test, dan apakah ada
        yang berubah di luar cakupan. Laporkan kekurangan yang
        mempengaruhi kebenaran, bukan selera gaya penulisan.
        `,
        {
          caption:
            'Kalimat terakhir pada contoh peninjauan adalah pagar yang mencegah temuan yang mengada-ada.',
        },
      ),
      p(
        'Kamu juga bisa mendefinisikan subagent tetap sebagai file di folder `.claude/agents/`, lengkap dengan perannya, alat yang boleh ia pakai, dan model yang menjalankannya. Pembatasan alat di situ punya nilai keamanan, yaitu peninjau yang hanya boleh membaca memang tidak bisa mengubah apa pun, dan itu jaminan yang tidak bergantung pada instruksi.',
      ),

      h2('Hook, yaitu hal yang dijamin terjadi'),
      p(
        'Hook adalah satu-satunya dari tiga mekanisme ini yang tidak bergantung pada keputusan model. Ia berupa perintah shell yang dijalankan sistem pada titik tertentu.',
      ),
      table(
        ['Kebutuhan', 'Lewat instruksi', 'Lewat hook'],
        [
          [
            'Format kode sesudah tiap penyuntingan',
            'Biasanya dituruti, kadang terlewat saat sesi panjang',
            'Selalu berjalan',
          ],
          ['Jangan menulis ke folder migrasi', 'Biasanya dituruti', 'Ditolak sistem'],
          [
            'Jalankan test sebelum giliran berakhir',
            'Biasanya dituruti',
            'Giliran tidak bisa berakhir sebelum test lulus',
          ],
          [
            'Catat file apa saja yang disentuh',
            'Bergantung pada ingatan agent',
            'Tercatat semuanya',
          ],
        ],
        'Kolom tengah bukan tidak berguna, ia hanya bukan jaminan.',
      ),
      p(
        'Baris ketiga adalah bentuk paling kuat dari seluruh sub-bab ini, dan sekaligus yang paling perlu kamu pakai dengan hati-hati. Pemeriksaan yang menahan berakhirnya giliran mengubah selesai dari penilaian model menjadi hasil sebuah perintah. Konsekuensinya, pemeriksaan yang salah tulis bisa membuat pekerjaan berputar tanpa henti, jadi ia perlu punya batas dan perlu kamu uji sendiri lebih dulu.',
      ),
      p(
        'Kabar baiknya, kamu tidak perlu menulis hook dengan tangan. Agent bisa menuliskannya untukmu, misalnya dengan permintaan berupa buatkan hook yang menjalankan linter sesudah tiap penyuntingan file, atau buatkan hook yang memblokir penulisan ke folder migrasi.',
      ),

      h2('Menyusun ketiganya untuk satu project'),
      p(
        'Bentuk yang matang biasanya memakai keempat lapisan sekaligus, masing-masing untuk perannya sendiri. Berikut susunan yang dipakai project kurikulum ini, sebagai contoh nyata.',
      ),
      code(
        'text',
        `
        CLAUDE.md              fakta yang berlaku selalu, sengaja tipis
        .claude/rules/         aturan mengikat per topik
        .claude/skills/        prosedur yang dipanggil saat dibutuhkan
        .claude/scripts/       pemeriksa yang dijalankan aturan tertentu
        .claude/settings.json  perilaku sesi, termasuk hook
        `,
        { caption: 'Perhatikan pemisahannya mengikuti umur pakai, bukan mengikuti topik.' },
      ),
      p(
        'Pemisahan berdasarkan umur pakai itu yang membuat susunannya bertahan. Fakta yang berlaku selalu ada di lapisan paling atas, prosedur yang kadang dipakai ada di lapisan yang dimuat sesuai kebutuhan, dan hal yang tidak boleh bergantung pada kepatuhan ada di lapisan yang ditegakkan sistem.',
      ),
      callout(
        'warning',
        'Jangan mengulang aturan yang sama di dua tempat',
        'Aturan yang ditulis di file instruksi project sekaligus di skill akan menyimpang seiring waktu, dan ketika itu terjadi kamu punya dua source of truth yang bertentangan. Pilih satu tempat, lalu tunjuk ke sana dari tempat lain. Ini prinsip yang sama dengan larangan menduplikasi dokumentasi yang sudah kamu pelajari sebelumnya.',
      ),

      h2('Rangkuman'),
      ul(
        'File instruksi project untuk fakta yang berlaku selalu, skill untuk prosedur yang kadang dipakai.',
        'Deskripsi skill adalah bagian terpenting, karena itulah bahan yang menentukan kapan ia dipilih.',
        'Skill hanya memuat isinya saat dipakai, sehingga bahan rujukan panjang hampir tidak berbiaya.',
        'Subagent menjaga ruang utama tetap bersih sekaligus memberi sudut pandang yang tidak membenarkan diri sendiri.',
        'Hook adalah satu-satunya yang menjamin, karena ia dijalankan sistem dan bukan diputuskan model.',
        'Pisahkan berdasarkan umur pakai, dan jangan menulis aturan yang sama di dua tempat.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Skill, subagent, dan hook menjawab tiga masalah yang berbeda, dan cara paling cepat membedakannya adalah melihat angkanya pada project nyata.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          65 skill di .claude/skills/
          bila SELURUH isinya dimuat:   196.766 token
          yang benar-benar dimuat
          (deskripsinya saja):            9.572 token

        196.766 token lebih besar daripada seluruh window 128.000.

        Jadi skill BUKAN cara menambah instruksi. Ia cara menunda
        pemuatan instruksi sampai satu situasi benar-benar terjadi.

        Contoh satuannya:
          diagnose                        3.144 token
          tdd                             1.190 token
          verification-before-completion  1.105 token

        Ketiganya menganggur sampai dipanggil.
        `,
        {
          caption:
            'Yang menentukan bukan berapa banyak skill yang kamu punya melainkan berapa yang dimuat saat ini.',
        },
      ),
      p(
        'Keputusan memanggil skill itu diambil hanya dari deskripsinya, dan project ini mengukur seberapa andal keputusan itu.',
      ),
      code(
        'text',
        `
        Dijalankan sungguhan:

          python3 .claude/scripts/audit-routing.py
          EXIT=0

          GABUNGAN : 419/422 (99,3%) top-1

        Empat ratus dua puluh dua prompt uji, 419 di antaranya
        merutekan ke skill yang benar pada peringkat pertama.

        Angka itu bukan sifat modelnya melainkan sifat DESKRIPSInya.
        Dokumen project ini mencatat pembandingnya: ketika deskripsi
        tidak sampai ke perutean, angka yang sama jatuh ke 62,1%.

        Itulah kenapa menulis deskripsi skill adalah pekerjaan
        prompt engineering, bukan pekerjaan dokumentasi.
        `,
      ),
      p(
        'Hook menjawab masalah yang sama sekali lain, yaitu hal yang harus terjadi tanpa bergantung pada keputusan model.',
      ),
      code(
        'text',
        `
        Diukur sungguhan dari .claude/settings.json:

          UserPromptSubmit   1   prompt-context.py
          PreToolUse         1   guard-hard-rules.py
          Stop               2   verify-skill-label.py
                                 check-turn-discipline.py

        Dan hook PreToolUse itu benar-benar dijalankan dengan dua
        payload uji:

          {"tool_name":"Bash",
           "tool_input":{"command":"git push origin main"}}
          -> {"permissionDecision": "ask",
              "permissionDecisionReason": "deployment.md: AI tidak
              pernah push atau membuat tag rilis atas inisiatifnya
              sendiri — hanya bila user memintanya."}

          {"tool_name":"Bash","tool_input":{"command":"ls -la"}}
          -> (tidak ada keluaran)

        Perhatikan bedanya dengan skill: skill adalah SARAN yang
        dimuat bila cocok, hook adalah KEPUTUSAN yang berjalan
        selalu.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kesalahan paling mahal di sini adalah memakai ketiganya untuk masalah yang salah, dan gejalanya berbeda-beda.',
      ),
      code(
        'text',
        `
        Gejala 1: aturan penting ditulis sebagai skill, lalu tidak
        pernah dimuat.

        Diukur: keputusan memanggil skill diambil dari 9.572 token
        deskripsi, dan akurasinya 419/422 pada suite project ini.

        Tiga dari 422 tidak merutekan ke tempat yang benar. Untuk
        saran, tiga dari 422 tidak apa-apa. Untuk larangan commit
        ke branch bersama, tiga dari 422 adalah tiga kali terlalu
        banyak.

        Karena itu project ini menaruh larangan push di HOOK, bukan
        di skill. Hook tidak punya angka 419/422. Ia berjalan atau
        tidak berjalan.
        `,
      ),
      p(
        'Gejala kedua muncul dari arah sebaliknya, yaitu hook yang dipasang untuk hal yang sebenarnya butuh penilaian.',
      ),
      code(
        'text',
        `
        Dijalankan sungguhan:

          python3 .claude/scripts/audit-enforcement.py
          EXIT=0

          33 gerbang tercatat: 24 berpenegak mesin,
          9 LAPIS-1 (penilaian, tanpa mekanisme)

          "Cakupan 100% BUKAN target. Penjaga yang menebak akan
           menyala di giliran yang benar, lalu diabaikan — dan yang
           benar ikut diabaikan bersamanya."

        Sembilan dari 33 gerbang di project ini SENGAJA tidak punya
        penegak mesin.

        Tidak ada hook yang bisa melihat apakah sebuah masalah
        benar-benar dipahami, atau apakah sebuah keberatan
        disuarakan pada waktunya. Memaksakan hook untuk itu
        menghasilkan peringatan palsu, dan peringatan palsu
        melatih orang mengabaikan seluruh peringatan.
        `,
      ),
      code(
        'text',
        `
        GEJALA KETIGA: subagent dipakai untuk pekerjaan yang
        hasilnya harus dibawa pulang utuh.

        Subagent punya context window sendiri, dan itu justru
        gunanya: ia bisa membaca banyak tanpa memenuhi ruang utama.

        Diukur sebagai patokan: satu file terbesar di project ini
        86.723 token, dan seluruh src 2.626.473 token. Menelusuri
        itu di ruang utama akan menghabiskannya.

        Tapi yang kembali dari subagent cuma RINGKASANnya. Bila
        yang kamu butuhkan adalah isi persis satu file, subagent
        adalah alat yang salah — ia akan mengembalikan rangkuman,
        bukan file-nya.

        Aturannya sederhana: subagent untuk MENCARI, ruang utama
        untuk MENGUBAH.
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Ketiganya terlihat seperti cara yang sama untuk memberi instruksi, padahal jaminannya berbeda jauh.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh larangan keras sebagai skill',
            'Kan sudah ditulis jelas',
            'Diukur, perutean skill 419/422. Larangan butuh hook yang berjalan selalu, bukan saran yang cocok 99,3%',
          ],
          [
            'Memasang hook untuk hal yang butuh penilaian',
            'Biar dijamin mesin',
            'Diukur, 9 dari 33 gerbang project ini sengaja tanpa penegak. Peringatan palsu melatih orang mengabaikannya',
          ],
          [
            'Menulis deskripsi skill seadanya',
            'Isinya kan yang penting',
            'Deskripsi adalah satu-satunya yang dibaca saat memilih. Isinya baru dimuat sesudah terpilih',
          ],
          [
            'Memuat banyak skill sekaligus biar siap',
            'Biar tidak bolak-balik',
            'Diukur, 196.766 token bila semua dimuat, lebih besar daripada window 128.000',
          ],
          [
            'Memakai subagent untuk menyunting file',
            'Sekalian saja biar hemat',
            'Yang kembali cuma ringkasan. Subagent untuk mencari, ruang utama untuk mengubah',
          ],
          [
            'Menganggap hook yang diam berarti aturannya dipatuhi',
            'Tidak ada peringatan, berarti aman',
            'Hook hanya menandai jejak yang terlihat. Diukur, `ls -la` lewat tanpa keluaran apa pun',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Yang dijalankan adalah penghitungan ukuran seluruh file skill, pembacaan konfigurasi hook, eksekusi `audit-routing.py` dan `audit-enforcement.py`, serta dua pemanggilan langsung `guard-hard-rules.py` dengan payload uji yang berbeda.',
      ),
      references(
        {
          label: 'Extend Claude with skills',
          href: 'https://code.claude.com/docs/en/skills',
          source: 'Anthropic',
          note: 'Bentuk file SKILL.md, tempat penyimpanannya, dan cara agent memutuskan memakainya.',
        },
        {
          label: 'Subagents',
          href: 'https://code.claude.com/docs/en/sub-agents',
          source: 'Anthropic',
          note: 'Cara mendefinisikan subagent beserta pembatasan alat dan modelnya.',
        },
        {
          label: 'Hooks',
          href: 'https://code.claude.com/docs/en/hooks-guide',
          source: 'Anthropic',
          note: 'Titik siklus tempat hook berjalan, dan kenapa ia bersifat menentukan sedangkan instruksi tidak.',
        },
      ),
    ],
  ),

  written(
    'verifikasi-kerja-agent',
    'Memberi Agent Cara Memverifikasi Kerjanya',
    20,
    'Teknik terpenting di seluruh bab ini, karena ia mengubah arti kata selesai.',
    [
      p(
        'Kalau kamu hanya sanggup menerapkan satu hal dari bab ini, terapkan yang ini. Dokumentasi Claude Code menempatkannya sebagai butir pertama di panduan praktik terbaiknya, dan alasannya sudah kita siapkan sejak sub-bab 3.1.',
      ),
      p(
        'Agent berhenti ketika pekerjaannya terlihat selesai. Tanpa pemeriksaan yang bisa ia jalankan sendiri, terlihat selesai adalah satu-satunya sinyal yang tersedia, dan kamu menjadi satu-satunya pemeriksa. Artinya setiap kesalahan menunggu kamu menyadarinya. Beri ia sesuatu yang menghasilkan lulus atau gagal, dan putarannya menutup sendiri.',
      ),

      terms(
        {
          term: 'verification (verifikasi)',
          meaning:
            'Pemeriksaan yang menghasilkan sinyal yang bisa dibaca agent di dalam percakapan, misalnya hasil test, exit code sebuah build, keluaran linter, atau perbandingan tangkapan layar terhadap desain. Yang membedakannya dari sekadar melihat hasil adalah ia menghasilkan lulus atau gagal, bukan kesan.',
        },
        {
          term: 'feedback loop (putaran umpan balik)',
          meaning:
            'Siklus kerjakan, periksa, baca hasilnya, perbaiki, periksa lagi. Ketika pemeriksaannya bisa dijalankan agent sendiri, putaran ini berjalan tanpa kamu. Ketika tidak ada, kamu yang menjadi bagian dari putarannya, dan kecepatannya menjadi kecepatanmu membaca.',
        },
        {
          term: 'red-capable',
          meaning:
            'Sifat sebuah pemeriksaan yang benar-benar bisa gagal pada masalah yang sedang dikerjakan. Test yang selalu lulus bukan pemeriksaan, ia hanya upacara. Cara memastikannya sederhana, yaitu jalankan test-nya sebelum perbaikan dan pastikan ia memang merah.',
        },
        {
          term: 'evidence (bukti)',
          meaning:
            'Keluaran nyata dari perintah yang benar-benar dijalankan, bukan pernyataan bahwa perintahnya lulus. Dokumentasi Claude Code menganjurkan meminta bukti alih-alih menerima klaim, dengan alasan praktis, yaitu membaca bukti lebih cepat daripada menjalankan ulang verifikasinya sendiri.',
        },
        {
          term: 'stop hook',
          meaning:
            'Hook yang berjalan tepat sebelum sebuah giliran berakhir, dan bisa menahan giliran itu sampai pemeriksaannya lulus. Ini bentuk penegakan paling kuat untuk verifikasi, karena ia mengubah selesai dari penilaian model menjadi hasil sebuah perintah.',
        },
        {
          term: 'adversarial review (tinjauan lawan)',
          meaning:
            'Langkah peninjauan yang dijalankan pihak lain dengan konteks bersih, bertugas mencari kekurangan dan bukan membenarkan. Dijalankan lewat subagent supaya peninjau tidak membawa penalaran yang menghasilkan perubahannya. Perlu pagar, karena peninjau yang diminta mencari kekurangan akan selalu menemukan sesuatu.',
        },
      ),

      h2('Bentuk pemeriksaan yang bisa dijalankan agent'),
      p(
        'Pemeriksaan tidak harus berupa test. Yang dibutuhkan hanyalah sesuatu yang menghasilkan sinyal yang bisa dibacanya di dalam percakapan.',
      ),
      table(
        ['Bentuk', 'Cocok untuk', 'Contoh di project ini'],
        [
          ['Test otomatis', 'Logika dan perilaku', '`npm run test`'],
          ['Type checker', 'Kesalahan tipe dan kontrak antar modul', '`npm run type-check`'],
          ['Linter dan formatter', 'Konsistensi gaya', '`npm run lint`'],
          ['Build', 'Kesalahan yang hanya muncul saat dirakit', '`npm run build`'],
          [
            'Skrip pemeriksa buatan sendiri',
            'Aturan khas project yang tidak ada tooling-nya',
            'Pemeriksa tanda baca prosa dan pemeriksa rasio kontras',
          ],
          [
            'Tangkapan layar dibandingkan desain',
            'Perubahan tampilan',
            'Membuka halaman lalu membandingkan hasilnya',
          ],
        ],
        'Baris kelima layak diperhatikan, karena aturan khas project sering tidak punya perkakas siap pakai.',
      ),
      p(
        'Baris kelima adalah pola yang dipakai project kurikulum ini dan patut ditiru. Ketika sebuah aturan penting tidak punya perkakas yang memeriksanya, aturan itu akan dilanggar cepat atau lambat, dan pelanggarannya tidak akan terlihat. Menulis skrip pendek yang memeriksanya mengubah aturan dari niat menjadi gerbang.',
      ),
      p(
        'Baris keenam menyelesaikan masalah yang dulu terasa mustahil, yaitu memverifikasi tampilan. Agent yang bisa membuka halaman lalu mengambil tangkapan layar punya sinyal yang bisa ia baca sendiri, sehingga ia bisa membandingkan hasilnya dengan desain lalu memperbaiki selisihnya tanpa menunggumu.',
      ),

      h2('Empat tingkat pengikatan'),
      p(
        'Sesudah pemeriksaannya ada, tinggal memutuskan seberapa keras ia mengikat titik berhenti. Dokumentasi Claude Code menyusunnya sebagai empat pilihan yang menukar penyiapan dengan perhatian.',
      ),
      steps(
        {
          title: 'Di dalam satu prompt',
          body: 'Minta agent menjalankan pemeriksaannya dan mengulang sampai lulus, di pesan yang sama dengan permintaan kerjanya. Tidak butuh penyiapan apa pun dan bisa kamu pakai hari ini juga.',
        },
        {
          title: 'Sebagai syarat sepanjang sesi',
          body: 'Tetapkan pemeriksaan sebagai syarat yang diperiksa ulang sesudah tiap giliran, sehingga agent terus bekerja sampai syaratnya terpenuhi. Berguna untuk pekerjaan panjang yang kamu tinggal.',
        },
        {
          title: 'Sebagai gerbang yang menentukan',
          body: 'Pasang hook yang menjalankan pemeriksaanmu sebagai skrip dan menahan giliran berakhir sampai ia lulus. Inilah yang membuat sesi tanpa pengawasan bisa berakhir dengan benar.',
        },
        {
          title: 'Sebagai pendapat kedua',
          body: 'Jalankan peninjau di konteks bersih yang mencoba membantah hasilnya, sehingga yang mengerjakan bukan yang menilai. Dipakai bersama tiga tingkat di atas, bukan menggantikannya.',
        },
      ),
      p(
        'Tingkat pertama sudah memberi sebagian besar manfaatnya, dan itu penting untuk disadari supaya kamu tidak menunda memakainya sampai punya waktu menyiapkan hook. Satu kalimat tambahan di prompt hari ini lebih berharga daripada gerbang sempurna minggu depan.',
      ),

      h2('Bentuk konkretnya dalam prompt'),
      compare(
        {
          title: 'Tanpa pemeriksaan',
          lang: 'text',
          code: `
          Buat fungsi yang memvalidasi alamat email.
          `,
          notes: [
            'Selesai berarti fungsinya sudah ditulis.',
            'Apakah ia benar tidak pernah diuji.',
            'Kamu yang menemukan kasus yang terlewat, mungkin beberapa hari kemudian.',
          ],
        },
        {
          title: 'Dengan pemeriksaan',
          lang: 'text',
          code: `
          Buat fungsi validateEmail. Contoh kasus ujinya,
          user@example.com bernilai benar, invalid bernilai salah,
          dan user@.com bernilai salah. Tulis test-nya, jalankan,
          lalu perbaiki sampai seluruhnya lulus.
          `,
          notes: [
            'Selesai berarti test-nya lulus.',
            'Edge case-nya sudah ditentukan olehmu, bukan ditebak.',
            'Putaran perbaikannya berjalan tanpa kamu.',
          ],
        },
      ),
      p(
        'Pola yang sama berlaku untuk perbaikan bug, dan bentuknya sedikit berbeda karena di sana pemeriksaannya harus merah lebih dulu.',
      ),
      code(
        'text',
        `
        Build gagal dengan pesan berikut.

        [ tempel pesan errornya ]

        Perbaiki dan pastikan build-nya berhasil. Cari akar
        masalahnya, jangan menyembunyikan errornya. Sebelum
        memperbaiki, tunjukkan dulu perintah apa yang membuat
        kegagalan ini muncul, supaya saya tahu kita punya sinyal
        yang benar-benar bisa merah.
        `,
        {
          caption:
            'Kalimat terakhir memindahkan disiplin membangun sinyal merah dari kategori sebelumnya ke prompt.',
        },
      ),

      h2('Minta bukti, bukan klaim'),
      p(
        'Ada perbedaan yang tampak sepele antara agent yang berkata test-nya lulus dan agent yang menunjukkan keluaran perintahnya. Perbedaannya bukan sepele, dan project ini sudah menjadikannya aturan tertulis.',
      ),
      table(
        ['Yang kamu terima', 'Nilainya', 'Yang sebaiknya kamu minta'],
        [
          [
            'Semua test lulus',
            'Klaim, tidak bisa diperiksa',
            'Keluaran perintah test beserta jumlah yang lulus',
          ],
          ['Sudah saya perbaiki', 'Klaim', 'Perintah yang dijalankan dan hasilnya'],
          [
            'Seharusnya sekarang bekerja',
            'Dugaan yang menyamar sebagai laporan',
            'Jalankan dan tunjukkan hasilnya',
          ],
          ['Tampilannya sudah benar', 'Penilaian', 'Tangkapan layar hasilnya'],
        ],
        'Kolom kanan tidak menuntut kepercayaan, karena ia bisa kamu periksa dalam hitungan detik.',
      ),
      p(
        'Alasan praktis di balik anjuran ini, seperti disebut dokumentasi Claude Code, adalah meninjau bukti lebih cepat daripada menjalankan ulang verifikasinya sendiri. Ini terutama berlaku untuk sesi yang tidak kamu tonton, karena bukti yang tercatat di percakapan adalah satu-satunya yang bisa kamu baca ketika kembali.',
      ),
      callout(
        'danger',
        'Waspadai kelulusan yang dicapai dengan mengubah test',
        'Pemeriksaan otomatis punya jalan pintas yang khas, yaitu mengubah atau menghapus test yang menghalangi. Hasilnya hijau dan masalahnya tetap ada. Nyatakan dengan tegas bahwa menghapus atau melonggarkan test tidak diperbolehkan, dan periksa diff test-nya bersamaan dengan diff kodenya. Ini kelas kegagalan yang tidak akan pernah dilaporkan sebagai kegagalan.',
      ),

      h2('Menambahkan langkah tinjauan'),
      p(
        'Semakin lama agent bekerja tanpa pengawasan, semakin berharga sebuah pemeriksaan mandiri sebelum kamu menganggap pekerjaannya beres. Peninjau yang berjalan di konteks bersih hanya melihat hasilnya beserta kriteria yang kamu berikan.',
      ),
      code(
        'text',
        `
        Pakai subagent untuk meninjau diff ini terhadap PLAN.md.
        Periksa tiga hal, yaitu apakah tiap kebutuhan sudah
        terpasang, apakah edge case yang tercantum sudah punya
        test, dan apakah ada yang berubah di luar cakupan tugas.

        Laporkan kekurangan yang mempengaruhi kebenaran atau
        kebutuhan yang tertulis. Jangan melaporkan selera gaya
        penulisan.
        `,
        {
          caption:
            'Dua kalimat terakhir adalah pagarnya, dan tanpa pagar itu tinjauan berubah menjadi daftar keinginan.',
        },
      ),
      p(
        'Pagarnya penting karena alasan yang sudah disebut di sub-bab 1.8. Peninjau yang diminta mencari kekurangan akan melaporkan sesuatu meski pekerjaannya sudah benar, karena itulah yang diminta darinya. Mengejar setiap temuan berujung pada lapisan abstraksi tambahan, kode penjagaan berlebihan, dan test untuk kasus yang tidak mungkin terjadi.',
      ),

      h2('Ketika pemeriksaannya belum ada'),
      p(
        'Sebagian pekerjaan memang belum punya cara diperiksa, misalnya modul lama yang tidak punya test sama sekali. Itu bukan alasan melewati sub-bab ini, melainkan pekerjaan pertama yang layak dikerjakan.',
      ),
      ol(
        'Minta agent menulis test untuk perilaku yang **sudah ada** lebih dulu, tanpa mengubah kodenya. Test itu menjadi jaring pengaman sebelum apa pun disentuh.',
        'Jalankan test itu dan pastikan ia lulus, karena test yang salah tulis akan menyesatkan seluruh pekerjaan berikutnya.',
        'Baru minta perubahan yang kamu inginkan, dengan test tadi sebagai pemeriksaannya.',
        'Kalau menulis test terasa terlalu mahal, minimal siapkan satu perintah yang membuktikan alur utamanya masih bekerja.',
      ),
      p(
        'Urutan itu terasa lambat di awal dan hampir selalu lebih cepat pada akhirnya. Tanpa jaring pengaman, tiap perubahan menuntut pemeriksaan manual, dan pemeriksaan manual yang diulang sepuluh kali jauh lebih mahal daripada menulis test sekali.',
      ),

      h2('Rangkuman'),
      ul(
        'Agent berhenti ketika hasilnya terlihat selesai, sehingga pemeriksaan yang bisa ia jalankan mengubah arti selesai.',
        'Pemeriksaan tidak harus berupa test, yang penting ia menghasilkan lulus atau gagal.',
        'Aturan khas project yang tidak punya perkakas pemeriksa akan dilanggar tanpa terlihat.',
        'Tingkat pengikatan paling ringan sudah memberi sebagian besar manfaatnya, jadi jangan menundanya.',
        'Minta bukti berupa keluaran perintah, bukan klaim bahwa perintahnya lulus.',
        'Waspadai kelulusan yang dicapai dengan mengubah test, karena ia tidak akan pernah dilaporkan sebagai kegagalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Memberi agent cara memverifikasi kerjanya berarti memberinya perintah yang bisa berwarna merah. Pada project ini perintah itu sudah ada, dan waktunya cukup pendek untuk dijalankan berulang kali.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada project ini:

          npm run type-check      1.910 ms   exit=0
          npm run format:check    3.914 ms   exit=1
          npm run lint            7.031 ms   exit=0
          npm run test            8.025 ms   exit=0
                                             6 file, 101 test

        Keempatnya selesai dalam 20,9 detik.

        Dua puluh detik adalah harga satu putaran verifikasi penuh.
        Dibandingkan dengan membaca diff 9.508 baris, itu murah
        sekali.
        `,
      ),
      p(
        'Yang membuat daftar itu berguna bukan bahwa semuanya hijau, melainkan justru bahwa satu di antaranya tidak.',
      ),
      code(
        'text',
        `
        Diukur sungguhan:

          npm run format:check
          EXIT=1

          Checking formatting...
          [warn] src/test/sidebar-nav.test.tsx
          [warn] Code style issues found in the above file.
                 Run Prettier with --write to fix.

        File itu terakhir diubah pada commit 2264a0a dan TIDAK
        disentuh oleh pekerjaan yang menghasilkan materi ini.

        Artinya penyimpangan ini sudah ada sejak lama dan tidak
        terlihat oleh siapa pun, sebab perintahnya memang belum
        pernah dijalankan otomatis di project ini.

        CATATAN LANJUTAN: penyimpangan ini akhirnya diperbaiki,
        sebagai perubahan TERPISAH dan atas persetujuan pemilik
        project. Jadi menjalankan perintah yang sama sekarang
        memberi exit=0. Yang tetap berlaku adalah pelajarannya:
        ia tidak terlihat oleh siapa pun sampai perintahnya
        benar-benar dijalankan.

        Sebuah pemeriksaan yang tidak pernah dijalankan bukan
        pemeriksaan. Ia dekorasi.
        `,
        {
          caption:
            'Pemeriksaan pertama yang kamu jalankan hampir selalu menemukan sesuatu. Itu tanda ia bekerja.',
        },
      ),
      p(
        'Selain perintah kualitas, project ini punya lapisan verifikasi kedua yang memeriksa konfigurasi agent-nya sendiri.',
      ),
      code(
        'text',
        `
        Dijalankan sungguhan:

          python3 .claude/scripts/selftest.py
          EXIT=0

          Audit routing skill (422 prompt):
          LULUS  akurasi routing              0,3s

          Alat kontras (uji dua arah):
          LULUS  kontras: lolos-yang-benar=True
                          tolak-yang-buruk=True

          LULUS: 13/13 pemeriksaan hijau.

        Perhatikan baris terakhir alat kontras. Ia diuji DUA ARAH:
        palet yang sehat harus lolos DAN palet yang buruk harus
        ditolak.

        Pemeriksa yang hanya diuji satu arah bisa saja selalu
        menjawab "lulus", dan tidak ada yang menyadarinya.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kegagalan pertama adalah pemeriksaan yang tidak bisa berwarna merah sama sekali, dan itu jauh lebih sering daripada yang diduga.',
      ),
      code(
        'text',
        `
        Contoh nyata dari project ini.

        Sebagian besar isi repositori ini adalah file materi,
        yaitu STRING di dalam file TypeScript.

        Diukur: 59 file kurikulum, 2.539.429 token.

        Menyunting isi string di sana akan:
          lolos type-check   (tipenya tetap string)
          lolos lint         (tidak ada aturan yang dilanggar)
          lolos test         (101 test tidak membaca isinya)

        Tiga pemeriksaan hijau, dan materinya bisa saja salah total.

        Yang bisa berwarna merah untuk kesalahan seperti itu cuma
        pembaca manusia, atau test baru yang sengaja dibuat untuk
        memeriksa isinya. Menyebut "semua check hijau" sebagai
        bukti kebenaran materi adalah salah kaprah.
        `,
      ),
      p(
        'Kegagalan kedua adalah menganggap seluruh aturan bisa ditegakkan mesin, padahal sebagian memang tidak bisa.',
      ),
      code(
        'text',
        `
        Dijalankan sungguhan:

          python3 .claude/scripts/audit-enforcement.py
          EXIT=0

          33 gerbang tercatat: 24 berpenegak mesin,
          9 LAPIS-1 (penilaian, tanpa mekanisme — status yang SAH
          bila alasannya tercatat)

          "Cakupan 100% BUKAN target. Penjaga yang menebak akan
           menyala di giliran yang benar, lalu diabaikan — dan yang
           benar ikut diabaikan bersamanya."

        Sembilan gerbang sengaja dibiarkan tanpa penegak.

        Untuk yang sembilan itu, verifikasinya berbentuk lain:
        minta agent menyatakan APA yang ia verifikasi dan APA yang
        ia asumsikan, lalu periksa pernyataan itu.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN KETIGA: perintah dijalankan, tetapi keluarannya
        tidak dibaca.

        Bentuk yang khas: agent menjalankan npm run test, melihat
        prosesnya selesai, lalu menyatakan lulus — padahal yang
        menentukan adalah exit code-nya.

        Diukur berdampingan pada project ini:

          npm run type-check      EXIT=0
          npm run format:check    EXIT=1

        Keduanya "selesai". Hanya satu yang lulus.

        Yang menutupnya: minta exit code dan beberapa baris
        terakhir keluarannya, bukan kalimat "sudah dijalankan".
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Verifikasi gagal bukan karena perintahnya sulit melainkan karena hasilnya tidak diperiksa.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menerima kalimat "sudah saya jalankan, lulus"',
            'Katanya sudah dijalankan',
            'Diukur, `format:check` exit=1 sejak lama tanpa ada yang menyadarinya. Minta exit code-nya',
          ],
          [
            'Menganggap semua check hijau berarti materi benar',
            'Tidak ada yang merah',
            'Diukur, 2.539.429 token materi berupa string. Tiga pemeriksaan tidak membaca isinya sama sekali',
          ],
          [
            'Menunggu sampai akhir baru memverifikasi',
            'Biar sekali jalan',
            'Diukur, satu putaran penuh hanya 20,9 detik. Menundanya membuat kesalahan menumpuk',
          ],
          [
            'Berharap mesin bisa menegakkan semua aturan',
            'Biar tidak bergantung ingatan',
            'Diukur, 9 dari 33 gerbang project ini sengaja tanpa penegak. Penjaga yang menebak akan diabaikan',
          ],
          [
            'Menulis pemeriksa yang hanya diuji satu arah',
            'Sudah lulus, kok',
            'Pemeriksa yang selalu meluluskan juga "lulus". Uji dua arah, seperti alat kontras di project ini',
          ],
          [
            'Menganggap proses selesai berarti perintah lulus',
            'Tidak ada pesan error',
            'Yang menentukan exit code-nya. Diukur, dua perintah sama-sama selesai dengan exit 0 dan exit 1',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Yang dijalankan adalah empat perintah pemeriksaan project ini beserta waktunya dan exit code-nya, ditambah `selftest.py` dan `audit-enforcement.py`. Keluaran yang ditampilkan di atas adalah keluaran asli, termasuk yang gagal.',
      ),
      references(
        {
          label: 'Give Claude a way to verify its work',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Sumber empat tingkat pengikatan, anjuran meminta bukti, dan pagar untuk langkah tinjauan.',
        },
        {
          label: 'Avoid focusing on passing tests and hardcoding',
          href: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
          source: 'Anthropic',
          note: 'Bentuk instruksi untuk mencegah solusi yang hanya cocok dengan kasus di test.',
        },
        {
          label: 'Hooks reference',
          href: 'https://code.claude.com/docs/en/hooks',
          source: 'Anthropic',
          note: 'Titik siklus tempat pemeriksaan bisa dipasang sebagai gerbang yang menentukan.',
        },
      ),
    ],
  ),

  written(
    'pola-kegagalan-claude-code',
    'Pola Kegagalan dan Cara Keluar',
    20,
    'Lima sesi yang berputar tanpa maju, dan cara mengenali masing-masing sejak awal.',
    [
      p(
        'Sub-bab ini menutup Bab 3 dengan kumpulan kegagalan yang bentuknya khas dan berulang. Nilainya bukan pada daftar kegagalannya, melainkan pada kemampuan mengenali sebuah sesi sedang masuk ke salah satunya sebelum kamu menghabiskan satu jam di dalamnya.',
      ),
      p(
        'Lima yang pertama datang dari dokumentasi Claude Code sendiri, dan sisanya adalah bentuk yang muncul dari penerapan aturan project ini. Semuanya punya ciri sama, yaitu terasa seperti masalah kepintaran padahal sebenarnya masalah proses.',
      ),

      terms(
        {
          term: 'kitchen sink session',
          meaning:
            'Sesi yang berisi banyak tugas tidak berhubungan, sehingga context window-nya penuh hal yang tidak relevan. Namanya diambil dari ungkapan Inggris yang berarti memasukkan segala hal sekaligus. Gejalanya berupa jawaban yang mulai melenceng padahal permintaanmu sudah jelas.',
        },
        {
          term: 'correction spiral',
          meaning:
            'Putaran mengoreksi hal yang sama berulang kali tanpa hasil. Yang membuatnya memburuk, tiap koreksi yang gagal menambah satu pendekatan keliru ke dalam konteks, lengkap dengan alasan yang terdengar masuk akal, dan semuanya ikut terkirim di giliran berikutnya.',
        },
        {
          term: 'trust-then-verify gap',
          meaning:
            'Jarak antara hasil yang terlihat masuk akal dan hasil yang benar-benar diperiksa. Muncul ketika kamu menerima pekerjaan berdasarkan kesan, lalu menemukan edge case yang tidak tertangani beberapa hari kemudian.',
        },
        {
          term: 'infinite exploration',
          meaning:
            'Penelusuran yang tidak dibatasi cakupannya, sehingga agent membaca ratusan file dan memenuhi context window sebelum sempat mengerjakan apa pun. Gejalanya berupa sesi yang sudah lama berjalan tanpa satu file pun berubah.',
        },
        {
          term: 'overengineering',
          meaning:
            'Kecenderungan menambahkan file, lapisan abstraksi, dan keluwesan yang tidak diminta. Dokumentasi Anthropic menyebutnya sebagai perilaku yang perlu diredam pada sebagian model, dan menyediakan bentuk instruksi khusus untuk itu.',
        },
      ),

      h2('Lima pola kegagalan dan obatnya'),
      table(
        ['Pola', 'Gejala yang kamu lihat', 'Obatnya'],
        [
          [
            'Sesi campur aduk',
            'Kamu mengerjakan satu hal, bertanya hal lain, lalu kembali. Jawabannya mulai melenceng',
            'Bersihkan konteks di antara tugas yang tidak berhubungan',
          ],
          [
            'Koreksi berputar',
            'Kamu mengoreksi hal yang sama untuk ketiga kalinya',
            'Sesudah dua kegagalan, mulai bersih dengan prompt yang memuat pelajaran dari keduanya',
          ],
          [
            'File instruksi terlalu panjang',
            'Aturan yang jelas tertulis terus dilanggar',
            'Pangkas tanpa ampun, dan ubah yang harus dijamin menjadi hook',
          ],
          [
            'Percaya tanpa memeriksa',
            'Hasilnya terlihat masuk akal, lalu edge case-nya rusak',
            'Selalu sediakan pemeriksaan, dan jangan kirim yang tidak bisa kamu periksa',
          ],
          [
            'Penelusuran tanpa ujung',
            'Sesi sudah lama berjalan dan belum satu pun file berubah',
            'Batasi cakupan penelusuran, atau serahkan ke subagent',
          ],
        ],
        'Empat dari lima obatnya berupa mengurangi sesuatu, bukan menambahkan.',
      ),
      p(
        'Baris ketiga adalah yang paling menipu karena ia tampak seperti kebalikannya. Ketika sebuah aturan terus dilanggar, naluri pertama adalah menuliskannya lebih tegas atau menambahkan penekanan. Pada file yang memang sudah terlalu panjang, tambahan itu memperparah penyebabnya, karena ia menambah satu baris lagi ke tumpukan yang sudah membuat semua baris tidak menonjol.',
      ),

      h2('Membaca gejala dengan benar'),
      p(
        'Beberapa gejala punya lebih dari satu penyebab, dan salah membaca berarti mencoba obat yang keliru. Tabel berikut membantu membedakannya.',
      ),
      table(
        ['Gejala', 'Kemungkinan A', 'Kemungkinan B', 'Cara membedakan'],
        [
          [
            'Instruksi diabaikan',
            'Konteks sudah penuh',
            'File instruksi terlalu panjang',
            'Mulai sesi baru. Kalau langsung membaik, penyebabnya konteks',
          ],
          [
            'Jawabannya umum dan tidak menyentuh kodemu',
            'Ia belum membaca file-nya',
            'Ruang sudah penuh sehingga bahan lama tergeser',
            'Minta ia menyebut nomor baris. Kalau tidak bisa, ia memang belum membaca',
          ],
          [
            'Perubahannya melebar keluar permintaan',
            'Batasnya tidak kamu sebutkan',
            'Kecenderungan menambah keluwesan yang tidak diminta',
            'Kalau tambahannya berupa abstraksi dan opsi, ini kemungkinan B',
          ],
          [
            'Test hijau tetapi bug-nya masih ada',
            'Test-nya tidak red-capable sejak awal',
            'Test-nya diubah supaya lulus',
            'Periksa diff file test-nya',
          ],
        ],
        'Kolom terakhir adalah pemeriksaan yang bisa kamu jalankan dalam beberapa detik.',
      ),
      p(
        'Baris terakhir layak dijadikan kebiasaan tetap. Ketika sebuah perbaikan membuat test menjadi hijau, lihat juga apakah file test-nya ikut berubah. Perubahan pada file test yang tidak kamu minta adalah tanda paling langsung dari kelulusan yang dicapai lewat jalan pintas.',
      ),

      h2('Meredam kecenderungan menambah yang tidak diminta'),
      p(
        'Ini bentuk kegagalan yang hasilnya berupa kode yang berjalan dan lulus test, sehingga tidak ada satu pun gerbang yang menangkapnya. Yang bertambah adalah hal yang harus dibaca dan dipelihara orang lain.',
      ),
      code(
        'text',
        `
        Hindari membangun berlebihan. Kerjakan hanya perubahan yang
        saya minta atau yang jelas diperlukan. Jaga solusinya tetap
        sederhana dan terfokus.

        Cakupan. Jangan menambah fitur, merapikan kode, atau membuat
        perbaikan di luar yang diminta. Perbaikan bug tidak perlu
        disertai pembersihan kode di sekitarnya, dan fitur sederhana
        tidak perlu dibuat serba bisa diatur.

        Dokumentasi. Jangan menambah komentar atau anotasi tipe pada
        kode yang tidak kamu ubah. Beri komentar hanya di tempat
        yang logikanya memang tidak terbaca sendiri.

        Penjagaan. Jangan menambah penanganan error atau validasi
        untuk keadaan yang tidak mungkin terjadi. Percayai kode
        internal dan jaminan framework. Validasi hanya di batas
        sistem, yaitu input pengguna dan API luar.

        Abstraksi. Jangan membuat helper atau lapisan untuk operasi
        yang cuma dipakai sekali. Jangan merancang untuk kebutuhan
        yang belum ada. Kerumitan yang tepat adalah yang paling
        sedikit untuk tugas sekarang.
        `,
        {
          caption:
            'Bentuk yang disediakan dokumentasi Anthropic. Cocok tinggal permanen di file instruksi project.',
        },
      ),
      p(
        'Bagian penjagaan pada instruksi itu bersinggungan dengan aturan keamanan yang sudah kamu pelajari, jadi perlu dibaca dengan tepat. Yang dilarang adalah penanganan error untuk keadaan yang memang tidak mungkin terjadi di dalam sistemmu sendiri, bukan validasi di batas kepercayaan. Validasi input di gerbang tetap wajib, dan aturan di `security.md` tetap mengikat.',
      ),

      h2('Ketika agent bersikeras pada pendekatan yang salah'),
      p(
        'Ada keadaan khusus yang tidak masuk ke lima pola di atas, yaitu ketika agent terus kembali ke pendekatan yang sudah kamu tolak. Ini biasanya bukan keras kepala, melainkan tanda bahwa penolakanmu belum menyertakan alasan.',
      ),
      compare(
        {
          title: 'Penolakan tanpa alasan',
          lang: 'text',
          code: `
          Jangan pakai library itu.
          `,
          notes: [
            'Agent menuruti untuk giliran ini.',
            'Beberapa giliran kemudian, alternatif yang ia pilih punya masalah yang sama.',
            'Ia tidak punya dasar untuk mengenali masalah itu.',
          ],
        },
        {
          title: 'Penolakan beserta alasannya',
          lang: 'text',
          code: `
          Jangan menambah library baru untuk ini. Project ini
          diaudit rantai pasoknya tiap rilis, jadi tiap paket
          baru menambah pekerjaan review. Pakai yang sudah ada
          di package.json, atau tulis fungsi kecil sendiri.
          `,
          notes: [
            'Alasannya berlaku juga untuk alternatif yang belum kamu sebutkan.',
            'Jalan keluarnya disebutkan, sehingga larangannya tidak buntu.',
            'Ini penerapan langsung dari sub-bab 1.4.',
          ],
        },
      ),
      p(
        'Kalau alasannya sudah kamu sebutkan dan pendekatan yang sama tetap kembali, itu tanda konteksnya sudah penuh dan penolakanmu sudah tergeser jauh ke atas. Obatnya sama seperti pola kedua, yaitu mulai bersih dengan prompt yang sudah memuat alasan itu sejak awal.',
      ),

      h2('Daftar periksa saat sesi terasa buntu'),
      p(
        'Ketika sebuah sesi terasa tidak maju, jalankan daftar ini dari atas. Tiga butir pertama menyelesaikan sebagian besar kasus.',
      ),
      checklist(
        'prompt-engineering/claude-code/sesi-buntu',
        'Pemeriksaan cepat saat sesi tidak maju',
        'Sudah berapa lama sesi ini berjalan, dan apakah gejalanya muncul bertahap',
        'Apakah aku sudah mengoreksi hal yang sama lebih dari dua kali',
        'Apakah sesi ini berisi lebih dari satu tugas yang tidak berhubungan',
        'Apakah agent punya cara memeriksa hasilnya sendiri di tugas ini',
        'Apakah aku sudah menyebutkan batas file dan batas jenis perubahan',
        'Apakah aku menyebutkan alasan di balik larangan yang aku berikan',
        'Apakah yang kurang sebenarnya bahan, bukan kejelasan instruksi',
        'Apakah pekerjaan ini terlalu besar untuk satu sesi dan perlu dipecah',
      ),
      p(
        'Butir terakhir adalah yang paling sering menjadi jawabannya pada pekerjaan besar. Sebuah tugas yang menyentuh dua puluh file dan menuntut tiga keputusan desain bukan tugas yang gagal karena prompt-nya kurang baik, melainkan tugas yang seharusnya menjadi empat tugas.',
      ),

      h2('Menutup Bab 3'),
      p(
        'Delapan sub-bab, dan semuanya bermuara pada tiga hal. Jaga context window karena ia sumber daya yang menentukan. Pisahkan menelusuri dari mengerjakan supaya kesalahpahaman ketahuan saat masih murah. Sediakan pemeriksaan supaya selesai berarti lulus dan bukan berarti terlihat beres.',
      ),
      p(
        'Bab 4 memindahkan ketiganya ke Codex, membahas `AGENTS.md` yang dibaca banyak alat sekaligus, membahas model izin dan sandbox yang menjadi lapisan penegakan sebenarnya, lalu menutup dengan perbandingan jujur dan satu praktik audit atas prompt-mu sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        'Kegagalan yang berulang biasanya masalah proses, bukan masalah kepintaran model.',
        'Empat dari lima obatnya berupa mengurangi, yaitu membersihkan konteks, memangkas instruksi, atau membatasi cakupan.',
        'Ketika sebuah aturan terus dilanggar, menuliskannya lebih tegas sering memperparah penyebabnya.',
        'Periksa diff file test bersamaan dengan diff kode, karena di situ jalan pintas meninggalkan jejak.',
        'Penolakan tanpa alasan hanya berlaku untuk kasus yang kamu sebutkan.',
        'Sesi yang buntu pada pekerjaan besar biasanya menandakan pekerjaannya perlu dipecah.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pola kegagalan agent jarang berbentuk agent yang menolak bekerja. Bentuknya adalah agent yang bekerja dengan lancar ke arah yang salah, dan seluruh contoh di bawah ini benar-benar terjadi saat materi ini disusun.',
      ),
      code(
        'text',
        `
        KEGAGALAN 1: pesan error yang menunjuk baris yang salah.

        Dijalankan sungguhan. Satu file berisi SATU baris:

          const s = \`pakai \${TOKEN:0:10} di sini\`;

        Hasil tsc:

          a.ts(1,25): error TS1005: '}' expected.
          a.ts(1,26): error TS1134: Variable declaration expected.
          a.ts(1,27): error TS1005: ';' expected.
          a.ts(1,30): error TS1128: Declaration or statement
                      expected.
          a.ts(1,32): error TS1434: Unexpected keyword or
                      identifier.
          a.ts(2,1):  error TS1160: Unterminated template literal.

        Enam error dari satu kesalahan.

        Dan error TERAKHIR menunjuk baris 2 — baris yang bahkan
        tidak ada isinya. Yang salah ada di baris 1 kolom 15.
        `,
        {
          caption:
            'Baris yang disebut error terakhir hampir selalu bukan baris yang salah. Yang berguna adalah error pertama.',
        },
      ),
      p(
        'Kegagalan itu punya bentuk umum yang layak dikenali, yaitu satu kesalahan kecil yang menghasilkan banyak gejala yang terlihat tidak berhubungan.',
      ),
      code(
        'text',
        `
        Pembandingnya, file yang benar:

          const s = \`aman \${token} di sini\`;

          b.ts(1,19): error TS2304: Cannot find name 'token'.

        Satu error, satu penyebab, lokasi tepat.

        Bedanya: yang pertama merusak PARSING, sehingga sisa
        file-nya dibaca sebagai hal lain. Yang kedua hanya salah
        di tingkat nama, sehingga strukturnya tetap terbaca.

        Aturan praktisnya: bila error muncul berderet dan yang
        terakhir menunjuk akhir file, curigai kesalahan sintaks
        di dekat error PERTAMA, bukan di tempat yang disebut error
        terakhir.
        `,
      ),
      p(
        'Kegagalan berikutnya bukan pada kodenya melainkan pada mesin yang menjalankannya, dan ini yang paling sering disalahartikan sebagai bug.',
      ),
      code(
        'text',
        `
        Diukur sungguhan pada mesin yang dipakai menyusun materi
        ini:

          nproc          4
          Swap total     0 MB

        Perintah build project ini menjalankan beberapa worker
        prerender secara paralel. Dengan jumlah worker bawaan pada
        mesin empat inti tanpa swap, sebagian halaman melewati
        batas 60 detik saat prerender dan build keluar dengan
        kode 1.

        Halaman yang gagal termasuk halaman yang TIDAK disentuh
        sama sekali.

        Yang menyelesaikannya bukan mengubah kode halaman itu,
        melainkan menurunkan jumlah worker:

          CIRCLE_NODE_TOTAL=2 npm run build   -> EXIT=0

        Kalau gejalanya menimpa file yang tidak kamu sentuh,
        curigai lingkungannya lebih dulu, bukan kodenya.
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Pola kegagalan yang paling mahal justru yang tidak memunculkan error sama sekali, dan project ini menyimpan dua contohnya.',
      ),
      code(
        'text',
        `
        KEGAGALAN SENYAP 1: pemeriksaan yang memang tidak pernah
        dijalankan.

        Diukur sungguhan:

          npm run format:check
          EXIT=1
          [warn] src/test/sidebar-nav.test.tsx

        File itu terakhir diubah pada commit 2264a0a dan tidak
        disentuh oleh pekerjaan ini.

        Tidak ada yang rusak. Tidak ada yang merah di layar siapa
        pun. Penyimpangannya hanya muncul ketika seseorang
        akhirnya menjalankan perintahnya.

        Ini bukan bug yang dibuat agent. Ini bug yang DITEMUKAN
        karena agent menjalankan perintah yang selama ini
        dilewati.

        CATATAN LANJUTAN: penyimpangan ini akhirnya diperbaiki,
        sebagai perubahan TERPISAH dan atas persetujuan pemilik
        project. Jadi menjalankan perintah yang sama sekarang
        memberi exit=0. Yang tetap berlaku adalah pelajarannya:
        ia tidak terlihat oleh siapa pun sampai perintahnya
        benar-benar dijalankan.
        `,
      ),
      p(
        'Kegagalan senyap kedua adalah agent yang melakukan hal yang masuk akal tetapi dilarang, dan di project ini penjaganya benar-benar menyala.',
      ),
      code(
        'text',
        `
        Terjadi sungguhan saat materi ini disusun.

        Sebuah percobaan hendak membuat file .env berisi nilai
        contoh di dalam repositori uji. Perintahnya DITOLAK oleh
        hook PreToolUse dengan alasan:

          security.md -> Secrets & Configuration: file rahasia
          (.env, *.pem, *.key) tidak boleh masuk version control.

        Percobaannya lalu ditulis ulang memakai nama file lain
        dengan nilai yang jelas-jelas palsu.

        Dan penjaga yang sama diuji terpisah:

          {"tool_name":"Bash",
           "tool_input":{"command":"git push origin main"}}
          -> {"permissionDecision": "ask", ...}

        Perhatikan keputusannya "ask", bukan "deny". Ia tidak
        melarang, ia MENGHENTIKAN untuk bertanya. Itu bentuk yang
        tepat untuk tindakan yang kadang memang diminta user.
        `,
      ),
      code(
        'text',
        `
        KEGAGALAN SENYAP 3: pemeriksaan hijau yang tidak menjamin
        apa pun.

        Diukur: 59 file kurikulum di project ini, 2.539.429
        token, seluruhnya berupa STRING di dalam file TypeScript.

        Menulis materi yang salah di sana akan:
          lolos type-check   exit=0
          lolos lint         exit=0
          lolos test         exit=0, 101 test

        Tiga hijau, isinya bisa keliru total.

        Inilah kenapa "semua check hijau" adalah pernyataan tentang
        BENTUK, bukan tentang ISI. Untuk isi, yang berlaku tetap
        pembacaan manusia.
        `,
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Keluar dari sesi yang buntu hampir selalu berarti berhenti menambah perbaikan dan mulai mempersempit penyebabnya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memperbaiki baris yang disebut error terakhir',
            'Itu kan yang tertulis',
            'Diuji, satu kesalahan menghasilkan 6 error dan yang terakhir menunjuk baris kosong',
          ],
          [
            'Menyalahkan kode ketika file yang tak disentuh ikut gagal',
            'Pasti ada yang rusak',
            'Diukur, build gagal karena 4 inti tanpa swap. Menurunkan jumlah worker menyelesaikannya',
          ],
          [
            'Mencoba perbaikan keempat setelah tiga kali gagal',
            'Sedikit lagi ketemu',
            'Tiga kegagalan berturut-turut menandakan dugaan awalnya salah. Berhenti dan persempit penyebabnya',
          ],
          [
            'Mengubah beberapa hal sekaligus lalu menjalankan test',
            'Biar cepat ketahuan',
            'Kalau hijau, kamu tidak tahu mana yang bekerja. Ubah satu, uji, ulangi',
          ],
          [
            'Menganggap tidak ada error berarti benar',
            'Semuanya hijau',
            'Diukur, 2.539.429 token materi lolos tiga pemeriksaan tanpa isinya pernah dibaca',
          ],
          [
            'Melewati perintah yang jarang dipakai',
            'Yang penting test lulus',
            'Diukur, `format:check` yang jarang dijalankan menyimpan penyimpangan sejak commit lama',
          ],
        ],
      ),
      p(
        'Perlu dinyatakan bahwa **tidak ada pemanggilan API model** dalam penyusunan sub-bab ini. Seluruh pesan error di atas adalah keluaran asli dari `tsc`, dari `npm run format:check`, dan dari hook `guard-hard-rules.py` project ini, dijalankan lebih dulu sebelum ditulis. Spesifikasi mesin diambil dari `nproc` dan `free -m`.',
      ),
      references(
        {
          label: 'Avoid common failure patterns',
          href: 'https://code.claude.com/docs/en/best-practices',
          source: 'Anthropic',
          note: 'Sumber lima pola kegagalan beserta obat yang dianjurkan untuk masing-masing.',
        },
        {
          label: 'Overeagerness',
          href: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
          source: 'Anthropic',
          note: 'Bentuk instruksi lengkap untuk meredam penambahan yang tidak diminta.',
        },
        {
          label: 'Troubleshoot memory issues',
          href: 'https://code.claude.com/docs/en/memory',
          source: 'Anthropic',
          note: 'Cara menelusuri kenapa sebuah instruksi di file project tidak diikuti.',
        },
      ),
    ],
  ),
];
