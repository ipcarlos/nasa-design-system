import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { AppLayout } from '@/layouts/AppLayout';

// Providers
import { ToastProvider } from '@/providers/ToastProvider';

// Pages
import { Dashboard } from '@/pages/Dashboard';
import { Profile } from '@/pages/Profile';
import { Login } from '@/pages/Login';
import { MissionPlanner } from '@/pages/MissionPlanner';

// Design System Feature (Documentation)
import { Colors } from '@/features/design-system/components/Colors';
import { Typography } from '@/features/design-system/components/Typography';
import { Spacing } from '@/features/design-system/components/Spacing';
import { Effects } from '@/features/design-system/components/Effects';
import { Layout } from '@/features/design-system/components/Layout';
import { Motion } from '@/features/design-system/components/Motion';
import { ComponentShowcase } from '@/features/design-system/components/ComponentShowcase';

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <AppLayout>
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/mission-planner" element={<MissionPlanner />} />
            
            {/* Design System Documentation */}
            <Route path="/colors" element={<Colors />} />
            <Route path="/typography" element={<Typography />} />
            <Route path="/spacing" element={<Spacing />} />
            <Route path="/effects" element={<Effects />} />
            <Route path="/layout" element={<Layout />} />
            <Route path="/motion" element={<Motion />} />
            <Route path="/components" element={<ComponentShowcase />} />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </ToastProvider>
    </Router>
  );
}
