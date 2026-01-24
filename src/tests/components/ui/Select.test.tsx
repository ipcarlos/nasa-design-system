import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Select } from '@/components/ui/Select';
import { describe, it, expect } from 'vitest';

describe('Select Component', () => {
  const options = [{ value: '1', label: 'One' }, { value: '2', label: 'Two' }];

  it('renders label', () => {
    render(<Select label="Choose" options={options} />);
    expect(screen.getByText('Choose')).toBeInTheDocument();
  });

  it('renders options', () => {
    render(<Select options={options} />);
    expect(screen.getByText('One')).toBeInTheDocument();
    expect(screen.getByText('Two')).toBeInTheDocument();
  });
});