import React from 'react';
import PropTypes from 'prop-types';
import { Radio, Cpu, Wifi } from 'lucide-react';

export default function SntSystemHealthCard({ systemHealth }) {
  const bars = [
    {
      label: 'Signal System',
      pct: systemHealth.signalAvailability,
      colorClass: 'bg-green-500',
      icon: <Radio size={13} className="text-green-600" />,
    },
    {
      label: 'Interlocking',
      pct: systemHealth.interlockingAvailability,
      colorClass: 'bg-blue-500',
      icon: <Cpu size={13} className="text-blue-600" />,
    },
    {
      label: 'Telecom',
      pct: systemHealth.telecomAvailability,
      colorClass: 'bg-amber-500',
      icon: <Wifi size={13} className="text-amber-600" />,
    },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl px-5 py-4 shadow-sm flex flex-col gap-3.5">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm font-bold text-slate-900">Signal &amp; System Health</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Real-time S&T infrastructure status</div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-900 border border-amber-200 rounded-md">
          Simulated Telemetry
        </span>
      </div>

      {/* Primary stat — Signal Availability */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 flex justify-between items-center">
        <div>
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            Signal Availability
          </div>
          <div className="text-[28px] font-extrabold text-blue-700 mt-0.5 leading-none">
            {systemHealth.signalAvailability}%
          </div>
        </div>
        <div className="text-right">
          <span className="text-[11px] font-bold px-2.5 py-1 bg-green-100 text-green-900 rounded-full inline-block">
            Target &gt; 95%
          </span>
          <div className="text-[10px] text-slate-400 mt-1.5">
            Last sync: {systemHealth.lastSyncTime}
          </div>
        </div>
      </div>

      {/* System Availability Bars */}
      <div className="flex flex-col gap-2.5">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                {b.icon} {b.label}
              </div>
              <span className="text-xs font-extrabold text-slate-800">{b.pct}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-md h-2 overflow-hidden flex">
              <div className={`h-full rounded-md ${b.colorClass}`} style={{ width: `${b.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Counter grid */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-red-50 border border-red-200 rounded-lg py-2 px-2.5 text-center">
          <div className="text-[10px] font-semibold text-red-800">Critical Assets</div>
          <div className="text-xl font-extrabold text-red-900 mt-0.5">
            {systemHealth.criticalAssetsCount}
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg py-2 px-2.5 text-center">
          <div className="text-[10px] font-semibold text-amber-800">High Risk</div>
          <div className="text-xl font-extrabold text-amber-900 mt-0.5">
            {systemHealth.highRiskAssetsCount}
          </div>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg py-2 px-2.5 text-center">
          <div className="text-[10px] font-semibold text-orange-800">Open Faults</div>
          <div className="text-xl font-extrabold text-orange-900 mt-0.5">
            {systemHealth.openFaultsCount}
          </div>
        </div>
      </div>
    </div>
  );
}

SntSystemHealthCard.propTypes = {
  systemHealth: PropTypes.shape({
    signalAvailability: PropTypes.number.isRequired,
    interlockingAvailability: PropTypes.number.isRequired,
    telecomAvailability: PropTypes.number.isRequired,
    criticalAssetsCount: PropTypes.number.isRequired,
    highRiskAssetsCount: PropTypes.number.isRequired,
    openFaultsCount: PropTypes.number.isRequired,
    lastSyncTime: PropTypes.string.isRequired,
  }).isRequired,
};
