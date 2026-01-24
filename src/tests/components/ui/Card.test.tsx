import React from 'react';
import { render, screen } from '@testing-library/react';
import { Card } from '@/components/ui/Card';
import { describe, it, expect } from 'vitest';

describe('Card Component', () => {
  it('renders content', () => {
    render(<Card>Card Content</Card>);
    expect(screen.getByText('Card Content')).toBeInTheDocument();
  });

  it('renders title and subtitle', () => {
    render(<Card title="Title" subtitle="Subtitle">Content</Card>);
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
  });

  it('renders action', () => {
    render(<Card action={<button>Action</button>}>Content</Card>);
    expect(screen.getByText('Action')).toBeInTheDocument();
  });
});