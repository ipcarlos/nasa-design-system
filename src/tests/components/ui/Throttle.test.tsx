
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Throttle } from '@/components/ui/Throttle';
import { describe, it, expect, vi } from 'vitest';

describe('Throttle Component', () => {
  it('renders with label', () => {
    render(<Throttle value={50} onChange={() => {}} label="Thrust" />);
    expect(screen.getByText('Thrust')).toBeInTheDocument();
  });

  it('calls onChange when clicked', () => {
    const handleChange = vi.fn();
    const { container } = render(<Throttle value={0} onChange={handleChange} />);
    
    // Simulate click on the track container
    const track = container.firstChild?.firstChild as HTMLElement;
    fireEvent.mouseDown(track, { clientY: 100 }); // Mock coordinate
    
    expect(handleChange).toHaveBeenCalled();
  });
});
