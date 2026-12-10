import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { cheatsheets } from '@/content/cheatsheets';
import { glossary } from '@/content/glossary';
import { CODE_LANGUAGES, OFFICIAL_DOC_HOSTS, type Block } from '@/lib/content/types';
import { flattenLessons, getCurriculum, getNeighbours, getTracks } from '@/lib/curriculum/queries';
import { lessonKey } from '@/lib/curriculum/types';

/**
 * Structural rules for the curriculum, checked against the real data rather than a fixture.
 *
 * These are the six rules from SRS §4. They exist because 500 hand-written lessons will
 * eventually grow a duplicate slug, a numbering gap, or a link to something that was renamed —
 * and none of those are things a person reliably catches by reading.
 */

const curriculum = getCurriculum();
const allLessons = flattenLessons();
const validLessonKeys = new Set(allLessons.map((location) => location.key));
const validChapterKeys = new Set(
  curriculum.flatMap((category) =>
    category.chapters.map((chapter) => `${category.slug}/${chapter.slug}`),
  ),
);

function collectBlocks(): { block: Block; where: string }[] {
  const result: { block: Block; where: string }[] = [];
  for (const location of allLessons) {
    if (location.lesson.status !== 'written') continue;
    for (const block of location.lesson.blocks) {
      result.push({ block, where: location.key });
    }
  }
  return result;
}

