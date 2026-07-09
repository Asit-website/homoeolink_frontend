import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, LabelList, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, CartesianGrid, Tooltip } from 'recharts';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const PrintIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <polyline points="6 9 6 2 18 2 18 9"></polyline>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
    <rect x="6" y="14" width="12" height="8"></rect>
  </svg>
);

const FilterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '5px' }}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const SubmittedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
);

const ApprovedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const PendingIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const DeliveredIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"></rect>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
    <circle cx="5.5" cy="18.5" r="2.5"></circle>
    <circle cx="18.5" cy="18.5" r="2.5"></circle>
  </svg>
);

const CancelledIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);

const INDIA_STATES = {
  'Andhra Pradesh': { slug: 'andhra-pradesh', center: [79.74, 15.91], scale: 2500 },
  'Arunachal Pradesh': { slug: 'arunachal-pradesh', center: [94.72, 28.21], scale: 3000 },
  'Assam': { slug: 'assam', center: [92.93, 26.20], scale: 2500 },
  'Bihar': { slug: 'bihar', center: [85.5, 25.85], scale: 4200 },
  'Chhattisgarh': { slug: 'chhattisgarh', center: [82.0, 21.27], scale: 3000 },
  'Goa': { slug: 'goa', center: [74.12, 15.49], scale: 5500 },
  'Gujarat': { slug: 'gujarat', center: [71.0, 22.25], scale: 2200 },
  'Haryana': { slug: 'haryana', center: [76.0, 29.0], scale: 3400 },
  'Himachal Pradesh': { slug: 'himachal-pradesh', center: [77.2, 31.5], scale: 3800 },
  'Jharkhand': { slug: 'jharkhand', center: [85.3, 23.5], scale: 3400 },
  'Karnataka': { slug: 'karnataka', center: [75.4, 14.6], scale: 2600 },
  'Kerala': { slug: 'kerala', center: [76.0, 10.8], scale: 3800 },
  'Madhya Pradesh': { slug: 'madhya-pradesh', center: [78.5, 23.5], scale: 2200 },
  'Maharashtra': { slug: 'maharashtra', center: [76.0, 19.0], scale: 2200 },
  'Manipur': { slug: 'manipur', center: [93.8, 24.7], scale: 3800 },
  'Meghalaya': { slug: 'meghalaya', center: [91.3, 25.4], scale: 3800 },
  'Mizoram': { slug: 'mizoram', center: [92.7, 23.0], scale: 4200 },
  'Nagaland': { slug: 'nagaland', center: [94.5, 25.9], scale: 4200 },
  'Odisha': { slug: 'odisha', center: [84.5, 20.5], scale: 3000 },
  'Punjab': { slug: 'punjab', center: [75.2, 30.7], scale: 3400 },
  'Rajasthan': { slug: 'rajasthan', center: [74.0, 26.5], scale: 1800 },
  'Sikkim': { slug: 'sikkim', center: [88.3, 27.3], scale: 5500 },
  'Tamil Nadu': { slug: 'tamil-nadu', center: [78.0, 10.5], scale: 2600 },
  'Telangana': { slug: 'telangana', center: [79.3, 17.6], scale: 3400 },
  'Tripura': { slug: 'tripura', center: [91.5, 23.5], scale: 5500 },
  'Uttar Pradesh': { slug: 'uttar-pradesh', center: [80.5, 27.0], scale: 2000 },
  'Uttarakhand': { slug: 'uttarakhand', center: [79.0, 30.0], scale: 3800 },
  'West Bengal': { slug: 'west-bengal', center: [87.5, 23.0], scale: 3000 },
};

