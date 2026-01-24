import React from 'react';
import { render, screen } from '@testing-library/react';
import { Tooltip } from '@/components/ui/Tooltip';
import { describe, it, expect } from 'vitest';

describe('Tooltip Component', () => {
  it('renders children', () => {
    render(<Tooltip content="Tip"><span>Hover me</span></Tooltip>);
    expect(screen.getByText('Hover me')).toBeInTheDocument();
  });

  it('renders content', () => {
    render(<Tooltip content="Tip"><span>Hover me</span></Tooltip>);
    expect(screen.getByText('Tip')).toBeInTheDocument();
  });
});