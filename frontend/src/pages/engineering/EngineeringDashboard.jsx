import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import KPICard from '../../components/KPICard';
import PriorityChart from '../../components/PriorityChart';
import AssetHealthCard from '../../components/AssetHealthCard';
import MaintenanceTable from '../../components/MaintenanceTable';
import TaskDetailsDrawer from '../../components/TaskDetailsDrawer';
import BlockRequestModal from '../../components/BlockRequestModal';
import AIRecommendation from '../../components/AIRecommendation';
import CoordinationCard from '../../components/CoordinationCard';
import StatusBadge from '../../components/StatusBadge';

import {
  engineeringStats,
  priorityDistributionData,
  trackAssetHealth,
  initialEngineeringTasks,
  aiBlockRecommendation,
  coordinationData,
  initialBlockRequests,
  weeklySchedule,
  notificationsList,
} from '../../data/engineeringMockData';

import {
  PlusCircle,
  CalendarPlus,
  AlertTriangle,
  Sparkles,
  CalendarDays,
  CheckCircle2,
} from 'lucide-react';

export default function EngineeringDashboard() {
  const navigate = useNavigate();

  // ── State ──────────────────────────────────────────────────
  const [tasks, setTasks] = useState(initialEngineeringTasks);
  const [blockRequests, setBlockRequests] = useState(initialBlockRequests);
  const [selectedTask, setSelectedTask] = useState(null);
  const [requestModalTask, setRequestModalTask] = useState(null);
  const [notifications, setNotifications] = useState(notificationsList);
  const [addDefectToast, setAddDefectToast] = useState(false);

  const tableRef = useRef(null);
  const aiCardRef = useRef(null);

  // ── Handlers ───────────────────────────────────────────────
  const handleBlockRequestSubmit = (newRequestData) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.taskId === newRequestData.taskId ? { ...t, status: 'Pending Approval' } : t
      )
    );

    const newRecord = {
      requestId: `BR00${blockRequests.length + 1}`,
      taskId: newRequestData.taskId,
      defectType: newRequestData.defectType,
      location: newRequestData.location,
      requestedWindow: newRequestData.requestedWindow,
      duration: newRequestData.duration,
      status: 'Pending',
      requestedDate: newRequestData.requestedDate,
    };
    setBlockRequests((prev) => [newRecord, ...prev]);

    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Block Request Submitted',
        message: `Request ${newRecord.requestId} created for Task ${newRequestData.taskId} at ${newRequestData.location}.`,
        timestamp: 'Just now',
        severity: 'warning',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleClearNotifications = () => setNotifications([]);

  const handleAddTrackDefect = () => {
    setAddDefectToast(true);
    setTimeout(() => setAddDefectToast(false), 4000);
  };

  const handleQuickRequestBlock = () => {
    const target = tasks.find((t) => t.taskId === 'T001') || tasks[0];
    setRequestModalTask(target);
  };

  const handleScrollToCritical = () =>
    tableRef.current?.scrollIntoView({ behavior: 'smooth' });

  const handleScrollToAI = () =>
    aiCardRef.current?.scrollIntoView({ behavior: 'smooth' });

  const todayStr = 'Saturday, 29 August 2026';
  const unread = notifications.filter((n) => !n.read).length;

  // ── Render ─────────────────────────────────────────────────
  return (
    <div className="premium-dashboard-layout">

      {/* ── Navbar ── */}
      <Navbar
        unreadCount={unread}
        notifications={notifications}
        onClearNotifications={handleClearNotifications}
      />

      {/* ── Body: Sidebar + Main ── */}
      <div style={{ display: 'flex', flex: 1 }}>

        {/* Sidebar */}
        <Sidebar 
          userName="ENG001"
          division="Northern Division"
          sectionName="Section A–D Main Line"
          dateStr={todayStr}
        />

        {/* Main scroll area */}
        <main className="premium-dashboard-main animate-fade-in">

          {/* ── Toast ── */}
          {addDefectToast && (
            <div style={{
              marginBottom: 20,
              padding: '16px 20px',
              backgroundColor: '#065F46',
              color: '#fff',
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 14,
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(6, 95, 70, 0.2)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CheckCircle2 size={20} color="#6EE7B7" />
                <span>Defect Logged: <strong>TRK140 (KM140) — Rail Flaw</strong> added to maintenance backlog.</span>
              </div>
              <button
                onClick={() => setAddDefectToast(false)}
                style={{ background: 'none', border: 'none', color: '#A7F3D0', cursor: 'pointer', fontSize: 13, fontWeight: 700 }}
              >
                Dismiss
              </button>
            </div>
          )}

          {/* ── Dashboard Header ── */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            paddingBottom: 24,
            borderBottom: '1px solid #E2E8F0',
            marginBottom: 28,
          }}>
            <div>
              <h1 className="premium-title" style={{ fontSize: 26, fontWeight: 800, margin: '0' }}>
                Engineering Department Overview
              </h1>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button onClick={handleAddTrackDefect} className="premium-btn-primary">
                <PlusCircle size={16} /> Add Track Defect
              </button>
              <button onClick={handleQuickRequestBlock} className="premium-btn-warning">
                <CalendarPlus size={16} /> Request Block
              </button>
              <button onClick={handleScrollToCritical} className="premium-btn-secondary">
                <AlertTriangle size={16} color="#DC2626" /> Critical Tasks
              </button>
              <button onClick={handleScrollToAI} className="premium-btn-primary">
                <Sparkles size={16} /> AI Recommendations
              </button>
            </div>
          </div>

          {/* ── KPI Row ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {engineeringStats.map((stat) => (
              <KPICard key={stat.id} stat={stat} />
            ))}
          </div>

          {/* ── AI Recommendation Card ── */}
          <div ref={aiCardRef} style={{ marginBottom: 24 }}>
            <AIRecommendation
              recommendation={aiBlockRecommendation}
              onRequestBlock={() => {
                const target = tasks.find((t) => t.taskId === aiBlockRecommendation.taskId) || tasks[0];
                setRequestModalTask(target);
              }}
              onViewPlanner={() => navigate('/engineering/ai-recommendations')}
            />
          </div>

          {/* ── Charts + Asset Health + Coordination (3-col grid) ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginBottom: 24 }}>
            <PriorityChart data={priorityDistributionData} />
            <AssetHealthCard assetHealth={trackAssetHealth} />
            <CoordinationCard coordination={coordinationData} />
          </div>

          {/* ── Critical Maintenance Table ── */}
          <div ref={tableRef} style={{ marginBottom: 24 }}>
            <MaintenanceTable
              tasks={tasks}
              onSelectTask={(task) => setSelectedTask(task)}
              onRequestBlock={(task) => setRequestModalTask(task)}
            />
          </div>

          {/* ── Bottom Row: Block Requests + Weekly Preview ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24, marginBottom: 16 }}>

            {/* Recent Block Requests */}
            <div className="premium-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div>
                  <h3 className="premium-title" style={{ fontSize: 16, fontWeight: 700 }}>Recent Block Requests</h3>
                  <p style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                    Status of submitted line block permits to Operating Control
                  </p>
                </div>
                <button
                  onClick={() => navigate('/engineering/block-requests')}
                  style={{ fontSize: 13, fontWeight: 700, color: '#2563EB', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  View All →
                </button>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="premium-table">
                  <thead>
                    <tr>
                      {['Req ID', 'Task', 'Location', 'Window', 'Duration', 'Status'].map((h) => (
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
                  <CalendarDays size={20} color="#2563EB" />
                  <h3 className="premium-title" style={{ fontSize: 16, fontWeight: 700 }}>Weekly Preview</h3>
                </div>
                <p style={{ fontSize: 12, color: '#64748B', marginBottom: 18 }}>Mon – Fri Corridor Block Schedule</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {weeklySchedule.map((item) => (
                    <div key={item.day} style={{
                      padding: '12px 14px',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: 12,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                    }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>{item.day} <span style={{ color: '#94A3B8', fontWeight: 500 }}>({item.date})</span></div>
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
                onClick={() => navigate('/engineering/weekly-plan')}
                className="premium-btn-secondary"
                style={{ marginTop: 20, width: '100%' }}
              >
                View Full Weekly Plan →
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* ── Task Details Drawer ── */}
      <TaskDetailsDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onRequestBlock={(task) => {
          setSelectedTask(null);
          setRequestModalTask(task);
        }}
      />

      {/* ── Block Request Modal ── */}
      <BlockRequestModal
        task={requestModalTask}
        onClose={() => setRequestModalTask(null)}
        onSubmitBlockRequest={handleBlockRequestSubmit}
      />
    </div>
  );
}
