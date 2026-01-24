import React from 'react';
import { render, screen } from '@testing-library/react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';

describe('Breadcrumb Component', () => {
  it('renders items', () => {
    render(
      <MemoryRouter>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Current' }]} />
      </MemoryRouter>
    );
    expect(screen.getByText('Current')).toBeInTheDocument();
  });
});