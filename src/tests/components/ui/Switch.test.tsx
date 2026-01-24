import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from '@/components/ui/Switch';
import { vi, describe, it, expect } from 'vitest';

describe('Switch Component', () => {
  it('renders label', () => {
    render(<Switch checked={false} onChange={() => {}} label="Toggle" />);
    expect(screen.getByText('Toggle')).toBeInTheDocument();
  });

  it('calls onChange when clicked', () => {
    const handleChange = vi.fn();
    render(<Switch checked={false} onChange={handleChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(handleChange).toHaveBeenCalledWith(true);
  });
});