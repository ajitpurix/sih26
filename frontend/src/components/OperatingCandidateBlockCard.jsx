import React from 'react';
import { Sparkles, ArrowRight, Train, Package, ShieldCheck, FileCheck } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function OperatingCandidateBlockCard({ candidate, onViewPlanner }) {
  if (!candidate) return null;

  return (
    <div style={{
      backgroundColor: '#0F172A',
      borderRadius: 16,
      overflow: 'hidden',
      color: '#fff',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      position: 'relative',
    }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(15,23,42,0) 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ padding: '24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Sparkles size={20} color="#FBBF24" />
          <span style={{ fontSize: 13, fontWeight: 800, color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Recommended Candidate Window
          </span>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', background: 'rgba(251,191,36,0.1)', color: '#FBBF24', borderRadius: 4, border: '1px solid rgba(251,191,36,0.2)', marginLeft: 'auto' }}>
            PROTOTYPE AI
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-end', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em', marginBottom: 4 }}>Candidate Block</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: 10 }}>
              {candidate.id}
              <StatusBadge status={candidate.status} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em', marginBottom: 4 }}>Section</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#E2E8F0' }}>{candidate.section}</div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em', marginBottom: 4 }}>Time Window</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#60A5FA', fontFamily: 'monospace' }}>{candidate.window} <span style={{ color: '#94A3B8', fontSize: 13, fontFamily: 'inherit' }}>({candidate.duration})</span></div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
          {/* Impact Stats */}
          <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={16} color="#60A5FA" />
              Operational Impact Analysis
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}><Train size={12} /> Pass. Trains</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: candidate.affectedPass === 0 ? '#10B981' : '#F59E0B' }}>{candidate.affectedPass}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}><Package size={12} /> Goods Trains</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: candidate.affectedGoods === 0 ? '#10B981' : '#F59E0B' }}>{candidate.affectedGoods}</div>
              </div>
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#94A3B8', fontWeight: 600 }}>Traffic Level</span>
              <StatusBadge status={candidate.traffic} />
            </div>
          </div>

          {/* Combined Maintenance Tasks */}
          <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileCheck size={16} color="#60A5FA" />
              Combined Maintenance Requests ({candidate.tasks.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {candidate.tasks.map(task => (
                <div key={task} style={{ fontSize: 12, color: '#CBD5E1', padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)' }}>
                  {task}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reasoning */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            System Reasoning
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8 }}>
            {candidate.reasoning.map((reason, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 13, color: '#CBD5E1', lineHeight: 1.4 }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>✓</span> {reason}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20 }}>
          <button
            onClick={onViewPlanner}
            style={{
              padding: '10px 24px', backgroundColor: '#3B82F6', color: '#fff', border: 'none', borderRadius: 8,
              fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'inherit'
            }}
          >
            Send to AI Planner <ArrowRight size={16} />
          </button>
          <div style={{ fontSize: 11, color: '#64748B', display: 'flex', alignItems: 'center' }}>
            Candidate window requires optimizer validation.
          </div>
        </div>
      </div>
    </div>
  );
}
