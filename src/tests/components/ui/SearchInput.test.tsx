import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchInput } from '@/components/ui/SearchInput';
import { describe, it, expect, vi } from 'vitest';

describe('SearchInput Component', () => {
  it('renders with label', () => {
    render(<SearchInput label="Search" placeholder="Search..." />);
    expect(screen.getByText('Search')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
  });

  it('renders search icon', () => {
    render(<SearchInput placeholder="Search..." />);
    // Search icon should be present (rendered as SVG)
    const container = screen.getByPlaceholderText('Search...').parentElement;
    expect(container?.querySelector('svg')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const handleChange = vi.fn();
    render(<SearchInput onChange={handleChange} placeholder="Search..." />);
    
    const input = screen.getByPlaceholderText('Search...');
    fireEvent.change(input, { target: { value: 'test' } });
    
    expect(handleChange).toHaveBeenCalledWith('test');
  });

  it('calls onSearch when pressing Enter', () => {
    const handleSearch = vi.fn();
    render(<SearchInput onSearch={handleSearch} defaultValue="query" />);
    
    const input = screen.getByRole('searchbox');
    fireEvent.keyDown(input, { key: 'Enter' });
    
    expect(handleSearch).toHaveBeenCalledWith('query');
  });

  it('shows clear button when there is a value', () => {
    render(<SearchInput defaultValue="test" />);
    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
  });

  it('clears value when clear button is clicked', () => {
    const handleChange = vi.fn();
    render(<SearchInput defaultValue="test" onChange={handleChange} />);
    
    const clearButton = screen.getByRole('button', { name: /clear/i });
    fireEvent.click(clearButton);
    
    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('shows loading spinner when loading', () => {
    render(<SearchInput loading placeholder="Search..." />);
    // Loader should be present and animated
    const container = screen.getByPlaceholderText('Search...').parentElement;
    const loader = container?.querySelector('.animate-spin');
    expect(loader).toBeInTheDocument();
  });

  it('applies different variants', () => {
    const { rerender } = render(<SearchInput variant="default" placeholder="Search..." />);
    let container = screen.getByPlaceholderText('Search...').parentElement;
    expect(container).toHaveClass('rounded-lg');

    rerender(<SearchInput variant="pill" placeholder="Search..." />);
    container = screen.getByPlaceholderText('Search...').parentElement;
    expect(container).toHaveClass('rounded-full');
  });

  it('applies different sizes', () => {
    const { rerender } = render(<SearchInput size="sm" placeholder="Search..." />);
    let input = screen.getByPlaceholderText('Search...');
    expect(input).toHaveClass('text-sm');

    rerender(<SearchInput size="lg" placeholder="Search..." />);
    input = screen.getByPlaceholderText('Search...');
    expect(input).toHaveClass('text-lg');
  });
});
