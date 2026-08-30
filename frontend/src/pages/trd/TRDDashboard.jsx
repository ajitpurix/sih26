import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Zap, AlertTriangle, Users,
  FileCheck, Sparkles, CalendarDays, CalendarRange,
} from 'lucide-react';

// Shared components
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import KPICard from '../../components/KPICard';
import PriorityChart from '../../components/PriorityChart';
import AIRecommendation from '../../components/AIRecommendation';
import CoordinationCard from '../../components/CoordinationCard';
import StatusBadge from '../../components/StatusBadge';
import TaskDetailsDrawer from '../../components/TaskDetailsDrawer';

// TRD-specific components
import TrdSystemHealthCard from '../../components/TrdSystemHealthCard';
import TrdFaultTable from '../../components/TrdFaultTable';
import TrdResourceAvailability from '../../components/TrdResourceAvailability';
import TrdBlockRequestModal from '../../components/TrdBlockRequestModal';

// TRD mock data
import {
  trdStats,
  trdEquipmentStatus,
  trdSystemHealth,
  initialTrdTasks,
  trdAiBlockRecommendation,
  trdCoordinationData,
  initialTrdBlockRequests,
  trdWeeklySchedule,
  trdNotificationsList,
  trdResources,
} from '../../data/trdMockData';

import {
  PlusCircle, CalendarPlus, AlertOctagon,
  Sparkles as SparklesIcon, CalendarDays as CalDaysIcon, CheckCircle2,
} from 'lucide-react';

// TRD sidebar nav items
const TRD_NAV = [
  { name: 'Dashboard', path: '/trd/dashboard', icon: LayoutDashboard },
  { name: 'OHE Maintenance', path: '/trd/maintenance', icon: Zap },
  { name: 'Traction Faults', path: '/trd/faults', icon: AlertTriangle },
  { name: 'Resources', path: '/trd/resources', icon: Users },
  { name: 'Block Requests', path: '/trd/block-requests', icon: FileCheck },
  { name: 'AI Recommendations', path: '/trd/ai-recommendations', icon: Sparkles },
  { name: 'Weekly Plan', path: '/trd/weekly-plan', icon: CalendarDays },
  { name: 'Monthly Plan', path: '/trd/monthly-plan', icon: CalendarRange },
];

