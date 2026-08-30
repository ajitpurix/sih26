import React from 'react';
import { Bell, AlertTriangle, Clock, Sparkles, CheckCircle, X } from 'lucide-react';

export default function NotificationPanel({ notifications, onClose, onClearNotifications }) {
  const icons = {
    critical: <AlertTriangle size={14} color="#DC2626" />,
    warning: <Clock size={14} color="#D97706" />,
    info: <Sparkles size={14} color="#2563EB" />,
    success: <CheckCircle size={14} color="#16A34A" />,
  };

  return (
    <div style={{
      position: 'absolute', right: 0, top: '110%',
      width: 340, background: '#fff', border: '1px solid #E2E8F0',
      borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
      overflow: 'hidden', zIndex: 100,
    }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
          <Bell size={14} color="#2563EB" /> Notifications & Alerts
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 4 }}>
          <X size={14} color="#94A3B8" />
        </button>
      </div>

      {/* List */}
      <div style={{ maxHeight: 320, overflowY: 'auto' }}>
        {notifications.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', fontSize: 13, color: '#94A3B8' }}>No active notifications</div>
        ) : (
          notifications.map((n) => (
            <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid #F1F5F9', display: 'flex', gap: 10, background: !n.read ? '#F0F9FF' : '#fff' }}>
              <div style={{ marginTop: 2, flexShrink: 0, padding: 6, background: '#F1F5F9', borderRadius: '50%' }}>
                {icons[n.severity] || icons.info}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', lineHeight: 1.4 }}>{n.title}</div>
                <div style={{ fontSize: 11, color: '#64748B', marginTop: 2, lineHeight: 1.5 }}>{n.message}</div>
                <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, marginTop: 4 }}>{n.timestamp}</div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: '10px 16px', background: '#F8FAFC', borderTop: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: '#94A3B8' }}>{notifications.length} alert{notifications.length !== 1 ? 's' : ''}</span>
        <button onClick={onClearNotifications} style={{ background: 'none', border: 'none', fontSize: 12, fontWeight: 700, color: '#2563EB', cursor: 'pointer', fontFamily: 'inherit' }}>
          Clear All
        </button>
      </div>
    </div>
  );
}
