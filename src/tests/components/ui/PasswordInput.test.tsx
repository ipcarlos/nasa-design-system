import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { describe, it, expect, vi } from 'vitest';

describe('PasswordInput Component', () => {
  it('renders with label', () => {
    render(<PasswordInput label="Password" placeholder="Enter password" />);
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter password')).toBeInTheDocument();
  });

  it('renders as password type by default', () => {
    render(<PasswordInput placeholder="Enter password" />);
    const input = screen.getByPlaceholderText('Enter password');
    expect(input).toHaveAttribute('type', 'password');
  });

  it('toggles password visibility', () => {
    render(<PasswordInput placeholder="Enter password" />);
    const input = screen.getByPlaceholderText('Enter password');
    const toggleButton = screen.getByRole('button', { name: /show password/i });
    
    // Initially hidden
    expect(input).toHaveAttribute('type', 'password');
    
    // Click to show
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute('type', 'text');
    
    // Click to hide again
    const hideButton = screen.getByRole('button', { name: /hide password/i });
    fireEvent.click(hideButton);
    expect(input).toHaveAttribute('type', 'password');
  });

  it('shows error message', () => {
    render(<PasswordInput error="Password is required" />);
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });

  it('shows password strength indicator when showStrength is true', () => {
    render(<PasswordInput showStrength defaultValue="test" />);
    // Should show strength bar and rules
    expect(screen.getByText('Weak')).toBeInTheDocument();
  });

  it('updates strength as password gets stronger', () => {
    // Render with a weak password
    const { unmount } = render(<PasswordInput showStrength defaultValue="a" />);
    expect(screen.getByText('Weak')).toBeInTheDocument();
    unmount();

    // Render again with a strong password
    render(<PasswordInput showStrength defaultValue="Abcdefgh1!" />);
    // Should be strong with uppercase, lowercase, number, special char and length
    expect(screen.getByText('Strong')).toBeInTheDocument();
  });

  it('shows strength rules checklist', () => {
    render(<PasswordInput showStrength defaultValue="Test123!" />);
    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/one uppercase letter/i)).toBeInTheDocument();
    expect(screen.getByText(/one lowercase letter/i)).toBeInTheDocument();
    expect(screen.getByText(/one number/i)).toBeInTheDocument();
    expect(screen.getByText(/one special character/i)).toBeInTheDocument();
  });

  it('allows text input', () => {
    const handleChange = vi.fn();
    render(<PasswordInput onChange={handleChange} placeholder="Enter password" />);
    
    const input = screen.getByPlaceholderText('Enter password');
    fireEvent.change(input, { target: { value: 'mypassword' } });
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('renders lock icon', () => {
    render(<PasswordInput placeholder="Enter password" />);
    const container = screen.getByPlaceholderText('Enter password').parentElement;
    expect(container?.querySelector('svg')).toBeInTheDocument();
  });
});
