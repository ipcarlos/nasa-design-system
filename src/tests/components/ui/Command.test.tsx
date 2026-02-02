import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { CommandPalette } from '@/components/ui/Command';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ToastProvider } from '@/components/ui/Toast';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate
}));

const renderWithProviders = (ui: React.ReactElement) =>
  render(<ToastProvider>{ui}</ToastProvider>);

describe('CommandPalette Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('is hidden by default', () => {
    renderWithProviders(<CommandPalette />);
    expect(screen.queryByPlaceholderText(/Busca páginas/i)).not.toBeInTheDocument();
  });

  it('opens on Ctrl+K', () => {
    renderWithProviders(<CommandPalette />);
    
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    
    expect(screen.getByPlaceholderText(/Busca páginas/i)).toBeInTheDocument();
  });

  it('closes on Escape', () => {
    renderWithProviders(<CommandPalette />);
    
    // Open it first
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
    expect(screen.getByPlaceholderText(/Busca páginas/i)).toBeInTheDocument();
    
    // Close it
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByPlaceholderText(/Busca páginas/i)).not.toBeInTheDocument();
  });

  it('filters items with fuzzy search tokens', () => {
    renderWithProviders(<CommandPalette />);
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });

    const input = screen.getByPlaceholderText(/Busca páginas/i);
    fireEvent.change(input, { target: { value: 'rc lg' } });

    expect(screen.getByText('Launch Readiness')).toBeInTheDocument();
  });

  it('renders grouped headers', () => {
    renderWithProviders(<CommandPalette />);
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });

    expect(screen.getByText('Pages')).toBeInTheDocument();
    expect(screen.getByText('Components')).toBeInTheDocument();
    expect(screen.getByText('Docs')).toBeInTheDocument();
  });

  it('navigates when selecting a page', () => {
    renderWithProviders(<CommandPalette />);
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });

    const input = screen.getByPlaceholderText(/Busca páginas/i);
    fireEvent.change(input, { target: { value: 'Launch Readiness' } });

    fireEvent.click(screen.getByText('Launch Readiness'));
    expect(mockNavigate).toHaveBeenCalledWith('/launch-readiness');
  });

  it('navigates to component docs when selecting a component', async () => {
    renderWithProviders(<CommandPalette />);
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });

    const input = screen.getByPlaceholderText(/Busca páginas/i);
    fireEvent.change(input, { target: { value: 'Search Input' } });

    await act(async () => {
      fireEvent.click(screen.getByText('Search Input'));
    });

    expect(mockNavigate).toHaveBeenCalledWith('/components?component=specialized-inputs');
  });
});
