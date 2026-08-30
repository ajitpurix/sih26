import React from 'react';
import { Activity, Map } from 'lucide-react';

export default function OperatingCorridorStatus({ corridors }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Map size={16} color="#0F172A" />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Live Corridor Status</span>
          </div>
          <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Current traffic levels across sections</div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: '#F1F5F9', color: '#475569', borderRadius: 6, border: '1px solid #E2E8F0' }}>
          Simulated Data
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {corridors.map((c, i) => (
          <div key={c.section} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: i === corridors.length - 1 ? 'none' : '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 100 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c.color }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#1E293B' }}>{c.section}</div>
                <div style={{ fontSize: 10, color: '#64748B', fontWeight: 600, marginTop: 2 }}>TRAFFIC: {c.traffic}</div>
              </div>
            </div>
            
            <div style={{ flex: 1, display: 'flex', justifyContent: 'space-around', alignItems: 'center', px: 10 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase' }}>Next Train</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#334155', fontFamily: 'monospace' }}>{c.nextTrain}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase' }}>Available Window</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', fontFamily: 'monospace' }}>{c.window}</div>
              </div>
            </div>

            <div style={{ minWidth: 90, textAlign: 'right' }}>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', background: c.bg, color: c.color, borderRadius: 20 }}>
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
