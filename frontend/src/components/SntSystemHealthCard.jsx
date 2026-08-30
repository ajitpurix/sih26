import React from 'react';
import { Radio, Cpu, Wifi } from 'lucide-react';

export default function SntSystemHealthCard({ systemHealth }) {
  const bars = [
    {
      label: 'Signal System',
      pct: systemHealth.signalAvailability,
      color: '#10B981',
      icon: <Radio size={13} color="#059669" />,
    },
    {
      label: 'Interlocking',
      pct: systemHealth.interlockingAvailability,
      color: '#3B82F6',
      icon: <Cpu size={13} color="#2563EB" />,
    },
    {
      label: 'Telecom',
      pct: systemHealth.telecomAvailability,
      color: '#F59E0B',
      icon: <Wifi size={13} color="#D97706" />,
    },
  ];

  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      padding: '18px 20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Signal &amp; System Health</div>
          <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Real-time S&T infrastructure status</div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: '#FEF3C7', color: '#92400E', border: '1px solid #FDE68A', borderRadius: 6 }}>
          Simulated Telemetry
        </span>
      </div>

      {/* Primary stat — Signal Availability */}
      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Signal Availability
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#1D4ED8', marginTop: 2 }}>
            {systemHealth.signalAvailability}%
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', background: '#DCFCE7', color: '#14532D', borderRadius: 20 }}>
            Target &gt; 95%
          </span>
          <div style={{ fontSize: 10, color: '#94A3B8', marginTop: 4 }}>
            Last sync: {systemHealth.lastSyncTime}
          </div>
        </div>
      </div>

      {/* System Availability Bars */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {bars.map((b) => (
          <div key={b.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: '#334155' }}>
                {b.icon} {b.label}
              </div>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#1E293B' }}>{b.pct}%</span>
            </div>
            <div style={{ width: '100%', background: '#F1F5F9', borderRadius: 6, height: 8, overflow: 'hidden' }}>
              <div style={{ width: `${b.pct}%`, height: '100%', backgroundColor: b.color, borderRadius: 6 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Counter grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#991B1B' }}>Critical Assets</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#7F1D1D', marginTop: 2 }}>
            {systemHealth.criticalAssetsCount}
          </div>
        </div>
        <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#92400E' }}>High Risk</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#78350F', marginTop: 2 }}>
            {systemHealth.highRiskAssetsCount}
          </div>
        </div>
        <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#9A3412' }}>Open Faults</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#7C2D12', marginTop: 2 }}>
            {systemHealth.openFaultsCount}
          </div>
        </div>
      </div>
    </div>
  );
}
