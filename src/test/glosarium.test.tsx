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

  it('saringan Semua menampilkan setiap entri tepat sekali', async () => {
    const user = userEvent.setup();
    render(<GlosariumPage />);
    const saringan = screen.getByRole('group', { name: 'Saring per kategori' });

    await user.click(within(saringan).getByRole('button', { name: 'Deployment' }));
    await user.click(within(saringan).getByRole('button', { name: 'Semua' }));
    expect(istilahTampil()).toHaveLength(glossary.length);
  });
});
