import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import { Layers, X, Info, HelpCircle } from 'lucide-react';

export default function CoordinationCard({ coordination }) {
  const [showModal, setShowModal] = useState(false);

  const deptColors = {
    ENG: { bg: '#DBEAFE', color: '#1E3A8A' },
    'S&T': { bg: '#EDE9FE', color: '#4C1D95' },
    TRD: { bg: '#FEF3C7', color: '#78350F' },
  };

  return (
    <>
      <div style={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={16} color="#6366F1" />
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>Cross-Dept Coordination</div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: '#EDE9FE', color: '#4338CA', border: '1px solid #C7D2FE', borderRadius: 6 }}>
            Potential
          </span>
        </div>

        <div style={{ fontSize: 11, color: '#64748B' }}>{coordination.summaryText}</div>

        {/* Tasks list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {coordination.tasks.map((task) => {
            const dc = deptColors[task.deptBadge] || { bg: '#F1F5F9', color: '#334155' };
            return (
              <div key={task.id} style={{ padding: '9px 12px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 10, fontWeight: 800, padding: '2px 7px', background: dc.bg, color: dc.color, borderRadius: 5, flexShrink: 0 }}>
                    {task.deptBadge}
                  </span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#1E293B' }}>{task.id} — {task.type}</div>
                    <div style={{ fontSize: 10, color: '#64748B' }}>{task.location} · {task.duration}</div>
                  </div>
                </div>
                <StatusBadge status={task.status} />
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #F1F5F9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#94A3B8' }}>
            <HelpCircle size={13} color="#CBD5E1" />
            Compatibility check pending
          </div>
          <button
            onClick={() => setShowModal(true)}
            style={{ padding: '6px 12px', background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: 7, fontSize: 11, fontWeight: 700, color: '#4338CA', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            View Coordination
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(15,23,42,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, backdropFilter: 'blur(2px)' }}>
          <div style={{ background: '#fff', borderRadius: 14, width: '100%', maxWidth: 480, boxShadow: '0 20px 50px rgba(0,0,0,0.2)', overflow: 'hidden', border: '1px solid #E2E8F0' }}>
            <div style={{ padding: '16px 20px', background: '#0B2240', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={18} color="#A78BFA" />
                <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Potential Corridor Maintenance Bundle</span>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background: '#16365C', border: 'none', borderRadius: 6, padding: 5, cursor: 'pointer', display: 'flex' }}>
                <X size={16} color="#94A3B8" />
              </button>
            </div>

            <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ padding: '10px 14px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, display: 'flex', gap: 8, fontSize: 12, color: '#78350F' }}>
                <Info size={16} color="#D97706" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <strong>Unconfirmed Bundle:</strong> Grouping these 3 tasks into a single window at KM100–KM101 may reduce total corridor closure time by up to 2.5 hours. Resource and safety compatibility requires the optimization engine.
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {coordination.tasks.map((t) => {
                  const dc = deptColors[t.deptBadge] || { bg: '#F1F5F9', color: '#334155' };
                  return (
                    <div key={t.id} style={{ padding: '12px 14px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                          <span style={{ fontWeight: 800, fontSize: 12, color: '#1E293B' }}>{t.id}</span>
                          <span style={{ fontSize: 10, padding: '2px 7px', background: dc.bg, color: dc.color, borderRadius: 4, fontWeight: 700 }}>{t.dept}</span>
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: '#334155', marginTop: 2 }}>{t.type}</div>
                        <div style={{ fontSize: 11, color: '#94A3B8' }}>Location: {t.location} · Duration: {t.duration}</div>
                      </div>
                      <StatusBadge status={t.status} />
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #F1F5F9', paddingTop: 14 }}>
                <button onClick={() => setShowModal(false)} style={{ padding: '8px 20px', background: '#0F172A', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 700, color: '#fff', cursor: 'pointer', fontFamily: 'inherit' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
