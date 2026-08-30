import React, { useState } from 'react';
import PropTypes from 'prop-types';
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

  const riskColorClass = (pct) =>
    pct >= 80 ? 'bg-red-600 text-red-600' : pct >= 60 ? 'bg-amber-600 text-amber-600' : 'bg-green-600 text-green-600';

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Controls */}
      <div className="px-4 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
            Critical Traction Tasks
            <span className="text-[11px] font-bold px-2 py-0.5 bg-blue-100 text-blue-900 rounded-full">
              {filtered.length} Active
            </span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            Click any row to inspect AI failure risk &amp; request maintenance block
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search Task, Asset, KM, Equipment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs w-56 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
          <select
            value={sevFilter}
            onChange={(e) => setSevFilter(e.target.value)}
            className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold outline-none cursor-pointer focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all bg-white"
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
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100">
              {[
                'Task ID', 'Asset ID', 'Location', 'Section',
                'Equipment Type', 'Defect Type', 'Severity',
                'Duration', 'Isolation', 'AI Risk', 'Priority', 'Status', 'Actions',
              ].map((h) => (
                <th
                  key={h}
                  className="px-2.5 py-2.5 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 whitespace-nowrap"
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
                  className="p-8 text-center text-slate-400 text-[13px]"
                >
                  No tasks match the current filter.
                </td>
              </tr>
            ) : (
              filtered.map((task, i) => (
                <tr
                  key={task.taskId}
                  onClick={() => onSelectTask(task)}
                  className={`cursor-pointer border-b border-slate-100 hover:bg-blue-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50'}`}
                >
                  <td className="px-2.5 py-2 font-extrabold text-indigo-500">
                    {task.taskId}
                  </td>
                  <td className="px-2.5 py-2 font-mono font-semibold text-slate-800">
                    {task.assetId}
                  </td>
                  <td className="px-2.5 py-2 font-semibold text-slate-800">
                    {task.location}
                  </td>
                  <td className="px-2.5 py-2 text-slate-600">
                    {task.section}
                  </td>
                  <td className="px-2.5 py-2 font-semibold text-indigo-700">
                    {task.equipment}
                  </td>
                  <td className="px-2.5 py-2 text-slate-700 font-medium">
                    {task.defectType}
                  </td>
                  <td className="px-2.5 py-2">
                    <StatusBadge status={task.severity} />
                  </td>
                  <td className="px-2.5 py-2 font-semibold text-slate-600">
                    {task.duration}
                  </td>
                  <td className="px-2.5 py-2">
                    {task.disconnectionRequired === 'Required' ? (
                       <span className="inline-flex items-center gap-1 text-amber-600 font-bold text-[11px]">
                         <Zap size={12} /> Required
                       </span>
                    ) : (
                      <span className="text-slate-400 text-[11px]">No</span>
                    )}
                  </td>

                  {/* AI Risk bar */}
                  <td className="px-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`font-extrabold min-w-[32px] ${riskColorClass(task.aiRiskPct).split(' ')[1]}`}>
                        {task.aiRiskPct}%
                      </span>
                      <div className="w-12 h-1.5 bg-slate-200 rounded overflow-hidden flex">
                        <div
                          className={`h-full rounded ${riskColorClass(task.aiRiskPct).split(' ')[0]}`}
                          style={{ width: `${task.aiRiskPct}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="px-2.5 py-2">
                    <StatusBadge status={task.priority} />
                  </td>
                  <td className="px-2.5 py-2">
                    <StatusBadge status={task.status} />
                  </td>

                  <td className="px-2.5 py-2" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-1.5 items-center">
                      <button
                        onClick={() => onSelectTask(task)}
                        title="View Details"
                        className="p-1.5 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors text-slate-600 flex items-center justify-center"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        onClick={() => onRequestBlock(task)}
                        className="px-2 py-1 bg-amber-600 hover:bg-amber-700 rounded-md flex items-center gap-1 text-white text-[11px] font-bold transition-colors"
                      >
                        <CalendarPlus size={12} /> Block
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

TrdFaultTable.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      taskId: PropTypes.string.isRequired,
      assetId: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      section: PropTypes.string.isRequired,
      equipment: PropTypes.string.isRequired,
      defectType: PropTypes.string.isRequired,
      severity: PropTypes.string.isRequired,
      duration: PropTypes.string.isRequired,
      disconnectionRequired: PropTypes.string.isRequired,
      aiRiskPct: PropTypes.number.isRequired,
      priority: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    })
  ).isRequired,
  onSelectTask: PropTypes.func.isRequired,
  onRequestBlock: PropTypes.func.isRequired,
};
