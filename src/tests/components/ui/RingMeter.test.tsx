
import React from 'react';
import { render, screen } from '@testing-library/react';
import { RingMeter } from '@/components/ui/RingMeter';
import { describe, it, expect } from 'vitest';

describe('RingMeter Component', () => {
  it('renders with value', () => {
    render(<RingMeter value={75} />);
    expect(screen.getByText('75')).toBeInTheDocument();
  });

  it('renders label', () => {
    render(<RingMeter value={50} label="CPU" />);
    expect(screen.getByText('CPU')).toBeInTheDocument();
  });

  it('hides value when showValue is false', () => {
    render(<RingMeter value={75} showValue={false} />);
    expect(screen.queryByText('75')).not.toBeInTheDocument();
  });

  it('clamps visual ring to max but shows actual value', () => {
    render(<RingMeter value={150} max={100} />);
    // The display shows the actual value, visual ring is clamped
    expect(screen.getByText('150')).toBeInTheDocument();
    // The aria label indicates the max
    expect(screen.getByRole('img', { name: /150 of 100/i })).toBeInTheDocument();
  });

  it('renders with aria label', () => {
    render(<RingMeter value={50} />);
    expect(screen.getByRole('img', { name: /ring meter/i })).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<RingMeter value={50} className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
