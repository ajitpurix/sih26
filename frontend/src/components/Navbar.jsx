import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Train, Bell, LogOut, ChevronDown, ShieldCheck } from 'lucide-react';
import NotificationPanel from './NotificationPanel';

export default function Navbar({ unreadCount = 0, notifications = [], onClearNotifications }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfileMenu(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="premium-glass-header" style={{
      padding: '0 24px',
      height: 70,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0,
    }}>
      {/* Left: Brand */}
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
        onClick={() => navigate('/engineering/dashboard')}
      >
        <div style={{ 
          padding: 10, 
          background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', 
          borderRadius: 12, 
          display: 'flex',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
        }}>
          <Train size={22} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', display: 'flex', alignItems: 'center', gap: 10, letterSpacing: '-0.01em', fontFamily: 'var(--font-heading)' }}>
            Railway AI Planner
            <span className="premium-badge premium-badge-info" style={{ fontSize: 10, letterSpacing: '0.05em' }}>
              Ops Control
            </span>
          </div>
          <div style={{ fontSize: 12, color: '#64748B', fontWeight: 500 }}>Indian Railways Block Management Platform</div>
        </div>
      </div>

      {/* Right: Status + Bell + Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>

        {/* Live status pill */}
        <div className="premium-badge premium-badge-gray" style={{ fontSize: 12, padding: '6px 14px', border: 'none', background: '#F1F5F9' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }}></span>
          <span style={{ color: '#475569', fontWeight: 600 }}>Division: Northern (DLI)</span>
        </div>

        {/* Notifications Bell */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfileMenu(false); }}
            style={{ 
              padding: 10, 
              background: showNotifications ? '#F1F5F9' : '#FFFFFF', 
              border: '1px solid #E2E8F0', 
              borderRadius: 12, 
              color: '#475569', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              position: 'relative',
              transition: 'all 0.2s',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -6, backgroundColor: '#EF4444', color: '#fff', fontSize: 10, fontWeight: 700, width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', boxShadow: '0 2px 4px rgba(239, 68, 68, 0.3)' }}>
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <NotificationPanel
              notifications={notifications}
              onClose={() => setShowNotifications(false)}
              onClearNotifications={onClearNotifications}
            />
          )}
        </div>

        {/* Profile Dropdown */}
        <div style={{ position: 'relative' }} ref={profileRef}>
          <button
            onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifications(false); }}
            style={{ 
              display: 'flex', alignItems: 'center', gap: 12, 
              background: showProfileMenu ? '#F8FAFC' : 'transparent', 
              border: '1px solid transparent', 
              borderRadius: 12, padding: '6px 12px 6px 6px', 
              cursor: 'pointer', color: '#0F172A',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ 
              width: 36, height: 36, borderRadius: '10px', 
              background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              fontSize: 12, fontWeight: 800, color: '#fff', letterSpacing: '0.05em',
              boxShadow: '0 2px 6px rgba(37, 99, 235, 0.2)'
            }}>
              ENG
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.2 }}>ENG001</div>
              <div style={{ fontSize: 11, color: '#64748B', fontWeight: 500 }}>Engineering</div>
            </div>
            <ChevronDown size={16} color="#94A3B8" />
          </button>

          {showProfileMenu && (
            <div className="animate-fade-in" style={{
              position: 'absolute', right: 0, top: 'calc(100% + 8px)',
              width: 280, background: '#fff', border: '1px solid rgba(226, 232, 240, 0.8)',
              borderRadius: 16, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)',
              overflow: 'hidden', zIndex: 100,
            }}>
              <div style={{ padding: '20px', background: '#F8FAFC', borderBottom: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Logged In User</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', fontFamily: 'var(--font-heading)' }}>ENG001</div>
                <div style={{ fontSize: 13, color: '#475569', marginTop: 4, fontWeight: 500 }}>Department: Engineering</div>
                <div style={{ fontSize: 13, color: '#475569', fontWeight: 500 }}>Role: Maintenance Engineer</div>
              </div>

              <div style={{ padding: '14px 20px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShieldCheck size={18} color="#059669" />
                <span style={{ fontSize: 13, color: '#334155', fontWeight: 600 }}>Access Level 3 — Field Engineer</span>
              </div>

              <button
                onClick={() => navigate('/')}
                style={{ 
                  width: '100%', padding: '14px 20px', background: 'none', border: 'none', 
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, 
                  fontSize: 14, fontWeight: 600, color: '#EF4444', fontFamily: 'inherit', textAlign: 'left',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <LogOut size={16} />
                Secure Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
