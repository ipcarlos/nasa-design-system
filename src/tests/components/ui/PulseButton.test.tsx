
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PulseButton } from '@/components/ui/PulseButton';
import { describe, it, expect, vi } from 'vitest';

describe('PulseButton Component', () => {
  it('renders children', () => {
    render(<PulseButton>Launch</PulseButton>);
    expect(screen.getByText('Launch')).toBeInTheDocument();
  });

  it('handles click', () => {
    const handleClick = vi.fn();
    render(<PulseButton onClick={handleClick}>Click</PulseButton>);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalled();
  });

  it('is disabled when disabled prop is true', () => {
    render(<PulseButton disabled>Disabled</PulseButton>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('applies variant styles', () => {
    const { container } = render(<PulseButton variant="danger">Danger</PulseButton>);
    expect(container.querySelector('button')).toHaveClass('bg-rose-600');
  });

  it('renders icon', () => {
    render(<PulseButton icon={<span data-testid="icon">🚀</span>}>Launch</PulseButton>);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<PulseButton className="test-class">Test</PulseButton>);
    expect(container.querySelector('button')).toHaveClass('test-class');
  });
});
