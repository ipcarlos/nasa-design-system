import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Alert } from '@/components/ui/Alert';
import { vi, describe, it, expect } from 'vitest';

describe('Alert Component', () => {
  it('renders title and description', () => {
    render(<Alert title="Success!" description="Operation completed" variant="success" />);
    expect(screen.getByText('Success!')).toBeInTheDocument();
    expect(screen.getByText('Operation completed')).toBeInTheDocument();
  });

  it('renders without close button by default', () => {
    render(<Alert title="Info" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(<Alert title="Warning" onClose={handleClose} />);
    
    const closeButton = screen.getByRole('button');
    fireEvent.click(closeButton);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});