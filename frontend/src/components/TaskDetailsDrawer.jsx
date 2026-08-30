import React from 'react';
import StatusBadge from './StatusBadge';
import { X, CalendarPlus, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';

export default function TaskDetailsDrawer({ task, onClose, onRequestBlock }) {
  if (!task) return null;

  const riskColor = task.aiRiskPct >= 80 ? '#EF4444' : task.aiRiskPct >= 60 ? '#F59E0B' : '#10B981';

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', backgroundColor: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(2px)' }}>
      <div style={{ width: '100%', maxWidth: 520, backgroundColor: '#fff', height: '100%', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 30px rgba(0,0,0,0.2)', borderLeft: '1px solid #E2E8F0' }}>

        {/* Header — works for Engineering (defectType/assetId) and S&T (faultType/equipment) */}
        <div style={{ padding: '18px 20px', backgroundColor: '#0B2240', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {task.faultType ? 'S&T Task Detail' : 'Track Task Detail'}
              </span>
              <StatusBadge status={task.severity} />
            </div>
            <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>
              {task.taskId} — {task.defectType || task.faultType}
            </div>
            <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>
              {task.equipment ? `${task.equipment} · ` : `Asset ${task.assetId} · `}
              {task.location} (Section {task.section})
            </div>
          </div>
          <button onClick={onClose} style={{ padding: 6, background: '#16365C', border: 'none', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <X size={18} color="#CBD5E1" />
          </button>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Overdue alert */}
          {task.daysOverdue > 0 && (
            <div style={{ padding: '12px 14px', background: '#FEF2F2', borderLeft: '4px solid #DC2626', borderRadius: 8, display: 'flex', gap: 10 }}>
              <AlertTriangle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#7F1D1D' }}>Overdue by {task.daysOverdue} Days</div>
                <div style={{ fontSize: 12, color: '#991B1B', marginTop: 3 }}>
                  Raised: {task.raisedDate} &nbsp;|&nbsp; Due: {task.dueDate}. Block grant urgently required.
                </div>
              </div>
            </div>
          )}

          {/* Details grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, padding: 14 }}>
            {[
              { label: 'Location / Section', value: `${task.location} (${task.section})` },
              { label: 'Required Duration', value: task.duration },
              { label: 'Raised Date', value: task.raisedDate },
              { label: 'Due Date', value: task.dueDate },
              ...(task.disconnectionRequired ? [{ label: 'Electrical Isolation', value: task.disconnectionRequired }] : []),
              { label: 'Status', el: <StatusBadge status={task.status} /> },
              { label: 'Priority', el: <StatusBadge status={task.priority} /> },
            ].map(({ label, value, el }) => (
              <div key={label}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{label}</div>
                {el ? el : <div style={{ fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{value}</div>}
              </div>
            ))}
          </div>

          {/* AI Risk Panel */}
          <div style={{ background: '#0F172A', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Simulated Failure Risk Score</div>
              <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: 'rgba(251,191,36,0.15)', color: '#FBBF24', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 6 }}>
                Prototype AI Model
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: '#94A3B8' }}>Predicted Failure Risk:</span>
              <span style={{ fontSize: 26, fontWeight: 800, color: '#FBBF24' }}>{task.aiRiskPct}%</span>
            </div>
            <div style={{ width: '100%', height: 10, background: '#1E293B', borderRadius: 6, overflow: 'hidden' }}>
              <div style={{ width: `${task.aiRiskPct}%`, height: '100%', backgroundColor: riskColor, borderRadius: 6 }}></div>
            </div>
            <div style={{ fontSize: 10, color: '#475569', marginTop: 8, fontStyle: 'italic' }}>
              * Prototype prediction based on defect severity, age, and corridor load data.
            </div>
          </div>

          {/* AI Priority Reasoning */}
          <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1E3A8A' }}>
                <Info size={15} color="#2563EB" /> AI Priority Reasoning
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', background: '#BFDBFE', color: '#1E3A8A', borderRadius: 20 }}>
                Score: {task.score} / 100
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(task.aiReasons || []).map((reason, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <CheckCircle2 size={14} color="#2563EB" style={{ flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 12, color: '#334155', lineHeight: 1.5 }}>{reason}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div style={{ padding: '14px 20px', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', display: 'flex', gap: 10, justifyContent: 'flex-end', flexShrink: 0 }}>
          <button onClick={onClose} style={{ padding: '8px 18px', border: '1px solid #CBD5E1', borderRadius: 8, background: '#fff', fontSize: 13, fontWeight: 600, color: '#334155', cursor: 'pointer', fontFamily: 'inherit' }}>
            Close
          </button>
          <button
            onClick={() => { onClose(); onRequestBlock(task); }}
            style={{ padding: '8px 18px', border: 'none', borderRadius: 8, background: '#D97706', fontSize: 13, fontWeight: 700, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit' }}
          >
            <CalendarPlus size={15} /> Request Block
          </button>
        </div>
      </div>
    </div>
  );
}
