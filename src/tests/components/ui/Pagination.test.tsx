import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from '@/components/ui/Pagination';
import { vi, describe, it, expect } from 'vitest';

describe('Pagination Component', () => {
  it('renders page numbers', () => {
    render(<Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('highlights current page', () => {
    render(<Pagination currentPage={2} totalPages={3} onPageChange={() => {}} />);
    const page2 = screen.getByText('2');
    expect(page2.className).toContain('bg-indigo-600');
  });

  it('calls onPageChange when clicking a page number', () => {
    const handleChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={3} onPageChange={handleChange} />);
    fireEvent.click(screen.getByText('3'));
    expect(handleChange).toHaveBeenCalledWith(3);
  });

  it('calls onPageChange when clicking next/prev buttons', () => {
    const handleChange = vi.fn();
    render(<Pagination currentPage={2} totalPages={3} onPageChange={handleChange} />);
    
    fireEvent.click(screen.getByLabelText('Next page'));
    expect(handleChange).toHaveBeenCalledWith(3);

    fireEvent.click(screen.getByLabelText('Previous page'));
    expect(handleChange).toHaveBeenCalledWith(1);
  });

  it('disables prev button on first page', () => {
    render(<Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />);
    expect(screen.getByLabelText('Previous page')).toBeDisabled();
  });

  it('disables next button on last page', () => {
    render(<Pagination currentPage={3} totalPages={3} onPageChange={() => {}} />);
    expect(screen.getByLabelText('Next page')).toBeDisabled();
  });
});