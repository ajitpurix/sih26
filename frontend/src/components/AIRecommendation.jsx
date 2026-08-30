import React from 'react';
import StatusBadge from './StatusBadge';
import { Sparkles, Calendar, Clock, MapPin, CheckCircle2, ArrowRight, Layers } from 'lucide-react';

export default function AIRecommendation({ recommendation, onRequestBlock, onViewPlanner }) {
  if (!recommendation) return null;

  return (
    <div style={{ backgroundColor: '#0F172A', borderRadius: 12, padding: '20px 22px', border: '1px solid #1E293B', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>

      {/* Subtle background glow */}
      <div style={{ position: 'absolute', right: -30, top: -30, width: 180, height: 180, background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Badge row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '5px 14px', background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.25)', borderRadius: 20, fontSize: 12, fontWeight: 700, color: '#FBBF24' }}>
            <Sparkles size={14} color="#FBBF24" />
            ⭐ AI Block Recommendation
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', background: '#1E293B', color: '#64748B', borderRadius: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Candidate Proposal · Not Approved
          </span>
        </div>

        {/* Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>
            Task {recommendation.taskId} — {recommendation.defectType || recommendation.faultType}
          </div>
          <StatusBadge status={recommendation.priority} />
        </div>
        <div style={{ fontSize: 12, color: '#64748B', marginBottom: 16 }}>
          Simulated Risk Score: <strong style={{ color: '#FBBF24' }}>{recommendation.aiRiskPct}%</strong>
          &nbsp;|&nbsp; Candidate Block: <strong style={{ color: '#60A5FA' }}>{recommendation.candidateBlockId}</strong>
        </div>

        {/* Metadata grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, padding: '14px 16px', background: 'rgba(30,41,59,0.7)', border: '1px solid #334155', borderRadius: 10, marginBottom: 16 }}>
          {[
            { icon: <MapPin size={13} color="#60A5FA" />, label: 'Location', value: recommendation.location },
            { icon: <Clock size={13} color="#FBBF24" />, label: 'Recommended Window', value: recommendation.recommendedWindow },
            { icon: <Calendar size={13} color="#34D399" />, label: 'Duration', value: recommendation.requiredDuration },
            { icon: <Layers size={13} color="#C084FC" />, label: 'Potential Coordination', value: `${recommendation.potentialCoordinationCount} Tasks Nearby` },
          ].map(({ icon, label, value }) => (
            <div key={label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
                {icon} {label}
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#E2E8F0' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* AI Rationale */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            AI Optimization Rationale:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {recommendation.reasoning.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <CheckCircle2 size={13} color="#3B82F6" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.55 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, paddingTop: 14, borderTop: '1px solid #1E293B' }}>
          <span style={{ fontSize: 11, color: '#475569', fontStyle: 'italic' }}>
            * Candidate only — compatibility verification pending optimization engine.
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={onViewPlanner} style={{ padding: '8px 14px', background: '#1E293B', border: '1px solid #334155', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#CBD5E1', cursor: 'pointer', fontFamily: 'inherit' }}>
              View AI Planner
            </button>
            <button onClick={onRequestBlock} style={{ padding: '8px 16px', background: '#D97706', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 700, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'inherit' }}>
              Request Block <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