describe('bentuk kurikulum', () => {
  it('punya tujuh jalur yang berisi, Fullstack Developer, QA Engineer, Spreadsheet, Data Science, Python, Ekonomi, lalu Rust', () => {
    expect(getTracks().map((track) => track.slug)).toEqual([
      'fullstack',
      'qa-engineer',
      'spreadsheet',
      'data-science',
      'python',
      'ekonomi',
      'rust',
    ]);
  });

  it('jalur Rust dimulai dari Rust Dasar, tidak menyambung dari Ekonomi', () => {
    const kategori = curriculum.filter((c) => c.track === 'rust').map((c) => c.slug);
    expect(kategori).toEqual(['rust-dasar', 'rust-menengah', 'rust-mahir']);
    const firstRust = allLessons.find((l) => l.category.track === 'rust');
    const lastEkonomi = allLessons.filter((l) => l.category.track === 'ekonomi').at(-1);
    expect(firstRust?.category.slug).toBe('rust-dasar');
    expect(getNeighbours(firstRust?.key ?? '').previous).toBeUndefined();
    expect(getNeighbours(lastEkonomi?.key ?? '').next).toBeUndefined();
  });

  it('jalur Ekonomi dimulai dari Pengantar Ekonomi, tidak menyambung dari Python', () => {
    const firstEkonomi = allLessons.find((l) => l.category.track === 'ekonomi');
    const lastPython = allLessons.filter((l) => l.category.track === 'python').at(-1);
    expect(firstEkonomi?.category.slug).toBe('pengantar-ekonomi');
    expect(getNeighbours(firstEkonomi?.key ?? '').previous).toBeUndefined();
    expect(getNeighbours(lastPython?.key ?? '').next).toBeUndefined();
  });

  it('jalur Ekonomi berurutan Pengantar, Mikroekonomi, Makroekonomi, lalu Teori, masing-masing menyambung dari yang sebelumnya', () => {
    const kategori = curriculum.filter((c) => c.track === 'ekonomi').map((c) => c.slug);
    expect(kategori).toEqual([
      'pengantar-ekonomi',
      'mikroekonomi',
      'makroekonomi',
      'teori-ekonomi',
    ]);
    const lastPengantar = allLessons.filter((l) => l.category.slug === 'pengantar-ekonomi').at(-1);
    const firstMikro = allLessons.find((l) => l.category.slug === 'mikroekonomi');
    expect(getNeighbours(firstMikro?.key ?? '').previous?.key).toBe(lastPengantar?.key);
    const lastMikro = allLessons.filter((l) => l.category.slug === 'mikroekonomi').at(-1);
    const firstMakro = allLessons.find((l) => l.category.slug === 'makroekonomi');
    expect(getNeighbours(firstMakro?.key ?? '').previous?.key).toBe(lastMikro?.key);
    const lastMakro = allLessons.filter((l) => l.category.slug === 'makroekonomi').at(-1);
    const firstTeori = allLessons.find((l) => l.category.slug === 'teori-ekonomi');
    expect(getNeighbours(firstTeori?.key ?? '').previous?.key).toBe(lastMakro?.key);
  });

  it('jalur Data Science dimulai dari Python untuk Data, tidak menyambung dari Spreadsheet', () => {
    const firstDataScience = allLessons.find((l) => l.category.track === 'data-science');
    expect(firstDataScience?.category.slug).toBe('data-science-dasar');
    expect(getNeighbours(firstDataScience?.key ?? '').previous).toBeUndefined();
  });

  it('jalur Python dimulai dari Python Dasar, tidak menyambung dari Data Science', () => {
    const firstPython = allLessons.find((l) => l.category.track === 'python');
    const lastDataScience = allLessons.filter((l) => l.category.track === 'data-science').at(-1);
    expect(firstPython?.category.slug).toBe('python-dasar');
    expect(getNeighbours(firstPython?.key ?? '').previous).toBeUndefined();
    expect(getNeighbours(lastDataScience?.key ?? '').next).toBeUndefined();
  });

  it('jalur Python berurutan Dasar, Menengah, lalu Mahir, dan setiap kategori menyambung dari sebelumnya', () => {
    const kategori = curriculum.filter((c) => c.track === 'python').map((c) => c.slug);
    expect(kategori).toEqual(['python-dasar', 'python-menengah', 'python-mahir']);
    const lastDasar = allLessons.filter((l) => l.category.slug === 'python-dasar').at(-1);
    const firstMenengah = allLessons.find((l) => l.category.slug === 'python-menengah');
    expect(getNeighbours(firstMenengah?.key ?? '').previous?.key).toBe(lastDasar?.key);
    const lastMenengah = allLessons.filter((l) => l.category.slug === 'python-menengah').at(-1);
    const firstMahir = allLessons.find((l) => l.category.slug === 'python-mahir');
    expect(getNeighbours(firstMahir?.key ?? '').previous?.key).toBe(lastMenengah?.key);
  });

  it('Rust Menengah menyambung dari sub-bab terakhir Rust Dasar', () => {
    const lastDasar = allLessons.filter((l) => l.category.slug === 'rust-dasar').at(-1);
    const firstMenengah = allLessons.find((l) => l.category.slug === 'rust-menengah');
    expect(firstMenengah?.key).toBe('rust-menengah/koleksi/vec');
    expect(getNeighbours(firstMenengah?.key ?? '').previous?.key).toBe(lastDasar?.key);
  });

  it('Rust Mahir menyambung dari sub-bab terakhir Rust Menengah', () => {
    const lastMenengah = allLessons.filter((l) => l.category.slug === 'rust-menengah').at(-1);
    const firstMahir = allLessons.find((l) => l.category.slug === 'rust-mahir');
    expect(firstMahir?.key).toBe('rust-mahir/smart-pointer/box');
    expect(getNeighbours(firstMahir?.key ?? '').previous?.key).toBe(lastMenengah?.key);
  });

  it('jalur Fullstack Developer punya sembilan kategori', () => {
    expect(curriculum.filter((category) => category.track === 'fullstack')).toHaveLength(9);
  });

  it('urutan kategori di tiap jalur membentuk deret 1..n tanpa lompatan', () => {
    for (const track of getTracks()) {
      const orders = curriculum
        .filter((category) => category.track === track.slug)
        .map((category) => category.order);
      expect(orders, `urutan jalur ${track.slug}`).toEqual(orders.map((_, index) => index + 1));
    }
  });

  /**
   * Learning order is array order, so a category of one track sitting between two categories of
   * another would put a foreign lesson in the middle of a path's previous and next buttons.
   */
  it('setiap kategori milik jalur yang terdaftar, dan kategori satu jalur berdampingan', () => {
    const known = new Set(getTracks().map((track) => track.slug));
    const runs = curriculum
      .map((category) => category.track)
      .filter((track, index, all) => index === 0 || all[index - 1] !== track);

    for (const category of curriculum) {
      expect(known.has(category.track), `jalur tak terdaftar di ${category.slug}`).toBe(true);
    }
    expect(new Set(runs).size, `jalur terpecah: ${runs.join(', ')}`).toBe(runs.length);
  });

  it('sub-bab terakhir Fullstack dan sub-bab pertama QA tidak saling menyambung', () => {
    const lastFullstack = allLessons.filter((l) => l.category.track === 'fullstack').at(-1);
    const firstQa = allLessons.find((l) => l.category.track === 'qa-engineer');
    expect(lastFullstack?.category.slug).toBe('prompt-engineering');
    expect(firstQa?.category.slug).toBe('qa-basic');
    expect(getNeighbours(lastFullstack?.key ?? '').next).toBeUndefined();
    expect(getNeighbours(firstQa?.key ?? '').previous).toBeUndefined();
  });

  it('tombol sebelum dan berikutnya tidak pernah melintasi batas jalur', () => {
    for (const location of allLessons) {
      const { previous, next } = getNeighbours(location.key);
      const track = location.category.track;
      if (previous) expect(previous.category.track, `sebelum ${location.key}`).toBe(track);
      if (next) expect(next.category.track, `berikutnya ${location.key}`).toBe(track);
    }
  });

  it('slug kategori unik', () => {
    const slugs = curriculum.map((category) => category.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('setiap kategori punya minimal satu bab, dan setiap bab minimal satu sub-bab', () => {
    for (const category of curriculum) {
      expect(category.chapters.length, `kategori ${category.slug}`).toBeGreaterThan(0);
      for (const chapter of category.chapters) {
        expect(chapter.lessons.length, `bab ${category.slug}/${chapter.slug}`).toBeGreaterThan(0);
      }
    }
  });
});

describe('aturan integritas (SRS §4)', () => {
  it('1. slug bab unik dalam kategorinya, slug sub-bab unik dalam babnya', () => {
    for (const category of curriculum) {
      const chapterSlugs = category.chapters.map((chapter) => chapter.slug);
      expect(new Set(chapterSlugs).size, `bab duplikat di ${category.slug}`).toBe(
        chapterSlugs.length,
      );

      for (const chapter of category.chapters) {
        const lessonSlugs = chapter.lessons.map((lesson) => lesson.slug);
        expect(
          new Set(lessonSlugs).size,
          `sub-bab duplikat di ${category.slug}/${chapter.slug}`,
        ).toBe(lessonSlugs.length);
      }
    }
  });

  it('2. nomor bab dan sub-bab membentuk deret 1..n tanpa lompatan', () => {
    for (const category of curriculum) {
      expect(
        category.chapters.map((chapter) => chapter.number),
        `nomor bab ${category.slug}`,
      ).toEqual(category.chapters.map((_, index) => index + 1));

      for (const chapter of category.chapters) {
        expect(
          chapter.lessons.map((lesson) => lesson.index),
          `nomor sub-bab ${category.slug}/${chapter.slug}`,
        ).toEqual(chapter.lessons.map((_, index) => index + 1));
      }
    }
  });

  it('3. setiap prasyarat menunjuk bab yang benar-benar ada', () => {
    for (const category of curriculum) {
      for (const chapter of category.chapters) {
        for (const prerequisite of chapter.prerequisites) {
          const key = `${prerequisite.category}/${prerequisite.chapter}`;
          expect(
            validChapterKeys.has(key),
            `prasyarat mati "${key}" di ${category.slug}/${chapter.slug}`,
          ).toBe(true);
        }
      }
    }
  });

  /**
   * Download links (`/data/...`) are checked against the files in public/ as well: a typo there
   * builds and renders fine, and only fails for the reader who clicks it.
   */
  it('4. setiap tautan internal di materi menunjuk rute atau file yang ada', () => {
    const internalLink = /\[[^\]]+\]\((\/[^)\s]+)\)/g;

    for (const { block, where } of collectBlocks()) {
      const texts: string[] = [];
      if (block.kind === 'paragraph') texts.push(block.text);
      if (block.kind === 'list') texts.push(...block.items);
      if (block.kind === 'callout') texts.push(...block.body);
      if (block.kind === 'table') texts.push(...block.head, ...block.rows.flat());
      if (block.kind === 'steps') texts.push(...block.items.flatMap((s) => [s.title, s.body]));
      if (block.kind === 'terms') texts.push(...block.items.flatMap((t) => [t.term, t.meaning]));

      for (const text of texts) {
        for (const match of text.matchAll(internalLink)) {
          const href = match[1];
          if (href === undefined) continue;
          if (href.startsWith('/data/')) {
            expect(
              existsSync(join(process.cwd(), 'public', href)),
              `tautan unduhan mati "${href}" di ${where}`,
            ).toBe(true);
            continue;
          }
          if (!href.startsWith('/kelas/')) continue;
          const parts = href.replace(/^\/kelas\//, '').split('/');
          expect(
            validLessonKeys.has(parts.join('/')) || validChapterKeys.has(parts.join('/')),
            `tautan mati "${href}" di ${where}`,
          ).toBe(true);
        }
      }
    }
  });

  it('5. setiap soal kuis punya indeks jawaban yang valid dan penjelasan', () => {
    const seenIds = new Set<string>();

    for (const category of curriculum) {
      for (const chapter of category.chapters) {
        const inline = chapter.lessons
          .filter((lesson) => lesson.status === 'written')
          .flatMap((lesson) =>
            lesson.status === 'written'
              ? lesson.blocks.filter((block) => block.kind === 'quiz')
              : [],
          )
          .flatMap((block) => (block.kind === 'quiz' ? block.questions : []));

        for (const question of [...(chapter.quiz ?? []), ...inline]) {
          const where = `${category.slug}/${chapter.slug} soal ${question.id}`;

          expect(seenIds.has(question.id), `id kuis duplikat: ${question.id}`).toBe(false);
          seenIds.add(question.id);

          expect(question.options.length, `${where}: opsi terlalu sedikit`).toBeGreaterThanOrEqual(
            2,
          );
          expect(question.answerIndex, `${where}: answerIndex negatif`).toBeGreaterThanOrEqual(0);
          expect(question.answerIndex, `${where}: answerIndex di luar jangkauan`).toBeLessThan(
            question.options.length,
          );
          expect(question.explanation.trim().length, `${where}: penjelasan kosong`).toBeGreaterThan(
            0,
          );
        }
      }
    }
  });

  it('6. setiap istilah glosarium yang menunjuk sub-bab menunjuk sub-bab yang ada', () => {
    for (const entry of glossary) {
      if (!entry.lesson) continue;
      expect(
        validLessonKeys.has(entry.lesson),
        `glosarium "${entry.term}" menunjuk sub-bab mati`,
      ).toBe(true);
    }
  });
});

describe('aturan konten', () => {
  it('hanya memakai bahasa yang ada di allow-list highlighter', () => {
    const allowed = new Set<string>(CODE_LANGUAGES);

    for (const { block, where } of collectBlocks()) {
      if (block.kind === 'code') {
        expect(allowed.has(block.lang), `bahasa "${block.lang}" tidak diizinkan di ${where}`).toBe(
          true,
        );
      }
      if (block.kind === 'compare') {
        expect(allowed.has(block.left.lang), `bahasa kiri di ${where}`).toBe(true);
        expect(allowed.has(block.right.lang), `bahasa kanan di ${where}`).toBe(true);
      }
    }

    for (const sheet of cheatsheets) {
      for (const section of sheet.sections) {
        expect(allowed.has(section.lang), `bahasa cheatsheet ${sheet.slug}/${section.title}`).toBe(
          true,
        );
      }
    }
  });

  /**
   * Python treats indentation as syntax, so a stray indent turns a correct sample into an
   * IndentationError for every reader who copies it. Found on 2026-11-03: two pandas samples were
   * built as `kodeBaca + <template>` with different indentation, and `dedent` could only strip the
   * smaller of the two, leaving the second half six spaces deep.
   *
   * Vitest cannot run Python, so this checks the one property that broke: a logical line may only
   * be deeper than the previous one when that line opened a block with `:` or continued with `\`.
   * Lines inside brackets are continuations and are skipped. plans/jalur-data-science/alat/
   * cek-python.py runs the full `ast.parse` check during writing.
   */
  it('blok kode Python tidak punya indentasi yang tidak terduga', () => {
    function delta(baris: string): number {
      let n = 0;
      let kutip: string | null = null;
      for (const c of baris) {
        if (kutip) {
          if (c === kutip) kutip = null;
        } else if (c === '"' || c === "'") kutip = c;
        else if (c === '#') break;
        else if ('([{'.includes(c)) n += 1;
        else if (')]}'.includes(c)) n -= 1;
      }
      return n;
    }
    function tanpaKomentar(baris: string): string {
      let kutip: string | null = null;
      for (let i = 0; i < baris.length; i += 1) {
        const c = baris[i];
        if (kutip) {
          if (c === kutip) kutip = null;
        } else if (c === '"' || c === "'") kutip = c ?? null;
        else if (c === '#') return baris.slice(0, i);
      }
      return baris;
    }
    function indentasiTakTerduga(kode: string): string | null {
      let kedalaman = 0;
      let indenSebelum = 0;
      let bolehMasuk = false;
      let indenLogis = 0;
      for (const baris of kode.split('\n')) {
        if (tanpaKomentar(baris).trim() === '') continue;
        const inden = baris.length - baris.trimStart().length;
        if (kedalaman === 0) {
          if (inden > indenSebelum && !bolehMasuk) return baris;
          indenLogis = inden;
        }
        kedalaman = Math.max(0, kedalaman + delta(baris));
        if (kedalaman === 0) {
          const akhir = tanpaKomentar(baris).trimEnd();
          bolehMasuk = akhir.endsWith(':') || akhir.endsWith('\\');
          indenSebelum = indenLogis;
        }
      }
      return null;
    }

    const temuan: string[] = [];
    for (const { block, where } of collectBlocks()) {
      if (block.kind !== 'code' || block.lang !== 'python') continue;
      const baris = indentasiTakTerduga(block.code);
      if (baris !== null) temuan.push(`${where} · ${baris.trim()}`);
    }
    expect(temuan, temuan.join('\n')).toEqual([]);
  });

  it('sub-bab berstatus outline selalu punya minimal satu poin garis besar', () => {
    for (const location of allLessons) {
      if (location.lesson.status !== 'outline') continue;
      expect(
        location.lesson.outline.length,
        `${location.key} outline kosong — halaman akan tampak kosong`,
      ).toBeGreaterThan(0);
    }
  });

  /**
   * The on-page table of contents links to `#<heading-id>`. Two headings deriving the same id
   * inside one lesson would send both entries to the same place and break the active-section
   * marker — a failure that is invisible until someone clicks.
   */
  it('id heading tidak pernah duplikat di dalam satu sub-bab', () => {
    const slugify = (text: string) =>
      text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;

      const ids = location.lesson.blocks
        .filter((block) => block.kind === 'heading')
        .map((block) => (block.kind === 'heading' ? (block.id ?? slugify(block.text)) : ''));

      const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
      expect(
        duplicates,
        `id heading duplikat di ${location.key}: ${duplicates.join(', ')}`,
      ).toEqual([]);
    }
  });

  /** A heading whose text is all punctuation would produce an empty, unlinkable anchor. */
  it('setiap heading menghasilkan id yang tidak kosong', () => {
    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;

      for (const block of location.lesson.blocks) {
        if (block.kind !== 'heading') continue;
        const id =
          block.id ??
          block.text
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        expect(
          id.length,
          `heading "${block.text}" di ${location.key} menghasilkan id kosong`,
        ).toBeGreaterThan(0);
      }
    }
  });

  /**
   * Lessons number their main sections "1. ...", "2. ...", and the text refers back to them as
   * "bagian 3". Found on 2026-11-03: Python untuk Data lesson 4.5 had two sections numbered 5,
   * added in separate edits, which no other check could see.
   */
  it('bagian bernomor di setiap sub-bab berurutan dari 1 tanpa ganda', () => {
    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;

      const numbers = location.lesson.blocks.flatMap((block) => {
        if (block.kind !== 'heading' || block.level !== 2) return [];
        const match = /^(\d+)\. /.exec(block.text);
        return match ? [Number(match[1])] : [];
      });
      expect(numbers, `nomor bagian di ${location.key}`).toEqual(
        numbers.map((_, index) => index + 1),
      );
    }
  });

  /**
   * Image blocks (ADR-0011). The width and height are read from the PNG header and must equal what
   * the lesson declares, because they are what the browser uses to reserve the box before the file
   * arrives. A mismatch would distort the chart or shift the layout, and no other check sees it.
   * The count floor keeps the test from passing because there is nothing to check.
   */
  it('setiap blok image menunjuk PNG lokal yang ada, dengan ukuran sama dengan file-nya', () => {
    let banyak = 0;
    for (const { block, where } of collectBlocks()) {
      if (block.kind !== 'image') continue;
      banyak += 1;
      expect(block.src, `${where}: src gambar harus PNG lokal di /images/`).toMatch(
        /^\/images\/[a-z0-9/-]+\.png$/,
      );
      const isi = readFileSync(join(process.cwd(), 'public', block.src));
      expect(isi.subarray(1, 4).toString('latin1'), `${where}: ${block.src} bukan PNG`).toBe('PNG');
      expect(
        [isi.readUInt32BE(16), isi.readUInt32BE(20)],
        `${where}: ukuran ${block.src} tidak sama dengan width dan height di materi`,
      ).toEqual([block.width, block.height]);
    }
    // 2026-11-04: 33 grafik di Bab 3 Visualisasi, lalu 5 di Bab 4, lalu 4 di Machine Learning Bab 1 dan 3 di Bab 2.
    // 2026-11-05: 2 grafik di Machine Learning Bab 3, lalu 4 di Bab 4.
    // 2026-11-25: 3 diagram di Pengantar Ekonomi Bab 2, digambar alat/grafik.py (ADR-0012).
    // 2026-11-25: 7 diagram di Pengantar Ekonomi Bab 3.
    // 2026-11-25: 5 diagram di Pengantar Ekonomi Bab 4, satu di antaranya dari tabel BPS.
    // 2026-11-25: 5 diagram surplus, harga maksimum dan minimum, pajak, dan subsidi di Bab 5.
    // 2026-11-25: 3 diagram utilitas dan permintaan di Mikroekonomi Bab 1.
    // 2026-11-25: 3 diagram produk, biaya jangka pendek, dan biaya jangka panjang di Mikroekonomi Bab 2.
    // 2026-11-26: 3 diagram laba kios, penawaran satu kios, dan pasar jangka panjang di Mikroekonomi Bab 3.
    // 2026-11-26: 3 diagram laba monopoli, deadweight loss, dan monopoli alamiah di Mikroekonomi Bab 4.
    // 2026-11-26: 4 diagram kedai jangka pendek dan panjang, hasil oligopoli, dan kurva reaksi di Mikroekonomi Bab 5.
    // 2026-11-26: 4 diagram permintaan barista, jam kerja Dimas, pasar barista, dan monopsoni di Mikroekonomi Bab 6.
    // 2026-11-27: 3 diagram eksternalitas negatif, eksternalitas positif, dan pajak Pigou di Mikroekonomi Bab 7.
    // 2026-11-27: 2 diagram kesenjangan kemiskinan dan kurva Lorenz di Mikroekonomi Bab 8.
    // 2026-11-27: 3 diagram struktur PDB pengeluaran, PDB nominal dan riil, dan pertumbuhan triwulanan di Makroekonomi Bab 1.
    // 2026-11-27: 4 diagram pertumbuhan majemuk, produktivitas sektor, hasil mesin, dan kelompok pendapatan di Makroekonomi Bab 2.
    // 2026-11-27: 4 diagram penduduk usia kerja, TPT Agustus, pengangguran stabil, dan komposisi pekerja di Makroekonomi Bab 3.
    // 2026-11-27: 4 diagram inflasi tahunan, andil kelompok pengeluaran, daya beli, dan harga pangan 1953 sampai 1965 di Makroekonomi Bab 4.
    // 2026-11-27: 5 diagram keseimbangan AD AS, SRAS bergeser, AD bergeser, pengganda, dan inflasi dengan TPT Indonesia di Makroekonomi Bab 5.
    // 2026-11-27: 3 diagram komponen M2, neraca bank, dan penciptaan simpanan di Makroekonomi Bab 6.
    // 2026-11-28: 4 diagram BI-Rate 2026, jalur transmisi, suku bunga dana federal, dan selisih inflasi dari sasaran di Makroekonomi Bab 7.
    // 2026-11-28: 5 diagram postur APBN 2026, defisit 2018 sampai 2026, rasio utang sekawasan, crowding out, dan realisasi APBN s.d. Oktober 2026 di Makroekonomi Bab 8.
    // 2026-11-28: 5 diagram tarif impor, transaksi berjalan per triwulan, pasar valuta asing, rasio tingkat harga, dan kurs rupiah 1985 sampai 2025 di Makroekonomi Bab 9.
    // 2026-11-28: 4 diagram pertumbuhan PDB Indonesia 1990 sampai 2025 dan pertumbuhan 1998, 2009, dan 2020 di beberapa negara di Makroekonomi Bab 10.
    // 2026-11-28: 1 diagram tiga kelas masyarakat menurut fisiokrat di Teori Bab 1.
    // 2026-11-28: 2 diagram sewa tanah Ricardo dan ramalan Malthus dibanding data Indonesia 1961 sampai 2024 di Teori Bab 2.
    // 2026-11-29: 1 diagram PDB per kapita riil Tiongkok dan Vietnam sejak reformasi di Teori Bab 3.
    // 2026-11-29: 2 diagram porsi belanja bukan makanan perkotaan 2025 dan dua pasar kopi dan teh di Teori Bab 4.
    // 2026-12-01: 2 diagram porsi konsumsi rumah tangga serta tabungan dan rasio ketergantungan Indonesia di Teori Bab 5.
    // Turun berarti grafik hilang.
    expect(banyak).toBeGreaterThanOrEqual(151);
  });

  /** A chart's alt text must say what the chart shows, not merely that it is a chart. */
  it('setiap blok image punya teks alternatif yang menjelaskan isi grafiknya', () => {
    for (const { block, where } of collectBlocks()) {
      if (block.kind !== 'image') continue;
      expect(
        block.alt.trim().length,
        `${where}: alt ${block.src} terlalu pendek`,
      ).toBeGreaterThanOrEqual(60);
      expect(block.alt, `${where}: alt ${block.src} sama dengan caption`).not.toBe(block.caption);
    }
  });

  it('sub-bab berstatus written selalu punya blok', () => {
    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;
      expect(location.lesson.blocks.length, `${location.key} tanpa blok`).toBeGreaterThan(0);
    }
  });

  it('setiap sub-bab punya judul, ringkasan, dan estimasi menit yang wajar', () => {
    for (const location of allLessons) {
      expect(location.lesson.title.trim().length, `${location.key} judul kosong`).toBeGreaterThan(
        0,
      );
      expect(
        location.lesson.summary.trim().length,
        `${location.key} ringkasan kosong`,
      ).toBeGreaterThan(0);
      expect(location.lesson.minutes, `${location.key} menit tidak wajar`).toBeGreaterThan(0);
      expect(location.lesson.minutes, `${location.key} menit tidak wajar`).toBeLessThanOrEqual(60);
    }
  });

  it('setiap bab mencantumkan versi rujukan dan tanggal tinjauan yang valid', () => {
    for (const category of curriculum) {
      for (const chapter of category.chapters) {
        const where = `${category.slug}/${chapter.slug}`;
        expect(chapter.stackVersions.length, `${where} tanpa versi rujukan`).toBeGreaterThan(0);
        expect(
          Number.isNaN(new Date(chapter.reviewedAt).getTime()),
          `${where} tanggal tinjauan tidak valid`,
        ).toBe(false);
        expect(chapter.objectives.length, `${where} tanpa tujuan belajar`).toBeGreaterThan(0);
      }
    }
  });

  it('kunci sub-bab yang dihasilkan unik secara global', () => {
    const keys = allLessons.map((location) =>
      lessonKey(location.category.slug, location.chapter.slug, location.lesson.slug),
    );
    expect(new Set(keys).size).toBe(keys.length);
  });
});

