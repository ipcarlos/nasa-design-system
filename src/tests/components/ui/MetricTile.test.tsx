import React from 'react';
import { render, screen } from '@testing-library/react';
import { MetricTile } from '@/components/ui/MetricTile';
import { describe, it, expect } from 'vitest';
import { Activity } from 'lucide-react';

describe('MetricTile Component', () => {
  it('renders title and value', () => {
    render(<MetricTile title="Fuel Margin" value="92%" />);
    expect(screen.getByText('Fuel Margin')).toBeInTheDocument();
    expect(screen.getByText('92%')).toBeInTheDocument();
  });

  it('renders delta with up direction', () => {
    render(
      <MetricTile
        title="Signal Quality"
        value="88%"
        delta="+4.2%"
        deltaDirection="up"
        icon={<Activity size={16} />}
      />
    );

    const delta = screen.getByText('+4.2%');
    expect(delta.parentElement?.className).toContain('text-emerald-500');
  });
});
