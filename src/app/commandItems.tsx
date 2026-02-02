import type React from 'react';
import {
  LayoutDashboard,
  User,
  File,
  Map,
  Radar,
  ClipboardCheck,
  PackageCheck,
  Palette,
  Type,
  Ruler,
  Sparkles,
  LayoutGrid,
  Zap,
  Box
} from 'lucide-react';

export type CommandGroup = 'Pages' | 'Components' | 'Docs';
export type CommandItemType = 'page' | 'component' | 'doc';

export interface CommandItem {
  id: string;
  label: string;
  group: CommandGroup;
  type: CommandItemType;
  keywords?: string[];
  icon?: React.ReactNode;
  href?: string;
  importPath?: string;
  componentName?: string;
  action?: () => void;
}

const pages: CommandItem[] = [
  {
    id: 'page-dashboard',
    label: 'Dashboard',
    group: 'Pages',
    type: 'page',
    href: '/',
    icon: <LayoutDashboard size={14} />,
    keywords: ['home', 'main']
  },
  {
    id: 'page-profile',
    label: 'Profile',
    group: 'Pages',
    type: 'page',
    href: '/profile',
    icon: <User size={14} />,
    keywords: ['account', 'user']
  },
  {
    id: 'page-login',
    label: 'Login',
    group: 'Pages',
    type: 'page',
    href: '/login',
    icon: <File size={14} />,
    keywords: ['auth', 'sign in']
  },
  {
    id: 'page-mission-planner',
    label: 'Mission Planner',
    group: 'Pages',
    type: 'page',
    href: '/mission-planner',
    icon: <Map size={14} />,
    keywords: ['planning', 'mission']
  },
  {
    id: 'page-operations-center',
    label: 'Operations Center',
    group: 'Pages',
    type: 'page',
    href: '/operations-center',
    icon: <Radar size={14} />,
    keywords: ['ops', 'telemetry']
  },
  {
    id: 'page-launch-readiness',
    label: 'Launch Readiness',
    group: 'Pages',
    type: 'page',
    href: '/launch-readiness',
    icon: <ClipboardCheck size={14} />,
    keywords: ['go', 'no-go', 'readiness', 'rc', 'lg']
  },
  {
    id: 'page-resource-logistics',
    label: 'Resource Logistics',
    group: 'Pages',
    type: 'page',
    href: '/resource-logistics',
    icon: <PackageCheck size={14} />,
    keywords: ['supply', 'cargo', 'logistics']
  }
];

const docs: CommandItem[] = [
  {
    id: 'doc-colors',
    label: 'Colors',
    group: 'Docs',
    type: 'doc',
    href: '/colors',
    icon: <Palette size={14} />
  },
  {
    id: 'doc-typography',
    label: 'Typography',
    group: 'Docs',
    type: 'doc',
    href: '/typography',
    icon: <Type size={14} />
  },
  {
    id: 'doc-spacing',
    label: 'Spacing',
    group: 'Docs',
    type: 'doc',
    href: '/spacing',
    icon: <Ruler size={14} />
  },
  {
    id: 'doc-effects',
    label: 'Effects',
    group: 'Docs',
    type: 'doc',
    href: '/effects',
    icon: <Sparkles size={14} />
  },
  {
    id: 'doc-layout',
    label: 'Layout & Grid',
    group: 'Docs',
    type: 'doc',
    href: '/layout',
    icon: <LayoutGrid size={14} />,
    keywords: ['grid', 'layout']
  },
  {
    id: 'doc-motion',
    label: 'Motion',
    group: 'Docs',
    type: 'doc',
    href: '/motion',
    icon: <Zap size={14} />
  },
  {
    id: 'doc-components',
    label: 'UI Library',
    group: 'Docs',
    type: 'doc',
    href: '/components',
    icon: <Box size={14} />,
    keywords: ['components', 'library']
  }
];

