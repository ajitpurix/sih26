import React, { useState } from 'react';
import { X, Calendar, Clock, FileText, CheckCircle2, AlertCircle, Zap } from 'lucide-react';

export default function SntBlockRequestModal({ task, onClose, onSubmitBlockRequest }) {
  const [date, setDate] = useState('2026-08-30');
  const [startTime, setStartTime] = useState('23:00');
  const [endTime, setEndTime] = useState('01:00');
  const [disconnection, setDisconnection] = useState('Yes — power isolation required');
  const [reason, setReason] = useState('Critical signal fault rectification requiring line block');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!task) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onSubmitBlockRequest({
          taskId: task.taskId,
          faultType: task.faultType,
          location: task.location,
          section: task.section,
          requestedWindow: `${startTime} – ${endTime}`,
          duration: task.duration,
          requestedDate: date,
          disconnection,
          reason,
        });
        onClose();
      }, 1200);
    }, 600);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 50,
      backgroundColor: 'rgba(15,23,42,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      backdropFilter: 'blur(2px)',
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 14,
        boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
        width: '100%',
        maxWidth: 500,
        overflow: 'hidden',
        border: '1px solid #E2E8F0',
      }}>
        {/* Header */}
        <div style={{ padding: '16px 20px', background: '#0B2240', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Calendar size={18} color="#FBBF24" />
            <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Request S&T Maintenance Block</span>
          </div>
          <button onClick={onClose} style={{ background: '#16365C', border: 'none', borderRadius: 6, padding: 5, cursor: 'pointer', display: 'flex' }}>
            <X size={16} color="#94A3B8" />
          </button>
        </div>

        {/* Body */}
        {success ? (
          <div style={{ padding: '40px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={30} color="#16A34A" />
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>Block Request Submitted</div>
            <div style={{ fontSize: 13, color: '#475569', maxWidth: 340, lineHeight: 1.7 }}>
              Task <strong>{task.taskId}</strong> status updated to{' '}
              <span style={{ color: '#D97706', fontWeight: 700 }}>Pending Approval</span>.
              Notification sent to Operating Control.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Task context */}
            <div style={{ padding: '10px 14px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 8, fontSize: 12 }}>
              <div style={{ fontWeight: 700, color: '#1E3A8A', marginBottom: 4 }}>Task Context</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                <span>Task: <strong>{task.taskId}</strong> — {task.equipment}</span>
                <span>Severity: <strong style={{ color: '#DC2626' }}>{task.severity}</strong></span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#334155', marginTop: 2 }}>
                <span>Location: <strong>{task.location} ({task.section})</strong></span>
                <span>Duration: <strong>{task.duration}</strong></span>
              </div>
            </div>

            {/* Date */}
            <div>
              <label style={labelStyle}>Preferred Maintenance Date</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={14} color="#94A3B8" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={labelStyle}>Start Time (IST)</label>
                <div style={{ position: 'relative' }}>
                  <Clock size={14} color="#94A3B8" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                  <input type="time" required value={startTime} onChange={(e) => setStartTime(e.target.value)} style={inputStyle} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>End Time (IST)</label>
                <div style={{ position: 'relative' }}>
                  <Clock size={14} color="#94A3B8" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                  <input type="time" required value={endTime} onChange={(e) => setEndTime(e.target.value)} style={inputStyle} />
                </div>
              </div>
            </div>

            {/* S&T-specific: Disconnection Required */}
            <div>
              <label style={labelStyle}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Zap size={12} color="#D97706" />
                  Disconnection Required
                </span>
              </label>
              <select
                value={disconnection}
                onChange={(e) => setDisconnection(e.target.value)}
                style={{ ...inputStyle, paddingLeft: 12, cursor: 'pointer' }}
              >
                <option value="No">No</option>
                <option value="Yes — power isolation required">Yes — power isolation required</option>
                <option value="Yes — point machine electrical isolation">Yes — point machine electrical isolation</option>
                <option value="Yes — relay cabin power isolation required">Yes — relay cabin power isolation required</option>
                <option value="Yes — OFC / telecom circuit disconnection">Yes — OFC / telecom circuit disconnection</option>
              </select>
            </div>

            {/* Reason */}
            <div>
              <label style={labelStyle}>Justification / Reason</label>
              <div style={{ position: 'relative' }}>
                <FileText size={14} color="#94A3B8" style={{ position: 'absolute', left: 10, top: 10 }} />
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  style={{ ...inputStyle, paddingTop: 8, paddingBottom: 8, resize: 'vertical' }}
                />
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{ padding: '8px 12px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, display: 'flex', gap: 8, fontSize: 11, color: '#92400E' }}>
              <AlertCircle size={14} color="#D97706" style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                Submitting creates an official S&T block permit record. Disconnection arrangements must be pre-coordinated with the Traffic Department. Final approval via Operating Control.
              </span>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 4, borderTop: '1px solid #F1F5F9', marginTop: 2 }}>
              <button
                type="button"
                onClick={onClose}
                style={{ padding: '8px 18px', border: '1px solid #CBD5E1', borderRadius: 8, background: '#fff', fontSize: 13, fontWeight: 600, color: '#334155', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{ padding: '8px 22px', border: 'none', borderRadius: 8, background: loading ? '#93C5FD' : '#1D4ED8', fontSize: 13, fontWeight: 700, color: '#fff', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}
              >
                {loading ? 'Submitting...' : 'Submit Block Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: 11,
  fontWeight: 700,
  color: '#475569',
  marginBottom: 5,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

const inputStyle = {
  width: '100%',
  paddingLeft: 30,
  paddingRight: 12,
  paddingTop: 8,
  paddingBottom: 8,
  border: '1px solid #CBD5E1',
  borderRadius: 8,
  fontSize: 13,
  fontFamily: 'inherit',
  outline: 'none',
};
