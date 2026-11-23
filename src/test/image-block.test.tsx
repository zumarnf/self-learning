import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImageBlock } from '@/components/content/block-renderer';
import { image } from '@/lib/content/builders';

/**
 * The `image` block (ADR-0011): a chart exactly as the reader's kernel drew it.
 *
 * What matters to the reader is checked here, through the rendered element: the chart has a real
 * text alternative, the browser knows its size before it loads (no layout shift), it does not hold
 * up the first paint, and its provenance is visible.
 */
describe('blok image', () => {
  const block = image(
    '/images/data-science/contoh.png',
    'Grafik batang omzet tiga cabang, Bandung tertinggi dan Depok terendah',
    547,
    434,
    'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
  );

  it('menampilkan gambar dengan teks alternatif yang ditulis penulis', () => {
    render(<ImageBlock block={block} />);
    const img = screen.getByRole('img', {
      name: 'Grafik batang omzet tiga cabang, Bandung tertinggi dan Depok terendah',
    });
    expect(img.getAttribute('src')).toBe('/images/data-science/contoh.png');
  });

  it('memberi ukuran asli supaya tata letak tidak bergeser saat gambar dimuat', () => {
    render(<ImageBlock block={block} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('width')).toBe('547');
    expect(img.getAttribute('height')).toBe('434');
  });

  it('tidak menahan tampilan pertama halaman', () => {
    render(<ImageBlock block={block} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('decoding')).toBe('async');
  });

  it('menampilkan keterangan asal gambar sebagai figcaption', () => {
    const { container } = render(<ImageBlock block={block} />);
    expect(container.querySelector('figure figcaption')?.textContent).toBe(
      'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
    );
  });

  it('tanpa keterangan, tidak ada figcaption kosong', () => {
    const { container } = render(
      <ImageBlock block={image('/images/data-science/contoh.png', block.alt, 547, 434)} />,
    );
    expect(container.querySelector('figcaption')).toBeNull();
  });
});
