
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Indicator } from '@/components/ui/Indicator';
import { describe, it, expect } from 'vitest';

describe('Indicator Component', () => {
  it('renders with label', () => {
    render(<Indicator label="Power" />);
    expect(screen.getByText('Power')).toBeInTheDocument();
  });

  it('applies color classes', () => {
    const { container } = render(<Indicator color="red" />);
    // Access the indicator dot (first child div)
    const dot = container.firstChild?.firstChild as HTMLElement;
    expect(dot.className).toContain('bg-rose-500');
  });
});
