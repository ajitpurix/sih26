import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceArea
} from 'recharts';

export default function OperatingTrainTrafficChart({ data }) {
  // We'll highlight the "LOW" traffic window as a candidate block visually (e.g. 01:00 to 05:00)
  // Our data uses string times, we'll just index it loosely or use an area highlight.
  // For simplicity, let's just draw the area chart.

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Train Traffic Intensity — Today</div>
          <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>24-hour visualization of line capacity utilization</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
           <div style={{ width: 10, height: 10, backgroundColor: '#10B981', borderRadius: '50%' }} />
           <span style={{ fontSize: 11, color: '#475569', fontWeight: 600 }}>Low Traffic (Candidate)</span>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 200, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="time" tickLine={false} axisLine={{ stroke: '#E2E8F0' }} tick={{ fill: '#64748B', fontSize: 10, fontWeight: 600 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 10 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: 8, border: 'none', fontSize: 12, fontWeight: 700 }}
              labelStyle={{ color: '#94A3B8', fontSize: 11, marginBottom: 4 }}
              formatter={(value) => [`${value}% Capacity`, 'Traffic']}
            />
            {/* Hardcoded reference area to highlight a low-traffic window (approx index 0 to 2) */}
            <ReferenceArea x1="00:00" x2="04:00" fill="#10B981" fillOpacity={0.1} />
            
            <Area type="monotone" dataKey="intensity" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorTraffic)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
