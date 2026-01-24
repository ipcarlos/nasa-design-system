import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { NumberInput } from '@/components/ui/NumberInput';
import { describe, it, expect, vi } from 'vitest';

describe('NumberInput Component', () => {
  it('renders with label', () => {
    render(<NumberInput label="Quantity" />);
    expect(screen.getByText('Quantity')).toBeInTheDocument();
  });

  it('renders with default value', () => {
    render(<NumberInput defaultValue={5} />);
    const input = screen.getByRole('spinbutton') as HTMLInputElement;
    expect(input.value).toBe('5');
  });

  it('increments value when increment button is clicked', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={5} onChange={handleChange} />);
    
    const incrementButton = screen.getByRole('button', { name: /increase/i });
    fireEvent.click(incrementButton);
    
    expect(handleChange).toHaveBeenCalledWith(6);
  });

  it('decrements value when decrement button is clicked', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={5} onChange={handleChange} />);
    
    const decrementButton = screen.getByRole('button', { name: /decrease/i });
    fireEvent.click(decrementButton);
    
    expect(handleChange).toHaveBeenCalledWith(4);
  });

  it('respects min value', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={0} min={0} onChange={handleChange} />);
    
    const decrementButton = screen.getByRole('button', { name: /decrease/i });
    fireEvent.click(decrementButton);
    
    // Should not call onChange since value is already at min
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('respects max value', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={10} max={10} onChange={handleChange} />);
    
    const incrementButton = screen.getByRole('button', { name: /increase/i });
    fireEvent.click(incrementButton);
    
    // Should not call onChange since value is already at max
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('uses custom step', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={0} step={5} onChange={handleChange} />);
    
    const incrementButton = screen.getByRole('button', { name: /increase/i });
    fireEvent.click(incrementButton);
    
    expect(handleChange).toHaveBeenCalledWith(5);
  });

  it('renders stepper variant', () => {
    render(<NumberInput variant="stepper" defaultValue={5} />);
    
    // Stepper variant should have separate decrement and increment buttons
    expect(screen.getByRole('button', { name: /decrease/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /increase/i })).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<NumberInput error="Invalid number" />);
    expect(screen.getByText('Invalid number')).toBeInTheDocument();
  });

  it('hides controls when hideControls is true', () => {
    render(<NumberInput hideControls defaultValue={5} />);
    
    expect(screen.queryByRole('button', { name: /increase/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /decrease/i })).not.toBeInTheDocument();
  });

  it('increments on ArrowUp keydown', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={5} onChange={handleChange} />);
    
    const input = screen.getByRole('spinbutton');
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    
    expect(handleChange).toHaveBeenCalledWith(6);
  });

  it('decrements on ArrowDown keydown', () => {
    const handleChange = vi.fn();
    render(<NumberInput defaultValue={5} onChange={handleChange} />);
    
    const input = screen.getByRole('spinbutton');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    
    expect(handleChange).toHaveBeenCalledWith(4);
  });
});
