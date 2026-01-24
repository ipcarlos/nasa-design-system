import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToggleGroup } from '@/components/ui/ToggleGroup';
import { describe, it, expect, vi } from 'vitest';

describe('ToggleGroup Component', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  it('renders with label', () => {
    render(<ToggleGroup label="View Mode" options={options} />);
    expect(screen.getByText('View Mode')).toBeInTheDocument();
  });

  it('renders all options', () => {
    render(<ToggleGroup options={options} />);
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('calls onChange when option is clicked (single mode)', () => {
    const handleChange = vi.fn();
    render(<ToggleGroup options={options} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 2'));
    expect(handleChange).toHaveBeenCalledWith('option2');
  });

  it('shows selected state (single mode)', () => {
    render(<ToggleGroup options={options} value="option1" />);
    const button = screen.getByRole('radio', { name: 'Option 1' });
    expect(button).toHaveAttribute('aria-checked', 'true');
  });

  it('allows multiple selection when multiple is true', () => {
    const handleChange = vi.fn();
    render(<ToggleGroup options={options} multiple value={['option1']} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 2'));
    expect(handleChange).toHaveBeenCalledWith(['option1', 'option2']);
  });

  it('removes from selection in multiple mode', () => {
    const handleChange = vi.fn();
    render(<ToggleGroup options={options} multiple value={['option1', 'option2']} onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Option 1'));
    expect(handleChange).toHaveBeenCalledWith(['option2']);
  });

  it('renders with icons', () => {
    const optionsWithIcons = [
      { value: 'opt1', label: 'Grid', icon: <span data-testid="icon-1">🔲</span> },
      { value: 'opt2', label: 'List', icon: <span data-testid="icon-2">📋</span> },
    ];
    render(<ToggleGroup options={optionsWithIcons} />);
    
    expect(screen.getByTestId('icon-1')).toBeInTheDocument();
    expect(screen.getByTestId('icon-2')).toBeInTheDocument();
  });

  it('disables specific options', () => {
    const optionsWithDisabled = [
      { value: 'opt1', label: 'Option 1' },
      { value: 'opt2', label: 'Option 2', disabled: true },
    ];
    render(<ToggleGroup options={optionsWithDisabled} />);
    
    const disabledButton = screen.getByRole('radio', { name: 'Option 2' });
    expect(disabledButton).toHaveAttribute('aria-disabled', 'true');
  });

  it('applies different variants', () => {
    const { rerender } = render(<ToggleGroup options={options} variant="default" value="option1" />);
    let selectedButton = screen.getByRole('radio', { name: 'Option 1' });
    expect(selectedButton.className).toContain('bg-slate-900');

    rerender(<ToggleGroup options={options} variant="solid" value="option1" />);
    selectedButton = screen.getByRole('radio', { name: 'Option 1' });
    expect(selectedButton.className).toContain('bg-indigo-600');

    rerender(<ToggleGroup options={options} variant="outline" value="option1" />);
    selectedButton = screen.getByRole('radio', { name: 'Option 1' });
    expect(selectedButton.className).toContain('bg-indigo-50');
  });

  it('shows error message', () => {
    render(<ToggleGroup options={options} error="Please select an option" />);
    expect(screen.getByText('Please select an option')).toBeInTheDocument();
  });

  it('renders full width when fullWidth is true', () => {
    const { container } = render(<ToggleGroup options={options} fullWidth />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('w-full');
  });
});
