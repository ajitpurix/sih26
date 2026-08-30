import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Wrench, AlertTriangle,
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

// S&T-specific components
import SntSystemHealthCard from '../../components/SntSystemHealthCard';
import SntFaultTable from '../../components/SntFaultTable';
import SntBlockRequestModal from '../../components/SntBlockRequestModal';

// S&T mock data
import {
  sntStats,
  faultTypeDistributionData,
  sntSystemHealth,
  initialSntTasks,
  sntAiBlockRecommendation,
  sntCoordinationData,
  initialSntBlockRequests,
  sntWeeklySchedule,
  sntNotificationsList,
} from '../../data/sntMockData';

import {
  PlusCircle, CalendarPlus, AlertOctagon,
  Sparkles as SparklesIcon, CalendarDays as CalDaysIcon, CheckCircle2,
} from 'lucide-react';

// S&T sidebar nav items
const SNT_NAV = [
  { name: 'Dashboard', path: '/snt/dashboard', icon: LayoutDashboard },
  { name: 'S&T Maintenance', path: '/snt/maintenance', icon: Wrench },
  { name: 'Faults', path: '/snt/faults', icon: AlertTriangle },
  { name: 'Block Requests', path: '/snt/block-requests', icon: FileCheck },
  { name: 'AI Recommendations', path: '/snt/ai-recommendations', icon: Sparkles },
  { name: 'Weekly Plan', path: '/snt/weekly-plan', icon: CalendarDays },
  { name: 'Monthly Plan', path: '/snt/monthly-plan', icon: CalendarRange },
];

