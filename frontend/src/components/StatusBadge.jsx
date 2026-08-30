import React from 'react';

export default function StatusBadge({ status }) {
  const s = (status || '').toLowerCase();

  let className = 'premium-badge-gray';

  if (s === 'critical' || s === 'overdue') {
    className = 'premium-badge-danger';
  } else if (s === 'high' || s === 'medium' || s === 'pending' || s === 'pending approval') {
    className = 'premium-badge-warning';
  } else if (s === 'low' || s === 'approved' || s === 'scheduled' || s === 'clear track') {
    className = 'premium-badge-success';
  } else if (s === 'under review') {
    className = 'premium-badge-info';
  }

  return (
    <span className={`premium-badge ${className}`}>
      {status}
    </span>
  );
}
