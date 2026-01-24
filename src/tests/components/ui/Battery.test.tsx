
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Battery } from '@/components/ui/Battery';
import { describe, it, expect } from 'vitest';

describe('Battery Component', () => {
  it('renders correctly', () => {
    const { container } = render(<Battery level={50} />);
    // Check if the fill div exists and has correct width
    const fill = container.querySelector('div[style*="width: 50%"]');
    expect(fill).toBeInTheDocument();
  });

  it('shows charging icon when charging', () => {
    const { container } = render(<Battery level={50} charging />);
    // Zap icon is an SVG
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('displays label when showLabel is true', () => {
    render(<Battery level={75} showLabel />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });
});