export default function SNTDashboard() {
  const navigate = useNavigate();

  // ── State ─────────────────────────────────────────
  const [tasks, setTasks] = useState(initialSntTasks);
  const [blockRequests, setBlockRequests] = useState(initialSntBlockRequests);
  const [selectedTask, setSelectedTask] = useState(null);
  const [requestModalTask, setRequestModalTask] = useState(null);
  const [notifications, setNotifications] = useState(sntNotificationsList);
  const [addFaultToast, setAddFaultToast] = useState(false);

  const tableRef = useRef(null);
  const aiCardRef = useRef(null);

  // ── Handlers ──────────────────────────────────────
  const handleBlockRequestSubmit = (data) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.taskId === data.taskId ? { ...t, status: 'Pending Approval' } : t
      )
    );

    const newReq = {
      requestId: `SBR00${blockRequests.length + 1}`,
      taskId: data.taskId,
      faultType: data.faultType,
      location: data.location,
      requestedWindow: data.requestedWindow,
      duration: data.duration,
      status: 'Pending',
      requestedDate: data.requestedDate,
    };
    setBlockRequests((prev) => [newReq, ...prev]);

    setNotifications((prev) => [
      {
        id: `sn-${Date.now()}`,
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
    const target = tasks.find((t) => t.taskId === 'ST001') || tasks[0];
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
        {/* S&T sidebar */}
        <Sidebar 
          navItems={SNT_NAV} 
          deptLabel="S&T Operations" 
          userName="SNT001"
          division="Northern Division"
          sectionName="Section A–D Main Line"
          dateStr={todayStr}
        />

        <main className="premium-dashboard-main animate-fade-in">

          {/* Toast */}
          {addFaultToast && (
            <div style={{ marginBottom: 20, padding: '16px 20px', backgroundColor: '#065F46', color: '#fff', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, boxShadow: '0 4px 12px rgba(6, 95, 70, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CheckCircle2 size={20} color="#6EE7B7" />
                <span>Fault Logged: <strong>TKR602 (KM135) — Track Circuit Intermittent Error</strong> added to S&T backlog.</span>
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
                Signal &amp; Telecommunication Dashboard
              </h1>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button onClick={handleAddFault} className="premium-btn-primary">
                <PlusCircle size={16} /> Add Fault
              </button>
              <button onClick={handleQuickBlock} className="premium-btn-warning">
                <CalendarPlus size={16} /> Request Block
              </button>
              <button onClick={() => tableRef.current?.scrollIntoView({ behavior: 'smooth' })} className="premium-btn-secondary">
                <AlertOctagon size={16} color="#DC2626" /> Critical Faults
              </button>
              <button onClick={() => aiCardRef.current?.scrollIntoView({ behavior: 'smooth' })} className="premium-btn-primary">
                <SparklesIcon size={16} /> AI Recommendations
              </button>
            </div>
          </div>

          {/* ── KPI Row ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {sntStats.map((stat) => (
              <KPICard key={stat.id} stat={stat} />
            ))}
          </div>

          {/* ── AI Recommendation ── */}
          <div ref={aiCardRef} style={{ marginBottom: 24 }}>
            <AIRecommendation
              recommendation={sntAiBlockRecommendation}
              onRequestBlock={() => {
                const t = tasks.find((t) => t.taskId === sntAiBlockRecommendation.taskId) || tasks[0];
                setRequestModalTask(t);
              }}
              onViewPlanner={() => navigate('/snt/ai-recommendations')}
            />
          </div>

          {/* ── Charts + Health + Coordination ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginBottom: 24 }}>
            <PriorityChart
              data={faultTypeDistributionData}
              title="S&T Fault Type Distribution"
              subtitle="Active faults grouped by equipment category"
              total={38}
              totalLabel="Faults Total"
            />
            <SntSystemHealthCard systemHealth={sntSystemHealth} />
            <CoordinationCard coordination={sntCoordinationData} />
          </div>

          {/* ── Critical Fault Table ── */}
          <div ref={tableRef} style={{ marginBottom: 24 }}>
            <SntFaultTable
              tasks={tasks}
              onSelectTask={(t) => setSelectedTask(t)}
              onRequestBlock={(t) => setRequestModalTask(t)}
            />
          </div>

          {/* ── Bottom Row: Block Requests + Weekly Preview ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24, marginBottom: 16 }}>

            {/* Block Requests table */}
            <div className="premium-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div>
                  <h3 className="premium-title" style={{ fontSize: 16, fontWeight: 700 }}>Recent S&T Block Requests</h3>
                  <p style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>Status of submitted S&T line block permits to Operating Control</p>
                </div>
                <button
                  onClick={() => navigate('/snt/block-requests')}
                  style={{ fontSize: 13, fontWeight: 700, color: '#2563EB', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  View All →
                </button>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="premium-table">
                  <thead>
                    <tr>
                      {['Req ID', 'Task', 'Fault Type', 'Location', 'Window', 'Duration', 'Status'].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {blockRequests.map((req) => (
                      <tr key={req.requestId}>
                        <td style={{ fontWeight: 700, color: '#0F172A' }}>{req.requestId}</td>
                        <td style={{ fontWeight: 700, color: '#2563EB' }}>{req.taskId}</td>
                        <td style={{ color: '#475569' }}>{req.faultType}</td>
                        <td style={{ color: '#334155' }}>{req.location}</td>
                        <td style={{ fontFamily: 'monospace', color: '#334155' }}>{req.requestedWindow}</td>
                        <td style={{ color: '#334155' }}>{req.duration}</td>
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
                <p style={{ fontSize: 12, color: '#64748B', marginBottom: 18 }}>Mon – Fri S&T Block Slot Schedule</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {sntWeeklySchedule.map((item) => (
                    <div key={item.day} style={{ padding: '12px 14px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
                          {item.day} <span style={{ color: '#94A3B8', fontWeight: 500 }}>({item.date})</span>
                        </div>
                        <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>{item.task}</div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div style={{ fontSize: 12, fontFamily: 'monospace', fontWeight: 600, color: '#334155' }}>{item.window}</div>
                        <div style={{ fontSize: 10, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700 }}>{item.location}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('/snt/weekly-plan')}
                className="premium-btn-secondary"
                style={{ marginTop: 20, width: '100%' }}
              >
                View Full Weekly Plan →
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* Task Details Drawer — reused directly from Engineering */}
      <TaskDetailsDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onRequestBlock={(t) => {
          setSelectedTask(null);
          setRequestModalTask(t);
        }}
      />

      {/* S&T Block Request Modal */}
      <SntBlockRequestModal
        task={requestModalTask}
        onClose={() => setRequestModalTask(null)}
        onSubmitBlockRequest={handleBlockRequestSubmit}
      />
    </div>
  );
}
