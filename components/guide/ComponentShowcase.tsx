
import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Alert } from '../ui/Alert';
import { ProgressBar } from '../ui/ProgressBar';
import { Tabs } from '../ui/Tabs';
import { Switch } from '../ui/Switch';
import { Avatar } from '../ui/Avatar';
import { Select } from '../ui/Select';
import { MultiSelect, MultiSelectOption } from '../ui/MultiSelect';
import { Modal } from '../ui/Modal';
import { Skeleton } from '../ui/Skeleton';
import { Accordion } from '../ui/Accordion';
import { Breadcrumb } from '../ui/Breadcrumb';
import { Slider } from '../ui/Slider';
import { Checkbox } from '../ui/Checkbox';
import { Radio } from '../ui/Radio';
import { Textarea } from '../ui/Textarea';
import { Tooltip } from '../ui/Tooltip';
import { Stepper, Step } from '../ui/Stepper';
import { Tag } from '../ui/Tag';
import { DataTable, Column } from '../ui/Table';
import { Drawer } from '../ui/Drawer';
import { Pagination } from '../ui/Pagination';
import { Kbd } from '../ui/Kbd';
import { Timeline } from '../ui/Timeline';
import { PersonCard } from '../ui/PersonCard';
import { StatCard } from '../ui/StatCard';
import { Dropdown } from '../ui/Dropdown';
import { useToast } from '../ui/Toast';
import { Popover } from '../ui/Popover';
import { Separator } from '../ui/Separator';
import { CircularProgress } from '../ui/CircularProgress';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Terminal, LogEntry } from '../ui/Terminal';
import { CountDown } from '../ui/CountDown';
import { SignalIndicator } from '../ui/SignalIndicator';
import { Radar } from '../ui/Radar';
import { Throttle } from '../ui/Throttle';
import { Keypad } from '../ui/Keypad';
import { DataList } from '../ui/DataList';
import { OrbitViewer } from '../ui/OrbitViewer';
import { Indicator } from '../ui/Indicator';
import { CornerFrame } from '../ui/CornerFrame';
import { LCDScreen } from '../ui/LCDScreen';
import { Ticker } from '../ui/Ticker';
import { Chip } from '../ui/Chip';
import { Battery } from '../ui/Battery';
import { Compass } from '../ui/Compass';
import { Knob } from '../ui/Knob';
import { TypingText } from '../ui/TypingText';
import { Waveform } from '../ui/Waveform';
import { Rocket, User, HelpCircle, Code, Eye, Copy, Check, ChevronRight, Edit, Trash, Activity, Settings, LogOut, FileText, Sliders, Shield, Zap, Box, Terminal as TerminalIcon, Wifi, Filter } from 'lucide-react';

// --- Helper Components ---

const SubMenuLink: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <a 
    href={href} 
    className="block text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 py-1.5 transition-colors border-l-2 border-transparent hover:border-indigo-500/50 pl-4"
  >
    {label}
  </a>
);

interface ComponentBlockProps {
  title: string;
  description?: string;
  code: string;
  children: React.ReactNode;
}

