
import React from 'react';
import { render } from '@testing-library/react';
import { Waveform } from '@/components/ui/Waveform';
import { describe, it, expect } from 'vitest';

describe('Waveform Component', () => {
  it('renders correct number of bars', () => {
    const { container } = render(<Waveform bars={5} />);
    expect(container.firstChild?.childNodes.length).toBe(6); // 5 bars + style tag
  });

  it('applies active class', () => {
    const { container } = render(<Waveform active={true} />);
    const bar = container.firstChild?.firstChild as HTMLElement;
    expect(bar.className).toContain('animate-wave');
  });
});
