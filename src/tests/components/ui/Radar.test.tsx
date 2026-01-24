
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Radar } from '@/components/ui/Radar';
import { describe, it, expect } from 'vitest';

describe('Radar Component', () => {
  it('renders correctly', () => {
    render(<Radar size={100} />);
    const radar = screen.getByRole('img');
    expect(radar).toBeInTheDocument();
    expect(radar).toHaveStyle({ width: '100px', height: '100px' });
  });

  it('renders blips', () => {
    const blips = [{ angle: 0, distance: 0.5 }];
    const { container } = render(<Radar blips={blips} />);
    // Grid SVG + 1 Blip Div + Scan Div + Overlay Div = 4 children if grid is shown
    expect(container.firstChild?.childNodes.length).toBeGreaterThanOrEqual(3);
  });
});
