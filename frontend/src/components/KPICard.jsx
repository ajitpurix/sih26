import React from 'react';
import PropTypes from 'prop-types';
import { Wrench, AlertTriangle, Clock, CalendarCheck, Activity } from 'lucide-react';

const iconMap = { Wrench, AlertTriangle, Clock, CalendarCheck, Activity };

const themes = {
  critical: {
    iconWrapper: 'bg-red-100 text-red-500',
    badgeWrapper: 'bg-red-50 text-red-600 border border-red-200',
  },
  warning: {
    iconWrapper: 'bg-amber-100 text-amber-500',
    badgeWrapper: 'bg-amber-50 text-amber-600 border border-amber-200',
  },
  success: {
    iconWrapper: 'bg-green-100 text-green-500',
    badgeWrapper: 'bg-green-50 text-green-700 border border-green-200',
  },
  neutral: {
    iconWrapper: 'bg-blue-100 text-blue-500',
    badgeWrapper: 'bg-blue-50 text-blue-700 border border-blue-200',
  },
};

export default function KPICard({ stat }) {
  const Icon = iconMap[stat.iconName] || Wrench;
  const t = themes[stat.trendType] || themes.neutral;

  return (
    <div className="premium-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          {stat.label}
        </div>
        <div className={`p-2 rounded-xl flex items-center justify-center ${t.iconWrapper}`}>
          <Icon size={18} />
        </div>
      </div>

      <div className="text-[28px] font-extrabold text-slate-900 tracking-tight leading-none" style={{ fontFamily: 'var(--font-heading)' }}>
        {stat.value}
      </div>

      <div className="flex items-center">
        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${t.badgeWrapper}`}>
          {stat.trend}
        </span>
      </div>
    </div>
  );
}

KPICard.propTypes = {
  stat: PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    iconName: PropTypes.string,
    trendType: PropTypes.oneOf(['critical', 'warning', 'success', 'neutral']),
    trend: PropTypes.string.isRequired,
  }).isRequired,
};
