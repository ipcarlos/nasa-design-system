import React from 'react';
import { render, screen } from '@testing-library/react';
import { Badge } from '@/components/ui/Badge';
import { describe, it, expect } from 'vitest';

describe('Badge Component', () => {
  it('renders content', () => {
    render(<Badge>Badge Content</Badge>);
    expect(screen.getByText('Badge Content')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    render(<Badge variant="error">Error Badge</Badge>);
    const badge = screen.getByText('Error Badge').closest('span');
    expect(badge?.className).toContain('text-rose-700');
  });
});