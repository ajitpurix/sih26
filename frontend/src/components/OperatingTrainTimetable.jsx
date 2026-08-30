import React from 'react';
import StatusBadge from './StatusBadge';

export default function OperatingTrainTimetable({ timetable }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Upcoming Train Movements</div>
        <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Passenger and scheduled freight timetable</div>
      </div>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#fff' }}>
              {['Train ID', 'Type', 'Section', 'Arr', 'Dep', 'Priority', 'Status'].map((h) => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #E2E8F0', whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timetable.map((t, i) => {
              const isGoods = t.type === 'Goods';
              return (
                <tr key={t.id} style={{ borderBottom: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                  <td style={{ padding: '10px 14px', fontWeight: 800, color: isGoods ? '#D97706' : '#1D4ED8' }}>{t.id}</td>
                  <td style={{ padding: '10px 14px', color: '#475569', fontWeight: 500 }}>
                    {t.type}
                  </td>
                  <td style={{ padding: '10px 14px', color: '#1E293B', fontWeight: 600 }}>{t.section}</td>
                  <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#334155' }}>{t.arrival}</td>
                  <td style={{ padding: '10px 14px', fontFamily: 'monospace', color: '#334155' }}>{t.departure}</td>
                  <td style={{ padding: '10px 14px' }}><StatusBadge status={t.priority} /></td>
                  <td style={{ padding: '10px 14px' }}>
                    {t.status === 'Forecast' ? (
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#92400E', background: '#FEF3C7', padding: '2px 8px', borderRadius: 12 }}>{t.status}</span>
                    ) : (
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#166534', background: '#DCFCE7', padding: '2px 8px', borderRadius: 12 }}>{t.status}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