const Reports = ({ activeSubmenu, onTabChange }) => {
  const [activeTab, setActiveTab] = useState('mr_performance');
  const [selectedMr, setSelectedMr] = useState('MR RAHUL KUMAR (MR1258)');
  const [fromDate, setFromDate] = useState('2026-05-01');
  const [toDate, setToDate] = useState('2026-05-20');
  const [mrSubTab, setMrSubTab] = useState('submitted');
  const [chartType, setChartType] = useState('line');
  const [selectedState, setSelectedState] = useState('Bihar');

  React.useEffect(() => {
    if (!activeSubmenu) return;
    if (activeSubmenu.startsWith('reports_mr_')) {
      setActiveTab('mr_performance');
      const sub = activeSubmenu.replace('reports_mr_', '');
      if (['submitted', 'approved', 'pending', 'delivery'].includes(sub)) {
        setMrSubTab(sub);
      }
    } else if (activeSubmenu.startsWith('reports_mgmt_')) {
      setActiveTab('mgmt_dashboard');
    }
  }, [activeSubmenu]);

  const handleTabClick = (tabVal) => {
    setActiveTab(tabVal);
    if (onTabChange) {
      if (tabVal === 'mr_performance') {
        onTabChange(`reports_mr_${mrSubTab}`);
      } else {
        onTabChange('reports_mgmt_overview');
      }
    }
  };

  const handleSubtabClick = (subVal) => {
    setMrSubTab(subVal);
    if (onTabChange) {
      onTabChange(`reports_mr_${subVal}`);
    }
  };

  const detailsData = [
    { id: 'ORD890120001', date: '20 May 2025', time: '10:30 AM', party: 'SHREE MEDICAL STORE', status: 'Pending Approval', amount: '₹ 12,450.00', statusColor: '#ea580c', statusBg: 'rgba(234,88,12,0.08)' },
    { id: 'ORD890120002', date: '19 May 2025', time: '04:15 PM', party: 'JANATA MEDICAL HALL', status: 'Approved', amount: '₹ 8,900.00', statusColor: '#16a34a', statusBg: 'rgba(22,163,74,0.08)' },
    { id: 'ORD890120003', date: '19 May 2025', time: '11:05 AM', party: 'NEW LIFE MEDICALS', status: 'Dispatched', amount: '₹ 15,200.00', statusColor: '#0284c7', statusBg: 'rgba(2,132,199,0.08)' },
    { id: 'ORD890120004', date: '18 May 2025', time: '03:40 PM', party: 'MAA DURGA MEDICAL', status: 'Delivered', amount: '₹ 22,100.00', statusColor: '#8b5cf6', statusBg: 'rgba(139,92,246,0.08)' },
    { id: 'ORD890120005', date: '18 May 2025', time: '10:20 AM', party: 'SAI MEDICAL HALL', status: 'Cancelled', amount: '₹ 4,350.00', statusColor: '#dc2626', statusBg: 'rgba(220,38,38,0.08)' }
  ];

  return (
    <div className="reports-page-wrapper">
      <style>{`
        .reports-page-wrapper { width: 100%; box-sizing: border-box; }
        .reports-container { width: 100%; display: flex; flex-direction: column; gap: 28px; box-sizing: border-box; text-align: left; font-family: 'Inter', -apple-system, sans-serif; }
        .reports-header-row { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; }
        .reports-title { font-size: 1.5rem; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.5px; }
        .reports-subtitle { font-size: 0.85rem; color: #64748b; margin: 4px 0 0 0; font-weight: 500; }
        .reports-header-actions { display: flex; gap: 10px; align-items: center; }
        .btn-outline { background-color: #ffffff; border: 1px solid #cbd5e1; color: #475569; font-size: 0.78rem; font-weight: 700; border-radius: 6px; padding: 8px 16px; cursor: pointer; display: inline-flex; align-items: center; height: 36px; transition: all 0.2s ease; outline: none; }
        .btn-outline:hover { border-color: #94a3b8; background-color: #f8fafc; }
        .filter-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; background-color: #ffffff; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; box-sizing: border-box; }
        .tab-selector { display: flex; background-color: #f1f5f9; padding: 4px; border-radius: 8px; gap: 2px; width: 360px; }
        .tab-btn { flex: 1; background: transparent; border: none; color: #64748b; font-size: 0.78rem; font-weight: 800; padding: 8px 0; cursor: pointer; border-radius: 6px; transition: all 0.2s ease; outline: none; }
        .tab-btn.active { background-color: #ffffff; color: #1e293b; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        .filters-group { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
        .filter-select, .filter-date-input { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; color: #1e293b; font-weight: 700; outline: none; height: 36px; box-sizing: border-box; background-color: #ffffff; font-family: inherit; }
        .filter-select { min-width: 190px; cursor: pointer; }
        .filter-date-input { width: 130px; }
        .btn-primary { background-color: #0d47a1; color: #ffffff; border: none; font-size: 0.78rem; font-weight: 800; border-radius: 6px; padding: 8px 20px; cursor: pointer; height: 36px; transition: all 0.2s ease; outline: none; }
        .btn-primary:hover { background-color: #002171; }
        .btn-reset { background-color: #ffffff; border: 1px solid #cbd5e1; color: #475569; font-size: 0.78rem; font-weight: 700; border-radius: 6px; padding: 8px 16px; cursor: pointer; height: 36px; transition: all 0.2s ease; outline: none; }
        .btn-reset:hover { border-color: #94a3b8; background-color: #f8fafc; }
        .subtab-bar { border-bottom: 1px solid #e2e8f0; display: flex; gap: 32px; padding-left: 4px; }
        .subtab-item { padding-bottom: 12px; cursor: pointer; font-size: 0.8rem; font-weight: 800; color: #64748b; border-bottom: 2.5px solid transparent; transition: all 0.2s ease; }
        .subtab-item.active { border-bottom-color: #d32f2f; color: #d32f2f; }
        .subtab-item:hover { color: #d32f2f; }
        .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; width: 100%; }
        @media (max-width: 1024px) { .kpi-row { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .kpi-row { grid-template-columns: 1fr; } }
        .kpi-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; background-color: #ffffff; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; }
        .kpi-title { font-size: 0.72rem; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; margin: 0; }
        .kpi-value { font-size: 1.8rem; font-weight: 900; color: #1e293b; margin: 6px 0; }
        .kpi-sub { font-size: 0.72rem; color: #94a3b8; font-weight: 600; }
        .kpi-trend { display: flex; align-items: center; gap: 4px; font-size: 0.72rem; color: #94a3b8; font-weight: 600; margin-top: 4px; }
        .trend-up { color: #16a34a; font-weight: 800; }
        .trend-down { color: #dc2626; font-weight: 800; }
        .kpi-icon-box { width: 42px; height: 42px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; width: 100%; }
        .charts-row-3 { display: grid; grid-template-columns: 5fr 3.5fr 3.5fr; gap: 20px; width: 100%; }
        @media (max-width: 1100px) { .charts-row, .charts-row-3 { grid-template-columns: 1fr; } }
        .report-section-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 24px; background-color: #ffffff; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; }
        .section-title { font-size: 0.78rem; font-weight: 800; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; margin: 0; white-space: nowrap; }
        .chart-header { display: flex; justify-content: space-between; align-items: center; }
        .chart-select { padding: 4px 8px; border: 1px solid #cbd5e1; border-radius: 4px; font-size: 0.74rem; color: #475569; font-weight: 700; outline: none; background-color: white; cursor: pointer; }
        .table-container { border: 1px solid #f1f5f9; border-radius: 8px; overflow: hidden; width: 100%; }
        .report-table { width: 100%; border-collapse: collapse; text-align: left; }
        .report-table th { background-color: #f8fafc; color: #475569; font-size: 0.72rem; font-weight: 800; padding: 10px 14px; border-bottom: 1px solid #f1f5f9; }
        .report-table td { font-size: 0.72rem; color: #1e293b; font-weight: 700; padding: 10px 12px; border-bottom: 1px solid #f1f5f9; white-space: nowrap; }
        .report-table tr:last-child td { border-bottom: none; }
        .chip-status { display: inline-block; font-size: 0.68rem; font-weight: 800; padding: 3px 8px; border-radius: 4px; }
        .map-wrapper {
          display: flex;
          align-items: center;
          gap: 20px;
          justify-content: center;
          flex-grow: 1;
          flex-wrap: wrap;
        }
        .map-legend { display: flex; flex-direction: column; gap: 6px; }
        .legend-item { display: flex; align-items: center; gap: 8px; }
        .legend-color { width: 12px; height: 12px; border-radius: 3px; border: 1px solid #cbd5e1; }
        .legend-text { font-size: 0.7rem; color: #475569; font-weight: 700; }
        .reports-footer { background-color: #d32f2f; color: #ffffff; margin: 28px -32px 0 -32px; padding: 20px 32px; display: flex; justify-content: space-between; align-items: center; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; }
        .footer-copyright { font-size: 0.72rem; opacity: 0.95; font-weight: 600; margin: 0; }
        .footer-logo-block { display: flex; align-items: center; gap: 8px; }
        .footer-dot { width: 8px; height: 8px; background-color: #ffffff; border-radius: 50%; }
        .footer-brand { font-weight: 800; font-size: 0.75rem; letter-spacing: 0.5px; margin: 0; }
        .territory-card-inner { display: flex; gap: 20px; align-items: flex-start; min-height: 280px; }
        .territory-map-col { flex: 1.2; display: flex; align-items: center; justify-content: center; }
        .territory-table-col { flex: 0.8; }
        .status-overview-bar { display: flex; height: 12px; border-radius: 6px; overflow: hidden; width: 100%; }
        .status-overview-bar div { height: 100%; }
        .status-overview-row { display: flex; align-items: center; gap: 8px; font-size: 0.72rem; }
        .status-overview-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .status-overview-label { color: #475569; font-weight: 700; flex: 1; }
        .status-overview-val { color: #1e293b; font-weight: 800; }
        .status-overview-pct { color: #94a3b8; font-weight: 700; }
        .mgmt-date-display { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; color: #475569; font-weight: 700; background: #fff; height: 36px; box-sizing: border-box; }
      `}</style>

      <div className="reports-container">
        {activeTab === 'mgmt_dashboard' ? (
          <>
            {/* === MANAGEMENT DASHBOARD VIEW (SS1) === */}
            <div className="reports-header-row">
              <div>
                <h2 className="reports-title">Management Dashboard</h2>
                <p className="reports-subtitle">Get real-time insights and analytics on order processing</p>
              </div>
              <div className="reports-header-actions">
                <div className="mgmt-date-display">
                  <CalendarIcon />
                  01/05/2025 - 20/05/2025
                </div>
                <button className="btn-outline"><FilterIcon /> Filters</button>
                <button className="btn-outline"><DownloadIcon /> Export</button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="kpi-row">
              {[
                { title: 'Total Orders', value: '1,256', sub: 'All Time', pct: '18%', up: true, icon: <SubmittedIcon />, bg: 'rgba(13,71,161,0.06)' },
                { title: 'Pending Orders', value: '128', sub: 'Awaiting Approval', pct: '12%', up: true, icon: <PendingIcon />, bg: 'rgba(234,88,12,0.06)' },
                { title: 'Delivered Orders', value: '856', sub: 'This Period', pct: '15%', up: true, icon: <DeliveredIcon />, bg: 'rgba(139,92,246,0.06)' },
                { title: 'Cancelled Orders', value: '112', sub: 'This Period', pct: '6%', up: false, icon: <CancelledIcon />, bg: 'rgba(220,38,38,0.06)' }
              ].map((card, i) => (
                <div className="kpi-card" key={i}>
                  <div>
                    <p className="kpi-title">{card.title}</p>
                    <div className="kpi-value">{card.value}</div>
                    <div className="kpi-sub">{card.sub}</div>
                    <div className="kpi-trend">
                      <span className={card.up ? 'trend-up' : 'trend-down'}>
                        {card.up ? '↑' : '↓'} {card.pct}
                      </span>
                      <span>vs Last Period</span>
                    </div>
                  </div>
                  <div className="kpi-icon-box" style={{ backgroundColor: card.bg }}>
                    {card.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Row: Territory Map + Table | MR-wise Bar + Donut */}
            <div className="charts-row">
              {/* Territory-wise Analysis */}
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Territory-wise</h3>
                  <select className="chart-select" value={selectedState} onChange={e => setSelectedState(e.target.value)}>
                    {Object.keys(INDIA_STATES).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="territory-card-inner">
                  <div className="territory-map-col">
                    {(() => {
                      const st = INDIA_STATES[selectedState];
                      return (
                        <ComposableMap projection="geoMercator" width={300} height={250} style={{width:'100%',height:'auto'}} projectionConfig={{center:st.center,scale:st.scale}}>
                          <Geographies geography={`https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/geojson/states/${st.slug}.geojson`}>
                            {({ geographies }) =>
                              geographies.map((geo, i) => (
                                <Geography key={geo.rsmKey} geography={geo} fill={['#1e3a8a','#2563eb','#93c5fd','#bfdbfe','#93c5fd','#2563eb','#bfdbfe','#1e3a8a','#93c5fd','#bfdbfe','#2563eb','#bfdbfe'][i % 12]} stroke="#ffffff" strokeWidth={0.6} style={{default:{outline:'none'},hover:{fill:'#d32f2f',outline:'none'},pressed:{outline:'none'}}} />
                              ))
                            }
                          </Geographies>
                        </ComposableMap>
                      );
                    })()}
                  </div>
                  <div className="territory-table-col">
                    <div className="table-container">
                      <table className="report-table">
                        <thead>
                          <tr><th>Territory</th><th style={{textAlign:'right'}}>Orders</th><th style={{textAlign:'right'}}>% of Total</th></tr>
                        </thead>
                        <tbody>
                          {[
                            { t: 'Patna', o: 356, p: '28.34%', c: '#1e3a8a' },
                            { t: 'Gaya', o: 245, p: '19.49%', c: '#2563eb' },
                            { t: 'Muzaffarpur', o: 188, p: '14.97%', c: '#2563eb' },
                            { t: 'Nalanda', o: 145, p: '11.54%', c: '#93c5fd' },
                            { t: 'Vaishali', o: 128, p: '10.19%', c: '#93c5fd' },
                            { t: 'Bhojpur', o: 102, p: '8.11%', c: '#bfdbfe' },
                            { t: 'Other', o: 92, p: '7.33%', c: '#bfdbfe' },
                          ].map((r, i) => (
                            <tr key={i}>
                              <td style={{display:'flex',alignItems:'center',gap:'6px'}}>
                                <span style={{width:8,height:8,borderRadius:2,backgroundColor:r.c,flexShrink:0}} />
                                {r.t}
                              </td>
                              <td style={{textAlign:'right'}}>{r.o}</td>
                              <td style={{textAlign:'right'}}>{r.p}</td>
                            </tr>
                          ))}
                          <tr style={{fontWeight:900}}>
                            <td>Total</td>
                            <td style={{textAlign:'right'}}><b>1,256</b></td>
                            <td style={{textAlign:'right'}}><b>100%</b></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* MR-wise Analysis */}
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">MR-wise Analysis (Orders Submitted)</h3>
                  <select className="chart-select"><option>Orders</option></select>
                </div>
                <div style={{display:'flex',gap:'10px',alignItems:'flex-start',flex:1}}>
                  <div style={{flex:1,height:320}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'MR Rahul', val: 156 },
                        { name: 'MR Amit', val: 128 },
                        { name: 'MR Suresh', val: 112 },
                        { name: 'MR Rajesh', val: 98 },
                        { name: 'MR Vikram', val: 85 },
                        { name: 'MR Deepak', val: 76 },
                        { name: 'MR Manoj', val: 65 },
                      ]} layout="vertical" margin={{top:10,right:40,bottom:8,left:0}} barCategoryGap={15}>
                        <XAxis type="number" hide axisLine={false} tickLine={false} />
                        <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:13,fill:'#475569',fontWeight:600}} width={100} />
                        <Bar dataKey="val" radius={[0,22,22,0]} fill="#1e73be" maxBarSize={52}>
                          <LabelList dataKey="val" position="right" style={{fontSize:11,fill:'#1e293b',fontWeight:800}} />
                        </Bar>
                        <Tooltip cursor={{fill:'rgba(0,0,0,0.03)'}} contentStyle={{fontSize:12,borderRadius:6,border:'1px solid #e2e8f0'}} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{display:'flex',gap:'8px',alignItems:'center',flexShrink:0}}>
                    <div style={{width:90,height:90,position:'relative',flexShrink:0}}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={[
                            { val: 356, color: '#ea580c' },
                            { val: 245, color: '#16a34a' },
                            { val: 188, color: '#0d47a1' },
                            { val: 145, color: '#8b5cf6' },
                            { val: 128, color: '#06b6d4' },
                            { val: 102, color: '#f59e0b' },
                            { val: 92, color: '#ec4899' },
                          ]} cx="50%" cy="50%" innerRadius={28} outerRadius={40} dataKey="val" stroke="none" paddingAngle={1}>
                            {[
                              { val: 356, color: '#ea580c' },
                              { val: 245, color: '#16a34a' },
                              { val: 188, color: '#0d47a1' },
                              { val: 145, color: '#8b5cf6' },
                              { val: 128, color: '#06b6d4' },
                              { val: 102, color: '#f59e0b' },
                              { val: 92, color: '#ec4899' },
                            ].map((entry, i) => (
                              <Cell key={i} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',textAlign:'center',pointerEvents:'none'}}>
                        <div style={{fontSize:'0.5rem',fontWeight:800,color:'#64748b',textTransform:'uppercase'}}>Total</div>
                        <div style={{fontSize:'0.78rem',fontWeight:900,color:'#1e293b'}}>1,256</div>
                      </div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:'3px'}}>
                      {[
                        { color: '#ea580c', pct: '28.3%' },
                        { color: '#16a34a', pct: '19.5%' },
                        { color: '#0d47a1', pct: '15.0%' },
                        { color: '#8b5cf6', pct: '11.5%' },
                        { color: '#06b6d4', pct: '10.2%' },
                        { color: '#f59e0b', pct: '8.1%' },
                        { color: '#ec4899', pct: '7.3%' },
                      ].map((leg, i) => (
                        <div key={i} style={{display:'flex',alignItems:'center',gap:'4px'}}>
                          <div style={{width:6,height:6,borderRadius:'50%',backgroundColor:leg.color,flexShrink:0}} />
                          <span style={{fontSize:'0.6rem',color:'#1e293b',fontWeight:800}}>{leg.pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row: Day-wise Line Chart | Order Status Overview */}
            <div className="charts-row">
              {/* Day-wise Order Report */}
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Day-wise Order Report</h3>
                  <select className="chart-select"><option>Orders</option></select>
                </div>
                <div style={{width:'100%',flexGrow:1,minHeight:'220px'}}>
                    <ResponsiveContainer width="100%" height={220}>
                      <LineChart data={[
                        { date: '01 May', val: 80 },{ date: '02 May', val: 92 },{ date: '03 May', val: 75 },{ date: '04 May', val: 98 },{ date: '05 May', val: 110 },
                        { date: '06 May', val: 120 },{ date: '07 May', val: 105 },{ date: '08 May', val: 115 },{ date: '09 May', val: 130 },{ date: '10 May', val: 125 },
                        { date: '11 May', val: 140 },{ date: '12 May', val: 135 },{ date: '13 May', val: 128 },{ date: '14 May', val: 132 },{ date: '15 May', val: 138 },
                        { date: '16 May', val: 142 },{ date: '17 May', val: 150 },{ date: '18 May', val: 148 },{ date: '19 May', val: 155 },{ date: '20 May', val: 156 },
                      ]} margin={{top:20,right:20,bottom:20,left:25}}>
                        <CartesianGrid vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={{stroke:'#cbd5e1'}} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} interval={2} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} domain={[0,200]} ticks={[0,50,100,150,200]} />
                        <Line type="monotone" dataKey="val" stroke="#0d47a1" strokeWidth={2.2} dot={{r:3,fill:'#0d47a1',stroke:'none'}} activeDot={{r:4,fill:'#0d47a1',stroke:'#fff',strokeWidth:2}}>
                          <LabelList dataKey="val" position="top" style={{fontSize:9,fill:'#1e293b',fontWeight:800}} />
                        </Line>
                        <Tooltip cursor={{stroke:'rgba(0,0,0,0.05)'}} contentStyle={{fontSize:12,borderRadius:6,border:'1px solid #e2e8f0'}} formatter={(v) => [v,'Orders']} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
              </div>

              {/* Order Status Overview */}
              <div className="report-section-card">
                <h3 className="section-title">Order Status Overview</h3>
                <div style={{flex:1,display:'flex',flexDirection:'column',gap:'12px'}}>
                  {/* Stacked Bar */}
                  <div className="status-overview-bar">
                    <div style={{width:'10.19%',backgroundColor:'#ea580c'}} />
                    <div style={{width:'68.15%',backgroundColor:'#16a34a'}} />
                    <div style={{width:'15.29%',backgroundColor:'#0d47a1'}} />
                    <div style={{width:'8.92%',backgroundColor:'#8b5cf6'}} />
                    <div style={{width:'8.92%',backgroundColor:'#dc2626'}} />
                  </div>

                  {[
                    { label: 'Pending Approval', val: '128', pct: '10.19%', color: '#ea580c' },
                    { label: 'Approved', val: '856', pct: '68.15%', color: '#16a34a' },
                    { label: 'Dispatched', val: '192', pct: '15.29%', color: '#0d47a1' },
                    { label: 'Delivered', val: '112', pct: '8.92%', color: '#8b5cf6' },
                    { label: 'Cancelled', val: '112', pct: '8.92%', color: '#dc2626' },
                  ].map((r, i) => (
                    <div className="status-overview-row" key={i}>
                      <div className="status-overview-dot" style={{backgroundColor: r.color}} />
                      <span className="status-overview-label">{r.label}</span>
                      <span className="status-overview-val">{r.val}</span>
                      <span className="status-overview-pct">({r.pct})</span>
                    </div>
                  ))}

                  <div style={{borderTop:'1px solid #e2e8f0',paddingTop:'10px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <span style={{fontSize:'0.78rem',color:'#475569',fontWeight:800}}>Total Orders</span>
                    <span style={{fontSize:'0.85rem',color:'#1e293b',fontWeight:900}}>1,256 <span style={{fontSize:'0.72rem',color:'#94a3b8',fontWeight:700}}>(100%)</span></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Note Footer */}
            <div style={{background:'#fef9c3',border:'1px solid #fde68a',borderRadius:8,padding:'12px 16px',fontSize:'0.78rem',color:'#92400e',fontWeight:600}}>
              Note: All data shown is based on the selected date range.
            </div>
          </>
        ) : (
          <>
            {/* === MR PERFORMANCE VIEW (SS2) === */}
            <div className="reports-header-row">
              <div>
                <h2 className="reports-title">Reports</h2>
                <p className="reports-subtitle">View performance and analytical reports</p>
              </div>
              <div className="reports-header-actions">
                <button className="btn-outline"><DownloadIcon /> Export</button>
                <button className="btn-outline"><PrintIcon /> Print Report</button>
              </div>
            </div>

            <div className="filter-card">
              <div className="tab-selector">
                <button className={`tab-btn ${activeTab === 'mr_performance' ? 'active' : ''}`} onClick={() => handleTabClick('mr_performance')}>MR Performance</button>
                <button className={`tab-btn ${activeTab === 'mgmt_dashboard' ? 'active' : ''}`} onClick={() => handleTabClick('mgmt_dashboard')}>Management Dashboard</button>
              </div>
              <div className="filters-group">
                <select className="filter-select" value={selectedMr} onChange={(e) => setSelectedMr(e.target.value)}>
                  <option value="MR RAHUL KUMAR (MR1258)">MR RAHUL KUMAR (MR1258)</option>
                  <option value="MR AMIT KUMAR (MR1259)">MR AMIT KUMAR (MR1259)</option>
                </select>
                <input type="date" className="filter-date-input" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                <input type="date" className="filter-date-input" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                <button className="btn-primary">Apply</button>
                <button className="btn-reset">Reset</button>
              </div>
            </div>

            <div className="subtab-bar">
              {[
                { label: 'Orders Submitted', value: 'submitted' },
                { label: 'Orders Approved', value: 'approved' },
                { label: 'Pending Orders', value: 'pending' },
                { label: 'Delivery Report', value: 'delivery' }
              ].map(tab => (
                <div key={tab.value} className={`subtab-item ${mrSubTab === tab.value ? 'active' : ''}`} onClick={() => handleSubtabClick(tab.value)}>
                  {tab.label}
                </div>
              ))}
            </div>

            <div className="kpi-row">
              {[
                { title: 'Total Orders Submitted', value: '28', pct: '12%', up: true, icon: <SubmittedIcon />, bg: 'rgba(13,71,161,0.04)' },
                { title: 'Total Orders Approved', value: '18', pct: '10%', up: true, icon: <ApprovedIcon />, bg: 'rgba(22,163,74,0.04)' },
                { title: 'Pending Orders', value: '07', pct: '5%', up: false, icon: <PendingIcon />, bg: 'rgba(234,88,12,0.04)' },
                { title: 'Delivered Orders', value: '15', pct: '8%', up: true, icon: <DeliveredIcon />, bg: 'rgba(139,92,246,0.04)' }
              ].map((card, i) => (
                <div className="kpi-card" key={i}>
                  <div>
                    <p className="kpi-title">{card.title}</p>
                    <div className="kpi-value">{card.value}</div>
                    <div className="kpi-trend">
                      <span>This Period</span>
                      <span className={card.up ? 'trend-up' : 'trend-down'}>
                        {card.up ? '▲' : '▼'} {card.pct} vs Last Period
                      </span>
                    </div>
                  </div>
                  <div className="kpi-icon-box" style={{ backgroundColor: card.bg }}>{card.icon}</div>
                </div>
              ))}
            </div>

            <div className="charts-row-3">
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Order Summary (Trend Analysis)</h3>
                  <select className="chart-select" value={chartType} onChange={(e) => setChartType(e.target.value)}>
                    <option value="line">Line Chart</option>
                    <option value="bar">Bar Chart</option>
                  </select>
                </div>
                <div style={{width:'100%',flexGrow:1,minHeight:'160px'}}>
                    <ResponsiveContainer width="100%" height={160}>
                      <LineChart data={[
                        { date: '01 May', submitted: 12, approved: 8, pending: 5 },
                        { date: '05 May', submitted: 18, approved: 12, pending: 6 },
                        { date: '10 May', submitted: 20, approved: 15, pending: 8 },
                        { date: '15 May', submitted: 16, approved: 10, pending: 7 },
                        { date: '20 May', submitted: 22, approved: 14, pending: 6 },
                      ]} margin={{top:10,right:10,bottom:20,left:25}}>
                        <CartesianGrid vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={{stroke:'#cbd5e1'}} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} domain={[0,40]} ticks={[0,20,40]} />
                        <Line type="monotone" dataKey="submitted" stroke="#0d47a1" strokeWidth={2.2} dot={{r:3,fill:'#0d47a1',stroke:'none'}} />
                        <Line type="monotone" dataKey="approved" stroke="#16a34a" strokeWidth={2.2} dot={{r:3,fill:'#16a34a',stroke:'none'}} />
                        <Line type="monotone" dataKey="pending" stroke="#ea580c" strokeWidth={2.2} dot={{r:3,fill:'#ea580c',stroke:'none'}} />
                        <Tooltip cursor={{stroke:'rgba(0,0,0,0.05)'}} contentStyle={{fontSize:11,borderRadius:6,border:'1px solid #e2e8f0'}} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap',marginTop:'4px'}}>
                    {[{name:'Submitted',color:'#0d47a1'},{name:'Approved',color:'#16a34a'},{name:'Pending',color:'#ea580c'},{name:'Delivered',color:'#8b5cf6'}].map(leg => (
                      <div key={leg.name} style={{display:'flex',alignItems:'center',gap:'6px'}}>
                        <div style={{width:8,height:8,borderRadius:'50%',backgroundColor:leg.color}} />
                        <span style={{fontSize:'0.7rem',color:'#64748b',fontWeight:800}}>{leg.name}</span>
                      </div>
                    ))}
                  </div>
              </div>

              <div className="report-section-card">
                <h3 className="section-title">Order Status Distribution</h3>
                <div style={{display:'flex',alignItems:'center',gap:'20px',flexGrow:1,justifyContent:'center',padding:'10px 0'}}>
                  <div style={{width:180,height:180,position:'relative',flexShrink:0}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={[
                          { name: 'Approved', val: 18, color: '#16a34a' },
                          { name: 'Delivered', val: 15, color: '#0d47a1' },
                          { name: 'Pending', val: 7, color: '#ea580c' },
                        ]} cx="50%" cy="50%" innerRadius={50} outerRadius={76} dataKey="val" stroke="none" paddingAngle={2}>
                          {[{name:'Approved',val:18,color:'#16a34a'},{name:'Delivered',val:15,color:'#0d47a1'},{name:'Pending',val:7,color:'#ea580c'}].map((e,i) => (
                            <Cell key={i} fill={e.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',textAlign:'center',pointerEvents:'none'}}>
                      <div style={{fontSize:'0.9rem',fontWeight:800,color:'#64748b',textTransform:'uppercase'}}>Total</div>
                      <div style={{fontSize:'1.5rem',fontWeight:900,color:'#1e293b'}}>40</div>
                    </div>
                  </div>
                  <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
                    {[{name:'Approved',color:'#16a34a',pct:'18 (45%)'},{name:'Pending',color:'#ea580c',pct:'07 (17.5%)'},{name:'Delivered',color:'#0d47a1',pct:'15 (37.5%)'}].map(leg => (
                      <div key={leg.name} style={{display:'flex',flexDirection:'column',gap:'4px'}}>
                        <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                          <div style={{width:14,height:14,borderRadius:'50%',backgroundColor:leg.color}} />
                          <span style={{fontSize:'0.78rem',color:'#1e293b',fontWeight:800}}>{leg.name}</span>
                        </div>
                        <span style={{fontSize:'0.7rem',color:'#64748b',fontWeight:700,paddingLeft:'24px'}}>{leg.pct}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="report-section-card">
                <h3 className="section-title">Top 5 Parties (By Orders Submitted)</h3>
                <div className="table-container">
                  <table className="report-table">
                    <thead><tr><th>Party Name</th><th style={{textAlign:'right'}}>Orders</th></tr></thead>
                    <tbody>
                      {[{name:'SHREE MEDICAL STORE',count:'08'},{name:'JANATA MEDICAL HALL',count:'06'},{name:'NEW LIFE MEDICALS',count:'05'},{name:'MAA DURGA MEDICAL',count:'04'},{name:'SAI MEDICAL HALL',count:'03'}].map((row, idx) => (
                        <tr key={idx}><td>{row.name}</td><td style={{textAlign:'right',color:'#0d47a1'}}>{row.count}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="charts-row-3">
              <div className="report-section-card">
                <h3 className="section-title">Orders Submitted (Details)</h3>
                <div className="table-container">
                  <table className="report-table">
                    <thead><tr><th>Order ID</th><th>Order Date</th><th>Party Name</th><th>Status</th><th style={{textAlign:'right'}}>Amount</th></tr></thead>
                    <tbody>
                      {detailsData.map((row, idx) => (
                        <tr key={idx}>
                          <td style={{color:'#0d47a1'}}>{row.id}</td>
                          <td>{row.date}<span style={{color:'#94a3b8',fontSize:'0.65rem',display:'block',marginTop:'2px'}}>{row.time}</span></td>
                          <td>{row.party}</td>
                          <td><span className="chip-status" style={{backgroundColor:row.statusBg,color:row.statusColor}}>{row.status}</span></td>
                          <td style={{textAlign:'right'}}>{row.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Territory-wise</h3>
                  <select className="chart-select" value={selectedState} onChange={e => setSelectedState(e.target.value)}>
                    {Object.keys(INDIA_STATES).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="map-wrapper">
                  <div style={{ width: '100%', height: '280px', maxWidth: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {(() => {
                      const st = INDIA_STATES[selectedState];
                      return (
                        <ComposableMap projection="geoMercator" width={300} height={260} style={{width:'100%',height:'100%',maxWidth:'100%',maxHeight:'100%'}} projectionConfig={{center:st.center,scale:st.scale}}>
                          <Geographies geography={`https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/geojson/states/${st.slug}.geojson`}>
                            {({ geographies }) =>
                              geographies.map((geo, i) => (
                                <Geography key={geo.rsmKey} geography={geo} fill={['#93c5fd','#2563eb','#1e3a8a','#bfdbfe','#2563eb','#bfdbfe','#93c5fd','#1e3a8a','#93c5fd','#bfdbfe','#2563eb','#bfdbfe'][i % 12]} stroke="#ffffff" strokeWidth={0.6} style={{default:{outline:'none'},hover:{fill:'#d32f2f',outline:'none'},pressed:{outline:'none'}}} />
                              ))
                            }
                          </Geographies>
                        </ComposableMap>
                      );
                    })()}
                  </div>
                  <div className="map-legend">
                    {[{label:'201 - 300',color:'#1e3a8a'},{label:'101 - 200',color:'#2563eb'},{label:'51 - 100',color:'#93c5fd'},{label:'1 - 50',color:'#bfdbfe'},{label:'0',color:'#e2e8f0'}].map(leg => (
                      <div className="legend-item" key={leg.label}>
                        <div className="legend-color" style={{backgroundColor:leg.color}} />
                        <span className="legend-text">{leg.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="report-section-card">
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <h3 className="section-title">Day Wise Order Report</h3>
                  <div style={{display:'flex',alignItems:'center',gap:'4px'}}>
                    <div style={{width:8,height:8,backgroundColor:'#1e73be'}} />
                    <span style={{fontSize:'0.66rem',color:'#64748b',fontWeight:800}}>Orders</span>
                  </div>
                </div>
                <div style={{width:'100%',flexGrow:1,height:'140px'}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: '14 May', val: 7 },
                        { name: '15 May', val: 9 },
                        { name: '16 May', val: 8 },
                        { name: '17 May', val: 10 },
                        { name: '18 May', val: 12 },
                        { name: '19 May', val: 18 },
                        { name: '20 May', val: 15 },
                      ]} margin={{top:15,right:5,bottom:15,left:20}}>
                        <CartesianGrid vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:9,fill:'#94a3b8',fontWeight:700}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize:9,fill:'#94a3b8',fontWeight:700}} domain={[0,20]} ticks={[0,5,10,15,20]} />
                        <Bar dataKey="val" radius={[10,10,0,0]} fill="#1e73be" maxBarSize={20}>
                          <LabelList dataKey="val" position="top" style={{fontSize:11,fill:'#1e293b',fontWeight:800}} />
                        </Bar>
                        <Tooltip cursor={{fill:'rgba(0,0,0,0.03)'}} contentStyle={{fontSize:11,borderRadius:6,border:'1px solid #e2e8f0'}} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Reports;
