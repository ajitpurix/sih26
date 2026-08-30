import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RailwayCorridorGraphic from './components/RailwayCorridorGraphic';
import LoginForm from './components/LoginForm';
import EngineeringDashboard from './pages/engineering/EngineeringDashboard';
import SNTDashboard from './pages/snt/SNTDashboard';
import TRDDashboard from './pages/trd/TRDDashboard';
import OperatingDashboard from './pages/operating/OperatingDashboard';
import PlaceholderPage from './components/PlaceholderPage';

function LoginPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('Engineering');

  return (
    <div className="login-page-container">
      <div className="viewport-wrapper">
        {/* Left Side: Indian Railway corridor graphic & branding */}
        <RailwayCorridorGraphic selectedDepartment={selectedDepartment} />

        {/* Right Side: Clean white login card */}
        <LoginForm
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Login ── */}
        <Route path="/" element={<LoginPage />} />

        {/* ── Engineering Department ── */}
        <Route path="/engineering/dashboard" element={<EngineeringDashboard />} />
        <Route path="/engineering/maintenance" element={<PlaceholderPage title="Track Maintenance" description="Detailed track maintenance task allocation and work order management interface." />} />
        <Route path="/engineering/defects" element={<PlaceholderPage title="Defects Directory" description="Comprehensive record of track flaws, USFD reports, and rail wear metrics." />} />
        <Route path="/engineering/block-requests" element={<PlaceholderPage title="Block Requests Management" description="Track all submitted block permits, departmental approvals, and Sr. DOM clearance status." />} />
        <Route path="/engineering/ai-recommendations" element={<PlaceholderPage title="AI Automatic Block Recommendation Engine" description="Simulated AI optimization candidate windows, corridor bundling, and train impact reduction scores." />} />
        <Route path="/engineering/weekly-plan" element={<PlaceholderPage title="Weekly Maintenance Plan" description="Full 7-day Gantt timeline view of scheduled track blocks and cross-department corridor slots." />} />
        <Route path="/engineering/monthly-plan" element={<PlaceholderPage title="Monthly Maintenance Plan" description="Macro-level monthly block allocation schedule across Northern Division." />} />

        {/* ── S&T Department ── */}
        <Route path="/snt/dashboard" element={<SNTDashboard />} />
        <Route path="/snt/maintenance" element={<PlaceholderPage title="S&T Maintenance" description="Signal & Telecommunication maintenance task management interface." />} />
        <Route path="/snt/faults" element={<PlaceholderPage title="Faults Directory" description="Complete S&T fault log — signal, interlocking, telecom, and communication faults with MTTR tracking." />} />
        <Route path="/snt/block-requests" element={<PlaceholderPage title="S&T Block Requests" description="All submitted S&T line block permits and Sr. DSTE clearance status." />} />
        <Route path="/snt/ai-recommendations" element={<PlaceholderPage title="AI Block Recommendation Engine (S&T)" description="Simulated AI candidate blocks for signal and interlocking fault maintenance windows." />} />
        <Route path="/snt/weekly-plan" element={<PlaceholderPage title="S&T Weekly Plan" description="7-day S&T maintenance block schedule — signal disconnection windows and corridor coordination." />} />
        <Route path="/snt/monthly-plan" element={<PlaceholderPage title="S&T Monthly Plan" description="Monthly macro-level S&T block allocation across Northern Division corridors." />} />

        {/* ── TRD Department ── */}
        <Route path="/trd/dashboard" element={<TRDDashboard />} />
        <Route path="/trd/maintenance" element={<PlaceholderPage title="OHE Maintenance" description="Detailed OHE and traction maintenance task allocation and work order management interface." />} />
        <Route path="/trd/faults" element={<PlaceholderPage title="Traction Faults Directory" description="Comprehensive record of traction flaws, OHE wear, and substation faults." />} />
        <Route path="/trd/resources" element={<PlaceholderPage title="Resource Availability" description="Manage TRD personnel, vehicles, and electrical isolation teams." />} />
        <Route path="/trd/block-requests" element={<PlaceholderPage title="Block Requests Management" description="Track all submitted block permits, departmental approvals, and Sr. DOM clearance status." />} />
        <Route path="/trd/ai-recommendations" element={<PlaceholderPage title="AI Automatic Block Recommendation Engine" description="Simulated AI optimization candidate windows, corridor bundling, and train impact reduction scores." />} />
        <Route path="/trd/weekly-plan" element={<PlaceholderPage title="Weekly Maintenance Plan" description="Full 7-day Gantt timeline view of scheduled track blocks and cross-department corridor slots." />} />
        <Route path="/trd/monthly-plan" element={<PlaceholderPage title="Monthly Maintenance Plan" description="Macro-level monthly block allocation schedule across Northern Division." />} />

        {/* ── Operating / Control Department ── */}
        <Route path="/operating/dashboard" element={<OperatingDashboard />} />
        <Route path="/operating/traffic" element={<PlaceholderPage title="Train Traffic" description="Live passenger and goods train movement monitoring interface." />} />
        <Route path="/operating/corridors" element={<PlaceholderPage title="Corridor Status" description="Detailed real-time status of all active railway corridors." />} />
        <Route path="/operating/timetable" element={<PlaceholderPage title="Train Timetable" description="Master schedule of all passenger express and regular trains." />} />
        <Route path="/operating/goods" element={<PlaceholderPage title="Goods Forecast" description="Predictive modeling of ad-hoc and scheduled freight train movements." />} />
        <Route path="/operating/windows" element={<PlaceholderPage title="Block Windows" description="AI-generated candidate maintenance block windows across sections." />} />
        <Route path="/operating/requests" element={<PlaceholderPage title="Block Requests" description="Review all incoming maintenance block requests from Engineering, S&T, and TRD." />} />
        <Route path="/operating/conflicts" element={<PlaceholderPage title="Conflicts" description="Operational conflict detection between maintenance blocks and train schedules." />} />
        <Route path="/operating/analytics" element={<PlaceholderPage title="Analytics" description="Operational efficiency, block utilization, and delay metrics." />} />

        {/* ── Coming soon placeholder for other departments ── */}
        <Route path="/coming-soon" element={<PlaceholderPage title="Department Dashboard Coming Soon" description="The Planning Officer dashboard is being built in Phase 2 of the AI Block Planning rollout." />} />

        {/* Catch-all → login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
