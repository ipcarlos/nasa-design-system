import React from 'react';
import { render, screen } from '@testing-library/react';
import { Timeline } from '@/components/ui/Timeline';
import { describe, it, expect } from 'vitest';

const mockItems = [
  { id: '1', date: '2023-10-01', title: 'Event 1', description: 'Description 1' },
  { id: '2', date: '2023-10-02', title: 'Event 2' },
];

describe('Timeline Component', () => {
  it('renders all items', () => {
    render(<Timeline items={mockItems} />);
    expect(screen.getByText('Event 1')).toBeInTheDocument();
    expect(screen.getByText('Event 2')).toBeInTheDocument();
  });

  it('renders descriptions when present', () => {
    render(<Timeline items={mockItems} />);
    expect(screen.getByText('Description 1')).toBeInTheDocument();
  });

  it('renders dates', () => {
    render(<Timeline items={mockItems} />);
    expect(screen.getByText('2023-10-01')).toBeInTheDocument();
  });
});