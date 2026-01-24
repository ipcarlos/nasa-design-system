import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion } from '@/components/ui/Accordion';
import { describe, it, expect } from 'vitest';

describe('Accordion Component', () => {
  const items = [{ id: '1', title: 'Item 1', content: 'Content 1' }];

  it('renders titles', () => {
    render(<Accordion items={items} />);
    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('expands content on click', () => {
    render(<Accordion items={items} />);
    fireEvent.click(screen.getByText('Item 1'));
    expect(screen.getByText('Content 1')).toBeVisible();
  });
});