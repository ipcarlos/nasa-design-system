import React from 'react';
import { render, screen } from '@testing-library/react';
import { InlineStat } from '@/components/ui/InlineStat';
import { describe, it, expect } from 'vitest';

describe('InlineStat Component', () => {
  it('renders label and value', () => {
    render(<InlineStat label="Orbit" value="Stable" />);
    expect(screen.getByText('Orbit')).toBeInTheDocument();
    expect(screen.getByText('Stable')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(
      <InlineStat
        label="Latency"
        value="42ms"
        description="Deep space network"
      />
    );
    expect(screen.getByText('Deep space network')).toBeInTheDocument();
  });
});
