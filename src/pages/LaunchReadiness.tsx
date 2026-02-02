import React, { useMemo, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusLight } from '@/components/ui/StatusLight';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { DataTable, Column } from '@/components/ui/Table';
import { Alert } from '@/components/ui/Alert';
import { CountDown } from '@/components/ui/CountDown';
import { DataList } from '@/components/ui/DataList';
import { useToast } from '@/components/ui/Toast';
import {
  ShieldCheck,
  AlertTriangle,
  Wind,
  Fuel,
  Thermometer,
  CloudLightning,
  ChevronRight,
  ClipboardCheck
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  system: string;
  owner: string;
  status: 'green' | 'yellow' | 'red';
  completion: number;
}

interface WeatherRange {
  label: string;
  value: string;
}

export const LaunchReadiness: React.FC = () => {
  const { addToast } = useToast();
  const [goNoGo, setGoNoGo] = useState<'go' | 'hold'>('hold');

  const tMinus = useMemo(() => {
    const target = new Date();
    target.setHours(target.getHours() + 18);
    return target;
  }, []);

  const weather: WeatherRange[] = [
    { label: 'Upper Winds', value: '14 m/s' },
    { label: 'Lightning Risk', value: 'Low' },
    { label: 'Cloud Cover', value: '22%' },
    { label: 'Temp', value: '24°C' }
  ];

  const checklist: ChecklistItem[] = [
    { id: 'prop', system: 'Propulsion', owner: 'Prop Ops', status: 'yellow', completion: 82 },
    { id: 'guid', system: 'Guidance', owner: 'GNC', status: 'green', completion: 96 },
    { id: 'range', system: 'Range Safety', owner: 'RSO', status: 'green', completion: 91 },
    { id: 'payload', system: 'Payload', owner: 'Payload', status: 'yellow', completion: 78 },
    { id: 'comm', system: 'Comms', owner: 'Comms', status: 'green', completion: 88 },
    { id: 'life', system: 'Crew Systems', owner: 'Crew', status: 'green', completion: 93 }
  ];

  const columns: Column<ChecklistItem>[] = [
    { key: 'system', header: 'Subsystem', sortable: true, className: 'font-medium text-slate-900 dark:text-white' },
    { key: 'owner', header: 'Owner' },
    {
      key: 'status',
      header: 'Status',
      render: (item) => (
        <div className="flex items-center gap-2">
          <StatusLight status={item.status} size="sm" showAllLights={false} />
          <span className="text-xs uppercase tracking-wider text-slate-500">{item.status}</span>
        </div>
      )
    },
    {
      key: 'completion',
      header: 'Completion',
      render: (item) => (
        <div className="min-w-[140px]">
          <ProgressBar value={item.completion} size="sm" variant={item.completion > 90 ? 'success' : 'warning'} />
        </div>
      )
    }
  ];

  const timeline: TimelineItem[] = [
    {
      id: 'timeline-1',
      date: 'T-12:00',
      title: 'Tank chilldown',
      description: 'Thermal conditioning of prop lines',
      status: 'info',
      icon: <Thermometer size={16} />
    },
    {
      id: 'timeline-2',
      date: 'T-06:30',
      title: 'Fueling complete',
      description: 'LOX/LCH4 stable',
      status: 'success',
      icon: <Fuel size={16} />
    },
    {
      id: 'timeline-3',
      date: 'T-02:00',
      title: 'Range safety poll',
      description: 'Final green board review',
      status: 'warning',
      icon: <ShieldCheck size={16} />
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Launch Readiness</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Consolidated go/no-go checks, weather limits, and countdown health.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" leftIcon={<ClipboardCheck size={16} />}>Export Checklist</Button>
          <Button
            variant={goNoGo === 'go' ? 'primary' : 'secondary'}
            rightIcon={<ChevronRight size={16} />}
            onClick={() => {
              const next = goNoGo === 'go' ? 'hold' : 'go';
              setGoNoGo(next);
              addToast({
                title: next === 'go' ? 'Vehicle cleared for launch' : 'Hold issued',
                description: next === 'go' ? 'All critical systems are green.' : 'Awaiting subsystem updates.',
                variant: next === 'go' ? 'success' : 'warning'
              });
            }}
          >
            {goNoGo === 'go' ? 'Switch to Hold' : 'Declare Go'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Countdown</p>
              <div className="mt-2">
                <CountDown targetDate={tMinus} size="lg" />
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge variant={goNoGo === 'go' ? 'success' : 'warning'}>
                {goNoGo === 'go' ? 'GO FOR LAUNCH' : 'HOLD'}
              </Badge>
              <StatusLight status={goNoGo === 'go' ? 'green' : 'yellow'} label="Board" orientation="horizontal" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <DataList data={weather} />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-slate-500">Propellant Load</span>
                <span className="text-sm font-mono text-slate-900 dark:text-white">92%</span>
              </div>
              <ProgressBar value={92} size="lg" variant="primary" />
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-slate-500">Crew Readiness</span>
                <span className="text-sm font-mono text-slate-900 dark:text-white">97%</span>
              </div>
              <ProgressBar value={97} size="lg" variant="success" />
            </div>
          </div>
        </Card>

        <Card title="Weather Gate" subtitle="Launch criteria">
          <div className="space-y-4">
            <Alert
              title="Wind shear watch"
              description="Upper level winds trending at 14 m/s. Limit is 18 m/s."
              variant="warning"
            />
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-2"><Wind size={14} /> Surface winds</span>
              <span className="font-mono text-slate-900 dark:text-white">6 m/s</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-2"><CloudLightning size={14} /> Lightning</span>
              <span className="font-mono text-slate-900 dark:text-white">0% within 10nm</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="Subsystem Checklist" subtitle="Live go/no-go matrix" className="xl:col-span-2">
          <DataTable data={checklist} columns={columns} pageSize={4} />
        </Card>
        <Card title="Key Milestones" subtitle="Countdown execution">
          <Timeline items={timeline} />
        </Card>
      </div>

      <Card title="Launch Constraints" subtitle="Items requiring final resolution">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Alert
            title="Range assets"
            description="Drone ship telemetry check pending."
            variant="warning"
          />
          <Alert
            title="Payload thermal"
            description="Fairing vent purge below target."
            variant="warning"
          />
          <Alert
            title="Battery margin"
            description="Aux battery at 81%, minimum is 78%."
            variant="success"
          />
        </div>
      </Card>
    </div>
  );
};
