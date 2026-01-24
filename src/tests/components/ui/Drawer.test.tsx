
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Drawer } from '@/components/ui/Drawer';
import { vi, describe, it, expect } from 'vitest';

describe('Drawer Component', () => {
  it('renders correctly when open', () => {
    render(
      <Drawer isOpen={true} onClose={() => {}} title="Test Drawer">
        <div>Drawer Content</div>
      </Drawer>
    );
    // Portal renders into body, screen queries work globally
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Test Drawer')).toBeInTheDocument();
    expect(screen.getByText('Drawer Content')).toBeInTheDocument();
  });

  it('does not render content visible when closed', () => {
    render(
      <Drawer isOpen={false} onClose={() => {}} title="Test Drawer">
        <div>Drawer Content</div>
      </Drawer>
    );
    const backdrop = screen.getByTestId('drawer-backdrop');
    // Drawer is always mounted but hidden with classes/opacity
    expect(backdrop.className).toContain('opacity-0');
  });

  it('calls onClose when clicking close button', () => {
    const handleClose = vi.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose} title="Test Drawer">
        <div>Content</div>
      </Drawer>
    );
    fireEvent.click(screen.getByLabelText('Close panel'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when clicking backdrop', () => {
    const handleClose = vi.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose} title="Test Drawer">
        <div>Content</div>
      </Drawer>
    );
    fireEvent.click(screen.getByTestId('drawer-backdrop'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
