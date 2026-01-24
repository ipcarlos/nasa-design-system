import React from 'react';
import { render, screen } from '@testing-library/react';
import { FormField } from '@/components/ui/FormField';
import { describe, it, expect } from 'vitest';

describe('FormField Component', () => {
  it('renders with label', () => {
    render(
      <FormField label="Username">
        <input type="text" />
      </FormField>
    );
    expect(screen.getByText('Username')).toBeInTheDocument();
  });

  it('renders with description', () => {
    render(
      <FormField label="Email" description="We'll never share your email.">
        <input type="email" />
      </FormField>
    );
    expect(screen.getByText("We'll never share your email.")).toBeInTheDocument();
  });

  it('shows required indicator', () => {
    render(
      <FormField label="Password" required>
        <input type="password" />
      </FormField>
    );
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('shows optional indicator', () => {
    render(
      <FormField label="Nickname" optional>
        <input type="text" />
      </FormField>
    );
    expect(screen.getByText('(optional)')).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(
      <FormField label="Email" error="Invalid email address">
        <input type="email" />
      </FormField>
    );
    expect(screen.getByText('Invalid email address')).toBeInTheDocument();
  });

  it('shows hint when no error', () => {
    render(
      <FormField label="Password" hint="Must be at least 8 characters">
        <input type="password" />
      </FormField>
    );
    expect(screen.getByText('Must be at least 8 characters')).toBeInTheDocument();
  });

  it('hides hint when error is present', () => {
    render(
      <FormField label="Password" hint="Must be at least 8 characters" error="Too short">
        <input type="password" />
      </FormField>
    );
    expect(screen.queryByText('Must be at least 8 characters')).not.toBeInTheDocument();
    expect(screen.getByText('Too short')).toBeInTheDocument();
  });

  it('shows character counter', () => {
    render(
      <FormField label="Bio" maxLength={100} currentLength={45}>
        <textarea />
      </FormField>
    );
    expect(screen.getByText('45/100')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <FormField label="Test">
        <input data-testid="child-input" type="text" />
      </FormField>
    );
    expect(screen.getByTestId('child-input')).toBeInTheDocument();
  });
});