export default function TRDDashboard() {
  const navigate = useNavigate();

  // ── State ─────────────────────────────────────────
  const [tasks, setTasks] = useState(initialTrdTasks);
  const [blockRequests, setBlockRequests] = useState(initialTrdBlockRequests);
  const [selectedTask, setSelectedTask] = useState(null);
  const [requestModalTask, setRequestModalTask] = useState(null);
  const [notifications, setNotifications] = useState(trdNotificationsList);
  const [addFaultToast, setAddFaultToast] = useState(false);

  const tableRef = useRef(null);
  const aiCardRef = useRef(null);
  const resourcesRef = useRef(null);

  // ── Handlers ──────────────────────────────────────
  const handleBlockRequestSubmit = (data) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.taskId === data.taskId ? { ...t, status: 'Pending Approval' } : t
      )
    );

    const newReq = {
      requestId: `BR02${blockRequests.length + 1}`,
      taskId: data.taskId,
      faultType: data.faultType,
      location: data.location,
      requestedWindow: data.requestedWindow,
      duration: data.duration,
      disconnection: data.disconnection,
      status: 'Pending',
      requestedDate: data.requestedDate,
    };
    setBlockRequests((prev) => [newReq, ...prev]);

    setNotifications((prev) => [
      {
        id: `tn-${Date.now()}`,
        title: 'Block Request Submitted',
        message: `Request ${newReq.requestId} created for Task ${data.taskId} at ${data.location}.`,
        timestamp: 'Just now',
        severity: 'warning',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleAddFault = () => {
    setAddFaultToast(true);
    setTimeout(() => setAddFaultToast(false), 4000);
  };

  const handleQuickBlock = () => {
    const target = tasks.find((t) => t.taskId === 'D001') || tasks[0];
    setRequestModalTask(target);
  };

  const unread = notifications.filter((n) => !n.read).length;
  const todayStr = 'Saturday, 29 August 2026';

  return (
    <div className="premium-dashboard-layout">

      <Navbar
        unreadCount={unread}
        notifications={notifications}
        onClearNotifications={() => setNotifications([])}
      />

      <div style={{ display: 'flex', flex: 1 }}>
        {/* TRD sidebar */}
        <Sidebar 
          navItems={TRD_NAV} 
          deptLabel="TRD / Traction Distribution" 
          userName="TRD001"
          division="Northern Division"
          sectionName="Section A–E Main Line"
          dateStr={todayStr}
        />

        <main className="premium-dashboard-main animate-fade-in">

          {/* Toast */}
          {addFaultToast && (
            <div style={{ marginBottom: 20, padding: '16px 20px', backgroundColor: '#065F46', color: '#fff', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, boxShadow: '0 4px 12px rgba(6, 95, 70, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CheckCircle2 size={20} color="#6EE7B7" />
                <span>Fault Logged: <strong>OHE320 (KM160) — Dropper snapped</strong> added to Traction backlog.</span>
              </div>
              <button onClick={() => setAddFaultToast(false)} style={{ background: 'none', border: 'none', color: '#A7F3D0', cursor: 'pointer', fontSize: 13, fontWeight: 700 }}>
                Dismiss
              </button>
            </div>
          )}

          {/* ── Dashboard Header ── */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20, paddingBottom: 24, borderBottom: '1px solid #E2E8F0', marginBottom: 28 }}>
            <div>
              <h1 className="premium-title" style={{ fontSize: 26, fontWeight: 800, margin: '0' }}>
                Traction &amp; OHE Maintenance Dashboard
              </h1>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button onClick={handleAddFault} className="premium-btn-primary">
                <PlusCircle size={16} /> Add Traction Defect
              </button>
              <button onClick={handleQuickBlock} className="premium-btn-warning">
                <CalendarPlus size={16} /> Request Block
              </button>
              <button onClick={() => tableRef.current?.scrollIntoView({ behavior: 'smooth' })} className="premium-btn-secondary">
                <AlertOctagon size={16} color="#DC2626" /> Critical Tasks
              </button>
              <button onClick={() => resourcesRef.current?.scrollIntoView({ behavior: 'smooth' })} className="premium-btn-secondary">
                <Users size={16} /> Resources
              </button>
              <button onClick={() => aiCardRef.current?.scrollIntoView({ behavior: 'smooth' })} className="premium-btn-primary">
                <SparklesIcon size={16} /> AI Recommendations
              </button>
            </div>
          </div>

          {/* ── KPI Row ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {trdStats.map((stat) => (
              <KPICard key={stat.id} stat={stat} />
            ))}
          </div>

          {/* ── AI Recommendation ── */}
          <div ref={aiCardRef} style={{ marginBottom: 24 }}>
            <AIRecommendation
              recommendation={trdAiBlockRecommendation}
              onRequestBlock={() => {
                const t = tasks.find((t) => t.taskId === trdAiBlockRecommendation.taskId) || tasks[0];
                setRequestModalTask(t);
              }}
              onViewPlanner={() => navigate('/trd/ai-recommendations')}
            />
          </div>

          {/* ── Charts + Health + Coordination ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginBottom: 24 }}>
            <PriorityChart
              data={trdEquipmentStatus}
              title="Traction Equipment Status"
              subtitle="Asset distribution requiring attention"
              total={27}
              totalLabel="Tasks Total"
            />
            <TrdSystemHealthCard systemHealth={trdSystemHealth} />
            <CoordinationCard coordination={trdCoordinationData} />
          </div>

          {/* ── Critical Fault Table ── */}
          <div ref={tableRef} style={{ marginBottom: 24 }}>
            <TrdFaultTable
              tasks={tasks}
              onSelectTask={(t) => setSelectedTask(t)}
              onRequestBlock={(t) => setRequestModalTask(t)}
            />
          </div>

          {/* ── Resource Availability ── */}
          <div ref={resourcesRef} style={{ marginBottom: 24 }}>
            <TrdResourceAvailability resources={trdResources} />
          </div>

          {/* ── Bottom Row: Block Requests + Weekly Preview ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24, marginBottom: 16 }}>

            {/* Block Requests table */}
            <div className="premium-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div>
                  <h3 className="premium-title" style={{ fontSize: 16, fontWeight: 700 }}>Recent Block Requests</h3>
                  <p style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>Status of submitted TRD block permits</p>
                </div>
                <button
                  onClick={() => navigate('/trd/block-requests')}
                  style={{ fontSize: 13, fontWeight: 700, color: '#2563EB', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  View All →
                </button>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="premium-table">
                  <thead>
                    <tr>
                      {['Req ID', 'Task', 'Location', 'Duration', 'Isolation', 'Window', 'Status'].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {blockRequests.map((req) => (
                      <tr key={req.requestId}>
                        <td style={{ fontWeight: 700, color: '#0F172A' }}>{req.requestId}</td>
                        <td style={{ fontWeight: 700, color: '#2563EB' }}>{req.taskId}</td>
                        <td style={{ color: '#334155' }}>{req.location}</td>
                        <td style={{ color: '#334155' }}>{req.duration}</td>
                        <td style={{ color: '#D97706', fontWeight: 700 }}>{req.disconnection}</td>
                        <td style={{ fontFamily: 'monospace', color: '#334155' }}>{req.requestedWindow}</td>
                        <td>
                          <StatusBadge status={req.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Weekly Preview */}
            <div className="premium-card" style={{ justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <CalDaysIcon size={20} color="#2563EB" />
                  <h3 className="premium-title" style={{ fontSize: 16, fontWeight: 700 }}>Weekly Preview</h3>
                </div>
                <p style={{ fontSize: 12, color: '#64748B', marginBottom: 18 }}>Mon – Fri TRD Block Schedule</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {trdWeeklySchedule.map((item) => (
                    <div key={item.day} style={{ padding: '12px 14px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
                          {item.day}
                        </div>
                        <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>{item.task}</div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div style={{ fontSize: 12, fontFamily: 'monospace', fontWeight: 600, color: '#334155' }}>{item.window}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('/trd/weekly-plan')}
                className="premium-btn-secondary"
                style={{ marginTop: 20, width: '100%' }}
              >
                View Full Weekly Plan →
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* Task Details Drawer — reused directly from Engineering/S&T */}
      <TaskDetailsDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onRequestBlock={(t) => {
          setSelectedTask(null);
          setRequestModalTask(t);
        }}
      />

      {/* TRD Block Request Modal */}
      <TrdBlockRequestModal
        task={requestModalTask}
        onClose={() => setRequestModalTask(null)}
        onSubmitBlockRequest={handleBlockRequestSubmit}
      />
    </div>
  );
}
