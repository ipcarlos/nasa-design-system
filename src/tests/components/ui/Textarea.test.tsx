import React from 'react';
import { render, screen } from '@testing-library/react';
import { Textarea } from '@/components/ui/Textarea';
import { describe, it, expect } from 'vitest';

describe('Textarea Component', () => {
  it('renders label', () => {
    render(<Textarea label="Description" />);
    expect(screen.getByText('Description')).toBeInTheDocument();
  });
});