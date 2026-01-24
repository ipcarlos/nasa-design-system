
import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable, Column } from '@/components/ui/Table';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { Terminal, LogEntry } from '@/components/ui/Terminal';
import { CountDown } from '@/components/ui/CountDown';
import { Ticker } from '@/components/ui/Ticker';
import { OrbitViewer } from '@/components/ui/OrbitViewer';
import { Tabs } from '@/components/ui/Tabs';
import { Avatar } from '@/components/ui/Avatar';
import { Activity, Users, DollarSign, Rocket, ChevronRight, AlertCircle, CheckCircle, Radio } from 'lucide-react';

// --- Mock Data ---

interface Mission {
  id: string;
  name: string;
  vehicle: string;
  status: 'active' | 'scheduled' | 'completed' | 'alert';
  commander: string;
  progress: number;
}

const missionsData: Mission[] = [
  { id: 'M-101', name: 'Artemis II', vehicle: 'SLS Block 1', status: 'active', commander: 'R. Wiseman', progress: 65 },
  { id: 'M-102', name: 'Europa Clipper', vehicle: 'Falcon Heavy', status: 'scheduled', commander: 'Auto-Pilot', progress: 0 },
  { id: 'M-103', name: 'Starship IFT-4', vehicle: 'Starship', status: 'alert', commander: 'G. Shotwell', progress: 12 },
  { id: 'M-104', name: 'Crew-9', vehicle: 'Falcon 9', status: 'active', commander: 'Z. Cardman', progress: 88 },
  { id: 'M-105', name: 'Gateway Log', vehicle: 'Vulcan Centaur', status: 'scheduled', commander: 'Pending', progress: 0 },
];

