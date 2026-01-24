import React from 'react';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { describe, it, expect } from 'vitest';

describe('ProgressBar Component', () => {
  it('renders label', () => {
    render(<ProgressBar value={50} label="Progress" />);
    expect(screen.getByText('Progress')).toBeInTheDocument();
  });

  it('shows value percentage', () => {
    render(<ProgressBar value={50} showValue />);
    expect(screen.getByText('50%')).toBeInTheDocument();
  });
});