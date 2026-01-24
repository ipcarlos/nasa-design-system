import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { InputGroup } from '@/components/ui/InputGroup';
import { describe, it, expect } from 'vitest';

describe('InputGroup Component', () => {
  it('renders with label', () => {
    render(<InputGroup label="Username" placeholder="Enter name" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter name')).toBeInTheDocument();
  });

  it('renders with prefix', () => {
    render(<InputGroup prefix="$" placeholder="Amount" />);
    expect(screen.getByText('$')).toBeInTheDocument();
  });

  it('renders with suffix', () => {
    render(<InputGroup suffix=".00" placeholder="Price" />);
    expect(screen.getByText('.00')).toBeInTheDocument();
  });

  it('renders with both prefix and suffix', () => {
    render(<InputGroup prefix="https://" suffix=".com" placeholder="website" />);
    expect(screen.getByText('https://')).toBeInTheDocument();
    expect(screen.getByText('.com')).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<InputGroup error="Invalid input" />);
    expect(screen.getByText('Invalid input')).toBeInTheDocument();
  });

  it('applies different variants', () => {
    const { rerender, container } = render(<InputGroup variant="default" data-testid="input" />);
    // Default variant should have rounded corners
    expect(container.querySelector('.rounded-lg')).toBeInTheDocument();

    rerender(<InputGroup variant="filled" data-testid="input" />);
    // Filled variant should also have rounded corners
    expect(container.querySelector('.rounded-lg')).toBeInTheDocument();

    rerender(<InputGroup variant="flushed" data-testid="input" />);
    // Flushed variant should have no rounded corners (border-b only)
    expect(container.querySelector('.rounded-none')).toBeInTheDocument();
  });

  it('allows text input', () => {
    render(<InputGroup placeholder="Type here" />);
    const input = screen.getByPlaceholderText('Type here') as HTMLInputElement;
    
    fireEvent.change(input, { target: { value: 'Hello World' } });
    expect(input.value).toBe('Hello World');
  });
});
