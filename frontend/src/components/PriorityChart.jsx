import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from 'recharts';

export default function PriorityChart({
  data,
  title = 'Maintenance Priority Backlog',
  subtitle = 'Breakdown by severity level',
  total = 42,
  totalLabel = 'Tasks Total',
}) {
  const legendCols = Math.min(data.length, 4);

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>{title}</div>
        <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>{total} {totalLabel}</span>
      </div>
      <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 14 }}>{subtitle}</div>

      <div style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="name" tickLine={false} axisLine={{ stroke: '#E2E8F0' }} tick={{ fill: '#64748B', fontSize: 11, fontWeight: 600 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: 8, border: 'none', fontSize: 12, fontWeight: 700 }}
              cursor={{ fill: 'rgba(241,245,249,0.5)' }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={38}>
              {data.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend row */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${legendCols}, 1fr)`, gap: 6, marginTop: 12, paddingTop: 12, borderTop: '1px solid #F1F5F9' }}>
        {data.map((item) => (
          <div key={item.name} style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: '#64748B' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: item.fill, display: 'inline-block' }}></span>
              {item.name}
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', marginTop: 2 }}>{item.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
