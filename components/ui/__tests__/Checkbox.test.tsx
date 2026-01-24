import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from '../Checkbox';
import { describe, it, expect } from 'vitest';

describe('Checkbox Component', () => {
  it('renders label', () => {
    render(<Checkbox label="Agree" />);
    expect(screen.getByText('Agree')).toBeInTheDocument();
  });
});