const uiLibraryAnchors: Array<{ id: string; label: string; anchorId: string; keywords?: string[] }> = [
  { id: 'doc-ui-accordion', label: 'Accordion', anchorId: 'accordion' },
  { id: 'doc-ui-alert-ticker', label: 'Alert Ticker', anchorId: 'alert-ticker' },
  { id: 'doc-ui-alerts', label: 'Alerts', anchorId: 'alerts' },
  { id: 'doc-ui-audio-wave', label: 'Audio Wave', anchorId: 'audio-wave' },
  { id: 'doc-ui-badges-tags', label: 'Badges & Tags', anchorId: 'badges,-tags-avatars', keywords: ['avatars'] },
  { id: 'doc-ui-battery', label: 'Battery', anchorId: 'battery' },
  { id: 'doc-ui-breadcrumbs', label: 'Breadcrumbs', anchorId: 'breadcrumbs' },
  { id: 'doc-ui-buttons', label: 'Buttons', anchorId: 'buttons' },
  { id: 'doc-ui-card-highlight', label: 'Card: Highlight', anchorId: 'mission-highlight-card' },
  { id: 'doc-ui-card-pricing', label: 'Card: Pricing', anchorId: 'tier-pricing-card' },
  { id: 'doc-ui-card', label: 'Card', anchorId: 'card' },
  { id: 'doc-ui-circular-progress', label: 'Circular Progress', anchorId: 'circular-progress' },
  { id: 'doc-ui-command', label: 'Command Palette', anchorId: 'command-palette' },
  { id: 'doc-ui-compass', label: 'Compass', anchorId: 'compass' },
  { id: 'doc-ui-corner-frame', label: 'Corner Frame', anchorId: 'corner-frame' },
  { id: 'doc-ui-countdown', label: 'Countdown', anchorId: 'launch-countdown' },
  { id: 'doc-ui-data-list', label: 'Data List', anchorId: 'data-list' },
  { id: 'doc-ui-data-stream', label: 'Data Stream', anchorId: 'data-stream' },
  { id: 'doc-ui-docking-port', label: 'Docking Port', anchorId: 'docking-port' },
  { id: 'doc-ui-drawer', label: 'Drawer', anchorId: 'drawer' },
  { id: 'doc-ui-dropdown', label: 'Dropdown', anchorId: 'dropdown-menu' },
  { id: 'doc-ui-flight-path', label: 'Flight Path', anchorId: 'flight-path' },
  { id: 'doc-ui-heat-map', label: 'Heat Map', anchorId: 'heat-map' },
  { id: 'doc-ui-hex-grid', label: 'Hex Grid', anchorId: 'hex-grid' },
  { id: 'doc-ui-indicator-light', label: 'Indicator Light', anchorId: 'indicator-light' },
  { id: 'doc-ui-inline-stat', label: 'Inline Stat', anchorId: 'inline-stat' },
  { id: 'doc-ui-inputs', label: 'Inputs', anchorId: 'input-fields' },
  { id: 'doc-ui-keypad', label: 'Keypad', anchorId: 'security-keypad' },
  { id: 'doc-ui-knob', label: 'Knob', anchorId: 'knob-control' },
  { id: 'doc-ui-lcd-screen', label: 'LCD Screen', anchorId: 'lcd-screen' },
  { id: 'doc-ui-metric-tile', label: 'Metric Tile', anchorId: 'metric-tile' },
  { id: 'doc-ui-modal', label: 'Modal', anchorId: 'modal' },
  { id: 'doc-ui-multi-select', label: 'Multi Select', anchorId: 'multi-select-(searchable)' },
  { id: 'doc-ui-orbit-viewer', label: 'Orbit Viewer', anchorId: 'orbit-viewer' },
  { id: 'doc-ui-pagination', label: 'Pagination', anchorId: 'pagination' },
  { id: 'doc-ui-person-card', label: 'Person Card', anchorId: 'person-card' },
  { id: 'doc-ui-popover', label: 'Popover', anchorId: 'popover' },
  { id: 'doc-ui-progress', label: 'Progress Bar', anchorId: 'progress-bar' },
  { id: 'doc-ui-pulse-button', label: 'Pulse Button', anchorId: 'pulse-button' },
  { id: 'doc-ui-radar', label: 'Radar', anchorId: 'radar' },
  { id: 'doc-ui-ring-meter', label: 'Ring Meter', anchorId: 'ring-meter' },
  { id: 'doc-ui-segmented-control', label: 'Segmented Control', anchorId: 'segmented-control' },
  { id: 'doc-ui-selection-chip', label: 'Selection Chip', anchorId: 'selection-chip' },
  { id: 'doc-ui-select-textarea', label: 'Select & Textarea', anchorId: 'select-textarea' },
  { id: 'doc-ui-signal-indicator', label: 'Signal Indicator', anchorId: 'signal-indicator' },
  { id: 'doc-ui-skeleton', label: 'Skeleton', anchorId: 'skeleton' },
  { id: 'doc-ui-smart-table', label: 'Smart Data Table', anchorId: 'smart-data-table' },
  { id: 'doc-ui-speed-gauge', label: 'Speed Gauge', anchorId: 'speed-gauge' },
  { id: 'doc-ui-stat-card', label: 'Stat Card', anchorId: 'stat-card' },
  { id: 'doc-ui-status-light', label: 'Status Light', anchorId: 'status-light' },
  { id: 'doc-ui-status-pill', label: 'Status Pill', anchorId: 'status-pill' },
  { id: 'doc-ui-tabs', label: 'Tabs', anchorId: 'tabs' },
  { id: 'doc-ui-terminal', label: 'Terminal', anchorId: 'terminal-log' },
  { id: 'doc-ui-throttle', label: 'Throttle', anchorId: 'throttle-control' },
  { id: 'doc-ui-timeline', label: 'Timeline', anchorId: 'timeline' },
  { id: 'doc-ui-toast', label: 'Toast Notifications', anchorId: 'toast-notifications' },
  { id: 'doc-ui-tooltip', label: 'Tooltip', anchorId: 'tooltip' },
  { id: 'doc-ui-typing-text', label: 'Typing Text', anchorId: 'typing-text' },
  { id: 'doc-ui-waveform', label: 'Waveform', anchorId: 'signal-waveform' }
];