const sysLogs: LogEntry[] = [
  { id: 1, timestamp: '08:42:11', message: 'Downlink established: Artemis II', type: 'success' },
  { id: 2, timestamp: '08:45:30', message: 'Weather warning: Cape Canaveral', type: 'warning' },
  { id: 3, timestamp: '09:01:05', message: 'Propulsion diagnostics complete', type: 'info' },
  { id: 4, timestamp: '09:15:00', message: 'Packet loss detected on Channel 4', type: 'error' },
];

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const nextLaunchDate = new Date();
  nextLaunchDate.setDate(nextLaunchDate.getDate() + 2); // 2 days from now

  const missionColumns: Column<Mission>[] = [
    { 
      key: 'name', 
      header: 'Mission Name', 
      sortable: true, 
      className: 'font-bold text-slate-900 dark:text-white' 
    },
    { key: 'vehicle', header: 'Launch Vehicle', sortable: true },
    { 
      key: 'status', 
      header: 'Status', 
      render: (item) => {
        const variants = {
          active: 'info',
          scheduled: 'neutral',
          completed: 'success',
          alert: 'error'
        } as const;
        return <Badge variant={variants[item.status]}>{item.status.toUpperCase()}</Badge>;
      } 
    },
    { key: 'commander', header: 'Commander', className: 'hidden sm:table-cell' },
    { 
      key: 'progress', 
      header: 'Progress', 
      render: (item) => (
        <div className="w-24 flex items-center gap-2">
          <div className="h-1.5 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className={`h-full ${item.status === 'alert' ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${item.progress}%` }} />
          </div>
          <span className="text-xs text-slate-500 font-mono">{item.progress}%</span>
        </div>
      ) 
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Top Bar: Context & Alerts */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Mission Control</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Welcome back, Director. Systems are nominal.</p>
        </div>
        <div className="w-full md:w-auto md:max-w-md">
           <Ticker 
             variant="info" 
             speed={30}
             messages={[
               'ORBITAL TRAJECTORY CONFIRMED', 
               'SOLAR FLARE WATCH IN EFFECT', 
               'RESUPPLY MISSION SCHEDULED FOR 14:00 UTC'
             ]} 
             className="rounded-lg border-indigo-100 dark:border-indigo-900/30"
           />
        </div>
      </div>

      {/* 2. Key Performance Indicators (KPIs) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Active Missions" 
          value="4" 
          subtext="2 Orbital, 2 Ground" 
          icon={<Rocket size={20} />} 
          color="bg-indigo-500"
        />
        <StatCard 
          title="Total Crew" 
          value="12" 
          subtext={<span className="text-emerald-500 flex items-center gap-1"><CheckCircle size={12}/> All Healthy</span>}
          icon={<Users size={20} />} 
          color="bg-emerald-500"
        />
        <StatCard 
          title="System Health" 
          value="98.2%" 
          subtext="Running Diagnostics..." 
          icon={<Activity size={20} />} 
          color="bg-cyan-500"
        />
        <StatCard 
          title="Budget Utilization" 
          value="$2.4B" 
          subtext="Q3 Allocation" 
          icon={<DollarSign size={20} />} 
          color="bg-purple-500"
        />
      </div>

      {/* 3. Main Dashboard Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN (2/3): Management & Lists */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Mission Management Table */}
          <Card 
            title="Active Flight Manifest" 
            subtitle="Real-time status of all agency vehicles."
            action={<Button size="sm" variant="outline" rightIcon={<ChevronRight size={14}/>}>View Archive</Button>}
            className="min-h-[400px]"
          >
            <Tabs 
              activeTab={activeTab} 
              onChange={setActiveTab}
              tabs={[
                { id: 'overview', label: 'All Missions' },
                { id: 'active', label: 'In Flight' },
                { id: 'ground', label: 'Ground Ops' },
              ]}
              className="mb-6"
            />
            <DataTable 
              data={missionsData} 
              columns={missionColumns} 
              pageSize={5}
              searchPlaceholder="Search mission, vehicle or commander..."
            />
          </Card>

          {/* Live Tracking Visual */}
          <Card title="Live Telemetry: Artemis II">
             <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="flex justify-center py-4 bg-slate-950 rounded-xl relative overflow-hidden">
                   {/* Star background effect */}
                   <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black"></div>
                   <OrbitViewer size={240} progress={65} />
                   <div className="absolute bottom-3 left-4">
                      <Badge variant="success" size="sm" className="animate-pulse">LIVE SIGNAL</Badge>
                   </div>
                </div>
                <div className="space-y-6">
                   <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-white/5">
                      <Avatar fallback="RW" status="online" />
                      <div>
                         <p className="text-sm font-bold text-slate-900 dark:text-white">Commander Wiseman</p>
                         <p className="text-xs text-slate-500">Heart Rate: 68 bpm</p>
                      </div>
                   </div>
                   
                   <div className="space-y-4">
                      <div className="space-y-1">
                         <div className="flex justify-between text-xs font-medium text-slate-500">
                            <span>Orbital Velocity</span>
                            <span className="font-mono text-slate-900 dark:text-white">27,500 km/h</span>
                         </div>
                         <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-3/4"></div>
                         </div>
                      </div>
                      <div className="space-y-1">
                         <div className="flex justify-between text-xs font-medium text-slate-500">
                            <span>Distance from Earth</span>
                            <span className="font-mono text-slate-900 dark:text-white">408 km</span>
                         </div>
                         <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-500 w-1/4"></div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </Card>
        </div>

        {/* RIGHT COLUMN (1/3): Operational Status & Tools */}
        <div className="space-y-8">
          
          {/* Next Launch Countdown */}
          <Card className="bg-slate-900 text-white border-slate-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-12 bg-indigo-600 blur-[80px] opacity-20 rounded-full pointer-events-none"></div>
             
             <div className="relative z-10 flex flex-col items-center text-center space-y-4 py-2">
                <Badge variant="info" className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30">NEXT LAUNCH</Badge>
                <h3 className="text-xl font-display font-bold">Falcon Heavy / GOES-U</h3>
                <CountDown targetDate={nextLaunchDate} size="lg" />
                <Button className="w-full mt-4 bg-white text-slate-900 hover:bg-slate-200">View Flight Plan</Button>
             </div>
          </Card>

          {/* Fleet Resources */}
          <Card title="Fleet Status">
             <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex flex-col items-center gap-2 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-white/5">
                   <span className="text-xs font-medium text-slate-500 uppercase">Fuel Reserves</span>
                   <CircularProgress value={78} size={80} showValue variant="primary" strokeWidth={6} />
                </div>
                <div className="flex flex-col items-center gap-2 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-white/5">
                   <span className="text-xs font-medium text-slate-500 uppercase">Fleet Readiness</span>
                   <CircularProgress value={92} size={80} showValue variant="success" strokeWidth={6} />
                </div>
             </div>
             
             <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                   <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Booster Recovery
                   </span>
                   <span className="font-bold">100%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                   <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div> Weather Go/No-Go
                   </span>
                   <span className="font-bold text-amber-600 dark:text-amber-400">Reviewing</span>
                </div>
             </div>
          </Card>

          {/* Communications Terminal */}
          <div className="space-y-2">
             <div className="flex items-center justify-between px-1">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                   <Radio size={14} className="text-indigo-500" /> Secure Comms
                </h4>
                <span className="text-xs text-emerald-500 font-mono animate-pulse">ENCRYPTED</span>
             </div>
             <Terminal 
               logs={sysLogs} 
               title="UPLINK_01" 
               maxHeight="200px" 
               className="shadow-md border-slate-200 dark:border-slate-800"
             />
          </div>

        </div>
      </div>
    </div>
  );
};
