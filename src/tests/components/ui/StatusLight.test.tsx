
import React from 'react';
import { render, screen } from '@testing-library/react';
import { StatusLight } from '@/components/ui/StatusLight';
import { describe, it, expect } from 'vitest';

describe('StatusLight Component', () => {
  it('renders green status', () => {
    render(<StatusLight status="green" />);
    expect(screen.getByRole('status', { name: /green/i })).toBeInTheDocument();
  });

  it('renders yellow status', () => {
    render(<StatusLight status="yellow" />);
    expect(screen.getByRole('status', { name: /yellow/i })).toBeInTheDocument();
  });

  it('renders red status', () => {
    render(<StatusLight status="red" />);
    expect(screen.getByRole('status', { name: /red/i })).toBeInTheDocument();
  });

  it('renders off status', () => {
    render(<StatusLight status="off" />);
    expect(screen.getByRole('status', { name: /off/i })).toBeInTheDocument();
  });

  it('renders label', () => {
    render(<StatusLight status="green" label="Power" />);
    expect(screen.getByText('Power')).toBeInTheDocument();
  });

  it('renders all lights when showAllLights is true', () => {
    const { container } = render(<StatusLight status="green" showAllLights={true} />);
    const lights = container.querySelectorAll('[class*="rounded-full"]');
    expect(lights.length).toBe(3);
  });

  it('renders single light when showAllLights is false', () => {
    const { container } = render(<StatusLight status="green" showAllLights={false} />);
    const lights = container.querySelectorAll('[class*="rounded-full"]');
    expect(lights.length).toBe(1);
  });

  it('applies custom className', () => {
    const { container } = render(<StatusLight status="green" className="test-class" />);
    expect(container.firstChild).toHaveClass('test-class');
  });
});