const uiLibraryDocs: CommandItem[] = uiLibraryAnchors.map((anchor) => ({
  id: anchor.id,
  label: anchor.label,
  group: 'Docs',
  type: 'doc',
  href: `/components?component=${encodeURIComponent(anchor.anchorId)}`,
  keywords: anchor.keywords
}));

const componentAnchorMap: Record<string, string> = {
  Accordion: 'accordion',
  Alert: 'alerts',
  AudioWave: 'audio-wave',
  Avatar: 'badges,-tags-avatars',
  Badge: 'badges,-tags-avatars',
  Battery: 'battery',
  Breadcrumb: 'breadcrumbs',
  Button: 'buttons',
  Card: 'card',
  Checkbox: 'interactive-controls',
  CheckboxGroup: 'checkbox-group',
  Chip: 'selection-chip',
  CircularProgress: 'circular-progress',
  CommandPalette: 'command-palette',
  Compass: 'compass',
  CornerFrame: 'corner-frame',
  CountDown: 'launch-countdown',
  DataList: 'data-list',
  DataStream: 'data-stream',
  DockingPort: 'docking-port',
  Drawer: 'drawer',
  Dropdown: 'dropdown-menu',
  FlightPath: 'flight-path',
  FormField: 'form-field-wrapper',
  HeatMap: 'heat-map',
  HexGrid: 'hex-grid',
  Indicator: 'indicator-light',
  InlineStat: 'inline-stat',
  Input: 'input-fields',
  InputGroup: 'input-variants',
  Kbd: 'command-palette',
  Keypad: 'security-keypad',
  Knob: 'knob-control',
  LCDScreen: 'lcd-screen',
  MetricTile: 'metric-tile',
  Modal: 'modal',
  MultiSelect: 'multi-select-(searchable)',
  NumberInput: 'specialized-inputs',
  OrbitViewer: 'orbit-viewer',
  Pagination: 'pagination',
  PasswordInput: 'specialized-inputs',
  PersonCard: 'person-card',
  Popover: 'popover',
  ProgressBar: 'progress-bar',
  PulseButton: 'pulse-button',
  Radar: 'radar',
  Radio: 'interactive-controls',
  RadioGroup: 'radio-group',
  RingMeter: 'ring-meter',
  SearchInput: 'specialized-inputs',
  SegmentedControl: 'segmented-control',
  Select: 'select-textarea',
  Separator: 'popover',
  SignalIndicator: 'signal-indicator',
  Skeleton: 'skeleton',
  Slider: 'interactive-controls',
  SpeedGauge: 'speed-gauge',
  StatCard: 'stat-card',
  StatusLight: 'status-light',
  StatusPill: 'status-pill',
  Stepper: 'stepper',
  Switch: 'interactive-controls',
  DataTable: 'smart-data-table',
  Tabs: 'tabs',
  Tag: 'badges,-tags-avatars',
  Terminal: 'terminal-log',
  Textarea: 'select-textarea',
  Throttle: 'throttle-control',
  Ticker: 'alert-ticker',
  Timeline: 'timeline',
  ToastProvider: 'toast-notifications',
  ToggleGroup: 'toggle-group',
  Tooltip: 'tooltip',
  TypingText: 'typing-text',
  Waveform: 'signal-waveform'
};

