import React from 'react';
import { render, screen } from '@testing-library/react';
import { Radio } from '@/components/ui/Radio';
import { describe, it, expect } from 'vitest';

describe('Radio Component', () => {
  it('renders label', () => {
    render(<Radio label="Option 1" />);
    expect(screen.getByText('Option 1')).toBeInTheDocument();
  });
});