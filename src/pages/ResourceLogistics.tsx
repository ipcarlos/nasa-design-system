import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DataTable, Column } from '@/components/ui/Table';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { DataList } from '@/components/ui/DataList';
import { StatusLight } from '@/components/ui/StatusLight';
import { Alert } from '@/components/ui/Alert';
import {
  Package,
  Truck,
  ClipboardList,
  Satellite,
  Fuel,
  Thermometer,
  ChevronRight
} from 'lucide-react';

interface Shipment {
  id: string;
  destination: string;
  cargo: string;
  eta: string;
  status: 'en-route' | 'loading' | 'delivered' | 'hold';
  priority: 'low' | 'medium' | 'high';
}

const shipments: Shipment[] = [
  { id: 'SG-204', destination: 'Gateway', cargo: 'Life Support Filters', eta: 'T+18h', status: 'en-route', priority: 'high' },
  { id: 'MR-512', destination: 'Mars Relay', cargo: 'Battery Array', eta: 'T+3d', status: 'loading', priority: 'medium' },
  { id: 'LS-310', destination: 'Lunar South', cargo: 'Thermal Panels', eta: 'T+28h', status: 'en-route', priority: 'high' },
  { id: 'EO-118', destination: 'Earth Orbit', cargo: 'Microgravity Lab', eta: 'T+6h', status: 'delivered', priority: 'low' },
  { id: 'SB-407', destination: 'Starbase', cargo: 'Hydrazine Supply', eta: 'T+12h', status: 'hold', priority: 'high' }
];

const columns: Column<Shipment>[] = [
  { key: 'id', header: 'ID', sortable: true, className: 'font-mono text-slate-600' },
  { key: 'destination', header: 'Destination', sortable: true, className: 'font-medium text-slate-900 dark:text-white' },
  { key: 'cargo', header: 'Cargo' },
  {
    key: 'status',
    header: 'Status',
    render: (item) => {
      const variant =
        item.status === 'delivered' ? 'success' : item.status === 'hold' ? 'error' : item.status === 'loading' ? 'warning' : 'info';
      return <Badge variant={variant}>{item.status.toUpperCase()}</Badge>;
    }
  },
  {
    key: 'priority',
    header: 'Priority',
    render: (item) => (
      <Badge variant={item.priority === 'high' ? 'warning' : item.priority === 'medium' ? 'info' : 'neutral'}>
        {item.priority.toUpperCase()}
      </Badge>
    )
  },
  { key: 'eta', header: 'ETA', className: 'font-mono' }
];

const supplyLevels = [
  { label: 'Cryo Fuel', value: '74%' },
  { label: 'Habitat Water', value: '62%' },
  { label: 'Spare Avionics', value: '41%' },
  { label: 'EVA Suits', value: '16 units' }
];

const timeline: TimelineItem[] = [
  {
    id: 'timeline-1',
    date: 'T+2h',
    title: 'Starbase loading window',
    description: 'Hydrazine container seal check',
    status: 'warning',
    icon: <Fuel size={16} />
  },
  {
    id: 'timeline-2',
    date: 'T+6h',
    title: 'LEO depot transfer',
    description: 'Auto-dock to orbital depot',
    status: 'info',
    icon: <Satellite size={16} />
  },
  {
    id: 'timeline-3',
    date: 'T+12h',
    title: 'Gateway thermal audit',
    description: 'Radiator panels at 88%',
    status: 'success',
    icon: <Thermometer size={16} />
  }
];

export const ResourceLogistics: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Resource Logistics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track payload flows, inventory levels, and critical transport timelines.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" leftIcon={<ClipboardList size={16} />}>Generate Manifest</Button>
          <Button variant="primary" rightIcon={<ChevronRight size={16} />}>Approve Dispatch</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Warehouse Status</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">Kennedy Logistics Bay</p>
            </div>
            <StatusLight status="green" label="Nominal" orientation="horizontal" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500">
                <span>Outbound Bay Utilization</span>
                <span>68%</span>
              </div>
              <ProgressBar value={68} size="lg" variant="primary" />
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500">
                <span>Cold Storage Capacity</span>
                <span>81%</span>
              </div>
              <ProgressBar value={81} size="lg" variant="success" />
            </div>
            <DataList data={supplyLevels} />
          </div>
        </Card>

        <Card title="Fleet Availability" subtitle="Haulers and tugs">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-2"><Truck size={14} /> Heavy Lift</span>
              <Badge variant="success">3 Online</Badge>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-2"><Package size={14} /> Cargo Pods</span>
              <Badge variant="info">5 Ready</Badge>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-2"><Satellite size={14} /> Orbital Tugs</span>
              <Badge variant="warning">1 In Service</Badge>
            </div>
            <Alert
              title="Supply alert"
              description="Hydrazine reserve below 30% threshold."
              variant="warning"
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="Outbound Shipments" subtitle="Live manifest" className="xl:col-span-2">
          <DataTable data={shipments} columns={columns} pageSize={4} />
        </Card>
        <Card title="Next 24h Timeline" subtitle="Transport milestones">
          <Timeline items={timeline} />
        </Card>
      </div>

      <Card title="Critical Dependencies" subtitle="Items blocking dispatch">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Alert
            title="Cryo logistics"
            description="Tanker cooldown takes 2h longer than plan."
            variant="warning"
          />
          <Alert
            title="Radiation shielding"
            description="Awaiting QA sign-off from materials lab."
            variant="warning"
          />
          <Alert
            title="Dock clearance"
            description="Orbital tug bay clearance approved."
            variant="success"
          />
        </div>
      </Card>
    </div>
  );
};
