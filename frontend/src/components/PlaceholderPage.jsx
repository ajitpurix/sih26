import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Construction, ArrowLeft } from 'lucide-react';

export default function PlaceholderPage({ title, description }) {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F1F5F9' }}>
      <Navbar notifications={[]} onClearNotifications={() => {}} />
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar />
        <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
          <div style={{ maxWidth: 440, width: '100%', background: '#fff', borderRadius: 16, border: '1px solid #E2E8F0', padding: 36, boxShadow: '0 4px 16px rgba(0,0,0,0.06)', textAlign: 'center' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#EFF6FF', border: '2px solid #BFDBFE', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
              <Construction size={28} color="#2563EB" />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginBottom: 10 }}>{title}</h2>
            <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.7, marginBottom: 24 }}>
              {description || 'This section will be available in Phase 2 of the AI Automatic Block Planning rollout.'}
            </p>
            <div style={{ padding: '8px 12px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, fontSize: 11, color: '#92400E', marginBottom: 24 }}>
              ⚠ Prototype System — Full module integration in progress
            </div>
            <button
              onClick={() => navigate('/engineering/dashboard')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 20px', background: '#0B2240', border: 'none', borderRadius: 9, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              <ArrowLeft size={15} /> Return to Dashboard
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
