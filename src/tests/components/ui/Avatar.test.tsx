import React from 'react';
import { render, screen } from '@testing-library/react';
import { Avatar } from '@/components/ui/Avatar';
import { describe, it, expect } from 'vitest';

describe('Avatar Component', () => {
  it('renders fallback', () => {
    render(<Avatar fallback="AB" />);
    expect(screen.getByText('AB')).toBeInTheDocument();
  });

  it('renders image when src provided', () => {
    render(<Avatar src="img.jpg" fallback="AB" alt="User" />);
    expect(screen.getByRole('img')).toHaveAttribute('src', 'img.jpg');
  });
});