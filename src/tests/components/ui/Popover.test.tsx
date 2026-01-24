import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Popover } from '@/components/ui/Popover';
import { describe, it, expect } from 'vitest';

describe('Popover Component', () => {
  it('renders trigger', () => {
    render(
      <Popover trigger={<button>Open</button>}>
        <div>Content</div>
      </Popover>
    );
    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('opens content on trigger click', () => {
    render(
      <Popover trigger={<button>Open</button>}>
        <div>Content</div>
      </Popover>
    );
    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('closes on trigger click when open', () => {
    render(
      <Popover trigger={<button>Open</button>}>
        <div>Content</div>
      </Popover>
    );
    const trigger = screen.getByText('Open');
    fireEvent.click(trigger); // Open
    expect(screen.getByText('Content')).toBeInTheDocument();
    fireEvent.click(trigger); // Close
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('closes on outside click', () => {
    render(
      <div>
        <Popover trigger={<button>Open</button>}>
          <div>Content</div>
        </Popover>
        <div data-testid="outside">Outside</div>
      </div>
    );
    
    fireEvent.click(screen.getByText('Open')); // Open
    expect(screen.getByText('Content')).toBeInTheDocument();
    
    fireEvent.mouseDown(screen.getByTestId('outside')); // Click outside
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });
});