import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import { Eye, CalendarPlus, Search, Zap } from 'lucide-react';

export default function TrdFaultTable({ tasks, onSelectTask, onRequestBlock }) {
  const [search, setSearch] = useState('');
  const [sevFilter, setSevFilter] = useState('ALL');

  const filtered = tasks.filter((t) => {
    const q = search.toLowerCase();
    const matchSearch =
      t.taskId.toLowerCase().includes(q) ||
      t.assetId.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q) ||
      t.equipment.toLowerCase().includes(q) ||
      t.defectType.toLowerCase().includes(q);
    const matchSev = sevFilter === 'ALL' || t.severity.toUpperCase() === sevFilter;
    return matchSearch && matchSev;
  });

  const riskColor = (pct) =>
    pct >= 80 ? '#DC2626' : pct >= 60 ? '#D97706' : '#16A34A';

  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      {/* Controls */}
      <div style={{
        padding: '14px 18px',
        background: '#F8FAFC',
        borderBottom: '1px solid #E2E8F0',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
      }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: 8 }}>
            Critical Traction Tasks
            <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', background: '#DBEAFE', color: '#1E3A8A', borderRadius: 20 }}>
              {filtered.length} Active
            </span>
          </div>
          <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
            Click any row to inspect AI failure risk &amp; request maintenance block
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={14}
              color="#94A3B8"
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search Task, Asset, KM, Equipment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                paddingLeft: 30,
                paddingRight: 12,
                paddingTop: 7,
                paddingBottom: 7,
                border: '1px solid #CBD5E1',
                borderRadius: 8,
                fontSize: 12,
                width: 220,
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
          </div>
          <select
            value={sevFilter}
            onChange={(e) => setSevFilter(e.target.value)}
            style={{
              padding: '7px 10px',
              border: '1px solid #CBD5E1',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: 'inherit',
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="ALL">All Severities</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#F1F5F9' }}>
              {[
                'Task ID', 'Asset ID', 'Location', 'Section',
                'Equipment Type', 'Defect Type', 'Severity',
                'Duration', 'Isolation', 'AI Risk', 'Priority', 'Status', 'Actions',
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: '10px 11px',
                    textAlign: 'left',
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#64748B',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    borderBottom: '1px solid #E2E8F0',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={13}
                  style={{ padding: 32, textAlign: 'center', color: '#94A3B8', fontSize: 13 }}
                >
                  No tasks match the current filter.
                </td>
              </tr>
            ) : (
              filtered.map((task, i) => (
                <tr
                  key={task.taskId}
                  onClick={() => onSelectTask(task)}
                  style={{
                    background: i % 2 === 0 ? '#fff' : '#FAFAFA',
                    cursor: 'pointer',
                    borderBottom: '1px solid #F1F5F9',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#EFF6FF')}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = i % 2 === 0 ? '#fff' : '#FAFAFA')
                  }
                >
                  <td style={{ padding: '9px 11px', fontWeight: 800, color: '#6366F1' }}>
                    {task.taskId}
                  </td>
                  <td style={{ padding: '9px 11px', fontFamily: 'monospace', fontWeight: 600, color: '#1E293B' }}>
                    {task.assetId}
                  </td>
                  <td style={{ padding: '9px 11px', fontWeight: 600, color: '#1E293B' }}>
                    {task.location}
                  </td>
                  <td style={{ padding: '9px 11px', color: '#475569' }}>
                    {task.section}
                  </td>
                  <td style={{ padding: '9px 11px', fontWeight: 600, color: '#4338CA' }}>
                    {task.equipment}
                  </td>
                  <td style={{ padding: '9px 11px', color: '#334155', fontWeight: 500 }}>
                    {task.defectType}
                  </td>
                  <td style={{ padding: '9px 11px' }}>
                    <StatusBadge status={task.severity} />
                  </td>
                  <td style={{ padding: '9px 11px', fontWeight: 600, color: '#475569' }}>
                    {task.duration}
                  </td>
                  <td style={{ padding: '9px 11px' }}>
                    {task.disconnectionRequired === 'Required' ? (
                       <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#D97706', fontWeight: 700, fontSize: 11 }}>
                         <Zap size={12} /> Required
                       </span>
                    ) : (
                      <span style={{ color: '#94A3B8', fontSize: 11 }}>No</span>
                    )}
                  </td>

                  {/* AI Risk bar */}
                  <td style={{ padding: '9px 11px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 800, color: riskColor(task.aiRiskPct), minWidth: 32 }}>
                        {task.aiRiskPct}%
                      </span>
                      <div style={{ width: 50, height: 5, background: '#E2E8F0', borderRadius: 4, overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${task.aiRiskPct}%`,
                            height: '100%',
                            backgroundColor: riskColor(task.aiRiskPct),
                            borderRadius: 4,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '9px 11px' }}>
                    <StatusBadge status={task.priority} />
                  </td>
                  <td style={{ padding: '9px 11px' }}>
                    <StatusBadge status={task.status} />
                  </td>

                  <td style={{ padding: '9px 11px' }} onClick={(e) => e.stopPropagation()}>
                    <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                      <button
                        onClick={() => onSelectTask(task)}
                        title="View Details"
                        style={{
                          padding: 5,
                          border: 'none',
                          background: '#F1F5F9',
                          borderRadius: 6,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <Eye size={14} color="#475569" />
                      </button>
                      <button
                        onClick={() => onRequestBlock(task)}
                        style={{
                          padding: '4px 8px',
                          background: '#D97706',
                          border: 'none',
                          borderRadius: 6,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          color: '#fff',
                          fontSize: 11,
                          fontWeight: 700,
                          fontFamily: 'inherit',
                        }}
                      >
                        <CalendarPlus size={12} color="#fff" /> Block
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
