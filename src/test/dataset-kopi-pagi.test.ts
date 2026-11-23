import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * The Kopi Pagi dataset behind the Data Science track, locked byte for byte.
 *
 * Every pandas output from Python untuk Data chapter 4 onward was produced from these exact files,
 * so a regenerated or hand-edited CSV would make the material silently wrong. The generator
 * (plans/jalur-data-science/alat/buat-data.py) cannot be trusted to reproduce them either: NumPy
 * only guarantees the same random stream for the same build. The files are therefore the source
 * of truth, and this hash is what keeps them that way.
 *
 * If a file must change on purpose, every lesson that reads it has to be re-run first, and the
 * new hash recorded here in the same change.
 */

const DATA = join(process.cwd(), 'public', 'data', 'kopi-pagi');

const DIKUNCI = {
  'transaksi.csv': 'cd9bd4909f7a6a36f8d228824a196032d592590f6f8832d87a8407843145c134',
  'produk.csv': 'db79d1a7c9cb4d9da7e1082af30863a78fcbfd6e88ec6f226ab77205a0671b96',
  'pelanggan.csv': 'ee5656f99a433c3f696aebff1f4b061154c915c3e3b327458f1b86664f813474',
  'cuaca.csv': '572c4b450954cb358c722f6c92fdfdaa6998771d0786636988cc85e9305a7133',
  // Deliberately dirty: Depok's March rows damaged like an old cashier export, for the cleaning
  // chapter of Analisis dan Visualisasi Data. Its damage counts are quoted in the lessons.
  'ekspor-kasir-depok-maret.csv':
    '422a1bebc8742ecb764b73d228efe7e7451f45fbf28aea5d12202c23c1f53cfb',
} as const;

describe('dataset Kopi Pagi', () => {
  for (const [file, hash] of Object.entries(DIKUNCI)) {
    it(`${file} tidak berubah sejak materi dijalankan`, () => {
      const isi = readFileSync(join(DATA, file));
      expect(createHash('sha256').update(isi).digest('hex')).toBe(hash);
    });
  }

  it('transaksi.csv punya kolom yang dirujuk materi, dalam urutan yang sama', () => {
    const header = readFileSync(join(DATA, 'transaksi.csv'), 'utf8').split('\n', 1)[0];
    expect(header).toBe(
      'no_struk,tanggal,jam,cabang,kode,menu,kategori,jumlah,harga,metode_bayar,id_member',
    );
  });
});
