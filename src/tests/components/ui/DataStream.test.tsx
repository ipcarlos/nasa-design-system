
import React from 'react';
import { render, screen } from '@testing-library/react';
import { DataStream } from '@/components/ui/DataStream';
import { describe, it, expect } from 'vitest';

describe('DataStream Component', () => {
  const mockData = [
    { timestamp: '10:00:01', value: 25 },
    { timestamp: '10:00:02', value: 30 },
    { timestamp: '10:00:03', value: 28 },
    { timestamp: '10:00:04', value: 35 },
  ];

  it('renders with data', () => {
    render(<DataStream data={mockData} label="Temperature" />);
    expect(screen.getByText('Temperature')).toBeInTheDocument();
  });

  it('displays last value', () => {
    render(<DataStream data={mockData} label="Temp" />);
    expect(screen.getByText('35.0')).toBeInTheDocument();
  });

  it('renders with aria label', () => {
    render(<DataStream data={mockData} label="Velocity" />);
    expect(screen.getByRole('img', { name: /velocity/i })).toBeInTheDocument();
  });

  it('shows no data message when empty', () => {
    render(<DataStream data={[]} />);
    expect(screen.getByText('No data')).toBeInTheDocument();
  });

  it('displays timestamp', () => {
    render(<DataStream data={mockData} />);
    expect(screen.getByText('10:00:04')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<DataStream data={mockData} className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