const componentItems: Array<{ label: string; componentName: string; importPath: string; keywords?: string[] }> = [
  { label: 'Accordion', componentName: 'Accordion', importPath: '@/components/ui/Accordion' },
  { label: 'Alert', componentName: 'Alert', importPath: '@/components/ui/Alert' },
  { label: 'Audio Wave', componentName: 'AudioWave', importPath: '@/components/ui/AudioWave' },
  { label: 'Avatar', componentName: 'Avatar', importPath: '@/components/ui/Avatar' },
  { label: 'Badge', componentName: 'Badge', importPath: '@/components/ui/Badge' },
  { label: 'Battery', componentName: 'Battery', importPath: '@/components/ui/Battery' },
  { label: 'Breadcrumb', componentName: 'Breadcrumb', importPath: '@/components/ui/Breadcrumb' },
  { label: 'Button', componentName: 'Button', importPath: '@/components/ui/Button' },
  { label: 'Card', componentName: 'Card', importPath: '@/components/ui/Card' },
  { label: 'Checkbox', componentName: 'Checkbox', importPath: '@/components/ui/Checkbox' },
  { label: 'Checkbox Group', componentName: 'CheckboxGroup', importPath: '@/components/ui/CheckboxGroup' },
  { label: 'Chip', componentName: 'Chip', importPath: '@/components/ui/Chip' },
  { label: 'Circular Progress', componentName: 'CircularProgress', importPath: '@/components/ui/CircularProgress' },
  { label: 'Command Palette', componentName: 'CommandPalette', importPath: '@/components/ui/Command' },
  { label: 'Compass', componentName: 'Compass', importPath: '@/components/ui/Compass' },
  { label: 'Corner Frame', componentName: 'CornerFrame', importPath: '@/components/ui/CornerFrame' },
  { label: 'Countdown', componentName: 'CountDown', importPath: '@/components/ui/CountDown', keywords: ['countdown', 'timer'] },
  { label: 'Data List', componentName: 'DataList', importPath: '@/components/ui/DataList' },
  { label: 'Data Stream', componentName: 'DataStream', importPath: '@/components/ui/DataStream' },
  { label: 'Docking Port', componentName: 'DockingPort', importPath: '@/components/ui/DockingPort' },
  { label: 'Drawer', componentName: 'Drawer', importPath: '@/components/ui/Drawer' },
  { label: 'Dropdown', componentName: 'Dropdown', importPath: '@/components/ui/Dropdown' },
  { label: 'Flight Path', componentName: 'FlightPath', importPath: '@/components/ui/FlightPath' },
  { label: 'Form Field', componentName: 'FormField', importPath: '@/components/ui/FormField' },
  { label: 'Heat Map', componentName: 'HeatMap', importPath: '@/components/ui/HeatMap' },
  { label: 'Hex Grid', componentName: 'HexGrid', importPath: '@/components/ui/HexGrid' },
  { label: 'Indicator', componentName: 'Indicator', importPath: '@/components/ui/Indicator' },
  { label: 'Inline Stat', componentName: 'InlineStat', importPath: '@/components/ui/InlineStat' },
  { label: 'Input', componentName: 'Input', importPath: '@/components/ui/Input' },
  { label: 'Input Group', componentName: 'InputGroup', importPath: '@/components/ui/InputGroup' },
  { label: 'Kbd', componentName: 'Kbd', importPath: '@/components/ui/Kbd' },
  { label: 'Keypad', componentName: 'Keypad', importPath: '@/components/ui/Keypad' },
  { label: 'Knob', componentName: 'Knob', importPath: '@/components/ui/Knob' },
  { label: 'LCD Screen', componentName: 'LCDScreen', importPath: '@/components/ui/LCDScreen' },
  { label: 'Metric Tile', componentName: 'MetricTile', importPath: '@/components/ui/MetricTile' },
  { label: 'Modal', componentName: 'Modal', importPath: '@/components/ui/Modal' },
  { label: 'Multi Select', componentName: 'MultiSelect', importPath: '@/components/ui/MultiSelect' },
  { label: 'Number Input', componentName: 'NumberInput', importPath: '@/components/ui/NumberInput' },
  { label: 'Orbit Viewer', componentName: 'OrbitViewer', importPath: '@/components/ui/OrbitViewer' },
  { label: 'Pagination', componentName: 'Pagination', importPath: '@/components/ui/Pagination' },
  { label: 'Password Input', componentName: 'PasswordInput', importPath: '@/components/ui/PasswordInput' },
  { label: 'Person Card', componentName: 'PersonCard', importPath: '@/components/ui/PersonCard' },
  { label: 'Popover', componentName: 'Popover', importPath: '@/components/ui/Popover' },
  { label: 'Progress Bar', componentName: 'ProgressBar', importPath: '@/components/ui/ProgressBar' },
  { label: 'Pulse Button', componentName: 'PulseButton', importPath: '@/components/ui/PulseButton' },
  { label: 'Radar', componentName: 'Radar', importPath: '@/components/ui/Radar' },
  { label: 'Radio', componentName: 'Radio', importPath: '@/components/ui/Radio' },
  { label: 'Radio Group', componentName: 'RadioGroup', importPath: '@/components/ui/RadioGroup' },
  { label: 'Ring Meter', componentName: 'RingMeter', importPath: '@/components/ui/RingMeter' },
  { label: 'Search Input', componentName: 'SearchInput', importPath: '@/components/ui/SearchInput' },
  { label: 'Segmented Control', componentName: 'SegmentedControl', importPath: '@/components/ui/SegmentedControl' },
  { label: 'Select', componentName: 'Select', importPath: '@/components/ui/Select' },
  { label: 'Separator', componentName: 'Separator', importPath: '@/components/ui/Separator' },
  { label: 'Signal Indicator', componentName: 'SignalIndicator', importPath: '@/components/ui/SignalIndicator' },
  { label: 'Skeleton', componentName: 'Skeleton', importPath: '@/components/ui/Skeleton' },
  { label: 'Slider', componentName: 'Slider', importPath: '@/components/ui/Slider' },
  { label: 'Speed Gauge', componentName: 'SpeedGauge', importPath: '@/components/ui/SpeedGauge' },
  { label: 'Stat Card', componentName: 'StatCard', importPath: '@/components/ui/StatCard' },
  { label: 'Status Light', componentName: 'StatusLight', importPath: '@/components/ui/StatusLight' },
  { label: 'Status Pill', componentName: 'StatusPill', importPath: '@/components/ui/StatusPill' },
  { label: 'Stepper', componentName: 'Stepper', importPath: '@/components/ui/Stepper' },
  { label: 'Switch', componentName: 'Switch', importPath: '@/components/ui/Switch' },
  { label: 'Data Table', componentName: 'DataTable', importPath: '@/components/ui/Table', keywords: ['table'] },
  { label: 'Tabs', componentName: 'Tabs', importPath: '@/components/ui/Tabs' },
  { label: 'Tag', componentName: 'Tag', importPath: '@/components/ui/Tag' },
  { label: 'Terminal', componentName: 'Terminal', importPath: '@/components/ui/Terminal' },
  { label: 'Textarea', componentName: 'Textarea', importPath: '@/components/ui/Textarea' },
  { label: 'Throttle', componentName: 'Throttle', importPath: '@/components/ui/Throttle' },
  { label: 'Ticker', componentName: 'Ticker', importPath: '@/components/ui/Ticker' },
  { label: 'Timeline', componentName: 'Timeline', importPath: '@/components/ui/Timeline' },
  { label: 'Toast Provider', componentName: 'ToastProvider', importPath: '@/components/ui/Toast', keywords: ['toast', 'useToast'] },
  { label: 'Toggle Group', componentName: 'ToggleGroup', importPath: '@/components/ui/ToggleGroup' },
  { label: 'Tooltip', componentName: 'Tooltip', importPath: '@/components/ui/Tooltip' },
  { label: 'Typing Text', componentName: 'TypingText', importPath: '@/components/ui/TypingText' },
  { label: 'Waveform', componentName: 'Waveform', importPath: '@/components/ui/Waveform' }
];

const components: CommandItem[] = componentItems.map((item) => ({
  id: `component-${item.componentName}`,
  label: item.label,
  group: 'Components',
  type: 'component',
  importPath: item.importPath,
  componentName: item.componentName,
  keywords: item.keywords,
  href: componentAnchorMap[item.componentName]
    ? `/components?component=${encodeURIComponent(componentAnchorMap[item.componentName])}`
    : '/components'
}));

export const commandItems: CommandItem[] = [...pages, ...docs, ...uiLibraryDocs, ...components];
