import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Wrench,
  AlertTriangle,
  FileCheck,
  Sparkles,
  CalendarDays,
  CalendarRange,
} from 'lucide-react';

const ENGINEERING_NAV = [
  { name: 'Dashboard', path: '/engineering/dashboard', icon: LayoutDashboard },
  { name: 'Track Maintenance', path: '/engineering/maintenance', icon: Wrench },
  { name: 'Defects', path: '/engineering/defects', icon: AlertTriangle },
  { name: 'Block Requests', path: '/engineering/block-requests', icon: FileCheck },
  { name: 'AI Recommendations', path: '/engineering/ai-recommendations', icon: Sparkles },
  { name: 'Weekly Plan', path: '/engineering/weekly-plan', icon: CalendarDays },
  { name: 'Monthly Plan', path: '/engineering/monthly-plan', icon: CalendarRange },
];

export default function Sidebar({
  navItems = ENGINEERING_NAV,
  deptLabel = 'Engineering Operations',
  userName,
  division,
  sectionName,
  dateStr,
}) {
  const location = useLocation();

  return (
    <aside className="premium-sidebar" style={{
      width: 260,
      minWidth: 260,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 'calc(100vh - 70px)',
      flexShrink: 0,
    }}>
      {/* Dept label */}
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Department Portal
        </div>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginTop: 4, fontFamily: 'var(--font-heading)' }}>
          {deptLabel}
        </div>
      </div>

      {/* User / Section Info */}
      {(userName || division || sectionName || dateStr) && (
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9', backgroundColor: '#F8FAFC' }}>
          {userName && (
            <div className="premium-badge premium-badge-info" style={{ marginBottom: 8, display: 'inline-block', fontSize: 11 }}>
              Good Morning, {userName} 👋
            </div>
          )}
          <div style={{ fontSize: 12, color: '#64748B', display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 500 }}>
            {division && <span>{division}</span>}
            {sectionName && <span>{sectionName}</span>}
            {dateStr && <span>{dateStr}</span>}
          </div>
        </div>
      )}

      {/* Nav links */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`premium-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} color={isActive ? '#2563EB' : '#64748B'} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Prototype Warning Footer */}
      <div style={{
        margin: '16px',
        padding: '14px 16px',
        background: '#FFFBEB',
        border: '1px solid #FDE68A',
        borderRadius: 14,
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#92400E', textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Mode</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#D97706', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>⚠</span> Prototype Mode
        </div>
        <div style={{ fontSize: 11, color: '#B45309', marginTop: 2, lineHeight: 1.3 }}>Simulation Data Enabled</div>
      </div>
    </aside>
  );
}