const ComponentBlock: React.FC<ComponentBlockProps> = ({ title, description, code, children }) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 shadow-sm mb-8 scroll-mt-24" id={title.toLowerCase().replace(/[\s&/]+/g, '-')}>
      {/* Header - Rounded top */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-slate-950/50 rounded-t-xl">
        <div>
          <h4 className="font-display font-bold text-slate-900 dark:text-white text-lg">{title}</h4>
          {description && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>}
        </div>
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowCode(!showCode)}
            className="text-xs"
            leftIcon={showCode ? <Eye size={14} /> : <Code size={14} />}
          >
            {showCode ? 'View' : 'Code'}
          </Button>
        </div>
      </div>

      {/* Content Area - No overflow hidden to allow dropdowns to pop out */}
      <div className={`p-8 flex justify-center items-center min-h-[160px] bg-white dark:bg-slate-900 relative ${!showCode ? 'rounded-b-xl' : ''}`}>
         <div className="w-full">
            {children}
         </div>
      </div>

      {/* Code Area - Rounded bottom */}
      {showCode && (
        <div className="relative bg-slate-950 border-t border-slate-200 dark:border-slate-800 rounded-b-xl overflow-hidden">
           <button 
            onClick={handleCopy}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
           >
             {copied ? <Check size={14} /> : <Copy size={14} />}
           </button>
          <pre className="overflow-x-auto p-6 text-xs font-mono text-indigo-100 leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

// --- Mock Data ---
interface Mission {
  id: string;
  name: string;
  rocket: string;
  status: 'active' | 'success' | 'warning' | 'error';
  crew: number;
  budget: string;
}

const missions: Mission[] = [
  { id: '1', name: 'Artemis I', rocket: 'SLS', status: 'success', crew: 0, budget: '$4.1B' },
  { id: '2', name: 'Artemis II', rocket: 'SLS Block 1', status: 'active', crew: 4, budget: '$2.3B' },
  { id: '3', name: 'Starlink 8-9', rocket: 'Falcon 9', status: 'success', crew: 0, budget: '$60M' },
  { id: '4', name: 'Mars Sample', rocket: 'Starship', status: 'warning', crew: 0, budget: '$1.5B' },
  { id: '5', name: 'Europa Clipper', rocket: 'Falcon Heavy', status: 'active', crew: 0, budget: '$5.0B' },
];

const planetOptions: MultiSelectOption[] = [
  { value: 'mercury', label: 'Mercury' },
  { value: 'venus', label: 'Venus' },
  { value: 'earth', label: 'Earth' },
  { value: 'mars', label: 'Mars' },
  { value: 'jupiter', label: 'Jupiter' },
  { value: 'saturn', label: 'Saturn' },
  { value: 'uranus', label: 'Uranus' },
  { value: 'neptune', label: 'Neptune' },
];

const sampleLogs: LogEntry[] = [
  { id: 1, timestamp: '14:20:01', message: 'System initialization complete', type: 'info' },
  { id: 2, timestamp: '14:20:05', message: 'Connecting to main satellite array...', type: 'info' },
  { id: 3, timestamp: '14:20:12', message: 'Connection established (Latency: 45ms)', type: 'success' },
  { id: 4, timestamp: '14:21:00', message: 'Warning: High CPU temperature detected', type: 'warning' },
  { id: 5, timestamp: '14:21:15', message: 'Error: Failed to sync module 4B', type: 'error' },
];

// 3 Days from now
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 3); 

// --- Main Showcase ---

export const ComponentShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tab1');
  const [switchOn, setSwitchOn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [radioVal, setRadioVal] = useState('manual');
  const [currentStep, setCurrentStep] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [tags, setTags] = useState(['React', 'Tailwind', 'Vite']);
  const [selectedPlanets, setSelectedPlanets] = useState<string[]>(['earth', 'mars']);
  const [viewMode, setViewMode] = useState('2d');
  
  // New States for Mission Control Components
  const [throttleVal, setThrottleVal] = useState(30);
  const [keypadCode, setKeypadCode] = useState('');
  const [orbitProgress, setOrbitProgress] = useState(25);
  const [activeChip, setActiveChip] = useState('all');
  const [knobValue, setKnobValue] = useState(20);

  const { addToast } = useToast();

  const steps: Step[] = [
    { label: 'Preparation', description: 'Preliminary checks' },
    { label: 'Ignition', description: 'Engine start' },
    { label: 'Liftoff', description: 'Tower release' },
    { label: 'Orbit', description: 'Stable insertion' },
  ];

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeypadPress = (key: string) => {
    if (keypadCode.length < 6) setKeypadCode(prev => prev + key);
  };

  const columns: Column<Mission>[] = [
    { key: 'name', header: 'Mission', sortable: true, className: 'font-medium text-slate-900 dark:text-white' },
    { key: 'rocket', header: 'Rocket', sortable: true },
    { 
      key: 'status', 
      header: 'Status', 
      sortable: true,
      render: (item) => (
        <Badge variant={
          item.status === 'active' ? 'info' : 
          item.status === 'success' ? 'success' : 
          item.status === 'error' ? 'error' : 'warning'
        }>
          {item.status.toUpperCase()}
        </Badge>
      )
    },
    { key: 'crew', header: 'Crew', sortable: true, className: 'text-right' },
    { key: 'budget', header: 'Budget', sortable: true, className: 'text-right font-mono' },
    {
      key: 'id',
      header: '',
      className: 'text-right',
      render: () => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="sm" className="!p-1.5" title="Edit"><Edit size={14} /></Button>
          <Button variant="ghost" size="sm" className="!p-1.5 text-rose-500 hover:text-rose-600" title="Delete"><Trash size={14} /></Button>
        </div>
      )
    }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-10 relative">
      
      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="mb-10">
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-3">Component Library</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Interactive catalog of React components.
          </p>
        </div>

        {/* --- ACTIONS & BUTTONS --- */}
        <div id="actions">
          <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-indigo-500 rounded-full"></span> Actions
          </h3>

          <ComponentBlock 
            title="Buttons" 
            description="Main variants for user actions."
            code={`import { Button } from '@/components/ui/Button';
import { Rocket } from 'lucide-react';

<div className="flex flex-wrap gap-4 items-center justify-center">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="primary" leftIcon={<Rocket size={18} />}>Icon</Button>
  <Button variant="primary" isLoading>Loading</Button>
</div>`}
          >
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" leftIcon={<Rocket size={18} />}>Icon</Button>
              <Button variant="primary" isLoading>Loading</Button>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Dropdown Menu"
            description="Compound component for displaying a list of actions."
            code={`import { Dropdown } from '@/components/ui/Dropdown';
import { Button } from '@/components/ui/Button';
import { ChevronRight, Edit, FileText, Trash, Settings, LogOut } from 'lucide-react';

<div className="flex justify-center h-32 items-start">
  <Dropdown>
    <Dropdown.Trigger>
      <Button variant="outline" rightIcon={<ChevronRight size={14} className="rotate-90" />}>
        Menu Actions
      </Button>
    </Dropdown.Trigger>
    <Dropdown.Content align="left">
      <Dropdown.Item icon={<Edit size={14} />}>Edit Mission</Dropdown.Item>
      <Dropdown.Item icon={<FileText size={14} />}>View Logs</Dropdown.Item>
      <Dropdown.Divider />
      <Dropdown.Item icon={<Trash size={14} />} className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20">
        Abort Mission
      </Dropdown.Item>
    </Dropdown.Content>
  </Dropdown>
</div>`}
          >
            <div className="flex justify-center h-32 items-start">
               <Dropdown>
                 <Dropdown.Trigger>
                   <Button variant="outline" rightIcon={<ChevronRight size={14} className="rotate-90" />}>
                     Menu Actions
                   </Button>
                 </Dropdown.Trigger>
                 <Dropdown.Content align="left">
                   <Dropdown.Item icon={<Edit size={14} />}>Edit Mission</Dropdown.Item>
                   <Dropdown.Item icon={<FileText size={14} />}>View Logs</Dropdown.Item>
                   <Dropdown.Divider />
                   <Dropdown.Item icon={<Trash size={14} />} className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20">
                     Abort Mission
                   </Dropdown.Item>
                 </Dropdown.Content>
               </Dropdown>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Popover"
            description="Interactive floating panel for rich content."
            code={`import { Popover } from '@/components/ui/Popover';
import { Button } from '@/components/ui/Button';
import { Sliders } from 'lucide-react';

<div className="flex justify-center h-48 items-start">
  <Popover 
    trigger={<Button variant="outline" leftIcon={<Sliders size={16} />}>Settings</Button>}
  >
    <div className="space-y-4">
      <h4 className="font-medium text-sm">View Options</h4>
      <div className="flex flex-col gap-2">
        <Checkbox label="Show Grid" defaultChecked />
        <Checkbox label="Snap to Objects" />
      </div>
      <Button size="sm" className="w-full">Apply</Button>
    </div>
  </Popover>
</div>`}
          >
            <div className="flex justify-center h-48 items-start">
              <Popover 
                trigger={<Button variant="outline" leftIcon={<Sliders size={16} />}>Settings</Button>}
              >
                <div className="space-y-4">
                  <h4 className="font-medium text-sm text-slate-900 dark:text-white">View Options</h4>
                  <Separator />
                  <div className="flex flex-col gap-2">
                    <Checkbox label="Show Grid" defaultChecked />
                    <Checkbox label="Snap to Objects" />
                  </div>
                  <Button size="sm" className="w-full">Apply</Button>
                </div>
              </Popover>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Command Palette" 
            description="Press Ctrl+K to open global command menu. (Visual demo below)"
            code={`import { CommandPalette } from '@/components/ui/Command';

// This component is usually placed at the root of your App.
<CommandPalette />

// Features:
// - Keyboard Navigation (Arrows, Enter)
// - Fuzzy Search
// - Global Shortcut (Ctrl+K)
// - Focus Trap`}
          >
            <div className="flex justify-center">
               <div className="text-center space-y-2">
                 <p className="text-sm text-slate-500">Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> or <Kbd>⌘</Kbd> + <Kbd>K</Kbd> to open.</p>
                 <Button variant="outline" size="sm" onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}>
                   Simulate Open
                 </Button>
               </div>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Selection Chip"
            description="Compact interactive elements for filtering or selection."
            code={`<div className="flex gap-2">
  <Chip label="All Systems" isActive={active === 'all'} onClick={() => setActive('all')} />
  <Chip label="Power" isActive={active === 'power'} onClick={() => setActive('power')} icon={<Zap size={12}/>} />
  <Chip label="Comms" isActive={active === 'comms'} onClick={() => setActive('comms')} icon={<Wifi size={12}/>} />
</div>`}
          >
             <div className="flex flex-wrap gap-3 justify-center">
               <Chip label="All Systems" isActive={activeChip === 'all'} onClick={() => setActiveChip('all')} />
               <Chip label="Propulsion" isActive={activeChip === 'propulsion'} onClick={() => setActiveChip('propulsion')} icon={<Rocket size={12}/>} />
               <Chip label="Comms" isActive={activeChip === 'comms'} onClick={() => setActiveChip('comms')} icon={<Wifi size={12}/>} />
               <Chip label="Filter" isActive={activeChip === 'filter'} onClick={() => setActiveChip('filter')} icon={<Filter size={12}/>} />
             </div>
          </ComponentBlock>
        </div>

        {/* --- CARD COMPOSITIONS (NEW) --- */}
        <div id="card-compositions" className="mt-16">
           <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-pink-500 rounded-full"></span> Card Compositions
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Examples of how to compose the base <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 rounded">Card</code> component into complex UI patterns.
          </p>

          <ComponentBlock
            title="Mission Highlight Card"
            description="Card with cover image and call to action."
            code={`<Card noPadding className="max-w-sm">
  <div className="h-48 bg-slate-800 relative">
    <img 
      src="https://images.unsplash.com/photo-1541185933-710f5092dd1e?auto=format&fit=crop&w=800&q=80" 
      className="w-full h-full object-cover opacity-80" 
    />
    <div className="absolute bottom-4 left-4">
      <Badge variant="success">Launching Soon</Badge>
    </div>
  </div>
  <div className="p-6">
    <h3 className="text-xl font-bold mb-2 dark:text-white">Kepler-186f Survey</h3>
    <p className="text-slate-500 text-sm mb-4">Deep space telemetry mission to the habitable zone of the Cygnus constellation.</p>
    <Button className="w-full">View Mission Plan</Button>
  </div>
</Card>`}
          >
            <div className="flex justify-center">
              <Card noPadding className="max-w-sm w-full">
                <div className="h-48 bg-slate-800 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1541185933-710f5092dd1e?auto=format&fit=crop&w=800&q=80" 
                    alt="Space"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <Badge variant="success">Launching Soon</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold mb-2 text-slate-900 dark:text-white">Kepler-186f Survey</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    Deep space telemetry mission to the habitable zone of the Cygnus constellation. 
                    Primary objective: Atmospheric analysis.
                  </p>
                  <Button className="w-full" rightIcon={<ChevronRight size={16} />}>View Mission Plan</Button>
                </div>
              </Card>
            </div>
          </ComponentBlock>

          <ComponentBlock
            title="Tier / Pricing Card"
            description="Complex layout with header, features list, and footer."
            code={`<Card className="max-w-sm text-center relative overflow-hidden">
  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
  <h3 className="font-display font-bold text-lg text-indigo-500 mb-2">Voyager Plan</h3>
  <div className="text-4xl font-bold mb-6 dark:text-white">
    $299<span className="text-sm font-normal text-slate-500">/mo</span>
  </div>
  
  <Separator className="mb-6" />
  
  <ul className="space-y-3 text-sm text-left mb-8">
    <li className="flex gap-2"><Check size={16} className="text-emerald-500" /> All telemetry data</li>
    <li className="flex gap-2"><Check size={16} className="text-emerald-500" /> 4 Active Satellites</li>
    <li className="flex gap-2"><Check size={16} className="text-emerald-500" /> Priority Support</li>
  </ul>
  
  <Button variant="primary" className="w-full">Subscribe</Button>
</Card>`}
          >
            <div className="flex justify-center">
              <Card className="max-w-sm w-full text-center relative overflow-hidden border-indigo-200 dark:border-indigo-500/20">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                <div className="pt-2">
                  <h3 className="font-display font-bold text-lg text-indigo-600 dark:text-indigo-400 mb-1">Voyager Plan</h3>
                  <p className="text-xs text-slate-500 mb-4">For growing space agencies</p>
                  <div className="text-4xl font-bold mb-6 text-slate-900 dark:text-white">
                    $299<span className="text-sm font-normal text-slate-500">/mo</span>
                  </div>
                  
                  <Separator className="mb-6" />
                  
                  <ul className="space-y-3 text-sm text-left mb-8 text-slate-600 dark:text-slate-300">
                    <li className="flex gap-3"><div className="mt-0.5 p-0.5 bg-emerald-100 dark:bg-emerald-500/20 rounded-full text-emerald-600 dark:text-emerald-400"><Check size={12} strokeWidth={3} /></div> Unlimited telemetry data</li>
                    <li className="flex gap-3"><div className="mt-0.5 p-0.5 bg-emerald-100 dark:bg-emerald-500/20 rounded-full text-emerald-600 dark:text-emerald-400"><Check size={12} strokeWidth={3} /></div> 4 Active Satellites</li>
                    <li className="flex gap-3"><div className="mt-0.5 p-0.5 bg-emerald-100 dark:bg-emerald-500/20 rounded-full text-emerald-600 dark:text-emerald-400"><Check size={12} strokeWidth={3} /></div> 24/7 Ground Control</li>
                    <li className="flex gap-3"><div className="mt-0.5 p-0.5 bg-emerald-100 dark:bg-emerald-500/20 rounded-full text-emerald-600 dark:text-emerald-400"><Check size={12} strokeWidth={3} /></div> Neural Link Access</li>
                  </ul>
                  
                  <Button variant="primary" className="w-full shadow-lg shadow-indigo-500/20">Subscribe Now</Button>
                </div>
              </Card>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Corner Frame"
            description="Decorative container with futuristic corner borders."
            code={`<CornerFrame borderColor="border-cyan-500">
  <div className="text-center">
    <h3 className="font-bold">TARGET LOCKED</h3>
    <p className="text-xs text-cyan-600">Distance: 450km</p>
  </div>
</CornerFrame>`}
          >
             <div className="flex justify-center">
               <CornerFrame borderColor="border-indigo-500" className="w-64 text-center">
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">SYSTEM READY</h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1">Waiting for command...</p>
               </CornerFrame>
             </div>
          </ComponentBlock>
        </div>

        {/* --- FORMS --- */}
        <div id="forms" className="mt-16">
           <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-purple-500 rounded-full"></span> Forms
          </h3>

          <ComponentBlock 
            title="Input Fields"
            description="Standard text inputs with icon support and error states."
            code={`import { Input } from '@/components/ui/Input';
import { User } from 'lucide-react';

<div className="max-w-md mx-auto space-y-4 w-full">
  <Input label="Mission Name" placeholder="e.g. Artemis II" />
  <Input label="Commander" icon={<User size={16} />} placeholder="Pilot Name" />
  <Input label="Error Code" defaultValue="ERR-404" error="Invalid code" />
</div>`}
          >
            <div className="max-w-md mx-auto space-y-4 w-full">
              <Input label="Mission Name" placeholder="e.g. Artemis II" />
              <Input label="Commander" icon={<User size={16} />} placeholder="Pilot Name" />
              <Input label="Error Code" defaultValue="ERR-404" error="Invalid code" />
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Select & Textarea"
            description="Elements for selections and multi-line text."
            code={`import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

<div className="max-w-md mx-auto space-y-4 w-full">
  <Select 
    label="Propulsion Type"
    options={[
      { value: 'ion', label: 'Ion Propulsion' },
      { value: 'chemical', label: 'Liquid Chemical' },
      { value: 'nuclear', label: 'Nuclear Thermal' },
    ]}
  />
  <Textarea label="Flight Log" placeholder="Enter mission details..." />
</div>`}
          >
             <div className="max-w-md mx-auto space-y-4 w-full">
              <Select 
                label="Propulsion Type"
                options={[
                  { value: 'ion', label: 'Ion Propulsion' },
                  { value: 'chemical', label: 'Liquid Chemical' },
                  { value: 'nuclear', label: 'Nuclear Thermal' },
                ]}
              />
              <Textarea label="Flight Log" placeholder="Enter mission details..." />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Multi Select (Searchable)"
            description="Advanced select with search, tags and bulk actions."
            code={`import { MultiSelect, MultiSelectOption } from '@/components/ui/MultiSelect';

const [selectedPlanets, setSelectedPlanets] = useState<string[]>(['earth', 'mars']);

const planetOptions: MultiSelectOption[] = [
  { value: 'mercury', label: 'Mercury' },
  { value: 'venus', label: 'Venus' },
  { value: 'earth', label: 'Earth' },
  // ... more options
];

<div className="max-w-md mx-auto w-full min-h-[120px]">
  <MultiSelect 
    label="Target Planets"
    placeholder="Select planets..."
    options={planetOptions}
    value={selectedPlanets}
    onChange={setSelectedPlanets}
  />
  <p className="mt-4 text-xs text-slate-400">
    Selected IDs: {selectedPlanets.join(', ')}
  </p>
</div>`}
          >
             <div className="max-w-md mx-auto w-full min-h-[120px]">
               <MultiSelect 
                 label="Target Planets"
                 placeholder="Select planets..."
                 options={planetOptions}
                 value={selectedPlanets}
                 onChange={setSelectedPlanets}
               />
               <p className="mt-4 text-xs text-slate-400">
                 Selected IDs: {selectedPlanets.join(', ')}
               </p>
             </div>
          </ComponentBlock>

          <ComponentBlock 
             title="Interactive Controls"
             description="Sliders, Toggles, Radios and Checkboxes."
             code={`import { Switch, Slider, Checkbox, Radio } from '@/components/ui/Controls';

<div className="max-w-md mx-auto space-y-6 w-full">
  <div className="flex gap-8">
    <Switch checked={switchOn} onChange={setSwitchOn} label="Auxiliary System" />
    <Switch checked={true} onChange={() => {}} label="Locked" disabled />
  </div>
  
  <Slider label={\`Thrust Power (\${sliderValue}%)\`} value={sliderValue} onChange={(e) => setSliderValue(Number(e.target.value))} />
  
  <div className="flex flex-col gap-3">
    <Checkbox label="Engine Verification (Checkbox)" defaultChecked />
    <div className="flex gap-4">
      <Radio 
        name="mode" 
        label="Manual Mode" 
        checked={radioVal === 'manual'} 
        onChange={() => setRadioVal('manual')} 
      />
      <Radio 
        name="mode" 
        label="Automatic Mode" 
        checked={radioVal === 'auto'} 
        onChange={() => setRadioVal('auto')} 
      />
    </div>
  </div>
</div>`}
          >
            <div className="max-w-md mx-auto space-y-6 w-full">
              <div className="flex gap-8">
                <Switch checked={switchOn} onChange={setSwitchOn} label="Auxiliary System" />
                <Switch checked={true} onChange={() => {}} label="Locked" disabled />
              </div>
              <Slider label={`Thrust Power (${sliderValue}%)`} value={sliderValue} onChange={(e) => setSliderValue(Number(e.target.value))} />
              <div className="flex flex-col gap-3">
                <Checkbox label="Engine Verification (Checkbox)" defaultChecked />
                <div className="flex gap-4">
                  <Radio 
                    name="mode" 
                    label="Manual Mode" 
                    checked={radioVal === 'manual'} 
                    onChange={() => setRadioVal('manual')} 
                  />
                  <Radio 
                    name="mode" 
                    label="Automatic Mode" 
                    checked={radioVal === 'auto'} 
                    onChange={() => setRadioVal('auto')} 
                  />
                </div>
              </div>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Knob Control"
            description="Rotary dial for precision adjustments."
            code={`<Knob value={val} onChange={setVal} label="Volume" />`}
          >
             <div className="flex justify-center">
               <Knob value={knobValue} onChange={setKnobValue} label="GAIN" />
             </div>
          </ComponentBlock>
        </div>

        {/* --- NAVIGATION --- */}
        <div id="navigation" className="mt-16">
          <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-cyan-500 rounded-full"></span> Navigation
          </h3>

           <ComponentBlock 
             title="Breadcrumbs"
             description="Hierarchical navigation path."
             code={`import { Breadcrumb } from '@/components/ui/Breadcrumb';

<Breadcrumb 
  items={[
    { label: 'Missions', href: '#' },
    { label: 'Apollo 11', href: '#' },
    { label: 'Telemetry' }
  ]} 
/>`}
           >
              <Breadcrumb 
                items={[
                  { label: 'Missions', href: '#' },
                  { label: 'Apollo 11', href: '#' },
                  { label: 'Telemetry' }
                ]} 
              />
           </ComponentBlock>

           <ComponentBlock 
             title="Tabs"
             description="Tabs to toggle content in the same context."
             code={`import { Tabs } from '@/components/ui/Tabs';

const [activeTab, setActiveTab] = useState('tab1');

<Tabs 
  activeTab={activeTab} 
  onChange={setActiveTab}
  tabs={[
    { id: 'tab1', label: 'General' },
    { id: 'tab2', label: 'Logs' },
    { id: 'tab3', label: 'Settings' },
  ]}
/>
<div className="mt-4 p-4 bg-slate-50 dark:bg-slate-900 rounded border border-slate-100 dark:border-slate-800 text-sm text-slate-500 text-center">
  Content of: {activeTab}
</div>`}
           >
              <Tabs 
                activeTab={activeTab} 
                onChange={setActiveTab}
                tabs={[
                  { id: 'tab1', label: 'General' },
                  { id: 'tab2', label: 'Logs' },
                  { id: 'tab3', label: 'Settings' },
                ]}
              />
              <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-900 rounded border border-slate-100 dark:border-slate-800 text-sm text-slate-500 text-center">
                Content of: {activeTab}
              </div>
           </ComponentBlock>

           <ComponentBlock 
             title="Stepper"
             description="Linear progress indicator for multi-step processes."
             code={`import { Stepper } from '@/components/ui/Stepper';

const steps = [
  { label: 'Preparation', description: 'Checks' },
  { label: 'Ignition', description: 'Engines' },
  { label: 'Orbit', description: 'Stable' },
];

<div className="w-full max-w-lg mx-auto py-4">
  <Stepper steps={steps} currentStep={currentStep} />
  <div className="flex justify-between mt-8">
    <Button size="sm" variant="outline" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>Previous</Button>
    <Button size="sm" onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))} disabled={currentStep === steps.length - 1}>Next</Button>
  </div>
</div>`}
           >
              <div className="w-full max-w-lg mx-auto py-4">
                 <Stepper steps={steps} currentStep={currentStep} />
                 <div className="flex justify-between mt-8">
                   <Button size="sm" variant="outline" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>Previous</Button>
                   <Button size="sm" onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))} disabled={currentStep === steps.length - 1}>Next</Button>
                 </div>
              </div>
           </ComponentBlock>

           <ComponentBlock 
             title="Pagination" 
             description="Navigation for large data sets (isolated component)."
             code={`import { Pagination } from '@/components/ui/Pagination';

<div className="flex justify-center">
  <Pagination currentPage={currentPage} totalPages={10} onPageChange={setCurrentPage} />
</div>`}
           >
              <div className="flex justify-center">
                <Pagination currentPage={currentPage} totalPages={10} onPageChange={setCurrentPage} />
              </div>
           </ComponentBlock>
        </div>

        {/* --- DATA DISPLAY --- */}
        <div id="data-display" className="mt-16">
           <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-emerald-500 rounded-full"></span> Data Display
          </h3>

          <ComponentBlock 
             title="Smart Data Table"
             description="Table with search, sort, pagination and custom rendering."
             code={`import { DataTable, Column } from '@/components/ui/Table';

interface Mission {
  id: string;
  name: string;
  rocket: string;
  status: 'active' | 'success' | 'warning' | 'error';
  crew: number;
  budget: string;
}

const columns: Column<Mission>[] = [
  { key: 'name', header: 'Mission', sortable: true, className: 'font-medium text-slate-900 dark:text-white' },
  { key: 'rocket', header: 'Rocket', sortable: true },
  { 
    key: 'status', 
    header: 'Status', 
    sortable: true,
    render: (item) => <Badge>{item.status}</Badge> 
  },
  { key: 'crew', header: 'Crew', sortable: true, className: 'text-right' },
  { key: 'budget', header: 'Budget', sortable: true, className: 'text-right font-mono' },
];

const data = [
  { id: '1', name: 'Artemis I', rocket: 'SLS', status: 'success', crew: 0, budget: '$4.1B' },
  // ... more data
];

<div className="w-full">
  <DataTable 
    data={data} 
    columns={columns} 
    pageSize={5}
    searchPlaceholder="Search by mission, rocket or crew..."
  />
</div>`}
          >
             <div className="w-full">
               <DataTable 
                 data={missions} 
                 columns={columns} 
                 pageSize={5}
                 searchPlaceholder="Search by mission, rocket or crew..."
               />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Card"
            description="Main container for grouped content."
            code={`import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

<div className="max-w-md mx-auto w-full">
  <Card 
    title="Module Status" 
    subtitle="Last update: 10m ago"
    action={<Button size="sm" variant="outline">Refresh</Button>}
  >
    <p className="text-slate-600 dark:text-slate-400">All systems nominal. Cabin pressure stable at 101.3 kPa.</p>
  </Card>
</div>`}
          >
            <div className="max-w-md mx-auto w-full">
              <Card 
                title="Module Status" 
                subtitle="Last update: 10m ago"
                action={<Button size="sm" variant="outline">Refresh</Button>}
              >
                <p className="text-slate-600 dark:text-slate-400">All systems nominal. Cabin pressure stable at 101.3 kPa.</p>
              </Card>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Stat Card"
            description="Key performance indicator widget with icon and trend."
            code={`import { StatCard } from '@/components/ui/StatCard';
import { Activity } from 'lucide-react';

<div className="max-w-md mx-auto w-full">
  <StatCard 
    title="Total Flights" 
    value="142" 
    subtext="+4 this month" 
    icon={<Activity size={20} className="text-cyan-600 dark:text-cyan-400" />}
    color="bg-cyan-500"
  />
</div>`}
          >
            <div className="max-w-md mx-auto w-full">
               <StatCard 
                 title="Total Flights" 
                 value="142" 
                 subtext="+4 this month" 
                 icon={<Activity size={20} className="text-cyan-600 dark:text-cyan-400" />}
                 color="bg-cyan-500"
               />
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Timeline"
            description="Vertical list of events."
            code={`import { Timeline } from '@/components/ui/Timeline';

<div className="w-full max-w-md">
  <Timeline 
    items={[
      { id: '1', date: '2024-05-15', title: 'Mission Start', description: 'T-Minus 0', status: 'success' },
      { id: '2', date: '2024-05-16', title: 'Anomaly', description: 'Minor pressure fluctuation', status: 'warning' },
      { id: '3', date: '2024-05-18', title: 'Correction', status: 'info' }
    ]} 
  />
</div>`}
          >
             <div className="w-full max-w-md">
               <Timeline 
                 items={[
                   { id: '1', date: '2024-05-15', title: 'Mission Start', description: 'T-Minus 0', status: 'success' },
                   { id: '2', date: '2024-05-16', title: 'Anomaly', description: 'Minor pressure fluctuation', status: 'warning' },
                   { id: '3', date: '2024-05-18', title: 'Correction', status: 'info' }
                 ]} 
               />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Person Card"
            description="Profile summary for crew members."
            code={`import { PersonCard } from '@/components/ui/PersonCard';

<div className="w-full max-w-md">
  <PersonCard 
    name="Sarah Jensen" 
    role="Mission Commander" 
    mission="Artemis V"
    status="active"
    stats={[{ label: 'HR', value: '60' }, { label: 'O2', value: '98%' }]}
  />
</div>`}
          >
             <div className="w-full max-w-md">
               <PersonCard 
                 name="Sarah Jensen" 
                 role="Mission Commander" 
                 mission="Artemis V"
                 status="active"
                 stats={[{ label: 'HR', value: '60' }, { label: 'O2', value: '98%' }]}
               />
             </div>
          </ComponentBlock>

          <ComponentBlock 
             title="Badges, Tags & Avatars"
             description="Status indicators, interactive tags and user representations."
             code={`import { Badge, Avatar, Tag } from '@/components/ui/Data';

<div className="flex flex-col items-center gap-8">
  <div className="flex gap-4 items-center">
    <Badge variant="success">Active</Badge>
    <Badge variant="warning">Waiting</Badge>
    <Badge variant="error">Critical</Badge>
  </div>
  
  <div className="flex gap-2 items-center">
    {tags.map(tag => (
      <Tag key={tag} label={tag} onRemove={() => handleRemoveTag(tag)} />
    ))}
  </div>
  
  <div className="flex items-end gap-4">
    <Avatar fallback="SM" size="sm" />
    <Avatar fallback="MD" size="md" status="online" />
    <Avatar fallback="LG" size="lg" status="busy" />
    <Avatar fallback="XL" size="xl" status="offline" />
  </div>
</div>`}
          >
             <div className="flex flex-col items-center gap-8">
               <div className="flex gap-4 items-center">
                 <Badge variant="success">Active</Badge>
                 <Badge variant="warning">Waiting</Badge>
                 <Badge variant="error">Critical</Badge>
               </div>
               <div className="flex gap-2 items-center">
                 {tags.map(tag => (
                   <Tag key={tag} label={tag} onRemove={() => handleRemoveTag(tag)} />
                 ))}
                 {tags.length === 0 && <Button size="sm" variant="ghost" onClick={() => setTags(['React', 'Tailwind', 'Vite'])}>Reset Tags</Button>}
               </div>
               <div className="flex items-end gap-4">
                 <Avatar fallback="SM" size="sm" />
                 <Avatar fallback="MD" size="md" status="online" />
                 <Avatar fallback="LG" size="lg" status="busy" />
                 <Avatar fallback="XL" size="xl" status="offline" />
               </div>
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Accordion"
            description="Collapsible list for managing large amounts of information."
            code={`import { Accordion } from '@/components/ui/Accordion';

<div className="max-w-md mx-auto w-full">
  <Accordion 
    items={[
      { id: '1', title: 'Phase 1: Launch', content: 'Ignition sequence completed. Main engines at 104%.' },
      { id: '2', title: 'Phase 2: Orbital Insertion', content: 'Apogee: 200km, Perigee: 180km. Inclination 28.5 degrees.' },
      { id: '3', title: 'Phase 3: Docking', content: 'Final approach to ISS initiated. Relative velocity 0.5 m/s.' },
    ]}
  />
</div>`}
          >
             <div className="max-w-md mx-auto w-full">
              <Accordion 
                items={[
                  { id: '1', title: 'Phase 1: Launch', content: 'Ignition sequence completed. Main engines at 104%.' },
                  { id: '2', title: 'Phase 2: Orbital Insertion', content: 'Apogee: 200km, Perigee: 180km. Inclination 28.5 degrees.' },
                  { id: '3', title: 'Phase 3: Docking', content: 'Final approach to ISS initiated. Relative velocity 0.5 m/s.' },
                ]}
              />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Tooltip"
            description="Contextual information on hover."
            code={`import { Tooltip } from '@/components/ui/Tooltip';

<div className="flex gap-8 justify-center">
  <Tooltip content="Top Tooltip" position="top">
    <Button variant="outline">Hover Top</Button>
  </Tooltip>
  <Tooltip content="Bottom Tooltip" position="bottom">
    <Button variant="outline">Hover Bottom</Button>
  </Tooltip>
</div>`}
          >
            <div className="flex gap-8 justify-center">
              <Tooltip content="Top Tooltip" position="top">
                <Button variant="outline">Hover Top</Button>
              </Tooltip>
              <Tooltip content="Bottom Tooltip" position="bottom">
                <Button variant="outline">Hover Bottom</Button>
              </Tooltip>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Alert Ticker"
            description="Scrolling alert for important system announcements."
            code={`<Ticker 
  messages={['Warning: Solar Flare', 'System Update Required']} 
  variant="warning" 
/>`}
          >
             <div className="w-full">
               <Ticker 
                 messages={[
                   'WARNING: Solar Flare Activity Detected',
                   'SYSTEM UPDATE REQUIRED: Version 2.4.1',
                   'DOCKING BAY 3: Maintenance Scheduled'
                 ]} 
                 variant="warning" 
               />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Typing Text"
            description="Animated text effect for terminals or logs."
            code={`<TypingText text="Initializing main thrusters..." speed={50} />`}
          >
             <div className="font-mono text-sm bg-slate-900 p-4 rounded text-emerald-500">
               <span className="text-slate-500 mr-2">$</span>
               <TypingText text="systemctl start engines.service" speed={80} />
             </div>
          </ComponentBlock>
        </div>

        {/* --- FEEDBACK --- */}
        <div id="feedback" className="mt-16">
          <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-amber-500 rounded-full"></span> Feedback
          </h3>

          <ComponentBlock 
            title="Toast Notifications"
            description="Temporary notifications triggered programmatically."
            code={`import { useToast } from '@/components/ui/Toast';

const { addToast } = useToast();

<div className="flex gap-4 flex-wrap justify-center">
  <Button onClick={() => addToast({ title: 'Operation Successful', description: 'Data has been synced.', variant: 'success' })}>
    Success Toast
  </Button>
  <Button variant="secondary" onClick={() => addToast({ title: 'New Message', description: 'Houston has a problem.', variant: 'info' })}>
    Info Toast
  </Button>
  <Button variant="danger" onClick={() => addToast({ title: 'System Error', description: 'Connection lost.', variant: 'error' })}>
    Error Toast
  </Button>
</div>`}
          >
            <div className="flex gap-4 flex-wrap justify-center">
              <Button onClick={() => addToast({ title: 'Operation Successful', description: 'Data has been synced to the server.', variant: 'success' })}>
                Success Toast
              </Button>
              <Button variant="secondary" onClick={() => addToast({ title: 'New Message', description: 'Houston has a problem.', variant: 'info' })}>
                Info Toast
              </Button>
              <Button variant="danger" onClick={() => addToast({ title: 'System Error', description: 'Connection lost to Module A.', variant: 'error' })}>
                Error Toast
              </Button>
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Alerts"
            description="Highlighted messages to communicate important states."
            code={`import { Alert } from '@/components/ui/Alert';

<div className="max-w-xl mx-auto space-y-4 w-full">
  <Alert title="Information" description="New firmware update available." variant="info" onClose={() => {}} />
  <Alert title="Success" description="Rocket reached desired orbit." variant="success" />
  <Alert title="Warning" description="Oxygen levels below 20%." variant="warning" />
  <Alert title="Critical Error" description="Engine 3 failure. Abort mission." variant="error" />
</div>`}
          >
             <div className="max-w-xl mx-auto space-y-4 w-full">
                <Alert title="Information" description="New firmware update available." variant="info" onClose={() => {}} />
                <Alert title="Success" description="Rocket reached desired orbit." variant="success" />
                <Alert title="Warning" description="Oxygen levels below 20%." variant="warning" />
                <Alert title="Critical Error" description="Engine 3 failure. Abort mission." variant="error" />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Progress Bar"
            description="Visual indicators of progress or capacity."
            code={`import { ProgressBar } from '@/components/ui/ProgressBar';

<div className="max-w-md mx-auto space-y-6 w-full">
  <ProgressBar value={75} label="Fuel Load" showValue variant="gradient" />
  <ProgressBar value={45} label="Hull Integrity" showValue variant="primary" />
  <ProgressBar value={15} label="Emergency Reserves" variant="error" animated />
</div>`}
          >
            <div className="max-w-md mx-auto space-y-6 w-full">
               <ProgressBar value={75} label="Fuel Load" showValue variant="gradient" />
               <ProgressBar value={45} label="Hull Integrity" showValue variant="primary" />
               <ProgressBar value={15} label="Emergency Reserves" variant="error" animated />
            </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Skeleton"
            description="Loading states to improve speed perception."
            code={`import { Skeleton } from '@/components/ui/Skeleton';

<div className="max-w-md mx-auto w-full p-4 border border-slate-200 dark:border-slate-800 rounded-lg">
  <div className="flex items-center gap-4">
    <Skeleton variant="circular" width={48} height={48} />
    <div className="space-y-2 flex-1">
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" />
    </div>
  </div>
  <div className="mt-4 space-y-2">
    <Skeleton variant="text" />
    <Skeleton variant="text" />
    <Skeleton variant="text" width="40%" />
  </div>
</div>`}
          >
             <div className="max-w-md mx-auto w-full p-4 border border-slate-200 dark:border-slate-800 rounded-lg">
               <div className="flex items-center gap-4">
                  <Skeleton variant="circular" width={48} height={48} />
                  <div className="space-y-2 flex-1">
                    <Skeleton variant="text" />
                    <Skeleton variant="text" width="80%" />
                  </div>
               </div>
               <div className="mt-4 space-y-2">
                 <Skeleton variant="text" />
                 <Skeleton variant="text" />
                 <Skeleton variant="text" width="40%" />
               </div>
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Signal Waveform"
            description="Animated signal visualization bars."
            code={`<Waveform bars={8} active height={32} />`}
          >
             <div className="flex justify-center items-end gap-8 h-12">
               <Waveform bars={5} active color="bg-emerald-500" />
               <Waveform bars={8} active color="bg-indigo-500" height={40} />
               <Waveform bars={5} active color="bg-rose-500" />
             </div>
          </ComponentBlock>
        </div>

        {/* --- OVERLAYS --- */}
        <div id="overlays" className="mt-16 mb-24">
           <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-1 bg-rose-500 rounded-full"></span> Overlays
          </h3>

          <ComponentBlock 
            title="Modal"
            description="Popup windows to confirm actions or show critical information."
            code={`import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

const [isOpen, setIsOpen] = useState(false);

<div className="flex justify-center">
  <Button onClick={() => setModalOpen(true)}>Open Demo Modal</Button>
</div>

{/* Modal Component placed at root level usually */}
<Modal 
  isOpen={isOpen} 
  onClose={() => setIsOpen(false)}
  title="Confirm Launch"
  footer={
    <>
      <Button variant="ghost" onClick={close}>Cancel</Button>
      <Button onClick={confirm}>Confirm Sequence</Button>
    </>
  }
>
  <div className="space-y-4">
    <p>Are you sure you want to initiate the launch sequence?</p>
    <Alert variant="warning" title="Caution" description="This action is irreversible." />
  </div>
</Modal>`}
          >
             <div className="flex justify-center">
               <Button onClick={() => setModalOpen(true)}>Open Demo Modal</Button>
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Drawer"
            description="Sliding side panel for settings or details."
            code={`import { Drawer } from '@/components/ui/Drawer';

const [isOpen, setIsOpen] = useState(false);

<div className="flex justify-center">
  <Button onClick={() => setDrawerOpen(true)}>Open Side Panel</Button>
</div>

<Drawer 
  isOpen={isOpen} 
  onClose={close} 
  title="Mission Configuration"
  footer={...buttons}
>
  <div className="space-y-6">
    <Input label="Mission ID" defaultValue="ART-2024-X" />
    {/* More content... */}
  </div>
</Drawer>`}
          >
             <div className="flex justify-center">
               <Button onClick={() => setDrawerOpen(true)}>Open Side Panel</Button>
             </div>
          </ComponentBlock>
        </div>

        {/* --- MISSION CONTROL --- */}
        <div id="mission-control" className="mt-16 mb-24">
           <h3 className="text-xl font-display font-medium text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Rocket className="text-indigo-500" size={24} /> Mission Control
          </h3>

          <div className="grid lg:grid-cols-2 gap-8">
            <ComponentBlock 
              title="Circular Progress"
              description="Radial indicators for gauges."
              code={`<CircularProgress value={75} showValue />`}
            >
               <div className="flex justify-center">
                 <CircularProgress value={75} showValue />
               </div>
            </ComponentBlock>

            <ComponentBlock 
              title="Signal Indicator"
              description="Meter for signal strength or levels."
              code={`<SignalIndicator level={3} max={4} label="Signal" />`}
            >
               <div className="flex justify-center">
                 <SignalIndicator level={3} max={4} label="Signal" />
               </div>
            </ComponentBlock>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <ComponentBlock 
              title="Compass"
              description="Simple directional indicator."
              code={`<Compass heading={45} />`}
            >
               <div className="flex justify-center">
                 <Compass heading={45} />
               </div>
            </ComponentBlock>

            <ComponentBlock 
              title="Battery"
              description="Power level indicator with charging state."
              code={`<Battery level={60} charging showLabel />`}
            >
               <div className="flex flex-col items-center gap-4 justify-center">
                 <Battery level={100} showLabel />
                 <Battery level={50} charging showLabel />
                 <Battery level={10} showLabel />
               </div>
            </ComponentBlock>
          </div>

          <ComponentBlock 
            title="Radar"
            description="Active scanning visualization with dynamic blips."
            code={`import { Radar } from '@/components/ui/Radar';

<Radar 
  size={200} 
  blips={[
    { angle: 45, distance: 0.5, color: 'bg-rose-500' },
    { angle: 180, distance: 0.8, color: 'bg-amber-500' }
  ]} 
/>`}
          >
             <div className="flex justify-center py-4">
               <Radar 
                 size={240} 
                 blips={[
                   { angle: 45, distance: 0.5, color: 'bg-rose-500' },
                   { angle: 180, distance: 0.8, color: 'bg-amber-500' },
                   { angle: 290, distance: 0.3, color: 'bg-cyan-500' }
                 ]} 
               />
             </div>
          </ComponentBlock>

          <div className="grid lg:grid-cols-2 gap-8">
            <ComponentBlock 
              title="Throttle Control"
              description="Vertical slider for engine thrust."
              code={`<Throttle value={throttleVal} onChange={setThrottleVal} label="Main Engine" />`}
            >
               <div className="flex justify-center">
                 <Throttle value={throttleVal} onChange={setThrottleVal} label="Main Engine" />
                 <div className="ml-8 flex flex-col justify-end pb-6">
                    <span className="text-2xl font-mono font-bold text-indigo-500">{throttleVal}%</span>
                 </div>
               </div>
            </ComponentBlock>

            <ComponentBlock 
              title="Security Keypad"
              description="Numeric input for secure terminals."
              code={`<Keypad 
  onKeyPress={(k) => setCode(prev => prev + k)} 
  onDelete={() => setCode('')} 
  onSubmit={submit} 
/>`}
            >
               <div className="flex flex-col items-center gap-4">
                 <div className="bg-slate-900 text-emerald-500 font-mono text-xl p-3 rounded w-full text-center tracking-[0.5em]">
                    {keypadCode.padEnd(6, '•')}
                 </div>
                 <Keypad 
                   onKeyPress={handleKeypadPress}
                   onDelete={() => setKeypadCode('')}
                   onSubmit={() => { addToast({ title: "Access Granted", variant: 'success' }); setKeypadCode(''); }}
                 />
               </div>
            </ComponentBlock>
          </div>

          <ComponentBlock 
            title="Data List"
            description="Technical specification listing with dotted leaders."
            code={`import { DataList } from '@/components/ui/DataList';

<DataList 
  data={[
    { label: 'Mass', value: '1,204 kg' },
    { label: 'Delta-V', value: '4.2 km/s' },
    { label: 'Power', value: <Badge size="sm" variant="success">ONLINE</Badge> }
  ]} 
/>`}
          >
             <div className="max-w-sm mx-auto w-full">
               <DataList 
                 data={[
                   { label: 'Dry Mass', value: '1,204 kg' },
                   { label: 'Propellant', value: '8,500 kg' },
                   { label: 'Delta-V', value: '4.2 km/s' },
                   { label: 'Core Status', value: <Badge size="sm" variant="success">ONLINE</Badge> }
                 ]} 
               />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Orbit Viewer"
            description="Visual representation of orbital mechanics."
            code={`<OrbitViewer progress={orbitProgress} />`}
          >
             <div className="flex flex-col items-center gap-6">
               <OrbitViewer progress={orbitProgress} />
               <Slider 
                 value={orbitProgress} 
                 onChange={(e) => setOrbitProgress(Number(e.target.value))} 
                 label="Orbital Position"
               />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Indicator Light"
            description="Status LEDs with blink and pulse states."
            code={`<div className="flex gap-4">
  <Indicator status="on" color="green" label="Power" />
  <Indicator status="busy" color="amber" label="Data" />
  <Indicator status="blink" color="red" label="Error" />
</div>`}
          >
             <div className="flex gap-8 justify-center">
               <Indicator status="on" color="green" label="Power" />
               <Indicator status="busy" color="amber" label="Processing" />
               <Indicator status="blink" color="red" label="Warning" />
               <Indicator status="off" color="blue" label="Standby" />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="LCD Screen"
            description="Retro-style text display for metrics."
            code={`<LCDScreen text="12,450" label="Velocity" />`}
          >
             <div className="flex gap-4 justify-center">
               <LCDScreen text="12,450 km/h" label="Velocity" />
               <LCDScreen text="04:22:19" label="Mission Time" />
             </div>
          </ComponentBlock>

          {/* ... Other existing mission control components ... */}
          <ComponentBlock 
            title="Terminal Log"
            description="Console-like output for system messages and logs."
            code={`<Terminal logs={logs} />`}
          >
             <div className="w-full max-w-2xl mx-auto">
               <Terminal logs={sampleLogs} title="COMM_LINK_01" maxHeight="200px" />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Launch Countdown"
            description="High-visibility timer for mission critical events."
            code={`<CountDown targetDate={launchDate} size="lg" />`}
          >
             <div className="flex flex-col items-center gap-8">
               <CountDown targetDate={launchDate} size="lg" />
               <Separator className="w-1/2" />
               <CountDown targetDate={launchDate} size="sm" />
             </div>
          </ComponentBlock>

          <ComponentBlock 
            title="Segmented Control"
            description="Toggle for switching between mutually exclusive views or states."
            code={`<SegmentedControl 
  value={viewMode}
  onChange={setViewMode}
  options={[{ value: '2d', label: '2D' }, { value: '3d', label: '3D' }]}
/>`}
          >
             <div className="flex flex-col gap-4 items-center">
               <SegmentedControl 
                 value={viewMode}
                 onChange={setViewMode}
                 options={[
                   { value: '2d', label: '2D View', icon: <Box size={14} /> },
                   { value: '3d', label: '3D View', icon: <Box size={14} /> },
                   { value: 'data', label: 'Raw Data', icon: <Activity size={14} /> },
                 ]}
               />
             </div>
          </ComponentBlock>

        </div>

      </div>

      {/* Sticky Sidebar Navigation */}
      <aside className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-8 border-l border-slate-200 dark:border-white/10 pl-6 max-h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
          <h5 className="text-xs font-semibold text-slate-800 dark:text-white uppercase tracking-wider mb-4">Categories</h5>
          <nav className="space-y-1">
            <SubMenuLink href="#actions" label="Actions" />
            <SubMenuLink href="#card-compositions" label="Cards & Comps" />
            <SubMenuLink href="#forms" label="Forms" />
            <SubMenuLink href="#navigation" label="Navigation" />
            <SubMenuLink href="#data-display" label="Data" />
            <SubMenuLink href="#feedback" label="Feedback" />
            <SubMenuLink href="#overlays" label="Overlays" />
            <SubMenuLink href="#mission-control" label="Mission Control" />
          </nav>
          
          <h5 className="text-xs font-semibold text-slate-800 dark:text-white uppercase tracking-wider mb-4 mt-8">Components</h5>
          <div className="text-xs text-slate-500 space-y-2 pr-2">
            <a href="#buttons" className="block hover:text-indigo-500 transition-colors">Buttons</a>
            <a href="#dropdown-menu" className="block hover:text-indigo-500 transition-colors">Dropdown</a>
            <a href="#popover" className="block hover:text-indigo-500 transition-colors">Popover</a>
            <a href="#command-palette" className="block hover:text-indigo-500 transition-colors">Command</a>
            <a href="#selection-chip" className="block hover:text-indigo-500 transition-colors">Selection Chip</a>
            
            <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
            
            <a href="#mission-highlight-card" className="block hover:text-indigo-500 transition-colors">Card: Highlight</a>
            <a href="#tier-/-pricing-card" className="block hover:text-indigo-500 transition-colors">Card: Pricing</a>
            <a href="#corner-frame" className="block hover:text-indigo-500 transition-colors">Corner Frame</a>
            
            <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
            
            <a href="#input-fields" className="block hover:text-indigo-500 transition-colors">Inputs</a>
            <a href="#select-&-textarea" className="block hover:text-indigo-500 transition-colors">Select & Area</a>
            <a href="#multi-select-(searchable)" className="block hover:text-indigo-500 transition-colors">Multi Select</a>
            <a href="#interactive-controls" className="block hover:text-indigo-500 transition-colors">Controls</a>
            <a href="#knob-control" className="block hover:text-indigo-500 transition-colors">Knob</a>
            
            <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
            
            <a href="#breadcrumbs" className="block hover:text-indigo-500 transition-colors">Breadcrumbs</a>
            <a href="#tabs" className="block hover:text-indigo-500 transition-colors">Tabs</a>
            <a href="#stepper" className="block hover:text-indigo-500 transition-colors">Stepper</a>
            <a href="#pagination" className="block hover:text-indigo-500 transition-colors">Pagination</a>
            
            <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
            
            <a href="#smart-data-table" className="block hover:text-indigo-500 transition-colors">Smart Table</a>
            <a href="#card" className="block hover:text-indigo-500 transition-colors">Cards</a>
            <a href="#stat-card" className="block hover:text-indigo-500 transition-colors">Stat Card</a>
            <a href="#timeline" className="block hover:text-indigo-500 transition-colors">Timeline</a>
            <a href="#person-card" className="block hover:text-indigo-500 transition-colors">Person Card</a>
            <a href="#badges,-tags-&-avatars" className="block hover:text-indigo-500 transition-colors">Badges & Tags</a>
            <a href="#accordion" className="block hover:text-indigo-500 transition-colors">Accordion</a>
            <a href="#tooltip" className="block hover:text-indigo-500 transition-colors">Tooltip</a>
            <a href="#alert-ticker" className="block hover:text-indigo-500 transition-colors">Alert Ticker</a>
            <a href="#typing-text" className="block hover:text-indigo-500 transition-colors">Typing Text</a>
            
            <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
            
            <a href="#toast-notifications" className="block hover:text-indigo-500 transition-colors">Toasts</a>
            <a href="#alerts" className="block hover:text-indigo-500 transition-colors">Alerts</a>
            <a href="#progress-bar" className="block hover:text-indigo-500 transition-colors">Progress</a>
            <a href="#skeleton" className="block hover:text-indigo-500 transition-colors">Skeleton</a>
            <a href="#signal-waveform" className="block hover:text-indigo-500 transition-colors">Waveform</a>
            <a href="#modal" className="block hover:text-indigo-500 transition-colors">Modal</a>
            <a href="#drawer" className="block hover:text-indigo-500 transition-colors">Drawer</a>
            
            <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
            
            <a href="#circular-progress" className="block hover:text-indigo-500 transition-colors">Circular Progress</a>
            <a href="#signal-indicator" className="block hover:text-indigo-500 transition-colors">Signal Indicator</a>
            <a href="#compass" className="block hover:text-indigo-500 transition-colors">Compass</a>
            <a href="#battery" className="block hover:text-indigo-500 transition-colors">Battery</a>
            <a href="#radar" className="block hover:text-indigo-500 transition-colors">Radar</a>
            <a href="#throttle-control" className="block hover:text-indigo-500 transition-colors">Throttle</a>
            <a href="#security-keypad" className="block hover:text-indigo-500 transition-colors">Keypad</a>
            <a href="#data-list" className="block hover:text-indigo-500 transition-colors">Data List</a>
            <a href="#orbit-viewer" className="block hover:text-indigo-500 transition-colors">Orbit Viewer</a>
            <a href="#indicator-light" className="block hover:text-indigo-500 transition-colors">Indicator Light</a>
            <a href="#lcd-screen" className="block hover:text-indigo-500 transition-colors">LCD Screen</a>
            <a href="#terminal-log" className="block hover:text-indigo-500 transition-colors">Terminal</a>
            <a href="#launch-countdown" className="block hover:text-indigo-500 transition-colors">Countdown</a>
            <a href="#segmented-control" className="block hover:text-indigo-500 transition-colors">Segmented Control</a>
          </div>
        </div>
      </aside>

    </div>
  );
};
