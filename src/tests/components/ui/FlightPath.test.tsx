
import React from 'react';
import { render, screen } from '@testing-library/react';
import { FlightPath } from '@/components/ui/FlightPath';
import { describe, it, expect } from 'vitest';

describe('FlightPath Component', () => {
  const mockWaypoints = [
    { x: 10, y: 50, label: 'Start', status: 'completed' as const },
    { x: 50, y: 30, label: 'Mid', status: 'current' as const },
    { x: 90, y: 70, label: 'End', status: 'pending' as const },
  ];

  it('renders waypoints', () => {
    render(<FlightPath waypoints={mockWaypoints} />);
    expect(screen.getByText('Start')).toBeInTheDocument();
    expect(screen.getByText('Mid')).toBeInTheDocument();
    expect(screen.getByText('End')).toBeInTheDocument();
  });

  it('renders with aria label', () => {
    render(<FlightPath waypoints={mockWaypoints} />);
    expect(screen.getByRole('img', { name: /flight path/i })).toBeInTheDocument();
  });

  it('hides labels when showLabels is false', () => {
    render(<FlightPath waypoints={mockWaypoints} showLabels={false} />);
    expect(screen.queryByText('Start')).not.toBeInTheDocument();
  });

  it('returns null with less than 2 waypoints', () => {
    const { container } = render(<FlightPath waypoints={[{ x: 10, y: 10 }]} />);
    expect(container.firstChild).toBeNull();
  });

  it('applies custom className', () => {
    const { container } = render(<FlightPath waypoints={mockWaypoints} className="test-class" />);
    expect(container.querySelector('svg')).toHaveClass('test-class');
  });
});
