
import React from 'react';
import { render } from '@testing-library/react';
import { OrbitViewer } from '@/components/ui/OrbitViewer';
import { describe, it, expect } from 'vitest';

describe('OrbitViewer Component', () => {
  it('renders svg parts', () => {
    const { container } = render(<OrbitViewer />);
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('ellipse')).toBeInTheDocument();
  });
});
