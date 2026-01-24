import React from 'react';
import { render, screen } from '@testing-library/react';
import { PersonCard } from '@/components/ui/PersonCard';
import { describe, it, expect } from 'vitest';

describe('PersonCard Component', () => {
  it('renders name and role', () => {
    render(<PersonCard name="John Doe" role="Commander" />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Commander')).toBeInTheDocument();
  });

  it('renders mission badge if provided', () => {
    render(<PersonCard name="Jane Doe" role="Pilot" mission="Apollo 18" />);
    expect(screen.getByText('Apollo 18')).toBeInTheDocument();
  });

  it('renders stats correctly', () => {
    const stats = [
      { label: 'Flights', value: '4' },
      { label: 'Hours', value: '240' }
    ];
    render(<PersonCard name="Test" role="Test" stats={stats} />);
    expect(screen.getByText('Flights')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('Hours')).toBeInTheDocument();
    expect(screen.getByText('240')).toBeInTheDocument();
  });
});