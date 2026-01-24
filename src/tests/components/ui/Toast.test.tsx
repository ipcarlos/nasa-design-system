import React from 'react';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';

// Helper component to trigger toasts
const TestTrigger = () => {
  const { addToast } = useToast();
  return (
    <button onClick={() => addToast({ title: 'Test Toast', description: 'Desc' })}>
      Show Toast
    </button>
  );
};

describe('Toast System', () => {
  it('renders nothing initially', () => {
    render(
      <ToastProvider>
        <TestTrigger />
      </ToastProvider>
    );
    expect(screen.queryByText('Test Toast')).not.toBeInTheDocument();
  });

  it('shows toast when triggered', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <TestTrigger />
      </ToastProvider>
    );

    await user.click(screen.getByText('Show Toast'));
    expect(screen.getByText('Test Toast')).toBeInTheDocument();
    expect(screen.getByText('Desc')).toBeInTheDocument();
  });

  it('removes toast when close button clicked', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <TestTrigger />
      </ToastProvider>
    );

    await user.click(screen.getByText('Show Toast'));
    const closeBtn = screen.getByRole('button', { name: /close/i });
    await user.click(closeBtn);

    expect(screen.queryByText('Test Toast')).not.toBeInTheDocument();
  });

  it('auto-dismisses after duration', () => {
    vi.useFakeTimers();
    
    render(
      <ToastProvider>
        <TestTrigger />
      </ToastProvider>
    );

    // Trigger
    fireEvent.click(screen.getByText('Show Toast'));
    expect(screen.getByText('Test Toast')).toBeInTheDocument();

    // Fast forward
    act(() => {
      vi.advanceTimersByTime(5500);
    });

    expect(screen.queryByText('Test Toast')).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});