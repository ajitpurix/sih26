import React from 'react';
import PropTypes from 'prop-types';
import StatusBadge from './StatusBadge';

const deptStyles = {
  'Engineering': 'bg-indigo-100 text-indigo-800',
  'S&T': 'bg-amber-100 text-amber-900',
  default: 'bg-pink-100 text-pink-800'
};

export default function OperatingBlockRequests({ requests }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
        <div className="text-sm font-bold text-slate-900">Department Block Requests</div>
        <div className="text-[11px] text-slate-400 mt-0.5">Maintenance requests submitted by Engineering, S&T, and TRD</div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-white">
              {['Req ID', 'Dept', 'Task', 'Section', 'Window', 'Duration', 'Priority', 'Status'].map((h) => (
                <th key={h} className="px-3.5 py-2.5 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map((r, i) => {
              const deptStyle = deptStyles[r.dept] || deptStyles.default;
              return (
                <tr key={r.reqId} className={`border-b border-slate-100 hover:bg-blue-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50'}`}>
                  <td className="px-3.5 py-2.5 font-extrabold text-slate-600">{r.reqId}</td>
                  <td className="px-3.5 py-2.5">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${deptStyle}`}>
                      {r.badge}
                    </span>
                  </td>
                  <td className="px-3.5 py-2.5 font-bold text-slate-800">{r.task}</td>
                  <td className="px-3.5 py-2.5 font-semibold text-slate-600">{r.section}</td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-700">{r.window}</td>
                  <td className="px-3.5 py-2.5 text-slate-600">{r.duration}</td>
                  <td className="px-3.5 py-2.5"><StatusBadge status={r.priority} /></td>
                  <td className="px-3.5 py-2.5"><StatusBadge status={r.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

OperatingBlockRequests.propTypes = {
  requests: PropTypes.arrayOf(
    PropTypes.shape({
      reqId: PropTypes.string.isRequired,
      dept: PropTypes.string.isRequired,
      badge: PropTypes.string.isRequired,
      task: PropTypes.string.isRequired,
      section: PropTypes.string.isRequired,
      window: PropTypes.string.isRequired,
      duration: PropTypes.string.isRequired,
      priority: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    })
  ).isRequired,
};
