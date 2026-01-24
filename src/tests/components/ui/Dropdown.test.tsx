import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dropdown } from '@/components/ui/Dropdown';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';

describe('Dropdown Component', () => {
  it('renders trigger but not content initially', () => {
    render(
      <Dropdown>
        <Dropdown.Trigger><button>Menu</button></Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item 1</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });

  it('opens content on trigger click', async () => {
    const user = userEvent.setup();
    render(
      <Dropdown>
        <Dropdown.Trigger><button>Menu</button></Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item 1</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await user.click(screen.getByText('Menu'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('closes on item click', async () => {
    const user = userEvent.setup();
    const handleItemClick = vi.fn();
    
    render(
      <Dropdown>
        <Dropdown.Trigger><button>Menu</button></Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item onClick={handleItemClick}>Item 1</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    );

    await user.click(screen.getByText('Menu')); // Open
    await user.click(screen.getByText('Item 1')); // Click item

    expect(handleItemClick).toHaveBeenCalled();
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });

  it('closes when clicking outside', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Dropdown>
          <Dropdown.Trigger><button>Menu</button></Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item>Item 1</Dropdown.Item>
          </Dropdown.Content>
        </Dropdown>
        <div data-testid="outside">Outside</div>
      </div>
    );

    await user.click(screen.getByText('Menu')); // Open
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    await user.click(screen.getByTestId('outside')); // Click outside
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });
});