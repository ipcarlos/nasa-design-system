import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Slider } from '@/components/ui/Slider';
import { vi, describe, it, expect } from 'vitest';

describe('Slider Component', () => {
  it('renders label with value', () => {
    render(<Slider value={50} label="Volume" />);
    expect(screen.getByText('Volume')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
  });

  it('calls onChange', () => {
    const handleChange = vi.fn();
    render(<Slider value={50} onChange={handleChange} />);
    const slider = screen.getByRole('slider'); // Implicit role for input type=range? Actually explicit role not always set by browser default for range.
    // Testing library query by role slider might fail if not explicitly set, but input[type=range] is usually slider.
    // Let's use getByDisplayValue or container query.
    // Better:
    const input = screen.getByDisplayValue('50');
    fireEvent.change(input, { target: { value: '75' } });
    expect(handleChange).toHaveBeenCalled();
  });
});