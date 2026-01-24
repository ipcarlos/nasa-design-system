
import React from 'react';
import { render, screen } from '@testing-library/react';
import { HeatMap } from '@/components/ui/HeatMap';
import { describe, it, expect } from 'vitest';

describe('HeatMap Component', () => {
  const mockData = [
    [{ value: 20 }, { value: 40 }, { value: 60 }],
    [{ value: 30 }, { value: 50 }, { value: 80 }],
  ];

  it('renders cells', () => {
    const { container } = render(<HeatMap data={mockData} />);
    const rects = container.querySelectorAll('rect');
    expect(rects.length).toBe(6);
  });

  it('renders title', () => {
    render(<HeatMap data={mockData} title="Temperature" />);
    expect(screen.getByText('Temperature')).toBeInTheDocument();
  });

  it('renders with aria label', () => {
    render(<HeatMap data={mockData} title="Temps" />);
    expect(screen.getByRole('img', { name: /temps/i })).toBeInTheDocument();
  });

  it('shows values when showValues is true', () => {
    render(<HeatMap data={[[{ value: 50, label: 'A1' }]]} showValues />);
    expect(screen.getByText('A1')).toBeInTheDocument();
  });

  it('returns null with empty data', () => {
    const { container } = render(<HeatMap data={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders legend', () => {
    render(<HeatMap data={mockData} />);
    expect(screen.getByText('Low')).toBeInTheDocument();
    expect(screen.getByText('High')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<HeatMap data={mockData} className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
