import {
  callout,
  code,
  h2,
  image,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Machine Learning — Chapter 2, classification.
 *
 * One question runs through the chapter: which members will not come back. The label is built from
 * a cut-off date, features only from before it and the label only from the 61 days after it, and the
 * model is trained on the 31 March snapshot and tested on the 30 April one, so the test mimics using
 * the model on a later date (plans/jalur-data-science/planning.md, K22). The positive class is
 * `berhenti`, a member who did not visit in the 61 days after the cut-off, because that is the group
 * Bu Rina acts on.
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4,
 * scikit-learn 1.9.1, matplotlib 3.11.2) reading the locked files under public/data/kopi-pagi/.
 * Cases kasus/m2-*.py, outputs keluaran/m2-*.txt and keluaran/m2-*.png.
 */

export const lessons: LessonDraft[] = [
  written(
    'merumuskan-churn',
    'Merumuskan Churn',
    17,
    'Mengubah pertanyaan member mana yang akan berhenti menjadi data yang bisa dipelajari, dengan cut-off date, label window 61 hari, fitur yang hanya dihitung dari masa sebelum cut-off date, training snapshot 31 Maret dan test snapshot 30 April, label yang tidak sempurna, dan data leakage yang membuat model terlihat sempurna.',
    [
      p(
        'Bu Rina merasa beberapa wajah yang dulu datang hampir setiap pagi tidak lagi terlihat. Program member Kopi Pagi bisa mengirim voucher, tetapi voucher yang dikirim setelah pelanggan pergi tidak berguna. Ia ingin tahu lebih awal, member mana yang kemungkinan besar tidak akan datang lagi, supaya voucher dikirim sebelum mereka berhenti.',
      ),
      p(
        'Pertanyaan ini berbeda dari Bab 1. Yang ditebak bukan angka, tetapi satu dari dua kelompok, berhenti atau tetap datang. Itulah klasifikasi. Tetapi sebelum model apa pun, ada pekerjaan yang lebih menentukan, yaitu menuliskan dengan tepat apa arti berhenti dan keterangan apa yang boleh dipakai untuk menebaknya. Hampir semua kesalahan besar dalam proyek churn terjadi di langkah ini.',
      ),

      terms(
        {
          term: 'klasifikasi',
          meaning:
            'Jenis supervised learning yang menebak kelompok dari pilihan yang sudah ada, misalnya berhenti atau kembali. Bila pilihannya dua, disebut klasifikasi biner.',
        },
        {
          term: 'churn',
          meaning:
            'Pelanggan yang berhenti memakai sebuah layanan, dibaca cern. Istilah Inggrisnya dipakai apa adanya di dunia bisnis dan data. Churn tidak pernah diumumkan pelanggan, ia hanya terlihat dari kunjungan yang tidak terjadi, sehingga artinya harus ditetapkan sendiri.',
        },
        {
          term: 'cut-off date',
          meaning:
            'Tanggal yang memisahkan masa lalu dan masa depan di dalam data, dibaca kat-of deit. Fitur hanya boleh dihitung dari data sampai tanggal ini, dan label hanya dari data sesudahnya. Bayangkan satu garis di kalender, semua yang di kirinya boleh dipakai untuk menebak, dan yang di kanannya adalah jawabannya.',
        },
        {
          term: 'label window',
          meaning:
            'Rentang waktu sesudah cut-off date yang dipakai untuk menentukan label. Di bab ini 61 hari. Member yang tidak datang sekali pun di rentang itu diberi label berhenti.',
        },
        {
          term: 'snapshot',
          meaning:
            'Satu tabel berisi semua member pada satu cut-off date, satu baris per member, dengan fitur dari masa lalu dan label dari label window sesudahnya. Arti harfiahnya foto sekejap, keadaan semua member seperti dipotret pada satu tanggal. Bab ini memakai dua snapshot, training snapshot 31 Maret dan test snapshot 30 April.',
        },
        {
          term: 'positive class',
          meaning:
            'Kelompok yang ingin ditemukan, ditulis 1. Di bab ini `berhenti` bernilai 1, karena merekalah yang akan dihubungi Bu Rina. Pilihan ini menentukan arti precision dan recall di sub-bab 2.4.',
        },
      ),

      h2('1. Dari struk menjadi member'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        len(struk), struk["id_member"].nunique(), struk.head(3)
        `,
      ),
      code(
        'text',
        `
        (4082,
         285,
                     tanggal id_member  total
         no_struk
         188      2026-01-03     M0297  63000
         356      2026-01-04     M0167  16000
         371      2026-01-05     M0131  16000)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Hanya baris dengan `id_member` yang dipakai, lalu diringkas menjadi satu baris per struk, karena satu kunjungan adalah satu struk, bukan satu menu. Hasilnya 4.082 struk dari 285 member yang pernah bertransaksi. Agregasi bernama dari kategori Analisis dan Visualisasi Data mengambil tanggal dan id member pertama, yang memang sama di semua baris satu struk, dan menjumlahkan belanjanya.',
      ),

      h2('2. Apa arti berhenti'),
      p(
        'Tidak ada member yang mengirim kabar bahwa ia berhenti. Yang terlihat hanya kunjungan yang tidak terjadi. Jadi artinya harus ditetapkan, dan bab ini memakai satu kalimat. Member berhenti bila ia tidak datang sekali pun dalam 61 hari sesudah cut-off date.',
      ),
      table(
        ['Pilihan label window', 'Akibatnya'],
        [
          [
            'Pendek, misalnya 14 hari',
            'Member yang datang dua minggu sekali ikut dianggap berhenti, sehingga voucher terbuang untuk pelanggan setia',
          ],
          [
            'Panjang, misalnya 120 hari',
            'Data enam bulan hanya cukup untuk sedikit cut-off date, dan Bu Rina baru tahu terlalu lambat',
          ],
          [
            '61 hari, dua bulan',
            'Cukup panjang untuk member yang jarang datang, dan muat dua kali di data Januari sampai Juni',
          ],
        ],
      ),
      p(
        'Tidak ada jawaban yang benar secara mutlak. Panjang label window adalah keputusan bisnis, dan keputusan itu ditulis di awal, sebelum model apa pun dibuat, supaya tidak diam-diam diubah sampai hasilnya terlihat bagus.',
      ),

      h2('3. Snapshot pada satu tanggal'),
      code(
        'python',
        `
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama"])
        uji = potret("2026-04-30")
        uji.shape, uji["berhenti"].sum(), uji["berhenti"].mean().round(3)
        `,
      ),
      code('text', `((215, 6), np.int64(41), np.float64(0.191))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Fungsi `potret` adalah inti bab ini, jadi baca baris demi baris. `lalu` berisi struk sampai cut-off date, dan semua fitur dihitung dari sini saja. `nanti` berisi struk dalam 61 hari sesudahnya, dan hanya dipakai untuk label. `pd.Timedelta(days=panjang)` menambah 61 hari ke sebuah tanggal. Fitur yang dibuat ada empat jenis.',
      ),
      table(
        ['Fitur', 'Arti', 'Diketahui pada cut-off date?'],
        [
          ['`kunjungan`', 'Banyaknya struk sejak pertama datang', 'Ya'],
          ['`belanja`', 'Total belanja dalam rupiah', 'Ya'],
          [
            '`hari_sejak_terakhir`',
            'Berapa hari sejak kunjungan terakhir sampai cut-off date',
            'Ya',
          ],
          ['`umur_hari`', 'Berapa hari sejak kunjungan pertama', 'Ya'],
          ['`kunjungan_per_minggu`', 'Kunjungan dibagi lamanya menjadi member, dalam minggu', 'Ya'],
        ],
      ),
      p(
        '`berhenti` bernilai 1 bila id member tidak ada di `nanti`. `isin` dari kategori Python untuk Data memeriksa keanggotaannya, dan `~` membaliknya. Snapshot 30 April berisi 215 member yang pernah datang sampai tanggal itu. 41 di antaranya, 19,1 persen, tidak datang sekali pun di Mei dan Juni.',
      ),

      h2('4. Isi snapshot'),
      code('python', `uji.head(4)`),
      code(
        'text',
        `
                   kunjungan  belanja  hari_sejak_terakhir  umur_hari  \\
        id_member
        M0001              3    97000                   19         53
        M0002              8   236000                    4         93
        M0003             16   422000                    0         42
        M0004              1    48000                    1          1

                   kunjungan_per_minggu  berhenti
        id_member
        M0001                      0.39         1
        M0002                      0.60         0
        M0003                      2.60         0
        M0004                      3.50         0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap baris satu member. M0003 datang 16 kali dalam 42 hari, terakhir di hari cut-off date, dan tetap datang. M0001 datang 3 kali, terakhir 19 hari sebelumnya, dan tidak kembali. Perhatikan M0004. Ia baru datang sekali, sehari sebelum cut-off date, sehingga lajunya tercatat 3,50 kunjungan per minggu, lebih tinggi dari M0003. Angka itu bukan kesetiaan, hanya akibat membagi dengan umur yang sangat pendek. Fitur turunan seperti ini bisa menipu untuk member baru, dan model akan mempelajarinya apa adanya.',
      ),
      code(
        'python',
        `uji.groupby("berhenti")[["kunjungan", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]].median()`,
      ),
      code(
        'text',
        `
                  kunjungan  hari_sejak_terakhir  umur_hari  kunjungan_per_minggu
        berhenti
        0               7.0                  4.0       50.0                  1.40
        1               3.0                 32.0       59.0                  0.43
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Nilai tengah kedua kelompok sudah bercerita. Member yang tetap datang biasanya datang terakhir 4 hari sebelum cut-off date, dengan laju 1,40 kunjungan seminggu. Member yang berhenti terakhir datang 32 hari sebelumnya, dengan laju 0,43. Hari sejak kunjungan terakhir kemungkinan menjadi fitur terkuat, dan sub-bab 2.2 mengujinya.',
      ),

      h2('5. Training snapshot dan test snapshot'),
      code(
        'python',
        `
        latih = potret("2026-03-31")
        latih.shape, latih["berhenti"].sum(), latih["berhenti"].mean().round(3), latih.index.isin(uji.index).sum()
        `,
      ),
      code('text', `((147, 6), np.int64(24), np.float64(0.163), np.int64(147))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Model akan dilatih dengan snapshot 31 Maret, fitur dari Januari sampai Maret dan label dari April dan Mei, lalu diuji dengan snapshot 30 April, fitur sampai April dan label dari Mei dan Juni. Inilah pemisahan menurut waktu dari sub-bab 1.3 dalam bentuk untuk churn. Bu Rina akan memakai model ini pada tanggal yang belum terjadi, dan test snapshot yang datang kemudian meniru keadaan itu. Pemisahan ini masih menyimpan satu data leakage yang halus. Label snapshot 31 Maret baru lengkap pada 31 Mei, sesudah cut-off date test snapshot. Sub-bab 3.4 mengukur akibatnya, dan di data ini akibatnya hampir nol.',
      ),
      p(
        'Training snapshot lebih kecil, 147 member, karena banyak member baru mendaftar di April. Proporsi berhentinya juga berbeda, 16,3 persen dibanding 19,1 persen. Ke-147 member itu semuanya ada lagi di test snapshot, dengan fitur dan label yang dihitung ulang sebulan kemudian. Orangnya sama, keadaannya berbeda, dan itu memang yang akan terjadi saat model dipakai bulan demi bulan.',
      ),

      h2('6. Label yang tidak sempurna'),
      code(
        'python',
        `
        pergi = latih.index[latih["berhenti"] == 1]
        juni = struk[struk["tanggal"] > "2026-05-31"]
        len(pergi), pergi.isin(juni["id_member"]).sum()
        `,
      ),
      code('text', `(24, np.int64(3))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dari 24 member yang diberi label berhenti di snapshot 31 Maret, karena tidak datang di April dan Mei, 3 ternyata datang lagi di bulan Juni. Label ini bukan kenyataan mutlak bahwa seseorang berhenti selamanya. Ia hanya berarti tidak datang dalam 61 hari. Model yang dilatih dengan label ini menebak hal yang sama, dan laporan untuk Bu Rina harus memakai kalimat yang sama, kemungkinan tidak datang dalam dua bulan ke depan.',
      ),

      h2('7. Data leakage'),
      p(
        'Fitur paling kuat di bagian 4 adalah hari sejak kunjungan terakhir. Ada godaan untuk menghitungnya dengan cara yang lebih sederhana, dari data terakhir yang ada, 30 Juni, bukan dari cut-off date.',
      ),
      code(
        'python',
        `
        akhir = struk.groupby("id_member")["tanggal"].max()
        bocor = uji.assign(hari_sejak_terakhir_juni=(pd.Timestamp("2026-06-30") - akhir.reindex(uji.index)).dt.days)
        pd.crosstab(bocor["hari_sejak_terakhir_juni"] > 61, bocor["berhenti"])
        `,
      ),
      code(
        'text',
        `
        berhenti                    0   1
        hari_sejak_terakhir_juni
        False                     174   0
        True                        0  41
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Satu aturan sederhana, lebih dari 61 hari sejak kunjungan terakhir per 30 Juni, menebak ke-215 member dengan sempurna. Tentu saja, karena member yang tidak datang di Mei dan Juni pasti kunjungan terakhirnya paling lambat 30 April, lebih dari 61 hari sebelum 30 Juni. Fitur ini berisi jawabannya sendiri. Pada 30 April, saat voucher harus dikirim, angka ini belum ada. Inilah data leakage dari sub-bab 1.2 dalam bentuk waktu, dan bentuk inilah yang paling sering terjadi di proyek churn sungguhan, karena tabel pelanggan biasanya hanya menyimpan keadaan terakhir.',
      ),
      callout(
        'warning',
        'Hasil sempurna adalah tanda bahaya',
        'Model churn yang akurasinya mendekati sempurna hampir selalu memakai keterangan dari masa sesudah cut-off date. Periksa setiap fitur, dihitung sampai tanggal berapa. Dalam fungsi `potret`, semua fitur berasal dari `lalu`, dan hanya label yang berasal dari `nanti`.',
      ),

      h2('Coba sendiri'),
      p(
        'Cut-off date ditulis sebagai teks. Tebak dulu apa yang terjadi bila ditulis dengan gaya Indonesia, hari lebih dulu.',
      ),
      code(
        'python',
        `pd.Timestamp("30-04-2026"), pd.Timestamp("01-04-2026"), potret("01-04-2026").shape`,
      ),
      code('text', `(Timestamp('2026-04-30 00:00:00'), Timestamp('2026-01-04 00:00:00'), (2, 6))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Tidak ada error di keduanya. `30-04-2026` terbaca benar, 30 April, karena tidak ada bulan ke-30. Tetapi `01-04-2026` terbaca 4 Januari, bulan lebih dulu, dan snapshot-nya hanya berisi 2 member. Ini jebakan yang sama dengan `dayfirst` di sub-bab 1.6 kategori Analisis dan Visualisasi Data. Tulis cut-off date selalu dalam format ISO, `2026-04-01`, yang hanya punya satu arti.',
      ),

      h2('Rangkuman'),
      ul(
        'Klasifikasi menebak kelompok. Di bab ini `berhenti` bernilai 1, positive class, karena merekalah yang dihubungi.',
        'Arti berhenti ditetapkan di awal. Di sini tidak datang dalam 61 hari sesudah cut-off date.',
        'Fitur hanya dihitung dari data sampai cut-off date, label hanya dari label window sesudahnya.',
        'Training snapshot 31 Maret, 147 member dan 16,3 persen berhenti. Test snapshot 30 April, 215 member dan 19,1 persen berhenti.',
        'Labelnya tidak sempurna. 3 dari 24 member berlabel berhenti datang lagi di Juni.',
        'Fitur yang dihitung sampai akhir data menebak semua member dengan sempurna, karena ia berisi jawabannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di pekerjaan lamanya, Rafi pernah membuat model churn dengan akurasi 99 persen dari tabel pelanggan yang menyimpan tanggal transaksi terakhir. Model itu gagal total saat dipakai, karena tanggal terakhir di tabel itu selalu diperbarui sampai hari ini. Ketika Dimas menunjukkan fungsi `potret`, Rafi langsung bertanya hal yang sama untuk setiap kolom, dihitung sampai tanggal berapa. Mereka menuliskan jawabannya sebagai komentar di atas fungsi, dan setiap fitur baru harus melewati pertanyaan itu.',
      ),
      steps(
        {
          title: 'Tulis arti label dalam satu kalimat',
          body: 'Misalnya tidak datang dalam 61 hari sesudah cut-off date. Tulis sebelum melihat hasil model.',
        },
        {
          title: 'Pisahkan masa lalu dan masa depan',
          body: 'Fitur dari data sampai cut-off date, label dari label window sesudahnya, di dalam satu fungsi.',
        },
        {
          title: 'Buat training snapshot dan test snapshot pada tanggal berbeda',
          body: 'Test snapshot yang lebih baru meniru keadaan saat model dipakai.',
        },
        {
          title: 'Periksa label dan fitur yang menipu',
          body: 'Berapa yang kembali sesudah label window, dan fitur turunan apa yang aneh untuk member baru.',
        },
        {
          title: 'Curigai hasil yang sempurna',
          body: 'Cari fitur yang dihitung sesudah cut-off date.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Tidak ada error, snapshot hanya berisi 2 member',
            '`01-04-2026` terbaca 4 Januari',
            'Cut-off date dalam format ISO, `2026-04-01`',
          ],
          [
            'Tidak ada error, satu fitur menebak semua member dengan benar',
            'Fitur dihitung dari data sesudah cut-off date',
            'Hitung semua fitur dari `lalu` saja',
          ],
          [
            'Tidak ada error, member baru punya laju kunjungan tertinggi',
            'Membagi dengan umur yang sangat pendek',
            'Baca fitur turunan untuk member baru dengan hati-hati, atau beri batas umur minimal',
          ],
          [
            'Tidak ada error, proporsi berhenti berbeda antara training snapshot dan test snapshot',
            'Keadaan berubah dari bulan ke bulan, misalnya member baru di April',
            'Catat proporsinya di setiap snapshot, dan ingat saat membaca akurasi di sub-bab 2.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung fitur dari seluruh data',
            'Lebih banyak data, lebih akurat',
            'Fitur berisi jawabannya. Akurasi sempurna yang tidak bisa dipakai',
          ],
          [
            'Mengubah panjang label window sampai model terlihat bagus',
            'Semua panjang sama-sama masuk akal',
            'Itu memilih hasil sesudah melihatnya, sehingga angkanya terlalu optimis',
          ],
          [
            'Menyebut label sebagai berhenti selamanya',
            'Namanya memang berhenti',
            '3 dari 24 datang lagi di Juni. Artinya tidak datang dalam 61 hari',
          ],
          [
            'Menulis cut-off date dengan gaya Indonesia',
            'Terbaca benar untuk 30 April',
            '`01-04-2026` menjadi 4 Januari tanpa error',
          ],
        ],
      ),

      references(
        {
          label: 'Common pitfalls and recommended practices, Data leakage',
          href: 'https://scikit-learn.org/stable/common_pitfalls.html',
          source: 'scikit-learn',
        },
        {
          label: 'pandas.Timedelta',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Timedelta.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Timestamp',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Timestamp.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.isin',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.isin.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'regresi-logistik',
    'Regresi Logistik',
    18,
    'Model klasifikasi pertama dengan LogisticRegression, peringatan ConvergenceWarning yang menunjuk ke skala belanja dalam rupiah, membaca arah koefisien, predict dan predict_proba, kurva peluang berbentuk S yang melewati 0,5 di hari ke-36, dan kenapa regresi linear tidak cocok untuk label 0 dan 1.',
    [
      p(
        'Snapshot sudah siap. Untuk setiap member ada lima keterangan dan satu jawaban, berhenti atau tidak. Bu Rina tidak butuh jawaban ya atau tidak saja. Ia butuh urutan, member mana yang paling perlu dihubungi lebih dulu, karena voucher terbatas. Model yang memberi peluang, bukan hanya tebakan, menjawab kebutuhan itu.',
      ),
      p(
        'Regresi logistik adalah model klasifikasi paling dasar, dan namanya menyesatkan karena ia dipakai untuk klasifikasi, bukan regresi. Ia masih sepupu dekat regresi linear di Bab 1, setiap fitur dikali koefisien lalu dijumlahkan, tetapi hasil penjumlahannya dilipat menjadi peluang antara 0 dan 1. Sub-bab ini melatihnya, menemui peringatan pertama yang hampir pasti ditemui pemula, dan membaca peluangnya.',
      ),

      terms(
        {
          term: 'regresi logistik',
          meaning:
            'Model klasifikasi yang menjumlahkan fitur dikali koefisien seperti regresi linear, lalu mengubah jumlahnya menjadi peluang dengan fungsi berbentuk S. Di scikit-learn `LogisticRegression`. Istilah Inggrisnya logistic regression.',
        },
        {
          term: 'predict_proba',
          meaning:
            'Method model klasifikasi yang mengembalikan peluang setiap kelas, satu kolom per kelas. Urutan kolomnya mengikuti `classes_`, sehingga untuk label 0 dan 1, kolom kedua adalah peluang kelas 1, di sini peluang berhenti.',
        },
        {
          term: 'threshold',
          meaning:
            'Batas peluang yang mengubah peluang menjadi tebakan kelas, dibaca thres-hold. `predict` memakai 0,5, sehingga member dengan peluang berhenti di atas 0,5 ditebak berhenti. Sub-bab 2.4 memilih threshold lain berdasarkan keputusan bisnis.',
        },
        {
          term: 'konvergen',
          meaning:
            'Keadaan ketika proses mencari koefisien terbaik sudah berhenti berubah, dibaca kon-ver-gen, istilah Inggrisnya converge. `LogisticRegression` mencari koefisiennya selangkah demi selangkah, dan berhenti bila sudah konvergen atau bila batas langkah, `max_iter`, habis.',
        },
        {
          term: 'fungsi sigmoid',
          meaning:
            'Fungsi berbentuk S, `1 / (1 + e^-z)`, yang mengubah angka berapa pun menjadi antara 0 dan 1. Angka 0 menjadi 0,5, angka besar mendekati 1, dan angka sangat negatif mendekati 0. Di sini `z` adalah jumlah fitur dikali koefisien ditambah intercept.',
        },
      ),

      h2('1. Model pertama, dan peringatan pertama'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LogisticRegression
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama"])
        latih = potret("2026-03-31")
        uji = potret("2026-04-30")
        fitur = ["kunjungan", "belanja", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        model = LogisticRegression().fit(latih[fitur], latih["berhenti"])
        `,
      ),
      code(
        'text',
        `
        /usr/local/lib/python3.14/site-packages/sklearn/linear_model/_logistic.py:599: ConvergenceWarning: lbfgs failed to converge after 100 iteration(s) (status=1):
        STOP: TOTAL NO. OF ITERATIONS REACHED LIMIT

        Increase the number of iterations to improve the convergence (max_iter=100).
        You might also want to scale the data as shown in:
            https://scikit-learn.org/stable/modules/preprocessing.html
        Please also refer to the documentation for alternative solver options:
            https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression
        `,
        {
          caption:
            'Peringatan asli dari kernel Jupyter, scikit-learn 1.9.1. Awal baris pertama adalah lokasi file scikit-learn di mesin penguji, di komputermu lokasinya di dalam folder venv',
        },
      ),
      p(
        'Fungsi `potret` sama dengan sub-bab 2.1, dan model dilatih dengan snapshot 31 Maret. Sel ini tidak berhenti dengan error. Model tetap jadi dan tetap bisa menebak, tetapi scikit-learn memunculkan peringatan di bawah sel. Peringatan seperti ini paling sering diabaikan pemula, karena kodenya tetap jalan.',
      ),
      p(
        'Baca pesannya. `lbfgs`, cara bawaan `LogisticRegression` mencari koefisien menurut dokumentasinya, belum konvergen setelah 100 langkah, batas bawaan `max_iter`. Pesannya menawarkan dua jalan, menambah banyaknya langkah, atau menskalakan data. Jalan mana yang benar bergantung pada penyebabnya.',
      ),

      h2('2. Peringatan yang menunjuk ke skala'),
      code('python', `model.n_iter_, latih[fitur].max().tolist()`),
      code('text', `(array([100], dtype=int32), [32.0, 874000.0, 75.0, 87.0, 7.0])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`n_iter_` mencatat banyaknya langkah yang terpakai, 100, tepat di batas. Nilai terbesar setiap fitur menunjukkan sebabnya. Kunjungan paling banyak 32, hari paling banyak 87, laju paling banyak 7, tetapi belanja sampai 874.000 rupiah. Satu fitur yang angkanya puluhan ribu kali lebih besar dari yang lain membuat langkah pencarian koefisien menjadi sangat tidak seimbang. Dimas mencoba kedua jalan yang ditawarkan, ditambah satu jalan lagi, membuang belanja.',
      ),
      table(
        ['Cara', 'Langkah yang terpakai', 'Peringatan'],
        [
          ['Belanja dalam rupiah, batas 100 langkah', '100, berhenti di batas', 'Ya'],
          ['Belanja dalam rupiah, `max_iter=10000`', '201', 'Tidak'],
          ['Belanja dalam ribu rupiah, batas 100 langkah', '63', 'Tidak'],
          ['Tanpa belanja, batas 100 langkah', '39', 'Tidak'],
        ],
      ),
      p(
        'Ketiga cara terakhir sama-sama konvergen, dan sub-bab 2.5 memperlihatkan kualitas tebakannya hampir sama. Menambah langkah hanya mengobati gejala, model butuh dua kali lipat langkah karena masalah skalanya tetap ada. Membuang belanja menghilangkan keterangan yang mungkin berguna. Mengubah satuannya menjadi ribu rupiah, saran skala di pesan itu dalam bentuk paling sederhana, menghilangkan sebabnya tanpa membuang apa pun. Bab 3 memakai cara skala yang lebih umum, `StandardScaler`.',
      ),
      code(
        'python',
        `
        for t in [latih, uji]:
            t["belanja_ribu"] = t["belanja"] / 1000
        fitur = ["kunjungan", "belanja_ribu", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        model = LogisticRegression().fit(latih[fitur], latih["berhenti"])
        pd.Series(model.coef_[0], index=fitur).round(3), round(model.intercept_[0], 3), model.n_iter_
        `,
      ),
      code(
        'text',
        `
        (kunjungan              -0.157
         belanja_ribu            0.002
         hari_sejak_terakhir     0.077
         umur_hari               0.017
         kunjungan_per_minggu   -0.552
         dtype: float64,
         np.float64(-2.338),
         array([63], dtype=int32))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Perulangan menambah kolom `belanja_ribu` ke kedua snapshot, karena setiap perubahan pada training set harus dilakukan juga pada test set. Model kini konvergen dalam 63 langkah, tanpa peringatan. `coef_` di model klasifikasi berbentuk dua dimensi, dan untuk dua kelas ia hanya punya satu baris, sehingga `coef_[0]` mengambil baris satu-satunya.',
      ),

      h2('3. Membaca arah koefisien'),
      p(
        'Koefisien regresi logistik tidak dibaca dalam satuan member atau persen, karena ia bekerja pada angka `z` sebelum dilipat menjadi peluang. Yang bisa dibaca dengan aman adalah arahnya. Positif berarti fitur yang lebih besar menaikkan peluang berhenti, negatif berarti menurunkannya, bila fitur lain tetap.',
      ),
      table(
        ['Fitur', 'Koefisien', 'Arah'],
        [
          [
            '`hari_sejak_terakhir`',
            '0,077',
            'Makin lama tidak datang, makin besar peluang berhenti',
          ],
          ['`kunjungan_per_minggu`', '-0,552', 'Makin sering datang, makin kecil peluang berhenti'],
          ['`kunjungan`', '-0,157', 'Makin banyak kunjungan, makin kecil peluang berhenti'],
          [
            '`umur_hari`',
            '0,017',
            'Member yang lebih lama, dengan kunjungan yang sama, sedikit lebih berisiko',
          ],
          ['`belanja_ribu`', '0,002', 'Hampir tidak berpengaruh'],
        ],
      ),
      p(
        'Arah ini cocok dengan nilai tengah di sub-bab 2.1. Baris `umur_hari` menarik. Dengan banyaknya kunjungan yang sama, member yang sudah lama tercatat berarti jarang datang, sehingga sedikit lebih berisiko. Sama seperti Bab 1, arti setiap koefisien bergantung pada fitur lain yang ikut. Besarnya juga bergantung pada satuan, sehingga 0,002 untuk belanja tidak bisa dibandingkan langsung dengan -0,552 untuk laju.',
      ),

      h2('4. predict dan predict_proba'),
      code(
        'python',
        `model.predict(uji[fitur].head(4)), model.predict_proba(uji[fitur].head(4)).round(3), model.classes_`,
      ),
      code(
        'text',
        `
        (array([0, 0, 0, 0]),
         array([[0.619, 0.381],
                [0.835, 0.165],
                [0.992, 0.008],
                [0.986, 0.014]]),
         array([0, 1]))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Empat member pertama test snapshot, M0001 sampai M0004. `predict` memberi kelas, keempatnya 0, kembali. `predict_proba` memberi peluang setiap kelas, dan dokumentasinya menyebut urutan kolomnya mengikuti `classes_`, di sini 0 lalu 1. Kolom kedua adalah peluang berhenti, dan setiap baris berjumlah 1. M0001 punya peluang berhenti 0,381, lebih kecil dari 0,5, sehingga `predict` menebaknya kembali. Padahal M0001 benar-benar berhenti, seperti terlihat di sub-bab 2.1. Threshold 0,5 bukan aturan alam, dan sub-bab 2.4 membahasnya.',
      ),
      code(
        'python',
        `
        peluang = model.predict_proba(uji[fitur])[:, 1]
        pd.Series(peluang).describe().round(3), (peluang >= 0.5).sum(), uji["berhenti"].sum()
        `,
      ),
      code(
        'text',
        `
        (count    215.000
         mean       0.205
         std        0.282
         min        0.001
         25%        0.023
         50%        0.067
         75%        0.239
         max        0.999
         dtype: float64,
         np.int64(30),
         np.int64(41))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`[:, 1]` mengambil kolom kedua untuk semua baris, indexing dua dimensi dari kategori Python untuk Data. Rata-rata peluang berhenti 0,205, dekat dengan 19,1 persen member yang benar-benar berhenti. Separuh member punya peluang di bawah 0,067, dan hanya 30 member yang peluangnya 0,5 ke atas, sedangkan yang benar-benar berhenti 41. Dengan threshold 0,5, model ini hati-hati, ia jarang menebak berhenti.',
      ),

      h2('5. Kurva peluang'),
      p(
        'Seperti apa hubungan satu fitur dengan peluang berhenti? Dimas membuat 91 member khayalan yang semuanya bernilai tengah di fitur lain, lalu hanya mengubah hari sejak kunjungan terakhir dari 0 sampai 90.',
      ),
      code(
        'python',
        `
        garis = pd.DataFrame({"kunjungan": uji["kunjungan"].median(), "belanja_ribu": uji["belanja_ribu"].median(), "hari_sejak_terakhir": range(0, 91), "umur_hari": uji["umur_hari"].median(), "kunjungan_per_minggu": uji["kunjungan_per_minggu"].median()})
        garis["peluang"] = model.predict_proba(garis[fitur])[:, 1]
        fig, ax = plt.subplots(figsize=(8, 4))
        ax.plot(garis["hari_sejak_terakhir"], garis["peluang"])
        ax.axhline(0.5, color="gray", linestyle=":", linewidth=1)
        ax.set_ylim(0, 1)
        ax.set_xlabel("Hari sejak kunjungan terakhir")
        ax.set_ylabel("Peluang berhenti")
        ax.set_title("Regresi logistik, fitur lain di nilai tengah member");
        `,
      ),
      image(
        '/images/data-science/ml/2-2-kurva-peluang.png',
        'Grafik satu garis peluang berhenti terhadap hari sejak kunjungan terakhir, dari 0 sampai 90 hari, dengan garis putus-putus abu-abu di peluang 0,5. Garis berbentuk S, mulai sekitar 0,06 di hari 0, naik perlahan, melewati 0,5 di sekitar hari ke-36, lalu mendatar mendekati 0,98 di hari 90.',
        691,
        392,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      code(
        'python',
        `
        garis.loc[garis["peluang"] >= 0.5, "hari_sejak_terakhir"].min(), uji[["kunjungan", "belanja_ribu", "umur_hari", "kunjungan_per_minggu"]].median().tolist()
        `,
      ),
      code('text', `(np.int64(36), [6.0, 185.0, 52.0, 1.17])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Untuk member dengan 6 kunjungan, belanja 185 ribu, 52 hari menjadi member, dan 1,17 kunjungan seminggu, peluang berhenti melewati 0,5 di hari ke-36 tanpa kunjungan. Kurvanya berbentuk S. Di awal dan di akhir ia hampir datar, karena peluang tidak bisa turun di bawah 0 atau naik di atas 1, dan perubahan paling cepat terjadi di sekitar 0,5. Bentuk ini datang dari fungsi sigmoid.',
      ),
      code(
        'python',
        `
        z = model.intercept_[0] + (model.coef_[0] * uji[fitur].iloc[0]).sum()
        round(z, 3), round(1 / (1 + np.exp(-z)), 3), round(model.predict_proba(uji[fitur].iloc[[0]])[0, 1], 3)
        `,
      ),
      code('text', `(np.float64(-0.486), np.float64(0.381), np.float64(0.381))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dihitung dengan tangan untuk M0001. `z` adalah intercept ditambah setiap fitur dikali koefisiennya, -0,486, persis seperti regresi linear. Lalu sigmoid mengubahnya, `1 / (1 + np.exp(-z))`, menjadi 0,381, sama dengan `predict_proba`. `iloc[[0]]` dengan dua kurung siku mengambil baris pertama sebagai tabel, karena `predict_proba` meminta tabel. Tidak ada keajaiban di dalam model ini, hanya penjumlahan dan satu fungsi.',
      ),

      h2('6. Kenapa bukan regresi linear'),
      p(
        'Label 0 dan 1 juga angka. Apa yang salah bila regresi linear dari Bab 1 langsung dipakai?',
      ),
      code(
        'python',
        `
        from sklearn.linear_model import LinearRegression
        lin = LinearRegression().fit(latih[fitur], latih["berhenti"])
        t = lin.predict(uji[fitur])
        round(t.min(), 3), round(t.max(), 3), (t < 0).sum(), (t > 1).sum()
        `,
      ),
      code('text', `(np.float64(-0.138), np.float64(1.654), np.int64(31), np.int64(8))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Tebakannya dari -0,138 sampai 1,654. 31 member mendapat tebakan di bawah 0 dan 8 di atas 1. Peluang berhenti -0,138 atau 1,654 tidak punya arti. Garis lurus tidak tahu bahwa jawabannya hanya di antara 0 dan 1, sedangkan sigmoid melipatnya ke rentang itu. Karena itu klasifikasi memakai regresi logistik, walau namanya regresi.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu peluang berhenti M0003, member yang datang 16 kali dan terakhir di hari cut-off date, lalu bandingkan dengan M0001.',
      ),
      code(
        'python',
        `
        contoh = uji.loc[["M0001", "M0003"]].copy()
        contoh["peluang_berhenti"] = model.predict_proba(contoh[fitur])[:, 1].round(3)
        contoh
        `,
      ),
      code(
        'text',
        `
                   kunjungan  belanja  hari_sejak_terakhir  umur_hari  \\
        id_member
        M0001              3    97000                   19         53
        M0003             16   422000                    0         42

                   kunjungan_per_minggu  berhenti  belanja_ribu  peluang_berhenti
        id_member
        M0001                      0.39         1          97.0             0.381
        M0003                      2.60         0         422.0             0.008
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'M0003 hanya 0,008, kurang dari satu persen, dan memang tetap datang. `copy()` membuat `contoh` salinan tersendiri seperti `bogor` di sub-bab 3.5 kategori Analisis dan Visualisasi Data. Dengan Copy-on-Write pandas 3, menambah kolom ke potongan memang tidak pernah mengubah `uji`, dan `copy()` membuat niat itu tertulis jelas. Peluang yang sangat kecil dan sangat besar biasanya tepat. Kesalahan model paling banyak terjadi di peluang tengah, seperti M0001 di 0,381.',
      ),

      h2('Rangkuman'),
      ul(
        '`LogisticRegression` menjumlahkan fitur dikali koefisien, lalu melipatnya menjadi peluang dengan sigmoid.',
        '`ConvergenceWarning` berarti pencarian koefisien berhenti di batas langkah. Di sini sebabnya belanja dalam rupiah, dan mengubahnya menjadi ribu menyelesaikannya.',
        'Koefisien dibaca arahnya. Lama tidak datang menaikkan peluang berhenti, sering datang menurunkannya.',
        '`predict_proba(X)[:, 1]` adalah peluang kelas 1, berhenti. `predict` memakai threshold 0,5.',
        'Dengan threshold 0,5, hanya 30 member ditebak berhenti, padahal 41 benar-benar berhenti.',
        'Regresi linear memberi tebakan di bawah 0 dan di atas 1 untuk label 0 dan 1.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas sempat melaporkan model pertamanya tanpa menyebut peringatan di bawah sel, karena kodenya jalan. Rafi yang membaca notebook itu bertanya kenapa peringatannya dibiarkan. Setelah melihat nilai terbesar setiap fitur, Dimas mengubah belanja menjadi ribu rupiah, dan sejak itu ia menulis satu aturan di awal setiap notebook, peringatan dibaca dan diselesaikan sebelum hasilnya dilaporkan, atau ditulis alasannya bila sengaja dibiarkan.',
      ),
      steps(
        {
          title: 'Latih dengan fitur yang sudah dipilih',
          body: '`LogisticRegression().fit(X_latih, y_latih)` dengan training snapshot.',
        },
        {
          title: 'Baca setiap peringatan',
          body: 'Untuk `ConvergenceWarning`, lihat `n_iter_` dan nilai terbesar setiap fitur sebelum menaikkan `max_iter`.',
        },
        {
          title: 'Ubah perubahan yang sama di training set dan test set',
          body: 'Kolom baru seperti `belanja_ribu` dibuat di kedua snapshot.',
        },
        {
          title: 'Ambil peluang kelas yang benar',
          body: 'Periksa `classes_`, lalu `predict_proba(X)[:, 1]` untuk kelas 1.',
        },
        {
          title: 'Bandingkan banyaknya tebakan dengan kenyataan',
          body: 'Berapa yang ditebak berhenti dengan threshold 0,5, dan berapa yang benar-benar berhenti.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ConvergenceWarning: lbfgs failed to converge after 100 iteration(s)`',
            'Fitur dengan skala yang jauh berbeda, di sini belanja dalam rupiah',
            'Samakan skalanya, misalnya ribu rupiah atau `StandardScaler` di Bab 3. `max_iter` hanya menambah langkah',
          ],
          [
            'Tidak ada error, peluang berhenti tampak terbalik',
            'Kolom `[:, 0]` diambil, padahal itu peluang kelas 0, kembali',
            'Periksa `classes_`, lalu ambil kolom kelas yang dimaksud',
          ],
          [
            'Tidak ada error, model menebak hampir semua member kembali',
            'Threshold bawaan 0,5, dan kelas berhenti hanya sekitar seperlima',
            'Pilih threshold dengan cara sub-bab 2.4',
          ],
          [
            'Tidak ada error, tebakan di bawah 0 atau di atas 1',
            'Regresi linear dipakai untuk label 0 dan 1',
            '`LogisticRegression`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengabaikan `ConvergenceWarning`',
            'Kodenya tetap jalan dan model tetap menebak',
            'Koefisiennya belum selesai dicari. Di sini sebabnya skala belanja',
          ],
          [
            'Langsung menaikkan `max_iter`',
            'Pesannya menyarankan itu lebih dulu',
            'Butuh 201 langkah karena sebabnya tetap ada. Ribu rupiah cukup 63',
          ],
          [
            'Membaca koefisien sebagai persen',
            'Bentuknya sama dengan regresi linear',
            'Ia bekerja pada `z` sebelum sigmoid. Baca arahnya',
          ],
          [
            'Menganggap 0,5 sebagai threshold yang benar',
            'Bawaan `predict`',
            'M0001 berpeluang 0,381 dan benar-benar berhenti, tetapi ditebak kembali',
          ],
        ],
      ),

      references(
        {
          label: 'sklearn.linear_model.LogisticRegression',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html',
          source: 'scikit-learn',
          note: 'Solver bawaan lbfgs, max_iter 100, dan urutan kolom predict_proba',
        },
        {
          label: 'Linear Models, Logistic regression',
          href: 'https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.exceptions.ConvergenceWarning',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.exceptions.ConvergenceWarning.html',
          source: 'scikit-learn',
        },
        {
          label: 'Preprocessing data',
          href: 'https://scikit-learn.org/stable/modules/preprocessing.html',
          source: 'scikit-learn',
          note: 'Halaman yang ditunjuk pesan peringatan untuk menskalakan data',
        },
      ),
    ],
  ),
  written(
    'akurasi-yang-menipu',
    'Akurasi yang Menipu',
    16,
    'Akurasi 85,6 persen yang hanya 4,7 poin di atas model yang selalu menebak kembali, DummyClassifier, confusion matrix dan arti keempat selnya, balanced accuracy, dan dua jebakan, matriks yang tertukar tanpa error dan peluang yang dikirim ke metrik kelas.',
    [
      p(
        'Dimas melaporkan model regresi logistiknya kepada Rafi dengan bangga. Akurasinya di test snapshot 85,6 persen, artinya model menebak benar untuk 184 dari 215 member. Rafi hanya bertanya satu hal, berapa akurasi model yang tidak berpikir sama sekali, yang selalu menebak semua member tetap datang?',
      ),
      p(
        'Jawabannya 80,9 persen, karena 174 dari 215 member memang tetap datang. Model Dimas hanya 4,7 poin lebih baik dari menebak hal yang sama untuk semua orang, dan model yang tidak berpikir itu tidak menemukan satu pun member yang berhenti, padahal merekalah yang dicari Bu Rina. Sub-bab ini membongkar kenapa akurasi menipu ketika satu kelas jauh lebih sedikit, dan alat apa yang memperlihatkan hal yang disembunyikannya.',
      ),

      terms(
        {
          term: 'akurasi',
          meaning:
            'Bagian tebakan yang benar dari semua tebakan, istilah Inggrisnya accuracy. Mudah dimengerti, tetapi memberi bobot yang sama untuk setiap member, sehingga kelas yang banyak menguasai angkanya.',
        },
        {
          term: 'kelas tidak seimbang',
          meaning:
            'Keadaan ketika satu kelas jauh lebih sedikit dari yang lain, istilah Inggrisnya imbalanced classes. Di test snapshot, berhenti hanya 41 dari 215, 19,1 persen. Hampir semua masalah yang menarik, churn, penipuan, penyakit langka, berbentuk seperti ini.',
        },
        {
          term: 'DummyClassifier',
          meaning:
            'Baseline untuk klasifikasi, pasangan `DummyRegressor` di sub-bab 1.5. Dengan `strategy="most_frequent"`, ia selalu menebak kelas yang paling banyak di training set.',
        },
        {
          term: 'confusion matrix',
          meaning:
            'Tabel dua kali dua yang menghitung setiap pasangan kelas sebenarnya dan kelas tebakan. Dibaca kon-fyu-syen, istilah Inggrisnya dipakai apa adanya. Ia memperlihatkan jenis kesalahan, bukan hanya banyaknya.',
        },
        {
          term: 'true positive, false positive, false negative, true negative',
          meaning:
            'Nama keempat sel confusion matrix, dengan positif berarti berhenti. True positive, member berhenti yang ditebak berhenti. False negative, member berhenti yang ditebak kembali, yaitu yang terlewat. False positive, member yang tetap datang tetapi ditebak berhenti. True negative, member yang tetap datang dan ditebak kembali.',
        },
        {
          term: 'balanced accuracy',
          meaning:
            'Rata-rata bagian yang tertebak benar di setiap kelas, menurut dokumentasi scikit-learn rata-rata recall setiap kelas. Model yang selalu menebak satu kelas selalu mendapat 0,5 di klasifikasi biner, berapa pun ketidakseimbangannya.',
        },
      ),

      h2('1. Akurasi dan baseline-nya'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LogisticRegression
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["belanja_ribu"] = f["belanja"] / 1000
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama", "belanja"])
        latih = potret("2026-03-31")
        uji = potret("2026-04-30")
        fitur = ["kunjungan", "belanja_ribu", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        model = LogisticRegression().fit(latih[fitur], latih["berhenti"])
        peluang = model.predict_proba(uji[fitur])[:, 1]
        from sklearn.dummy import DummyClassifier
        from sklearn.metrics import accuracy_score, confusion_matrix, balanced_accuracy_score
        pembanding = DummyClassifier(strategy="most_frequent").fit(latih[fitur], latih["berhenti"])
        accuracy_score(uji["berhenti"], pembanding.predict(uji[fitur])), accuracy_score(uji["berhenti"], model.predict(uji[fitur])), pembanding.predict(uji[fitur]).sum()
        `,
      ),
      code('text', `(0.8093023255813954, 0.8558139534883721, np.int64(0))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapannya sama dengan sub-bab 2.2, dengan satu perubahan di fungsi `potret`. Belanja langsung dihitung dalam ribu rupiah, dan kolom rupiahnya dibuang, supaya keputusan di sub-bab 2.2 tidak perlu diulang di setiap sel. Variabel `peluang` disiapkan untuk sub-bab berikutnya.',
      ),
      p(
        '`DummyClassifier` dipakai seperti model sungguhan, `fit` lalu `predict`. Di training snapshot, kelas terbanyak adalah 0, kembali, sehingga ia menebak 0 untuk semua member di test snapshot, dan jumlah tebakan berhentinya 0. Akurasinya 0,809, persis bagian member yang tetap datang. Regresi logistik 0,856. Selisih 4,7 poin itu satu-satunya bukti bahwa model Dimas belajar sesuatu, dan akurasi tidak bisa menjelaskan apa yang dipelajarinya.',
      ),

      h2('2. Confusion matrix'),
      code('python', `confusion_matrix(uji["berhenti"], model.predict(uji[fitur]))`),
      code(
        'text',
        `
        array([[164,  10],
               [ 21,  20]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dokumentasi `confusion_matrix` menjelaskan susunannya. Baris adalah kelas sebenarnya, kolom adalah kelas tebakan, keduanya terurut 0 lalu 1. Lebih mudah dibaca bila diberi nama.',
      ),
      code(
        'python',
        `
        pd.crosstab(uji["berhenti"].map({0: "kembali", 1: "berhenti"}), pd.Series(model.predict(uji[fitur]), index=uji.index).map({0: "kembali", 1: "berhenti"}), rownames=["sebenarnya"], colnames=["tebakan"])
        `,
      ),
      code(
        'text',
        `
        tebakan     berhenti  kembali
        sebenarnya
        berhenti          20       21
        kembali           10      164
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`crosstab` dari sub-bab 2.3 kategori Analisis dan Visualisasi Data menghitung tabel yang sama dengan label, dan mengurutkannya menurut abjad, sehingga berhenti di atas. `map` mengganti 0 dan 1 dengan nama, dan `rownames` serta `colnames` memberi judul kedua sisi tabel. Kini keempat angka bisa dibaca sebagai kalimat.',
      ),
      table(
        ['Sel', 'Banyak', 'Artinya bagi Bu Rina'],
        [
          [
            'True positive',
            '20',
            'Member yang berhenti dan ditemukan model, voucher sampai ke orang yang tepat',
          ],
          [
            'False negative',
            '21',
            'Member yang berhenti tetapi terlewat, lebih dari separuh yang dicari',
          ],
          [
            'False positive',
            '10',
            'Member yang tetap datang tetapi ditandai, voucher yang tidak perlu',
          ],
          ['True negative', '164', 'Member yang tetap datang dan dibiarkan'],
        ],
      ),
      p(
        'Akurasi 0,856 adalah 20 ditambah 164 dibagi 215. Ia menggabungkan dua hal yang sangat berbeda nilainya bagi Bu Rina, menemukan member yang berhenti, dan tidak mengganggu member yang tetap datang. Confusion matrix memisahkannya, dan memperlihatkan bahwa model ini melewatkan 21 dari 41 member yang berhenti.',
      ),

      h2('3. Confusion matrix baseline'),
      code('python', `confusion_matrix(uji["berhenti"], pembanding.predict(uji[fitur]))`),
      code(
        'text',
        `
        array([[174,   0],
               [ 41,   0]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kolom kanan, tebakan berhenti, kosong. Baseline benar di 174 member yang tetap datang dan salah di semua 41 member yang berhenti. Akurasinya 0,809, tampak hampir sebaik model sungguhan, padahal untuk tugas Bu Rina ia sama sekali tidak berguna. Inilah bentuk paling jelas dari akurasi yang menipu.',
      ),

      h2('4. Balanced accuracy'),
      code(
        'python',
        `
        round(balanced_accuracy_score(uji["berhenti"], pembanding.predict(uji[fitur])), 3), round(balanced_accuracy_score(uji["berhenti"], model.predict(uji[fitur])), 3)
        `,
      ),
      code('text', `(0.5, 0.715)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Balanced accuracy menghitung bagian yang benar di setiap kelas, lalu merata-ratakannya, sehingga kelas yang sedikit punya bobot yang sama dengan kelas yang banyak. Untuk regresi logistik, kelas kembali benar 164 dari 174, 0,943, dan kelas berhenti benar 20 dari 41, 0,488. Rata-ratanya 0,715. Baseline benar 174 dari 174 dan 0 dari 41, rata-ratanya 0,5. Kini jaraknya terlihat, 0,5 lawan 0,715, bukan 0,809 lawan 0,856. Seperti fungsi metrik di sub-bab 1.5, `balanced_accuracy_score` mengembalikan float biasa, sehingga dibulatkan dengan `round`.',
      ),
      callout(
        'tip',
        'Laporkan bersama baseline-nya',
        'Setiap angka klasifikasi dilaporkan bersama angka baseline di data yang sama, dan bersama confusion matrix. Satu angka akurasi tanpa keduanya hampir tidak berarti di data yang tidak seimbang.',
      ),

      h2('Coba sendiri'),
      p(
        'Urutan argumen metrik klasifikasi sama dengan sub-bab 1.5, nilai sebenarnya lebih dulu. Tebak dulu apa yang terjadi bila urutannya tertukar di `confusion_matrix`.',
      ),
      code('python', `confusion_matrix(model.predict(uji[fitur]), uji["berhenti"])`),
      code(
        'text',
        `
        array([[164,  21],
               [ 10,  20]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak ada error. Tabelnya tertransposisi, 21 dan 10 bertukar tempat. Dibaca dengan susunan baris kelas sebenarnya, tabel ini berkata model melewatkan 10 member yang berhenti dan salah menandai 21 member yang tetap datang, kebalikan dari kenyataan. Kesalahan seperti ini lolos ke laporan karena angkanya tetap masuk akal. Biasakan memberi nama argumen, `confusion_matrix(y_true=..., y_pred=...)`, atau memakai `crosstab` dengan label seperti bagian 2.',
      ),

      h2('Rangkuman'),
      ul(
        'Di data tidak seimbang, model yang selalu menebak kelas terbanyak sudah mendapat akurasi tinggi, di sini 0,809.',
        '`DummyClassifier(strategy="most_frequent")` adalah baseline wajib untuk klasifikasi.',
        'Confusion matrix memisahkan jenis kesalahan. Regresi logistik menemukan 20 dan melewatkan 21 dari 41 member yang berhenti.',
        'Balanced accuracy merata-ratakan bagian yang benar per kelas. Baseline 0,5, regresi logistik 0,715.',
        'Nilai sebenarnya selalu argumen pertama. Matriks yang tertukar tidak memunculkan error.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan Dimas berubah dari satu kalimat, akurasi 85,6 persen, menjadi confusion matrix berlabel dengan dua kalimat di bawahnya. Model menemukan 20 dari 41 member yang tidak datang di Mei dan Juni, dan menandai 10 member yang ternyata tetap datang. Bu Rina langsung bertanya hal yang tidak pernah bisa ditanyakan dari angka akurasi, bisakah lebih banyak yang ditemukan, walau voucher terbuang sedikit lebih banyak? Pertanyaan itu adalah isi sub-bab 2.4.',
      ),
      steps(
        {
          title: 'Hitung proporsi kelas',
          body: 'Bila satu kelas jauh lebih sedikit, akurasi akan menipu.',
        },
        {
          title: 'Ukur baseline',
          body: '`DummyClassifier(strategy="most_frequent")` di snapshot yang sama.',
        },
        {
          title: 'Buat confusion matrix berlabel',
          body: 'Nilai sebenarnya di baris, tebakan di kolom, dengan nama kelas.',
        },
        {
          title: 'Terjemahkan setiap sel',
          body: 'Berapa yang ditemukan, berapa yang terlewat, berapa yang salah ditandai.',
        },
        {
          title: 'Laporkan balanced accuracy di samping akurasi',
          body: 'Angka yang memberi bobot sama pada kelas yang sedikit.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: Classification metrics can't handle a mix of binary and continuous-multioutput targets`",
            'Hasil `predict_proba`, peluang dua kolom, dikirim ke `accuracy_score` yang meminta kelas',
            '`model.predict(X)` untuk metrik kelas, atau peluang satu kolom untuk metrik peluang di sub-bab 2.5',
          ],
          [
            'Tidak ada error, akurasi tinggi tetapi tidak ada yang ditemukan',
            'Model menebak kelas terbanyak untuk hampir semua baris',
            'Confusion matrix dan balanced accuracy',
          ],
          [
            'Tidak ada error, angka terlewat dan salah tanda tertukar',
            'Argumen `confusion_matrix` tertukar',
            'Nilai sebenarnya lebih dulu, atau tulis nama argumennya',
          ],
          [
            "`AttributeError: 'float' object has no attribute 'round'`",
            'Fungsi metrik mengembalikan float biasa',
            '`round(nilai, 3)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan akurasi 85,6 persen saja',
            'Angkanya tinggi dan mudah dimengerti',
            'Model yang tidak berpikir sudah 80,9 persen',
          ],
          [
            'Membandingkan model dengan akurasi saja',
            'Satu angka paling mudah dibandingkan',
            'Baseline tidak menemukan satu pun member yang berhenti, dan akurasi menyembunyikannya',
          ],
          [
            'Membaca confusion matrix tanpa label',
            'Susunannya tampak jelas',
            'Urutan argumen yang tertukar membalik arti dua sel tanpa error',
          ],
          [
            'Menganggap semua kesalahan sama mahalnya',
            'Akurasi menghitungnya sama',
            'Melewatkan member yang berhenti dan mengirim voucher yang tidak perlu punya harga berbeda',
          ],
        ],
      ),

      references(
        {
          label: 'sklearn.dummy.DummyClassifier',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.metrics.confusion_matrix',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html',
          source: 'scikit-learn',
          note: 'Baris kelas sebenarnya, kolom kelas tebakan',
        },
        {
          label: 'sklearn.metrics.balanced_accuracy_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.balanced_accuracy_score.html',
          source: 'scikit-learn',
          note: 'Rata-rata recall setiap kelas',
        },
        {
          label: 'sklearn.metrics.accuracy_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.accuracy_score.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'precision-recall-dan-ambang',
    'Precision, Recall, dan Threshold',
    17,
    'Precision dan recall untuk member yang berhenti, F1, membaca classification_report, menurunkan threshold dari 0,5 sampai 0,1 dan melihat yang tertangkap dan yang terbuang, memilih threshold dari anggaran 60 voucher tanpa menyentuh label, dan peringatan precision tanpa tebakan positif.',
    [
      p(
        'Sub-bab 2.3 berakhir dengan pertanyaan Bu Rina, bisakah lebih banyak member yang berhenti ditemukan, walau sebagian voucher terbuang? Pertanyaan itu sebenarnya dua pertanyaan. Dari member yang dihubungi, berapa yang memang akan berhenti? Dan dari member yang akan berhenti, berapa yang berhasil dihubungi?',
      ),
      p(
        'Kedua pertanyaan itu punya nama, precision dan recall, dan keduanya hampir selalu saling tarik. Menghubungi lebih banyak orang menangkap lebih banyak yang berhenti, tetapi juga mengganggu lebih banyak yang tetap datang. Model memberi peluang. Yang memilih titik di antara keduanya adalah threshold, dan threshold adalah keputusan bisnis, bukan bawaan scikit-learn.',
      ),

      terms(
        {
          term: 'precision',
          meaning:
            'Dari semua yang ditebak positif, bagian yang benar-benar positif. Di sini, dari member yang dihubungi, berapa bagian yang memang tidak datang. Dokumentasi scikit-learn menulisnya tp dibagi tp ditambah fp, dan menyebutnya kemampuan untuk tidak menandai yang negatif sebagai positif. Dibaca pre-si-syen.',
        },
        {
          term: 'recall',
          meaning:
            'Dari semua yang benar-benar positif, bagian yang tertebak positif. Di sini, dari member yang tidak datang, berapa bagian yang berhasil dihubungi. Rumusnya tp dibagi tp ditambah fn. Disebut juga sensitivity.',
        },
        {
          term: 'F1',
          meaning:
            'Satu angka yang menggabungkan precision dan recall, yaitu rata-rata harmonik keduanya, `2 * precision * recall / (precision + recall)`. Ia kecil bila salah satunya kecil, sehingga model tidak bisa menutupi recall yang buruk dengan precision yang tinggi.',
        },
        {
          term: 'pos_label',
          meaning:
            'Argumen yang menyebut kelas mana yang dianggap positif. Bawaannya 1, menurut dokumentasi `precision_score`, sehingga di bab ini precision dan recall otomatis dihitung untuk member yang berhenti.',
        },
        {
          term: 'support',
          meaning:
            'Kolom di `classification_report` berisi banyaknya baris sebenarnya di setiap kelas, di sini 174 kembali dan 41 berhenti.',
        },
      ),

      h2('1. Precision dan recall'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LogisticRegression
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["belanja_ribu"] = f["belanja"] / 1000
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama", "belanja"])
        latih = potret("2026-03-31")
        uji = potret("2026-04-30")
        fitur = ["kunjungan", "belanja_ribu", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        model = LogisticRegression().fit(latih[fitur], latih["berhenti"])
        peluang = model.predict_proba(uji[fitur])[:, 1]
        from sklearn.metrics import precision_score, recall_score, classification_report, f1_score
        tebakan = model.predict(uji[fitur])
        round(precision_score(uji["berhenti"], tebakan), 3), round(recall_score(uji["berhenti"], tebakan), 3), round(f1_score(uji["berhenti"], tebakan), 3)
        `,
      ),
      code('text', `(0.667, 0.488, 0.563)`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapannya sama dengan sub-bab 2.3. Dengan threshold bawaan 0,5, precision 0,667 dan recall 0,488. Bandingkan dengan confusion matrix sub-bab 2.3. Model menandai 30 member, dan 20 di antaranya memang berhenti, 20 dibagi 30 adalah 0,667. Dari 41 yang berhenti, 20 tertandai, 20 dibagi 41 adalah 0,488. Kalimatnya untuk Bu Rina, dua dari tiga voucher sampai ke orang yang tepat, tetapi lebih dari separuh member yang berhenti tidak mendapat voucher sama sekali. F1 0,563 menggabungkan keduanya, dan lebih dekat ke recall yang lebih kecil. `recall_score` dan `f1_score` dipanggil dengan pola yang sama dengan `precision_score`, nilai sebenarnya dulu, lalu tebakan.',
      ),

      h2('2. classification_report'),
      code(
        'python',
        `print(classification_report(uji["berhenti"], tebakan, target_names=["kembali", "berhenti"], digits=3))`,
      ),
      code(
        'text',
        `
                      precision    recall  f1-score   support

             kembali      0.886     0.943     0.914       174
            berhenti      0.667     0.488     0.563        41

            accuracy                          0.856       215
           macro avg      0.777     0.715     0.739       215
        weighted avg      0.845     0.856     0.847       215
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`classification_report` menghitung precision, recall, dan F1 untuk setiap kelas sekaligus, dan `print` menampilkannya sebagai tabel teks. `target_names` memberi nama kelas sesuai urutan 0 lalu 1, dan `digits=3` menentukan angka di belakang titik. Baris berhenti sama dengan bagian 1. Baris kembali memperlihatkan model sangat baik untuk kelas yang banyak, recall 0,943.',
      ),
      p(
        'Dua baris rata-rata di bawah sering membingungkan. `macro avg` adalah rata-rata biasa kedua kelas, dan recall-nya 0,715, sama dengan balanced accuracy di sub-bab 2.3. `weighted avg` ditimbang dengan support, sehingga dikuasai kelas kembali yang 174 baris, dan F1-nya 0,847 terlihat bagus padahal F1 kelas berhenti hanya 0,563. Untuk tugas Bu Rina, yang dibaca adalah baris berhenti.',
      ),

      h2('3. Menggeser threshold'),
      p(
        '`predict` memakai threshold 0,5. Dengan peluang dari `predict_proba`, threshold bisa dipilih sendiri. Dimas mencoba lima threshold.',
      ),
      code(
        'python',
        `
        baris = []
        for ambang in [0.5, 0.4, 0.3, 0.2, 0.1]:
            t = (peluang >= ambang).astype(int)
            baris.append({"ambang": ambang, "dihubungi": t.sum(), "tertangkap": int((t & uji["berhenti"].to_numpy()).sum()), "precision": round(precision_score(uji["berhenti"], t), 3), "recall": round(recall_score(uji["berhenti"], t), 3)})
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
           ambang  dihubungi  tertangkap  precision  recall
        0     0.5         30          20      0.667   0.488
        1     0.4         36          22      0.611   0.537
        2     0.3         45          26      0.578   0.634
        3     0.2         65          32      0.492   0.780
        4     0.1         94          36      0.383   0.878
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`peluang >= ambang` menghasilkan mask, dan `astype(int)` mengubahnya menjadi tebakan 0 dan 1. `&` antara dua array 0 dan 1 menghitung baris yang ditebak berhenti dan memang berhenti, true positive. Setiap kali threshold turun, lebih banyak member dihubungi, lebih banyak yang berhenti tertangkap, dan bagian voucher yang tepat sasaran mengecil. Di threshold 0,2, 32 dari 41 member yang berhenti tertangkap, tetapi hanya separuh dari 65 voucher yang sampai ke orang yang tepat. Di threshold 0,1, 94 member dihubungi untuk menangkap 36.',
      ),
      p(
        'Tidak ada threshold yang benar secara statistik. Yang menentukan adalah harga kedua kesalahan bagi Kopi Pagi, berapa harga satu voucher untuk member yang toh tetap datang, dibanding berapa yang hilang bila seorang member berhenti tanpa pernah dihubungi. Angka itu milik Bu Rina, bukan milik model.',
      ),

      h2('4. Memilih threshold dari anggaran'),
      p(
        'Bu Rina tidak punya angka kerugian per member, tetapi ia punya anggaran, 60 voucher untuk bulan ini. Itu cukup untuk memilih threshold. Kirim voucher ke 60 member dengan peluang berhenti tertinggi.',
      ),
      code(
        'python',
        `
        urut = np.sort(peluang)[::-1]
        ambang_60 = urut[59]
        t60 = (peluang >= ambang_60).astype(int)
        round(ambang_60, 3), t60.sum(), int((t60 & uji["berhenti"].to_numpy()).sum())
        `,
      ),
      code('text', `(np.float64(0.225), np.int64(60), 30)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`np.sort` mengurutkan peluang dari kecil ke besar, dan `[::-1]` membaliknya, slicing dari kategori Python untuk Data. Peluang urutan ke-60, `urut[59]`, adalah 0,225, dan itulah threshold-nya. Dengan 60 voucher, 30 dari 41 member yang berhenti tertangkap, recall sekitar 0,73, dan precision 0,5.',
      ),
      p(
        'Perhatikan bahwa memilih 60 teratas sama sekali tidak memakai label. Ia hanya mengurutkan peluang, sesuatu yang bisa dilakukan Bu Rina pada cut-off date sungguhan, sebelum tahu siapa yang akan berhenti. Label baru dipakai sesudahnya untuk menghitung berapa yang tertangkap. Yang tidak boleh adalah memilih threshold yang membuat F1 atau recall di test set paling bagus, karena itu memilih dengan melihat jawabannya, kesalahan yang sama dengan memilih kedalaman decision tree dari test set di sub-bab 1.6.',
      ),
      callout(
        'info',
        'Model mengurutkan, manusia memutuskan',
        'Regresi logistik di sini paling berguna sebagai cara mengurutkan member dari yang paling berisiko. Berapa banyak yang dihubungi ditentukan anggaran dan harga kesalahan, dua hal yang tidak ada di data. Sub-bab 2.5 mengukur seberapa baik urutan itu, tanpa memilih threshold sama sekali.',
      ),

      h2('Coba sendiri'),
      p(
        'Bayangkan anggaran voucher bulan ini nol, sehingga tidak ada member yang ditandai. Tebak dulu berapa precision-nya.',
      ),
      code('python', `precision_score(uji["berhenti"], np.zeros(len(uji), dtype=int))`),
      code(
        'text',
        `
        /usr/local/lib/python3.14/site-packages/sklearn/metrics/_classification.py:1879: UndefinedMetricWarning: Precision is ill-defined and being set to 0.0 due to no predicted samples. Use \`zero_division\` parameter to control this behavior.
          _warn_prf(average, modifier, f"{metric.capitalize()} is", result.shape[0])
        0.0
        `,
        {
          caption:
            'Peringatan dan keluaran asli dari kernel Jupyter. Awal baris pertama adalah lokasi file scikit-learn di mesin penguji',
        },
      ),
      p(
        'Precision adalah tp dibagi semua tebakan positif, dan tidak ada tebakan positif, sehingga pembaginya nol. scikit-learn memunculkan `UndefinedMetricWarning` lalu mengembalikan 0,0. Dokumentasinya menyebut argumen `zero_division` mengatur nilai pengganti itu, dan bawaannya bertindak seperti 0 disertai peringatan. Peringatan ini muncul juga di threshold yang sangat tinggi, saat tidak ada peluang yang melewatinya. Precision 0 di sini bukan berarti semua tebakan salah, melainkan tidak ada tebakan untuk dinilai.',
      ),

      h2('Rangkuman'),
      ul(
        'Precision, dari yang dihubungi berapa yang tepat. Recall, dari yang berhenti berapa yang dihubungi.',
        'Dengan threshold 0,5, precision 0,667 dan recall 0,488. F1 0,563.',
        'Di `classification_report`, baca baris kelas yang dicari. `weighted avg` dikuasai kelas yang banyak.',
        'Menurunkan threshold menaikkan recall dan menurunkan precision. Threshold 0,2 menangkap 32 dari 41 dengan 65 voucher.',
        'Memilih 60 member teratas dari peluang tidak memakai label, dan menangkap 30 dari 41.',
        'Threshold yang dipilih dengan melihat label test set adalah memilih dari jawaban.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyetujui 60 voucher. Dimas menyerahkan daftar 60 member dengan peluang tertinggi, tanpa angka peluangnya, karena kepala cabang cenderung membaca 0,23 sebagai pasti berhenti. Di laporan ia menulis perkiraan dari snapshot 30 April, dari 60 voucher sekitar separuh sampai ke member yang memang akan tidak datang, dan sekitar tiga perempat member yang akan tidak datang mendapat voucher. Ia juga menulis bahwa angka itu dari satu snapshot, dan bisa bergeser bulan depan.',
      ),
      steps(
        {
          title: 'Tentukan positive class',
          body: 'Kelas yang akan ditindaklanjuti, di sini berhenti. Pastikan bernilai 1 atau sebut dengan `pos_label`.',
        },
        {
          title: 'Hitung precision dan recall di threshold bawaan',
          body: 'Lalu terjemahkan keduanya menjadi kalimat tentang voucher dan member.',
        },
        {
          title: 'Buat tabel beberapa threshold',
          body: 'Banyaknya dihubungi, tertangkap, precision, dan recall di setiap threshold.',
        },
        {
          title: 'Pilih threshold dari keputusan bisnis',
          body: 'Anggaran atau harga kesalahan, tanpa melihat label test set.',
        },
        {
          title: 'Laporkan perkiraannya dengan batasnya',
          body: 'Dari satu snapshot, dan bisa bergeser di snapshot berikutnya.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`UndefinedMetricWarning: Precision is ill-defined and being set to 0.0 due to no predicted samples.`',
            'Tidak ada satu pun tebakan positif, misalnya threshold terlalu tinggi',
            'Periksa banyaknya tebakan positif. Atur `zero_division` bila memang disengaja',
          ],
          [
            'Tidak ada error, precision dan recall kelas yang salah',
            'Positive class bukan 1, atau label ditulis sebagai teks',
            'Sebutkan `pos_label` sesuai kelas yang dicari',
          ],
          [
            'Tidak ada error, `weighted avg` terlihat bagus',
            'Rata-rata ditimbang dengan support, dikuasai kelas yang banyak',
            'Baca baris kelas yang dicari',
          ],
          [
            'Tidak ada error, recall di test set sangat bagus setelah threshold diatur',
            'Threshold dipilih dengan melihat label test set',
            'Pilih dari anggaran atau harga kesalahan, atau dari training set',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Selalu memakai threshold 0,5',
            'Bawaan `predict`',
            'Hanya 20 dari 41 member yang berhenti tertangkap',
          ],
          [
            'Mengejar recall setinggi mungkin',
            'Tidak ada member yang terlewat',
            'Threshold 0,1 menghubungi 94 member untuk menangkap 36',
          ],
          [
            'Melaporkan `weighted avg`',
            'Satu angka yang terlihat bagus',
            'F1-nya 0,847, padahal F1 kelas berhenti 0,563',
          ],
          [
            'Memilih threshold yang paling bagus di test set',
            'Itu threshold terbaik yang terlihat',
            'Pilihannya memakai jawaban, sehingga angka yang dilaporkan terlalu optimis',
          ],
        ],
      ),

      references(
        {
          label: 'sklearn.metrics.precision_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_score.html',
          source: 'scikit-learn',
          note: 'Rumus tp per tp ditambah fp, pos_label, dan zero_division',
        },
        {
          label: 'sklearn.metrics.recall_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.recall_score.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.metrics.classification_report',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html',
          source: 'scikit-learn',
        },
        {
          label: 'Metrics and scoring, Precision, recall and F-measures',
          href: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'kurva-roc-dan-auc',
    'Kurva ROC dan AUC',
    16,
    'Mengukur seberapa baik model mengurutkan member tanpa memilih threshold, roc_curve dan 46 threshold-nya, membaca kurva ROC regresi logistik dan decision tree kedalaman 2, AUC sebagai bagian pasangan yang terurut benar dari 7.134 pasangan, AUC keempat cara di sub-bab 2.2, dan dua jebakan, kolom peluang yang salah dan tebakan kelas.',
    [
      p(
        'Sub-bab 2.4 berakhir dengan kesimpulan bahwa model paling berguna sebagai cara mengurutkan member. Precision dan recall mengukur hasil di satu threshold, dan threshold berubah setiap kali anggaran berubah. Rafi bertanya hal yang lebih mendasar. Bila dua model dibandingkan, model mana yang urutannya lebih baik, berapa pun anggarannya nanti?',
      ),
      p(
        'Kurva ROC menjawabnya dengan menggambar hasil di semua threshold sekaligus, dan AUC meringkas kurva itu menjadi satu angka dengan arti yang sangat konkret. Sub-bab ini membandingkan regresi logistik dengan decision tree sederhana dan menunaikan janji di sub-bab 2.2, membandingkan keempat cara mengatasi peringatan konvergensi.',
      ),

      terms(
        {
          term: 'true positive rate',
          meaning:
            'Nama lain recall di kurva ROC, bagian member berhenti yang tertebak berhenti. Disingkat TPR.',
        },
        {
          term: 'false positive rate',
          meaning:
            'Bagian member yang tetap datang tetapi ditebak berhenti, false positive dibagi semua yang benar-benar negatif. Disingkat FPR. Di sini artinya bagian member setia yang ikut dikirimi voucher.',
        },
        {
          term: 'kurva ROC',
          meaning:
            'Garis yang menghubungkan pasangan FPR dan TPR di setiap threshold, dari threshold tertinggi yang tidak menandai siapa pun sampai terendah yang menandai semua orang. ROC singkatan receiver operating characteristic, nama dari dunia radar yang tetap dipakai.',
        },
        {
          term: 'AUC',
          meaning:
            'Area under the curve, luas di bawah kurva ROC, dari 0 sampai 1. Nilai 0,5 setara menebak acak, dan 1 berarti urutan sempurna. Artinya yang paling berguna, peluang member yang berhenti mendapat peluang berhenti lebih tinggi dari member yang tetap datang, bila keduanya dipilih acak.',
        },
      ),

      h2('1. Dua model, satu angka'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LogisticRegression
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["belanja_ribu"] = f["belanja"] / 1000
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama", "belanja"])
        latih = potret("2026-03-31")
        uji = potret("2026-04-30")
        fitur = ["kunjungan", "belanja_ribu", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        model = LogisticRegression().fit(latih[fitur], latih["berhenti"])
        peluang = model.predict_proba(uji[fitur])[:, 1]
        from sklearn.metrics import roc_auc_score, roc_curve, RocCurveDisplay
        from sklearn.tree import DecisionTreeClassifier
        pohon = DecisionTreeClassifier(max_depth=2, random_state=0).fit(latih[fitur], latih["berhenti"])
        p_pohon = pohon.predict_proba(uji[fitur])[:, 1]
        round(roc_auc_score(uji["berhenti"], peluang), 3), round(roc_auc_score(uji["berhenti"], p_pohon), 3), np.unique(p_pohon).round(3)
        `,
      ),
      code('text', `(0.869, 0.83, array([0.039, 0.125, 0.267, 0.682]))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapannya sama dengan sub-bab 2.3, ditambah decision tree berkedalaman 2 yang dibahas lengkap di sub-bab 2.6. `DecisionTreeClassifier` adalah decision tree dari sub-bab 1.6 yang menebak kelas, bukan angka, dan dipakai dengan pola yang sama. `roc_auc_score` menerima nilai sebenarnya dan peluang positive class. Dokumentasinya menyebut untuk kasus dua kelas, yang dikirim adalah peluang kelas berlabel lebih besar, `predict_proba(X)[:, 1]`, bukan tebakan kelas. Regresi logistik mendapat 0,869, decision tree 0,83.',
      ),
      p(
        '`np.unique` memperlihatkan sesuatu tentang decision tree. Ia hanya punya empat peluang berbeda, satu per daun, 0,039 sampai 0,682. Semua member yang jatuh di daun yang sama mendapat peluang yang sama, sehingga decision tree tidak bisa mengurutkan mereka satu sama lain. Regresi logistik memberi peluang yang berbeda untuk hampir setiap member.',
      ),

      h2('2. roc_curve'),
      code(
        'python',
        `
        fpr, tpr, ambang = roc_curve(uji["berhenti"], peluang)
        len(ambang), pd.DataFrame({"ambang": ambang, "fpr": fpr, "tpr": tpr}).iloc[[1, 10, 20, 30]].round(3)
        `,
      ),
      code(
        'text',
        `
        (46,
             ambang    fpr    tpr
         1    0.999  0.000  0.024
         10   0.648  0.034  0.463
         20   0.299  0.109  0.659
         30   0.173  0.224  0.829)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`roc_curve` mengembalikan tiga array, FPR, TPR, dan threshold-nya, dibongkar ke tiga nama. Dokumentasinya menyebut threshold-nya menurun dan FPR serta TPR naik, dan threshold pertama sengaja ditambahkan untuk model yang tidak menandai siapa pun, karena itu baris 0 dilewati. Ada 46 threshold, tidak 215, karena scikit-learn hanya menyimpan threshold tempat kurva berbelok.',
      ),
      p(
        'Baca satu baris. Di threshold 0,299, 65,9 persen member yang berhenti tertandai, dengan hanya 10,9 persen member yang tetap datang ikut tertandai. Ini cocok dengan tabel threshold 0,3 di sub-bab 2.4, 26 dari 41 tertangkap.',
      ),

      h2('3. Kurva ROC'),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(5.5, 5))
        RocCurveDisplay.from_predictions(uji["berhenti"], peluang, name="Regresi logistik", ax=ax)
        RocCurveDisplay.from_predictions(uji["berhenti"], p_pohon, name="Pohon kedalaman 2", ax=ax, plot_chance_level=True)
        ax.set_title("Kurva ROC, potret 30 April");
        `,
      ),
      image(
        '/images/data-science/ml/2-5-roc.png',
        'Grafik kurva ROC berbentuk persegi, sumbu datar false positive rate dan sumbu tegak true positive rate, keduanya 0 sampai 1. Garis biru bertangga, regresi logistik dengan AUC 0,87, naik tajam di kiri sampai sekitar 0,85 pada false positive rate 0,2. Garis oranye, decision tree kedalaman 2 dengan AUC 0,83, hanya punya beberapa titik belok, di bawah garis biru di kiri dan sempat di atasnya di sekitar false positive rate 0,2. Garis putus-putus hitam diagonal dari kiri bawah ke kanan atas adalah tingkat menebak acak dengan AUC 0,5.',
        463,
        469,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`RocCurveDisplay.from_predictions` menggambar kurva dari nilai sebenarnya dan peluang, lengkap dengan AUC di legenda, dan `plot_chance_level=True` menambahkan garis diagonal model acak. Label sumbunya dari scikit-learn, dalam bahasa Inggris, dan Positive label: 1 berarti positive class adalah berhenti.',
      ),
      p(
        'Cara membacanya. Setiap titik di kurva adalah satu threshold. Kiri bawah, threshold setinggi mungkin, tidak ada yang ditandai. Kanan atas, threshold serendah mungkin, semua ditandai. Kurva yang bagus naik tajam di kiri, banyak yang berhenti tertangkap sebelum banyak member setia ikut tertandai. Kurva oranye hanya punya beberapa sudut, karena decision tree hanya punya empat peluang. Dihitung di setiap sudutnya, pada FPR 0,057 regresi logistik menangkap 48,8 persen dan decision tree 41,5 persen, dan pada FPR 0,132, 70,7 lawan 58,5 persen. Tetapi pada FPR 0,195, decision tree menangkap 82,9 persen dan regresi logistik 78,0 persen. AUC meringkas seluruh kurva, dan model dengan AUC lebih besar tidak menang di setiap threshold. Bila anggaran Bu Rina kebetulan jatuh di sudut itu, decision tree sedikit lebih baik.',
      ),

      h2('4. Arti AUC'),
      p(
        'AUC 0,869 bisa dibaca sebagai luas, tetapi ada arti yang lebih mudah diceritakan ke Bu Rina. Ambil satu member yang berhenti dan satu member yang tetap datang secara acak. Seberapa sering model memberi member yang berhenti peluang lebih tinggi?',
      ),
      code(
        'python',
        `
        b = peluang[uji["berhenti"].to_numpy() == 1]
        k = peluang[uji["berhenti"].to_numpy() == 0]
        pasangan = (b[:, None] > k[None, :]).mean() + 0.5 * (b[:, None] == k[None, :]).mean()
        len(b), len(k), len(b) * len(k), round(pasangan, 3)
        `,
      ),
      code('text', `(41, 174, 7134, np.float64(0.869))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`b` berisi peluang 41 member yang berhenti dan `k` peluang 174 yang tetap datang. `b[:, None] > k[None, :]` membandingkan setiap pasangan sekaligus lewat broadcasting dari kategori Python untuk Data, 41 kali 174, 7.134 pasangan, dan pasangan yang seri dihitung setengah. Bagian pasangan yang terurut benar 0,869, sama persis dengan AUC. Kalimat untuk Bu Rina, dari setiap 100 pasangan member yang berhenti dan member yang tetap datang, model mengurutkan sekitar 87 dengan benar.',
      ),

      h2('5. Kembali ke peringatan sub-bab 2.2'),
      p(
        'Sub-bab 2.2 mencoba empat cara mengatasi `ConvergenceWarning` dan menjanjikan perbandingan kualitasnya. Dengan AUC di test snapshot yang sama, hasilnya sebagai berikut.',
      ),
      table(
        ['Cara', 'Langkah', 'AUC di test snapshot'],
        [
          ['Belanja dalam rupiah, berhenti di batas 100 langkah dengan peringatan', '100', '0,860'],
          ['Belanja dalam rupiah, `max_iter=10000`', '201', '0,869'],
          ['Belanja dalam ribu rupiah', '63', '0,869'],
          ['Tanpa belanja', '39', '0,868'],
        ],
      ),
      p(
        'Model yang berhenti sebelum konvergen sedikit lebih buruk, 0,860. Ketiga model yang konvergen hampir sama, dan belanja ternyata hampir tidak menambah apa pun, sesuai koefisiennya yang kecil di sub-bab 2.2. Angka ini dari skrip pemeriksa yang melatih keempat model di snapshot yang sama, dan selisih 0,001 di satu snapshot terlalu kecil untuk berarti.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu AUC bila yang dikirim tebakan kelas dari `predict`, dan bila yang dikirim kolom pertama `predict_proba`.',
      ),
      code(
        'python',
        `
        round(roc_auc_score(uji["berhenti"], model.predict(uji[fitur])), 3), round(roc_auc_score(uji["berhenti"], model.predict_proba(uji[fitur])[:, 0]), 3)
        `,
      ),
      code('text', `(0.715, 0.131)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Keduanya tanpa error. Dengan tebakan kelas, kurva hanya punya satu titik belok, dan AUC turun menjadi 0,715, sama dengan balanced accuracy di sub-bab 2.3, karena urutan di dalam setiap kelas hilang. Dengan kolom pertama, peluang kembali, urutannya terbalik dan AUC menjadi 0,131, tepat 1 dikurangi 0,869. AUC jauh di bawah 0,5 hampir selalu berarti kolom yang salah, bukan model yang buruk.',
      ),

      h2('Rangkuman'),
      ul(
        'AUC mengukur urutan di semua threshold. Regresi logistik 0,869, decision tree kedalaman 2 0,83.',
        '`roc_auc_score` menerima peluang positive class, `predict_proba(X)[:, 1]`.',
        'Kurva ROC menggambar TPR terhadap FPR di setiap threshold. Kurva yang naik tajam di kiri lebih baik.',
        'AUC adalah bagian pasangan berhenti dan kembali yang terurut benar, 0,869 dari 7.134 pasangan.',
        'Ketiga cara yang konvergen di sub-bab 2.2 sama baiknya, sekitar 0,869.',
        'Tebakan kelas memberi 0,715, dan kolom peluang yang salah memberi 0,131, tanpa error.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rafi mengusulkan decision tree karena aturannya mudah dijelaskan ke kepala cabang. Dimas memperlihatkan kurva ROC keduanya. Decision tree berkedalaman 2 hanya punya empat tingkat risiko, sehingga dari 60 voucher, banyak member di tingkat yang sama tidak bisa dipilih di antara mereka. Rafi menunjuk satu sudut tempat decision tree lebih baik, dan Dimas mengakuinya, tetapi anggaran berubah setiap bulan dan sudut itu tidak selalu kena. Mereka sepakat memakai regresi logistik untuk daftar voucher, dan aturan decision tree di sub-bab 2.6 untuk menjelaskan ke kepala cabang tanda-tanda member yang mulai jarang datang.',
      ),
      steps(
        {
          title: 'Ambil peluang positive class',
          body: 'Periksa `classes_`, lalu `predict_proba(X)[:, 1]`.',
        },
        {
          title: 'Hitung AUC setiap model di snapshot yang sama',
          body: '`roc_auc_score(y_uji, peluang)`.',
        },
        {
          title: 'Gambar kurvanya bersama',
          body: '`RocCurveDisplay.from_predictions` untuk setiap model di satu Axes, dengan garis acak.',
        },
        {
          title: 'Ceritakan AUC sebagai pasangan',
          body: 'Dari 100 pasangan member berhenti dan tetap datang, berapa yang terurut benar.',
        },
        {
          title: 'Curigai AUC di bawah 0,5',
          body: 'Biasanya kolom peluang yang tertukar.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: y should be a 1d array, got an array of shape (215, 2) instead.`',
            'Kedua kolom `predict_proba` dikirim sekaligus',
            'Ambil kolom positive class, `[:, 1]`',
          ],
          [
            'Tidak ada error, AUC jauh di bawah 0,5',
            'Kolom peluang kelas negatif dipakai, `[:, 0]`',
            'Kolom positive class',
          ],
          [
            'Tidak ada error, AUC sama dengan balanced accuracy',
            'Tebakan kelas dari `predict`, bukan peluang',
            '`predict_proba(X)[:, 1]`',
          ],
          [
            'Tidak ada error, kurva hanya punya sedikit sudut',
            'Model hanya menghasilkan sedikit peluang berbeda, misalnya decision tree dangkal',
            'Wajar untuk model seperti itu, dan berarti urutannya kasar',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengirim tebakan kelas ke `roc_auc_score`',
            'Fungsinya menerima tanpa error',
            'AUC turun menjadi 0,715, karena urutan di dalam setiap kelas hilang',
          ],
          [
            'Memilih model dari akurasi di threshold 0,5',
            'Itu yang dipakai `predict`',
            'Threshold berubah mengikuti anggaran. AUC membandingkan urutannya',
          ],
          [
            'Menganggap selisih AUC 0,001 berarti',
            'Angka yang lebih besar terasa lebih baik',
            'Di 215 member satu snapshot, selisih sekecil itu hanya noise',
          ],
          [
            'Membaca AUC 0,131 sebagai model yang sangat buruk',
            'Angkanya jauh di bawah 0,5',
            'Urutannya terbalik karena kolomnya salah',
          ],
        ],
      ),

      references(
        {
          label: 'sklearn.metrics.roc_auc_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html',
          source: 'scikit-learn',
          note: 'Peluang kelas berlabel lebih besar untuk kasus dua kelas',
        },
        {
          label: 'sklearn.metrics.roc_curve',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_curve.html',
          source: 'scikit-learn',
          note: 'FPR, TPR, dan threshold pertama yang ditambahkan',
        },
        {
          label: 'sklearn.metrics.RocCurveDisplay',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.RocCurveDisplay.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'pohon-keputusan-klasifikasi',
    'Decision Tree untuk Klasifikasi',
    17,
    'DecisionTreeClassifier di snapshot churn, akurasi yang tetap tinggi sementara AUC jatuh saat decision tree dibuat lebih dalam, aturan decision tree kedalaman 2 yang bisa dibaca dengan export_text dan plot_tree, aturan yang bertahan di test snapshot, dan kenapa nama fitur harus selalu diberikan.',
    [
      p(
        'Kepala cabang tidak membaca peluang. Ia ingin aturan yang bisa dipegang tanpa komputer, misalnya bila seorang member sudah sekian minggu tidak datang dan belanjanya kecil, sapa ia di kunjungan berikutnya. Regresi logistik tidak memberi aturan seperti itu. Decision tree memberinya, karena ia memang tersusun dari pertanyaan ya atau tidak.',
      ),
      p(
        'Sub-bab 1.6 memakai decision tree untuk regresi dan memperlihatkan bahayanya, decision tree yang dalam menghafal training set. Di klasifikasi bahaya itu sama, dan ada satu hal lagi yang membuatnya lebih licin. Akurasi bisa tetap terlihat baik sementara kemampuan mengurutkan member runtuh.',
      ),

      terms(
        {
          term: 'DecisionTreeClassifier',
          meaning:
            'Decision tree untuk klasifikasi. Setiap daun berisi banyaknya baris training set per kelas, tebakannya kelas terbanyak di daun itu, dan peluangnya bagian setiap kelas di daun itu.',
        },
        {
          term: 'daun',
          meaning:
            'Ujung jalan decision tree, tempat tebakan dibuat. Semua member yang sampai di daun yang sama mendapat peluang yang sama, sehingga banyaknya daun membatasi seberapa halus urutan member.',
        },
        {
          term: 'export_text',
          meaning:
            'Fungsi scikit-learn yang menuliskan aturan decision tree sebagai teks berlapis. Dengan `show_weights=True`, setiap daun menunjukkan banyaknya baris training set per kelas.',
        },
        {
          term: 'plot_tree',
          meaning:
            'Fungsi scikit-learn yang menggambar decision tree dengan matplotlib. `filled=True` mewarnai setiap kotak menurut kelas terbanyaknya, dan `class_names` memberi nama kelas dalam urutan angka, 0 lalu 1, menurut dokumentasinya.',
        },
      ),

      h2('1. Kedalaman, akurasi, dan AUC'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LogisticRegression
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["belanja_ribu"] = f["belanja"] / 1000
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama", "belanja"])
        latih = potret("2026-03-31")
        uji = potret("2026-04-30")
        fitur = ["kunjungan", "belanja_ribu", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        model = LogisticRegression().fit(latih[fitur], latih["berhenti"])
        peluang = model.predict_proba(uji[fitur])[:, 1]
        from sklearn.tree import DecisionTreeClassifier, plot_tree, export_text
        from sklearn.metrics import accuracy_score, roc_auc_score
        baris = []
        for d in [1, 2, 3, 4, 6, None]:
            t = DecisionTreeClassifier(max_depth=d, random_state=0).fit(latih[fitur], latih["berhenti"])
            baris.append({"max_depth": d, "akurasi_latih": round(accuracy_score(latih["berhenti"], t.predict(latih[fitur])), 3), "akurasi_uji": round(accuracy_score(uji["berhenti"], t.predict(uji[fitur])), 3), "auc_uji": round(roc_auc_score(uji["berhenti"], t.predict_proba(uji[fitur])[:, 1]), 3), "daun": t.get_n_leaves()})
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
           max_depth  akurasi_latih  akurasi_uji  auc_uji  daun
        0        1.0          0.850        0.837    0.769     2
        1        2.0          0.891        0.842    0.830     4
        2        3.0          0.912        0.819    0.669     8
        3        4.0          0.939        0.833    0.641    11
        4        6.0          0.973        0.833    0.672    18
        5        NaN          1.000        0.828    0.735    24
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Persiapannya sama dengan sub-bab 2.3. Perulangan melatih decision tree dengan enam batas kedalaman di training snapshot, lalu mengukur akurasi di kedua snapshot, AUC di test snapshot, dan banyaknya daun. `get_n_leaves` dari sub-bab 1.6 menghitung daunnya. Decision tree tanpa batas hanya punya 24 daun untuk 147 member, karena banyak cabang sudah murni, berisi satu kelas, sebelum jauh ke bawah.',
      ),
      p(
        'Training accuracy naik terus sampai 1,000, pola menghafal yang sama dengan sub-bab 1.6. Test accuracy hampir datar, 0,819 sampai 0,842, sehingga dari akurasi saja kedalaman tampak tidak penting. AUC bercerita lain. Ia naik dari 0,769 ke 0,830 di kedalaman 2, lalu jatuh ke 0,669 di kedalaman 3 dan 0,641 di kedalaman 4. Decision tree yang lebih dalam membagi member menjadi daun-daun kecil yang peluangnya ditentukan oleh beberapa member training snapshot saja, dan urutan yang dihasilkannya buruk di member baru. Akurasi tidak melihatnya, karena di threshold 0,5 sebagian besar member tetap ditebak kembali. Semua angka ini diukur di test set, sehingga hanya boleh dibaca sebagai pengamatan, bukan untuk memilih kedalaman, alasan yang sama dengan sub-bab 1.6.',
      ),

      h2('2. Aturan yang bisa dibaca'),
      code(
        'python',
        `
        pohon = DecisionTreeClassifier(max_depth=2, random_state=0).fit(latih[fitur], latih["berhenti"])
        print(export_text(pohon, feature_names=fitur, show_weights=True))
        `,
      ),
      code(
        'text',
        `
        |--- hari_sejak_terakhir <= 17.50
        |   |--- hari_sejak_terakhir <= 9.50
        |   |   |--- weights: [98.00, 4.00] class: 0
        |   |--- hari_sejak_terakhir >  9.50
        |   |   |--- weights: [11.00, 4.00] class: 0
        |--- hari_sejak_terakhir >  17.50
        |   |--- belanja_ribu <= 125.00
        |   |   |--- weights: [7.00, 15.00] class: 1
        |   |--- belanja_ribu >  125.00
        |   |   |--- weights: [7.00, 1.00] class: 0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap baris berlapis adalah satu pertanyaan, dan `weights` di daun adalah banyaknya member training snapshot yang kembali dan berhenti yang sampai di sana. Pertanyaan pertama decision tree memakai fitur yang di sub-bab 2.1 paling membedakan nilai tengah kedua kelompok, hari sejak kunjungan terakhir, 4 lawan 32 hari, dan batasnya 17,5 hari. Member yang datang dalam 9,5 hari terakhir hampir semuanya tetap datang, 98 dari 102.',
      ),
      p(
        'Satu-satunya daun berlabel berhenti adalah member yang sudah lebih dari 17,5 hari tidak datang dan total belanjanya paling banyak 125 ribu. Dari 22 member training snapshot di daun itu, 15 berhenti. Member yang lama tidak datang tetapi belanjanya lebih besar justru sebagian besar kembali, 7 dari 8. Kenapa begitu tidak bisa dijawab dari data ini, dan 8 member terlalu sedikit untuk dijadikan aturan sendiri. Gambar decision tree-nya memperlihatkan hal yang sama.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(10, 5))
        plot_tree(pohon, feature_names=fitur, class_names=["kembali", "berhenti"], filled=True, impurity=False, proportion=False, ax=ax);
        `,
      ),
      image(
        '/images/data-science/ml/2-6-pohon.png',
        'Diagram decision tree dua tingkat. Kotak akar oranye, hari_sejak_terakhir kurang dari atau sama dengan 17,5, samples 147, value 123 dan 24, class kembali. Cabang True ke kotak oranye hari_sejak_terakhir kurang dari atau sama dengan 9,5 dengan 117 sampel, yang terbagi menjadi daun oranye 102 sampel dengan value 98 dan 4, dan daun oranye muda 15 sampel dengan value 11 dan 4, keduanya class kembali. Cabang False ke kotak biru muda belanja_ribu kurang dari atau sama dengan 125 dengan 30 sampel, yang terbagi menjadi daun biru 22 sampel dengan value 7 dan 15 class berhenti, dan daun oranye 8 sampel dengan value 7 dan 1 class kembali.',
        795,
        405,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`impurity=False` menyembunyikan angka ketidakmurnian yang tidak dibahas di sini, dan `proportion=False` menampilkan banyaknya member, bukan persen. Kotak oranye mayoritas kembali, biru mayoritas berhenti, dan warnanya makin pekat bila kelasnya makin dominan, menurut dokumentasi `filled`. Warna bukan satu-satunya petunjuk, karena setiap kotak juga menuliskan kelasnya.',
      ),

      h2('3. Apakah aturannya bertahan?'),
      p(
        'Aturan dari 147 member training snapshot bisa saja kebetulan. Dimas memeriksa aturan daun berhenti di kedua snapshot.',
      ),
      code(
        'python',
        `
        latih.loc[(latih["hari_sejak_terakhir"] > 17.5) & (latih["belanja_ribu"] <= 125.0), "berhenti"].agg(["count", "sum"]).tolist(), uji.loc[(uji["hari_sejak_terakhir"] > 17.5) & (uji["belanja_ribu"] <= 125.0), "berhenti"].agg(["count", "sum"]).tolist()
        `,
      ),
      code('text', `([22, 15], [27, 17])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Di training snapshot, 22 member memenuhi aturan, 15 berhenti. Di test snapshot sebulan kemudian, 27 member memenuhi aturan, dan 17 berhenti, 63 persen, dibanding 19,1 persen untuk semua member. Aturannya bertahan, walau sedikit melemah, dan karena hanya daun inilah yang ditebak berhenti, decision tree ini menemukan 17 dari 41 member yang berhenti di test snapshot. Regresi logistik di threshold 0,5 menemukan 20. Decision tree kalah sedikit dalam angka, tetapi menang jauh dalam kemudahan dijelaskan.',
      ),

      h2('Coba sendiri'),
      p('Tebak dulu apa yang ditulis `export_text` bila nama fitur tidak diberikan.'),
      code('python', `print(export_text(pohon))`),
      code(
        'text',
        `
        |--- feature_2 <= 17.50
        |   |--- feature_2 <= 9.50
        |   |   |--- class: 0
        |   |--- feature_2 >  9.50
        |   |   |--- class: 0
        |--- feature_2 >  17.50
        |   |--- feature_1 <= 125.00
        |   |   |--- class: 1
        |   |--- feature_1 >  125.00
        |   |   |--- class: 0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Aturannya sama, tetapi namanya hilang. `feature_2` adalah kolom ketiga di `fitur`, hari sejak kunjungan terakhir, dan `feature_1` kolom kedua, belanja dalam ribu. Pembaca harus menghitung sendiri urutan kolomnya, dan satu salah hitung membuat aturan yang dijelaskan ke kepala cabang keliru. Selalu berikan `feature_names`, dan berikan daftar yang lengkap. Daftar yang kurang satu nama ditolak dengan pesan yang jelas, seperti di tabel di bawah.',
      ),

      h2('Rangkuman'),
      ul(
        '`DecisionTreeClassifier` menebak dengan pertanyaan ya atau tidak, dan peluangnya bagian kelas di setiap daun.',
        'Test accuracy hampir datar di semua kedalaman, tetapi AUC jatuh dari 0,830 ke 0,641. Akurasi menyembunyikan urutan yang memburuk.',
        'Decision tree kedalaman 2 memberi aturan yang bisa dibaca, lebih dari 17,5 hari tidak datang dan belanja paling banyak 125 ribu.',
        'Aturan itu bertahan di test snapshot, 17 dari 27 berhenti, dan menemukan 17 dari 41 member yang berhenti.',
        '`export_text` dan `plot_tree` selalu diberi `feature_names` lengkap.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kepala cabang Depok menerima satu kalimat dari decision tree ini, bukan model. Member yang sudah lebih dari dua setengah minggu tidak datang dan belanjanya selama ini kecil, sapa dengan nama di kunjungan berikutnya, dan tawarkan stempel tambahan. Dimas menulis di bawahnya, dari pengalaman bulan lalu, sekitar enam dari sepuluh member seperti itu tidak datang lagi dalam dua bulan. Daftar voucher tetap dibuat dari regresi logistik, dan kalimat ini menjadi alat yang bisa dipakai pegawai di kasir.',
      ),
      steps(
        {
          title: 'Latih beberapa kedalaman',
          body: 'Catat training accuracy, test accuracy, AUC, dan banyaknya daun.',
        },
        {
          title: 'Pilih decision tree dangkal untuk dijelaskan',
          body: 'Kedalaman 2 atau 3, yang aturannya muat dalam satu kalimat.',
        },
        {
          title: 'Tulis aturannya dengan nama fitur',
          body: '`export_text` dengan `feature_names` dan `show_weights=True`.',
        },
        {
          title: 'Periksa aturan di snapshot lain',
          body: 'Berapa yang memenuhi aturan dan berapa yang benar-benar berhenti.',
        },
        {
          title: 'Terjemahkan menjadi tindakan',
          body: 'Satu kalimat untuk pegawai, dengan angka dari snapshot yang terbaru.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: feature_names must contain 5 elements, got 4`',
            'Daftar nama fitur tidak sepanjang kolom `X`',
            'Pakai daftar yang sama dengan yang dipakai `fit`, `fitur`',
          ],
          [
            'Tidak ada error, aturan berisi `feature_2` dan `feature_1`',
            '`feature_names` tidak diberikan',
            '`export_text(pohon, feature_names=fitur)`',
          ],
          [
            'Tidak ada error, test accuracy stabil tetapi daftar voucher memburuk',
            'Decision tree yang dalam mengurutkan member dengan buruk, dan akurasi tidak melihatnya',
            'Ukur AUC bersama akurasi',
          ],
          [
            'Tidak ada error, nama kelas di gambar tertukar',
            '`class_names` tidak dalam urutan angka kelas',
            'Urutan 0 lalu 1, `["kembali", "berhenti"]`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih kedalaman dari test accuracy',
            'Akurasinya hampir sama, pilih yang mana pun',
            'AUC jatuh dari 0,830 ke 0,641, dan memilih dari test set tetap tidak jujur',
          ],
          [
            'Menyajikan decision tree dalam ke kepala cabang',
            'Lebih banyak aturan, lebih teliti',
            'Decision tree tanpa batas punya 24 daun dan menghafal training set',
          ],
          [
            'Membaca aturan decision tree sebagai sebab',
            'Aturannya terdengar seperti penjelasan',
            'Ia hanya batas yang memisahkan training set dengan baik, dan bisa bergeser di snapshot lain',
          ],
          [
            'Melupakan `feature_names`',
            'Aturannya tetap keluar',
            '`feature_2` harus dihitung sendiri, dan salah hitung menyesatkan pegawai',
          ],
        ],
      ),

      references(
        {
          label: 'sklearn.tree.DecisionTreeClassifier',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.tree.plot_tree',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.tree.plot_tree.html',
          source: 'scikit-learn',
          note: 'Argumen filled, impurity, proportion, dan class_names',
        },
        {
          label: 'sklearn.tree.export_text',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.tree.export_text.html',
          source: 'scikit-learn',
        },
        {
          label: 'Decision Trees, Classification',
          href: 'https://scikit-learn.org/stable/modules/tree.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
];
