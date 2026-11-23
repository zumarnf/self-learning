import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Mahir — Chapter 6, five lessons.
 *
 * Performance and concurrency: measuring with perf_counter, timeit, and cProfile before changing
 * anything, threads for waiting work, processes and interpreters for CPU work, asyncio, and
 * TaskGroup with ExceptionGroup, except*, and pytest.RaisesGroup.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Waiting work uses fixed
 * time.sleep and asyncio.sleep, printed with one decimal and checked exactly. CPU work depends on
 * the machine, so its durations are printed with two decimals and masked by the runner, together
 * with the numbers of timeit and cProfile, while every conclusion the prose draws from them is
 * printed by the program as a boolean that is checked.
 */
export const lessons: LessonDraft[] = [
  written(
    'mengukur-performa',
    'Mengukur Performa',
    12,
    'Mengukur sebelum mempercepat dengan time.perf_counter, membandingkan potongan kode dengan python -m timeit dan timeit.repeat, menemukan bagian yang lambat dengan cProfile dan pstats, membaca kolom ncalls, tottime, dan cumtime, serta melihat bagaimana waktu tumbuh saat data bertambah.',
    [
      p(
        'Rekap bulanan semua cabang Kopi Pagi kini memuat ribuan transaksi, dan Bu Rina mengeluh menunggu terlalu lama. Dimas sudah membaca judul Bab 6 dan tergoda langsung memakai thread. Tetapi ia belum tahu bagian mana yang lambat. Bisa jadi membaca file, bisa jadi menghitung, bisa jadi satu fungsi kecil yang dipanggil ribuan kali.',
      ),
      p(
        'Sub-bab ini membuka Bab 6 dengan kebiasaan yang mendahului semua teknik percepatan, yaitu mengukur dulu. Standard library punya tiga alat untuk itu. `time.perf_counter` mengukur satu langkah, `timeit` membandingkan potongan kode kecil, dan `cProfile` menunjuk fungsi yang menghabiskan waktu. Ketiganya dipakai pada satu masalah nyata, mencari id transaksi ganda.',
      ),

      terms(
        {
          term: 'benchmark',
          meaning:
            'Pengukuran waktu yang sengaja diulang dalam kondisi yang sama, supaya dua cara bisa dibandingkan dengan adil.',
        },
        {
          term: 'profiling',
          meaning:
            'Mencatat berapa kali dan berapa lama setiap fungsi berjalan selama program dijalankan. Dokumentasi Python menyebut hasilnya profile, kumpulan statistik yang dibaca dengan modul `pstats`.',
        },
        {
          term: 'bottleneck',
          meaning:
            'Bagian program yang menghabiskan sebagian besar waktu. Mempercepat bagian lain hampir tidak berpengaruh selama bottleneck-nya masih ada.',
        },
        {
          term: '`tottime` dan `cumtime`',
          meaning:
            'Dua kolom laporan cProfile. `tottime` adalah waktu di dalam fungsi itu sendiri, tanpa fungsi yang dipanggilnya, dan `cumtime` termasuk semua fungsi yang dipanggilnya.',
        },
      ),

      h2('1. Ukur seluruh langkah dulu'),
      code(
        'python',
        `
        """Cari id transaksi ganda di rekap bulanan semua cabang."""


        def buat_id(banyak: int) -> list[str]:
            """Id transaksi buatan, 50 di antaranya muncul dua kali."""
            return [f"T{i % (banyak - 50):05d}" for i in range(banyak)]


        def cari_ganda(ids: list[str]) -> list[str]:
            sudah: list[str] = []
            ganda: list[str] = []
            for i in ids:
                if i in sudah:
                    ganda.append(i)
                else:
                    sudah.append(i)
            return ganda
        `,
        { filename: 'ganda.py' },
      ),
      code(
        'python',
        `
        import time

        from ganda import buat_id, cari_ganda

        ids = buat_id(5_000)
        mulai = time.perf_counter()
        hasil = cari_ganda(ids)
        durasi = time.perf_counter() - mulai
        print(f"{len(hasil)} id ganda dari {len(ids)} transaksi")
        print(f"cari_ganda selesai dalam {durasi:.2f} detik")
        `,
        { filename: 'rekap.py' },
      ),
      code(
        'text',
        `
        $ python3 rekap.py
        50 id ganda dari 5000 transaksi
        cari_ganda selesai dalam 0.12 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`buat_id` membuat id transaksi buatan yang selalu sama, dengan 50 id yang muncul dua kali, sehingga hasilnya bisa diulang. `cari_ganda` mencatat id yang sudah terlihat di sebuah list, cara yang terasa paling alami bagi pemula. Pengukurnya `time.perf_counter`, jam yang sama dengan decorator `ukur_waktu` di sub-bab 2.1.',
      ),
      callout(
        'info',
        'Angka waktu di bab ini',
        'Waktu kerja yang memakai CPU bergantung pada komputer, sehingga angkamu akan berbeda. Materi ini mencetaknya dengan dua angka di belakang titik, dan angka yang disebut di prosa adalah hasil komputer tempat materi direkam. Setiap kesimpulan yang ditarik dari angka itu dicetak program sebagai `True` atau `False`, dan bagian itu selalu sama di komputer mana pun yang wajar.',
      ),
      p(
        '0,12 detik untuk 5.000 transaksi belum terasa. Masalahnya, satu angka ini belum menjelaskan kenapa, dan belum memberi tahu apakah cara lain lebih cepat.',
      ),

      h2('2. Membandingkan dengan timeit'),
      code(
        'text',
        `
        $ python3 -m timeit -s "ids = list(range(10_000))" "9_999 in ids"
        5000 loops, best of 5: 87.7 usec per loop
        $ python3 -m timeit -s "ids = set(range(10_000))" "9_999 in ids"
        10000000 loops, best of 5: 28.1 nsec per loop
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`python -m timeit` mengukur satu pernyataan yang sangat pendek. Opsi `-s` adalah setup, kode yang dijalankan sekali sebelum pengukuran, di sini membuat daftar 10.000 angka. Pernyataan sesudahnya, `9_999 in ids`, dijalankan berulang kali. Dokumentasi `timeit` menyebut jumlah ulangannya dipilih sendiri, dinaikkan 1, 2, 5, 10, 20, 50, dan seterusnya sampai total waktunya minimal 0,2 detik, lalu seluruh pengukuran itu diulang lima kali dan yang ditampilkan adalah hasil terbaiknya, best of 5.',
      ),
      p(
        'Satuannya penting. usec adalah mikrodetik, sepersejuta detik, dan nsec adalah nanodetik, seperseribu mikrodetik. Di komputer tempat materi ini direkam, mencari angka terakhir di list butuh 87,7 mikrodetik, sedangkan di set 28,1 nanodetik, sekitar tiga ribu kali lebih cepat. List memeriksa isinya satu per satu dari depan, sehingga angka terakhir adalah kasus terburuk. Set dibuat untuk pertanyaan seperti ini, dan tutorial resmi menyebut uji keanggotaan sebagai kegunaan pertamanya.',
      ),
      p(
        'Dokumentasi yang sama menjelaskan kenapa yang dipakai adalah hasil terbaik, bukan rata-rata. Program lain di komputer yang sama bisa memperlambat sebagian pengukuran, dan hasil terbaik adalah yang paling sedikit terganggu.',
      ),

      h2('3. Menemukan letaknya dengan cProfile'),
      code(
        'python',
        `
        import cProfile
        import pstats

        from ganda import buat_id, cari_ganda


        def main() -> None:
            ids = buat_id(5_000)
            print(len(cari_ganda(ids)), "id ganda")


        with cProfile.Profile() as profil:
            main()
        pstats.Stats(profil).sort_stats("cumulative").print_stats(2)
        `,
        { filename: 'profil.py' },
      ),
      code(
        'text',
        `
        $ python3 profil.py
        50 id ganda
                 5007 function calls in 0.130 seconds

           Ordered by: cumulative time
           List reduced from 8 to 2 due to restriction <2>

           ncalls  tottime  percall  cumtime  percall filename:lineno(function)
                1    0.000    0.000    0.130    0.130 /home/dimas/belajar-python/profil.py:7(main)
                1    0.128    0.128    0.129    0.129 /home/dimas/belajar-python/ganda.py:9(cari_ganda)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`cProfile.Profile` dipakai sebagai context manager, bentuk yang menurut dokumentasinya tersedia sejak Python 3.8. Semua yang dipanggil di dalam blok `with` dicatat. `pstats.Stats` membaca catatan itu, `sort_stats("cumulative")` mengurutkannya dari `cumtime` terbesar, dan `print_stats(2)` hanya mencetak dua baris teratas dari delapan fungsi yang tercatat.',
      ),
      table(
        ['Kolom', 'Artinya menurut dokumentasi'],
        [
          ['`ncalls`', 'Berapa kali fungsi dipanggil'],
          ['`tottime`', 'Waktu di dalam fungsi itu sendiri, tanpa fungsi yang dipanggilnya'],
          ['`percall` pertama', '`tottime` dibagi `ncalls`'],
          ['`cumtime`', 'Waktu fungsi itu ditambah semua fungsi yang dipanggilnya'],
          ['`percall` kedua', '`cumtime` dibagi jumlah panggilan yang bukan rekursi'],
        ],
      ),
      p(
        'Baris `main` punya `tottime` hampir nol tetapi `cumtime` 0,130 detik, karena ia sendiri hampir tidak bekerja dan waktunya habis di fungsi yang dipanggilnya. Baris `cari_ganda` punya `tottime` 0,128 detik, hampir seluruh waktu program. Pemeriksaan `i in sudah` tidak muncul sebagai baris sendiri karena ia bukan panggilan fungsi, sehingga waktunya terhitung di `tottime` milik `cari_ganda`. Bottleneck-nya jelas, dan itu bukan membaca file atau mencetak.',
      ),
      p(
        'Dokumentasi profiler memberi satu peringatan. cProfile dibuat untuk melihat di mana waktu habis, bukan untuk benchmark, karena pencatatannya sendiri memperlambat kode Python. Untuk angka yang akurat, pakai `timeit`.',
      ),

      h2('4. Memperbaiki lalu mengukur ulang'),
      code(
        'text',
        `
        $ mv ganda.py ganda_lama.py
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'python',
        `
        """Cari id transaksi ganda di rekap bulanan semua cabang."""


        def buat_id(banyak: int) -> list[str]:
            """Id transaksi buatan, 50 di antaranya muncul dua kali."""
            return [f"T{i % (banyak - 50):05d}" for i in range(banyak)]


        def cari_ganda(ids: list[str]) -> list[str]:
            sudah: set[str] = set()
            ganda: list[str] = []
            for i in ids:
                if i in sudah:
                    ganda.append(i)
                else:
                    sudah.add(i)
            return ganda
        `,
        { filename: 'ganda.py' },
      ),
      p(
        'Versi lama disimpan sebagai `ganda_lama.py` untuk pembanding, dan `ganda.py` yang baru hanya berbeda di dua baris, `set()` sebagai pengganti list dan `add` sebagai pengganti `append`. Hasilnya harus sama persis. Mempercepat program yang hasilnya berubah bukan perbaikan.',
      ),
      code(
        'python',
        `
        import timeit

        import ganda
        import ganda_lama

        ids = ganda.buat_id(5_000)
        assert ganda.cari_ganda(ids) == ganda_lama.cari_ganda(ids)
        lama = min(timeit.repeat(lambda: ganda_lama.cari_ganda(ids), number=3, repeat=3))
        baru = min(timeit.repeat(lambda: ganda.cari_ganda(ids), number=3, repeat=3))
        print(f"list {lama:.2f} detik untuk 3 kali")
        print(f"set  {baru:.2f} detik untuk 3 kali")
        print("set lebih dari 10 kali lebih cepat:", lama > 10 * baru)
        `,
        { filename: 'banding.py' },
      ),
      code(
        'text',
        `
        $ python3 banding.py
        list 0.38 detik untuk 3 kali
        set  0.00 detik untuk 3 kali
        set lebih dari 10 kali lebih cepat: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`assert` memastikan kedua versi menemukan id ganda yang sama sebelum apa pun diukur. `timeit.repeat` menjalankan fungsi tanpa argumen sebanyak `number` kali, mengulang pengukuran itu `repeat` kali, dan mengembalikan list berisi waktunya. `min` mengambil yang terbaik, alasan yang sama dengan best of 5 tadi. Versi set kurang dari satu perseratus detik untuk tiga kali jalan, dan kesimpulannya dicetak sebagai `True`.',
      ),
      code(
        'text',
        `
        $ python3 rekap.py
        50 id ganda dari 5000 transaksi
        cari_ganda selesai dalam 0.00 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),

      h2('Coba sendiri'),
      p(
        'Opsi `-n` menentukan jumlah ulangan sendiri, dan `-r` menentukan berapa kali pengukuran diulang. Tebak bentuk baris keluarannya sebelum melihat jawabannya.',
      ),
      code(
        'text',
        `
        $ python3 -m timeit -n 1000 -r 3 "sum(range(100))"
        1000 loops, best of 3: 692 nsec per loop
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Jumlah loop kini tepat 1000 karena ditentukan `-n`, dan best of 3 mengikuti `-r`. Angka waktunya tetap milik komputer masing-masing.',
      ),

      h2('Rangkuman'),
      ul(
        'Ukur sebelum mempercepat, karena bagian yang terasa lambat belum tentu bagian yang lambat.',
        '`python -m timeit` membandingkan potongan kode pendek, dengan `-s` untuk setup dan hasil terbaik dari beberapa pengulangan.',
        '`cProfile.Profile` sebagai context manager dan `pstats.Stats` menunjuk fungsi yang menghabiskan waktu lewat kolom `tottime` dan `cumtime`.',
        'Setelah memperbaiki, pastikan hasilnya sama lalu ukur ulang dengan `timeit.repeat` dan `min`.',
        'Uji keanggotaan di list makin lambat seiring isinya bertambah, sedangkan set dibuat untuk pertanyaan itu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kenapa `cari_ganda` versi list terasa cepat saat Dimas mengujinya dengan data seratus transaksi, lalu lambat di rekap bulanan? Ia mengukur versi lama dengan tiga ukuran data.',
      ),
      code(
        'python',
        `
        import timeit

        from ganda_lama import buat_id, cari_ganda

        waktu = {}
        for banyak in [2_000, 4_000, 8_000]:
            ids = buat_id(banyak)
            waktu[banyak] = min(timeit.repeat(lambda: cari_ganda(ids), number=1, repeat=3))
            print(f"{banyak:>5} transaksi  {waktu[banyak]:.2f} detik")
        print("dua kali data, lebih dari tiga kali waktu:", waktu[8_000] > 3 * waktu[4_000])
        `,
        { filename: 'tumbuh.py' },
      ),
      code(
        'text',
        `
        $ python3 tumbuh.py
         2000 transaksi  0.02 detik
         4000 transaksi  0.08 detik
         8000 transaksi  0.34 detik
        dua kali data, lebih dari tiga kali waktu: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap kali data menjadi dua kali lipat, waktunya menjadi kira-kira empat kali lipat. Di komputer perekaman, 0,08 detik untuk 4.000 transaksi menjadi 0,34 detik untuk 8.000. Sebabnya, setiap id baru dibandingkan dengan semua id sebelumnya, sehingga banyak perbandingan tumbuh seperti luas persegi, bukan seperti panjang garis. Dengan hitungan yang sama, rekap setahun berisi 60.000 transaksi diperkirakan butuh sekitar 19 detik di komputer itu, padahal uji dengan seratus transaksi tidak memperlihatkan apa pun.',
      ),
      p(
        'Pelajarannya, ukur dengan data seukuran data sungguhan, dan perhatikan bagaimana waktunya tumbuh, bukan hanya satu angka. Tiga ukuran data sudah cukup untuk melihat polanya, dan kesimpulannya dicetak program sebagai `True`, sehingga bisa diperiksa di komputer mana pun.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python3 -m timeit "9_999 in ids"
        Traceback (most recent call last):
          File "/usr/local/lib/python3.14/timeit.py", line 327, in main
            number, _ = t.autorange(callback)
                        ~~~~~~~~~~~^^^^^^^^^^
          File "/usr/local/lib/python3.14/timeit.py", line 223, in autorange
            time_taken = self.timeit(number)
          File "/usr/local/lib/python3.14/timeit.py", line 177, in timeit
            timing = self.inner(it, self.timer)
          File "<timeit-src>", line 6, in inner
            9_999 in ids
                     ^^^
        NameError: name 'ids' is not defined. Did you mean: 'id'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pernyataan yang diukur memakai `ids`, tetapi tidak ada `-s` yang membuatnya. `timeit` menjalankan pernyataan di ruang nama sendiri yang terpisah dari terminal, sehingga hasilnya `NameError`. Baris `<timeit-src>` menunjukkan kode pengukur yang disusun `timeit` sendiri di sekitar pernyataanmu. Tambahkan setup dengan `-s`.',
      ),
      code(
        'python',
        `
        import cProfile
        import pstats

        with cProfile.Profile() as profil:
            sum(range(1_000))
        pstats.Stats(profil).sort_stats("cumulatif").print_stats(2)
        `,
        { filename: 'kunci_salah.py' },
      ),
      code(
        'text',
        `
        $ python3 kunci_salah.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kunci_salah.py", line 6, in <module>
            pstats.Stats(profil).sort_stats("cumulatif").print_stats(2)
            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/pstats.py", line 257, in sort_stats
            sort_tuple = sort_tuple + sort_arg_defs[word][0]
                                      ~~~~~~~~~~~~~^^^^^^
        KeyError: 'cumulatif'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kunci pengurutan ditulis dalam bahasa Indonesia, cumulatif, padahal `sort_stats` hanya mengenal nama yang tercantum di dokumentasinya, seperti `"cumulative"`, `"tottime"`, `"calls"`, dan `"name"`. `KeyError` menyebut kunci yang tidak dikenal. Enum `pstats.SortKey`, misalnya `SortKey.CUMULATIVE`, mencegah salah ketik seperti ini karena editor bisa melengkapinya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'ids' is not defined` dari `<timeit-src>`",
            'Setup tidak diberikan ke timeit',
            'Tambahkan `-s "ids = ..."`',
          ],
          [
            "`KeyError: 'cumulatif'` dari `sort_stats`",
            'Kunci pengurutan tidak dikenal',
            '`"cumulative"` atau `SortKey.CUMULATIVE`',
          ],
          [
            'Angka timeit berbeda setiap dijalankan',
            'Program lain ikut memakai komputer',
            'Bandingkan hasil terbaik, bukan satu kali jalan',
          ],
          [
            'Program cepat saat uji, lambat di data sungguhan',
            'Waktunya tumbuh lebih cepat dari datanya',
            'Ukur dengan beberapa ukuran data',
          ],
          [
            'Fungsi C terlihat sangat cepat di cProfile',
            'Profiler hanya memperlambat kode Python',
            'Pakai `timeit` untuk angka yang akurat',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mempercepat bagian yang terasa lambat tanpa mengukur',
            'Intuisi programmer biasanya benar',
            'Waktu habis di tempat lain, dan perubahan itu tidak terasa',
          ],
          [
            'Mengukur sekali lalu menyimpulkan',
            'Angkanya jelas',
            'Satu pengukuran bisa terganggu program lain',
          ],
          [
            'Menguji kecepatan dengan data kecil',
            'Hasilnya cepat',
            'Algoritma yang tumbuh kuadrat baru terasa di data besar',
          ],
          [
            'Mengganti algoritma tanpa membandingkan hasilnya',
            'Yang penting lebih cepat',
            'Program cepat yang hasilnya salah lebih buruk dari program lambat',
          ],
        ],
      ),
      p(
        'Baris pertama adalah alasan sub-bab ini berada di depan Bab 6. Thread, proses, dan asyncio di sub-bab berikutnya hanya membantu jenis pekerjaan tertentu, dan cara mengetahui jenis pekerjaan programmu adalah mengukurnya. `cari_ganda` tadi tidak butuh thread sama sekali, cukup struktur data yang tepat.',
      ),
      callout(
        'tip',
        'Simpan versi lama untuk pembanding',
        'Sebelum mengganti fungsi yang lambat, simpan versi lamanya dan tulis `assert` atau uji pytest yang membandingkan hasil keduanya. Setelah versi baru terbukti sama dan lebih cepat, versi lama boleh dihapus.',
      ),

      references(
        {
          label: 'timeit — Command-Line Interface',
          href: 'https://docs.python.org/3.14/library/timeit.html#command-line-interface',
          source: 'Python Software Foundation',
        },
        {
          label: 'timeit — timeit.repeat',
          href: 'https://docs.python.org/3.14/library/timeit.html#timeit.repeat',
          source: 'Python Software Foundation',
        },
        {
          label: 'The Python Profilers — Introduction to the profilers',
          href: 'https://docs.python.org/3.14/library/profile.html#introduction-to-the-profilers',
          source: 'Python Software Foundation',
        },
        {
          label: 'The Python Profilers — pstats.Stats.sort_stats',
          href: 'https://docs.python.org/3.14/library/profile.html#pstats.Stats.sort_stats',
          source: 'Python Software Foundation',
        },
        {
          label: 'time — time.perf_counter',
          href: 'https://docs.python.org/3.14/library/time.html#time.perf_counter',
          source: 'Python Software Foundation',
        },
        {
          label: 'The Python Tutorial — Sets',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#sets',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'thread',
    'Thread untuk Pekerjaan yang Menunggu',
    14,
    'Menjalankan pekerjaan yang banyak menunggu secara bersamaan dengan threading.Thread dan ThreadPoolExecutor, memahami kenapa GIL tidak menghalangi pekerjaan yang menunggu, melihat race condition yang menghilangkan pembaruan, mencegahnya dengan threading.Lock sebagai context manager, serta menangani exception dari thread lewat future.',
    [
      p(
        'Setiap malam, laporan harian dikirim ke server keempat cabang Kopi Pagi. Setiap pengiriman menunggu jaringan sekitar 0,3 detik, dan selama menunggu itu program tidak melakukan apa pun. Dengan empat cabang, totalnya 1,2 detik. Dengan empat puluh cabang tahun depan, Bu Rina akan menunggu belasan detik hanya untuk melihat kursor berkedip.',
      ),
      p(
        'Sub-bab 6.1 mengajarkan untuk mengukur dulu, dan pengukurannya jelas. Waktunya bukan habis untuk menghitung, melainkan untuk menunggu. Pekerjaan seperti ini cocok untuk thread, cara menjalankan beberapa bagian program bersamaan di dalam satu proses. Sub-bab ini memakai thread untuk mengirim laporan, lalu menunjukkan bahaya yang datang bersamanya saat dua thread mengubah data yang sama.',
      ),

      terms(
        {
          term: 'thread',
          meaning:
            'Alur eksekusi di dalam satu program. Semua thread dalam satu proses berbagi memori yang sama, termasuk variabel global.',
        },
        {
          term: 'I/O-bound dan CPU-bound',
          meaning:
            'Pekerjaan I/O-bound lebih banyak menunggu, misalnya jaringan, disk, atau database. Pekerjaan CPU-bound lebih banyak menghitung. Dokumentasi `threading` menyebut thread cocok untuk yang pertama.',
        },
        {
          term: 'GIL (global interpreter lock)',
          meaning:
            'Mekanisme CPython yang memastikan hanya satu thread menjalankan bytecode Python pada satu waktu, menurut glosarium resmi.',
        },
        {
          term: 'future',
          meaning:
            'Objek yang mewakili hasil pekerjaan yang mungkin belum selesai. `result()` menunggu hasilnya, atau memunculkan kembali exception dari pekerjaan itu.',
        },
        {
          term: 'race condition',
          meaning:
            'Hasil program bergantung pada urutan kerja thread yang tidak bisa ditebak, misalnya dua thread membaca nilai yang sama lalu saling menimpa.',
        },
        {
          term: 'lock',
          meaning:
            'Kunci yang hanya bisa dipegang satu thread pada satu waktu. Thread lain yang memintanya menunggu sampai kunci dilepas.',
        },
      ),

      h2('1. Mengirim satu per satu'),
      code(
        'python',
        `
        """Kirim laporan harian ke server setiap cabang."""
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"]


        def kirim_laporan(cabang: str) -> str:
            time.sleep(0.3)  # stands in for waiting on the branch server over the network
            return f"laporan {cabang} terkirim"
        `,
        { filename: 'kirim.py' },
      ),
      code(
        'python',
        `
        import time
        from functools import wraps


        def ukur_waktu(fungsi):
            """Cetak berapa detik sebuah fungsi berjalan."""
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                mulai = time.perf_counter()
                hasil = fungsi(*args, **kwargs)
                durasi = time.perf_counter() - mulai
                print(f"{fungsi.__name__} selesai dalam {durasi:.1f} detik")
                return hasil
            return wrapper
        `,
        { filename: 'ukur.py' },
      ),
      code(
        'python',
        `
        from kirim import CABANG, kirim_laporan
        from ukur import ukur_waktu


        @ukur_waktu
        def kirim_berurutan() -> list[str]:
            return [kirim_laporan(cabang) for cabang in CABANG]


        for baris in kirim_berurutan():
            print(baris)
        `,
        { filename: 'berurutan.py' },
      ),
      code(
        'text',
        `
        $ python3 berurutan.py
        kirim_berurutan selesai dalam 1.2 detik
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`time.sleep(0.3)` menggantikan waktu menunggu jawaban server, sama seperti contoh di sub-bab 2.1. `ukur.py` berisi decorator `ukur_waktu` dari sub-bab itu, yang dijanjikan dipakai lagi di Bab 6. Karena yang diukur adalah menunggu, bukan menghitung, waktunya sama di komputer mana pun, 4 kali 0,3 detik.',
      ),

      h2('2. threading.Thread'),
      code(
        'python',
        `
        import threading

        from kirim import CABANG, kirim_laporan
        from ukur import ukur_waktu


        @ukur_waktu
        def kirim_dengan_thread() -> None:
            semua = [threading.Thread(target=kirim_laporan, args=(cabang,)) for cabang in CABANG]
            for thread in semua:
                thread.start()
            for thread in semua:
                thread.join()


        kirim_dengan_thread()
        `,
        { filename: 'thread_dasar.py' },
      ),
      code(
        'text',
        `
        $ python3 thread_dasar.py
        kirim_dengan_thread selesai dalam 0.3 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`threading.Thread` membuat thread baru yang akan menjalankan `target` dengan argumen `args`, tuple berisi satu nama cabang. `start()` menjalankannya tanpa menunggu, sehingga keempat thread mulai hampir bersamaan dan keempat waktu tunggunya bertumpuk. `join()` menunggu satu thread sampai selesai, dan loop kedua memastikan semuanya selesai sebelum fungsi berakhir. Hasilnya 0,3 detik, waktu satu pengiriman.',
      ),
      p(
        'Ada yang hilang. `kirim_laporan` mengembalikan teks, tetapi `Thread` tidak menyimpan nilai kembali `target`. Untuk mendapatkan hasilnya dibutuhkan alat lain.',
      ),

      h2('3. ThreadPoolExecutor'),
      code(
        'python',
        `
        from concurrent.futures import ThreadPoolExecutor

        from kirim import CABANG, kirim_laporan
        from ukur import ukur_waktu


        @ukur_waktu
        def kirim_serentak() -> list[str]:
            with ThreadPoolExecutor(max_workers=4) as pelaksana:
                return list(pelaksana.map(kirim_laporan, CABANG))


        for baris in kirim_serentak():
            print(baris)
        `,
        { filename: 'serentak.py' },
      ),
      code(
        'text',
        `
        $ python3 serentak.py
        kirim_serentak selesai dalam 0.3 detik
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ThreadPoolExecutor` dari `concurrent.futures` menyiapkan sekumpulan thread, di sini empat, lalu membagi pekerjaan ke sana. `map` bekerja seperti `map` bawaan Python, tetapi pemanggilannya berjalan bersamaan, dan hasilnya keluar sesuai urutan masukan, bukan urutan selesai. Karena itu keempat baris tetap berurutan dari Bogor sampai Surabaya.',
      ),
      p(
        'Blok `with` memanggil `shutdown` saat selesai. Dokumentasinya menyebut `shutdown` menunggu semua pekerjaan yang tertunda selesai, sehingga tidak ada thread yang tertinggal setelah blok itu berakhir. Bentuk ini lebih aman dari `Thread` biasa, karena `join` tidak mungkin terlupa.',
      ),

      h2('4. Kenapa thread mempercepat pekerjaan menunggu'),
      p(
        'Dokumentasi `threading` menyebut bahwa di CPython, karena GIL, hanya satu thread yang menjalankan kode Python pada satu waktu. Kedengarannya seperti thread tidak berguna. Tetapi thread yang sedang menunggu, entah `time.sleep`, jaringan, atau disk, tidak sedang menjalankan kode Python, sehingga thread lain bisa jalan. Empat waktu tunggu berlangsung bersamaan, dan itulah yang terlihat di bagian 2 dan 3.',
      ),
      p(
        'Untuk pekerjaan menghitung, ceritanya lain. Dokumentasi yang sama menyarankan `multiprocessing` atau `ProcessPoolExecutor` untuk memanfaatkan banyak inti prosesor, dan menyebut bahwa sejak Python 3.13 ada free-threaded build yang bisa mematikan GIL, tetapi tidak tersedia secara bawaan. Sub-bab 6.3 membuktikannya dengan pekerjaan menghitung sungguhan.',
      ),

      h2('5. Race condition'),
      p(
        'Thread berbagi memori. Itu memudahkan, sekaligus berbahaya. Program berikut menambah stok sepuluh kali, masing-masing di thread sendiri, dengan jeda yang menggantikan penulisan ke database stok yang lambat.',
      ),
      code(
        'python',
        `
        import threading
        import time

        stok = 0


        def tambah_satu() -> None:
            global stok
            sekarang = stok
            time.sleep(0.1)  # stands in for a slow write to the stock database
            stok = sekarang + 1


        semua = [threading.Thread(target=tambah_satu) for _ in range(10)]
        for thread in semua:
            thread.start()
        for thread in semua:
            thread.join()
        print("stok akhir:", stok)
        `,
        { filename: 'stok.py' },
      ),
      code(
        'text',
        `
        $ python3 stok.py
        stok akhir: 1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sepuluh penambahan, hasilnya 1. Setiap thread membaca `stok` lebih dulu, menunggu 0,1 detik, lalu menulis nilai yang dibacanya ditambah satu. Kesepuluh thread mulai hampir bersamaan, sehingga semuanya membaca 0 sebelum satu pun selesai menulis. Lalu satu per satu menulis 1, menimpa tulisan thread sebelumnya. Sembilan pembaruan hilang tanpa satu pesan error pun.',
      ),
      table(
        ['Waktu', 'Thread pertama', 'Thread kedua'],
        [
          ['Awal', 'Membaca `stok`, hasilnya 0', 'Membaca `stok`, hasilnya 0'],
          ['0,1 detik kemudian', 'Menulis `stok = 1`', 'Menulis `stok = 1`'],
          ['Akhir', '`stok` bernilai 1', '`stok` tetap 1, bukan 2'],
        ],
      ),

      h2('6. threading.Lock sebagai context manager'),
      code(
        'python',
        `
        import threading
        import time

        from ukur import ukur_waktu

        stok = 0
        kunci = threading.Lock()


        def tambah_satu() -> None:
            global stok
            with kunci:
                sekarang = stok
                time.sleep(0.1)  # stands in for a slow write to the stock database
                stok = sekarang + 1


        @ukur_waktu
        def tambah_sepuluh() -> None:
            semua = [threading.Thread(target=tambah_satu) for _ in range(10)]
            for thread in semua:
                thread.start()
            for thread in semua:
                thread.join()


        tambah_sepuluh()
        print("stok akhir:", stok)
        `,
        { filename: 'stok_kunci.py' },
      ),
      code(
        'text',
        `
        $ python3 stok_kunci.py
        tambah_sepuluh selesai dalam 1.0 detik
        stok akhir: 10
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Membaca, menunggu, dan menulis kini berada di dalam `with kunci:`. Ini janji sub-bab 2.4, `threading.Lock` sebagai context manager. Dokumentasi `threading` menyebut masuk ke blok `with` memanggil `acquire` dan keluar memanggil `release`, sama dengan pola `try` dan `finally`, sehingga kunci tetap dilepas walaupun terjadi exception. Selama satu thread memegang kunci, thread lain menunggu di baris `with`.',
      ),
      p(
        'Stok akhir benar, 10, tetapi waktunya 1,0 detik. Bagian yang dikunci berjalan bergantian, sepuluh kali 0,1 detik, sehingga keuntungan thread hilang di bagian itu. Karena itu bagian yang dikunci dibuat sesempit mungkin, hanya baris yang benar-benar mengubah data bersama.',
      ),
      p(
        'Folder aktif juga data bersama. Sub-bab 2.5 menjanjikan alasan `contextlib.chdir` tidak cocok untuk program yang memakai thread, dan dokumentasinya menjawab dengan jelas. `chdir` mengubah keadaan global, folder kerja seluruh proses, sehingga tidak cocok untuk sebagian besar program yang memakai thread atau asyncio. Satu thread yang pindah folder ikut memindahkan folder semua thread lain, persis seperti `stok` tadi.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah `max_workers=4` di `serentak.py` menjadi `max_workers=2`, lalu tebak waktu yang dicetak sebelum melihat jawabannya.',
      ),
      code(
        'python',
        `
        from concurrent.futures import ThreadPoolExecutor

        from kirim import CABANG, kirim_laporan
        from ukur import ukur_waktu


        @ukur_waktu
        def kirim_serentak() -> list[str]:
            with ThreadPoolExecutor(max_workers=2) as pelaksana:
                return list(pelaksana.map(kirim_laporan, CABANG))


        for baris in kirim_serentak():
            print(baris)
        `,
        { filename: 'serentak.py' },
      ),
      code(
        'text',
        `
        $ python3 serentak.py
        kirim_serentak selesai dalam 0.6 detik
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua thread mengerjakan empat pengiriman, dua putaran masing-masing 0,3 detik, sehingga totalnya 0,6 detik. Urutan hasil tetap sama, karena `map` selalu mengikuti urutan masukan.',
      ),

      h2('Rangkuman'),
      ul(
        'Thread mempercepat pekerjaan yang banyak menunggu, karena waktu tunggunya bisa bertumpuk walaupun ada GIL.',
        '`ThreadPoolExecutor` dengan `map` mengembalikan hasil sesuai urutan masukan, dan blok `with` menunggu semua pekerjaannya selesai.',
        'Thread berbagi memori, sehingga membaca lalu menulis data yang sama dari beberapa thread bisa menghilangkan pembaruan.',
        '`with kunci:` memakai `threading.Lock` sebagai context manager, dan bagian yang dikunci dibuat sesempit mungkin.',
        'Keadaan global seperti folder aktif tidak aman diubah dari thread, termasuk lewat `contextlib.chdir`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Suatu malam, server cabang Medan mati dan langsung menolak setiap sambungan. Dimas menirunya dengan membuat `kirim_laporan` memunculkan `ConnectionError` untuk Medan sebelum menunggu apa pun, lalu menjalankan `serentak.py` yang lama dengan empat thread.',
      ),
      code(
        'python',
        `
        """Kirim laporan harian ke server setiap cabang."""
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"]


        def kirim_laporan(cabang: str) -> str:
            if cabang == "Medan":
                raise ConnectionError(f"server {cabang} menolak sambungan")
            time.sleep(0.3)  # stands in for waiting on the branch server over the network
            return f"laporan {cabang} terkirim"
        `,
        { filename: 'kirim.py' },
      ),
      code(
        'python',
        `
        from concurrent.futures import ThreadPoolExecutor

        from kirim import CABANG, kirim_laporan
        from ukur import ukur_waktu


        @ukur_waktu
        def kirim_serentak() -> list[str]:
            with ThreadPoolExecutor(max_workers=4) as pelaksana:
                return list(pelaksana.map(kirim_laporan, CABANG))


        for baris in kirim_serentak():
            print(baris)
        `,
        { filename: 'serentak.py' },
      ),
      code(
        'text',
        `
        $ python3 serentak.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/serentak.py", line 13, in <module>
            for baris in kirim_serentak():
                         ~~~~~~~~~~~~~~^^
          File "/home/dimas/belajar-python/ukur.py", line 10, in wrapper
            hasil = fungsi(*args, **kwargs)
          File "/home/dimas/belajar-python/serentak.py", line 10, in kirim_serentak
            return list(pelaksana.map(kirim_laporan, CABANG))
          File "/usr/local/lib/python3.14/concurrent/futures/_base.py", line 645, in result_iterator
            yield _result_or_cancel(fs.pop())
                  ~~~~~~~~~~~~~~~~~^^^^^^^^^^
          File "/usr/local/lib/python3.14/concurrent/futures/_base.py", line 312, in _result_or_cancel
            return fut.result(timeout)
                   ~~~~~~~~~~^^^^^^^^^
          File "/usr/local/lib/python3.14/concurrent/futures/_base.py", line 447, in result
            return self.__get_result()
                   ~~~~~~~~~~~~~~~~~^^
          File "/usr/local/lib/python3.14/concurrent/futures/_base.py", line 396, in __get_result
            raise self._exception
          File "/usr/local/lib/python3.14/concurrent/futures/thread.py", line 86, in run
            result = ctx.run(self.task)
          File "/usr/local/lib/python3.14/concurrent/futures/thread.py", line 73, in run
            return fn(*args, **kwargs)
          File "/home/dimas/belajar-python/kirim.py", line 9, in kirim_laporan
            raise ConnectionError(f"server {cabang} menolak sambungan")
        ConnectionError: server Medan menolak sambungan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `Executor.map` menyebut exception dari sebuah pemanggilan dimunculkan saat hasilnya diambil dari iterator. `list` mengambil hasil satu per satu, sampai di Medan muncul `ConnectionError`, dan seluruh `list` gagal. Laporan Bogor dan Makassar sebenarnya sudah terkirim, tetapi hasilnya ikut hilang bersama exception itu. Traceback-nya memperlihatkan perjalanan exception dari thread pekerja, lewat `result`, kembali ke thread utama.',
      ),
      code(
        'python',
        `
        from concurrent.futures import ThreadPoolExecutor

        from kirim import CABANG, kirim_laporan

        with ThreadPoolExecutor(max_workers=4) as pelaksana:
            tugas = {cabang: pelaksana.submit(kirim_laporan, cabang) for cabang in CABANG}

        for cabang, future in tugas.items():
            try:
                print(future.result())
            except ConnectionError as err:
                print(f"gagal, {err}, kirim ulang nanti")
        `,
        { filename: 'kirim_aman.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_aman.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        gagal, server Medan menolak sambungan, kirim ulang nanti
        laporan Surabaya terkirim
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`submit` menyerahkan satu pekerjaan dan langsung mengembalikan future. Dict `tugas` mencatat future setiap cabang, lalu setelah blok `with` selesai, hasilnya diambil satu per satu dengan `result()` di dalam `try`. Kegagalan Medan kini hanya memengaruhi baris Medan, dan Dimas tahu persis cabang mana yang harus dikirim ulang.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import threading

        from kirim import kirim_laporan

        thread = threading.Thread(target=kirim_laporan, args=("Medan",))
        thread.start()
        thread.join()
        print("semua laporan beres")
        `,
        { filename: 'thread_diam.py' },
      ),
      code(
        'text',
        `
        $ python3 thread_diam.py
        Exception in thread Thread-1 (kirim_laporan):
        Traceback (most recent call last):
          File "/usr/local/lib/python3.14/threading.py", line 1083, in _bootstrap_inner
            self._context.run(self.run)
            ~~~~~~~~~~~~~~~~~^^^^^^^^^^
          File "/usr/local/lib/python3.14/threading.py", line 1025, in run
            self._target(*self._args, **self._kwargs)
            ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/kirim.py", line 9, in kirim_laporan
            raise ConnectionError(f"server {cabang} menolak sambungan")
        ConnectionError: server Medan menolak sambungan
        semua laporan beres
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Exception di dalam `threading.Thread` biasa tidak sampai ke thread utama. Python mencetak traceback-nya lewat `threading.excepthook`, dengan judul Exception in thread beserta nama thread dan fungsi target-nya, lalu thread itu berhenti. `join()` tidak memunculkan ulang exception itu, sehingga baris terakhir mencetak semua laporan beres, padahal Medan gagal. Inilah alasan memakai executor dan future, yang membawa exception kembali ke tempat hasilnya diambil.',
      ),
      code(
        'python',
        `
        from concurrent.futures import ThreadPoolExecutor

        from kirim import kirim_laporan

        with ThreadPoolExecutor(max_workers=4) as pelaksana:
            pertama = pelaksana.submit(kirim_laporan, "Bogor")
        kedua = pelaksana.submit(kirim_laporan, "Makassar")
        `,
        { filename: 'sudah_tutup.py' },
      ),
      code(
        'text',
        `
        $ python3 sudah_tutup.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sudah_tutup.py", line 7, in <module>
            kedua = pelaksana.submit(kirim_laporan, "Makassar")
          File "/usr/local/lib/python3.14/concurrent/futures/thread.py", line 205, in submit
            raise RuntimeError('cannot schedule new futures after shutdown')
        RuntimeError: cannot schedule new futures after shutdown
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`submit` kedua berada di luar blok `with`, setelah executor ditutup. Dokumentasi `shutdown` menyebut `submit` dan `map` setelah shutdown memunculkan `RuntimeError`. Semua pekerjaan diserahkan di dalam blok `with`, dan hasilnya boleh diambil sesudahnya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Stok atau penghitung lebih kecil dari seharusnya',
            'Race condition, beberapa thread menimpa tulisan satu sama lain',
            'Kunci bagian baca dan tulis dengan `with kunci:`',
          ],
          [
            '`Exception in thread`, tetapi program lanjut',
            'Exception di `Thread` biasa tidak sampai ke thread utama',
            'Pakai executor dan ambil hasil dengan `result()`',
          ],
          [
            'Semua hasil `map` hilang karena satu kegagalan',
            'Exception muncul saat hasil gagal itu diambil',
            '`submit` per pekerjaan, lalu `result()` di dalam `try`',
          ],
          [
            '`RuntimeError: cannot schedule new futures after shutdown`',
            'Pekerjaan diserahkan setelah blok `with` selesai',
            'Pindahkan `submit` ke dalam blok `with`',
          ],
          [
            'Thread tidak membuat program lebih cepat',
            'Pekerjaannya menghitung, bukan menunggu',
            'Ukur dulu, lalu pakai proses, sub-bab 6.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengubah variabel global dari banyak thread tanpa kunci',
            'Uji kecil selalu benar',
            'Pembaruan hilang begitu thread membaca dan menulis bersamaan',
          ],
          [
            'Mengunci seluruh fungsi, termasuk bagian menunggu',
            'Lebih aman bila semuanya dikunci',
            'Thread berjalan bergantian dan keuntungannya hilang',
          ],
          [
            'Mencetak dari dalam thread untuk melaporkan hasil',
            'Terlihat langsung di layar',
            'Urutan cetakan berubah setiap kali dijalankan',
          ],
          [
            'Memakai thread untuk pekerjaan menghitung',
            'Thread berjalan bersamaan',
            'GIL membuat hanya satu thread menjalankan kode Python pada satu waktu',
          ],
        ],
      ),
      p(
        'Baris ketiga tidak sempat diperlihatkan di atas, justru karena hasilnya tidak bisa diulang. Program di sub-bab ini sengaja mengembalikan hasil dari thread lalu mencetaknya di thread utama, sehingga urutannya selalu sama. Kebiasaan itu juga yang membuat programmu mudah diuji.',
      ),
      callout(
        'warning',
        'Uji kecil tidak membuktikan program thread benar',
        'Race condition di `stok.py` muncul setiap kali karena ada jeda 0,1 detik di antara membaca dan menulis. Di program sungguhan jedanya bisa sangat singkat, sehingga kesalahannya hanya muncul sesekali, biasanya saat beban sedang tinggi. Kunci data bersama sejak awal, jangan menunggu kesalahannya terlihat.',
      ),

      references(
        {
          label: 'threading — GIL and performance considerations',
          href: 'https://docs.python.org/3.14/library/threading.html#gil-and-performance-considerations',
          source: 'Python Software Foundation',
        },
        {
          label: 'threading — Using locks, conditions, and semaphores in the with statement',
          href: 'https://docs.python.org/3.14/library/threading.html#with-locks',
          source: 'Python Software Foundation',
        },
        {
          label: 'concurrent.futures — ThreadPoolExecutor',
          href: 'https://docs.python.org/3.14/library/concurrent.futures.html#threadpoolexecutor',
          source: 'Python Software Foundation',
        },
        {
          label: 'concurrent.futures — Executor.map',
          href: 'https://docs.python.org/3.14/library/concurrent.futures.html#concurrent.futures.Executor.map',
          source: 'Python Software Foundation',
        },
        {
          label: 'contextlib — chdir',
          href: 'https://docs.python.org/3.14/library/contextlib.html#contextlib.chdir',
          source: 'Python Software Foundation',
        },
        {
          label: 'Glossary — global interpreter lock',
          href: 'https://docs.python.org/3.14/glossary.html#term-global-interpreter-lock',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'proses',
    'Proses dan Interpreter untuk Pekerjaan Menghitung',
    12,
    'Membuktikan bahwa thread tidak mempercepat pekerjaan menghitung, memakai ProcessPoolExecutor dengan pengaman modul utama, memakai InterpreterPoolExecutor yang baru di Python 3.14, memeriksa apakah Python yang dipakai free-threaded build, menimbang ongkos membuat proses, dan memahami kenapa fungsi untuk proses harus bisa di-pickle.',
    [
      p(
        'Di akhir tahun, Dimas menghitung ulang rekap setahun keempat cabang dari data mentah. Tidak ada yang ditunggu, tidak ada jaringan, tidak ada file yang dibaca berulang. Semuanya hitungan murni, dan prosesor laptopnya bekerja penuh sementara Bu Rina menunggu.',
      ),
      p(
        'Sub-bab 6.2 sudah mengingatkan bahwa thread tidak menolong pekerjaan seperti ini. Sub-bab ini membuktikannya, lalu memakai dua alat yang benar-benar memakai lebih dari satu inti prosesor. Yang pertama proses, alat lama yang tersedia di semua versi Python. Yang kedua interpreter, alat baru di Python 3.14.',
      ),

      terms(
        {
          term: 'proses',
          meaning:
            'Program yang sedang berjalan, dengan memori dan nomor pengenal sendiri dari sistem operasi. Proses yang berbeda tidak berbagi variabel.',
        },
        {
          term: 'inti prosesor (core)',
          meaning:
            'Bagian prosesor yang bisa menjalankan satu alur kerja pada satu waktu. Komputer tempat materi ini direkam punya dua inti fisik.',
        },
        {
          term: 'pickle',
          meaning:
            'Cara Python mengubah objek menjadi deretan byte dan kembali lagi. `ProcessPoolExecutor` memakainya untuk mengirim fungsi, argumen, dan hasil antarproses.',
        },
        {
          term: 'interpreter',
          meaning:
            'Satu runtime Python lengkap dengan modul dan GIL-nya sendiri. Sejak Python 3.14, beberapa interpreter bisa berjalan di dalam satu proses.',
        },
        {
          term: 'free-threaded build',
          meaning:
            'Build CPython tanpa GIL, sehingga thread bisa berjalan paralel di banyak inti. Dokumentasinya menyebut build ini didukung sejak 3.13, tetapi bukan build bawaan.',
        },
      ),

      h2('1. Pekerjaan yang murni menghitung'),
      code(
        'python',
        `
        """Pekerjaan yang murni menghitung, tanpa menunggu apa pun."""


        def rekap_cabang(banyak: int) -> int:
            """Total porsi dari transaksi buatan sebanyak banyak."""
            return sum(i % 5 + 1 for i in range(banyak))
        `,
        { filename: 'hitung.py' },
      ),
      p(
        '`rekap_cabang` menjumlahkan porsi dari transaksi buatan. Dengan 12 juta transaksi, fungsi ini butuh lebih dari setengah detik tanpa sekali pun menunggu. Seperti di sub-bab 6.1, waktunya bergantung pada komputer, sehingga dicetak dengan dua angka di belakang titik, dan setiap kesimpulan dicetak program sebagai `True` atau `False`.',
      ),

      h2('2. Thread lawan proses'),
      code(
        'python',
        `
        import time
        from concurrent.futures import Executor, ProcessPoolExecutor, ThreadPoolExecutor

        from hitung import rekap_cabang

        DATA = [12_000_000] * 4


        def ukur(nama: str, jalankan) -> tuple[float, list[int]]:
            mulai = time.perf_counter()
            hasil = jalankan()
            durasi = time.perf_counter() - mulai
            print(f"{nama:<10} {durasi:.2f} detik")
            return durasi, hasil


        def dengan(kelas: type[Executor]) -> list[int]:
            with kelas(max_workers=4) as pelaksana:
                return list(pelaksana.map(rekap_cabang, DATA))


        if __name__ == "__main__":
            urut, h0 = ukur("berurutan", lambda: [rekap_cabang(n) for n in DATA])
            thread, h1 = ukur("thread", lambda: dengan(ThreadPoolExecutor))
            proses, h2 = ukur("proses", lambda: dengan(ProcessPoolExecutor))
            print("hasil sama:", h0 == h1 == h2)
            print("thread lebih dari 1,4 kali lebih cepat:", urut > 1.4 * thread)
            print("proses lebih dari 1,4 kali lebih cepat:", urut > 1.4 * proses)
        `,
        { filename: 'banding.py' },
      ),
      code(
        'text',
        `
        $ python3 banding.py
        berurutan  2.67 detik
        thread     2.45 detik
        proses     1.59 detik
        hasil sama: True
        thread lebih dari 1,4 kali lebih cepat: False
        proses lebih dari 1,4 kali lebih cepat: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiga cara menghasilkan angka yang sama. Thread hampir tidak mempercepat apa pun, 2,45 detik dibanding 2,67 detik berurutan di komputer perekaman, karena GIL hanya mengizinkan satu thread menjalankan bytecode Python pada satu waktu. Proses turun ke 1,59 detik. Setiap proses punya interpreter dan GIL sendiri, sehingga dua inti prosesor benar-benar bekerja bersamaan. Inilah saran dokumentasi `threading` yang dikutip di sub-bab 6.2, `ProcessPoolExecutor` untuk memanfaatkan banyak inti.',
      ),
      p(
        'Percepatannya tidak empat kali walaupun ada empat pekerja. Komputer perekaman hanya punya dua inti fisik, dan membuat proses serta mengirim data ke sana juga butuh waktu. Di komputer dengan lebih banyak inti, angkamu akan lebih baik, tetapi kesimpulan di dua baris terakhir tetap sama selama komputernya punya minimal dua inti.',
      ),
      p(
        'Bila `max_workers` tidak diisi, dokumentasi `ProcessPoolExecutor` menyebut jumlah pekerjanya mengikuti `os.process_cpu_count()`, banyaknya inti logis yang boleh dipakai program ini. Di komputer perekaman nilainya 4, karena setiap inti fisik menjalankan dua thread prosesor. Angka itu titik awal yang wajar. Pekerja yang lebih banyak dari inti tidak menambah kecepatan, hanya menambah ongkos menyiapkan proses.',
      ),
      p(
        '`if __name__ == "__main__":` di sini bukan hiasan. Dokumentasi `multiprocessing` meminta modul utama bisa di-import dengan aman oleh interpreter baru, tanpa efek samping seperti membuat proses lagi. Proses pekerja mengimpor modul utama, dan tanpa pengaman itu, kode pembuat proses ikut berjalan di setiap pekerja. Catatan Python 3.14 menyebut cara memulai proses bawaan `ProcessPoolExecutor` di Linux kini forkserver, sedangkan Windows dan macOS memakai spawn, dan dokumentasi tadi menyebut keduanya gagal dengan `RuntimeError` tanpa pengaman ini.',
      ),

      h2('3. Siapa yang mengerjakan'),
      code(
        'python',
        `
        import os
        from concurrent.futures import InterpreterPoolExecutor, ProcessPoolExecutor


        def pid_pekerja(_: int) -> int:
            return os.getpid()


        if __name__ == "__main__":
            utama = os.getpid()
            with ProcessPoolExecutor(max_workers=4) as pelaksana:
                pid = set(pelaksana.map(pid_pekerja, range(8)))
            print("proses, ada pekerja di proses utama:", utama in pid)
            with InterpreterPoolExecutor(max_workers=4) as pelaksana:
                pid = set(pelaksana.map(pid_pekerja, range(8)))
            print("interpreter, semua pekerja di proses utama:", pid == {utama})
        `,
        { filename: 'siapa.py' },
      ),
      code(
        'text',
        `
        $ python3 siapa.py
        proses, ada pekerja di proses utama: False
        interpreter, semua pekerja di proses utama: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`os.getpid` mengembalikan nomor proses yang menjalankannya. Pekerja `ProcessPoolExecutor` adalah proses lain, sehingga nomor proses utama tidak pernah muncul di antara hasilnya. Pekerja `InterpreterPoolExecutor` justru semuanya berada di proses utama. Dokumentasinya menyebut executor ini turunan `ThreadPoolExecutor`, setiap pekerja adalah thread, dan bedanya, setiap thread menjalankan tugasnya di interpreter sendiri.',
      ),

      h2('4. InterpreterPoolExecutor'),
      code(
        'python',
        `
        import time
        from concurrent.futures import InterpreterPoolExecutor

        from hitung import rekap_cabang

        DATA = [12_000_000] * 4

        if __name__ == "__main__":
            mulai = time.perf_counter()
            urut = [rekap_cabang(n) for n in DATA]
            durasi_urut = time.perf_counter() - mulai
            mulai = time.perf_counter()
            with InterpreterPoolExecutor(max_workers=4) as pelaksana:
                hasil = list(pelaksana.map(rekap_cabang, DATA))
            durasi = time.perf_counter() - mulai
            print(f"berurutan   {durasi_urut:.2f} detik")
            print(f"interpreter {durasi:.2f} detik")
            print("hasil sama:", urut == hasil)
            print("interpreter lebih dari 1,4 kali lebih cepat:", durasi_urut > 1.4 * durasi)
        `,
        { filename: 'interpreter.py' },
      ),
      code(
        'text',
        `
        $ python3 interpreter.py
        berurutan   2.64 detik
        interpreter 1.61 detik
        hasil sama: True
        interpreter lebih dari 1,4 kali lebih cepat: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan interpreter, pekerjaan yang sama turun dari 2,64 detik ke 1,61 detik di komputer perekaman, setara dengan proses, padahal semuanya terjadi di satu proses. Dokumentasi `concurrent.futures` menjelaskan alasannya. Setiap interpreter punya GIL sendiri, sehingga kode di satu interpreter bisa berjalan di satu inti sementara interpreter lain berjalan di inti yang lain.',
      ),
      p(
        'Harganya adalah isolasi. Dokumentasi yang sama menyebut setiap interpreter punya keadaan sendiri, modul yang di-import di satu interpreter tidak otomatis ada di interpreter lain, dan objek yang bisa diubah tidak bisa dipakai bersama. Variabel global seperti `stok` di sub-bab 6.2 tidak bisa diubah bersama dari beberapa interpreter. Dokumentasinya justru menyebut ini keuntungan, karena masalah besar thread seperti race condition di 6.2 tidak perlu dihadapi.',
      ),

      h2('5. Free-threaded build'),
      code(
        'text',
        `
        $ python3 -c "import sysconfig; print(sysconfig.get_config_var('Py_GIL_DISABLED'))"
        0
        $ python3 -c "import sys; print(sys._is_gil_enabled())"
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Cara ketiga memakai banyak inti adalah menghapus GIL itu sendiri. Panduan Python support for free threading menyebut CPython punya build tanpa GIL sejak 3.13, dan catatan Python 3.14 menyebut build itu kini didukung resmi. Panduan yang sama memberi cara memeriksanya. `Py_GIL_DISABLED` bernilai 1 bila build-nya free-threaded, dan `sys._is_gil_enabled()` menjawab apakah GIL sedang aktif. Python di komputer perekaman adalah build bawaan, sehingga hasilnya 0 dan `True`, dan materi ini tidak memasang build lain.',
      ),
      table(
        ['Alat', 'Cocok untuk', 'Berbagi memori', 'Memakai banyak inti di build bawaan'],
        [
          ['Thread', 'Pekerjaan menunggu', 'Ya', 'Tidak, karena GIL'],
          ['Proses', 'Pekerjaan menghitung', 'Tidak, data dikirim lewat pickle', 'Ya'],
          [
            'Interpreter, Python 3.14',
            'Pekerjaan menghitung di satu proses',
            'Tidak, setiap interpreter terisolasi',
            'Ya',
          ],
          [
            'Thread di free-threaded build',
            'Pekerjaan menghitung dan menunggu',
            'Ya, dengan risiko race condition',
            'Ya, tetapi butuh build lain',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Ganti executor di `siapa.py` dengan `ThreadPoolExecutor`. Tebak apakah semua pekerja berada di proses utama sebelum melihat jawabannya.',
      ),
      code(
        'python',
        `
        import os
        from concurrent.futures import ThreadPoolExecutor


        def pid_pekerja(_: int) -> int:
            return os.getpid()


        if __name__ == "__main__":
            utama = os.getpid()
            with ThreadPoolExecutor(max_workers=4) as pelaksana:
                pid = set(pelaksana.map(pid_pekerja, range(8)))
            print("thread, semua pekerja di proses utama:", pid == {utama})
        `,
        { filename: 'siapa_thread.py' },
      ),
      code(
        'text',
        `
        $ python3 siapa_thread.py
        thread, semua pekerja di proses utama: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Semua thread berada di proses utama, sama seperti interpreter. Bedanya, thread berbagi satu interpreter dan satu GIL, sedangkan setiap pekerja `InterpreterPoolExecutor` punya interpreter dan GIL sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        'Thread tidak mempercepat pekerjaan menghitung di build bawaan CPython, karena GIL.',
        '`ProcessPoolExecutor` memakai banyak inti lewat proses terpisah, dan modul utamanya wajib dilindungi `if __name__ == "__main__":`.',
        '`InterpreterPoolExecutor` di Python 3.14 memakai banyak inti di dalam satu proses, dengan interpreter yang saling terisolasi.',
        'Free-threaded build menghapus GIL, dan `sys._is_gil_enabled()` memberi tahu apakah GIL sedang aktif.',
        'Proses dan interpreter butuh waktu untuk disiapkan, sehingga hanya menguntungkan untuk pekerjaan yang cukup besar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah proses terbukti cepat, Dimas tergoda memakainya di mana-mana, termasuk untuk rekap harian yang kecil. Ia mengukurnya dulu, sesuai sub-bab 6.1.',
      ),
      code(
        'python',
        `
        import time
        from concurrent.futures import ProcessPoolExecutor

        from hitung import rekap_cabang

        DATA = [10_000] * 4

        if __name__ == "__main__":
            mulai = time.perf_counter()
            urut = [rekap_cabang(n) for n in DATA]
            durasi_urut = time.perf_counter() - mulai
            mulai = time.perf_counter()
            with ProcessPoolExecutor(max_workers=4) as pelaksana:
                hasil = list(pelaksana.map(rekap_cabang, DATA))
            durasi = time.perf_counter() - mulai
            print(f"berurutan {durasi_urut:.2f} detik")
            print(f"proses    {durasi:.2f} detik")
            print("proses justru lebih lambat:", durasi > durasi_urut)
        `,
        { filename: 'kecil.py' },
      ),
      code(
        'text',
        `
        $ python3 kecil.py
        berurutan 0.00 detik
        proses    0.15 detik
        proses justru lebih lambat: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan 10.000 transaksi per cabang, hitungan berurutan selesai dalam beberapa milidetik, sehingga tercetak 0.00. Versi proses butuh 0,17 detik di komputer perekaman, hampir seluruhnya untuk menyiapkan proses pekerja dan mengirim data ke sana. Proses punya ongkos tetap, dan ongkos itu baru tertutup bila pekerjaannya cukup besar. Untuk rekap harian, versi berurutan adalah pilihan yang benar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import pickle
        from concurrent.futures import ProcessPoolExecutor

        if __name__ == "__main__":
            try:
                with ProcessPoolExecutor(max_workers=2) as pelaksana:
                    print(list(pelaksana.map(lambda n: n * 2, [1, 2])))
            except pickle.PicklingError as err:
                print(f"PicklingError: {err}")
        `,
        { filename: 'lambda_proses.py' },
      ),
      code(
        'text',
        `
        $ python3 lambda_proses.py
        PicklingError: Can't pickle <function <lambda> at 0x7ef10cdf6da0>: it's not found as __main__.<lambda>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi yang dikirim ke proses lain diubah dulu menjadi byte dengan pickle, dan dokumentasi `ProcessPoolExecutor` menyebut hanya objek yang bisa di-pickle yang bisa dijalankan dan dikembalikan. Pickle menyimpan fungsi sebagai nama yang nanti dicari lagi di modulnya. `lambda` tidak punya nama seperti itu, sehingga pesannya berkata fungsi itu tidak ditemukan sebagai `__main__.<lambda>`. Perbaikannya menulis fungsi biasa dengan `def` di tingkat teratas modul, seperti `rekap_cabang`. Tanpa `try`, keluaran yang sama muncul di dalam traceback lebih dari empat puluh baris, dan baris yang penting tetap baris PicklingError ini.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`PicklingError: Can't pickle <function <lambda> ...>`",
            'Fungsi tanpa nama tingkat modul dikirim ke proses',
            'Tulis fungsinya dengan `def` di tingkat teratas modul',
          ],
          [
            '`RuntimeError` saat proses dimulai, menurut dokumentasi',
            'Modul utama tanpa `if __name__ == "__main__":`',
            'Taruh kode pembuat proses di bawah pengaman itu',
          ],
          [
            'Thread tidak mempercepat hitungan',
            'GIL di build bawaan',
            'Pakai proses atau interpreter',
          ],
          [
            'Proses lebih lambat dari berurutan',
            'Pekerjaannya terlalu kecil untuk menutup ongkos proses',
            'Ukur dulu, dan pakai proses hanya untuk pekerjaan besar',
          ],
          [
            'Percepatan jauh di bawah jumlah pekerja',
            'Inti fisik lebih sedikit dari jumlah pekerja',
            'Samakan `max_workers` dengan inti yang tersedia',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai thread untuk hitungan berat',
            'Thread berjalan bersamaan',
            'GIL membuat hanya satu yang menjalankan kode Python',
          ],
          [
            'Mengubah variabel global dari proses pekerja',
            'Di thread cara itu berhasil',
            'Setiap proses punya memori sendiri, perubahannya tidak terlihat di proses utama',
          ],
          [
            'Memakai proses untuk pekerjaan kecil',
            'Proses lebih cepat di contoh sebelumnya',
            'Ongkos menyiapkan proses lebih besar dari pekerjaannya',
          ],
          [
            'Menulis kode pembuat proses tanpa `if __name__ == "__main__":`',
            'Script biasa tidak memerlukannya',
            'Proses pekerja mengimpor modul utama dan ikut menjalankan kode itu',
          ],
        ],
      ),
      p(
        'Baris kedua adalah sisi lain dari race condition di sub-bab 6.2. Thread berbagi memori sehingga perlu kunci, sedangkan proses dan interpreter tidak berbagi memori sehingga hasilnya harus dikembalikan, seperti yang dilakukan `map` di semua contoh di atas. Mengembalikan hasil alih-alih mengubah variabel bersama adalah kebiasaan yang aman untuk ketiganya.',
      ),
      callout(
        'tip',
        'Pilih alat dari hasil pengukuran',
        'Pekerjaan yang banyak menunggu cocok untuk thread atau asyncio di sub-bab berikutnya. Pekerjaan yang banyak menghitung dan cukup besar cocok untuk proses atau interpreter. Pekerjaan kecil cukup berurutan. Satu pengukuran dengan `time.perf_counter` sudah cukup untuk tahu termasuk yang mana.',
      ),

      references(
        {
          label: 'concurrent.futures — ProcessPoolExecutor',
          href: 'https://docs.python.org/3.14/library/concurrent.futures.html#processpoolexecutor',
          source: 'Python Software Foundation',
        },
        {
          label: 'concurrent.futures — InterpreterPoolExecutor',
          href: 'https://docs.python.org/3.14/library/concurrent.futures.html#interpreterpoolexecutor',
          source: 'Python Software Foundation',
        },
        {
          label: 'multiprocessing — Safe importing of main module',
          href: 'https://docs.python.org/3.14/library/multiprocessing.html#multiprocessing-safe-main-import',
          source: 'Python Software Foundation',
        },
        {
          label: "What's New In Python 3.14 — concurrent.futures",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#concurrent-futures',
          source: 'Python Software Foundation',
        },
        {
          label: 'Python support for free threading',
          href: 'https://docs.python.org/3.14/howto/free-threading-python.html',
          source: 'Python Software Foundation',
        },
        {
          label: 'os — os.getpid',
          href: 'https://docs.python.org/3.14/library/os.html#os.getpid',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'asyncio',
    'asyncio, Menunggu Tanpa Thread',
    12,
    'Menulis coroutine dengan async def dan await, menjalankannya dengan asyncio.run, menunggu banyak pekerjaan sekaligus dengan asyncio.gather dan create_task, memahami event loop yang berjalan di satu thread, menghindari pemanggilan yang memblokir dengan asyncio.to_thread, serta memberi batas waktu dengan asyncio.timeout.',
    [
      p(
        'Thread di sub-bab 6.2 berhasil mempercepat pengiriman laporan, tetapi datang dengan race condition, kunci, dan exception yang bisa hilang diam-diam. Untuk pekerjaan yang hanya menunggu jaringan, Python punya cara lain yang tidak memerlukan thread sama sekali, yaitu asyncio.',
      ),
      p(
        'Dengan asyncio, satu thread menjalankan banyak pekerjaan bergantian. Setiap pekerjaan menyerahkan giliran secara sukarela tepat saat ia mulai menunggu, lalu dilanjutkan saat yang ditunggunya datang. Sub-bab ini menulis ulang pengiriman laporan dengan asyncio, lalu membahas satu kesalahan yang membuat semua keuntungannya hilang.',
      ),

      terms(
        {
          term: 'coroutine',
          meaning:
            'Fungsi yang ditulis dengan `async def`. Memanggilnya tidak langsung menjalankan isinya, melainkan menghasilkan objek coroutine yang harus dijalankan atau di-await.',
        },
        {
          term: '`await`',
          meaning:
            'Kata kunci untuk menunggu coroutine atau task lain sampai selesai. Selama menunggu, event loop bebas menjalankan pekerjaan lain.',
        },
        {
          term: 'event loop',
          meaning:
            'Pengatur giliran di asyncio. Ia menjalankan pekerjaan yang siap, menyimpan yang sedang menunggu, dan melanjutkannya saat yang ditunggu sudah datang.',
        },
        {
          term: 'task',
          meaning:
            'Coroutine yang sudah dijadwalkan event loop untuk berjalan, dibuat dengan `asyncio.create_task` atau otomatis oleh `asyncio.gather`.',
        },
        {
          term: 'blocking call',
          meaning:
            'Pemanggilan yang menahan thread sampai selesai, seperti `time.sleep` atau library lama yang bukan async. Di dalam coroutine, ia menahan seluruh event loop.',
        },
      ),

      h2('1. Coroutine tidak langsung berjalan'),
      code(
        'python',
        `
        import asyncio


        async def sapa(cabang: str) -> str:
            return f"halo {cabang}"


        hasil = sapa("Bogor")
        print(type(hasil).__name__)
        print(asyncio.run(hasil))
        `,
        { filename: 'korutin.py' },
      ),
      code(
        'text',
        `
        $ python3 korutin.py
        coroutine
        halo Bogor
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Memanggil `sapa("Bogor")` tidak mencetak apa pun dan tidak mengembalikan teks. Hasilnya objek bertipe coroutine, janji pekerjaan yang belum dikerjakan. Dokumentasi asyncio menyebut memanggil coroutine saja tidak menjadwalkannya untuk dijalankan. `asyncio.run` yang menjalankannya. Ia membuat event loop, menjalankan coroutine itu sampai selesai, mengembalikan hasilnya, lalu menutup event loop.',
      ),

      h2('2. await satu per satu'),
      code(
        'python',
        `
        import asyncio
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"]


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(0.3)  # stands in for waiting on the branch server
            return f"laporan {cabang} terkirim"


        async def main() -> None:
            mulai = time.perf_counter()
            for cabang in CABANG:
                print(await kirim_laporan(cabang))
            print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")


        asyncio.run(main())
        `,
        { filename: 'kirim_urut.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_urut.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        selesai dalam 1.2 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`asyncio.sleep` adalah versi async dari `time.sleep`, dan di sini menggantikan waktu menunggu server cabang. `await` menunggu satu pengiriman sampai selesai sebelum baris berikutnya berjalan, sehingga keempatnya tetap berurutan, 1,2 detik. Menulis `async` dan `await` saja tidak membuat apa pun berjalan bersamaan.',
      ),

      h2('3. asyncio.gather'),
      code(
        'python',
        `
        import asyncio
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"]


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(0.3)  # stands in for waiting on the branch server
            return f"laporan {cabang} terkirim"


        async def main() -> None:
            mulai = time.perf_counter()
            semua = await asyncio.gather(*(kirim_laporan(cabang) for cabang in CABANG))
            for baris in semua:
                print(baris)
            print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")


        asyncio.run(main())
        `,
        { filename: 'kirim_gather.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_gather.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        selesai dalam 0.3 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`asyncio.gather` menerima beberapa coroutine sekaligus, menjadwalkan semuanya sebagai task, lalu menunggu sampai semuanya selesai. Bintang di depan generator membongkarnya menjadi argumen terpisah, cara yang sama dengan sub-bab 5.2 Python Dasar. Keempat waktu tunggu kini bertumpuk, 0,3 detik, persis seperti thread di sub-bab 6.2, tetapi tanpa thread tambahan. Dokumentasi `gather` menyebut urutan hasilnya mengikuti urutan masukan, sama seperti `map` di executor.',
      ),

      h2('4. Task dan giliran di event loop'),
      code(
        'python',
        `
        import asyncio

        JEDA = {"Bogor": 0.3, "Makassar": 0.1, "Medan": 0.2}


        async def kirim_laporan(cabang: str) -> str:
            print(f"mulai {cabang}")
            await asyncio.sleep(JEDA[cabang])
            print(f"selesai {cabang}")
            return cabang


        async def main() -> None:
            semua = [asyncio.create_task(kirim_laporan(cabang)) for cabang in JEDA]
            print("tiga tugas dibuat")
            hasil = [await tugas for tugas in semua]
            print("urutan hasil:", hasil)


        asyncio.run(main())
        `,
        { filename: 'tugas.py' },
      ),
      code(
        'text',
        `
        $ python3 tugas.py
        tiga tugas dibuat
        mulai Bogor
        mulai Makassar
        mulai Medan
        selesai Makassar
        selesai Medan
        selesai Bogor
        urutan hasil: ['Bogor', 'Makassar', 'Medan']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Keluaran ini memperlihatkan cara event loop bekerja. `asyncio.create_task` menjadwalkan ketiga coroutine, tetapi belum ada yang berjalan, sehingga tiga tugas dibuat tercetak lebih dulu. Ketiganya baru mulai saat `main` menyerahkan giliran di `await` pertama. Masing-masing mencetak mulai, lalu menyerahkan giliran di `asyncio.sleep`. Event loop membangunkan yang jedanya paling pendek lebih dulu, Makassar, lalu Medan, lalu Bogor.',
      ),
      p(
        'Urutan selesainya berbeda dari urutan hasil. List `hasil` tetap Bogor, Makassar, Medan, karena `await` dijalankan pada task sesuai urutan dibuatnya. Semua ini terjadi di satu thread, sehingga tidak ada dua baris kode Python yang berjalan pada saat yang sama. Kode di antara dua `await` tidak pernah disela task lain, sehingga race condition seperti di 6.2 tidak bisa terjadi di bagian itu. Dokumentasi `create_task` juga meminta hasilnya selalu disimpan, seperti list `semua` di sini, karena event loop hanya menyimpan referensi lemah ke task, dan task yang tidak disimpan di mana pun bisa hilang sebelum selesai.',
      ),

      h2('5. Pemanggilan yang memblokir'),
      code(
        'python',
        `
        import asyncio
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"]


        async def kirim_laporan(cabang: str) -> str:
            time.sleep(0.3)  # a blocking call by mistake, not asyncio.sleep
            return f"laporan {cabang} terkirim"


        async def main() -> None:
            mulai = time.perf_counter()
            semua = await asyncio.gather(*(kirim_laporan(cabang) for cabang in CABANG))
            for baris in semua:
                print(baris)
            print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")


        asyncio.run(main())
        `,
        { filename: 'kirim_blokir.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_blokir.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        selesai dalam 1.2 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu baris berubah, `time.sleep` menggantikan `asyncio.sleep`, dan waktunya kembali 1,2 detik walaupun memakai `gather`. `time.sleep` tidak menyerahkan giliran. Ia menahan satu-satunya thread yang dipakai event loop, sehingga task lain tidak bisa berjalan sampai ia selesai. Dokumentasi Developing with asyncio menyebut kode yang memblokir tidak boleh dipanggil langsung, karena semua task lain ikut tertunda.',
      ),
      code(
        'python',
        `
        import asyncio
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"]


        def kirim_lama(cabang: str) -> str:
            """Library lama yang hanya punya versi biasa, bukan async."""
            time.sleep(0.3)
            return f"laporan {cabang} terkirim"


        async def main() -> None:
            mulai = time.perf_counter()
            semua = await asyncio.gather(*(asyncio.to_thread(kirim_lama, cabang) for cabang in CABANG))
            for baris in semua:
                print(baris)
            print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")


        asyncio.run(main())
        `,
        { filename: 'kirim_lama.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_lama.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        selesai dalam 0.3 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kadang library yang dipakai memang hanya punya versi biasa, seperti `kirim_lama`. `asyncio.to_thread` menjalankannya di thread terpisah dan mengembalikan coroutine yang bisa di-await, sehingga event loop tetap bebas. Dokumentasinya menyebut fungsi ini terutama untuk pekerjaan menunggu yang kalau tidak akan memblokir event loop. Untuk hitungan berat, pakai proses atau interpreter dari sub-bab 6.3.',
      ),

      h2('Coba sendiri'),
      p(
        'Program berikut sama dengan `kirim_gather.py`, tetapi daftar cabangnya dikalikan sepuluh menjadi empat puluh pengiriman, dan yang dicetak hanya jumlahnya. Tebak waktunya sebelum melihat jawabannya.',
      ),
      code(
        'python',
        `
        import asyncio
        import time

        CABANG = ["Bogor", "Makassar", "Medan", "Surabaya"] * 10


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(0.3)  # stands in for waiting on the branch server
            return f"laporan {cabang} terkirim"


        async def main() -> None:
            mulai = time.perf_counter()
            semua = await asyncio.gather(*(kirim_laporan(cabang) for cabang in CABANG))
            print(len(semua), "laporan terkirim")
            print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")


        asyncio.run(main())
        `,
        { filename: 'kirim_empat_puluh.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_empat_puluh.py
        40 laporan terkirim
        selesai dalam 0.3 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tetap 0,3 detik. Keempat puluh task menunggu bersamaan di satu thread, dan menunggu tidak menghabiskan prosesor. Inilah kekuatan asyncio untuk pekerjaan yang hampir seluruhnya menunggu, seperti memanggil banyak server sekaligus.',
      ),

      h2('Rangkuman'),
      ul(
        'Coroutine ditulis dengan `async def`, dan memanggilnya hanya menghasilkan objek coroutine sampai dijalankan `asyncio.run` atau di-await.',
        '`await` satu per satu tetap berurutan, sedangkan `asyncio.gather` dan `create_task` membuat waktu tunggu bertumpuk.',
        'Event loop menjalankan semua task di satu thread dan berganti giliran hanya di `await`.',
        'Pemanggilan yang memblokir seperti `time.sleep` menahan seluruh event loop, dan `asyncio.to_thread` memindahkannya ke thread lain.',
        'Simpan setiap task yang dibuat `create_task`, supaya tidak hilang sebelum selesai.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Malam ini server Medan sangat lambat, lima detik untuk satu jawaban. Tanpa batas waktu, `gather` menunggu yang paling lambat, dan seluruh pengiriman ikut tertahan lima detik. Dimas memberi setiap pengiriman batas satu detik.',
      ),
      code(
        'python',
        `
        import asyncio
        import time

        JEDA = {"Bogor": 0.3, "Makassar": 0.3, "Medan": 5.0, "Surabaya": 0.3}


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(JEDA[cabang])  # Medan's server answers very slowly tonight
            return f"laporan {cabang} terkirim"


        async def kirim_dengan_batas(cabang: str) -> str:
            try:
                async with asyncio.timeout(1.0):
                    return await kirim_laporan(cabang)
            except TimeoutError:
                return f"laporan {cabang} melewati batas 1 detik, kirim ulang nanti"


        async def main() -> None:
            mulai = time.perf_counter()
            semua = await asyncio.gather(*(kirim_dengan_batas(cabang) for cabang in JEDA))
            for baris in semua:
                print(baris)
            print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")


        asyncio.run(main())
        `,
        { filename: 'kirim_batas.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_batas.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan melewati batas 1 detik, kirim ulang nanti
        laporan Surabaya terkirim
        selesai dalam 1.0 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`asyncio.timeout(1.0)` adalah async context manager, sehingga dipakai dengan `async with`. Bila isi bloknya belum selesai dalam satu detik, pekerjaan di dalamnya dibatalkan dan `TimeoutError` dimunculkan, lalu ditangkap di `kirim_dengan_batas` dan diubah menjadi pesan. Tiga cabang lain terkirim normal, dan seluruh program selesai dalam 1,0 detik, bukan lima. Bu Rina mendapat laporan tiga cabang tepat waktu dan tahu Medan harus dikirim ulang.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import asyncio


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(0.3)
            return f"laporan {cabang} terkirim"


        async def main() -> None:
            hasil = kirim_laporan("Bogor")
            print(hasil)


        asyncio.run(main())
        `,
        { filename: 'lupa_await.py' },
      ),
      code(
        'text',
        `
        $ python3 lupa_await.py
        <coroutine object kirim_laporan at 0x7efdf6c42810>
        /usr/local/lib/python3.14/asyncio/events.py:94: RuntimeWarning: coroutine 'kirim_laporan' was never awaited
          self._context.run(self._callback, *self._args)
        RuntimeWarning: Enable tracemalloc to get the object allocation traceback
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`await` terlupa di depan `kirim_laporan("Bogor")`. Yang tercetak adalah objek coroutine, bukan laporan, dan pengirimannya tidak pernah terjadi. Python memberi peringatan coroutine was never awaited saat objek itu dibuang, dan dokumentasi Developing with asyncio menyebut peringatan ini sebagai tanda coroutine yang dipanggil tanpa di-await. Baris tracemalloc hanya saran untuk melacak tempat coroutine itu dibuat. Tambahkan `await`, atau jadikan task bila memang ingin berjalan di latar.',
      ),
      code(
        'text',
        `
        import asyncio


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(0.3)
            return f"laporan {cabang} terkirim"


        print(await kirim_laporan("Bogor"))
        `,
        { filename: 'await_luar.py' },
      ),
      code(
        'text',
        `
        $ python3 await_luar.py
          File "/home/dimas/belajar-python/await_luar.py", line 9
            print(await kirim_laporan("Bogor"))
                  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        SyntaxError: 'await' outside function
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`await` hanya boleh dipakai di dalam fungsi `async def`, dan Python menolaknya sebagai `SyntaxError` sebelum satu baris pun berjalan. Program async selalu punya satu coroutine utama, biasanya `main`, yang dijalankan dengan `asyncio.run(main())` di tingkat teratas.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`RuntimeWarning: coroutine 'kirim_laporan' was never awaited`",
            'Coroutine dipanggil tanpa `await`',
            'Tambahkan `await`, atau `asyncio.create_task`',
          ],
          [
            "`SyntaxError: 'await' outside function`",
            '`await` di luar `async def`',
            'Pindahkan ke coroutine dan jalankan dengan `asyncio.run`',
          ],
          [
            '`gather` tidak lebih cepat dari berurutan',
            'Ada pemanggilan yang memblokir, misalnya `time.sleep`',
            'Pakai versi async, atau `asyncio.to_thread`',
          ],
          [
            'Satu server lambat menahan semua',
            'Tidak ada batas waktu',
            '`async with asyncio.timeout(...)` per pekerjaan',
          ],
          [
            'Task berhenti di tengah jalan tanpa pesan',
            'Hasil `create_task` tidak disimpan',
            'Simpan task-nya di variabel atau list',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `async def` membuat fungsi berjalan bersamaan',
            'Namanya asynchronous',
            '`await` satu per satu tetap berurutan, yang bersamaan hanya lewat `gather` atau task',
          ],
          [
            'Memanggil `time.sleep` atau library lama di dalam coroutine',
            'Kodenya tetap jalan',
            'Seluruh event loop berhenti selama pemanggilan itu',
          ],
          [
            'Memakai asyncio untuk hitungan berat',
            'asyncio terkenal cepat',
            'Hitungan tidak pernah menyerahkan giliran, dan semuanya di satu thread',
          ],
          [
            'Membuat task tanpa menyimpannya',
            'Task sudah dijadwalkan',
            'Event loop hanya menyimpan referensi lemah, task bisa hilang',
          ],
        ],
      ),
      p(
        'Kesalahan pertama dan kedua adalah dua sisi aturan yang sama. Pekerjaan hanya bisa bergantian di titik `await`, sehingga waktu tunggu bertumpuk hanya bila setiap tunggu ditulis sebagai `await` pada sesuatu yang benar-benar async. Satu `time.sleep` yang terselip cukup untuk menghapus seluruh keuntungan, tanpa pesan error apa pun.',
      ),
      callout(
        'info',
        'Thread atau asyncio',
        'Keduanya untuk pekerjaan menunggu. asyncio lebih ringan dan tidak punya race condition di antara dua `await`, tetapi butuh library yang async. Thread bisa memakai library biasa apa pun, dengan harga kunci dan race condition. Sub-bab 6.5 melengkapi asyncio dengan TaskGroup, cara yang lebih aman untuk menangani pekerjaan yang gagal.',
      ),

      references(
        {
          label: 'Coroutines and Tasks — Coroutines',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#coroutine',
          source: 'Python Software Foundation',
        },
        {
          label: 'Runners — asyncio.run',
          href: 'https://docs.python.org/3.14/library/asyncio-runner.html#asyncio.run',
          source: 'Python Software Foundation',
        },
        {
          label: 'Coroutines and Tasks — asyncio.gather',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#asyncio.gather',
          source: 'Python Software Foundation',
        },
        {
          label: 'Coroutines and Tasks — asyncio.create_task',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#asyncio.create_task',
          source: 'Python Software Foundation',
        },
        {
          label: 'Coroutines and Tasks — asyncio.timeout',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#asyncio.timeout',
          source: 'Python Software Foundation',
        },
        {
          label: 'Developing with asyncio — Running Blocking Code',
          href: 'https://docs.python.org/3.14/library/asyncio-dev.html#running-blocking-code',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'asyncio-taskgroup',
    'TaskGroup dan ExceptionGroup',
    12,
    'Menjalankan sekelompok task dengan asyncio.TaskGroup yang menunggu semuanya selesai, melihat task lain dibatalkan saat satu gagal, membaca traceback ExceptionGroup, menangani kegagalan dengan except* lalu memeriksa keadaan setiap task, menguji kegagalan itu dengan pytest.RaisesGroup, dan memilih antara semua berhasil atau hasil sebagian.',
    [
      p(
        'Dokumentasi `asyncio.gather` di sub-bab 6.4 menyimpan satu kalimat yang mudah terlewat. Bila salah satu pekerjaan gagal, exception-nya langsung diteruskan ke yang menunggu `gather`, tetapi pekerjaan lain tidak dibatalkan dan terus berjalan. Program sudah menyerah, sementara pengiriman ke cabang lain masih berlangsung di latar tanpa ada yang menunggu hasilnya.',
      ),
      p(
        'Python 3.11 menambahkan `asyncio.TaskGroup` untuk masalah ini. Semua task di dalam grup selesai sebelum blok `async with` berakhir, dan bila satu gagal, sisanya dibatalkan. Kegagalan itu dikumpulkan dalam `ExceptionGroup`, dan di sinilah janji sub-bab 2.4 Python Menengah ditepati, bertemu lagi dengan `ExceptionGroup` dan `except*` saat membahas asyncio.',
      ),

      terms(
        {
          term: '`asyncio.TaskGroup`',
          meaning:
            'Async context manager yang menampung sekelompok task. Dokumentasinya menyebut semua task di-await saat blok `async with` berakhir.',
        },
        {
          term: 'pembatalan (cancellation)',
          meaning:
            'Menghentikan task yang sedang berjalan dengan memunculkan `asyncio.CancelledError` di titik `await` tempat ia menunggu.',
        },
        {
          term: '`ExceptionGroup`',
          meaning:
            'Exception yang membungkus beberapa exception sekaligus, dari sub-bab 2.4 Python Menengah. Isinya ada di atribut `exceptions`.',
        },
        {
          term: '`except*`',
          meaning:
            'Bentuk `except` untuk `ExceptionGroup`, yang menangkap exception di dalam grup berdasarkan jenisnya.',
        },
        {
          term: '`pytest.RaisesGroup`',
          meaning:
            'Pengganti `pytest.raises` untuk memeriksa bahwa sebuah kode memunculkan `ExceptionGroup` dengan isi tertentu.',
        },
      ),

      h2('1. TaskGroup'),
      code(
        'python',
        `
        """Kirim laporan ke semua cabang sekaligus dengan TaskGroup."""
        import asyncio

        JEDA = {"Bogor": 0.3, "Makassar": 0.1, "Medan": 0.2, "Surabaya": 0.4}
        MATI: set[str] = set()  # branches whose server is down, filled in by tests and demos


        async def kirim_laporan(cabang: str) -> str:
            await asyncio.sleep(JEDA[cabang])  # stands in for waiting on the branch server
            if cabang in MATI:
                raise ConnectionError(f"server {cabang} tidak menjawab")
            return f"laporan {cabang} terkirim"


        async def kirim_semua() -> list[str]:
            async with asyncio.TaskGroup() as grup:
                semua = [grup.create_task(kirim_laporan(cabang)) for cabang in JEDA]
            return [tugas.result() for tugas in semua]
        `,
        { filename: 'kirim_grup.py' },
      ),
      code(
        'python',
        `
        import asyncio
        import time

        from kirim_grup import kirim_semua

        mulai = time.perf_counter()
        for baris in asyncio.run(kirim_semua()):
            print(baris)
        print(f"selesai dalam {time.perf_counter() - mulai:.1f} detik")
        `,
        { filename: 'jalan.py' },
      ),
      code(
        'text',
        `
        $ python3 jalan.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        laporan Medan terkirim
        laporan Surabaya terkirim
        selesai dalam 0.4 detik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`grup.create_task` membuat task di dalam grup, dengan bentuk yang sama dengan `asyncio.create_task`. Blok `async with` baru selesai setelah keempat task selesai, sehingga sesudahnya `result()` aman dipanggil untuk setiap task. Jedanya berbeda-beda, tetapi semuanya berjalan bersamaan, sehingga totalnya 0,4 detik, sama dengan cabang paling lambat, Surabaya. Set `MATI` masih kosong. Isinya diatur dari luar untuk menirukan server yang mati, oleh demo di bawah dan oleh uji di bagian 4.',
      ),

      h2('2. Saat satu task gagal'),
      code(
        'python',
        `
        import asyncio

        import kirim_grup

        kirim_grup.MATI.add("Medan")
        asyncio.run(kirim_grup.kirim_semua())
        `,
        { filename: 'jalan_gagal.py' },
      ),
      code(
        'text',
        `
        $ python3 jalan_gagal.py
          + Exception Group Traceback (most recent call last):
          |   File "/home/dimas/belajar-python/jalan_gagal.py", line 6, in <module>
          |     asyncio.run(kirim_grup.kirim_semua())
          |     ~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/runners.py", line 205, in run
          |     return runner.run(main)
          |            ~~~~~~~~~~^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/runners.py", line 128, in run
          |     return self._loop.run_until_complete(task)
          |            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/base_events.py", line 720, in run_until_complete
          |     return future.result()
          |            ~~~~~~~~~~~~~^^
          |   File "/home/dimas/belajar-python/kirim_grup.py", line 16, in kirim_semua
          |     async with asyncio.TaskGroup() as grup:
          |                ~~~~~~~~~~~~~~~~~^^
          |   File "/usr/local/lib/python3.14/asyncio/taskgroups.py", line 72, in __aexit__
          |     return await self._aexit(et, exc)
          |            ^^^^^^^^^^^^^^^^^^^^^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/taskgroups.py", line 174, in _aexit
          |     raise BaseExceptionGroup(
          |     ...<2 lines>...
          |     ) from None
          | ExceptionGroup: unhandled errors in a TaskGroup (1 sub-exception)
          +-+---------------- 1 ----------------
            | Traceback (most recent call last):
            |   File "/home/dimas/belajar-python/kirim_grup.py", line 11, in kirim_laporan
            |     raise ConnectionError(f"server {cabang} tidak menjawab")
            | ConnectionError: server Medan tidak menjawab
            +------------------------------------
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Traceback `ExceptionGroup` punya bentuk sendiri. Bagian luar, ditandai garis tegak di kiri, adalah perjalanan grup itu dari `TaskGroup` sampai `asyncio.run`, dan baris terakhirnya menyebut unhandled errors in a TaskGroup dengan satu sub-exception. Di bawahnya ada kotak bernomor 1 berisi traceback exception aslinya, `ConnectionError` dari `kirim_laporan`. Bila ada beberapa kegagalan, setiap kegagalan mendapat kotak bernomor sendiri.',
      ),
      p(
        'Dokumentasi `TaskGroup` menjelaskan urutannya. Saat pertama kali ada task yang gagal dengan exception selain `CancelledError`, task lain di grup itu dibatalkan. Setelah semua task selesai, termasuk yang dibatalkan, kegagalannya digabung menjadi `ExceptionGroup` lalu dimunculkan. Grup selalu dipakai walaupun hanya ada satu kegagalan, sehingga cara menangkapnya selalu sama.',
      ),

      h2('3. except* dan keadaan setiap task'),
      code(
        'python',
        `
        import asyncio

        import kirim_grup
        from kirim_grup import JEDA, kirim_laporan


        def keadaan(tugas: asyncio.Task[str]) -> str:
            if tugas.cancelled():
                return "dibatalkan"
            if tugas.exception() is not None:
                return "gagal"
            return "terkirim"


        async def main() -> None:
            semua: dict[str, asyncio.Task[str]] = {}
            try:
                async with asyncio.TaskGroup() as grup:
                    for cabang in JEDA:
                        semua[cabang] = grup.create_task(kirim_laporan(cabang))
            except* ConnectionError as kelompok:
                for err in kelompok.exceptions:
                    print("ditangkap:", err)
            for cabang, tugas in semua.items():
                print(f"{cabang:<9} {keadaan(tugas)}")


        kirim_grup.MATI.add("Medan")
        asyncio.run(main())
        `,
        { filename: 'status.py' },
      ),
      code(
        'text',
        `
        $ python3 status.py
        ditangkap: server Medan tidak menjawab
        Bogor     dibatalkan
        Makassar  terkirim
        Medan     gagal
        Surabaya  dibatalkan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`except* ConnectionError` menangkap setiap `ConnectionError` di dalam grup, dan `kelompok.exceptions` berisi exception-exception itu. Setelah grup selesai, keadaan setiap task dibaca. `cancelled()` bernilai benar untuk task yang dibatalkan, dan `exception()` mengembalikan exception dari task yang gagal, atau `None` bila task itu berhasil.',
      ),
      p(
        'Keadaannya cocok dengan jedanya. Makassar selesai di 0,1 detik, sebelum Medan gagal di 0,2 detik, sehingga laporannya sudah terkirim. Bogor dan Surabaya masih menunggu saat Medan gagal, sehingga keduanya dibatalkan. Keadaan dibaca dari task setelah grup selesai, bukan dicetak dari dalam task saat dibatalkan, karena urutan pembatalan di dalam grup tidak dijamin, sedangkan dict `semua` selalu urut.',
      ),
      table(
        ['', '`asyncio.gather`', '`asyncio.TaskGroup`'],
        [
          [
            'Satu pekerjaan gagal',
            'Exception pertama langsung diteruskan',
            'Task lain dibatalkan, lalu kegagalan digabung',
          ],
          ['Pekerjaan lain', 'Tidak dibatalkan, terus berjalan', 'Dibatalkan'],
          ['Jenis exception yang muncul', 'Exception aslinya', '`ExceptionGroup`'],
          ['Ditangkap dengan', '`except ConnectionError`', '`except* ConnectionError`'],
        ],
      ),

      h2('4. Menguji dengan pytest.RaisesGroup'),
      code(
        'python',
        `
        import asyncio

        import pytest

        import kirim_grup


        def test_semua_terkirim() -> None:
            hasil = asyncio.run(kirim_grup.kirim_semua())
            assert hasil[1] == "laporan Makassar terkirim"
            assert len(hasil) == 4


        def test_medan_mati(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.setattr(kirim_grup, "MATI", {"Medan"})
            with pytest.RaisesGroup(pytest.RaisesExc(ConnectionError, match="Medan")):
                asyncio.run(kirim_grup.kirim_semua())
        `,
        { filename: 'test_kirim.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_kirim.py
        ..                                                                       [100%]
        2 passed in 0.62s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi uji pytest biasa bisa menjalankan coroutine dengan `asyncio.run`. Uji kedua memakai `monkeypatch.setattr` dari sub-bab 4.4 untuk mengganti set `MATI` selama satu uji. Dokumentasi pytest menyediakan `pytest.RaisesGroup` untuk exception group. Argumennya jenis exception yang harus ada di dalam grup, dan `pytest.RaisesExc` menambahkan syarat pesan lewat `match`, sama seperti `pytest.raises` di sub-bab 4.3.',
      ),

      h2('Coba sendiri'),
      p(
        'Kali ini server Makassar yang mati, cabang dengan jeda paling pendek. Tebak keadaan keempat cabang sebelum melihat jawabannya.',
      ),
      code(
        'python',
        `
        import asyncio

        import kirim_grup
        from kirim_grup import JEDA, kirim_laporan


        def keadaan(tugas: asyncio.Task[str]) -> str:
            if tugas.cancelled():
                return "dibatalkan"
            if tugas.exception() is not None:
                return "gagal"
            return "terkirim"


        async def main() -> None:
            semua: dict[str, asyncio.Task[str]] = {}
            try:
                async with asyncio.TaskGroup() as grup:
                    for cabang in JEDA:
                        semua[cabang] = grup.create_task(kirim_laporan(cabang))
            except* ConnectionError as kelompok:
                for err in kelompok.exceptions:
                    print("ditangkap:", err)
            for cabang, tugas in semua.items():
                print(f"{cabang:<9} {keadaan(tugas)}")


        kirim_grup.MATI.add("Makassar")
        asyncio.run(main())
        `,
        { filename: 'status_makassar.py' },
      ),
      code(
        'text',
        `
        $ python3 status_makassar.py
        ditangkap: server Makassar tidak menjawab
        Bogor     dibatalkan
        Makassar  gagal
        Medan     dibatalkan
        Surabaya  dibatalkan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Makassar gagal di 0,1 detik, saat ketiga cabang lain masih menunggu, sehingga ketiganya dibatalkan. Tidak satu laporan pun terkirim, walaupun hanya satu server yang mati. Inilah sifat `TaskGroup`, semua berhasil atau tidak ada yang dilanjutkan.',
      ),

      h2('Rangkuman'),
      ul(
        '`asyncio.TaskGroup` menunggu semua task-nya selesai sebelum blok `async with` berakhir.',
        'Saat satu task gagal, task lain di grup dibatalkan, dan kegagalannya dimunculkan sebagai `ExceptionGroup`.',
        'Traceback `ExceptionGroup` menampilkan setiap sub-exception di kotak bernomor sendiri.',
        '`except*` menangkap exception di dalam grup, dan `cancelled()` serta `exception()` membaca keadaan setiap task.',
        '`pytest.RaisesGroup` dan `pytest.RaisesExc` menguji kode yang memunculkan `ExceptionGroup`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina keberatan dengan sifat semua atau tidak sama sekali tadi. Bila server Medan mati, ia tetap ingin laporan cabang lain terkirim. Dimas menyadari bahwa kegagalan satu cabang di sini bukan alasan membatalkan cabang lain, sehingga kegagalan itu ditangani di dalam setiap task, sebelum sempat sampai ke grup.',
      ),
      code(
        'python',
        `
        import asyncio

        import kirim_grup
        from kirim_grup import JEDA, kirim_laporan


        async def kirim_aman(cabang: str) -> str:
            try:
                return await kirim_laporan(cabang)
            except ConnectionError as err:
                return f"gagal, {err}"


        async def main() -> None:
            async with asyncio.TaskGroup() as grup:
                semua = [grup.create_task(kirim_aman(cabang)) for cabang in JEDA]
            for tugas in semua:
                print(tugas.result())


        kirim_grup.MATI.add("Medan")
        asyncio.run(main())
        `,
        { filename: 'kirim_aman.py' },
      ),
      code(
        'text',
        `
        $ python3 kirim_aman.py
        laporan Bogor terkirim
        laporan Makassar terkirim
        gagal, server Medan tidak menjawab
        laporan Surabaya terkirim
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`kirim_aman` menangkap `ConnectionError` dari satu cabang lalu mengembalikannya sebagai teks. Tidak ada task yang gagal, sehingga grup tidak membatalkan siapa pun, dan ketiga cabang lain terkirim. Pilihan ini adalah keputusan desain, bukan perbaikan teknis. Bila hasil sebagian tidak ada artinya, misalnya rekap yang harus mencakup semua cabang, biarkan `TaskGroup` membatalkan semuanya. Bila setiap pekerjaan berdiri sendiri, tangani kegagalannya di dalam task.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import asyncio

        import pytest

        import kirim_grup


        def test_medan_mati(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.setattr(kirim_grup, "MATI", {"Medan"})
            with pytest.raises(ConnectionError):
                asyncio.run(kirim_grup.kirim_semua())
        `,
        { filename: 'test_salah.py' },
      ),
      code(
        'text',
        `
        $ pytest -q --tb=short test_salah.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        _______________________________ test_medan_mati ________________________________
          + Exception Group Traceback (most recent call last):
          |   File "/home/dimas/belajar-python/test_salah.py", line 11, in test_medan_mati
          |     asyncio.run(kirim_grup.kirim_semua())
          |     ~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/runners.py", line 205, in run
          |     return runner.run(main)
          |            ~~~~~~~~~~^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/runners.py", line 128, in run
          |     return self._loop.run_until_complete(task)
          |            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/base_events.py", line 720, in run_until_complete
          |     return future.result()
          |            ~~~~~~~~~~~~~^^
          |   File "/home/dimas/belajar-python/kirim_grup.py", line 16, in kirim_semua
          |     async with asyncio.TaskGroup() as grup:
          |                ~~~~~~~~~~~~~~~~~^^
          |   File "/usr/local/lib/python3.14/asyncio/taskgroups.py", line 72, in __aexit__
          |     return await self._aexit(et, exc)
          |            ^^^^^^^^^^^^^^^^^^^^^^^^^^
          |   File "/usr/local/lib/python3.14/asyncio/taskgroups.py", line 174, in _aexit
          |     raise BaseExceptionGroup(
          |     ...<2 lines>...
          |     ) from None
          | ExceptionGroup: unhandled errors in a TaskGroup (1 sub-exception)
          +-+---------------- 1 ----------------
            | Traceback (most recent call last):
            |   File "/home/dimas/belajar-python/kirim_grup.py", line 11, in kirim_laporan
            |     raise ConnectionError(f"server {cabang} tidak menjawab")
            | ConnectionError: server Medan tidak menjawab
            +------------------------------------
        =========================== short test summary info ============================
        FAILED test_salah.py::test_medan_mati - ConnectionError('server Medan tidak menjawab') [single exception in Excepti...
        1 failed in 0.22s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji ini memakai `pytest.raises(ConnectionError)` seperti di Bab 4, dan gagal. Yang dimunculkan `TaskGroup` adalah `ExceptionGroup`, bukan `ConnectionError`, sehingga `pytest.raises` tidak menangkapnya dan uji gagal dengan traceback grup tadi. Ringkasan di baris FAILED bahkan memberi petunjuk, single exception in ExceptionGroup, walaupun terpotong lebar terminal. Dokumentasi pytest menyebut `RaisesGroup` ketat soal struktur, berbeda dari `except*`, sehingga yang benar adalah bentuk di `test_kirim.py`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ExceptionGroup: unhandled errors in a TaskGroup`',
            'Ada task yang gagal dan tidak ditangani',
            'Tangkap dengan `except*`, atau tangani di dalam task',
          ],
          [
            '`except ConnectionError` tidak menangkap apa pun',
            'Yang dimunculkan adalah grup, bukan exception aslinya',
            '`except* ConnectionError`',
          ],
          [
            '`pytest.raises` gagal dengan traceback grup',
            'Uji mengharapkan exception tunggal',
            '`pytest.RaisesGroup(ConnectionError)`',
          ],
          [
            'Laporan cabang lain tidak terkirim',
            'Satu kegagalan membatalkan seluruh grup',
            'Tangani kegagalan di dalam task bila hasil sebagian berguna',
          ],
          [
            'Urutan pesan pembatalan berubah setiap dijalankan',
            'Urutan pembatalan di dalam grup tidak dijamin',
            'Baca keadaan task setelah grup selesai',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `gather` lalu mengira pekerjaan lain berhenti saat satu gagal',
            'Program sudah menampilkan error',
            'Menurut dokumentasi, pekerjaan lain terus berjalan tanpa ada yang menunggu',
          ],
          [
            'Menangkap `ExceptionGroup` dengan `except` biasa per jenis aslinya',
            'Yang gagal memang `ConnectionError`',
            'Jenis yang dimunculkan adalah grup, sehingga `except` itu tidak cocok',
          ],
          [
            'Menelan `CancelledError` di dalam task',
            'Supaya task tidak berhenti',
            'Menurut dokumentasi, TaskGroup dan `asyncio.timeout` bisa berperilaku salah',
          ],
          [
            'Memakai `TaskGroup` untuk pekerjaan yang saling lepas',
            'Lebih aman dari `gather`',
            'Satu kegagalan membatalkan pekerjaan lain yang sebenarnya bisa selesai',
          ],
        ],
      ),
      p(
        'Baris ketiga tidak diperlihatkan di atas, dan bagian Task Cancellation di dokumentasi asyncio menjelaskan alasannya. `TaskGroup` dan `asyncio.timeout` dibangun di atas pembatalan, dan keduanya bisa berperilaku salah bila sebuah coroutine menelan `CancelledError`. Bila sebuah task perlu membersihkan sesuatu saat dibatalkan, pakai `finally`, atau tangkap lalu `raise` lagi supaya pembatalannya tetap sampai.',
      ),
      callout(
        'info',
        'Python Mahir selesai',
        'Program laporan Kopi Pagi kini bertipe, teruji, terpasang sebagai package, dan pengirimannya ke semua cabang berjalan bersamaan dengan kegagalan yang tertangani. Jalur Python selesai di sini. Langkah berikutnya adalah membaca dokumentasi resmi library yang kamu butuhkan dengan kebiasaan yang sama, menjalankan setiap contoh, mengukur sebelum mempercepat, dan menguji jalur gagalnya.',
      ),

      references(
        {
          label: 'Coroutines and Tasks — Task groups',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#asyncio.TaskGroup',
          source: 'Python Software Foundation',
        },
        {
          label: 'Coroutines and Tasks — asyncio.gather',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#asyncio.gather',
          source: 'Python Software Foundation',
        },
        {
          label: 'Coroutines and Tasks — Task Cancellation',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#task-cancellation',
          source: 'Python Software Foundation',
        },
        {
          label: 'Coroutines and Tasks — Task.cancelled',
          href: 'https://docs.python.org/3.14/library/asyncio-task.html#asyncio.Task.cancelled',
          source: 'Python Software Foundation',
        },
        {
          label: 'Built-in Exceptions — Exception groups',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#exception-groups',
          source: 'Python Software Foundation',
        },
        {
          label: 'The Python Tutorial — Raising and Handling Multiple Unrelated Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#raising-and-handling-multiple-unrelated-exceptions',
          source: 'Python Software Foundation',
        },
        {
          label: 'pytest: Assertions about expected exception groups',
          href: 'https://docs.pytest.org/en/stable/how-to/assert.html#assertions-about-expected-exception-groups',
          source: 'pytest',
        },
      ),
    ],
  ),
];
