// operatingMockData.js
// Mock data for Operating / Control Department Dashboard
// Note: Forecasts, traffic data, and candidate blocks are simulated for prototype demonstration.

export const operatingStats = [
  {
    id: 'scheduled-trains',
    label: 'Scheduled Trains Today',
    value: 86,
    trend: 'Normal traffic',
    trendType: 'success',
    iconName: 'Train',
  },
  {
    id: 'goods-forecast',
    label: 'Goods Trains Forecast',
    value: 24,
    trend: '+2 from yesterday',
    trendType: 'neutral',
    iconName: 'Package',
  },
  {
    id: 'block-windows',
    label: 'Available Block Windows',
    value: 12,
    trend: 'Across all sections',
    trendType: 'success',
    iconName: 'Clock',
  },
  {
    id: 'active-requests',
    label: 'Active Block Requests',
    value: 9,
    trend: 'From Eng, S&T, TRD',
    trendType: 'warning',
    iconName: 'FileCheck',
  },
  {
    id: 'op-conflicts',
    label: 'Operational Conflicts',
    value: 3,
    trend: 'Requires review',
    trendType: 'critical',
    iconName: 'AlertOctagon',
  },
  {
    id: 'corridor-avail',
    label: 'Corridor Availability',
    value: '91%',
    trend: 'Optimal',
    trendType: 'success',
    iconName: 'Activity',
  },
];

export const corridorStatusData = [
  { section: 'A-B', traffic: 'LOW', nextTrain: '05:30', window: '01:00–05:00', status: 'Available', color: '#16A34A', bg: '#DCFCE7' },
  { section: 'B-C', traffic: 'HIGH', nextTrain: '05:40', window: 'None', status: 'Busy', color: '#DC2626', bg: '#FEF2F2' },
  { section: 'C-D', traffic: 'MEDIUM', nextTrain: '06:30', window: '22:00–01:00', status: 'Restricted', color: '#D97706', bg: '#FEF3C7' },
  { section: 'D-E', traffic: 'LOW', nextTrain: '07:15', window: '02:00–06:00', status: 'Available', color: '#16A34A', bg: '#DCFCE7' },
];

export const trainTrafficData = [
  { time: '00:00', intensity: 20 },
  { time: '02:00', intensity: 15 },
  { time: '04:00', intensity: 45 },
  { time: '06:00', intensity: 75 },
  { time: '08:00', intensity: 95 },
  { time: '10:00', intensity: 80 },
  { time: '12:00', intensity: 50 },
  { time: '14:00', intensity: 70 },
  { time: '16:00', intensity: 90 },
  { time: '18:00', intensity: 85 },
  { time: '20:00', intensity: 55 },
  { time: '22:00', intensity: 30 },
];

export const trainTimetable = [
  { id: 'EXP101', type: 'Passenger Express', section: 'A-B', arrival: '05:20', departure: '05:25', priority: 'HIGH', status: 'Scheduled' },
  { id: 'PASS204', type: 'Passenger', section: 'B-C', arrival: '05:40', departure: '05:45', priority: 'HIGH', status: 'Scheduled' },
  { id: 'GOOD301', type: 'Goods', section: 'A-B', arrival: '06:10', departure: '06:20', priority: 'MEDIUM', status: 'Forecast' },
  { id: 'EXP110', type: 'Passenger Express', section: 'C-D', arrival: '06:30', departure: '06:35', priority: 'HIGH', status: 'Scheduled' },
  { id: 'GOOD305', type: 'Goods', section: 'B-C', arrival: '07:00', departure: '07:15', priority: 'LOW', status: 'Forecast' },
];

export const goodsForecast = [
  { id: 'GF001', section: 'A-B', time: '06:10', confidence: 88, impact: 'Medium' },
  { id: 'GF002', section: 'B-C', time: '08:20', confidence: 74, impact: 'High' },
  { id: 'GF003', section: 'C-D', time: '11:30', confidence: 81, impact: 'Medium' },
  { id: 'GF004', section: 'A-B', time: '15:10', confidence: 68, impact: 'Low' },
];

