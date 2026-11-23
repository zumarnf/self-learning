import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReferencesBlock } from '@/components/content/block-renderer';
import { references } from '@/lib/content/builders';

/**
 * The `references` block: links to official documentation, each followed by its publisher.
 *
 * Regression (2026-11-04): on a 375 px screen the page for Analisis Data 4.5 scrolled sideways by
 * 5 px. The label `numpy.random.Generator.permutation` has no break opportunity of its own, and JSX
 * drops the whitespace between `</a>` and the publisher badge, so label and badge formed one
 * unbreakable run that could not wrap. A browser probe that inserted a single space there brought
 * the page back to 375 px. jsdom has no layout, so this test pins the mechanism (a whitespace text
 * node between link and badge); the layout itself was checked with Playwright.
 */
describe('blok references', () => {
  const built = references({
    label: 'numpy.random.Generator.permutation',
    href: 'https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.permutation.html',
    source: 'NumPy',
  });
  // The builder returns the wide Block type; the component takes only the references variant.
  if (built.kind !== 'references') throw new Error('references() must build a references block');
  const block = built;

  it('menampilkan link ke dokumentasi resmi yang terbuka di tab baru dengan aman', () => {
    render(<ReferencesBlock block={block} index={0} />);
    const link = screen.getByRole('link', { name: /numpy\.random\.Generator\.permutation/ });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('label dan penerbit bisa terpisah ke baris berikutnya di layar sempit', () => {
    render(<ReferencesBlock block={block} index={0} />);
    const link = screen.getByRole('link', { name: /numpy\.random\.Generator\.permutation/ });
    const next = link.nextSibling;
    expect(next?.nodeType).toBe(Node.TEXT_NODE);
    expect(next?.textContent).toMatch(/^\s+$/);
    expect(next?.nextSibling?.textContent).toBe('NumPy');
  });

  // Regression (2026-11-05): the label `sklearn.model_selection.RandomizedSearchCV` is itself wider
  // than the references box on a 375 px screen, so the space before the badge was not enough and
  // the page for Machine Learning 3.5 scrolled sideways by 13 px. The label must be allowed to break
  // inside a word. jsdom has no layout, so this pins the mechanism; Playwright checked the layout.
  it('label yang lebih panjang dari layar boleh dipecah di dalam kata', () => {
    render(<ReferencesBlock block={block} index={0} />);
    const link = screen.getByRole('link', { name: /numpy\.random\.Generator\.permutation/ });
    expect(link.className).toContain('wrap-break-word');
  });
});
