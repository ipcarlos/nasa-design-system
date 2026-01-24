
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Terminal, LogEntry } from '@/components/ui/Terminal';
import { describe, it, expect } from 'vitest';

const logs: LogEntry[] = [
  { id: 1, timestamp: '10:00', message: 'System Start', type: 'info' },
  { id: 2, timestamp: '10:01', message: 'Connection Error', type: 'error' },
];

describe('Terminal Component', () => {
  it('renders title', () => {
    render(<Terminal logs={logs} title="BOOT_LOG" />);
    expect(screen.getByText('BOOT_LOG')).toBeInTheDocument();
  });

  it('renders log messages', () => {
    render(<Terminal logs={logs} />);
    expect(screen.getByText('System Start')).toBeInTheDocument();
    expect(screen.getByText('Connection Error')).toBeInTheDocument();
  });

  it('renders error indicator', () => {
    render(<Terminal logs={logs} />);
    expect(screen.getByText('ERR')).toBeInTheDocument();
  });

  it('renders empty state', () => {
    render(<Terminal logs={[]} />);
    expect(screen.getByText(/waiting for input/i)).toBeInTheDocument();
  });
});
