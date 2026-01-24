
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Chip } from '@/components/ui/Chip';
import { describe, it, expect, vi } from 'vitest';

describe('Chip Component', () => {
  it('renders label', () => {
    render(<Chip label="Filter" />);
    expect(screen.getByText('Filter')).toBeInTheDocument();
  });

  it('calls onClick', () => {
    const handleClick = vi.fn();
    render(<Chip label="Click" onClick={handleClick} />);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalled();
  });

  it('applies active styles', () => {
    render(<Chip label="Active" isActive />);
    const chip = screen.getByText('Active');
    expect(chip.className).toContain('bg-indigo-600');
  });
});
