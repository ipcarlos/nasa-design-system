import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { describe, it, expect, vi } from 'vitest';

describe('RadioGroup Component', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  it('renders with label', () => {
    render(<RadioGroup name="test" label="Select Option" options={options} />);
    expect(screen.getByText('Select Option')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(<RadioGroup name="test" options={options} />);
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('calls onChange when option is selected', () => {
    const handleChange = vi.fn();
    render(<RadioGroup name="test" options={options} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 2'));
    expect(handleChange).toHaveBeenCalledWith('option2');
  });

  it('shows selected state', () => {
    render(<RadioGroup name="test" options={options} value="option1" />);
    const radio = screen.getByRole('radio', { name: 'Option 1' });
    expect(radio).toBeChecked();
  });

  it('renders option descriptions', () => {
    const optionsWithDesc = [
      { value: 'opt1', label: 'Option 1', description: 'First option description' },
    ];
    render(<RadioGroup name="test" options={optionsWithDesc} />);
    expect(screen.getByText('First option description')).toBeInTheDocument();
  });

  it('disables specific options', () => {
    const optionsWithDisabled = [
      { value: 'opt1', label: 'Option 1' },
      { value: 'opt2', label: 'Option 2', disabled: true },
    ];
    render(<RadioGroup name="test" options={optionsWithDisabled} />);
    
    const disabledRadio = screen.getByRole('radio', { name: 'Option 2' });
    expect(disabledRadio).toBeDisabled();
  });

  it('renders cards variant', () => {
    render(<RadioGroup name="test" options={options} variant="cards" />);
    // Cards variant should have different structure with border styling
    const labels = screen.getAllByRole('radio');
    expect(labels.length).toBe(3);
  });

  it('renders buttons variant', () => {
    render(<RadioGroup name="test" options={options} variant="buttons" />);
    // Buttons variant should render all options
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<RadioGroup name="test" options={options} error="Please select an option" />);
    expect(screen.getByText('Please select an option')).toBeInTheDocument();
  });

  it('applies horizontal orientation', () => {
    const { container } = render(<RadioGroup name="test" options={options} orientation="horizontal" />);
    const group = container.querySelector('[role="radiogroup"]');
    expect(group?.firstChild).toHaveClass('flex');
  });
});
