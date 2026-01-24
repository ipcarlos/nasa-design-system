
import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { CountDown } from '@/components/ui/CountDown';
import { describe, it, expect, vi } from 'vitest';

describe('CountDown Component', () => {
  it('renders countdown labels', () => {
    // Future date
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    
    render(<CountDown targetDate={futureDate} />);
    expect(screen.getByText('Days')).toBeInTheDocument();
    expect(screen.getByText('Hrs')).toBeInTheDocument();
    expect(screen.getByText('Mins')).toBeInTheDocument();
    expect(screen.getByText('Secs')).toBeInTheDocument();
  });

  it('shows completion state when date passed', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    
    render(<CountDown targetDate={pastDate} />);
    expect(screen.getByText(/T-MINUS 00:00:00/i)).toBeInTheDocument();
  });

  it('calls onComplete when time is up', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    // 1 second in future
    const soonDate = new Date(Date.now() + 1000); 
    
    render(<CountDown targetDate={soonDate} onComplete={onComplete} />);
    
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    
    expect(onComplete).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
