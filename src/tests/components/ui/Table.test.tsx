import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, DataTable } from '@/components/ui/Table';
import { describe, it, expect } from 'vitest';

describe('Table Component (Primitives)', () => {
  it('renders basic table structure', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Head</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(screen.getByText('Head')).toBeInTheDocument();
    expect(screen.getByText('Cell')).toBeInTheDocument();
  });
});

describe('DataTable Component (Smart)', () => {
  const mockData = [
    { id: 1, name: 'Apollo', status: 'Success' },
    { id: 2, name: 'Artemis', status: 'Pending' },
    { id: 3, name: 'Voyager', status: 'Active' },
    { id: 4, name: 'Gemini', status: 'Success' },
    { id: 5, name: 'Pioneer', status: 'Lost' },
    { id: 6, name: 'Curiosity', status: 'Active' },
  ];

  const mockColumns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
  ];

  it('renders data correctly', () => {
    render(<DataTable data={mockData} columns={mockColumns} />);
    expect(screen.getByText('Apollo')).toBeInTheDocument();
    expect(screen.getByText('Artemis')).toBeInTheDocument();
  });

  it('filters data via search input', () => {
    render(<DataTable data={mockData} columns={mockColumns} />);
    
    const input = screen.getByPlaceholderText('Search...');
    fireEvent.change(input, { target: { value: 'Voyager' } });

    expect(screen.getByText('Voyager')).toBeInTheDocument();
    expect(screen.queryByText('Apollo')).not.toBeInTheDocument();
  });

  it('sorts data when clicking header', () => {
    render(<DataTable data={mockData} columns={mockColumns} />);
    
    // Default order (by array index, effectively): Apollo first
    // Click 'Name' header -> Sort Ascending -> Apollo, Artemis...
    // Click 'Name' header again -> Sort Descending -> Voyager...
    
    const nameHeader = screen.getByText('Name');
    
    // Sort ASC
    fireEvent.click(nameHeader);
    const rowsAsc = screen.getAllByRole('row');
    // Row 0 is header. Row 1 should be Apollo.
    expect(rowsAsc[1]).toHaveTextContent('Apollo');

    // Sort DESC
    fireEvent.click(nameHeader);
    const rowsDesc = screen.getAllByRole('row');
    // Row 1 should now be Voyager
    expect(rowsDesc[1]).toHaveTextContent('Voyager');
  });

  it('paginates data', () => {
    // Page size 2
    render(<DataTable data={mockData} columns={mockColumns} pageSize={2} />);
    
    expect(screen.getByText('Apollo')).toBeInTheDocument();
    expect(screen.getByText('Artemis')).toBeInTheDocument();
    expect(screen.queryByText('Voyager')).not.toBeInTheDocument(); // Page 2

    const nextBtn = screen.getAllByRole('button')[1]; // [prev, next]
    fireEvent.click(nextBtn);

    expect(screen.getByText('Voyager')).toBeInTheDocument();
    expect(screen.queryByText('Apollo')).not.toBeInTheDocument();
  });
});