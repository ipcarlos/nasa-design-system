import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CommandPalette } from '@/components/ui/Command';
import { describe, it, expect, vi } from 'vitest';

describe('CommandPalette Component', () => {
  it('is hidden by default', () => {
    render(<CommandPalette />);
    expect(screen.queryByPlaceholderText(/Type a command/i)).not.toBeInTheDocument();
  });

  it('opens on Ctrl+K', () => {
    render(<CommandPalette />);
    
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    
    expect(screen.getByPlaceholderText(/Type a command/i)).toBeInTheDocument();
  });

  it('closes on Escape', () => {
    render(<CommandPalette />);
    
    // Open it first
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    expect(screen.getByPlaceholderText(/Type a command/i)).toBeInTheDocument();
    
    // Close it
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByPlaceholderText(/Type a command/i)).not.toBeInTheDocument();
  });

  it('filters items based on search', () => {
    const items = [
      { id: '1', label: 'Alpha', group: 'test', action: () => {} },
      { id: '2', label: 'Beta', group: 'test', action: () => {} },
    ];
    
    render(<CommandPalette items={items} />);
    
    // Open
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    
    const input = screen.getByPlaceholderText(/Type a command/i);
    
    // Initially shows both
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    
    // Filter
    fireEvent.change(input, { target: { value: 'Alp' } });
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.queryByText('Beta')).not.toBeInTheDocument();
  });

  it('executes action on click', () => {
    const action = vi.fn();
    const items = [
      { id: '1', label: 'Action Item', group: 'test', action },
    ];
    
    render(<CommandPalette items={items} />);
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    
    fireEvent.click(screen.getByText('Action Item'));
    expect(action).toHaveBeenCalled();
    // Should close after action
    expect(screen.queryByPlaceholderText(/Type a command/i)).not.toBeInTheDocument();
  });
});