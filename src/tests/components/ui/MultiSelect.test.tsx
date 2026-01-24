import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MultiSelect } from '@/components/ui/MultiSelect';
import { describe, it, expect, vi } from 'vitest';

const options = [
  { value: 'mercury', label: 'Mercury' },
  { value: 'venus', label: 'Venus' },
  { value: 'earth', label: 'Earth' },
  { value: 'mars', label: 'Mars' },
];

describe('MultiSelect Component', () => {
  it('renders correctly with placeholder', () => {
    render(<MultiSelect options={options} value={[]} onChange={() => {}} placeholder="Choose planets" />);
    expect(screen.getByText('Choose planets')).toBeInTheDocument();
  });

  it('renders selected values as tags', () => {
    render(<MultiSelect options={options} value={['earth', 'mars']} onChange={() => {}} />);
    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.getByText('Mars')).toBeInTheDocument();
    expect(screen.queryByText('Venus')).not.toBeInTheDocument();
  });

  it('opens dropdown and shows options on click', () => {
    render(<MultiSelect options={options} value={[]} onChange={() => {}} />);
    
    // Dropdown closed initially
    expect(screen.queryByPlaceholderText('Search options...')).not.toBeInTheDocument();

    // Click to open
    fireEvent.click(screen.getByText('Select options...'));
    expect(screen.getByPlaceholderText('Search options...')).toBeInTheDocument();
    expect(screen.getByText('Mercury')).toBeInTheDocument();
  });

  it('filters options when searching', () => {
    render(<MultiSelect options={options} value={[]} onChange={() => {}} />);
    
    fireEvent.click(screen.getByText('Select options...'));
    const searchInput = screen.getByPlaceholderText('Search options...');
    
    fireEvent.change(searchInput, { target: { value: 'Mar' } });
    
    expect(screen.getByText('Mars')).toBeInTheDocument();
    expect(screen.queryByText('Venus')).not.toBeInTheDocument();
  });

  it('calls onChange when toggling an option', () => {
    const handleChange = vi.fn();
    render(<MultiSelect options={options} value={[]} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Select options...'));
    fireEvent.click(screen.getByText('Venus'));
    
    expect(handleChange).toHaveBeenCalledWith(['venus']);
  });

  it('calls Select All and Deselect All', () => {
    const handleChange = vi.fn();
    render(<MultiSelect options={options} value={['earth']} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Earth')); // Open dropdown
    
    // Select All
    fireEvent.click(screen.getByText('Select All'));
    // Should call with all values combined
    // Note: implementation details might vary on order, but checks length usually
    expect(handleChange).toHaveBeenCalledWith(expect.arrayContaining(['mercury', 'venus', 'earth', 'mars']));

    // Clear All
    fireEvent.click(screen.getByText('Deselect All'));
    expect(handleChange).toHaveBeenCalledWith([]);
  });
});