/**
 * Guards the two blocks added in ADR-0006.
 *
 * The material claims to point at official documentation. Without a machine check that claim
 * decays quietly: one link to a blog, then a dead vendor URL, then a "reference" that is really a
 * tutorial. The allow-list is the enforcement point, not the author's memory.
 */
describe('istilah & rujukan resmi (ADR-0006)', () => {
  const allowedHosts = new Set<string>(OFFICIAL_DOC_HOSTS);

  /** Lessons that carry at least one block of the given kind. */
  function lessonsWithBlock(kind: 'terms' | 'references'): Set<string> {
    const keys = new Set<string>();
    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;
      if (location.lesson.blocks.some((block) => block.kind === kind)) keys.add(location.key);
    }
    return keys;
  }

  it('setiap rujukan memakai https dan host dokumentasi resmi yang diizinkan', () => {
    for (const { block, where } of collectBlocks()) {
      if (block.kind !== 'references') continue;

      expect(block.items.length, `${where}: blok rujukan kosong`).toBeGreaterThan(0);

      for (const item of block.items) {
        expect(item.label.trim().length, `${where}: rujukan tanpa judul`).toBeGreaterThan(0);
        expect(
          item.source.trim().length,
          `${where}: rujukan "${item.label}" tanpa nama sumber`,
        ).toBeGreaterThan(0);

        let url: URL;
        try {
          url = new URL(item.href);
        } catch {
          throw new Error(`${where}: rujukan "${item.label}" bukan URL absolut: ${item.href}`);
        }

        expect(url.protocol, `${where}: rujukan "${item.label}" tidak memakai https`).toBe(
          'https:',
        );
        expect(
          allowedHosts.has(url.hostname),
          `${where}: host "${url.hostname}" bukan dokumentasi resmi yang diizinkan — tambahkan ke OFFICIAL_DOC_HOSTS kalau memang resmi`,
        ).toBe(true);
      }
    }
  });

  /**
   * Two allowed hosts are far broader than the reason they were allowed. pypi.org serves a page
   * for every package ever uploaded, typosquats included (Python untuk Data lesson 1.2 installs
   * `panda` by mistake to show exactly that), and research.google.com is all of Google Research,
   * allowed for one Colab FAQ. On these hosts only the listed pages may be cited.
   */
  it('host yang diizinkan untuk halaman tertentu hanya dipakai untuk halaman itu', () => {
    const allowedPages: Record<string, readonly string[]> = {
      'pypi.org': [
        'https://pypi.org/project/numpy/',
        'https://pypi.org/project/pandas/',
        'https://pypi.org/project/matplotlib/',
        'https://pypi.org/project/scikit-learn/',
        'https://pypi.org/project/scipy/',
        'https://pypi.org/project/jupyterlab/',
        // Python Menengah 1.4 installs exactly this release from PyPI (planning.md K15).
        'https://pypi.org/project/pytest/9.2.0/',
        // Python Mahir 3.2 installs exactly this release from PyPI (planning.md K3, K19).
        'https://pypi.org/project/mypy/2.4.1/',
      ],
      'research.google.com': ['https://research.google.com/colaboratory/faq.html'],
      // rust-lang.github.io hosts many unrelated project sites. Rust Dasar cites only the
      // rustup book there (plans/jalur-rust/planning.md K11).
      'rust-lang.github.io': ['https://rust-lang.github.io/rustup/'],
      // docs.rs hosts the documentation of every crate on crates.io. Rust Menengah 3.5 installs
      // exactly rand 0.10.4 (planning.md, Rust Menengah Bab 3), so only that release may be cited.
      // Rust Mahir Bab 3 installs exactly tokio 1.54.1 (planning.md K16).
      'docs.rs': ['https://docs.rs/rand/0.10.4/', 'https://docs.rs/tokio/1.54.1/'],
    };

    for (const { block, where } of collectBlocks()) {
      if (block.kind !== 'references') continue;
      for (const item of block.items) {
        const pages = allowedPages[new URL(item.href).hostname];
        if (pages === undefined) continue;
        expect(
          pages.some((page) => item.href.startsWith(page)),
          `${where}: "${item.href}" bukan halaman yang diizinkan untuk host ini`,
        ).toBe(true);
      }
    }
  });

  it('tidak ada rujukan yang sama dua kali dalam satu sub-bab', () => {
    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;

      const hrefs = location.lesson.blocks
        .filter((block) => block.kind === 'references')
        .flatMap((block) => (block.kind === 'references' ? block.items.map((i) => i.href) : []));

      const duplicates = hrefs.filter((href, index) => hrefs.indexOf(href) !== index);
      expect(duplicates, `rujukan duplikat di ${location.key}: ${duplicates.join(', ')}`).toEqual(
        [],
      );
    }
  });

  it('setiap istilah punya nama dan arti, tanpa duplikat dalam satu sub-bab', () => {
    for (const location of allLessons) {
      if (location.lesson.status !== 'written') continue;

      const entries = location.lesson.blocks
        .filter((block) => block.kind === 'terms')
        .flatMap((block) => (block.kind === 'terms' ? block.items : []));

      for (const entry of entries) {
        expect(entry.term.trim().length, `${location.key}: istilah tanpa nama`).toBeGreaterThan(0);
        expect(
          entry.meaning.trim().length,
          `${location.key}: istilah "${entry.term}" tanpa arti`,
        ).toBeGreaterThan(0);
      }

      const names = entries.map((entry) => entry.term);
      const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
      expect(duplicates, `istilah duplikat di ${location.key}: ${duplicates.join(', ')}`).toEqual(
        [],
      );
    }
  });

  it('bab yang sudah direvisi punya blok istilah dan rujukan di setiap sub-babnya', () => {
    // Tambahkan bab ke daftar ini setiap kali revisinya selesai. Menghapus entri = regresi.
    const babSudahDirevisi = [
      'frontend-basic/javascript-dari-nol',
      'frontend-basic/oop-javascript',
      'frontend-basic/asynchronous-javascript',
      'frontend-basic/manipulasi-dom',
      'frontend-basic/ajax-web-api',
      'frontend-basic/fondasi-typescript',
      'frontend-basic/memodelkan-data-typescript',
      'frontend-basic/typescript-dalam-project',
      'frontend-basic/jsx-dan-tsx',
      'frontend-intermediate/tailwind-css',
      'frontend-intermediate/fundamental-reactjs',
      'frontend-intermediate/pembuatan-komponen-react',
      'frontend-intermediate/state-dan-event-handler',
      'frontend-intermediate/state-management',
      'frontend-intermediate/jenis-komponen-react',
      'frontend-intermediate/react-hooks',
      'frontend-intermediate/nextjs',
      'backend-basic/fondasi-backend',
      'backend-basic/database-sql-dasar',
      'backend-basic/nodejs-express-basic',
      'backend-basic/php-laravel-basic',
      'backend-basic/auth-dasar',
      'backend-intermediate/desain-api',
      'backend-intermediate/express-intermediate',
      'backend-intermediate/laravel-intermediate',
      'backend-intermediate/menyambung-frontend-backend',
      'backend-intermediate/keamanan-backend',
      'keamanan-fullstack/batas-aplikasi-web',
      'keamanan-fullstack/identitas-kewenangan',
      'keamanan-fullstack/data-rahasia-jejak',
      'system-design/fondasi-sistem',
      'system-design/blok-penyusun',
      'system-design/skala-data',
      'system-design/keandalan-studi-kasus',
      'architecture-design/fondasi-arsitektur',
      'architecture-design/gaya-dan-batas',
      'architecture-design/komunikasi-antar-bagian',
      'architecture-design/dokumentasi-dan-evolusi',
      'prompt-engineering/fondasi-prompt',
      'prompt-engineering/teknik-lanjutan',
      'prompt-engineering/claude-code',
      'prompt-engineering/codex-lintas-tool',
      'qa-basic/fondasi-qa',
      'qa-basic/desain-test-case',
      'qa-basic/manual-testing-web-api',
      'qa-basic/bug-dan-proses-qa',
      'qa-automation/bekal-kode',
      'qa-automation/playwright-pertama',
      'qa-automation/uji-ui-kedai-buku',
      'qa-automation/uji-api',
      'qa-automation/andal-dan-ci',
      'qa-automation/cypress',
      'spreadsheet-dasar/fondasi-spreadsheet',
      'spreadsheet-dasar/rumus-dan-referensi',
      'spreadsheet-dasar/logika-dan-rekap',
      'spreadsheet-dasar/teks-dan-tanggal',
      'spreadsheet-mahir/lookup',
      'spreadsheet-mahir/mengelola-data',
      'spreadsheet-mahir/dynamic-array',
      'spreadsheet-mahir/pivot-grafik-laporan',
      'data-science-dasar/memulai-data-science',
      'data-science-dasar/dasar-python',
      'data-science-dasar/numpy',
      'data-science-dasar/pandas-dasar',
      'analisis-data/membersihkan-data',
      'analisis-data/mengolah-data',
      'analisis-data/visualisasi',
      'analisis-data/statistika-eda',
      'machine-learning/konsep-ml',
      'machine-learning/klasifikasi',
      'machine-learning/workflow-ml',
      'machine-learning/ml-lanjutan',
      'python-dasar/memulai-python',
      'python-dasar/nilai-dan-tipe',
      'python-dasar/alur-program',
      'python-dasar/struktur-data',
      'python-dasar/fungsi',
      'python-menengah/modul-dan-lingkungan',
      'python-menengah/exception',
      'python-menengah/file-dan-data',
      'python-menengah/class-dan-objek',
      'python-menengah/alat-sehari-hari',
      'python-mahir/iterator-dan-generator',
      'python-mahir/decorator-dan-context-manager',
      'python-mahir/type-hints',
      'python-mahir/testing-pytest',
      'python-mahir/membuat-package',
      'python-mahir/concurrency-dan-performa',
      'pengantar-ekonomi/berpikir-seperti-ekonom',
      'pengantar-ekonomi/pilihan-produksi-pertukaran',
      'pengantar-ekonomi/permintaan-dan-penawaran',
      'pengantar-ekonomi/elastisitas',
      'pengantar-ekonomi/campur-tangan-pemerintah',
      'mikroekonomi/pilihan-konsumen',
      'mikroekonomi/produksi-dan-biaya',
      'mikroekonomi/persaingan-sempurna',
      'mikroekonomi/monopoli',
      'mikroekonomi/oligopoli-dan-game-theory',
      'mikroekonomi/pasar-tenaga-kerja',
      'mikroekonomi/kegagalan-pasar',
      'mikroekonomi/kemiskinan-dan-ketimpangan',
      'makroekonomi/mengukur-perekonomian',
      'makroekonomi/pertumbuhan-ekonomi',
      'makroekonomi/pengangguran',
      'makroekonomi/inflasi',
      'makroekonomi/permintaan-penawaran-agregat',
      'makroekonomi/uang-dan-perbankan',
      'makroekonomi/kebijakan-moneter',
      'makroekonomi/kebijakan-fiskal',
      'makroekonomi/ekonomi-internasional',
      'makroekonomi/krisis-ekonomi',
      'teori-ekonomi/akar-pemikiran-ekonomi',
      'teori-ekonomi/ekonomi-klasik',
      'teori-ekonomi/marx',
      'teori-ekonomi/ekonomi-neoklasik',
      'teori-ekonomi/keynes',
      'teori-ekonomi/monetarisme-austria',
      'teori-ekonomi/klasik-baru-keynesian-baru',
      'teori-ekonomi/perilaku-institusional',
      'teori-ekonomi/pemikiran-ekonomi-indonesia',
      'rust-dasar/memulai-rust',
      'rust-dasar/nilai-dan-tipe',
      'rust-dasar/fungsi-dan-alur',
      'rust-dasar/ownership',
      'rust-dasar/struct-dan-enum',
      'rust-menengah/koleksi',
      'rust-menengah/error-handling',
      'rust-menengah/module',
      'rust-menengah/generic-trait',
      'rust-menengah/testing',
      'rust-menengah/closure-iterator',
      'rust-mahir/smart-pointer',
      'rust-mahir/concurrency',
      'rust-mahir/async',
      'rust-mahir/trait-object-pattern',
      'rust-mahir/fitur-lanjutan',
      'rust-mahir/cargo-praktik',
    ];

    const denganTerms = lessonsWithBlock('terms');
    const denganReferences = lessonsWithBlock('references');

    for (const babKey of babSudahDirevisi) {
      const [categorySlug, chapterSlug] = babKey.split('/');
      const chapter = curriculum
        .find((category) => category.slug === categorySlug)
        ?.chapters.find((c) => c.slug === chapterSlug);

      expect(chapter, `bab "${babKey}" tidak ditemukan`).toBeDefined();

      for (const lesson of chapter?.lessons ?? []) {
        const key = `${babKey}/${lesson.slug}`;
        expect(denganTerms.has(key), `${key} belum punya blok istilah`).toBe(true);
        expect(denganReferences.has(key), `${key} belum punya blok rujukan resmi`).toBe(true);
      }
    }
  });

  it('jumlah sub-bab yang punya rujukan resmi tidak pernah turun', () => {
    // Naikkan angka ini setiap batch revisi selesai. Turun = rujukan hilang dari materi.
    // Batch 1 (2026-08-03): Frontend Basic Bab 1 — 16 sub-bab.
    // Batch 2 (2026-08-03): Frontend Basic Bab 2 — 12 sub-bab. Kumulatif 28.
    // Batch 3 (2026-08-03): Frontend Basic Bab 3 — 12 sub-bab. Kumulatif 40.
    // Batch 4 (2026-08-03): Frontend Basic Bab 4 — 13 sub-bab. Kumulatif 53.
    // Batch 5 (2026-08-03): Frontend Basic Bab 5 — 12 sub-bab. Kumulatif 65.
    // Batch 6 (2026-08-03): Frontend Basic Bab 6 — 11 sub-bab. Kumulatif 76.
    // Batch 7 (2026-08-03): Frontend Intermediate Bab 1–2 — 23 sub-bab. Kumulatif 99.
    // Batch 8 (2026-08-03): Frontend Intermediate Bab 3–4 — 23 sub-bab. Kumulatif 122.
    // Batch 9 (2026-08-05): Frontend Intermediate Bab 5 & 7 — 26 sub-bab. Kumulatif 148.
    // Batch 10 (2026-08-05): Frontend Intermediate Bab 6 & 8 — 28 sub-bab. Kumulatif 176.
    // Batch 11 (2026-08-05): Backend Basic Bab 1–5 — 58 sub-bab. Kumulatif 234.
    // Batch 12 (2026-08-05): Backend Intermediate Bab 1–5 — 58 sub-bab. Kumulatif 292.
    // Batch 13 (2026-08-24): Keamanan Fullstack Bab 1–3 — 20 sub-bab. Kumulatif 312.
    // Batch 14 (2026-08-25): System Design Bab 1–4 — 30 sub-bab. Kumulatif 342.
    // Batch 15 (2026-08-26): Prompt Engineering Bab 1–4 — 30 sub-bab. Kumulatif 372.
    // Batch 16 (2026-08-27): Architecture Design Bab 1–4 — 30 sub-bab. Kumulatif 402.
    // 2026-10-09: QA Basic Bab 1, jalur QA Engineer — 8 sub-bab. Kumulatif 453.
    // 2026-10-09: QA Basic Bab 2 — 8 sub-bab. Kumulatif 461.
    // 2026-10-09: QA Basic Bab 3 — 8 sub-bab. Kumulatif 469.
    // 2026-10-09: QA Basic Bab 4 — 7 sub-bab. Kumulatif 476.
    // 2026-10-10: Frontend Basic Bab 6 Fondasi TypeScript — 8 sub-bab. Kumulatif 484.
    // 2026-10-10: Frontend Basic Bab 7 Memodelkan Data dengan TypeScript — 8 sub-bab. Kumulatif 492.
    // 2026-10-10: Frontend Basic Bab 8 TypeScript dalam Project — 8 sub-bab. Kumulatif 500.
    // 2026-10-14: QA Automation Bab 1 Bekal Kode untuk Test — 6 sub-bab. Kumulatif 506.
    // 2026-10-14: QA Automation Bab 2 Test Otomatis Pertama dengan Playwright — 8 sub-bab. Kumulatif 514.
    // 2026-10-14: QA Automation Bab 3 Menguji UI Kedai Buku — 8 sub-bab. Kumulatif 522.
    // 2026-10-14: QA Automation Bab 4 Test API dan Gabungan — 7 sub-bab. Kumulatif 529.
    // 2026-10-14: QA Automation Bab 5 Test yang Andal dan CI — 7 sub-bab. Kumulatif 536.
    // 2026-10-14: QA Automation Bab 6 Cypress dalam Satu Bab — 6 sub-bab. Kumulatif 542.
    // 2026-10-19: jalur Spreadsheet, Spreadsheet Dasar Bab 1 Fondasi Spreadsheet — 7 sub-bab. Kumulatif 549.
    // 2026-10-19: Spreadsheet Dasar Bab 2 Rumus dan Referensi — 7 sub-bab. Kumulatif 556.
    // 2026-10-19: Spreadsheet Dasar Bab 3 Logika dan Rekap Bersyarat — 6 sub-bab. Kumulatif 562.
    // 2026-10-19: Spreadsheet Dasar Bab 4 Teks dan Tanggal — 6 sub-bab. Kumulatif 568.
    // 2026-10-19: Spreadsheet Mahir Bab 1 Lookup — 6 sub-bab. Kumulatif 574.
    // 2026-10-20: Spreadsheet Mahir Bab 2 Mengelola dan Menjaga Data — 6 sub-bab. Kumulatif 580.
    // 2026-10-20: Spreadsheet Mahir Bab 3 Dynamic Array dan Rumus Modern — 6 sub-bab. Kumulatif 586.
    // 2026-10-20: Spreadsheet Mahir Bab 4 PivotTable, Grafik, dan Laporan — 7 sub-bab. Kumulatif 593.
    // 2026-11-03: jalur Data Science, Python untuk Data Bab 1 Memulai Data Science — 5 sub-bab. Kumulatif 598.
    // 2026-11-03: Python untuk Data Bab 2 Dasar Python untuk Data — 8 sub-bab. Kumulatif 606.
    // 2026-11-03: Python untuk Data Bab 3 NumPy — 6 sub-bab. Kumulatif 612.
    // 2026-11-03: Python untuk Data Bab 4 pandas Dasar — 6 sub-bab. Kumulatif 618.
    // 2026-11-03: Analisis dan Visualisasi Data Bab 1 Membersihkan Data — 7 sub-bab. Kumulatif 625.
    // 2026-11-04: Analisis dan Visualisasi Data Bab 2 Mengolah dan Menggabung Data — 7 sub-bab. Kumulatif 632.
    // 2026-11-04: Analisis dan Visualisasi Data Bab 3 Visualisasi dengan matplotlib — 7 sub-bab. Kumulatif 639.
    // 2026-11-04: Analisis dan Visualisasi Data Bab 4 Statistika dan EDA — 6 sub-bab. Kumulatif 645.
    // 2026-11-04: Machine Learning Bab 1 Konsep dan Model Pertama — 6 sub-bab. Kumulatif 651.
    // 2026-11-05: Machine Learning Bab 2 Klasifikasi — 6 sub-bab. Kumulatif 657.
    // 2026-11-05: Machine Learning Bab 3 Workflow yang Jujur — 6 sub-bab. Kumulatif 663.
    // 2026-11-05: Machine Learning Bab 4 Model Lanjutan dan Proyek Akhir — 6 sub-bab. Kumulatif 669.
    // 2026-11-20: jalur Python, Python Dasar Bab 1 Memulai Python — 5 sub-bab. Kumulatif 674.
    // 2026-11-20: Python Dasar Bab 2 Nilai dan Tipe Data — 6 sub-bab. Kumulatif 680.
    // 2026-11-20: Python Dasar Bab 3 Mengatur Alur Program — 6 sub-bab. Kumulatif 686.
    // 2026-11-20: Python Dasar Bab 4 Struktur Data — 6 sub-bab. Kumulatif 692.
    // 2026-11-20: Python Dasar Bab 5 Fungsi — 6 sub-bab. Kumulatif 698.
    // 2026-11-20: Python Menengah Bab 1 Modul, Package, dan Lingkungan — 5 sub-bab. Kumulatif 703.
    // 2026-11-21: Python Menengah Bab 2 Exception — 5 sub-bab. Kumulatif 708.
    // 2026-11-21: Python Menengah Bab 3 File dan Format Data — 6 sub-bab. Kumulatif 714.
    // 2026-11-21: Python Menengah Bab 4 Class dan Objek — 6 sub-bab. Kumulatif 720.
    // 2026-11-21: Python Menengah Bab 5 Alat Kerja Sehari-hari — 4 sub-bab. Kumulatif 724.
    // 2026-11-21: Python Mahir Bab 1 Iterator dan Generator — 4 sub-bab. Kumulatif 728.
    // 2026-11-21: Python Mahir Bab 2 Decorator dan Context Manager — 5 sub-bab. Kumulatif 733.
    // 2026-11-21: Python Mahir Bab 3 Type Hints dan mypy — 5 sub-bab. Kumulatif 738.
    // 2026-11-21: Python Mahir Bab 4 Testing dengan pytest — 5 sub-bab. Kumulatif 743.
    // 2026-11-21: Python Mahir Bab 5 Membuat Package — 5 sub-bab. Kumulatif 748.
    // 2026-11-21: Python Mahir Bab 6 Concurrency dan Performa — 5 sub-bab. Kumulatif 753.
    // 2026-11-25: jalur Ekonomi, Pengantar Ekonomi Bab 1 Berpikir Seperti Ekonom — 6 sub-bab. Kumulatif 759.
    // 2026-11-25: Pengantar Ekonomi Bab 2 Pilihan, Produksi, dan Pertukaran — 6 sub-bab. Kumulatif 765.
    // 2026-11-25: Pengantar Ekonomi Bab 3 Permintaan dan Penawaran — 7 sub-bab. Kumulatif 772.
    // 2026-11-25: Pengantar Ekonomi Bab 4 Elastisitas — 5 sub-bab. Kumulatif 777.
    // 2026-11-25: Pengantar Ekonomi Bab 5 Pasar dan Campur Tangan Pemerintah — 5 sub-bab. Kumulatif 782.
    // 2026-11-25: Mikroekonomi Bab 1 Pilihan Konsumen — 5 sub-bab. Kumulatif 787.
    // 2026-11-25: Mikroekonomi Bab 2 Produksi dan Biaya — 5 sub-bab. Kumulatif 792.
    // 2026-11-26: Mikroekonomi Bab 3 Persaingan Sempurna — 5 sub-bab. Kumulatif 797.
    // 2026-11-26: Mikroekonomi Bab 4 Monopoli dan Persaingan Usaha — 5 sub-bab. Kumulatif 802.
    // 2026-11-26: Mikroekonomi Bab 5 Oligopoli dan Game Theory — 5 sub-bab. Kumulatif 807.
    // 2026-11-26: Mikroekonomi Bab 6 Pasar Tenaga Kerja — 4 sub-bab. Kumulatif 811.
    // 2026-11-27: Mikroekonomi Bab 7 Kegagalan Pasar — 5 sub-bab. Kumulatif 816.
    // 2026-11-27: Mikroekonomi Bab 8 Kemiskinan dan Ketimpangan — 4 sub-bab. Kumulatif 820.
    expect(lessonsWithBlock('references').size).toBeGreaterThanOrEqual(981);
  });

  /**
   * Categories that finished the ADR-0006 revision end to end. Locking a whole category — size
   * included — means a lesson can never lose its terms or references block, and no lesson can be
   * dropped to make the numbers work, without the suite going red. Same guarantee the `toBe(500)`
   * threshold gives the curriculum as a whole.
   *
   * Add a category here only once every one of its lessons is revised; the per-chapter list above
   * is the incremental ratchet, this is the finished one.
   */
  const kategoriTuntas = [
    { slug: 'frontend-basic', jumlah: 100 },
    { slug: 'frontend-intermediate', jumlah: 100 },
    { slug: 'backend-basic', jumlah: 63 },
    { slug: 'backend-intermediate', jumlah: 58 },
    { slug: 'keamanan-fullstack', jumlah: 20 },
    { slug: 'system-design', jumlah: 30 },
    { slug: 'architecture-design', jumlah: 30 },
    { slug: 'prompt-engineering', jumlah: 30 },
    { slug: 'deployment', jumlah: 38 },
    { slug: 'qa-basic', jumlah: 31 },
    { slug: 'qa-automation', jumlah: 42 },
    { slug: 'spreadsheet-dasar', jumlah: 26 },
    { slug: 'spreadsheet-mahir', jumlah: 25 },
    { slug: 'data-science-dasar', jumlah: 25 },
    { slug: 'analisis-data', jumlah: 27 },
    { slug: 'machine-learning', jumlah: 24 },
    { slug: 'python-dasar', jumlah: 29 },
    { slug: 'python-menengah', jumlah: 26 },
    { slug: 'python-mahir', jumlah: 29 },
    { slug: 'pengantar-ekonomi', jumlah: 29 },
    { slug: 'mikroekonomi', jumlah: 38 },
    { slug: 'makroekonomi', jumlah: 46 },
    { slug: 'teori-ekonomi', jumlah: 28 },
    { slug: 'rust-dasar', jumlah: 28 },
    { slug: 'rust-menengah', jumlah: 29 },
    { slug: 'rust-mahir', jumlah: 30 },
  ] as const;

  for (const { slug, jumlah } of kategoriTuntas) {
    it(`seluruh ${slug} (${jumlah} sub-bab) punya blok istilah dan rujukan`, () => {
      const kategori = curriculum.find((c) => c.slug === slug);
      expect(kategori, `kategori "${slug}" tidak ditemukan`).toBeDefined();

      const semua = kategori?.chapters.flatMap((c) => c.lessons) ?? [];
      expect(semua).toHaveLength(jumlah);

      const denganTerms = lessonsWithBlock('terms');
      const denganReferences = lessonsWithBlock('references');

      for (const chapter of kategori?.chapters ?? []) {
        for (const lesson of chapter.lessons) {
          const key = `${slug}/${chapter.slug}/${lesson.slug}`;
          expect(denganTerms.has(key), `${key} belum punya blok istilah`).toBe(true);
          expect(denganReferences.has(key), `${key} belum punya blok rujukan resmi`).toBe(true);
        }
      }
    });
  }
});

