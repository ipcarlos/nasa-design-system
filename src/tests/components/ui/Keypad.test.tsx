
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Keypad } from '@/components/ui/Keypad';
import { describe, it, expect, vi } from 'vitest';

describe('Keypad Component', () => {
  it('renders keys', () => {
    render(<Keypad onKeyPress={() => {}} onDelete={() => {}} onSubmit={() => {}} />);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('9')).toBeInTheDocument();
    expect(screen.getByLabelText('Clear')).toBeInTheDocument();
    expect(screen.getByLabelText('Enter')).toBeInTheDocument();
  });

  it('calls handlers correctly', () => {
    const onKeyPress = vi.fn();
    const onDelete = vi.fn();
    const onSubmit = vi.fn();

    render(<Keypad onKeyPress={onKeyPress} onDelete={onDelete} onSubmit={onSubmit} />);

    fireEvent.click(screen.getByText('5'));
    expect(onKeyPress).toHaveBeenCalledWith('5');

    fireEvent.click(screen.getByLabelText('Clear'));
    expect(onDelete).toHaveBeenCalled();

    fireEvent.click(screen.getByLabelText('Enter'));
    expect(onSubmit).toHaveBeenCalled();
  });
});
