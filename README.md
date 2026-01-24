<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Vibe NASA - Design System

A comprehensive design system and component library for NASA-themed rocket management applications. Built with React, TypeScript, and Vite, featuring a modern, space-inspired UI with dark mode support.

View your app in AI Studio: https://ai.studio/apps/drive/1C7qhJEe6Nzl3O3mdmqr7_9Lg2uE-xUCo

## 🚀 Features

- **50+ UI Components**: A complete set of reusable, space-themed components
- **Design System**: Comprehensive style guide covering colors, typography, spacing, effects, layout, and motion
- **Dark Mode**: Full dark mode support with smooth transitions
- **TypeScript**: Full type safety across all components
- **Testing**: Component tests with Vitest and React Testing Library
- **Routing**: Multi-page application with React Router
- **Responsive**: Mobile-first design with responsive layouts
- **Accessibility**: ARIA-compliant components

## 📦 Component Library

### Core UI Components
- **Form Controls**: Button, Input, Textarea, Checkbox, Radio, Switch, Select, MultiSelect
- **Navigation**: Tabs, Breadcrumb, Pagination, Stepper, SegmentedControl
- **Data Display**: Table, DataList, Card, Badge, Chip, Tag, Avatar, PersonCard, StatCard
- **Feedback**: Alert, Toast, Modal, Drawer, Popover, Tooltip, Skeleton
- **Advanced**: Accordion, Command, Dropdown, Timeline, Terminal

### Specialized Components
- **Space-Themed**: Radar, Compass, OrbitViewer, SignalIndicator, Battery, Throttle
- **Visualizations**: CircularProgress, ProgressBar, Waveform, Knob, Slider, Ticker
- **Display**: LCDScreen, Keypad, CountDown, CornerFrame, Kbd, Indicator, Separator

### Example Pages & Views
- **Pages**: Login
- **Views**: Dashboard, Profile
- **Guides**: Colors, Typography, Spacing, Effects, Layout, Motion, ComponentShowcase

## 🛠 Tech Stack

- **Framework**: React 19.2.3
- **Language**: TypeScript 5.8.2
- **Build Tool**: Vite 6.2.0
- **Routing**: React Router DOM 7.12.0
- **Testing**: Vitest 4.0.17 + React Testing Library 16.3.2
- **Charts**: Recharts 3.7.0
- **Icons**: Lucide React 0.562.0
- **Styling**: TailwindCSS (utility-first CSS)

## 📁 Project Structure

```
nasa-design-system/
├── components/
│   ├── ui/              # 50+ UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── __tests__/   # Component tests
│   ├── guide/           # Design system guides
│   │   ├── Colors.tsx
│   │   ├── Typography.tsx
│   │   └── ...
│   ├── pages/           # Page components
│   │   └── Login.tsx
│   └── views/           # View components
│       ├── Dashboard.tsx
│       └── Profile.tsx
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
├── types.ts             # TypeScript type definitions
├── vite.config.ts       # Vite configuration
├── vitest.setup.ts      # Test setup
└── package.json         # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nasa-design-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Application

**Development server** (with hot reload):
```bash
npm run dev
```
The application will start at `http://localhost:3000`

**Production build**:
```bash
npm run build
```

**Preview production build**:
```bash
npm run preview
```

### Running Tests

**Run all tests**:
```bash
npm test
```

**Run tests in watch mode**:
```bash
npm test -- --watch
```

**Run tests with coverage**:
```bash
npm test -- --coverage
```

## 👨‍💻 Developer Guidelines

### Code Style
- Follow TypeScript best practices
- Use functional components with hooks
- Maintain consistent component structure
- Add proper TypeScript types for all props
- Write descriptive component and variable names

### Component Development
1. **Create new components** in `components/ui/`
2. **Add TypeScript interfaces** for all props
3. **Write tests** in `components/ui/__tests__/`
4. **Follow the existing component patterns** for consistency
5. **Support dark mode** using Tailwind's `dark:` prefix

### Testing Requirements
- Write tests for all new components
- Test user interactions and edge cases
- Ensure accessibility with proper ARIA attributes
- Maintain test coverage above 80%

### Git Workflow
1. Create a feature branch: `git checkout -b feature/component-name`
2. Make your changes and commit: `git commit -m "feat: add new component"`
3. Run tests before pushing: `npm test`
4. Push to your branch: `git push origin feature/component-name`
5. Create a pull request for review

### Commit Convention
Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Test additions or changes
- `chore:` Build process or auxiliary tool changes

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

Please follow the developer guidelines above when contributing to this project. All contributions should include appropriate tests and documentation.
