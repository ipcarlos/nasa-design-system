
import React from 'react';
import { render, screen } from '@testing-library/react';
import { DataList } from '@/components/ui/DataList';
import { describe, it, expect } from 'vitest';

describe('DataList Component', () => {
  const data = [
    { label: 'Mass', value: '500kg' },
    { label: 'Status', value: 'OK' }
  ];

  it('renders all data items', () => {
    render(<DataList data={data} />);
    expect(screen.getByText('Mass')).toBeInTheDocument();
    expect(screen.getByText('500kg')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('OK')).toBeInTheDocument();
  });
});
