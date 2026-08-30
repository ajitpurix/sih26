import React from 'react';
import { AlertOctagon, Info } from 'lucide-react';

export default function OperatingConflicts({ conflicts }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #FECACA',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(239, 68, 68, 0.05)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #FECACA', background: '#FEF2F2', display: 'flex', alignItems: 'center', gap: 8 }}>
        <AlertOctagon size={16} color="#DC2626" />
        <span style={{ fontSize: 14, fontWeight: 700, color: '#991B1B' }}>Operational Conflicts</span>
      </div>

      <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {conflicts.map((c, i) => (
          <div key={c.id} style={{ borderBottom: i === conflicts.length - 1 ? 'none' : '1px solid #F1F5F9', paddingBottom: i === conflicts.length - 1 ? 0 : 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#1E293B' }}>CONFLICT #{i + 1}</div>
              <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 4, background: c.severity === 'HIGH' ? '#FEF2F2' : '#FFFBEB', color: c.severity === 'HIGH' ? '#DC2626' : '#D97706', border: `1px solid ${c.severity === 'HIGH' ? '#FECACA' : '#FDE68A'}` }}>
                {c.severity} SEVERITY
              </span>
            </div>

            <div style={{ fontSize: 12, color: '#334155', display: 'grid', gridTemplateColumns: '80px 1fr', gap: 4, marginBottom: 8 }}>
              <div style={{ color: '#64748B', fontWeight: 600 }}>Request:</div>
              <div style={{ fontWeight: 700 }}>{c.request}</div>
              <div style={{ color: '#64748B', fontWeight: 600 }}>Requested:</div>
              <div>{c.requested} ({c.section})</div>
            </div>

            <div style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 8, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#DC2626', marginBottom: 4 }}>Conflict:</div>
              <div style={{ fontSize: 12, color: '#334155', marginBottom: 8 }}>{c.conflictDetail}</div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                <Info size={14} color="#0284C7" style={{ flexShrink: 0, marginTop: 1 }} />
                <div style={{ fontSize: 11, color: '#0369A1', fontWeight: 600 }}>{c.recommendation}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
