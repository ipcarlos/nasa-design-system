import React, { useMemo } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DataList } from '@/components/ui/DataList';
import { DataStream } from '@/components/ui/DataStream';
import { StatusLight } from '@/components/ui/StatusLight';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Alert } from '@/components/ui/Alert';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { CountDown } from '@/components/ui/CountDown';
import { DataTable, Column } from '@/components/ui/Table';
import {
  Activity,
  Antenna,
  ChevronRight,
  ShieldCheck,
  Radio,
  Zap,
  Navigation,
  Thermometer,
  Droplets,
  Wrench
} from 'lucide-react';

interface SubsystemStatus {
  system: string;
  status: 'nominal' | 'degraded' | 'warning';
  health: number;
  owner: string;
  updated: string;
}

const buildTelemetry = (base: number, variance: number, unit: string) =>
  Array.from({ length: 26 }, (_, index) => {
    const wave = Math.sin(index / 4) * variance;
    const drift = (index % 5) * 0.2;
    const value = base + wave + drift;
    return {
      timestamp: `T-${25 - index}m`,
      value: Number(value.toFixed(1)),
      unit
    };
  });

export const OperationsCenter: React.FC = () => {
  const telemetry = useMemo(
    () => ({
      propulsion: buildTelemetry(72, 6, '%'),
      thermal: buildTelemetry(24, 2.5, '°C'),
      oxygen: buildTelemetry(98.2, 0.6, '%'),
      comms: buildTelemetry(86, 8, '%')
    }),
    []
  );

  const subsystemData: SubsystemStatus[] = [
    { system: 'Life Support', status: 'nominal', health: 98, owner: 'Crew Ops', updated: '2 min ago' },
    { system: 'Thermal Control', status: 'nominal', health: 96, owner: 'Thermals', updated: '4 min ago' },
    { system: 'Propulsion', status: 'degraded', health: 84, owner: 'Prop Ops', updated: '6 min ago' },
    { system: 'Navigation', status: 'nominal', health: 97, owner: 'Guidance', updated: '1 min ago' },
    { system: 'Communications', status: 'warning', health: 78, owner: 'Comms', updated: '3 min ago' },
    { system: 'Power Systems', status: 'nominal', health: 95, owner: 'Power', updated: '5 min ago' }
  ];

  const subsystemColumns: Column<SubsystemStatus>[] = [
    {
      key: 'system',
      header: 'Subsystem',
      sortable: true,
      className: 'font-semibold text-slate-900 dark:text-white'
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => {
        const variant =
          item.status === 'nominal' ? 'success' : item.status === 'degraded' ? 'warning' : 'error';
        return <Badge variant={variant}>{item.status.toUpperCase()}</Badge>;
      }
    },
    {
      key: 'health',
      header: 'Health',
      render: (item) => (
        <div className="min-w-[140px]">
          <ProgressBar
            value={item.health}
            size="sm"
            variant={item.health > 92 ? 'success' : item.health > 85 ? 'warning' : 'error'}
          />
        </div>
      )
    },
    { key: 'owner', header: 'Owner' },
    { key: 'updated', header: 'Updated' }
  ];

  const timelineItems: TimelineItem[] = [
    {
      id: 'evt-1',
      date: 'T-00:32:14',
      title: 'Trajectory trim burn',
      description: 'Adjusting to avoid debris field 9X2.',
      status: 'info',
      icon: <Navigation size={16} />
    },
    {
      id: 'evt-2',
      date: 'T-00:18:05',
      title: 'High-gain antenna alignment',
      description: 'Switching to deep space network uplink.',
      status: 'success',
      icon: <Antenna size={16} />
    },
    {
      id: 'evt-3',
      date: 'T-00:06:44',
      title: 'Thermal sweep',
      description: 'Radiator loop B temperature spike.',
      status: 'warning',
      icon: <Thermometer size={16} />
    }
  ];

  const nextBurn = new Date();
  nextBurn.setHours(nextBurn.getHours() + 4);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Operations Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Live telemetry, subsystem readiness, and mission-critical alerts in one place.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" leftIcon={<Radio size={16} />}>Open Comms</Button>
          <Button variant="primary" rightIcon={<ChevronRight size={16} />}>Run Diagnostics</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <StatusLight status="green" label="Mission Loop" />
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Control State</p>
                <p className="text-base font-semibold text-slate-900 dark:text-white">Nominal · Auto-hold</p>
              </div>
            </div>
            <Badge variant="info">DSN LINK ACTIVE</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DataList
              data={[
                { label: 'Flight Director', value: 'J. Ortega' },
                { label: 'Mission Phase', value: 'Cruise · Segment 4' },
                { label: 'Comms Window', value: '04:12:08 remaining' },
                { label: 'Autonomy', value: 'Enabled · Level 3' }
              ]}
            />
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500">
                  <span>Data Link Usage</span>
                  <span>76%</span>
                </div>
                <ProgressBar value={76} variant="gradient" size="lg" className="mt-2" />
              </div>
              <div>
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500">
                  <span>Payload Load</span>
                  <span>62%</span>
                </div>
                <ProgressBar value={62} variant="primary" size="lg" className="mt-2" />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Next Maneuver" subtitle="Trajectory correction burn">
          <div className="space-y-4">
            <CountDown targetDate={nextBurn} size="sm" />
            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>Burn Duration</span>
              <span className="font-mono text-slate-900 dark:text-white">00:01:12</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>Delta-V</span>
              <span className="font-mono text-slate-900 dark:text-white">0.84 m/s</span>
            </div>
            <Button variant="outline" className="w-full" leftIcon={<Zap size={16} />}>
              Simulate Burn
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="Telemetry Streams" subtitle="Last 25 minutes" className="xl:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DataStream label="Propellant Pressure" data={telemetry.propulsion} color="stroke-blue-500" width={320} height={140} />
            <DataStream label="Thermal Loop" data={telemetry.thermal} color="stroke-amber-500" width={320} height={140} />
            <DataStream label="Oxygen Reserve" data={telemetry.oxygen} color="stroke-cyan-500" width={320} height={140} />
            <DataStream label="Comms Quality" data={telemetry.comms} color="stroke-rose-500" width={320} height={140} />
          </div>
        </Card>

        <Card title="Active Alerts" subtitle="Requires operator review">
          <div className="space-y-4">
            <Alert
              title="Comms jitter detected"
              description="Packet loss exceeded 3% for 40s. Switching to backup relay."
              variant="warning"
            />
            <Alert
              title="Thermal spike on loop B"
              description="Radiator heat dissipation trending above nominal band."
              variant="error"
            />
            <Alert
              title="Autonomy check complete"
              description="Safety interlocks verified. No action required."
              variant="success"
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="Subsystem Readiness" subtitle="Live health roll-up" className="xl:col-span-2">
          <DataTable data={subsystemData} columns={subsystemColumns} pageSize={4} />
        </Card>

        <Card title="Sequence Timeline" subtitle="Upcoming mission events">
          <Timeline items={timelineItems} />
          <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-blue-500" />
              Safing checks active
            </div>
            <div className="flex items-center gap-2">
              <Wrench size={14} className="text-slate-500" />
              Ops crew on standby
            </div>
            <div className="flex items-center gap-2">
              <Droplets size={14} className="text-cyan-500" />
              Coolant at 92%
            </div>
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-emerald-500" />
              Telemetry stable
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
