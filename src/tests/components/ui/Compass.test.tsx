
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Compass } from '@/components/ui/Compass';
import { describe, it, expect } from 'vitest';

describe('Compass Component', () => {
  it('renders cardinals', () => {
    render(<Compass heading={0} />);
    expect(screen.getByText('N')).toBeInTheDocument();
    expect(screen.getByText('S')).toBeInTheDocument();
  });

  it('rotates based on heading', () => {
    const { container } = render(<Compass heading={90} />);
    const needle = container.querySelector('div[style*="rotate(90deg)"]');
    expect(needle).toBeInTheDocument();
  });
});
