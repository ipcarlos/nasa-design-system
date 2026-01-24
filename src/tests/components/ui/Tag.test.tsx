import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tag } from '@/components/ui/Tag';
import { vi, describe, it, expect } from 'vitest';

describe('Tag Component', () => {
  it('renders label', () => {
    render(<Tag label="React" />);
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Tag label="Clickable" onClick={handleClick} />);
    
    fireEvent.click(screen.getByText('Clickable'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders remove button when onRemove provided', () => {
    render(<Tag label="Removable" onRemove={() => {}} />);
    expect(screen.getByRole('button', { name: /remove removable/i })).toBeInTheDocument();
  });

  it('calls onRemove when remove button clicked', () => {
    const handleRemove = vi.fn();
    render(<Tag label="Removable" onRemove={handleRemove} />);
    
    const removeBtn = screen.getByRole('button', { name: /remove removable/i });
    fireEvent.click(removeBtn);
    expect(handleRemove).toHaveBeenCalledTimes(1);
  });
});