export const opCandidateBlocks = [
  {
    id: 'B001',
    section: 'A-B',
    window: '01:00–05:00',
    duration: '4 hours',
    traffic: 'LOW',
    impact: 'LOW',
    impactScore: 18,
    tasks: ['Engineering T001', 'S&T S001', 'TRD D001'],
    status: 'Recommended Candidate',
    affectedPass: 0,
    affectedGoods: 1,
    reasoning: [
      'Low passenger traffic',
      'Low predicted goods traffic',
      'Sufficient maintenance duration',
      'Multiple department requests nearby',
      'Lower expected operational disruption',
    ]
  },
  {
    id: 'B002',
    section: 'B-C',
    window: '11:00–13:00',
    duration: '2 hours',
    traffic: 'MEDIUM',
    impact: 'MEDIUM',
    impactScore: 55,
    tasks: ['Engineering T022'],
    status: 'Alternate Candidate',
    affectedPass: 2,
    affectedGoods: 3,
    reasoning: [
      'Fits between scheduled express trains',
      'Moderate impact on goods traffic',
    ]
  },
  {
    id: 'B003',
    section: 'C-D',
    window: '22:00–01:00',
    duration: '3 hours',
    traffic: 'LOW',
    impact: 'LOW',
    impactScore: 22,
    tasks: ['S&T S021'],
    status: 'Recommended Candidate',
    affectedPass: 0,
    affectedGoods: 0,
    reasoning: [
      'Zero passenger train interference',
      'No goods trains forecasted in window',
    ]
  },
];

export const opBlockRequests = [
  { reqId: 'BR001', dept: 'Engineering', badge: 'ENG', task: 'T001', section: 'A-B', window: '01:00–05:00', duration: '3h', priority: 'CRITICAL', status: 'Pending' },
  { reqId: 'BR010', dept: 'S&T', badge: 'S&T', task: 'S001', section: 'A-B', window: '01:00–03:00', duration: '1h', priority: 'CRITICAL', status: 'Pending' },
  { reqId: 'BR020', dept: 'TRD', badge: 'TRD', task: 'D001', section: 'A-B', window: '01:00–04:00', duration: '2h', priority: 'HIGH', status: 'Pending' },
  { reqId: 'BR022', dept: 'Engineering', badge: 'ENG', task: 'T022', section: 'B-C', window: '10:00–14:00', duration: '2h', priority: 'MEDIUM', status: 'Under Review' },
];

export const opConflicts = [
  {
    id: 'C1',
    request: 'BR004',
    requested: '08:00–11:00',
    section: 'A-B',
    conflictDetail: 'Passenger Train EXP101 at 08:30',
    severity: 'HIGH',
    recommendation: 'Consider 01:00–05:00 candidate window.',
  },
  {
    id: 'C2',
    request: 'TRD D008',
    requested: '14:00–17:00',
    section: 'B-C',
    conflictDetail: 'High goods traffic forecast',
    severity: 'MEDIUM',
    recommendation: 'Alternative: 22:00–01:00',
  },
];

export const opNotificationsList = [
  { id: 'on1', title: 'High traffic expected', message: 'A-B between 08:00–11:00', timestamp: '5 mins ago', severity: 'warning', read: false },
  { id: 'on2', title: 'New Engineering block request', message: 'BR001 submitted for A-B', timestamp: '15 mins ago', severity: 'info', read: false },
  { id: 'on3', title: 'New S&T request', message: 'BR010 submitted for A-B', timestamp: '20 mins ago', severity: 'info', read: false },
  { id: 'on4', title: 'TRD block request', message: 'BR020 requires electrical isolation', timestamp: '25 mins ago', severity: 'info', read: true },
  { id: 'on5', title: 'Conflict detected', message: 'BR004 overlaps passenger train EXP101', timestamp: '1 hour ago', severity: 'critical', read: true },
  { id: 'on6', title: 'Candidate block generated', message: 'B001 available for review', timestamp: '2 hours ago', severity: 'success', read: true },
];
