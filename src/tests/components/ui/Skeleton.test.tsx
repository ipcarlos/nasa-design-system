import React from 'react';
import { render } from '@testing-library/react';
import { Skeleton } from '@/components/ui/Skeleton';
import { describe, it, expect } from 'vitest';

describe('Skeleton Component', () => {
  it('renders correctly', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toHaveClass('animate-pulse');
  });

  it('applies width and height', () => {
    const { container } = render(<Skeleton width={100} height={50} />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.width).toBe('100px');
    expect(el.style.height).toBe('50px');
  });
});