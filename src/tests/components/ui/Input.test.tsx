import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '@/components/ui/Input';
import { User } from 'lucide-react';
import { describe, it, expect } from 'vitest';

describe('Input Component', () => {
  it('renders with label', () => {
    render(<Input label="Username" placeholder="Enter name" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter name')).toBeInTheDocument();
  });

  it('renders error message when error prop is provided', () => {
    render(<Input label="Email" error="Invalid email address" />);
    expect(screen.getByText('Invalid email address')).toBeInTheDocument();
    // Check if input has error styling class
    const input = screen.getByRole('textbox');
    expect(input.className).toContain('border-rose-500');
  });

  it('allows text input', () => {
    render(<Input placeholder="Type here" />);
    const input = screen.getByPlaceholderText('Type here') as HTMLInputElement;
    
    fireEvent.change(input, { target: { value: 'Hello World' } });
    expect(input.value).toBe('Hello World');
  });

  it('renders icon when provided', () => {
    render(<Input icon={<User data-testid="icon" />} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });
});