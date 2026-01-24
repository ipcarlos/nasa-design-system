
import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { TypingText } from '@/components/ui/TypingText';
import { describe, it, expect, vi } from 'vitest';

describe('TypingText Component', () => {
  it('types out text over time', () => {
    vi.useFakeTimers();
    render(<TypingText text="Hello" speed={10} />);
    
    expect(screen.queryByText('Hello')).not.toBeInTheDocument();
    
    act(() => {
      vi.advanceTimersByTime(200); // More than enough
    });
    
    expect(screen.getByText(/Hello/i)).toBeInTheDocument();
    
    vi.useRealTimers();
  });

  it('calls onComplete', () => {
    vi.useFakeTimers();
    const handleComplete = vi.fn();
    render(<TypingText text="A" speed={10} onComplete={handleComplete} />);
    
    act(() => {
      vi.advanceTimersByTime(50);
    });
    
    expect(handleComplete).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
