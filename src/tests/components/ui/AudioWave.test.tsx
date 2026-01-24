
import React from 'react';
import { render, screen } from '@testing-library/react';
import { AudioWave } from '@/components/ui/AudioWave';
import { describe, it, expect } from 'vitest';

describe('AudioWave Component', () => {
  it('renders with default props', () => {
    render(<AudioWave />);
    expect(screen.getByRole('img', { name: /audio wave/i })).toBeInTheDocument();
  });

  it('renders correct number of bars', () => {
    const { container } = render(<AudioWave bars={5} />);
    const bars = container.querySelectorAll('[class*="rounded-full"]');
    expect(bars.length).toBe(5);
  });

  it('renders inactive state', () => {
    render(<AudioWave active={false} />);
    expect(screen.getByRole('img', { name: /inactive/i })).toBeInTheDocument();
  });

  it('applies custom color class', () => {
    const { container } = render(<AudioWave color="bg-rose-500" bars={3} />);
    const bars = container.querySelectorAll('[class*="bg-rose-500"]');
    expect(bars.length).toBeGreaterThan(0);
  });

  it('applies custom className', () => {
    const { container } = render(<AudioWave className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
