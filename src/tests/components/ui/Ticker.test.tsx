
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Ticker } from '@/components/ui/Ticker';
import { describe, it, expect } from 'vitest';

describe('Ticker Component', () => {
  it('renders messages', () => {
    render(<Ticker messages={['Alert 1', 'Alert 2']} />);
    // Note: Ticker duplicates messages for seamless looping
    expect(screen.getAllByText('Alert 1').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Alert 2').length).toBeGreaterThan(0);
  });
});
