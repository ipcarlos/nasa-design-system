
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Knob } from '@/components/ui/Knob';
import { describe, it, expect, vi } from 'vitest';

describe('Knob Component', () => {
  it('renders with label', () => {
    render(<Knob value={0} onChange={() => {}} label="Volume" />);
    expect(screen.getByText('Volume')).toBeInTheDocument();
  });

  it('triggers onChange when dragged', () => {
    const handleChange = vi.fn();
    const { container } = render(<Knob value={0} onChange={handleChange} />);
    
    // Simulate drag interaction
    const knob = container.firstChild?.firstChild as HTMLElement;
    fireEvent.mouseDown(knob, { clientY: 100 });
    fireEvent.mouseMove(window, { clientY: 50 }); // Move up (decrease Y) should increase value
    fireEvent.mouseUp(window);

    expect(handleChange).toHaveBeenCalled();
  });
});