/**
 * Every string a reader reads as prose, without the code itself. Term labels and reference titles
 * are left out on purpose: a label such as `exit code (kode keluar)` exists to teach the
 * Indonesian rendering, and a reference label is the official title of someone else's page.
 */
function readerProse(): { text: string; where: string }[] {
  const out: { text: string; where: string }[] = [];
  const add = (where: string, ...texts: (string | undefined)[]) => {
    for (const text of texts) if (text) out.push({ text, where });
  };
  for (const category of curriculum) {
    for (const chapter of category.chapters) {
      add(
        `${category.slug}/${chapter.slug}`,
        chapter.title,
        chapter.summary,
        ...chapter.objectives,
      );
    }
  }
  for (const location of allLessons) {
    add(location.key, location.lesson.title, location.lesson.summary);
  }
  for (const { block, where } of collectBlocks()) {
    switch (block.kind) {
      case 'heading':
      case 'paragraph':
        add(where, block.text);
        break;
      case 'list':
        add(where, ...block.items);
        break;
      case 'code':
        add(where, block.caption);
        break;
      case 'callout':
        add(where, block.title, ...block.body);
        break;
      case 'terms':
        add(where, ...block.items.map((item) => item.meaning));
        break;
      case 'references':
        add(where, ...block.items.map((item) => item.note));
        break;
      case 'table':
        add(where, ...block.head, ...block.rows.flat(), block.caption);
        break;
      case 'steps':
        add(where, ...block.items.flatMap((item) => [item.title, item.body]));
        break;
      case 'compare':
        add(where, block.left.title, block.right.title);
        add(where, ...(block.left.notes ?? []), ...(block.right.notes ?? []));
        break;
      case 'quiz':
        add(where, ...block.questions.flatMap((q) => [q.question, ...q.options, q.explanation]));
        break;
      case 'checklist':
        add(where, block.title, ...block.items);
        break;
      default:
        break;
    }
  }
  for (const sheet of cheatsheets) {
    add(`cheatsheet/${sheet.slug}`, sheet.title, sheet.summary);
    for (const section of sheet.sections) {
      add(`cheatsheet/${sheet.slug}`, section.title, ...section.rows.map((row) => row.note));
    }
  }
  for (const entry of glossary) add(`glosarium/${entry.term}`, entry.definition);
  return out;
}

