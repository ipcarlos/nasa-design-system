
import React from 'react';
import { render, screen } from '@testing-library/react';
import { SpeedGauge } from '@/components/ui/SpeedGauge';
import { describe, it, expect } from 'vitest';

describe('SpeedGauge Component', () => {
  it('renders with value', () => {
    render(<SpeedGauge value={50} />);
    expect(screen.getByText('50')).toBeInTheDocument();
  });

  it('renders label', () => {
    render(<SpeedGauge value={50} label="Velocity" />);
    expect(screen.getByText('Velocity')).toBeInTheDocument();
  });

  it('renders unit', () => {
    render(<SpeedGauge value={50} unit="m/s" />);
    expect(screen.getByText('m/s')).toBeInTheDocument();
  });

  it('clamps value to max', () => {
    render(<SpeedGauge value={150} max={100} />);
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('clamps negative value to 0', () => {
    render(<SpeedGauge value={-50} max={100} />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<SpeedGauge value={50} className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
