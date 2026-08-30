import React from 'react';
import StatusBadge from './StatusBadge';

export default function OperatingBlockRequests({ requests }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Department Block Requests</div>
        <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Maintenance requests submitted by Engineering, S&T, and TRD</div>
      </div>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#fff' }}>
              {['Req ID', 'Dept', 'Task', 'Section', 'Window', 'Duration', 'Priority', 'Status'].map((h) => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map((r, i) => (
              <tr key={r.reqId} style={{ borderBottom: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <td style={{ padding: '10px 14px', fontWeight: 800, color: '#475569' }}>{r.reqId}</td>
                <td style={{ padding: '10px 14px' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 6px', borderRadius: 4, background: r.dept === 'Engineering' ? '#E0E7FF' : r.dept === 'S&T' ? '#FEF3C7' : '#FCE7F3', color: r.dept === 'Engineering' ? '#3730A3' : r.dept === 'S&T' ? '#92400E' : '#9D174D' }}>
                    {r.badge}
                  </span>
                </td>
                <td style={{ padding: '10px 14px', fontWeight: 700, color: '#1E293B' }}>{r.task}</td>
                <td style={{ padding: '10px 14px', fontWeight: 600, color: '#475569' }}>{r.section}</td>
                <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#334155' }}>{r.window}</td>
                <td style={{ padding: '10px 14px', color: '#475569' }}>{r.duration}</td>
                <td style={{ padding: '10px 14px' }}><StatusBadge status={r.priority} /></td>
                <td style={{ padding: '10px 14px' }}><StatusBadge status={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
