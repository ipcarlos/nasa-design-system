
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { HexGrid } from '@/components/ui/HexGrid';
import { describe, it, expect, vi } from 'vitest';

describe('HexGrid Component', () => {
  const mockCells = [
    { id: '1', status: 'active' as const, label: 'A1' },
    { id: '2', status: 'inactive' as const, label: 'A2' },
    { id: '3', status: 'warning' as const, label: 'A3' },
    { id: '4', status: 'error' as const, label: 'A4' },
  ];

  it('renders cells', () => {
    render(<HexGrid cells={mockCells} />);
    expect(screen.getByText('A1')).toBeInTheDocument();
    expect(screen.getByText('A2')).toBeInTheDocument();
  });

  it('renders with aria label', () => {
    render(<HexGrid cells={mockCells} />);
    expect(screen.getByRole('img', { name: /hexagonal grid/i })).toBeInTheDocument();
  });

  it('handles cell click', () => {
    const handleClick = vi.fn();
    render(<HexGrid cells={mockCells} onCellClick={handleClick} />);
    
    const cell = screen.getByText('A1');
    fireEvent.click(cell.closest('g')!);
    expect(handleClick).toHaveBeenCalledWith(mockCells[0]);
  });

  it('applies custom className', () => {
    const { container } = render(<HexGrid cells={mockCells} className="test-class" />);
    expect(container.querySelector('svg')).toHaveClass('test-class');
  });
});
