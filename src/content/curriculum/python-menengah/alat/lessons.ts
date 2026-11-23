import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Menengah — Chapter 5, four lessons.
 *
 * The standard library tools a working program reaches for every day: collections for counting
 * and grouping, regular expressions for text with a pattern, argparse for the command line, and a
 * practice lesson that rebuilds the daily report from 3.6 as a command-line tool with all of them.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python.
 */
export const lessons: LessonDraft[] = [
  written(
    'collections',
    'Counter, defaultdict, dan deque',
    11,
    'Menghitung dengan Counter termasuk most_common dan total, menjumlahkan hitungan dua shift, mengelompokkan dengan defaultdict, menyimpan beberapa pesanan terakhir dan antrean dengan deque, menyimpan hitungan ke JSON, lalu menulis ulang jam tersibuk praktik 3.6 dengan Counter.',
    [
      p(
        'Sejak sub-bab 4.3 Python Dasar, Dimas menghitung apa saja dengan pola yang sama, dict kosong, lalu `hitung.get(kode, 0) + 1` di setiap putaran. Pola itu muncul lagi di praktik 3.6 untuk jam tersibuk, dan Bu Rina kini ingin tiga menu terlaris setiap hari. Mengurutkan dict hitungan lalu memotong tiga teratas terasa terlalu panjang untuk pertanyaan sesederhana itu.',
      ),
      p(
        'Modul `collections` dari standard library menyediakan wadah khusus untuk pekerjaan seperti ini. Sub-bab ini membahas tiga yang paling sering dipakai, yaitu `Counter` untuk menghitung, `defaultdict` untuk mengelompokkan, dan `deque` untuk antrean dan riwayat pendek. Di akhir, janji praktik 3.6 ditepati dengan menghitung jam tersibuk memakai `Counter`.',
      ),

      terms(
        {
          term: '`Counter`',
          meaning:
            'Turunan dict untuk menghitung, dengan kunci berupa barang yang dihitung dan nilai berupa hitungannya. Kunci yang belum ada bernilai 0, bukan `KeyError`.',
        },
        {
          term: '`most_common`',
          meaning:
            'Method `Counter` yang memberi list pasangan barang dan hitungannya, dari yang paling banyak. `most_common(3)` memberi tiga teratas.',
        },
        {
          term: '`defaultdict`',
          meaning:
            'Turunan dict yang membuat nilai bawaan otomatis untuk kunci yang belum ada, memakai fungsi yang diberikan, misalnya `defaultdict(list)` membuat list kosong.',
        },
        {
          term: '`deque`',
          meaning:
            'Wadah seperti list yang cepat ditambah dan dikurangi dari kedua ujung, dibaca deck. Dengan `maxlen`, isi terlama otomatis dibuang saat penuh.',
        },
        {
          term: 'antrean (queue)',
          meaning:
            'Urutan yang dilayani dari yang paling dulu datang, seperti meja yang menunggu pesanannya. Yang pertama masuk adalah yang pertama keluar.',
        },
      ),

      h2('1. Counter untuk menghitung'),
      code(
        'python',
        `
        from collections import Counter

        pesanan = ["KP-01", "MK-05", "KP-01", "KP-03", "KP-01", "MK-05"]
        terjual = Counter(pesanan)
        print(terjual)
        print(terjual["KP-01"], terjual["KP-09"])
        print(terjual.most_common(2))
        print(terjual.total())
        `,
        { filename: 'hitung.py' },
      ),
      code(
        'text',
        `
        $ python hitung.py
        Counter({'KP-01': 3, 'MK-05': 2, 'KP-03': 1})
        3 0
        [('KP-01', 3), ('MK-05', 2)]
        6
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Counter(pesanan)` menghitung setiap kode di list dalam satu baris, menggantikan perulangan dengan `get` dari Python Dasar. Hasilnya tercetak dari hitungan terbesar. Dokumentasi menyebut `Counter` bekerja seperti dict, kecuali untuk barang yang tidak ada, yang bernilai 0 alih-alih memunculkan `KeyError`, sehingga `terjual["KP-09"]` aman dibaca. `most_common(2)` memberi dua kode terbanyak, dan `total()` menjumlahkan semua hitungan, method yang ada sejak Python 3.10.',
      ),

      h2('2. Menambah hitungan dan menggabungkan Counter'),
      code(
        'python',
        `
        from collections import Counter

        pagi = Counter()
        for kode, jumlah in [("KP-01", 2), ("MK-05", 1), ("KP-01", 3)]:
            pagi[kode] += jumlah
        siang = Counter({"KP-03": 4, "KP-01": 1})
        print("Pagi :", pagi)
        print("Siang:", siang)
        print("Total:", pagi + siang)
        print("Selisih:", pagi - siang)
        `,
        { filename: 'gabung.py' },
      ),
      code(
        'text',
        `
        $ python gabung.py
        Pagi : Counter({'KP-01': 5, 'MK-05': 1})
        Siang: Counter({'KP-03': 4, 'KP-01': 1})
        Total: Counter({'KP-01': 6, 'KP-03': 4, 'MK-05': 1})
        Selisih: Counter({'KP-01': 4, 'MK-05': 1})
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`pagi[kode] += jumlah` bekerja walaupun kode itu belum pernah dihitung, karena nilai awalnya 0. Pola ini cocok untuk menghitung porsi, bukan hanya banyaknya kemunculan. `Counter` juga bisa dibuat dari dict yang sudah berisi hitungan, seperti `siang`.',
      ),
      p(
        'Dokumentasi menyebut penjumlahan dua `Counter` menjumlahkan hitungan untuk kunci yang sama, sehingga `pagi + siang` memberi total sehari. Pengurangan menghasilkan selisihnya, tetapi perhatikan hasilnya. KP-03 tidak muncul, padahal selisihnya minus 4. Dokumentasi menyebut operasi seperti ini hanya menyimpan hitungan yang lebih dari nol. Bila hitungan minus memang dibutuhkan, pakai method `subtract` yang menyimpan semua hasil.',
      ),

      h2('3. defaultdict untuk mengelompokkan'),
      code(
        'python',
        `
        from collections import defaultdict

        transaksi = [(1, "KP-01"), (2, "KP-03"), (1, "MK-05"), (3, "KP-01"), (1, "KP-03")]
        per_meja = defaultdict(list)
        for meja, kode in transaksi:
            per_meja[meja].append(kode)
        print(dict(per_meja))
        print(per_meja[4])
        print(per_meja.get(5), 5 in per_meja, 4 in per_meja)
        `,
        { filename: 'per_meja.py' },
      ),
      code(
        'text',
        `
        $ python per_meja.py
        {1: ['KP-01', 'MK-05', 'KP-03'], 2: ['KP-03'], 3: ['KP-01']}
        []
        None False True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`defaultdict(list)` membuat list kosong setiap kali kunci baru dipakai, sehingga `per_meja[meja].append(kode)` langsung bekerja tanpa memeriksa apakah meja itu sudah ada. Argumennya fungsi `list`, tanpa kurung, yang dipanggil saat dibutuhkan, sama seperti `default_factory` di dataclass sub-bab 4.5.',
      ),
      p(
        'Dua baris terakhir memperlihatkan efek sampingnya. Membaca `per_meja[4]` membuat kunci 4 dengan list kosong, sehingga `4 in per_meja` menjadi True. Dokumentasi menyebut nilai bawaan hanya dibuat oleh pembacaan dengan kurung siku, sedangkan `get` tetap mengembalikan None seperti dict biasa dan tidak membuat kunci. Untuk sekadar memeriksa, pakai `in` atau `get`.',
      ),

      h2('4. deque untuk riwayat pendek dan antrean'),
      code(
        'python',
        `
        from collections import deque

        terakhir = deque(maxlen=3)
        for kode in ["KP-01", "MK-05", "KP-03", "KP-04", "KP-01"]:
            terakhir.append(kode)
            print(list(terakhir))

        antrean = deque(["meja 1", "meja 2"])
        antrean.append("meja 3")
        print("Dilayani:", antrean.popleft())
        print("Menunggu:", list(antrean))
        `,
        { filename: 'antrean.py' },
      ),
      code(
        'text',
        `
        $ python antrean.py
        ['KP-01']
        ['KP-01', 'MK-05']
        ['KP-01', 'MK-05', 'KP-03']
        ['MK-05', 'KP-03', 'KP-04']
        ['KP-03', 'KP-04', 'KP-01']
        Dilayani: meja 1
        Menunggu: ['meja 2', 'meja 3']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`deque(maxlen=3)` menyimpan paling banyak tiga isi. Saat isi keempat ditambahkan, isi terlama di ujung lain otomatis dibuang, sehingga `terakhir` selalu berisi tiga pesanan terbaru untuk layar dapur. Dokumentasi menyebut deque dengan panjang terbatas berguna untuk melacak transaksi saat hanya aktivitas terbaru yang penting.',
      ),
      p(
        'Antrean meja memakai `append` untuk yang datang dan `popleft` untuk yang dilayani, sehingga meja yang paling dulu datang dilayani lebih dulu. List juga bisa melakukannya dengan `pop(0)`, tetapi dokumentasi menyebut operasi di awal list lebih mahal karena isi lain ikut digeser, sedangkan deque cepat di kedua ujungnya.',
      ),

      h2('5. Menyimpan hitungan ke JSON'),
      p(
        'Bu Rina ingin membandingkan porsi terjual hari ini dengan hari-hari sebelumnya, sehingga hitungan harian perlu disimpan ke file. `Counter` adalah turunan dict, dan dict dengan kunci string langsung bisa menjadi JSON seperti di sub-bab 3.4.',
      ),
      code(
        'python',
        `
        import json
        from collections import Counter
        from pathlib import Path

        porsi = Counter({"KP-01": 5, "MK-05": 3, "KP-03": 1})
        Path("porsi-2026-11-21.json").write_text(json.dumps(porsi), encoding="utf-8")

        dimuat = Counter(json.loads(Path("porsi-2026-11-21.json").read_text(encoding="utf-8")))
        print(type(dimuat).__name__, dimuat)
        print(dimuat == porsi)
        kemarin = Counter({"KP-01": 4, "KP-03": 3})
        print("Dua hari:", (dimuat + kemarin).most_common(2))
        `,
        { filename: 'simpan_porsi.py' },
      ),
      code(
        'text',
        `
        $ python simpan_porsi.py
        Counter Counter({'KP-01': 5, 'MK-05': 3, 'KP-03': 1})
        True
        Dua hari: [('KP-01', 9), ('KP-03', 4)]
        $ cat porsi-2026-11-21.json
        {"KP-01": 5, "MK-05": 3, "KP-03": 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`json.dumps(porsi)` menulis `Counter` sebagai object JSON biasa, dan isi file-nya sama dengan dict apa pun. Saat dibaca, `json.loads` mengembalikan dict biasa, bukan `Counter`, karena JSON tidak menyimpan jenis class. Membungkusnya dengan `Counter(...)` mengembalikan kemampuan menghitung, sehingga `dimuat == porsi` bernilai True dan dua hari bisa langsung dijumlahkan. KP-01 terjual 9 porsi selama dua hari, disusul KP-03 dengan 4 porsi.',
      ),
      p(
        'Pola ini membuat riwayat penjualan cukup disimpan sebagai satu file JSON per hari dengan nama ISO 8601 seperti di sub-bab 3.2, lalu dijumlahkan kapan saja. Kunci harus berupa string supaya kembali utuh, pelajaran yang sama dengan bagian Coba sendiri di sub-bab 3.4.',
      ),

      h2('Coba sendiri'),
      p('Dua kode muncul sama banyak. Tebak urutannya di hasil `most_common(2)`.'),
      code(
        'python',
        `
        from collections import Counter

        print(Counter(["MK-05", "KP-01", "KP-03", "KP-01", "MK-05"]).most_common(2))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        [('MK-05', 2), ('KP-01', 2)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'MK-05 dan KP-01 sama-sama dua kali. Dokumentasi menyebut barang dengan hitungan sama diurutkan menurut kemunculan pertamanya, dan MK-05 muncul lebih dulu di list. Bila laporan butuh urutan lain untuk hitungan yang sama, misalnya urut kode, urutkan sendiri dengan `sorted` dan `key`.',
      ),

      h2('Rangkuman'),
      ul(
        '`Counter(barang)` menghitung dalam satu baris, kunci yang belum ada bernilai 0, dan `most_common(n)` memberi n teratas.',
        '`hitung[kunci] += jumlah` bekerja tanpa memeriksa kunci, dan `total()` menjumlahkan semua hitungan.',
        'Penjumlahan dan pengurangan `Counter` hanya menyimpan hitungan yang lebih dari nol.',
        '`defaultdict(list)` mengelompokkan tanpa memeriksa kunci, tetapi pembacaan dengan kurung siku ikut membuat kunci baru.',
        '`deque(maxlen=n)` menyimpan n isi terbaru, dan `popleft` melayani antrean dari yang paling dulu datang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Praktik 3.6 menghitung jam tersibuk dengan dict dan `max`, dan menjanjikan cara yang lebih ringkas di bab ini. Dimas menulis ulang perhitungannya dengan dua `Counter`, satu untuk transaksi per jam dan satu untuk porsi per menu.',
      ),
      code(
        'text',
        `
        id,waktu,kode,jumlah
        T001,2026-11-21T00:05:00+00:00,KP-01,2
        T002,2026-11-21T00:12:00+00:00,MK-05,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T006,2026-11-21T01:45:00+00:00,KP-01,3
        T007,2026-11-21T05:30:00+00:00,KP-04,1
        T008,2026-11-21T05:50:00+00:00,MK-05,2
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv
        from collections import Counter
        from datetime import datetime
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")

        per_jam = Counter()
        porsi = Counter()
        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            for baris in csv.DictReader(f):
                jam = datetime.fromisoformat(baris["waktu"]).astimezone(WIB).hour
                per_jam[jam] += 1
                porsi[baris["kode"]] += int(baris["jumlah"])

        jam, banyak = per_jam.most_common(1)[0]
        print(f"Jam tersibuk: {jam:02d}.00 WIB, {banyak} transaksi")
        print("Tiga menu terlaris:")
        for kode, jumlah in porsi.most_common(3):
            print(f"  {kode}  {jumlah} porsi")
        print("Total porsi:", porsi.total())
        `,
        { filename: 'tersibuk.py' },
      ),
      code(
        'text',
        `
        $ python tersibuk.py
        Jam tersibuk: 07.00 WIB, 3 transaksi
        Tiga menu terlaris:
          KP-01  5 porsi
          MK-05  3 porsi
          KP-03  1 porsi
        Total porsi: 10
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`per_jam.most_common(1)[0]` memberi jam dengan transaksi terbanyak beserta jumlahnya, menggantikan `max(per_jam, key=per_jam.get)` sekaligus pencarian jumlahnya. `porsi.most_common(3)` langsung menjawab permintaan Bu Rina tentang tiga menu terlaris. KP-03 dan KP-04 sama-sama satu porsi, dan KP-03 yang tampil karena muncul lebih dulu di file, aturan yang sama dengan bagian Coba sendiri. Hasilnya sama dengan praktik 3.6, jam tersibuk 07.00 WIB dengan tiga transaksi.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> from collections import Counter
        >>> Counter("KP-01")
        Counter({'K': 1, 'P': 1, '-': 1, '0': 1, '1': 1})
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Counter` menghitung isi apa pun yang bisa diulang, dan string adalah urutan karakter. `Counter("KP-01")` menghitung huruf K, P, tanda hubung, 0, dan 1, bukan satu kode menu. Tidak ada error sama sekali, hanya hitungan yang tidak berguna. Untuk satu kode, tulis `Counter(["KP-01"])`, atau tambahkan dengan `hitung["KP-01"] += 1`.',
      ),
      code(
        'text',
        `
        >>> from collections import defaultdict, deque
        >>> defaultdict(list())
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            defaultdict(list())
            ~~~~~~~~~~~^^^^^^^^
        TypeError: first argument must be callable or None
        >>> terakhir = deque(["KP-01", "MK-05", "KP-03"])
        >>> terakhir[0:2]
        Traceback (most recent call last):
          File "<python-input-3>", line 1, in <module>
            terakhir[0:2]
            ~~~~~~~~^^^^^
        TypeError: sequence index must be integer, not 'slice'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`defaultdict` menerima fungsi yang akan dipanggil nanti, bukan nilai. `list()` dengan kurung sudah menghasilkan list kosong, bukan fungsi, sehingga ditolak. Tulis `defaultdict(list)` tanpa kurung. Kesalahan kedua, deque tidak mendukung slicing seperti list. Ubah dulu menjadi list, `list(terakhir)[0:2]`, bila potongan memang dibutuhkan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Hitungan berisi huruf satu per satu',
            'String dikirim ke `Counter` sebagai satu barang',
            'Bungkus dalam list, `Counter(["KP-01"])`',
          ],
          [
            '`TypeError: first argument must be callable or None`',
            'Nilai, bukan fungsi, dikirim ke `defaultdict`',
            'Tulis `defaultdict(list)` tanpa kurung',
          ],
          [
            "`TypeError: sequence index must be integer, not 'slice'`",
            'Deque dipotong seperti list',
            'Ubah menjadi list lebih dulu',
          ],
          [
            'Kunci baru muncul di `defaultdict` padahal hanya dibaca',
            'Pembacaan dengan kurung siku membuat nilai bawaan',
            'Periksa dengan `in` atau `get`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis ulang pola `get` untuk setiap hitungan',
            'Pola itu sudah dikuasai',
            '`Counter` melakukan hal yang sama, lebih pendek, dan punya `most_common`',
          ],
          [
            'Mengharapkan hitungan minus dari pengurangan `Counter`',
            'Pengurangan biasa bisa minus',
            'Operator `-` hanya menyimpan hitungan positif, jadi pakai `subtract`',
          ],
          [
            'Memakai `list.pop(0)` untuk antrean panjang',
            'Hasilnya benar',
            'Dokumentasi menyebut operasi di awal list mahal, sedangkan `deque.popleft` cepat',
          ],
          [
            'Memakai `defaultdict` lalu memeriksa kunci dengan kurung siku',
            'Seperti dict biasa',
            'Pemeriksaan itu justru membuat kunci baru',
          ],
        ],
      ),
      p(
        'Baris pertama tabel bukan berarti pola `get` salah. Untuk satu hitungan sederhana di program kecil, pola itu tetap jelas. `Counter` unggul saat hitungan perlu diurutkan, dijumlahkan antar periode, atau diambil teratasnya, pekerjaan yang dengan dict biasa butuh beberapa baris tambahan.',
      ),
      callout(
        'info',
        'namedtuple dan ChainMap',
        'Modul `collections` juga punya `namedtuple`, tuple dengan nama untuk setiap posisi, dan `ChainMap` untuk menggabungkan beberapa dict pengaturan. Untuk record buatan sendiri, dataclass dari sub-bab 4.5 biasanya lebih jelas, sehingga `namedtuple` cukup dikenali saat bertemu di kode orang lain.',
      ),

      references(
        {
          label: 'collections: Counter objects',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.Counter',
          source: 'Python',
          note: 'Kunci yang tidak ada bernilai 0, operasi yang hanya menyimpan hitungan positif',
        },
        {
          label: 'Counter.most_common',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.Counter.most_common',
          source: 'Python',
          note: 'Urutan untuk hitungan yang sama',
        },
        {
          label: 'collections.defaultdict',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.defaultdict',
          source: 'Python',
          note: '`get` yang tidak membuat nilai bawaan',
        },
        {
          label: 'collections.deque',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.deque',
          source: 'Python',
          note: '`maxlen` dan biaya operasi di awal list',
        },
        {
          label: 'collections.namedtuple',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.namedtuple',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'regular-expression',
    'Regular Expression dengan re',
    13,
    'Mencari dan memeriksa teks berpola dengan modul re, fullmatch dibanding search dan match, raw string, kelas karakter dan pengulangan, group dan named group, findall dan sub, flag IGNORECASE, compile, greedy dibanding non-greedy, dan kapan cukup memakai method string.',
    [
      p(
        'Pesanan rombongan sering datang lewat pesan teks, seperti Meja 3, 2x KP-01, 1x MK-05. Dimas ingin programnya mengambil jumlah dan kode menu dari kalimat seperti itu, memeriksa bahwa kode yang diketik kasir berbentuk dua huruf, tanda hubung, dan dua angka, serta merapikan nomor telepon pelanggan yang ditulis dengan berbagai gaya. Memotong teks dengan `split` dan `find` cepat menjadi rumit.',
      ),
      p(
        'Regular expression HOWTO menyebut regular expression sebagai bahasa kecil yang sangat khusus di dalam Python, tersedia lewat modul `re`, untuk menyatakan aturan sekumpulan teks yang ingin dicocokkan. Sub-bab ini membahas cara memeriksa dan mencari pola, bagian-bagian pola yang paling sering dipakai, mengambil potongan dengan group, mengganti teks, dan kapan regular expression justru tidak diperlukan.',
      ),

      terms(
        {
          term: 'regular expression (regex)',
          meaning:
            'Pola yang menggambarkan bentuk teks, seperti dua huruf besar, tanda hubung, lalu dua angka. Ditulis sebagai string dan dipakai lewat fungsi modul `re`.',
        },
        {
          term: 'raw string',
          meaning:
            'String berawalan `r`, seperti `r"\\d"`, yang tidak memproses backslash. HOWTO menyarankannya untuk pola, karena regex memakai banyak backslash.',
        },
        {
          term: 'match object',
          meaning:
            'Hasil pencarian yang berhasil, berisi teks yang cocok dan posisinya. Bila tidak ada yang cocok, fungsi pencarian mengembalikan None.',
        },
        {
          term: 'group',
          meaning:
            'Bagian pola di dalam kurung yang potongannya bisa diambil sendiri. Named group ditulis `(?P<nama>...)` dan diambil lewat namanya.',
        },
        {
          term: 'greedy dan non-greedy',
          meaning:
            'Pengulangan seperti `.*` secara bawaan mengambil teks sebanyak mungkin, disebut greedy. Bentuk dengan tanda tanya, `.*?`, mengambil sesedikit mungkin.',
        },
        {
          term: 'flag',
          meaning:
            'Pilihan yang mengubah cara pola dicocokkan, misalnya `re.IGNORECASE` yang tidak membedakan huruf besar dan kecil.',
        },
      ),

      h2('1. fullmatch, search, dan match'),
      code(
        'python',
        `
        import re

        POLA_KODE = r"[A-Z]{2}-\\d{2}"

        for teks in ["KP-01", "kp-01", "KP-1", "Pesan KP-03 dua", "KP-012"]:
            penuh = re.fullmatch(POLA_KODE, teks)
            di_dalam = re.search(POLA_KODE, teks)
            temuan = di_dalam.group() if di_dalam else None
            print(f"{teks!r:<18} fullmatch {penuh is not None!s:<6} search {temuan}")
        `,
        { filename: 'kode_menu.py' },
      ),
      code(
        'text',
        `
        $ python kode_menu.py
        'KP-01'            fullmatch True   search KP-01
        'kp-01'            fullmatch False  search None
        'KP-1'             fullmatch False  search None
        'Pesan KP-03 dua'  fullmatch False  search KP-03
        'KP-012'           fullmatch False  search KP-01
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pola `[A-Z]{2}-\\d{2}` berarti dua huruf besar, tanda hubung, lalu dua angka. `re.fullmatch` hanya berhasil bila seluruh teks cocok dengan pola, sehingga cocok untuk memeriksa ketikan kasir. `re.search` mencari pola di mana saja di dalam teks, sehingga menemukan KP-03 di tengah kalimat. Perhatikan baris terakhir. `search` menemukan KP-01 di dalam KP-012, karena dua angka pertama sudah cukup, sedangkan `fullmatch` menolaknya. Memakai `search` untuk validasi adalah sumber bug yang sering terjadi.',
      ),
      code(
        'text',
        `
        >>> import re
        >>> re.match(r"[A-Z]{2}-\\d{2}", "KP-012")
        <re.Match object; span=(0, 5), match='KP-01'>
        >>> print(re.match(r"[A-Z]{2}-\\d{2}", "Pesan KP-03"))
        None
        >>> len("\\b"), len(r"\\b")
        (1, 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'HOWTO membedakan `match`, yang hanya memeriksa awal teks, dari `search`, yang memindai seluruh teks. Hasil yang berhasil adalah match object, lengkap dengan posisi `span` dan teks yang cocok, sedangkan kegagalan mengembalikan None. Baris terakhir menjelaskan kebiasaan raw string. Tanpa awalan `r`, `"\\b"` diubah Python menjadi satu karakter backspace sebelum sampai ke modul `re`, sedangkan `r"\\b"` tetap dua karakter, backslash dan b. HOWTO menyebut tabrakan seperti ini sebagai alasan pola ditulis dengan raw string.',
      ),

      h2('2. Bagian-bagian pola'),
      table(
        ['Pola', 'Artinya', 'Contoh yang cocok'],
        [
          ['`\\d`', 'Satu angka', '`7`'],
          ['`\\w`', 'Satu huruf, angka, atau garis bawah', '`K`'],
          ['`\\s`', 'Satu spasi atau karakter kosong lain', 'spasi'],
          ['`[A-Z]`', 'Satu huruf besar dari A sampai Z', '`P`'],
          ['`\\D`', 'Satu karakter yang bukan angka', '`-`'],
          ['`+`', 'Satu kali atau lebih dari bagian sebelumnya', '`\\d+` cocok dengan `120`'],
          ['`*`', 'Nol kali atau lebih', '`\\s*` cocok dengan teks kosong'],
          ['`{2}`', 'Tepat dua kali', '`\\d{2}` cocok dengan `05`'],
          ['`.`', 'Satu karakter apa pun kecuali baris baru', '`a`'],
        ],
      ),
      p(
        'Tabel ini hanya sebagian kecil dari bahasa regex, tetapi cukup untuk sebagian besar pekerjaan kasir. Daftar lengkapnya ada di bagian Regular Expression Syntax dokumentasi `re`. Huruf besar dari kode khusus biasanya berarti kebalikannya, seperti `\\d` untuk angka dan `\\D` untuk bukan angka.',
      ),

      h2('3. Group, mengambil potongan teks'),
      code(
        'python',
        `
        import re

        catatan = "Meja 3, 2x KP-01, 1x MK-05 tanpa gula"
        for jumlah, kode in re.findall(r"(\\d+)x ([A-Z]{2}-\\d{2})", catatan):
            print(kode, int(jumlah))

        cocok = re.search(r"Meja (?P<meja>\\d+)", catatan)
        print(cocok.group(), cocok.group(1), cocok["meja"])
        print(cocok.span())
        `,
        { filename: 'grup.py' },
      ),
      code(
        'text',
        `
        $ python grup.py
        KP-01 2
        MK-05 1
        Meja 3 3 3
        (0, 6)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kurung di dalam pola membuat group. Dokumentasi `findall` menyebut bila pola punya lebih dari satu group, hasilnya list berisi tuple, satu tuple untuk setiap kecocokan, sehingga jumlah dan kode langsung bisa di-unpack di baris `for`. Isinya tetap string, jadi jumlah diubah dengan `int()`.',
      ),
      p(
        '`(?P<meja>\\d+)` adalah named group, group yang diberi nama. `group()` tanpa argumen memberi seluruh teks yang cocok, `group(1)` memberi isi group pertama, dan `cocok["meja"]` memberi isi group bernama itu. `span()` memberi posisi awal dan akhir kecocokan di teks. Nama membuat pola panjang lebih mudah dibaca daripada menghitung nomor group.',
      ),

      h2('4. findall, sub, dan flag'),
      code(
        'python',
        `
        import re

        for nomor in ["0812-3456-7890", "0812 3456 7890", "+62 812 3456 7890"]:
            angka = re.sub(r"\\D", "", nomor)
            if angka.startswith("62"):
                angka = "0" + angka[2:]
            print(f"{nomor:<18} menjadi {angka}")

        teks = "Promo PAGI20 untuk kopi, promo SORE15 untuk roti"
        print(re.findall(r"promo\\s+(\\w+)", teks))
        print(re.findall(r"promo\\s+(\\w+)", teks, flags=re.IGNORECASE))
        `,
        { filename: 'ganti.py' },
      ),
      code(
        'text',
        `
        $ python ganti.py
        0812-3456-7890     menjadi 081234567890
        0812 3456 7890     menjadi 081234567890
        +62 812 3456 7890  menjadi 081234567890
        ['SORE15']
        ['PAGI20', 'SORE15']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`re.sub(pola, pengganti, teks)` mengganti setiap bagian yang cocok. `\\D` cocok dengan apa pun yang bukan angka, sehingga mengganti semuanya dengan teks kosong membuang tanda hubung, spasi, dan tanda tambah sekaligus. Tiga gaya penulisan nomor yang sama berakhir menjadi satu bentuk, dan awalan 62 diganti 0 dengan method string biasa.',
      ),
      p(
        'Tanpa flag, `promo` tidak cocok dengan Promo berhuruf besar, sehingga PAGI20 terlewat. `flags=re.IGNORECASE` membuat pencocokan tidak membedakan huruf besar dan kecil. Flag ini sering dibutuhkan untuk teks yang diketik orang, karena huruf besar di awal kalimat tidak bisa ditebak.',
      ),

      h2('5. compile, dan kapan regex tidak perlu'),
      code(
        'python',
        `
        import re

        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")
        print(POLA_KODE.pattern)
        print(POLA_KODE.fullmatch("MK-05") is not None)
        print(POLA_KODE.findall("KP-01, kp-02, MK-05"))
        print("KP-01".startswith("KP"), "KP-01".split("-"))
        `,
        { filename: 'compile.py' },
      ),
      code(
        'text',
        `
        $ python compile.py
        [A-Z]{2}-\\d{2}
        True
        ['KP-01', 'MK-05']
        True ['KP', '01']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`re.compile` mengubah pola menjadi objek pola yang punya method yang sama dengan fungsi modul, seperti `fullmatch` dan `findall`. HOWTO menyebut pola memang selalu dikompilasi lebih dulu, dan menyimpannya di konstanta membuat pola yang dipakai berulang hanya ditulis sekali dengan nama yang jelas.',
      ),
      p(
        'Baris terakhir adalah pengingat dari bagian Use string methods di HOWTO. Untuk teks yang tetap, seperti memeriksa awalan KP atau memecah di tanda hubung, method string lebih cepat dan lebih mudah dibaca daripada regex. HOWTO juga menyebut ada pekerjaan yang bisa dilakukan regex tetapi polanya menjadi sangat rumit, dan kode Python biasa mungkin lebih mudah dipahami. Regex paling berguna saat bentuk teksnya bervariasi tetapi mengikuti pola.',
      ),

      h2('Coba sendiri'),
      p('Tebak dua baris yang dicetak. Pola pertama memakai `.*`, dan pola kedua `.*?`.'),
      code(
        'python',
        `
        import re

        teks = "Latte (dingin) dan Roti (hangat)"
        print(re.search(r"\\(.*\\)", teks).group())
        print(re.search(r"\\(.*?\\)", teks).group())
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        (dingin) dan Roti (hangat)
        (dingin)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`.*` bersifat greedy. HOWTO menjelaskan bahwa ia mengambil teks sebanyak mungkin, lalu mundur satu per satu sampai sisa pola bisa cocok, sehingga kecocokannya berakhir di kurung tutup terakhir. `.*?` adalah versi non-greedy yang mengambil sesedikit mungkin, sehingga berhenti di kurung tutup pertama. Kurung di pola ditulis `\\(` dan `\\)` karena kurung biasa berarti group.',
      ),

      h2('Rangkuman'),
      ul(
        'Tulis pola sebagai raw string, seperti `r"[A-Z]{2}-\\d{2}"`, supaya backslash tidak diubah Python.',
        'Pakai `fullmatch` untuk memeriksa bentuk seluruh teks, `search` untuk mencari di mana saja, dan `match` hanya untuk awal teks.',
        'Kurung membuat group, dan `findall` dengan beberapa group menghasilkan list tuple.',
        '`re.sub` mengganti semua bagian yang cocok, dan `re.IGNORECASE` mengabaikan huruf besar dan kecil.',
        '`.*` mengambil sebanyak mungkin, `.*?` sesedikit mungkin, dan method string sering lebih tepat untuk teks yang tetap.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina mengumpulkan pesanan rombongan dari pesan teks ke satu file, satu meja per baris. Kasir menulis dengan gaya masing-masing, dan sebagian baris tidak bisa dibaca mesin. Dimas mengambil semua item yang jelas, menghitung porsinya dengan `Counter` dari sub-bab 5.1, dan mencatat baris yang tidak dikenali.',
      ),
      code(
        'text',
        `
        Meja 3, 2x KP-01, 1x MK-05
        Meja 5, 1x KP-03 dingin, 3x kp-04
        Meja 7, dua latte
        Meja 8, 2x KP-1
        `,
        { filename: 'catatan.txt' },
      ),
      code(
        'python',
        `
        import logging
        import re
        from collections import Counter
        from pathlib import Path

        logging.basicConfig(format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)

        POLA_MEJA = re.compile(r"Meja (\\d+)")
        POLA_ITEM = re.compile(r"(\\d+)x ([A-Z]{2}-\\d{2})\\b", re.IGNORECASE)

        porsi = Counter()
        teks = Path("catatan.txt").read_text(encoding="utf-8")
        for nomor, baris in enumerate(teks.splitlines(), start=1):
            meja = POLA_MEJA.search(baris)
            item = POLA_ITEM.findall(baris)
            if meja is None or not item:
                logger.warning("Baris %s tidak dikenali, %r", nomor, baris)
                continue
            for jumlah, kode in item:
                porsi[kode.upper()] += int(jumlah)
            print(f"Meja {meja.group(1)}:", ", ".join(f"{j}x {k.upper()}" for j, k in item))
        print(porsi.most_common())
        `,
        { filename: 'baca_catatan.py' },
      ),
      code(
        'text',
        `
        $ python baca_catatan.py
        Meja 3: 2x KP-01, 1x MK-05
        Meja 5: 1x KP-03, 3x KP-04
        WARNING Baris 3 tidak dikenali, 'Meja 7, dua latte'
        WARNING Baris 4 tidak dikenali, 'Meja 8, 2x KP-1'
        [('KP-04', 3), ('KP-01', 2), ('MK-05', 1), ('KP-03', 1)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`POLA_ITEM` mencari angka, huruf x, spasi, lalu kode menu, dengan `re.IGNORECASE` supaya kp-04 ikut terbaca, lalu kodenya diseragamkan dengan `upper()`. `\\b` di akhir pola adalah batas kata, sehingga KP-012 tidak terbaca sebagai KP-01. Baris ketiga ditulis dengan kata dua, dan baris keempat memakai kode KP-1 yang tidak lengkap. Keduanya tidak dipaksakan, tetapi dicatat dengan nomor barisnya supaya Bu Rina bisa menanyakan ulang ke pelanggan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import re

        print(re.findall("\\d+", "2x KP-01"))
        `,
        { filename: 'tanpa_raw.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_raw.py
        /home/dimas/belajar-python/tanpa_raw.py:3: SyntaxWarning: "\\d" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\\\d"? A raw string is also an option.
          print(re.findall("\\d+", "2x KP-01"))
        ['2', '01']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pola tanpa awalan `r` membuat Python membaca `\\d` sebagai escape string, dan karena tidak ada escape bernama `\\d`, Python memberi `SyntaxWarning`. HOWTO menyebut escape seperti ini kini memberi peringatan dan kelak akan menjadi `SyntaxError`. Programnya masih berjalan, dan pesannya sendiri menyarankan raw string. Untuk `\\b`, Python bahkan tidak memberi peringatan dan diam-diam membuat backspace, jadi biasakan selalu menulis `r`.',
      ),
      code(
        'text',
        `
        >>> import re
        >>> re.search(r"(\\d+x", "2x KP-01")
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            re.search(r"(\\d+x", "2x KP-01")
            ~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/re/__init__.py", line 177, in search
            return _compile(pattern, flags).search(string)
                   ~~~~~~~~^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/re/__init__.py", line 350, in _compile
            p = _compiler.compile(pattern, flags)
          File "/usr/local/lib/python3.14/re/_compiler.py", line 762, in compile
            p = _parser.parse(p, flags)
          File "/usr/local/lib/python3.14/re/_parser.py", line 973, in parse
            p = _parse_sub(source, state, flags & SRE_FLAG_VERBOSE, 0)
          File "/usr/local/lib/python3.14/re/_parser.py", line 460, in _parse_sub
            itemsappend(_parse(source, state, verbose, nested + 1,
                        ~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                               not nested and not items))
                               ^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/re/_parser.py", line 858, in _parse
            raise source.error("missing ), unterminated subpattern",
                               source.tell() - start)
        re.PatternError: missing ), unterminated subpattern at position 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pola yang tidak sah memunculkan `re.PatternError`, di sini karena kurung buka tidak punya pasangan. Pesannya menyebut posisi masalahnya, 0, yaitu kurung pertama. Dokumentasi menyebut nama `PatternError` dipakai sejak Python 3.13, sedangkan nama lamanya `re.error` tetap ada sebagai alias, sehingga kode lama yang menangkap `re.error` tetap bekerja.',
      ),
      code(
        'python',
        `
        import re

        cocok = re.search(r"Meja (\\d+)", "meja 3, 2x KP-01")
        print(cocok.group(1))
        `,
        { filename: 'tidak_cocok.py' },
      ),
      code(
        'text',
        `
        $ python tidak_cocok.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tidak_cocok.py", line 4, in <module>
            print(cocok.group(1))
                  ^^^^^^^^^^^
        AttributeError: 'NoneType' object has no attribute 'group'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teksnya memakai meja dengan huruf kecil, sehingga `search` tidak menemukan apa pun dan mengembalikan None. Dokumentasi `re.PatternError` menyebut tidak menemukan kecocokan bukan error, sehingga kesalahannya baru muncul saat `group` dipanggil pada None. Selalu periksa hasil pencarian dengan `if cocok is None` sebelum mengambil group, seperti di studi kasus.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`SyntaxWarning: "\\d" is an invalid escape sequence`',
            'Pola tidak ditulis sebagai raw string',
            'Tambahkan awalan `r`',
          ],
          [
            '`re.PatternError: missing ), unterminated subpattern`',
            'Kurung di pola tidak berpasangan',
            'Tutup group-nya, atau tulis `\\(` untuk kurung biasa',
          ],
          [
            "`AttributeError: 'NoneType' object has no attribute 'group'`",
            'Pencarian tidak menemukan apa pun',
            'Periksa `if cocok is None` sebelum memanggil `group`',
          ],
          [
            'Kode panjang seperti KP-012 dianggap sah',
            'Memakai `search` untuk validasi',
            'Pakai `fullmatch`, atau batas kata `\\b`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memeriksa ketikan dengan `re.search`',
            'Polanya memang ditemukan',
            'Teks yang hanya memuat pola, seperti KP-012, ikut lolos',
          ],
          [
            'Menulis pola tanpa awalan `r`',
            'Sebagian besar pola tetap berjalan',
            '`\\b` diam-diam menjadi backspace, dan escape lain memberi `SyntaxWarning`',
          ],
          [
            'Memakai regex untuk teks yang tetap',
            'Regex terasa lebih canggih',
            'HOWTO menyebut method string lebih cepat dan lebih sederhana untuk itu',
          ],
          [
            'Memakai `.*` untuk mengambil teks di antara dua tanda',
            'Polanya pendek',
            'Greedy mengambil sampai tanda terakhir, seperti di Coba sendiri',
          ],
        ],
      ),
      p(
        'HOWTO juga mengingatkan bahwa membaca HTML atau XML dengan regex menyakitkan, karena format itu punya banyak kasus khusus yang mematahkan pola sederhana, dan menyarankan modul parser. Pegangan yang sama berlaku untuk CSV dan JSON. Pakai modul `csv` dan `json` dari Bab 3, bukan regex.',
      ),
      callout(
        'warning',
        'Batasi panjang teks dari luar',
        'Pola dengan pengulangan bersarang bisa sangat lambat pada teks tertentu, karena mesin regex mencoba banyak kemungkinan sebelum menyerah. Untuk teks yang datang dari luar, misalnya formulir di internet, batasi panjangnya sebelum dicocokkan dan jaga polanya tetap sederhana.',
      ),

      references(
        {
          label: 'Regular expression HOWTO',
          href: 'https://docs.python.org/3.14/howto/regex.html',
          source: 'Python',
          note: 'Pengantar regex sebagai bahasa kecil di dalam Python',
        },
        {
          label: 'Regular expression HOWTO: The Backslash Plague',
          href: 'https://docs.python.org/3.14/howto/regex.html#the-backslash-plague',
          source: 'Python',
        },
        {
          label: 'Regular expression HOWTO: match() versus search()',
          href: 'https://docs.python.org/3.14/howto/regex.html#match-versus-search',
          source: 'Python',
        },
        {
          label: 'Regular expression HOWTO: Greedy versus Non-Greedy',
          href: 'https://docs.python.org/3.14/howto/regex.html#greedy-versus-non-greedy',
          source: 'Python',
        },
        {
          label: 'Regular expression HOWTO: Use String Methods',
          href: 'https://docs.python.org/3.14/howto/regex.html#use-string-methods',
          source: 'Python',
        },
        {
          label: 're: Regular Expression Syntax',
          href: 'https://docs.python.org/3.14/library/re.html#regular-expression-syntax',
          source: 'Python',
        },
        {
          label: 're.findall',
          href: 'https://docs.python.org/3.14/library/re.html#re.findall',
          source: 'Python',
          note: 'Hasil list tuple untuk pola dengan beberapa group',
        },
        {
          label: 're.PatternError',
          href: 'https://docs.python.org/3.14/library/re.html#re.PatternError',
          source: 'Python',
          note: 'Nama baru sejak 3.13, dan tidak cocok bukan error',
        },
      ),
    ],
  ),
  written(
    'argparse',
    'argparse untuk Program Command Line',
    12,
    'Membaca argumen command line dengan argparse alih-alih sys.argv, positional argument, type untuk konversi termasuk date.fromisoformat, optional argument dengan default dan store_true, choices dan saran salah ketik yang baru di Python 3.14, pesan help otomatis, dan type buatan sendiri dengan ArgumentTypeError.',
    [
      p(
        'Praktik 3.6 membaca tanggal laporan dari `sys.argv`, lalu menulis sendiri pesan cara pakai dan pesan tanggal yang salah. Kini Bu Rina minta pilihan tambahan, nama cabang dan peringatan stok, dan setiap pilihan baru berarti beberapa baris pemeriksaan lagi. Sub-bab 1.5 dan praktik 3.6 sama-sama menjanjikan cara yang lebih baik di bab ini.',
      ),
      p(
        'Modul `argparse` dari standard library membaca argumen command line, mengubah jenisnya, memeriksa yang wajib, dan membuat pesan cara pakai serta pesan error secara otomatis. Argparse tutorial menyebut pesan help adalah sesuatu yang didapat gratis. Sub-bab ini membahas argumen posisi, konversi jenis, pilihan opsional, pilihan terbatas, dan konversi buatan sendiri, lalu di sub-bab 5.4 semuanya dipasang di program laporan.',
      ),

      terms(
        {
          term: 'command line interface (CLI)',
          meaning:
            'Program yang dipakai dengan mengetik perintah beserta argumennya di terminal, seperti `python laporan.py 2026-11-21 --cabang Bogor`.',
        },
        {
          term: 'positional argument',
          meaning:
            'Argumen yang dikenali dari posisinya dan biasanya wajib, seperti tanggal laporan. Ditambahkan dengan `add_argument("tanggal")`.',
        },
        {
          term: 'optional argument',
          meaning:
            'Argumen berawalan tanda hubung yang boleh tidak ditulis, seperti `--cabang Makassar`. Bila tidak ditulis, nilainya diambil dari `default`.',
        },
        {
          term: 'flag',
          meaning:
            'Optional argument tanpa nilai yang hanya menyalakan sesuatu, seperti `--verbose`, dibuat dengan `action="store_true"`.',
        },
        {
          term: '`Namespace`',
          meaning:
            'Objek hasil `parse_args()` yang menyimpan setiap argumen sebagai atribut, seperti `args.tanggal` dan `args.cabang`.',
        },
        {
          term: '`type`',
          meaning:
            'Fungsi yang mengubah teks argumen menjadi nilai yang dibutuhkan, seperti `int` atau `date.fromisoformat`. Argumen tanpa `type` selalu berupa string.',
        },
      ),

      h2('1. Parser pertama'),
      code(
        'python',
        `
        import argparse

        parser = argparse.ArgumentParser(description="Laporan harian Kopi Pagi.")
        parser.add_argument("tanggal", help="tanggal laporan, misalnya 2026-11-21")
        args = parser.parse_args()
        print("Membuat laporan untuk", args.tanggal)
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21
        Membuat laporan untuk 2026-11-21
        $ python laporan.py
        usage: laporan.py [-h] tanggal
        laporan.py: error: the following arguments are required: tanggal
        $ python laporan.py -h
        usage: laporan.py [-h] tanggal

        Laporan harian Kopi Pagi.

        positional arguments:
          tanggal     tanggal laporan, misalnya 2026-11-21

        options:
          -h, --help  show this help message and exit
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ArgumentParser` membuat parser, dan `add_argument("tanggal")` mendaftarkan satu positional argument. `parse_args()` membaca `sys.argv` dari sub-bab 1.5, lalu mengembalikan `Namespace` dengan atribut `tanggal`. Tanpa argumen, argparse berhenti dengan pesan yang menyebut argumen yang kurang, didahului baris usage, tanpa satu baris pemeriksaan pun ditulis Dimas.',
      ),
      p(
        '`-h` atau `--help` tersedia otomatis, dan pesannya memakai `description` serta `help` yang ditulis di kode. Whatsnew Python 3.14 mencatat bahwa pesan help kini berwarna di terminal, dan warna itu bisa dimatikan dengan parameter `color` milik `ArgumentParser`. Keluaran di atas tanpa warna karena dicatat sebagai teks.',
      ),

      h2('2. type untuk mengubah jenis'),
      code(
        'python',
        `
        import argparse
        from datetime import date

        HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]

        parser = argparse.ArgumentParser(description="Laporan harian Kopi Pagi.")
        parser.add_argument("tanggal", type=date.fromisoformat, help="tanggal laporan, misalnya 2026-11-21")
        args = parser.parse_args()
        print("Membuat laporan untuk", HARI[args.tanggal.weekday()], args.tanggal)
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21
        Membuat laporan untuk Sabtu 2026-11-21
        $ python laporan.py 21-11-2026
        usage: laporan.py [-h] tanggal
        laporan.py: error: argument tanggal: invalid fromisoformat value: '21-11-2026'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Argparse tutorial mengingatkan bahwa argparse memperlakukan semua argumen sebagai string kecuali diberi tahu lain. `type=date.fromisoformat` meminta argparse memanggil fungsi itu untuk mengubah teks tanggal, sehingga `args.tanggal` langsung berupa `date` dari sub-bab 3.5 dan bisa ditanya nama harinya. Fungsinya ditulis tanpa kurung, karena argparse yang memanggilnya nanti.',
      ),
      p(
        'Untuk teks yang tidak bisa diubah, dokumentasi menyebut argparse menangkap `ValueError` dari fungsi `type`, lalu menampilkan pesan yang rapi alih-alih traceback. Pesannya menyebut nama argumen, nama fungsinya, dan teks yang ditolak. Pemeriksaan tanggal dari praktik 3.6 kini cukup satu kata di `add_argument`.',
      ),

      h2('3. Optional argument, default, dan flag'),
      code(
        'python',
        `
        import argparse
        from datetime import date

        parser = argparse.ArgumentParser(description="Laporan harian Kopi Pagi.")
        parser.add_argument("tanggal", type=date.fromisoformat, help="tanggal laporan, misalnya 2026-11-21")
        parser.add_argument("--cabang", default="Bogor", help="nama cabang (bawaan %(default)s)")
        parser.add_argument("--batas-stok", type=int, default=5, metavar="N", help="peringatan bila stok di bawah N")
        parser.add_argument("-v", "--verbose", action="store_true", help="tampilkan catatan DEBUG")
        args = parser.parse_args()
        print(args)
        print(args.cabang, args.batas_stok, args.verbose)
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21
        Namespace(tanggal=datetime.date(2026, 11, 21), cabang='Bogor', batas_stok=5, verbose=False)
        Bogor 5 False
        $ python laporan.py 2026-11-21 --cabang Makassar --batas-stok 3 -v
        Namespace(tanggal=datetime.date(2026, 11, 21), cabang='Makassar', batas_stok=3, verbose=True)
        Makassar 3 True
        $ python laporan.py -h
        usage: laporan.py [-h] [--cabang CABANG] [--batas-stok N] [-v] tanggal

        Laporan harian Kopi Pagi.

        positional arguments:
          tanggal          tanggal laporan, misalnya 2026-11-21

        options:
          -h, --help       show this help message and exit
          --cabang CABANG  nama cabang (bawaan Bogor)
          --batas-stok N   peringatan bila stok di bawah N
          -v, --verbose    tampilkan catatan DEBUG
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Argumen berawalan dua tanda hubung adalah optional argument. Bila tidak ditulis, nilainya diambil dari `default`, sehingga run pertama memakai cabang Bogor dan batas stok 5. `%(default)s` di teks help diganti dengan nilai bawaannya, sehingga pesan help tidak pernah tertinggal saat nilai bawaan diubah. `metavar="N"` mengganti nama nilai di pesan help supaya baris usage tetap pendek.',
      ),
      p(
        '`--batas-stok` disimpan sebagai `args.batas_stok`. Dokumentasi menyebut tanda hubung di nama argumen diganti garis bawah untuk nama atributnya, karena tanda hubung tidak boleh ada di nama Python. `action="store_true"` membuat flag yang bernilai True bila ditulis dan False bila tidak, dan `-v` adalah nama pendek untuk `--verbose`.',
      ),

      h2('4. choices dan saran salah ketik'),
      code(
        'python',
        `
        import argparse

        parser = argparse.ArgumentParser(description="Laporan harian Kopi Pagi.", suggest_on_error=True)
        parser.add_argument("--cabang", choices=["Bogor", "Makassar"], default="Bogor")
        args = parser.parse_args()
        print("Cabang", args.cabang)
        `,
        { filename: 'cabang.py' },
      ),
      code(
        'text',
        `
        $ python cabang.py --cabang Makassar
        Cabang Makassar
        $ python cabang.py --cabang Bogr
        usage: cabang.py [-h] [--cabang {Bogor,Makassar}]
        cabang.py: error: argument --cabang: invalid choice: 'Bogr', maybe you meant 'Bogor'? (choose from 'Bogor', 'Makassar')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`choices` membatasi nilai yang diterima, dan nilai di luar daftar ditolak dengan pesan yang menyebut semua pilihan yang sah. Parameter `suggest_on_error=True` milik `ArgumentParser` baru ada di Python 3.14, dan whatsnew 3.14 menyebutnya memberi saran untuk pilihan yang salah ketik. Pesannya menebak Bogor untuk Bogr, sehingga kasir langsung tahu yang dimaksud.',
      ),
      p(
        'Pesan error argparse ditulis ke stderr, dan dokumentasi menyebut program lalu berhenti dengan status 2. Status keluar seperti ini dibaca program lain, misalnya scheduler, untuk mengetahui apakah sebuah perintah berhasil.',
      ),
      code(
        'text',
        `
        $ python laporan.py > hasil.txt
        usage: laporan.py [-h] [--cabang CABANG] [--batas-stok N] [-v] tanggal
        laporan.py: error: the following arguments are required: tanggal
        $ cat hasil.txt
        $ python laporan.py 2026-11-21 > hasil.txt
        $ cat hasil.txt
        Namespace(tanggal=datetime.date(2026, 11, 21), cabang='Bogor', batas_stok=5, verbose=False)
        Bogor 5 False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Saat stdout dialihkan ke `hasil.txt`, pesan error tetap muncul di layar dan file-nya kosong, karena pesan itu ditulis ke stderr seperti catatan logging di sub-bab 2.5. Keluaran normal dari `print` masuk ke file seperti biasa. Pemisahan ini membuat program aman dipakai di dalam rangkaian perintah lain.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan `laporan.py` dari bagian 3, tebak isi `Namespace` bila flag dan pilihan ditulis sebelum tanggal.',
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21 -v --cabang Makassar
        Namespace(tanggal=datetime.date(2026, 11, 21), cabang='Makassar', batas_stok=5, verbose=True)
        Makassar 5 True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Urutan argumen di command line tidak harus sama dengan urutan `add_argument`. Argparse mengenali optional argument dari tanda hubungnya, dan sisanya diisikan ke positional argument sesuai urutan. Batas stok tidak ditulis, sehingga memakai nilai bawaan 5.',
      ),

      h2('Rangkuman'),
      ul(
        '`ArgumentParser` dan `parse_args()` menggantikan pemeriksaan `sys.argv` manual, lengkap dengan pesan usage, error, dan `-h` otomatis.',
        'Argumen selalu string kecuali diberi `type`, seperti `int` atau `date.fromisoformat`, dan teks yang gagal diubah ditolak dengan pesan rapi.',
        'Optional argument berawalan tanda hubung memakai `default` bila tidak ditulis, dan tanda hubung di namanya menjadi garis bawah di atribut.',
        '`action="store_true"` membuat flag, dan `choices` membatasi nilai, dengan saran salah ketik lewat `suggest_on_error` di Python 3.14.',
        'Pesan error ditulis ke stderr dan program berhenti dengan status 2.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kasir sering ingin tahu diskon member tanpa membuka program kasir lengkap. Dimas membuat perintah kecil yang menerima total belanja, boleh dengan titik ribuan, beserta flag `--member`, memakai aturan diskon dari praktik 5.6 Python Dasar.',
      ),
      code(
        'python',
        `
        import argparse


        def rupiah_positif(teks):
            """Ubah teks seperti 120.000 menjadi angka rupiah yang lebih dari nol."""
            try:
                nilai = int(teks.replace(".", ""))
            except ValueError:
                raise argparse.ArgumentTypeError(f"{teks!r} bukan angka rupiah") from None
            if nilai <= 0:
                raise argparse.ArgumentTypeError("total harus lebih dari 0")
            return nilai


        def persen_diskon(total, member):
            """Persen diskon member menurut tingkat total belanja."""
            if not member:
                return 0
            if total >= 200000:
                return 15
            if total >= 100000:
                return 10
            if total >= 50000:
                return 5
            return 0


        parser = argparse.ArgumentParser(description="Hitung diskon member Kopi Pagi.")
        parser.add_argument("total", type=rupiah_positif, help="total belanja, boleh memakai titik ribuan")
        parser.add_argument("--member", action="store_true", help="pelanggan adalah member")
        args = parser.parse_args()
        persen = persen_diskon(args.total, args.member)
        bayar = args.total - args.total * persen // 100
        rupiah = f"{bayar:,}".replace(",", ".")
        print(f"Diskon {persen} persen, bayar {rupiah}")
        `,
        { filename: 'diskon.py' },
      ),
      code(
        'text',
        `
        $ python diskon.py 120.000 --member
        Diskon 10 persen, bayar 108.000
        $ python diskon.py 45000 --member
        Diskon 0 persen, bayar 45.000
        $ python diskon.py seratus
        usage: diskon.py [-h] [--member] total
        diskon.py: error: argument total: 'seratus' bukan angka rupiah
        $ python diskon.py 0
        usage: diskon.py [-h] [--member] total
        diskon.py: error: argument total: total harus lebih dari 0
        $ python diskon.py 250000 --memb
        Diskon 15 persen, bayar 212.500
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`rupiah_positif` adalah fungsi `type` buatan sendiri. Ia membuang titik ribuan, mengubah teks menjadi angka, dan menolak angka nol atau minus. Dokumentasi menyebut argparse menangkap `ArgumentTypeError` dari fungsi `type` lalu menampilkan pesannya, sehingga pesan berbahasa Indonesia milik Dimas muncul apa adanya di belakang nama argumen. `from None` dari sub-bab 2.2 menyembunyikan `ValueError` asli dari `int()`, karena pesan buatan sendiri sudah cukup jelas.',
      ),
      p(
        'Baris terakhir memperlihatkan perilaku yang perlu diketahui. `--memb` diterima sebagai `--member`, karena dokumentasi menyebut `allow_abbrev` bernilai True secara bawaan, sehingga nama panjang boleh disingkat selama singkatannya tidak ambigu. Bila singkatan seperti ini tidak diinginkan, buat parser dengan `allow_abbrev=False`.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21 --cabang
        usage: laporan.py [-h] [--cabang CABANG] [--batas-stok N] [-v] tanggal
        laporan.py: error: argument --cabang: expected one argument
        $ python laporan.py 2026-11-21 --cabang Bogor --member
        usage: laporan.py [-h] [--cabang CABANG] [--batas-stok N] [-v] tanggal
        laporan.py: error: unrecognized arguments: --member
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua pesan yang paling sering muncul saat mengetik perintah. `expected one argument` berarti optional argument ditulis tanpa nilainya, di sini `--cabang` di akhir perintah. `unrecognized arguments` berarti ada argumen yang tidak didaftarkan, di sini `--member` yang memang hanya ada di `diskon.py`. Baca baris usage di atas pesan untuk melihat argumen yang tersedia.',
      ),
      code(
        'python',
        `
        import argparse

        parser = argparse.ArgumentParser()
        parser.add_argument("--batas-stok", type=int, default=5)
        args = parser.parse_args()
        print(args.batas-stok)
        `,
        { filename: 'dest.py' },
      ),
      code(
        'text',
        `
        $ python dest.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/dest.py", line 6, in <module>
            print(args.batas-stok)
                  ^^^^^^^^^^
        AttributeError: 'Namespace' object has no attribute 'batas'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`args.batas-stok` dibaca Python sebagai `args.batas` dikurangi `stok`, sehingga yang dicari atribut bernama `batas`. Nama atribut untuk `--batas-stok` adalah `args.batas_stok`, dengan garis bawah, seperti dijelaskan di bagian 3.',
      ),
      code(
        'python',
        `
        import argparse

        parser = argparse.ArgumentParser()
        parser.add_argument("--member", type=bool, default=False)
        args = parser.parse_args()
        print("Member:", args.member)
        `,
        { filename: 'tipe_bool.py' },
      ),
      code(
        'text',
        `
        $ python tipe_bool.py --member False
        Member: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketikan False menghasilkan True. Dokumentasi argparse menyebut `bool` tidak disarankan sebagai `type`, karena `bool` hanya mengubah teks kosong menjadi False dan teks apa pun lainnya menjadi True, termasuk teks False. Untuk pilihan ya atau tidak, pakai flag `action="store_true"` seperti di bagian 3.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`error: the following arguments are required: tanggal`',
            'Positional argument tidak ditulis',
            'Tulis argumennya, sesuai baris usage',
          ],
          [
            '`error: argument --cabang: expected one argument`',
            'Optional argument ditulis tanpa nilai',
            'Tulis nilainya sesudah nama argumen',
          ],
          [
            '`error: unrecognized arguments: --member`',
            'Argumen tidak didaftarkan di parser',
            'Periksa ejaan, atau tambahkan `add_argument`',
          ],
          [
            "`AttributeError: 'Namespace' object has no attribute 'batas'`",
            'Nama atribut ditulis dengan tanda hubung',
            'Pakai garis bawah, `args.batas_stok`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca `sys.argv` dan menulis pesan cara pakai sendiri',
            'Programnya hanya butuh satu argumen',
            'Setiap argumen baru menambah pemeriksaan, sedangkan argparse membuatnya otomatis',
          ],
          [
            'Lupa memberi `type=int` untuk angka',
            'Argumennya memang diketik sebagai angka',
            'Nilainya tetap string, sehingga hitungan gagal atau salah',
          ],
          [
            'Memakai `type=bool` untuk pilihan ya atau tidak',
            'Nilainya memang benar atau salah',
            'Teks False menjadi True, dan dokumentasi tidak menyarankannya',
          ],
          [
            'Membiarkan teks help kosong',
            'Nama argumen sudah jelas bagi penulisnya',
            'Pemakai lain harus membaca kode untuk tahu gunanya',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah contoh yang sama dengan Argparse tutorial, yang memperlihatkan `TypeError` saat argumen yang belum diberi `type` dihitung sebagai angka. Pegangannya, setiap argumen yang bukan teks diberi `type` sejak awal, sehingga kesalahan ketik ditolak di depan pintu dengan pesan yang jelas, bukan di tengah program dengan traceback.',
      ),
      callout(
        'tip',
        'Tulis help seperti untuk orang lain',
        'Program command line sering dipakai orang yang tidak pernah membaca kodenya, termasuk dirimu sendiri tiga bulan kemudian. Isi `description` dan `help` setiap argumen dengan kalimat pendek beserta contoh, seperti misalnya 2026-11-21, karena `-h` adalah satu-satunya dokumentasi yang pasti dibaca.',
      ),

      references(
        {
          label: 'Argparse Tutorial',
          href: 'https://docs.python.org/3.14/howto/argparse.html',
          source: 'Python',
          note: 'Help yang didapat gratis dan argumen yang selalu string',
        },
        {
          label: 'Argparse Tutorial: Introducing Optional arguments',
          href: 'https://docs.python.org/3.14/howto/argparse.html#introducing-optional-arguments',
          source: 'Python',
        },
        {
          label: 'argparse.ArgumentParser',
          href: 'https://docs.python.org/3.14/library/argparse.html#argparse.ArgumentParser',
          source: 'Python',
          note: '`suggest_on_error` dan `color` baru di 3.14',
        },
        {
          label: 'argparse: type',
          href: 'https://docs.python.org/3.14/library/argparse.html#type',
          source: 'Python',
          note: 'Exception yang ditangkap dan peringatan tentang `bool`',
        },
        {
          label: 'argparse: dest',
          href: 'https://docs.python.org/3.14/library/argparse.html#dest',
          source: 'Python',
          note: 'Tanda hubung yang menjadi garis bawah',
        },
        {
          label: 'argparse: allow_abbrev',
          href: 'https://docs.python.org/3.14/library/argparse.html#allow-abbrev',
          source: 'Python',
        },
        {
          label: 'ArgumentParser.error',
          href: 'https://docs.python.org/3.14/library/argparse.html#argparse.ArgumentParser.error',
          source: 'Python',
          note: 'Pesan ke stderr dan status keluar 2',
        },
        {
          label: "What's New In Python 3.14: argparse",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#argparse',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'praktik-cli',
    'Praktik: CLI Laporan Harian',
    15,
    'Membangun ulang laporan harian praktik 3.6 sebagai perintah command line yang memakai argparse, dataclass, Counter, regular expression, logging, dan exception, lengkap dengan pesan help, pilihan format, dan uji yang tidak butuh file.',
    [
      p(
        'Program laporan harian dari praktik 3.6 sudah dipakai Bu Rina setiap malam, dan permintaannya bertambah. Ia ingin memilih hanya laporan teks atau hanya JSON, mengatur berapa menu terlaris yang ditampilkan, dan melihat catatan rinci saat ada yang terasa janggal. Mesin kasir juga mulai mengekspor kode menu dengan huruf kecil, yang lolos dari pemeriksaan lama.',
      ),
      p(
        'Praktik ini menutup kategori Python Menengah dengan memakai hampir semua isinya sekaligus. Transaksi menjadi dataclass dari sub-bab 4.5, hitungan memakai `Counter` dari sub-bab 5.1, bentuk kode diperiksa dengan regular expression dari sub-bab 5.2, dan pilihan command line dibaca dengan `argparse` dari sub-bab 5.3. Janji praktik 3.6 untuk dataclass, `Counter`, dan `argparse` semuanya ditepati di sini.',
      ),

      terms(
        {
          term: 'subcommand dan option',
          meaning:
            'Dua bentuk pilihan di command line. Program ini hanya memakai option, seperti `--format json`, sedangkan subcommand seperti `git commit` dibuat dengan `add_subparsers` milik argparse dan tidak dibutuhkan di sini.',
        },
        {
          term: 'status keluar (exit status)',
          meaning:
            'Angka yang dikembalikan program kepada sistem saat selesai. Dokumentasi `sys.exit` menyebut 0 berarti berhasil dan angka lain berarti gagal.',
        },
        {
          term: 'validasi berlapis',
          meaning:
            'Pemeriksaan yang dilakukan bertahap, dari bentuk data, isi yang masuk akal, sampai kecocokan dengan data lain seperti daftar menu.',
        },
        {
          term: 'fungsi murni',
          meaning:
            'Fungsi yang hasilnya hanya bergantung pada argumennya dan tidak membaca atau menulis apa pun di luar, seperti `ringkas`. Fungsi seperti ini paling mudah diuji.',
        },
      ),

      h2('1. Rancangan program'),
      table(
        ['Bagian', 'Tugas', 'Dari sub-bab'],
        [
          ['`Menu` dan `Transaksi`', 'Dataclass frozen untuk data yang sudah diperiksa', '4.5'],
          [
            '`Transaksi.dari_baris`',
            'Mengubah satu baris CSV, termasuk memeriksa bentuk kode',
            '4.2, 5.2',
          ],
          [
            '`baca_transaksi`',
            'Menolak baris rusak, ganda, dan berkode asing dengan peringatan',
            '2.5, 3.3',
          ],
          ['`ringkas`', 'Menghitung total, porsi, dan jam tersibuk dengan `Counter`', '5.1'],
          ['`teks_laporan` dan `data_json`', 'Menyusun isi laporan teks dan JSON', '3.4, 3.6'],
          ['`buat_parser` dan `main`', 'Membaca command line dan menyusun semuanya', '5.3'],
        ],
      ),
      p(
        'Pembagiannya sama dengan praktik 3.6, perhitungan terpisah dari baca tulis file. Bedanya, kini setiap bagian memakai alat yang paling cocok untuk tugasnya, dan aturan pemeriksaan sebuah transaksi tinggal di satu tempat, yaitu classmethod milik `Transaksi`.',
      ),

      h2('2. File masukan'),
      code(
        'json',
        `
        [
          {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000},
          {"kode": "KP-03", "nama": "Latte", "harga": 22000},
          {"kode": "KP-04", "nama": "Café latte", "harga": 24000},
          {"kode": "MK-05", "nama": "Roti bakar, keju", "harga": 15000}
        ]
        `,
        { filename: 'data/menu.json' },
      ),
      code(
        'text',
        `
        id,waktu,kode,jumlah
        T001,2026-11-21T00:05:00+00:00,KP-01,2
        T002,2026-11-21T00:12:00+00:00,MK-05,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T004,2026-11-21T01:15:00+00:00,KP-09,1
        T005,2026-11-21T01:20:00+00:00,KP-04,dua
        T006,2026-11-21T01:45:00+00:00,KP-01,3
        T007,2026-11-21T05:30:00+00:00,KP-04,1
        T008,2026-11-21T05:50:00+00:00,MK-05,2
        T009,2026-11-21T06:10:00+00:00,kp-03,1
        `,
        { filename: 'data/transaksi-2026-11-21.csv' },
      ),
      p(
        'Menu sama dengan praktik 3.6. Ekspor transaksi juga sama, ditambah satu baris T009 dengan kode `kp-03` berhuruf kecil, bentuk yang mulai muncul dari mesin kasir baru. Kode itu tidak berbentuk dua huruf besar, tanda hubung, dan dua angka, sehingga harus ditolak walaupun Latte memang ada di menu.',
      ),

      h2('3. Program lengkap'),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir, sebagai perintah command line."""

        import argparse
        import csv
        import json
        import logging
        import re
        import sys
        from collections import Counter
        from dataclasses import dataclass
        from datetime import date, datetime
        from pathlib import Path
        from zoneinfo import ZoneInfo

        FOLDER = Path(__file__).parent
        WIB = ZoneInfo("Asia/Jakarta")
        HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")

        logger = logging.getLogger(__name__)


        @dataclass(frozen=True)
        class Menu:
            """Satu menu dari menu.json."""

            kode: str
            nama: str
            harga: int


        @dataclass(frozen=True)
        class Transaksi:
            """Satu baris ekspor mesin kasir yang sudah diperiksa."""

            id: str
            waktu: datetime
            kode: str
            jumlah: int

            @classmethod
            def dari_baris(cls, baris):
                """Buat Transaksi dari dict hasil DictReader, atau ValueError bila rusak."""
                if not POLA_KODE.fullmatch(baris["kode"]):
                    raise ValueError(f"kode {baris['kode']!r} tidak berbentuk XX-00")
                return cls(
                    id=baris["id"],
                    waktu=datetime.fromisoformat(baris["waktu"]).astimezone(WIB),
                    kode=baris["kode"],
                    jumlah=int(baris["jumlah"]),
                )


        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")


        def baca_menu(path):
            """Dict kode menu ke Menu."""
            with open(path, encoding="utf-8") as f:
                return {item["kode"]: Menu(**item) for item in json.load(f)}


        def baca_transaksi(path, menu):
            """Transaksi yang sah. Baris rusak, ganda, atau berkode asing dilewati."""
            sah = []
            sudah_ada = set()
            with open(path, newline="", encoding="utf-8") as f:
                pembaca = csv.DictReader(f)
                for baris in pembaca:
                    nomor = pembaca.line_num
                    try:
                        t = Transaksi.dari_baris(baris)
                    except ValueError as err:
                        logger.warning("Baris %s dilewati, %s", nomor, err)
                        continue
                    if t.id in sudah_ada:
                        logger.warning("Baris %s dilewati, id %s ganda", nomor, t.id)
                        continue
                    if t.kode not in menu:
                        logger.warning("Baris %s dilewati, kode %s asing", nomor, t.kode)
                        continue
                    sudah_ada.add(t.id)
                    sah.append(t)
            logger.debug("%s transaksi sah dari %s", len(sah), path.name)
            return sah


        def ringkas(transaksi, menu):
            """Total, porsi per menu, dan jam tersibuk. Transaksi tidak boleh kosong."""
            porsi = Counter()
            per_jam = Counter()
            for t in transaksi:
                porsi[t.kode] += t.jumlah
                per_jam[t.waktu.hour] += 1
            total = sum(menu[kode].harga * jumlah for kode, jumlah in porsi.items())
            jam, banyak = per_jam.most_common(1)[0]
            return {
                "transaksi": len(transaksi),
                "total": total,
                "porsi": porsi,
                "jam": jam,
                "banyak": banyak,
            }


        def teks_laporan(tanggal, ringkasan, menu, top):
            """Laporan yang enak dibaca Bu Rina."""
            baris = [
                f"Laporan Kopi Pagi, {HARI[tanggal.weekday()]} {tanggal.isoformat()}",
                f"Transaksi sah   : {ringkasan['transaksi']}",
                f"Total penjualan : {format_rupiah(ringkasan['total'])}",
                "",
                f"{top} menu terlaris:",
            ]
            for kode, jumlah in ringkasan["porsi"].most_common(top):
                baris.append(f"  {kode}  {menu[kode].nama:<18}{jumlah:>3} porsi")
            jam, banyak = ringkasan["jam"], ringkasan["banyak"]
            baris += ["", f"Jam tersibuk: {jam:02d}.00 WIB, {banyak} transaksi"]
            return "\\n".join(baris) + "\\n"


        def data_json(tanggal, ringkasan):
            """Ringkasan untuk program lain."""
            return {
                "tanggal": tanggal.isoformat(),
                "transaksi": ringkasan["transaksi"],
                "total": ringkasan["total"],
                "porsi": dict(sorted(ringkasan["porsi"].items())),
                "jam_tersibuk": ringkasan["jam"],
            }


        def buat_parser():
            """Parser command line laporan harian."""
            parser = argparse.ArgumentParser(
                description="Laporan harian Kopi Pagi dari ekspor mesin kasir.",
                suggest_on_error=True,
            )
            parser.add_argument(
                "tanggal", type=date.fromisoformat, help="tanggal laporan, misalnya 2026-11-21"
            )
            parser.add_argument(
                "--format",
                choices=["teks", "json", "semua"],
                default="semua",
                metavar="JENIS",
                help="teks, json, atau semua (bawaan %(default)s)",
            )
            parser.add_argument(
                "--top",
                type=int,
                default=3,
                metavar="N",
                help="banyak menu terlaris (bawaan %(default)s)",
            )
            parser.add_argument(
                "-v", "--verbose", action="store_true", help="tampilkan catatan DEBUG"
            )
            return parser


        def main():
            args = buat_parser().parse_args()
            tingkat = logging.DEBUG if args.verbose else logging.INFO
            logging.basicConfig(level=tingkat, format="%(levelname)s %(message)s")
            folder_data = FOLDER / "data"
            nama = args.tanggal.isoformat()
            try:
                menu = baca_menu(folder_data / "menu.json")
                transaksi = baca_transaksi(folder_data / f"transaksi-{nama}.csv", menu)
            except FileNotFoundError as err:
                logger.error("File tidak ditemukan, %s", Path(err.filename).name)
                return 1
            if not transaksi:
                logger.error("Tidak ada transaksi sah untuk %s", nama)
                return 1
            ringkasan = ringkas(transaksi, menu)
            folder_laporan = FOLDER / "laporan"
            folder_laporan.mkdir(exist_ok=True)
            if args.format in ("teks", "semua"):
                path = folder_laporan / f"{nama}.txt"
                teks = teks_laporan(args.tanggal, ringkasan, menu, args.top)
                path.write_text(teks, encoding="utf-8")
                print("Ditulis:", path.relative_to(FOLDER))
            if args.format in ("json", "semua"):
                path = folder_laporan / f"{nama}.json"
                data = data_json(args.tanggal, ringkasan)
                teks = json.dumps(data, indent=2, ensure_ascii=False)
                path.write_text(teks + "\\n", encoding="utf-8")
                print("Ditulis:", path.relative_to(FOLDER))
            return 0


        if __name__ == "__main__":
            sys.exit(main())
        `,
        { filename: 'laporan.py' },
      ),
      p(
        '`Transaksi.dari_baris` kini juga memeriksa bentuk kode dengan `POLA_KODE.fullmatch`, sehingga `kp-03` ditolak sebelum dicocokkan dengan menu. Semua penolakan dari baris yang rusak berupa `ValueError`, baik dari pola kode, dari `int()`, maupun dari `fromisoformat`, sehingga `baca_transaksi` cukup menangkap satu jenis exception lalu mencatatnya. Pemeriksaan id ganda dan kode asing tetap di `baca_transaksi`, karena keduanya butuh data lain, yaitu id yang sudah dibaca dan daftar menu.',
      ),
      p(
        '`ringkas` memakai dua `Counter`, satu untuk porsi per kode dan satu untuk transaksi per jam, lalu `most_common(1)` mengambil jam tersibuk. Docstring-nya menyebut syarat bahwa transaksi tidak boleh kosong, dan `main` memeriksanya sebelum memanggil. `buat_parser` dipisah dari `main` supaya pilihan command line terkumpul di satu fungsi. `metavar` menjaga baris usage tetap pendek, dan `suggest_on_error` dari Python 3.14 menebak pilihan yang salah ketik.',
      ),
      p(
        '`main` mengembalikan 0 bila berhasil dan 1 bila gagal, lalu `sys.exit(main())` meneruskan angka itu sebagai status keluar. Dokumentasi `sys.exit` menyebut nol dianggap berhasil dan angka lain dianggap gagal oleh shell dan program sejenisnya, sehingga scheduler yang menjalankan laporan setiap malam bisa tahu bila laporan gagal dibuat. Error ditulis lewat `logger.error`, ke stderr, bukan lewat `print`.',
      ),

      h2('4. Menjalankan dan membaca hasilnya'),
      code(
        'text',
        `
        $ python laporan.py -h
        usage: laporan.py [-h] [--format JENIS] [--top N] [-v] tanggal

        Laporan harian Kopi Pagi dari ekspor mesin kasir.

        positional arguments:
          tanggal         tanggal laporan, misalnya 2026-11-21

        options:
          -h, --help      show this help message and exit
          --format JENIS  teks, json, atau semua (bawaan semua)
          --top N         banyak menu terlaris (bawaan 3)
          -v, --verbose   tampilkan catatan DEBUG
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesan help disusun argparse dari `description`, `help`, dan `metavar`. Bu Rina tidak perlu membuka kode untuk tahu pilihan apa saja yang tersedia.',
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        WARNING Baris 11 dilewati, kode 'kp-03' tidak berbentuk XX-00
        Ditulis: laporan/2026-11-21.txt
        Ditulis: laporan/2026-11-21.json
        $ cat laporan/2026-11-21.txt
        Laporan Kopi Pagi, Sabtu 2026-11-21
        Transaksi sah   : 6
        Total penjualan : 181.000

        3 menu terlaris:
          KP-01  Kopi susu           5 porsi
          MK-05  Roti bakar, keju    3 porsi
          KP-03  Latte               1 porsi

        Jam tersibuk: 07.00 WIB, 3 transaksi
        $ cat laporan/2026-11-21.json
        {
          "tanggal": "2026-11-21",
          "transaksi": 6,
          "total": 181000,
          "porsi": {
            "KP-01": 5,
            "KP-03": 1,
            "KP-04": 1,
            "MK-05": 3
          },
          "jam_tersibuk": 7
        }
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Empat peringatan menunjuk empat baris bermasalah, termasuk baris 11 dengan kode berhuruf kecil. Hasilnya sama dengan praktik 3.6, enam transaksi sah dengan total 181.000 dan jam tersibuk 07.00 WIB, ditambah daftar tiga menu terlaris dari `most_common`. KP-03 tampil di urutan ketiga karena muncul lebih dulu daripada KP-04 yang jumlahnya sama. JSON kini menyimpan porsi per kode, diurutkan supaya isinya selalu sama di setiap run.',
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21 --format teks --top 2 -v
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        WARNING Baris 11 dilewati, kode 'kp-03' tidak berbentuk XX-00
        DEBUG 6 transaksi sah dari transaksi-2026-11-21.csv
        Ditulis: laporan/2026-11-21.txt
        $ cat laporan/2026-11-21.txt
        Laporan Kopi Pagi, Sabtu 2026-11-21
        Transaksi sah   : 6
        Total penjualan : 181.000

        2 menu terlaris:
          KP-01  Kopi susu           5 porsi
          MK-05  Roti bakar, keju    3 porsi

        Jam tersibuk: 07.00 WIB, 3 transaksi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`--format teks` hanya menulis laporan teks, `--top 2` memangkas daftar terlaris menjadi dua, dan `-v` menyalakan catatan DEBUG, sehingga baris berisi jumlah transaksi sah ikut tampil. Catatan itu ada di kode sejak awal, dan hanya level logging yang menentukan apakah ia ditampilkan, persis pelajaran sub-bab 2.5.',
      ),

      h2('5. Menguji tanpa file'),
      code(
        'python',
        `
        from datetime import datetime

        from laporan import WIB, Menu, Transaksi, ringkas

        MENU = {
            "KP-01": Menu("KP-01", "Kopi susu", 18000),
            "MK-05": Menu("MK-05", "Roti bakar, keju", 15000),
        }
        WAKTU = "2026-11-21T00:05:00+00:00"

        t = Transaksi.dari_baris({"id": "T1", "waktu": WAKTU, "kode": "KP-01", "jumlah": "2"})
        assert t.waktu == datetime(2026, 11, 21, 7, 5, tzinfo=WIB)
        assert t.jumlah == 2

        for rusak in [
            {"id": "T2", "waktu": WAKTU, "kode": "kp-01", "jumlah": "1"},
            {"id": "T3", "waktu": WAKTU, "kode": "KP-01", "jumlah": "dua"},
        ]:
            try:
                Transaksi.dari_baris(rusak)
            except ValueError:
                pass
            else:
                raise AssertionError(f"baris rusak lolos: {rusak}")

        lain = Transaksi("T4", datetime(2026, 11, 21, 7, 40, tzinfo=WIB), "MK-05", 1)
        hasil = ringkas([t, lain], MENU)
        assert hasil["total"] == 51000
        assert hasil["porsi"].most_common(1) == [("KP-01", 2)]
        assert (hasil["jam"], hasil["banyak"]) == (7, 2)
        print("Semua uji lulus")
        `,
        { filename: 'uji_laporan.py' },
      ),
      code(
        'text',
        `
        $ python uji_laporan.py
        Semua uji lulus
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji ini memeriksa dua bagian yang paling penting tanpa menyentuh folder `data`. `Transaksi.dari_baris` diuji dengan satu baris yang sah dan dua baris rusak yang harus ditolak, termasuk kode berhuruf kecil. Pola `try`, `except`, dan `else` dari Bab 2 memastikan uji gagal bila baris rusak ternyata lolos. `ringkas` diuji dengan dua transaksi buatan yang hasilnya dihitung dengan tangan. Kategori Python Mahir mengganti file seperti ini dengan pytest, yang membuat uji lebih ringkas dan laporannya lebih jelas.',
      ),

      h2('Coba sendiri'),
      p('Tebak baris yang dicetak saat laporan diminta dalam format JSON saja.'),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21 --format json
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        WARNING Baris 11 dilewati, kode 'kp-03' tidak berbentuk XX-00
        Ditulis: laporan/2026-11-21.json
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Peringatan tetap tampil karena berasal dari pembacaan data, yang terjadi apa pun format laporannya. Hanya satu baris Ditulis yang muncul, karena blok untuk laporan teks dilewati. Program tidak menghapus apa pun, sehingga laporan teks dari run sebelumnya tetap ada di folder `laporan`.',
      ),

      h2('Rangkuman'),
      ul(
        'Kumpulkan aturan pemeriksaan satu record di classmethod dataclass, dan biarkan semua penolakan berupa `ValueError` supaya mudah ditangkap.',
        'Pakai `Counter` dan `most_common` untuk hitungan yang perlu diurutkan atau diambil teratasnya.',
        'Periksa bentuk teks dengan `fullmatch`, lalu periksa kecocokannya dengan data lain secara terpisah.',
        'Pisahkan pembuatan parser dari logika program, dan beri setiap pilihan `help` yang jelas.',
        'Kembalikan status keluar dari `main` lewat `sys.exit`, dan tulis error ke stderr lewat logging.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seminggu setelah dipakai, tiga kejadian berikut muncul dari Bu Rina dan kasir lain. Semuanya ditangani program tanpa traceback.',
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-22
        ERROR File tidak ditemukan, transaksi-2026-11-22.csv
        $ python laporan.py 2026-11-21 --format jsn
        usage: laporan.py [-h] [--format JENIS] [--top N] [-v] tanggal
        laporan.py: error: argument --format: invalid choice: 'jsn', maybe you meant 'json'? (choose from 'teks', 'json', 'semua')
        $ python laporan.py 2026-11-21 --top tiga
        usage: laporan.py [-h] [--format JENIS] [--top N] [-v] tanggal
        laporan.py: error: argument --top: invalid int value: 'tiga'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Laporan untuk tanggal yang ekspornya belum ada berhenti dengan satu baris ERROR yang menyebut nama file yang dicari, dan status keluar 1 memberi tahu scheduler bahwa malam itu laporan gagal. Ketikan jsn ditebak sebagai json berkat `suggest_on_error`. Ketikan tiga untuk `--top` ditolak oleh `type=int` sebelum satu file pun dibaca, dan argparse sendiri keluar dengan status 2 untuk kesalahan pemakaian seperti ini. Ketiganya adalah cara wajar orang memakai program, sehingga pantas mendapat pesan, bukan traceback.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> from laporan import ringkas
        >>> ringkas([], {})
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            ringkas([], {})
            ~~~~~~~^^^^^^^^
          File "/home/dimas/belajar-python/laporan.py", line 98, in ringkas
            jam, banyak = per_jam.most_common(1)[0]
                          ~~~~~~~~~~~~~~~~~~~~~~^^^
        IndexError: list index out of range
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ringkas` dengan list kosong gagal di `most_common(1)[0]`, karena `Counter` kosong memberi list kosong dan indeks 0 tidak ada. Ini syarat yang ditulis di docstring-nya, dan alasan `main` memeriksa `if not transaksi` lebih dulu. Pemanggil lain yang memakai `ringkas`, misalnya program laporan mingguan, harus menjaga syarat yang sama.',
      ),
      code(
        'json',
        `
        [
          {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000, "kategori": "kopi"},
          {"kode": "MK-05", "nama": "Roti bakar, keju", "harga": 15000, "kategori": "makanan"}
        ]
        `,
        { filename: 'data/menu.json' },
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/laporan.py", line 197, in <module>
            sys.exit(main())
                     ~~~~^^
          File "/home/dimas/belajar-python/laporan.py", line 171, in main
            menu = baca_menu(folder_data / "menu.json")
          File "/home/dimas/belajar-python/laporan.py", line 62, in baca_menu
            return {item["kode"]: Menu(**item) for item in json.load(f)}
                                  ~~~~^^^^^^^^
        TypeError: Menu.__init__() got an unexpected keyword argument 'kategori'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bu Rina menambahkan kolom kategori ke `menu.json`, dan `Menu(**item)` kini menerima argumen yang tidak dikenalnya. Dataclass hanya menerima field yang ditulis di class, sehingga kolom baru di file langsung memunculkan `TypeError`. Ada dua perbaikan yang wajar. Tambahkan field `kategori` ke `Menu`, atau ambil hanya kolom yang dibutuhkan, `Menu(item["kode"], item["nama"], item["harga"])`, sehingga kolom tambahan di masa depan tidak lagi mematahkan laporan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ERROR File tidak ditemukan, transaksi-2026-11-22.csv`',
            'Ekspor untuk tanggal itu belum ada',
            'Ekspor dari mesin kasir dulu, lalu jalankan lagi',
          ],
          [
            "`error: argument --format: invalid choice: 'jsn', maybe you meant 'json'?`",
            'Pilihan salah ketik',
            'Pakai pilihan yang disarankan',
          ],
          [
            '`IndexError: list index out of range` di `ringkas`',
            '`ringkas` dipanggil tanpa transaksi',
            'Periksa list kosong sebelum memanggil',
          ],
          [
            "`TypeError: Menu.__init__() got an unexpected keyword argument 'kategori'`",
            'File menu mendapat kolom baru',
            'Tambahkan field-nya, atau ambil hanya kolom yang dibutuhkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis seluruh program di `main` tanpa fungsi lain',
            'Programnya hanya dipakai lewat command line',
            'Tidak ada bagian yang bisa diuji tanpa file dan argumen sungguhan',
          ],
          [
            'Mencetak error dengan `print` lalu keluar dengan status 0',
            'Pesannya tetap terlihat',
            'Scheduler dan program lain mengira laporan berhasil dibuat',
          ],
          [
            'Membangun dataclass dengan `**` dari data luar',
            'Ringkas dan semua kolom terbawa',
            'Kolom baru di file mematahkan program, seperti contoh `kategori`',
          ],
          [
            'Memeriksa kode menu hanya dengan `in menu`',
            'Kode yang tidak ada memang ditolak',
            'Bentuk yang salah tidak dilaporkan dengan alasan yang tepat',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah alasan `main` mengembalikan angka. Program yang dijalankan otomatis tidak dibaca orang saat berjalan, dan satu-satunya cara memberi tahu sistem bahwa ia gagal adalah status keluar. Laporan yang gagal tetapi keluar dengan 0 bisa hilang berhari-hari tanpa ada yang sadar.',
      ),
      callout(
        'info',
        'Python Menengah selesai',
        'Dengan praktik ini, Python Menengah selesai. Program laporan ini akan dipakai lagi di kategori Python Mahir, yang menambahkan type hints dan mypy, uji dengan pytest, packaging supaya program bisa dipasang dengan pip, dan alat untuk program yang lebih besar.',
      ),

      references(
        {
          label: 'argparse.ArgumentParser',
          href: 'https://docs.python.org/3.14/library/argparse.html#argparse.ArgumentParser',
          source: 'Python',
          note: '`suggest_on_error` dan `metavar`',
        },
        {
          label: 'ArgumentParser.error',
          href: 'https://docs.python.org/3.14/library/argparse.html#argparse.ArgumentParser.error',
          source: 'Python',
          note: 'Kesalahan pemakaian keluar dengan status 2',
        },
        {
          label: 'collections.Counter',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.Counter',
          source: 'Python',
        },
        {
          label: 'dataclasses.dataclass',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#dataclasses.dataclass',
          source: 'Python',
        },
        {
          label: 're.fullmatch',
          href: 'https://docs.python.org/3.14/library/re.html#re.fullmatch',
          source: 'Python',
        },
        {
          label: 'sys.exit',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.exit',
          source: 'Python',
          note: 'Nol berarti berhasil, angka lain berarti gagal',
        },
        {
          label: 'Logging HOWTO: When to use logging',
          href: 'https://docs.python.org/3.14/howto/logging.html#when-to-use-logging',
          source: 'Python',
        },
      ),
    ],
  ),
];
