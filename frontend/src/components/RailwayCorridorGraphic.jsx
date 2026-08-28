import React from 'react';
import { Cpu, ShieldCheck, Zap, Layers, Activity } from 'lucide-react';

export default function RailwayCorridorGraphic({ selectedDepartment }) {
  const departments = [
    { id: 'Engineering', label: 'Engineering', desc: 'Track, Bridges & Civil Infrastructure' },
    { id: 'S&T', label: 'S&T', desc: 'Signals & Telecommunication Systems' },
    { id: 'Traction', label: 'Traction', desc: 'TRD, OHE & Electrical Sub-Stations' },
    { id: 'Operating / Control', label: 'Operating / Control', desc: 'Section Controllers & Traffic Flow' },
    { id: 'Planning Officer', label: 'Planning Officer', desc: 'Divisional & Zonal Block Approval' },
  ];

  return (
    <div className="hero-section">
      {/* Top Bar Branding */}
      <div className="hero-top-bar">
        <div className="railway-emblem-badge">
          {/* Emblem Icon / Logo */}
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #EA580C 0%, #B45309 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px rgba(234, 88, 12, 0.4)'
          }}>
            <Activity size={16} color="#FFFFFF" />
          </div>
          <div className="emblem-text-group">
            <span className="emblem-org-title">Indian Railways</span>
            <span className="emblem-org-sub">Ministry of Railways • Govt of India</span>
          </div>
        </div>
      </div>

      {/* Center SVG Corridor & AI Network Vector Illustration */}
      <div className="corridor-graphic-container">
        <svg
          className="railway-svg-canvas"
          viewBox="0 0 800 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B2240" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#061427" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="trackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
            </linearGradient>

            <linearGradient id="trainGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="40%" stopColor="#3B82F6" />
              <stop offset="80%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            <linearGradient id="aiGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
            </linearGradient>

            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Ambient Grid lines */}
          <path d="M0 260 H800 M0 290 H800 M0 320 H800 M0 350 H800" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

          {/* Perspective Railway Tracks Corridor */}
          {/* Track 1 (Main Up Line) */}
          <path d="M-50 340 L850 340" stroke="#1E3A8A" strokeWidth="4" />
          <path d="M-50 348 L850 348" stroke="#3B82F6" strokeWidth="3" filter="url(#glow)" />
          
          {/* Railway Sleepers / Ties Pattern */}
          <path d="M 50 335 V 353 M 110 335 V 353 M 170 335 V 353 M 230 335 V 353 M 290 335 V 353 M 350 335 V 353 M 410 335 V 353 M 470 335 V 353 M 530 335 V 353 M 590 335 V 353 M 650 335 V 353 M 710 335 V 353 M 770 335 V 353" 
                stroke="rgba(226, 232, 240, 0.25)" strokeWidth="3" />

          {/* Track 2 (Main Down Line - Parallel Corridor) */}
          <path d="M-50 280 L850 280" stroke="#0F2B48" strokeWidth="3" />
          <path d="M-50 286 L850 286" stroke="#2563EB" strokeWidth="2" opacity="0.6" />
          <path d="M 40 277 V 289 M 120 277 V 289 M 200 277 V 289 M 280 277 V 289 M 360 277 V 289 M 440 277 V 289 M 520 277 V 289 M 600 277 V 289 M 680 277 V 289 M 760 277 V 289" 
                stroke="rgba(226, 232, 240, 0.15)" strokeWidth="2" />

          {/* OHE Overhead Catenary Electric Lines */}
          <path d="M-50 140 L850 140" stroke="rgba(96, 165, 250, 0.3)" strokeWidth="1" strokeDasharray="6 4" />
          <path d="M-50 150 L850 150" stroke="rgba(59, 130, 246, 0.5)" strokeWidth="1.5" />

          {/* OHE Mast / Portal Structures */}
          <g stroke="rgba(148, 163, 184, 0.3)" strokeWidth="2">
            <line x1="140" y1="130" x2="140" y2="335" />
            <line x1="130" y1="140" x2="155" y2="140" />
            
            <line x1="420" y1="130" x2="420" y2="335" />
            <line x1="410" y1="140" x2="435" y2="140" />

            <line x1="700" y1="130" x2="700" y2="335" />
            <line x1="690" y1="140" x2="715" y2="140" />
          </g>

          {/* Signal Posts with Aspect Lights */}
          <g transform="translate(180, 210)">
            <rect x="0" y="0" width="8" height="70" fill="#334155" />
            <rect x="-6" y="-30" width="20" height="35" rx="4" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
            {/* Green Signal LED */}
            <circle cx="4" cy="-20" r="4" fill="#10B981" filter="url(#glow)" />
            <circle cx="4" cy="-8" r="4" fill="#1E293B" />
          </g>

          <g transform="translate(560, 210)">
            <rect x="0" y="0" width="8" height="70" fill="#334155" />
            <rect x="-6" y="-30" width="20" height="35" rx="4" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
            {/* Yellow / Maintenance Block LED */}
            <circle cx="4" cy="-20" r="4" fill="#1E293B" />
            <circle cx="4" cy="-8" r="4" fill="#F59E0B" filter="url(#glow)" />
          </g>

          {/* Indian Railway Train Silhouette (Vande Bharat Express aerodynamic profile) */}
          <g transform="translate(220, 290)">
            {/* Train Shadow */}
            <ellipse cx="200" cy="52" rx="210" ry="8" fill="rgba(0,0,0,0.5)" filter="url(#glow)" />
            
            {/* Train Main Aerodynamic Body */}
            <path d="M0 25 C30 5, 80 0, 140 0 H410 Q425 0, 425 25 V45 H0 Z" fill="url(#trainGrad)" />
            <path d="M0 25 C30 5, 80 0, 140 0 H410 Q425 0, 425 25" stroke="#93C5FD" strokeWidth="1.5" opacity="0.6" />

            {/* Aerodynamic Front Nose Line */}
            <path d="M0 25 Q20 40, 60 42 H425" stroke="#FFFFFF" strokeWidth="2" opacity="0.9" />
            <path d="M15 28 H380" stroke="#061427" strokeWidth="4" />

            {/* Windows Strip */}
            <rect x="65" y="12" width="40" height="12" rx="3" fill="#061427" stroke="#60A5FA" strokeWidth="1" />
            <rect x="115" y="12" width="55" height="12" rx="3" fill="#061427" stroke="#60A5FA" strokeWidth="1" />
            <rect x="180" y="12" width="55" height="12" rx="3" fill="#061427" stroke="#60A5FA" strokeWidth="1" />
            <rect x="245" y="12" width="55" height="12" rx="3" fill="#061427" stroke="#60A5FA" strokeWidth="1" />
            <rect x="310" y="12" width="55" height="12" rx="3" fill="#061427" stroke="#60A5FA" strokeWidth="1" />
            <rect x="375" y="12" width="35" height="12" rx="3" fill="#061427" stroke="#60A5FA" strokeWidth="1" />

            {/* Headlight Beam */}
            <polygon points="0,25 -120,-10 -120,60" fill="url(#aiGlow)" opacity="0.7" />
            <circle cx="5" cy="25" r="4" fill="#FFFFFF" filter="url(#glow)" />
          </g>

          {/* AI Flow Nodes & Infrastructure Mesh Overlay */}
          <g className="ai-flow-visual-group">
            {/* --- CONNECTED INFRASTRUCTURE MESH LINES --- */}
            <path
              d="M 140 130 L 115 50 L 152 120 L 192 190 L 180 210 L 220 290 L 470 282"
              stroke="rgba(96, 165, 250, 0.45)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              className="flow-line-anim"
            />
            <path
              d="M 192 190 L 420 130 L 560 210 M 420 130 L 470 282"
              stroke="rgba(249, 115, 22, 0.4)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Infrastructure Sensor Nodes */}
            <g className="infra-nodes">
              {/* Telemetry Sensor on OHE Mast */}
              <circle cx="140" cy="130" r="4" fill="#38BDF8" filter="url(#glow)" />
              <circle cx="140" cy="130" r="8" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.6" className="pulse-ring" />
              
              {/* Signal Sensor */}
              <circle cx="180" cy="190" r="4" fill="#10B981" filter="url(#glow)" />

              {/* Train Locomotive Sensor */}
              <circle cx="225" cy="315" r="4" fill="#F97316" filter="url(#glow)" />

              {/* Corridor Center AI Hub Node */}
              <circle cx="420" cy="130" r="5" fill="#60A5FA" filter="url(#glow)" />
              <circle cx="420" cy="130" r="12" fill="none" stroke="#60A5FA" strokeWidth="1" opacity="0.4" className="pulse-ring" />

              {/* Down Line Signal Node */}
              <circle cx="560" cy="190" r="4" fill="#F59E0B" filter="url(#glow)" />
            </g>

            {/* --- VISUAL AI FLOW CARDS (Left Side: Maintenance Data -> AI Engine -> Optimal Block) --- */}

            {/* 1. Maintenance Data Node */}
            <g transform="translate(35, 25)" className="flow-card">
              <rect x="0" y="0" width="165" height="42" rx="8"
                    fill="rgba(11, 34, 64, 0.92)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#glow)" />
              <circle cx="18" cy="21" r="4" fill="#38BDF8" />
              <circle cx="18" cy="21" r="9" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.7" className="pulse-ring" />
              <text x="34" y="19" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif" letterSpacing="0.5">
                MAINTENANCE DATA
              </text>
              <text x="34" y="31" fill="#94A3B8" fontSize="8.5" fontWeight="500" fontFamily="Inter, sans-serif">
                Track, OHE & S&T Feeds
              </text>
            </g>

            {/* Down Arrow 1 */}
            <g transform="translate(112, 70)">
              <line x1="5" y1="0" x2="5" y2="18" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
              <polygon points="1,18 9,18 5,24" fill="#38BDF8" />
            </g>

            {/* 2. AI Engine Node */}
            <g transform="translate(72, 98)" className="flow-card">
              <rect x="0" y="0" width="165" height="42" rx="8"
                    fill="rgba(11, 34, 64, 0.92)" stroke="#818CF8" strokeWidth="1.5" filter="url(#glow)" />
              <circle cx="18" cy="21" r="4" fill="#818CF8" />
              <circle cx="18" cy="21" r="9" fill="none" stroke="#818CF8" strokeWidth="1" opacity="0.7" className="pulse-ring" />
              <text x="34" y="19" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif" letterSpacing="0.5">
                AI ENGINE
              </text>
              <text x="34" y="31" fill="#C7D2FE" fontSize="8.5" fontWeight="500" fontFamily="Inter, sans-serif">
                Conflict Resolution & Feasibility
              </text>
            </g>

            {/* Down Arrow 2 */}
            <g transform="translate(149, 143)">
              <line x1="5" y1="0" x2="5" y2="18" stroke="#818CF8" strokeWidth="2" strokeDasharray="3 2" />
              <polygon points="1,18 9,18 5,24" fill="#818CF8" />
            </g>

            {/* 3. Optimal Block Node */}
            <g transform="translate(112, 171)" className="flow-card">
              <rect x="0" y="0" width="165" height="42" rx="8"
                    fill="rgba(11, 34, 64, 0.92)" stroke="#10B981" strokeWidth="1.5" filter="url(#glow)" />
              <circle cx="18" cy="21" r="4" fill="#10B981" />
              <circle cx="18" cy="21" r="9" fill="none" stroke="#10B981" strokeWidth="1" opacity="0.7" className="pulse-ring" />
              <text x="34" y="19" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif" letterSpacing="0.5">
                OPTIMAL BLOCK
              </text>
              <text x="34" y="31" fill="#6EE7B7" fontSize="8.5" fontWeight="500" fontFamily="Inter, sans-serif">
                Zero Delay Slot Approved
              </text>
            </g>

            {/* Connecting Arrow from Optimal Block to Track Schedule */}
            <g transform="translate(280, 192)">
              <path d="M 0 0 Q 60 10, 100 78" stroke="#10B981" strokeWidth="1.8" strokeDasharray="4 3" fill="none" />
              <polygon points="96,73 104,82 92,82" fill="#10B981" />
            </g>

            {/* Maintenance Block Window Highlight Box */}
            <g transform="translate(470, 268)">
              <rect x="0" y="0" width="155" height="28" rx="6"
                    fill="rgba(234, 88, 12, 0.22)" stroke="#F97316" strokeWidth="1.5" strokeDasharray="4 2" />
              <circle cx="14" cy="14" r="4" fill="#F97316" />
              <text x="26" y="18" fill="#FDBA74" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
                OPTIMAL BLOCK: 120 MIN
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Main Text Content */}
      <div className="hero-content-block">
        <h1 className="hero-main-title">
          AI-Powered Railway<br />
          <span>Block Planning</span>
        </h1>
        <p className="hero-subtitle">
          Intelligent maintenance coordination for safer and more efficient train operations across Indian Railways network.
        </p>

        {/* Interactive Department Capability Badges */}
        <div className="department-pills-row">
          {departments.map((dept) => {
            const isSelected = selectedDepartment === dept.id;
            return (
              <div
                key={dept.id}
                className={`dept-pill ${isSelected ? 'active' : ''}`}
                title={dept.desc}
              >
                <span className="dept-pill-dot" style={{
                  backgroundColor: isSelected ? '#3B82F6' : '#EA580C'
                }} />
                {dept.label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
