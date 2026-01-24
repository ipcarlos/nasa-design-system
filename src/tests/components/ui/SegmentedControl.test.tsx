
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { describe, it, expect, vi } from 'vitest';

const options = [
  { value: 'view', label: 'View' },
  { value: 'edit', label: 'Edit' },
];

describe('SegmentedControl Component', () => {
  it('renders all options', () => {
    render(<SegmentedControl options={options} value="view" onChange={() => {}} />);
    expect(screen.getByText('View')).toBeInTheDocument();
    expect(screen.getByText('Edit')).toBeInTheDocument();
  });

  it('calls onChange with selected value', () => {
    const handleChange = vi.fn();
    render(<SegmentedControl options={options} value="view" onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Edit'));
    expect(handleChange).toHaveBeenCalledWith('edit');
  });

  it('applies active styling', () => {
    render(<SegmentedControl options={options} value="edit" onChange={() => {}} />);
    // Active item typically has shadow or white bg class
    const editBtn = screen.getByText('Edit');
    expect(editBtn.className).toContain('shadow-sm');
  });
});
