import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { QuizBlock } from '@/components/learning/quiz-block';

/**
 * Regression (2026-11-11): on a 375 px screen three Spreadsheet chapter pages scrolled sideways by
 * up to 121 px. A quiz option such as `=INDEX(Produk!$A$2:$A$8;MATCH("Latte";Produk!$B$2:$B$8;0))`
 * has no break opportunity, and the option text is a flex item, whose automatic minimum width is
 * its longest unbreakable run. So the item refused to shrink and pushed the whole page wider.
 * Three things are needed, and the first attempt with only two still overflowed: `min-w-0` lets
 * the item shrink, `wrap-break-word` lets the formula wrap inside it, and `min-w-0` on the
 * surrounding `<fieldset>` overrides the browser default `min-inline-size: min-content`, which
 * otherwise keeps the whole group as wide as its longest formula. jsdom has no layout, so this pins the mechanism; the layout itself was checked with
 * Playwright across every chapter and lesson page.
 */
describe('blok kuis', () => {
  const formula = '=INDEX(Produk!$A$2:$A$8;MATCH("Latte";Produk!$B$2:$B$8;0))';

  it('opsi berisi rumus panjang tetap bisa menyusut dan patah di layar sempit', () => {
    render(
      <QuizBlock
        id="uji"
        questions={[
          {
            id: 'q1',
            question: `Apa hasil ${formula}?`,
            options: [formula, 'B'],
            answerIndex: 0,
            explanation: 'x',
          },
        ]}
      />,
    );
    const text = screen.getByText(formula);
    expect(text.className).toContain('min-w-0');
    expect(text.className).toContain('wrap-break-word');
    expect(text.closest('fieldset')?.className).toContain('min-w-0');
    // The question itself can carry the formula too, and a legend sizes itself to its content.
    const legend = text.closest('fieldset')?.querySelector('legend');
    expect(legend?.className).toContain('max-w-full');
    expect(legend?.className).toContain('wrap-break-word');
  });
});
