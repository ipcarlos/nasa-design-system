import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Switch } from '@/components/ui/Switch';
import { Select } from '@/components/ui/Select';
import { Timeline, TimelineItem } from '@/components/ui/Timeline';
import { Shield, Mail, Bell, Key, Save, User, Fingerprint, Activity, Check, AlertTriangle, FileText, Rocket } from 'lucide-react';

export const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(false);
  
  // State for switches
  const [preferences, setPreferences] = useState({
    criticalAlerts: true,
    missionBriefs: true,
    telemetryUpdates: false,
    twoFactor: true,
    publicProfile: false
  });

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const timelineData: TimelineItem[] = [
    { 
      id: '1', 
      date: '2024-03-15 08:30', 
      title: 'Mission Artemis V - Deployment', 
      description: 'Authorized main thruster sequence. All systems nominal.',
      status: 'success',
      icon: <Check size={16} />
    },
    { 
      id: '2', 
      date: '2024-03-10 14:15', 
      title: 'System Override', 
      description: 'Manual override of cooling system C due to sensor error.',
      status: 'warning',
      icon: <AlertTriangle size={16} />
    },
    { 
      id: '3', 
      date: '2024-02-28 09:00', 
      title: 'Security Clearance Updated', 
      description: 'Promoted to Level 5 Access. Biometric data refreshed.',
      status: 'default',
      icon: <Shield size={16} />
    },
    { 
      id: '4', 
      date: '2024-01-12 11:45', 
      title: 'Incident Report #442', 
      description: 'Logged anomaly in telemetry data stream.',
      status: 'error',
      icon: <FileText size={16} />
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Redesigned Profile Header (Command Center ID Style) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-sm relative group">
        
        {/* Decorative Top Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500"></div>

        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-[0.02] transform rotate-12 pointer-events-none">
           <Rocket size={400} />
        </div>

        <div className="p-8 relative z-10">
           <div className="flex flex-col md:flex-row gap-8">
              
              {/* Left: Avatar & Quick Status */}
              <div className="flex-shrink-0 flex flex-col items-center md:items-start gap-4">
                 <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
                    <div className="relative p-1 bg-white dark:bg-slate-900 rounded-full">
                       <Avatar fallback="JS" size="xl" status="online" className="!w-32 !h-32 text-3xl" />
                    </div>
                    <div className="absolute bottom-1 right-1">
                       <div className="bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-700 shadow-lg flex items-center gap-1">
                          <Shield size={10} className="text-emerald-400" /> LVL 5
                       </div>
                    </div>
                 </div>
                 <div className="text-center md:text-left w-full">
                    <p className="text-xs font-mono text-slate-400 mb-1">ID: VN-8842-XJ</p>
                    <div className="flex justify-center md:justify-start gap-1">
                       <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
                       <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
                       <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
                       <div className="h-1.5 w-1.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                       <div className="h-1.5 w-1.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                    </div>
                 </div>
              </div>

              {/* Center: Info */}
              <div className="flex-1 text-center md:text-left">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                       <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-1">John Smith</h1>
                       <p className="text-lg text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-center md:justify-start gap-2">
                          Senior Flight Engineer
                          <span className="hidden md:inline w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                          <span className="text-sm text-slate-500 dark:text-slate-400 font-normal">Propulsion Division</span>
                       </p>
                    </div>
                    <div className="flex gap-3 justify-center md:justify-end">
                       <Button variant="outline" size="sm" leftIcon={<Mail size={16} />}>Message</Button>
                       <Button variant="primary" size="sm" onClick={handleSave} isLoading={isLoading} leftIcon={<Save size={16} />}>Save</Button>
                    </div>
                 </div>

                 <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-3xl mb-6">
                    Specialist in liquid propulsion systems and orbital mechanics. Lead engineer for the Artemis V docking module.
                    Currently assigned to the Mars Sample Return initiative with a focus on fuel efficiency optimization.
                 </p>

                 {/* Metrics Grid */}
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-slate-100 dark:border-white/5">
                    <div>
                       <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Clearance</p>
                       <Badge variant="success">Top Secret</Badge>
                    </div>
                    <div>
                       <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Missions</p>
                       <div className="flex items-center gap-2">
                          <Rocket size={16} className="text-purple-500" />
                          <span className="font-display font-bold text-slate-900 dark:text-white">14 Completed</span>
                       </div>
                    </div>
                     <div>
                       <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Flight Hours</p>
                       <div className="flex items-center gap-2">
                          <Activity size={16} className="text-cyan-500" />
                          <span className="font-display font-bold text-slate-900 dark:text-white">1,240h</span>
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Status</p>
                       <div className="flex items-center gap-2">
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                          </span>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Active Duty</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-6">
           <Card className="h-full border-t-4 border-t-indigo-500">
              <nav className="flex flex-col space-y-1">
                 {[
                   { id: 'general', label: 'General Info', icon: <User size={18} /> },
                   { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
                   { id: 'security', label: 'Security & Access', icon: <Shield size={18} /> },
                   { id: 'activity', label: 'Mission Logs', icon: <Activity size={18} /> },
                 ].map((item) => (
                   <button
                     key={item.id}
                     onClick={() => setActiveTab(item.id)}
                     className={`
                       flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all
                       ${activeTab === item.id 
                         ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 font-bold' 
                         : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
                       }
                     `}
                   >
                     {item.icon}
                     {item.label}
                   </button>
                 ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5">
                 <div className="flex items-center gap-3 mb-4 opacity-70">
                    <Fingerprint className="text-slate-400" size={20} />
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase">Biometrics</p>
                      <p className="text-xs text-slate-400">Scan Required: 4d</p>
                    </div>
                 </div>
              </div>
           </Card>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9">
           {activeTab === 'general' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <Card title="Personal Information" subtitle="Update your official personnel record.">
                 <div className="grid md:grid-cols-2 gap-6">
                    <Input label="Full Name" defaultValue="John Smith" />
                    <Input label="Call Sign" defaultValue="Maverick" />
                    <Input label="Email Address" defaultValue="j.smith@nasa.vibe.com" />
                    <Input label="Phone (Secure)" defaultValue="+1 (555) 019-2834" />
                    <div className="md:col-span-2">
                       <Textarea 
                         label="Bio / Notes" 
                         defaultValue="Specialist in liquid propulsion systems. Lead engineer for the Artemis V docking module."
                         rows={4} 
                       />
                    </div>
                 </div>
               </Card>

               <Card title="Regional Settings">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Select 
                      label="Timezone"
                      options={[
                        { value: 'utc', label: 'Coordinated Universal Time (UTC)' },
                        { value: 'est', label: 'Eastern Standard Time (EST)' },
                        { value: 'pst', label: 'Pacific Standard Time (PST)' },
                      ]}
                    />
                    <Select 
                      label="Units of Measurement"
                      options={[
                        { value: 'metric', label: 'Metric (SI) - Recommended' },
                        { value: 'imperial', label: 'Imperial' },
                      ]}
                    />
                  </div>
               </Card>
             </div>
           )}

           {activeTab === 'notifications' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <Card title="Communication Preferences" subtitle="Manage how mission control contacts you.">
                  <div className="space-y-8">
                     <div className="flex items-center justify-between">
                        <div className="max-w-md">
                           <h5 className="text-sm font-bold text-slate-900 dark:text-white">Critical Alerts</h5>
                           <p className="text-sm text-slate-500 mt-1">Immediate notifications for red-level system failures. Overrides Do Not Disturb.</p>
                        </div>
                        <Switch 
                          checked={preferences.criticalAlerts} 
                          onChange={() => handleToggle('criticalAlerts')} 
                          label={preferences.criticalAlerts ? 'Enabled' : 'Disabled'} 
                        />
                     </div>
                     <div className="w-full h-px bg-slate-100 dark:bg-white/5" />
                     <div className="flex items-center justify-between">
                        <div className="max-w-md">
                           <h5 className="text-sm font-bold text-slate-900 dark:text-white">Mission Briefs</h5>
                           <p className="text-sm text-slate-500 mt-1">Daily summaries and flight plan adjustments sent via secure email.</p>
                        </div>
                        <Switch 
                          checked={preferences.missionBriefs} 
                          onChange={() => handleToggle('missionBriefs')} 
                          label={preferences.missionBriefs ? 'Enabled' : 'Disabled'} 
                        />
                     </div>
                     <div className="w-full h-px bg-slate-100 dark:bg-white/5" />
                     <div className="flex items-center justify-between">
                        <div className="max-w-md">
                           <h5 className="text-sm font-bold text-slate-900 dark:text-white">Telemetry Updates</h5>
                           <p className="text-sm text-slate-500 mt-1">Real-time SMS ping when orbit is achieved or inclination changes &gt; 5%.</p>
                        </div>
                        <Switch 
                          checked={preferences.telemetryUpdates} 
                          onChange={() => handleToggle('telemetryUpdates')} 
                          label={preferences.telemetryUpdates ? 'Enabled' : 'Disabled'} 
                        />
                     </div>
                  </div>
               </Card>
             </div>
           )}

           {activeTab === 'security' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card title="Access Control" subtitle="Manage your security credentials.">
                   <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg border border-indigo-100 dark:border-indigo-500/20">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 rounded text-indigo-600 dark:text-indigo-400">
                               <Shield size={20} />
                            </div>
                            <div>
                               <p className="text-sm font-bold text-indigo-900 dark:text-indigo-200">2-Factor Authentication</p>
                               <p className="text-xs text-indigo-700 dark:text-indigo-300">Currently active via YubiKey</p>
                            </div>
                         </div>
                         <Switch 
                            checked={preferences.twoFactor} 
                            onChange={() => handleToggle('twoFactor')} 
                         />
                      </div>

                      <div className="space-y-4 max-w-md">
                        <Input label="Current Password" type="password" />
                        <Input label="New Password" type="password" />
                        <div className="pt-2">
                            <Button variant="outline" leftIcon={<Key size={16} />}>Update Password</Button>
                        </div>
                      </div>
                   </div>
                </Card>
              </div>
           )}

            {activeTab === 'activity' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card title="Mission Logs" subtitle="Chronological history of your actions.">
                   <div className="pt-2">
                     <Timeline items={timelineData} />
                   </div>
                </Card>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};