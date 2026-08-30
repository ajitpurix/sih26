import React from 'react';
import { ShieldAlert, CheckCircle2, AlertOctagon } from 'lucide-react';

export default function AssetHealthCard({ assetHealth }) {
  const bars = [
    { label: 'Healthy Tracks', pct: assetHealth.healthyPct, color: '#10B981', icon: <CheckCircle2 size={13} color="#059669" /> },
    { label: 'At-Risk Sections', pct: assetHealth.atRiskPct, color: '#F59E0B', icon: <ShieldAlert size={13} color="#D97706" /> },
    { label: 'Critical Defects', pct: assetHealth.criticalPct, color: '#EF4444', icon: <AlertOctagon size={13} color="#DC2626" /> },
  ];

  return (
    <div style={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Track Asset Health</div>
          <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Structural condition of track corridors</div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: '#FEF3C7', color: '#92400E', border: '1px solid #FDE68A', borderRadius: 6 }}>
          Simulated Telemetry
        </span>
      </div>

      {/* Big stat */}
      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Overall Availability</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#1D4ED8', marginTop: 2 }}>{assetHealth.overallAvailability}%</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', background: '#DCFCE7', color: '#14532D', borderRadius: 20 }}>Target &gt; 92%</span>
          <div style={{ fontSize: 10, color: '#94A3B8', marginTop: 4 }}>Last sync: {assetHealth.lastInspected}</div>
        </div>
      </div>

      {/* Health Bars */}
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
              <div style={{ width: `${b.pct}%`, height: '100%', backgroundColor: b.color, borderRadius: 6 }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Counters */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#92400E' }}>High Risk Assets</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#78350F', marginTop: 2 }}>{assetHealth.highRiskAssetsCount}</div>
        </div>
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 14px', textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#991B1B' }}>Open Defect Reports</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#7F1D1D', marginTop: 2 }}>{assetHealth.openDefectsCount}</div>
        </div>
      </div>
    </div>
  );
}
