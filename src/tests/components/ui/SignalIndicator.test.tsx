
import React from 'react';
import { render, screen } from '@testing-library/react';
import { SignalIndicator } from '@/components/ui/SignalIndicator';
import { describe, it, expect } from 'vitest';

describe('SignalIndicator Component', () => {
  it('renders correct number of bars (default 4)', () => {
    const { container } = render(<SignalIndicator level={2} />);
    // Main container has child div with flex, inside are the bars
    const barsContainer = container.firstChild?.firstChild; 
    expect(barsContainer?.childNodes.length).toBe(4);
  });

  it('sets aria attributes for accessibility', () => {
    render(<SignalIndicator level={3} max={5} label="Wi-Fi" />);
    const meter = screen.getByRole('meter');
    expect(meter).toHaveAttribute('aria-valuenow', '3');
    expect(meter).toHaveAttribute('aria-valuemax', '5');
    expect(meter).toHaveAttribute('title', 'Wi-Fi');
  });
});