/**
 * Removes the places where an Indonesian rendering is taught on purpose, so the rule below only
 * sees the word used as ordinary vocabulary: inline code, link targets, a bold word introduced by
 * "terjemahannya" or "artinya", and a parenthesised gloss directly after its English original.
 */
function withoutTaughtGlosses(text: string): string {
  return (
    text
      .replace(/`[^`]*`/g, ' ')
      .replace(/\]\([^)]*\)/g, ']')
      .replace(
        /(terjemah\w*|artinya|padanan\w*|bahasa Indonesia\w*|disebut juga)[^.]{0,40}?\*{1,2}[^*]+\*{1,2}/gi,
        ' ',
      )
      .replace(/\(([^()]{1,40})\)/g, ' ')
      // A short double-quoted span quotes something verbatim, such as a program's own message
      // ('Pesan "Sandi salah" memberitahu penyerang ...'), and must match the code it quotes.
      .replace(/"[^"]{1,40}"/g, ' ')
  );
}

describe('istilah yang sudah diputuskan (plans/sapuan-istilah-menyeluruh)', () => {
  it('memakai istilah yang dikenal developer, bukan terjemahan harfiahnya', () => {
    // Decided with the user on 2026-10-09; surel, kata sandi, papan ketik and tetikus were
    // decided on 2026-08-26 and crept back in because nothing enforced them.
    const decided: [RegExp, string][] = [
      [/\bberkas/i, 'file'],
      [/\bperamban/i, 'browser'],
      [/\bgalat/i, 'error'],
      [/\btautan\b|\btautannya\b/i, 'link'],
      [/\bsurel\b/i, 'email'],
      [/\bkata sandi/i, 'password'],
      [/\bpapan ketik/i, 'keyboard'],
      [/\btetikus/i, 'mouse'],
      [/\bfungsi panah/i, 'arrow function'],
      [/\bpenangan peristiwa/i, 'event handler'],
      [/\bbadan (permintaan|respons)/i, 'request body / response body'],
      [/\bkasus tepi/i, 'edge case'],
      [/\bsumber kebenaran/i, 'source of truth'],
      [/\bjejak tumpukan/i, 'stack trace'],
      [/\bvariabel lingkungan/i, 'environment variable'],
      [/\bkerangka kerja/i, 'framework'],
      [/\bfungsi pembersih/i, 'cleanup function'],
      [/\b(pembaruan|perubahan) optimisti[sk]/i, 'optimistic update'],
      [/\bkomponen (majemuk|daun)/i, 'compound component / leaf component'],
      [/\balat pembangun/i, 'build tool'],
      [/\bpenanda korelasi/i, 'correlation ID'],
      [/\bkoleksi hidup/i, 'live collection'],
      [/\bsaklar fitur/i, 'feature flag'],
      [/\bketidakcocokan hidrasi/i, 'hydration mismatch'],
      [/\bkode keluar/i, 'exit code'],
      [/\bkotak keluar/i, 'outbox'],
      [/\bwaktu dinding/i, 'wall-clock time'],
      [/\bpagar kode/i, 'code fence'],
      [/\bpembalikan ketergantungan/i, 'dependency inversion'],
      [/\bketergantungan melingkar/i, 'circular dependency'],
      [/\bkunci penanda ?tangan/i, 'signing key'],
      [/\bkompatibilitas mundur/i, 'backward compatibility'],
      [/\bobjek dewa/i, 'god object'],
      // Only the shallow form: "salinan dalam X" is also plain Indonesian for a copy inside X.
      [/\bsalinan dangkal/i, 'shallow copy'],
      [/\bteks kaya/i, 'rich text'],
      [/\blintas asal/i, 'cross-origin'],
      [/\bpohon aksesibilitas/i, 'accessibility tree'],
      [/\bgraf impor/i, 'import graph'],
      [/\bbilah (alamat|navigasi|progres)/i, 'address bar / navigation bar / progress bar'],
      [/\bjabat tangan/i, 'handshake'],
      [/\bstempel waktu/i, 'timestamp'],
      [/\bpembatas jaringan/i, 'network throttling'],
      // Second pass, phrases that appear fewer than eight times and so escaped the first reading.
      [/\brute pencegat/i, 'intercepting route'],
      [/\bpenemuan layanan/i, 'service discovery'],
      [/\bpelolosan karakter/i, 'escaping'],
      [/\bpenganalisis bundel/i, 'bundle analyzer'],
      [/\bbatang (gulir|penggulung)/i, 'scrollbar'],
      [/\bpenyedia awan/i, 'cloud provider'],
      [/\bpemutus (sirkuit|arus)/i, 'circuit breaker'],
      [/\bpenyorot kode/i, 'syntax highlighter'],
      [/\bpengelola sandi/i, 'password manager'],
      [/\bpenegasan tipe/i, 'type assertion'],
      [/\bpenyimpulan tipe/i, 'type inference'],
      [/\bbendera fitur/i, 'feature flag'],
      [/\bbaca-setelah-tulis/i, 'read-after-write'],
      [/\bpapan klip/i, 'clipboard'],
      // "nama sandi" is a codename, the one sense of sandi that is not a password.
      [/(?<!nama )\bsandi(nya)?\b/i, 'password'],
      // Third sweep, 2026-11-11 (plans/sapuan-istilah-ketiga): agent nouns and rare phrases that
      // hide a standard English term. Words that also have an everyday sense (peristiwa, janji,
      // wadah, pekerja, simpul, bendera, bingkai) were replaced by hand and are not enforced here.
      [/\butas(nya)?\b/i, 'thread'],
      [/\bpenangan(nya|mu)?\b/i, 'handler'],
      [/\bpustaka(nya)?\b/i, 'library'],
      [/\bkueri(nya)?\b/i, 'query'],
      [/\bpembungkus(nya)?\b/i, 'wrapper'],
      [/\bpengurai(nya)?\b/i, 'parser'],
      [/\bpenjadwal(nya)?\b/i, 'scheduler'],
      [/\bpemformat\b/i, 'formatter'],
      [/\bpemancar\b/i, 'emitter'],
      [/\bpendengar(nya)?\b/i, 'listener'],
      [/(?<!kotak )\bperkakas\b/i, 'tool'],
      [/\bpembatasan laju/i, 'rate limiting'],
      [/\bbatas laju/i, 'rate limit'],
      [/\bkunci idempotensi/i, 'idempotency key'],
      [/\btitik kegagalan tunggal/i, 'single point of failure'],
      [/\btoken penyegar/i, 'refresh token'],
      [/\bkumpulan koneksi/i, 'connection pool'],
      [/\bkunci (utama|primer)\b/i, 'primary key'],
      [/\bpemeriksa kesehatan/i, 'health check'],
      [/\btabel pelangi/i, 'rainbow table'],
      [/\bpemutar berputar/i, 'spinner'],
      [/\bpelacak isu/i, 'issue tracker'],
    ];
    // "Dibaca "god objek", artinya objek dewa" teaches the phrase without bold, so a multi-word
    // phrase right after such an introduction is a gloss, not vocabulary.
    const taughtBefore = /(terjemah\w*|artinya|padanan\w*)\W{0,3}$/i;
    // Compiled once, not once per text: building 26 RegExp objects for each of thousands of texts
    // was most of this test's time, which had crept up to 84% of the 5 s default (2026-11-21).
    // matchAll copies the regex, so reusing these never carries lastIndex from one text to the next.
    const compiled = decided.map(
      ([pattern, use]) => [new RegExp(pattern.source, 'gi'), use] as const,
    );
    const found: string[] = [];
    for (const { text, where } of readerProse()) {
      const prose = withoutTaughtGlosses(text);
      for (const [pattern, use] of compiled) {
        for (const match of prose.matchAll(pattern)) {
          const before = prose.slice(Math.max(0, match.index - 20), match.index);
          if (match[0].includes(' ') && taughtBefore.test(before)) continue;
          const around = prose.slice(Math.max(0, match.index - 40), match.index + 50).trim();
          found.push(`${where} · "${match[0]}" -> ${use} · …${around}…`);
        }
      }
    }
    expect(found, `${found.length} temuan:\n${found.slice(0, 40).join('\n')}`).toEqual([]);
  });
});

describe('istilah praktisi data science (K27, plans/jalur-data-science)', () => {
  it('jalur Data Science memakai istilah praktisi, bukan terjemahan buatan penulis', () => {
    // Decided with the user on 2026-11-05 after "kumis" for a boxplot whisker left a beginner
    // lost. Only this track is checked: a word such as "ambang" is ordinary Indonesian elsewhere.
    // Glossary aliases keep the old Indonesian names on purpose, so search still finds them.
    const track = new Set(['data-science-dasar', 'analisis-data', 'machine-learning']);
    const sheets = new Set(
      cheatsheets.filter((s) => s.group === 'Data Science').map((s) => `cheatsheet/${s.slug}`),
    );
    const texts = readerProse().filter(
      ({ where }) => track.has(where.split('/')[0] ?? '') || sheets.has(where),
    );
    const add = (where: string, ...items: (string | undefined)[]) => {
      for (const text of items) if (text) texts.push({ text, where });
    };
    // Sources the shared collector does not read: chart alt text, chapter quizzes and practice.
    for (const { block, where } of collectBlocks()) {
      if (block.kind === 'image' && track.has(where.split('/')[0] ?? '')) {
        add(where, block.alt, block.caption);
      }
    }
    for (const category of curriculum) {
      if (!track.has(category.slug)) continue;
      for (const chapter of category.chapters) {
        const where = `${category.slug}/${chapter.slug}`;
        for (const q of chapter.quiz ?? []) add(where, q.question, ...q.options, q.explanation);
        add(where, ...(chapter.practice?.items ?? []));
      }
    }
    for (const entry of glossary) {
      if (track.has(entry.category)) add(`glosarium/${entry.term}`, entry.term, entry.definition);
    }

    const decided: [RegExp, string][] = [
      [/\bkumis/i, 'whisker'],
      [/\bpotret(nya)?\b/i, 'snapshot'],
      [/\btanggal potong/i, 'cut-off date'],
      [/\bjendela label/i, 'label window'],
      [/\bsisa kesalahan/i, 'residual'],
      [/\bnaik turun biasa/i, 'noise'],
      [/\bkolom pembanding/i, 'reference category'],
      [/\btemuan terbuka/i, 'open question'],
      [/\bkebocoran/i, 'data leakage'],
      [/\bpencilan/i, 'outlier'],
      [/\bsimpangan baku/i, 'standard deviation'],
      [/\bjarak antar ?kuartil/i, 'IQR'],
      // In this track "selang" only ever meant a confidence interval.
      [/\bselang(nya)?\b/i, 'confidence interval'],
      [/\bskor[ -]z\b/i, 'z-score'],
      [/\bambang(nya)?\b/i, 'threshold'],
      [/\buji permutasi/i, 'permutation test'],
      [/\brata-rata bergerak/i, 'moving average'],
      [/\bvariabel ketiga/i, 'confounder'],
      // "data latihan" in the NumPy chapter is practice data, not a training set.
      [/\b(data|kesalahan|akurasi) (latih|uji)(nya)?\b/i, 'training set / test set / ... error'],
      [/\bpohon keputusan/i, 'decision tree'],
      [/\bkelas positif/i, 'positive class'],
      [/\bmodel pembanding/i, 'baseline'],
    ];
    const found: string[] = [];
    for (const { text, where } of texts) {
      const prose = withoutTaughtGlosses(text);
      for (const [pattern, use] of decided) {
        for (const match of prose.matchAll(new RegExp(pattern.source, 'gi'))) {
          const around = prose.slice(Math.max(0, match.index - 40), match.index + 50).trim();
          found.push(`${where} · "${match[0]}" -> ${use} · …${around}…`);
        }
      }
    }
    expect(found, `${found.length} temuan:\n${found.slice(0, 40).join('\n')}`).toEqual([]);
  });
});

describe('ukuran kurikulum yang dijanjikan dokumen', () => {
  it('145 bab dan 981 sub-bab', () => {
    const chapters = curriculum.reduce((total, category) => total + category.chapters.length, 0);
    expect(chapters).toBe(145);
    expect(allLessons.length).toBe(981);
  });

  /**
   * Guards the claim made in the README, the plan, and CLAUDE.md that Chapter 1 is complete.
   * Without this, converting a lesson back to an outline would quietly make those documents lie.
   */
  it('Frontend Basic tuntas — seluruh 9 bab, 100 sub-bab, semuanya tertulis', () => {
    const kategori = curriculum[0];
    expect(kategori?.slug).toBe('frontend-basic');
    expect(kategori?.chapters).toHaveLength(9);

    const semua = kategori?.chapters.flatMap((c) => c.lessons) ?? [];
    expect(semua).toHaveLength(100);
    expect(
      semua.every((l) => l.status === 'written'),
      'Frontend Basic masih punya sub-bab berstatus outline',
    ).toBe(true);
  });

  it('Frontend Intermediate Bab 1-4 bermateri penuh', () => {
    const harapan = [
      { slug: 'tailwind-css', jumlah: 12 },
      { slug: 'fundamental-reactjs', jumlah: 11 },
      { slug: 'pembuatan-komponen-react', jumlah: 11 },
      { slug: 'state-dan-event-handler', jumlah: 12 },
    ];

    for (const [i, { slug, jumlah }] of harapan.entries()) {
      const chapter = curriculum[1]?.chapters[i];
      expect(chapter?.slug).toBe(slug);
      expect(chapter?.lessons, slug).toHaveLength(jumlah);
      expect(
        chapter?.lessons.every((lesson) => lesson.status === 'written'),
        `${slug} masih punya sub-bab berstatus outline`,
      ).toBe(true);
    }
  });

  it('jumlah sub-bab yang sudah ditulis tercatat, agar progres penulisan tidak diklaim asal', () => {
    const written = allLessons.filter((location) => location.lesson.status === 'written').length;
    // Naikkan angka ini setiap satu bab selesai ditulis. Turun = regresi yang harus dijelaskan.
    // Jalur Fullstack: 76 + 100 + 63 + 58 + 20 + 38 + 30 + 30 + 30 = 445.
    // 2026-10-08: Backend Basic bertambah 5 sub-bab (bab Menyiapkan Lingkungan Kerja).
    // 2026-10-09: jalur QA Engineer, QA Basic Bab 1 sampai 3 — 24 sub-bab. Total 469.
    // 2026-10-09: QA Basic Bab 4 — 7 sub-bab, kategori QA Basic tuntas. Total 476.
    // 2026-10-10: Frontend Basic Bab 6 Fondasi TypeScript — 8 sub-bab. Total 484.
    // 2026-10-10: Frontend Basic Bab 7 Memodelkan Data dengan TypeScript — 8 sub-bab. Total 492.
    // 2026-10-10: Frontend Basic Bab 8 TypeScript dalam Project — 8 sub-bab. Total 500.
    // 2026-10-14: QA Automation Bab 1 Bekal Kode untuk Test — 6 sub-bab. Total 506.
    // 2026-10-14: QA Automation Bab 2 Test Otomatis Pertama dengan Playwright — 8 sub-bab. Total 514.
    // 2026-10-14: QA Automation Bab 3 Menguji UI Kedai Buku — 8 sub-bab. Total 522.
    // 2026-10-14: QA Automation Bab 4 Test API dan Gabungan — 7 sub-bab. Total 529.
    // 2026-10-14: QA Automation Bab 5 Test yang Andal dan CI — 7 sub-bab. Total 536.
    // 2026-10-14: QA Automation Bab 6 Cypress dalam Satu Bab — 6 sub-bab. Total 542.
    // 2026-10-19: jalur Spreadsheet, Spreadsheet Dasar Bab 1 Fondasi Spreadsheet — 7 sub-bab. Total 549.
    // 2026-10-19: Spreadsheet Dasar Bab 2 Rumus dan Referensi — 7 sub-bab. Total 556.
    // 2026-10-19: Spreadsheet Dasar Bab 3 Logika dan Rekap Bersyarat — 6 sub-bab. Total 562.
    // 2026-10-19: Spreadsheet Dasar Bab 4 Teks dan Tanggal — 6 sub-bab. Total 568.
    // 2026-10-19: Spreadsheet Mahir Bab 1 Lookup — 6 sub-bab. Total 574.
    // 2026-10-20: Spreadsheet Mahir Bab 2 Mengelola dan Menjaga Data — 6 sub-bab. Total 580.
    // 2026-10-20: Spreadsheet Mahir Bab 3 Dynamic Array dan Rumus Modern — 6 sub-bab. Total 586.
    // 2026-10-20: Spreadsheet Mahir Bab 4 PivotTable, Grafik, dan Laporan — 7 sub-bab. Total 593.
    // 2026-11-03: Python untuk Data Bab 1 Memulai Data Science — 5 sub-bab. Total 598.
    // 2026-11-03: Python untuk Data Bab 2 Dasar Python untuk Data — 8 sub-bab. Total 606.
    // 2026-11-03: Python untuk Data Bab 3 NumPy — 6 sub-bab. Total 612.
    // 2026-11-03: Python untuk Data Bab 4 pandas Dasar — 6 sub-bab. Total 618.
    // 2026-11-03: Analisis dan Visualisasi Data Bab 1 Membersihkan Data — 7 sub-bab. Total 625.
    // 2026-11-04: Analisis dan Visualisasi Data Bab 2 Mengolah dan Menggabung Data — 7 sub-bab. Total 632.
    // 2026-11-04: Analisis dan Visualisasi Data Bab 3 Visualisasi dengan matplotlib — 7 sub-bab. Total 639.
    // 2026-11-04: Analisis dan Visualisasi Data sub-bab 4.1 Pusat dan Sebaran. Total 640.
    // 2026-11-04: Analisis dan Visualisasi Data sub-bab 4.2 Distribusi dan Pencilan. Total 641.
    // 2026-11-04: Analisis dan Visualisasi Data sub-bab 4.3 Korelasi. Total 642.
    // 2026-11-04: Analisis dan Visualisasi Data sub-bab 4.4 Sampel dan Ketidakpastian. Total 643.
    // 2026-11-04: Analisis dan Visualisasi Data sub-bab 4.5 Uji Hipotesis. Total 644.
    // 2026-11-04: Analisis dan Visualisasi Data sub-bab 4.6 EDA dari Awal sampai Akhir. Kategori 2 selesai. Total 645.
    // 2026-11-04: Machine Learning sub-bab 1.1 Apa itu Machine Learning. Total 646.
    // 2026-11-04: Machine Learning sub-bab 1.2 Fitur dan Target. Total 647.
    // 2026-11-04: Machine Learning sub-bab 1.3 Data Latih dan Data Uji. Total 648.
    // 2026-11-04: Machine Learning sub-bab 1.4 Regresi Linear. Total 649.
    // 2026-11-04: Machine Learning sub-bab 1.5 Mengukur Kesalahan Regresi. Total 650.
    // 2026-11-04: Machine Learning sub-bab 1.6 Overfitting dan Underfitting. Bab 1 selesai. Total 651.
    // 2026-11-04: Machine Learning sub-bab 2.1 Merumuskan Churn. Total 652.
    // 2026-11-05: Machine Learning sub-bab 2.2 Regresi Logistik. Total 653.
    // 2026-11-05: Machine Learning sub-bab 2.3 Akurasi yang Menipu. Total 654.
    // 2026-11-05: Machine Learning sub-bab 2.4 Precision, Recall, dan Ambang. Total 655.
    // 2026-11-05: Machine Learning sub-bab 2.5 Kurva ROC dan AUC. Total 656.
    // 2026-11-05: Machine Learning sub-bab 2.6 Pohon Keputusan untuk Klasifikasi. Bab 2 selesai. Total 657.
    // 2026-11-05: Machine Learning Bab 3 Workflow yang Jujur, sub-bab 3.1 sampai 3.6. Total 663.
    // 2026-11-05: Machine Learning Bab 4 Model Lanjutan dan Proyek Akhir, 4.1 sampai 4.6. Total 669.
    // 2026-11-20: jalur Python, Python Dasar Bab 1 Memulai Python, 1.1 sampai 1.5. Total 674.
    // 2026-11-20: Python Dasar Bab 2 Nilai dan Tipe Data, 2.1 sampai 2.6. Total 680.
    // 2026-11-20: Python Dasar Bab 3 Mengatur Alur Program, 3.1 sampai 3.6. Total 686.
    // 2026-11-20: Python Dasar Bab 4 Struktur Data, 4.1 sampai 4.6. Total 692.
    // 2026-11-20: Python Dasar Bab 5 Fungsi, 5.1 sampai 5.6. Python Dasar tuntas. Total 698.
    // 2026-11-20: Python Menengah Bab 1 Modul, Package, dan Lingkungan, 1.1 sampai 1.5. Total 703.
    // 2026-11-21: Python Menengah Bab 2 Exception, 2.1 sampai 2.5. Total 708.
    // 2026-11-21: Python Menengah Bab 3 File dan Format Data, 3.1 sampai 3.6. Total 714.
    // 2026-11-21: Python Menengah Bab 4 Class dan Objek, 4.1 sampai 4.6. Total 720.
    // 2026-11-21: Python Menengah Bab 5 Alat Kerja Sehari-hari, 5.1 sampai 5.4. Python Menengah tuntas. Total 724.
    // 2026-11-21: Python Mahir Bab 1 Iterator dan Generator, 1.1 sampai 1.4. Total 728.
    // 2026-11-21: Python Mahir Bab 2 Decorator dan Context Manager, 2.1 sampai 2.5. Total 733.
    // 2026-11-21: Python Mahir Bab 3 Type Hints dan mypy, 3.1 sampai 3.5. Total 738.
    // 2026-11-21: Python Mahir Bab 4 Testing dengan pytest, 4.1 sampai 4.5. Total 743.
    // 2026-11-21: Python Mahir Bab 5 Membuat Package, 5.1 sampai 5.5. Total 748.
    // 2026-11-21: Python Mahir Bab 6 Concurrency dan Performa, 6.1 sampai 6.5. Python Mahir tuntas. Total 753.
    // 2026-11-25: jalur Ekonomi, Pengantar Ekonomi Bab 1 Berpikir Seperti Ekonom, 1.1 sampai 1.6. Total 759.
    // 2026-11-25: Pengantar Ekonomi Bab 2 Pilihan, Produksi, dan Pertukaran, 2.1 sampai 2.6. Total 765.
    // 2026-11-25: Pengantar Ekonomi Bab 3 Permintaan dan Penawaran, 3.1 sampai 3.7. Total 772.
    // 2026-11-25: Pengantar Ekonomi Bab 4 Elastisitas, 4.1 sampai 4.5. Total 777.
    // 2026-11-25: Pengantar Ekonomi Bab 5 Pasar dan Campur Tangan Pemerintah, 5.1 sampai 5.5. Total 782.
    // 2026-11-25: Mikroekonomi Bab 1 Pilihan Konsumen, 1.1 sampai 1.5. Total 787.
    // 2026-11-25: Mikroekonomi Bab 2 Produksi dan Biaya, 2.1 sampai 2.5. Total 792.
    // 2026-11-26: Mikroekonomi Bab 3 Persaingan Sempurna, 3.1 sampai 3.5. Total 797.
    // 2026-11-26: Mikroekonomi Bab 4 Monopoli dan Persaingan Usaha, 4.1 sampai 4.5. Total 802.
    // 2026-11-26: Mikroekonomi Bab 5 Oligopoli dan Game Theory, 5.1 sampai 5.5. Total 807.
    // 2026-11-26: Mikroekonomi Bab 6 Pasar Tenaga Kerja, 6.1 sampai 6.4. Total 811.
    // 2026-11-27: Mikroekonomi Bab 7 Kegagalan Pasar, 7.1 sampai 7.5. Total 816.
    // 2026-11-27: Mikroekonomi Bab 8 Kemiskinan dan Ketimpangan, 8.1 sampai 8.4. Total 820.
    // Angka ini tidak boleh turun — penurunan berarti materi hilang.
    expect(written).toBe(981);
  });
});

/**
 * Freshness metadata is shown to the reader as "ditinjau <tanggal>". A chapter whose material
 * was rewritten but whose date was not updated is telling the reader something false — the
 * exact failure found in the 2026-08-02 audit round 3.
 */
describe('metadata kesegaran', () => {
  it('tanggal tinjauan tidak berada di masa depan', () => {
    const besok = new Date();
    besok.setDate(besok.getDate() + 1);

    for (const category of curriculum) {
      for (const chapter of category.chapters) {
        const tanggal = new Date(chapter.reviewedAt);
        expect(
          tanggal.getTime(),
          `${category.slug}/${chapter.slug} ditinjau di masa depan`,
        ).toBeLessThan(besok.getTime());
      }
    }
  });

  /**
   * Catches the audit round 3 defect automatically: a chapter whose material was written but
   * whose review date was left at an older value, so the reader is told "ditinjau <tanggal lama>"
   * for text that is actually newer. Writing began on 2026-08-02, so any fully-written chapter
   * dated before that has a stale date by definition.
   */
  it('bab yang sudah tertulis penuh tidak boleh memakai tanggal tinjauan sebelum penulisan dimulai', () => {
    const MULAI_MENULIS = new Date('2026-08-02').getTime();

    for (const category of curriculum) {
      for (const chapter of category.chapters) {
        if (!chapter.lessons.every((l) => l.status === 'written')) continue;

        expect(
          new Date(chapter.reviewedAt).getTime(),
          `${category.slug}/${chapter.slug} tertulis penuh tapi reviewedAt masih ${chapter.reviewedAt}`,
        ).toBeGreaterThanOrEqual(MULAI_MENULIS);
      }
    }
  });

  it('bab yang seluruh sub-babnya sudah ditulis mencantumkan versi rujukan yang spesifik', () => {
    for (const category of curriculum) {
      for (const chapter of category.chapters) {
        const semuaDitulis = chapter.lessons.every((l) => l.status === 'written');
        if (!semuaDitulis) continue;

        expect(
          chapter.stackVersions.every((v) => v.trim().length > 0),
          `${category.slug}/${chapter.slug} punya versi rujukan kosong`,
        ).toBe(true);
      }
    }
  });
});
