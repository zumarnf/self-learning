import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import GlosariumPage from '@/app/glosarium/page';
import { glossary } from '@/content/glossary';

/**
 * The glossary page and its category filter.
 *
 * Several terms legitimately appear in two categories (Event Loop is taught in frontend-basic and
 * again in backend-basic). Keying the list by term alone made React reuse the wrong rows when the
 * filter changed, so a category showed terms from other categories. These tests switch filters the
 * way a reader does and compare the rendered rows with the data.
 */

function istilahTampil(): string[] {
  const daftar = document.querySelector('dl');
  if (!daftar) return [];
  return Array.from(daftar.querySelectorAll(':scope > div > dt > span:first-child')).map(
    (el) => el.textContent ?? '',
  );
}

function istilahKategori(kategori: string): string[] {
  return glossary
    .filter((entry) => entry.category === kategori)
    .map((entry) => entry.term)
    .sort((a, b) => a.localeCompare(b, 'id'));
}

describe('glosarium — data', () => {
  it('pasangan kategori dan istilah unik', () => {
    // The page keys each row by this pair. A term may repeat across categories, never within one.
    const kunci = glossary.map((entry) => `${entry.category}/${entry.term}`);
    const kembar = kunci.filter((k, i) => kunci.indexOf(k) !== i);
    expect(kembar).toEqual([]);
  });
});

describe('halaman glosarium', () => {
  it('saringan kategori hanya menampilkan istilah kategori itu, setelah berganti saringan', async () => {
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    for (const [judul, slug] of [
      ['Deployment', 'deployment'],
      ['QA Automation', 'qa-automation'],
      ['Backend Basic', 'backend-basic'],
      ['Deployment', 'deployment'],
    ] as const) {
      await user.click(within(saringan).getByRole('button', { name: judul }));
      expect(istilahTampil(), judul).toEqual(istilahKategori(slug));
    }
  });

  it('saringan Mikroekonomi menampilkan seluruh istilah kategori yang sudah tuntas', async () => {
    // K15 of plans/jalur-ekonomi: a finished category ships with its glossary. 2026-11-27: 50 entries,
    // their numbers checked against the lessons by plans/jalur-ekonomi/hitung/ringkasan.py.
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Mikroekonomi' }));
    expect(istilahTampil()).toEqual(istilahKategori('mikroekonomi'));
    expect(istilahTampil().length).toBeGreaterThanOrEqual(50);
  });

  it('saringan Makroekonomi menampilkan seluruh istilah kategori yang sudah tuntas', async () => {
    // K15 of plans/jalur-ekonomi. 2026-11-28: 65 entries for the ten Makroekonomi chapters, their numbers
    // checked against the lessons by plans/jalur-ekonomi/hitung/makro-ringkasan.py.
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Makroekonomi' }));
    expect(istilahTampil()).toEqual(istilahKategori('makroekonomi'));
    expect(istilahTampil().length).toBeGreaterThanOrEqual(65);
  });

  it('saringan Teori dan Aliran Pemikiran Ekonomi menampilkan seluruh istilah kategori yang sudah tuntas', async () => {
    // K15 of plans/jalur-ekonomi. 2026-12-02: 50 entries for the nine Teori chapters, their numbers
    // checked against the lessons by plans/jalur-ekonomi/hitung/teori-ringkasan.py.
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(
      within(saringan).getByRole('button', { name: 'Teori dan Aliran Pemikiran Ekonomi' }),
    );
    expect(istilahTampil()).toEqual(istilahKategori('teori-ekonomi'));
    expect(istilahTampil().length).toBeGreaterThanOrEqual(50);
  });

  it('saringan Rust Dasar menampilkan seluruh istilah kategori yang sudah tuntas', async () => {
    // K10 of plans/jalur-rust. 2026-12-03: 58 entries for the five Rust Dasar chapters, every message
    // and number copied from a lesson transcript that ran with Rust 1.100.1.
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Rust Dasar' }));
    expect(istilahTampil()).toEqual(istilahKategori('rust-dasar'));
    expect(istilahTampil().length).toBeGreaterThanOrEqual(58);
  });

  it('saringan Rust Menengah menampilkan seluruh istilah kategori yang sudah tuntas', async () => {
    // K10 of plans/jalur-rust. 2026-12-06: entries for the six Rust Menengah chapters, every claim
    // taken from a lesson terms block or transcript that ran with Rust 1.100.1.
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Rust Menengah' }));
    expect(istilahTampil()).toEqual(istilahKategori('rust-menengah'));
    expect(istilahTampil().length).toBeGreaterThanOrEqual(70);
  });

  it('saringan Rust Mahir menampilkan seluruh istilah kategori yang sudah tuntas', async () => {
    // K10 of plans/jalur-rust. 2026-12-10: entries for the six Rust Mahir chapters, every claim
    // taken from a lesson terms block or transcript that ran with Rust 1.100.1 and tokio 1.54.1.
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Rust Mahir' }));
    expect(istilahTampil()).toEqual(istilahKategori('rust-mahir'));
    expect(istilahTampil().length).toBeGreaterThanOrEqual(80);
  });

  it('saringan Semua menampilkan setiap entri tepat sekali', async () => {
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Deployment' }));
    await user.click(within(saringan).getByRole('button', { name: 'Semua' }));
    expect(istilahTampil()).toHaveLength(glossary.length);
  });
});
