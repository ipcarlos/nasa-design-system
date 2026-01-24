
import React from 'react';
import { render, screen } from '@testing-library/react';
import { LCDScreen } from '@/components/ui/LCDScreen';
import { describe, it, expect } from 'vitest';

describe('LCDScreen Component', () => {
  it('renders text', () => {
    render(<LCDScreen text="12345" />);
    expect(screen.getByText('12345')).toBeInTheDocument();
  });

  it('renders label', () => {
    render(<LCDScreen text="0" label="Velocity" />);
    expect(screen.getByText('Velocity')).toBeInTheDocument();
  });
});
