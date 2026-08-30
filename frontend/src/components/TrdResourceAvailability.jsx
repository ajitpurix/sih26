import React from 'react';
import { Users, Truck, Zap, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export default function TrdResourceAvailability({ resources }) {
  const getIcon = (type) => {
    switch (type) {
      case 'Maintenance Crew': return <Users size={14} />;
      case 'Vehicle': return <Truck size={14} />;
      case 'Electrical Isolation': return <Zap size={14} />;
      default: return <Users size={14} />;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Available': return <CheckCircle2 size={14} color="#16A34A" />;
      case 'Busy': return <AlertCircle size={14} color="#DC2626" />;
      case 'Maintenance': return <Clock size={14} color="#D97706" />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return '#DCFCE7';
      case 'Busy': return '#FEF2F2';
      case 'Maintenance': return '#FEF3C7';
      default: return '#F1F5F9';
    }
  };

  const getStatusTextColor = (status) => {
    switch (status) {
      case 'Available': return '#166534';
      case 'Busy': return '#991B1B';
      case 'Maintenance': return '#92400E';
      default: return '#475569';
    }
  };

  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Resource Availability</div>
        <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Current status of TRD personnel and equipment</div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#F8FAFC' }}>
              <th style={thStyle}>Resource</th>
              <th style={thStyle}>Dept</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Availability</th>
              <th style={thStyle}>Current Assignment</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((res, i) => (
              <tr key={res.id} style={{ borderBottom: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <td style={{ ...tdStyle, fontWeight: 700, color: '#1E293B' }}>{res.name}</td>
                <td style={{ ...tdStyle, fontWeight: 600, color: '#6366F1' }}>{res.dept}</td>
                <td style={{ ...tdStyle, color: '#475569' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {getIcon(res.type)}
                    {res.type}
                  </div>
                </td>
                <td style={tdStyle}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '4px 10px',
                    borderRadius: 20,
                    background: getStatusColor(res.status),
                    color: getStatusTextColor(res.status),
                    fontSize: 11,
                    fontWeight: 700,
                  }}>
                    {getStatusIcon(res.status)}
                    {res.status}
                  </div>
                </td>
                <td style={{ ...tdStyle, color: res.status === 'Available' ? '#94A3B8' : '#334155', fontWeight: res.status !== 'Available' ? 600 : 400 }}>
                  {res.assignment}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding: '10px 14px',
  textAlign: 'left',
  fontSize: 10,
  fontWeight: 700,
  color: '#64748B',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  borderBottom: '1px solid #E2E8F0',
};

const tdStyle = {
  padding: '10px 14px',
};
