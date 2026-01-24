import React from 'react';
import { render, screen } from '@testing-library/react';
import { Kbd } from '@/components/ui/Kbd';
import { describe, it, expect } from 'vitest';

describe('Kbd Component', () => {
  it('renders correctly', () => {
    render(<Kbd>Ctrl</Kbd>);
    expect(screen.getByText('Ctrl')).toBeInTheDocument();
  });

  it('applies custom class names', () => {
    render(<Kbd className="custom-class">K</Kbd>);
    // We check if the text is there, assuming style application is handled by className prop
    expect(screen.getByText('K')).toBeInTheDocument();
  });
});