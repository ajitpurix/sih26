import React from 'react';
import { Wrench, AlertTriangle, Clock, CalendarCheck, Activity } from 'lucide-react';

const iconMap = { Wrench, AlertTriangle, Clock, CalendarCheck, Activity };

export default function KPICard({ stat }) {
  const Icon = iconMap[stat.iconName] || Wrench;

  const themes = {
    critical: { iconBg: '#FEE2E2', iconColor: '#EF4444', badgeBg: '#FEF2F2', badgeColor: '#DC2626', badgeBorder: '#FECACA' },
    warning:  { iconBg: '#FEF3C7', iconColor: '#F59E0B', badgeBg: '#FFFBEB', badgeColor: '#D97706', badgeBorder: '#FDE68A' },
    success:  { iconBg: '#DCFCE7', iconColor: '#10B981', badgeBg: '#F0FDF4', badgeColor: '#15803D', badgeBorder: '#BBF7D0' },
    neutral:  { iconBg: '#DBEAFE', iconColor: '#3B82F6', badgeBg: '#EFF6FF', badgeColor: '#1D4ED8', badgeBorder: '#BFDBFE' },
  };

  const t = themes[stat.trendType] || themes.neutral;

  return (
    <div className="premium-card" style={{ padding: '20px', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {stat.label}
        </div>
        <div style={{ 
          padding: 8, 
          backgroundColor: t.iconBg, 
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Icon size={18} color={t.iconColor} />
        </div>
      </div>

      <div style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', lineHeight: 1, fontFamily: 'var(--font-heading)' }}>
        {stat.value}
      </div>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ 
          fontSize: 11, 
          fontWeight: 700, 
          padding: '4px 10px', 
          backgroundColor: t.badgeBg, 
          color: t.badgeColor, 
          border: `1px solid ${t.badgeBorder}`,
          borderRadius: 20 
        }}>
          {stat.trend}
        </span>
      </div>
    </div>
  );
}
