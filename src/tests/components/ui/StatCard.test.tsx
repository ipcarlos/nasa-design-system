import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { StatCard } from '@/components/ui/StatCard';
import { Activity } from 'lucide-react';
import { describe, it, expect, vi } from 'vitest';

describe('StatCard Component', () => {
  it('renders title and value', () => {
    render(
      <StatCard 
        title="Total Revenue" 
        value="$500M" 
        icon={<Activity />} 
      />
    );
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('$500M')).toBeInTheDocument();
  });

  it('renders subtext correctly', () => {
    render(
      <StatCard 
        title="Test" 
        value="0" 
        subtext="+5% increase" 
        icon={<Activity />} 
      />
    );
    expect(screen.getByText('+5% increase')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(
      <StatCard 
        title="Click Me" 
        value="1" 
        icon={<Activity />} 
        onClick={handleClick}
      />
    );
    
    // We click the main container
    fireEvent.click(screen.getByText('Click Me').closest('div')!.parentElement!);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});