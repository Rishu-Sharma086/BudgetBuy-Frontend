import { useState } from 'react';
import { motion } from 'framer-motion';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';

export default function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [hasResults, setHasResults] = useState(false);

  const [activePage, setActivePage] =
    useState('dashboard');

  const [analyticsData, setAnalyticsData] =
    useState(null);

  return (

    <div className="flex min-h-screen bg-void overflow-y-auto">

      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">

        <div
          className="absolute top-0 left-1/4 w-96 h-96 opacity-10"
          style={{
            background:
              'radial-gradient(circle, #22d3ee, transparent)',
            filter: 'blur(80px)',
          }}
        />

        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 opacity-10"
          style={{
            background:
              'radial-gradient(circle, #8b5cf6, transparent)',
            filter: 'blur(80px)',
          }}
        />

        <div className="absolute inset-0 grid-bg opacity-30" />

      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <motion.div
        className="flex-1 flex flex-col min-w-0 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >

        <Navbar
          onMenuOpen={() => setSidebarOpen(true)}
          onReset={() => {
            setHasResults(false);
            setActivePage('dashboard');
          }}
          hasResults={hasResults}
        />

        <main className="flex-1 overflow-y-auto">

          {activePage === 'dashboard' && (
            <Dashboard
              setHasResults={setHasResults}
              setAnalyticsData={setAnalyticsData}
            />
          )}

          {activePage === 'analytics' && (
            <Analytics
              analytics={analyticsData}
            />
          )}

        </main>

      </motion.div>

    </div>
  );
}