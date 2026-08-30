import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Activity, Map, Train, Package,
  Clock, FileCheck, AlertOctagon, BarChart2
} from 'lucide-react';

// Shared components
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import KPICard from '../../components/KPICard';

// Operating-specific components
import OperatingCorridorStatus from '../../components/OperatingCorridorStatus';
import OperatingTrainTrafficChart from '../../components/OperatingTrainTrafficChart';
import OperatingTrainTimetable from '../../components/OperatingTrainTimetable';
import OperatingGoodsForecast from '../../components/OperatingGoodsForecast';
import OperatingBlockRequests from '../../components/OperatingBlockRequests';
import OperatingConflicts from '../../components/OperatingConflicts';
import OperatingCandidateBlockCard from '../../components/OperatingCandidateBlockCard';

// Operating mock data
import {
  operatingStats,
  corridorStatusData,
  trainTrafficData,
  trainTimetable,
  goodsForecast,
  opCandidateBlocks,
  opBlockRequests,
  opConflicts,
  opNotificationsList
} from '../../data/operatingMockData';

// Operating sidebar nav items
const OPERATING_NAV = [
  { name: 'Dashboard', path: '/operating/dashboard', icon: LayoutDashboard },
  { name: 'Train Traffic', path: '/operating/traffic', icon: Train },
  { name: 'Corridor Status', path: '/operating/corridors', icon: Map },
  { name: 'Train Timetable', path: '/operating/timetable', icon: Clock },
  { name: 'Goods Forecast', path: '/operating/goods', icon: Package },
  { name: 'Block Windows', path: '/operating/windows', icon: Activity },
  { name: 'Block Requests', path: '/operating/requests', icon: FileCheck },
  { name: 'Conflicts', path: '/operating/conflicts', icon: AlertOctagon },
  { name: 'Analytics', path: '/operating/analytics', icon: BarChart2 },
];

export default function OperatingDashboard() {
  const navigate = useNavigate();

  // ── State ─────────────────────────────────────────
  const [notifications, setNotifications] = useState(opNotificationsList);

  const unread = notifications.filter((n) => !n.read).length;
  const todayStr = 'Saturday, 29 August 2026';

  return (
    <div className="premium-dashboard-layout">

      <Navbar
        unreadCount={unread}
        notifications={notifications}
        onClearNotifications={() => setNotifications([])}
      />

      <div style={{ display: 'flex', flex: 1 }}>
        {/* Operating sidebar */}
        <Sidebar 
          navItems={OPERATING_NAV} 
          deptLabel="Operating / Control" 
          userName="CTRL001"
          division="Northern Division"
          sectionName="Section Control Room"
          dateStr={todayStr}
        />

        <main className="premium-dashboard-main animate-fade-in">

          {/* ── Dashboard Header ── */}
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            gap: 20, 
            paddingBottom: 24, 
            borderBottom: '1px solid #E2E8F0', 
            marginBottom: 28 
          }}>
            <div>
              <h1 className="premium-title" style={{ fontSize: 26, fontWeight: 800, margin: '0' }}>
                Operating / Control Dashboard
              </h1>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button onClick={() => navigate('/operating/timetable')} className="premium-btn-secondary">
                <Train size={16} /> Timetable
              </button>
              <button onClick={() => navigate('/operating/corridors')} className="premium-btn-secondary">
                <Map size={16} /> Corridors
              </button>
              <button onClick={() => navigate('/operating/requests')} className="premium-btn-secondary">
                <FileCheck size={16} /> Requests
              </button>
              <button onClick={() => navigate('/operating/conflicts')} className="premium-btn-danger">
                <AlertOctagon size={16} /> Conflicts
              </button>
              <button onClick={() => navigate('/operating/windows')} className="premium-btn-primary">
                <Activity size={16} /> Candidate Windows
              </button>
            </div>
          </div>

          {/* ── KPI Row ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {operatingStats.map((stat) => (
              <KPICard key={stat.id} stat={stat} />
            ))}
          </div>

          {/* ── Highlighted Candidate Block ── */}
          <div style={{ marginBottom: 24 }}>
             <OperatingCandidateBlockCard 
               candidate={opCandidateBlocks[0]} 
               onViewPlanner={() => navigate('/operating/windows')} 
             />
          </div>

          {/* ── Corridor Status & Train Traffic Chart ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24, marginBottom: 24 }}>
            <OperatingCorridorStatus corridors={corridorStatusData} />
            <OperatingTrainTrafficChart data={trainTrafficData} />
          </div>

          {/* ── Timetable & Goods Forecast ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24, marginBottom: 24 }}>
            <OperatingTrainTimetable timetable={trainTimetable} />
            <OperatingGoodsForecast forecast={goodsForecast} />
          </div>

          {/* ── Block Requests & Conflicts ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24, marginBottom: 24 }}>
            <OperatingBlockRequests requests={opBlockRequests} />
            <OperatingConflicts conflicts={opConflicts} />
          </div>

        </main>
      </div>
    </div>
  );
}
