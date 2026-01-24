
import React from 'react';
import { render, screen } from '@testing-library/react';
import { DockingPort } from '@/components/ui/DockingPort';
import { describe, it, expect } from 'vitest';

describe('DockingPort Component', () => {
  it('renders with default props', () => {
    render(<DockingPort />);
    expect(screen.getByRole('img', { name: /docking port/i })).toBeInTheDocument();
  });

  it('renders approaching status', () => {
    render(<DockingPort status="approaching" />);
    expect(screen.getByText('APPROACHING')).toBeInTheDocument();
  });

  it('renders aligned status', () => {
    render(<DockingPort status="aligned" />);
    expect(screen.getByText('ALIGNED')).toBeInTheDocument();
  });

  it('renders docked status', () => {
    render(<DockingPort status="docked" />);
    expect(screen.getByText('DOCKED')).toBeInTheDocument();
  });

  it('renders error status', () => {
    render(<DockingPort status="error" />);
    expect(screen.getByText('ERROR')).toBeInTheDocument();
  });

  it('displays distance', () => {
    render(<DockingPort distance={75} />);
    expect(screen.getByText('75m')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<DockingPort className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
