
import React from 'react';
import { render, screen } from '@testing-library/react';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { describe, it, expect } from 'vitest';

describe('CircularProgress Component', () => {
  it('renders correctly', () => {
    const { container } = render(<CircularProgress value={50} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('displays value text when showValue is true', () => {
    render(<CircularProgress value={75} showValue />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('renders without text by default', () => {
    render(<CircularProgress value={75} />);
    expect(screen.queryByText('75%')).not.toBeInTheDocument();
  });
});
