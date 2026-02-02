import React from 'react';
import { render, screen } from '@testing-library/react';
import { StatusPill } from '@/components/ui/StatusPill';
import { describe, it, expect } from 'vitest';

describe('StatusPill Component', () => {
  it('renders label text', () => {
    render(<StatusPill label="Telemetry Online" />);
    expect(screen.getByText('Telemetry Online')).toBeInTheDocument();
  });

  it('applies status styles', () => {
    render(<StatusPill label="Critical" status="error" />);
    const pill = screen.getByText('Critical').parentElement;
    expect(pill?.className).toContain('text-rose-700');
  });
});
