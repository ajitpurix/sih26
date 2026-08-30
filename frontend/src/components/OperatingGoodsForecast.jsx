import React from 'react';
import StatusBadge from './StatusBadge';
import { Package } from 'lucide-react';

export default function OperatingGoodsForecast({ forecast }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      height: '100%'
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Package size={16} color="#0F172A" />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Goods Train Forecast</span>
          </div>
          <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Predicted ad-hoc goods movements</div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: '#FEF3C7', color: '#92400E', border: '1px solid #FDE68A', borderRadius: 6 }}>
          Prototype Simulated Forecast
        </span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#F8FAFC' }}>
              <th style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0' }}>Forecast ID</th>
              <th style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0' }}>Section</th>
              <th style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0' }}>Time</th>
              <th style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0' }}>Confidence</th>
              <th style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0' }}>Traffic Impact</th>
            </tr>
          </thead>
          <tbody>
            {forecast.map((f, i) => (
              <tr key={f.id} style={{ borderBottom: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <td style={{ padding: '10px 14px', fontWeight: 800, color: '#475569' }}>{f.id}</td>
                <td style={{ padding: '10px 14px', fontWeight: 600, color: '#1E293B' }}>{f.section}</td>
                <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#334155' }}>{f.time}</td>
                <td style={{ padding: '10px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: f.confidence > 80 ? '#16A34A' : '#D97706', minWidth: 28 }}>{f.confidence}%</span>
                    <div style={{ width: 40, height: 4, background: '#E2E8F0', borderRadius: 2 }}>
                       <div style={{ width: `${f.confidence}%`, height: '100%', background: f.confidence > 80 ? '#16A34A' : '#D97706', borderRadius: 2 }} />
                    </div>
                  </div>
                </td>
                <td style={{ padding: '10px 14px' }}><StatusBadge status={f.impact} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
