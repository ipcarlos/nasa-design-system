import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs } from '@/components/ui/Tabs';
import { vi, describe, it, expect } from 'vitest';

const mockTabs = [
  { id: 'tab1', label: 'General' },
  { id: 'tab2', label: 'Settings' },
  { id: 'tab3', label: 'Profile' },
];

describe('Tabs Component', () => {
  it('renders all tabs', () => {
    render(<Tabs tabs={mockTabs} activeTab="tab1" onChange={() => {}} />);
    
    mockTabs.forEach(tab => {
      expect(screen.getByText(tab.label)).toBeInTheDocument();
    });
  });

  it('highlights the active tab', () => {
    render(<Tabs tabs={mockTabs} activeTab="tab2" onChange={() => {}} />);
    
    const activeTab = screen.getByText('Settings');
    const inactiveTab = screen.getByText('General');
    
    // Check classes or aria-current
    expect(activeTab.closest('button')).toHaveAttribute('aria-current', 'page');
    expect(inactiveTab.closest('button')).not.toHaveAttribute('aria-current');
  });

  it('calls onChange with correct id when clicked', () => {
    const handleChange = vi.fn();
    render(<Tabs tabs={mockTabs} activeTab="tab1" onChange={handleChange} />);
    
    fireEvent.click(screen.getByText('Profile'));
    expect(handleChange).toHaveBeenCalledWith('tab3');
  });
});