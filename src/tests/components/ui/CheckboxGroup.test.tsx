import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CheckboxGroup } from '@/components/ui/CheckboxGroup';
import { describe, it, expect, vi } from 'vitest';

describe('CheckboxGroup Component', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  it('renders with label', () => {
    render(<CheckboxGroup name="test" label="Select Options" options={options} />);
    expect(screen.getByText('Select Options')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(<CheckboxGroup name="test" options={options} />);
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('calls onChange when option is toggled', () => {
    const handleChange = vi.fn();
    render(<CheckboxGroup name="test" options={options} value={[]} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 2'));
    expect(handleChange).toHaveBeenCalledWith(['option2']);
  });

  it('adds to existing selection', () => {
    const handleChange = vi.fn();
    render(<CheckboxGroup name="test" options={options} value={['option1']} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 2'));
    expect(handleChange).toHaveBeenCalledWith(['option1', 'option2']);
  });

  it('removes from selection when already selected', () => {
    const handleChange = vi.fn();
    render(<CheckboxGroup name="test" options={options} value={['option1', 'option2']} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 1'));
    expect(handleChange).toHaveBeenCalledWith(['option2']);
  });

  it('shows selected state', () => {
    render(<CheckboxGroup name="test" options={options} value={['option1', 'option3']} />);
    
    const checkbox1 = screen.getByRole('checkbox', { name: 'Option 1' });
    const checkbox2 = screen.getByRole('checkbox', { name: 'Option 2' });
    const checkbox3 = screen.getByRole('checkbox', { name: 'Option 3' });
    
    expect(checkbox1).toBeChecked();
    expect(checkbox2).not.toBeChecked();
    expect(checkbox3).toBeChecked();
  });

  it('renders option descriptions', () => {
    const optionsWithDesc = [
      { value: 'opt1', label: 'Option 1', description: 'First option description' },
    ];
    render(<CheckboxGroup name="test" options={optionsWithDesc} />);
    expect(screen.getByText('First option description')).toBeInTheDocument();
  });

  it('disables specific options', () => {
    const optionsWithDisabled = [
      { value: 'opt1', label: 'Option 1' },
      { value: 'opt2', label: 'Option 2', disabled: true },
    ];
    render(<CheckboxGroup name="test" options={optionsWithDisabled} />);
    
    const disabledCheckbox = screen.getByRole('checkbox', { name: 'Option 2' });
    expect(disabledCheckbox).toBeDisabled();
  });

  it('renders select all option', () => {
    render(<CheckboxGroup name="test" options={options} selectAll value={[]} />);
    expect(screen.getByText('Select All')).toBeInTheDocument();
  });

  it('selects all when select all is clicked', () => {
    const handleChange = vi.fn();
    render(<CheckboxGroup name="test" options={options} selectAll value={[]} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Select All'));
    expect(handleChange).toHaveBeenCalledWith(['option1', 'option2', 'option3']);
  });

  it('deselects all when all are selected and select all is clicked', () => {
    const handleChange = vi.fn();
    render(<CheckboxGroup name="test" options={options} selectAll value={['option1', 'option2', 'option3']} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Select All'));
    expect(handleChange).toHaveBeenCalledWith([]);
  });

  it('renders cards variant', () => {
    render(<CheckboxGroup name="test" options={options} variant="cards" />);
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBe(3);
  });

  it('shows error message', () => {
    render(<CheckboxGroup name="test" options={options} error="Please select at least one option" />);
    expect(screen.getByText('Please select at least one option')).toBeInTheDocument();
  });
});
