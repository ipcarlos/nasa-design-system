
import React from 'react';
import { render, screen } from '@testing-library/react';
import { CornerFrame } from '@/components/ui/CornerFrame';
import { describe, it, expect } from 'vitest';

describe('CornerFrame Component', () => {
  it('renders children', () => {
    render(<CornerFrame><div>Content</div></CornerFrame>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders corner borders', () => {
    const { container } = render(<CornerFrame>Test</CornerFrame>);
    // Should have 4 absolute divs for corners + 1 for content text
    const div = container.firstChild as HTMLElement;
    // Check for border classes in children
    const corners = div.querySelectorAll('.absolute');
    expect(corners.length).toBe(4);
  });
});
