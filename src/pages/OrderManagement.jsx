import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Select,
  MenuItem,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Badge,
  Avatar,
  InputAdornment,
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Drawer,
  Chip,
  Divider
} from '@mui/material';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';
import PlaceOrder from './PlaceOrder';
import Sidebar from '../components/Sidebar';
import OrderProcessing from './OrderProcessing';
import Reports from './Reports';
import ChallanEntry from './ChallanEntry';
import PartyList from './PartyList';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleIcon from '@mui/icons-material/People';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import SettingsIcon from '@mui/icons-material/Settings';
import AddIcon from '@mui/icons-material/Add';
import DescriptionIcon from '@mui/icons-material/Description';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ClearIcon from '@mui/icons-material/Clear';
import RefreshIcon from '@mui/icons-material/Refresh';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import BlockIcon from '@mui/icons-material/Block';
import HelpIcon from '@mui/icons-material/Help';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import PrintIcon from '@mui/icons-material/Print';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import GetAppIcon from '@mui/icons-material/GetApp';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import prescriptionImg from '../assets/prescription.png';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';


// Sample Dataset representing actual orders
const initialOrders = [
  { id: 'SCDORD001', date: '20 May 2025', time: '10:30 AM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'SHREE MEDICAL STORE', city: 'Patna, Bihar', status: 'Pending', lastUpdated: '20 May 2025, 10:30 AM', deptCategory: 'M, D', totalGroups: 3 },
  { id: 'SCDORD002', date: '19 May 2025', time: '04:15 PM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'JANATA MEDICAL HALL', city: 'Gaya, Bihar', status: 'Approved', lastUpdated: '19 May 2025, 05:00 PM', deptCategory: 'M', totalGroups: 2 },
  { id: 'SCDORD003', date: '19 May 2025', time: '11:05 AM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'NEW LIFE MEDICALS', city: 'Muzaffarpur, Bihar', status: 'Dispatched', lastUpdated: '19 May 2025, 03:20 PM', deptCategory: 'D', totalGroups: 4 },
  { id: 'SCDORD004', date: '18 May 2025', time: '03:40 PM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'MAA DURGA MEDICAL', city: 'Purnia, Bihar', status: 'Cancelled', lastUpdated: '19 May 2025, 09:00 AM', deptCategory: 'M, D', totalGroups: 1 },
  { id: 'SCDORD005', date: '18 May 2025', time: '10:20 AM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'SAI MEDICAL HALL', city: 'Arrah, Bihar', status: 'Pending', lastUpdated: '18 May 2025, 12:30 PM', deptCategory: 'M', totalGroups: 2 },
  { id: 'SCDORD006', date: '17 May 2025', time: '02:15 PM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'ASHIRWAD MEDICALS', city: 'Darbhanga, Bihar', status: 'Approved', lastUpdated: '17 May 2025, 04:00 PM', deptCategory: 'D', totalGroups: 3 },
  { id: 'SCDORD007', date: '16 May 2025', time: '09:45 AM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'GUPTA MEDICAL STORE', city: 'Begusarai, Bihar', status: 'Dispatched', lastUpdated: '16 May 2025, 02:10 PM', deptCategory: 'M, D', totalGroups: 5 },
  { id: 'SCDORD008', date: '15 May 2025', time: '01:10 PM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'APEX MEDICINES', city: 'Gaya, Bihar', status: 'Approved', lastUpdated: '15 May 2025, 03:45 PM', deptCategory: 'M', totalGroups: 2 },
  { id: 'SCDORD009', date: '14 May 2025', time: '10:50 AM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'JAI DURGA MEDICALS', city: 'Bhagalpur, Bihar', status: 'Dispatched', lastUpdated: '14 May 2025, 01:30 PM', deptCategory: 'D', totalGroups: 3 },
  { id: 'SCDORD010', date: '13 May 2025', time: '05:30 PM', mrName: 'MR RAHUL KUMAR', mrCode: 'MR1258', partyName: 'ROYAL PHARMA', city: 'Muzaffarpur, Bihar', status: 'Pending', lastUpdated: '13 May 2025, 05:30 PM', deptCategory: 'M, D', totalGroups: 4 },
];

const OrderManagement = ({ userId, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Derive activeMenu from URL
  const getMenuFromPath = (pathname) => {
    if (pathname.includes('/place-order')) return 'place_order';
    if (pathname.includes('/tracking-orders')) return 'tracking_orders';
    if (pathname.includes('/order-processing')) return 'order_processing';
    if (pathname.includes('/challan-entry')) return 'challan_entry';
    if (pathname.includes('/reports')) {
      if (pathname.includes('/reports/mr-submitted')) return 'reports_mr_submitted';
      if (pathname.includes('/reports/mr-approved')) return 'reports_mr_approved';
      if (pathname.includes('/reports/mr-pending')) return 'reports_mr_pending';
      if (pathname.includes('/reports/mr-delivery')) return 'reports_mr_delivery';
      if (pathname.includes('/reports/mgmt-overview')) return 'reports_mgmt_overview';
      if (pathname.includes('/reports/mgmt-territory')) return 'reports_mgmt_territory';
      if (pathname.includes('/reports/mgmt-mr-wise')) return 'reports_mgmt_mr_wise';
      if (pathname.includes('/reports/mgmt-day-wise')) return 'reports_mgmt_day_wise';
      return 'reports';
    }
    if (pathname.includes('/party-customer')) return 'party_customer';
    return 'order_management';
  };
  const activeMenu = getMenuFromPath(location.pathname);

  const navigateMenu = (tabId) => {
    const pathMap = {
      order_management: '/deo/order-management',
      tracking_orders: '/deo/tracking-orders',
      place_order: '/deo/place-order',
      party_customer: '/deo/party-customer',
      party_list: '/deo/party-customer',
      order_processing: '/deo/order-processing',
      challan_entry: '/deo/challan-entry',
      reports: '/deo/reports',
      reports_mr_submitted: '/deo/reports/mr-submitted',
      reports_mr_approved: '/deo/reports/mr-approved',
      reports_mr_pending: '/deo/reports/mr-pending',
      reports_mr_delivery: '/deo/reports/mr-delivery',
      reports_mgmt_overview: '/deo/reports/mgmt-overview',
      reports_mgmt_territory: '/deo/reports/mgmt-territory',
      reports_mgmt_mr_wise: '/deo/reports/mgmt-mr-wise',
      reports_mgmt_day_wise: '/deo/reports/mgmt-day-wise'
    };
    navigate(pathMap[tabId] || '/deo/order-management');
  };

  const [orders, setOrders] = useState(initialOrders);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Tracking panel state
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingPanelOpen, setTrackingPanelOpen] = useState(false);

  // Shared state for selected customer/party in the place order form
  const [partyDetails, setPartyDetails] = useState({
    name: 'SHREE MEDICAL STORE',
    code: 'P0001',
    address: 'Exhibition Road, Patna, Bihar - 800001',
    area: 'Patna'
  });

  // Search & Filter states (All Orders / Processing)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  // Search & Filter states (Tracking Orders)
  const [trackSearchTerm, setTrackSearchTerm] = useState('');
  const [trackStatus, setTrackStatus] = useState('');
  const [trackFromDate, setTrackFromDate] = useState(null);
  const [trackToDate, setTrackToDate] = useState(null);

  // Table & Page Data
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sidebarWidth = 250; // Match MR sidebar width

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  const formattedDay = currentTime.toLocaleDateString('en-US', { weekday: 'long' });

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedStatus('');
    setFromDate(null);
    setToDate(null);
  };

  const handleClearTrackingFilters = () => {
    setTrackSearchTerm('');
    setTrackStatus('');
    setTrackFromDate(null);
    setTrackToDate(null);
  };

  // Filter Orders logic (All Orders / Processing)
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.mrName && order.mrName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = selectedStatus === '' || order.status === selectedStatus;
    
    let matchesDate = true;
    if (fromDate || toDate) {
      const orderDate = dayjs(order.date);
      if (fromDate && orderDate.isBefore(dayjs(fromDate), 'day')) {
        matchesDate = false;
      }
      if (toDate && orderDate.isAfter(dayjs(toDate), 'day')) {
        matchesDate = false;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  // Filter Orders logic (Tracking Orders)
  const filteredTrackingOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(trackSearchTerm.toLowerCase()) ||
      order.partyName.toLowerCase().includes(trackSearchTerm.toLowerCase()) ||
      (order.mrName && order.mrName.toLowerCase().includes(trackSearchTerm.toLowerCase()));
    
    const matchesStatus = trackStatus === '' || order.status === trackStatus;
    
    let matchesDate = true;
    if (trackFromDate || trackToDate) {
      const orderDate = dayjs(order.date);
      if (trackFromDate && orderDate.isBefore(dayjs(trackFromDate), 'day')) {
        matchesDate = false;
      }
      if (trackToDate && orderDate.isAfter(dayjs(trackToDate), 'day')) {
        matchesDate = false;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusChipStyles = (status) => {
    switch (status) {
      case 'Pending':
        return { bgcolor: '#fff7ed', color: '#ea580c', border: '1px solid #ffedd5' };
      case 'Approved':
        return { bgcolor: '#f0fdf4', color: '#16a34a', border: '1px solid #dcfce7' };
      case 'Dispatched':
        return { bgcolor: '#eff6ff', color: '#2563eb', border: '1px solid #dbeafe' };
      case 'Cancelled':
        return { bgcolor: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0' };
      default:
        return {};
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <AccessTimeIcon sx={{ fontSize: 13, mr: 0.5 }} />;
      case 'Approved':
        return <TaskAltIcon sx={{ fontSize: 13, mr: 0.5 }} />;
      case 'Dispatched':
        return <LocalShippingIcon sx={{ fontSize: 13, mr: 0.5 }} />;
      case 'Cancelled':
        return <BlockIcon sx={{ fontSize: 13, mr: 0.5 }} />;
      default:
        return null;
    }
  };


  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc', width: '100%', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Sidebar — managed by Sidebar.jsx */}
      <Box component="nav" sx={{ width: { md: sidebarWidth }, flexShrink: { md: 0 }, position: 'sticky', top: 0, height: '100vh' }}>
        <Sidebar
          activeTab={activeMenu}
          onMenuClick={(tabId) => {
            if (tabId === 'place_order') {
              navigateMenu('party_customer');
            } else {
              navigateMenu(tabId);
            }
            setTrackingPanelOpen(false);
            setSelectedOrder(null);
          }}
          onLogout={onLogout}
          role="deo"
        />
      </Box>

      {/* Main Content Area */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
        {/* Top Header */}
        <Box sx={{
            bgcolor: 'white',
            borderBottom: '1px solid #e2e8f0',
            px: { xs: 2.5, md: 4 },
            py: 1.8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.01)'
          }}>
            {/* Brand/Mobile menu button */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ display: { md: 'none' }, color: '#475569' }}
              >
                <MenuIcon />
              </IconButton>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5, display: 'flex', alignItems: 'center' }}>
                  SCD <span style={{ color: '#d32f2f', marginLeft: '6px' }}>HomoeoLink</span>
                </Typography>
                <Chip
                  label="DEO Portal"
                  size="small"
                  sx={{ bgcolor: 'rgba(74, 20, 140, 0.08)', color: '#4a148c', fontWeight: 800, fontSize: '0.65rem', height: 20 }}
                />
              </Box>
            </Box>

            {/* Right widgets */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 4 } }}>
              {/* DateTime Widget */}
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 2.5, color: '#475569', fontSize: '0.8rem', fontWeight: 700 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                  <CalendarTodayIcon sx={{ fontSize: 15, color: '#ef4444' }} />
                  <span>{formattedDate}</span>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                  <AccessTimeIcon sx={{ fontSize: 15, color: '#ef4444' }} />
                  <span>{formattedTime}</span>
                </Box>
              </Box>

              {/* Notifications */}
              <IconButton sx={{ bgcolor: '#f1f5f9', p: 1, '&:hover': { bgcolor: '#e2e8f0' } }}>
                <Badge badgeContent={5} color="error" sx={{ '& .MuiBadge-badge': { fontWeight: 700, fontSize: '0.62rem', height: 16, minWidth: 16 } }}>
                  <NotificationsIcon sx={{ fontSize: 20, color: '#475569' }} />
                </Badge>
              </IconButton>

              {/* User Profile */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                <Avatar sx={{ bgcolor: '#4a148c', width: 36, height: 36, fontSize: '0.85rem', fontWeight: 800 }}>
                  {userId?.slice(0, 2).toUpperCase() || 'AD'}
                </Avatar>
                <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', lineHeight: 1.1 }}>
                    {userId || 'admin_deo'}
                  </Typography>
                  <Typography sx={{ fontSize: '0.68rem', fontWeight: 600, color: '#64748b', mt: 0.2 }}>
                    Role: DEO Admin
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

        {/* Content Body */}
        <Box sx={{ flexGrow: 1, p: { xs: 2.5, md: 4 }, overflowY: 'auto', textAlign: 'left' }}>
          
          {activeMenu === 'place_order' ? (
            <PlaceOrder 
              partyDetails={partyDetails}
              setActiveTab={navigateMenu}
              backTab="order_management"
            />
          ) : activeMenu === 'party_customer' ? (
            <PartyList 
              mrName="DEO Admin"
              mrCode="DEO01"
              formattedDate={formattedDate}
              formattedDay={formattedDay}
              onSelectParty={(party, mode) => {
                setPartyDetails({
                  name: party.name,
                  code: party.code,
                  address: party.address,
                  area: party.area
                });
                navigateMenu('place_order');
              }}
            />
          ) : activeMenu === 'order_processing' ? (
            <OrderProcessing 
              selectedOrder={selectedOrder}
              orders={orders}
              setOrders={setOrders}
              onBack={() => navigateMenu('order_management')}
            />
          ) : activeMenu.startsWith('reports') ? (
            <Reports activeSubmenu={activeMenu} onTabChange={navigateMenu} />
          ) : activeMenu === 'challan_entry' ? (
            <ChallanEntry />
          ) : activeMenu === 'tracking_orders' ? (
            /* ── TRACKING ORDERS VIEW ── */
            <Box sx={{ display: 'flex', gap: 0, position: 'relative', minHeight: 0 }}>
              {/* Left: Table area */}
              <Box sx={{ flex: 1, minWidth: 0, transition: 'all 0.3s ease' }}>
                {/* Title row */}
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4.5 }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>
                      Tracking Orders
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
                      Track and monitor the status of all orders
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                    <Button variant="outlined" startIcon={<FileDownloadIcon />}
                      sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>Export</Button>
                    <Button variant="outlined" startIcon={<FilterListIcon />}
                      sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>Filters</Button>
                    <Button variant="contained" startIcon={<AddIcon />}
                      onClick={() => navigateMenu('party_customer')}
                      sx={{ bgcolor: '#d32f2f', color: 'white', fontSize: '0.8rem', fontWeight: 800, borderRadius: 2.5, textTransform: 'none', px: 2.5, boxShadow: 'none', '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' } }}>Place New Order</Button>
                  </Box>
                </Box>

                {/* Stats Cards */}
                <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap', width: '100%', mb: 4 }}>
                  {[
                    { title: 'Total Orders', value: '1,256', color: '#2563eb', icon: <DescriptionIcon />, bg: 'rgba(37,99,235,0.08)' },
                    { title: 'Pending', value: '28', color: '#ea580c', icon: <AccessTimeIcon />, bg: 'rgba(234,88,12,0.08)' },
                    { title: 'Approved', value: '856', color: '#16a34a', icon: <TaskAltIcon />, bg: 'rgba(22,163,74,0.08)' },
                    { title: 'Dispatched', value: '642', color: '#2563eb', icon: <LocalShippingIcon />, bg: 'rgba(37,99,235,0.08)' },
                    { title: 'Cancelled', value: '112', color: '#dc2626', icon: <BlockIcon />, bg: 'rgba(220,38,38,0.08)' },
                  ].map(card => (
                    <Box key={card.title} sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 0px' }, minWidth: '160px' }}>
                      <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 3, boxShadow: 'none', height: '100%' }}>
                        <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box sx={{ width: 40, height: 40, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color, bgcolor: card.bg, flexShrink: 0 }}>{card.icon}</Box>
                          <Box>
                            <Typography sx={{ color: '#64748b', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.3 }}>{card.title}</Typography>
                            <Typography sx={{ fontSize: '1.25rem', fontWeight: 900, color: '#1e293b', lineHeight: 1.2 }}>{card.value}</Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Box>
                  ))}
                </Box>

                {/* Filter row */}
                <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.02)' }}>
                  <CardContent sx={{ p: 0 }}>
                    <Box sx={{ p: 2.5, borderBottom: '1px solid #e2e8f0', display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                      <TextField
                        placeholder="Search by Order ID, Party Name, MR Name..."
                        size="small"
                        value={trackSearchTerm}
                        onChange={(e) => setTrackSearchTerm(e.target.value)}
                        sx={{ minWidth: { xs: '100%', lg: '280px' }, '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem' } }}
                        InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 16, color: '#94a3b8' }} /></InputAdornment> }}
                      />
                      <DatePicker
                        label="From Date"
                        value={trackFromDate}
                        onChange={(val) => setTrackFromDate(val)}
                        slotProps={{
                          textField: {
                            size: 'small',
                            sx: { 
                              '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem', width: '150px' }
                            }
                          }
                        }}
                      />
                      <Typography sx={{ color: '#94a3b8', fontSize: '0.78rem', fontWeight: 600 }}>to</Typography>
                      <DatePicker
                        label="To Date"
                        value={trackToDate}
                        onChange={(val) => setTrackToDate(val)}
                        slotProps={{
                          textField: {
                            size: 'small',
                            sx: { 
                              '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem', width: '150px' }
                            }
                          }
                        }}
                      />
                      <Select 
                        displayEmpty 
                        size="small" 
                        value={trackStatus}
                        onChange={(e) => setTrackStatus(e.target.value)}
                        sx={{ borderRadius: 2.5, fontSize: '0.82rem', minWidth: '140px' }}>
                        <MenuItem value="">Select Status</MenuItem>
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Approved">Approved</MenuItem>
                        <MenuItem value="Dispatched">Dispatched</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                      </Select>
                      <Button 
                        variant="outlined" 
                        onClick={handleClearTrackingFilters}
                        startIcon={<RefreshIcon sx={{ fontSize: 16 }} />}
                        sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, height: 38, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
                      >
                        Clear
                      </Button>
                    </Box>

                    {/* Tracking Table */}
                    <TableContainer component={Paper} elevation={0} sx={{ border: 'none', borderRadius: 0 }}>
                      <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ bgcolor: '#f8fafc' }}>
                          <TableRow>
                            {['Order ID', 'Order Date', 'MR Name', 'Party Name', 'Status', 'Last Updated', 'Action'].map(h => (
                              <TableCell key={h} align={h === 'Action' ? 'center' : 'left'}
                                sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>{h}</TableCell>
                            ))}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {filteredTrackingOrders.map(order => (
                            <TableRow key={order.id} hover
                              sx={{ cursor: 'pointer', '&:last-child td': { border: 0 }, bgcolor: selectedOrder?.id === order.id ? 'rgba(211,47,47,0.03)' : 'transparent' }}
                            >
                              <TableCell sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.8rem' }}>
                                {order.id}
                                <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 500 }}>{order.date.replace('May', '05').replace(' 2025', '')} / {order.time}</Typography>
                              </TableCell>
                              <TableCell>
                                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b' }}>{order.date}</Typography>
                                <Typography sx={{ fontSize: '0.67rem', color: '#94a3b8', fontWeight: 500 }}>{order.time}</Typography>
                              </TableCell>
                              <TableCell>
                                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b' }}>{order.mrName}</Typography>
                                <Typography sx={{ fontSize: '0.67rem', color: '#94a3b8', fontWeight: 500 }}>{order.mrCode}</Typography>
                              </TableCell>
                              <TableCell>
                                <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b' }}>{order.partyName}</Typography>
                                <Typography sx={{ fontSize: '0.67rem', color: '#94a3b8', fontWeight: 500 }}>{order.city}</Typography>
                              </TableCell>
                              <TableCell>
                                <Chip icon={getStatusIcon(order.status)} label={order.status} size="small"
                                  sx={{ ...getStatusChipStyles(order.status), fontWeight: 700, fontSize: '0.7rem', height: 24, borderRadius: '6px', px: 0.5, '& .MuiChip-icon': { color: 'inherit' } }} />
                              </TableCell>
                              <TableCell>
                                <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#475569' }}>{order.lastUpdated}</Typography>
                              </TableCell>
                              <TableCell align="center">
                                <IconButton size="small"
                                  onClick={() => { setSelectedOrder(order); setTrackingPanelOpen(true); }}
                                  sx={{ color: '#64748b', '&:hover': { color: '#d32f2f', bgcolor: 'rgba(211,47,47,0.06)' } }}>
                                  <VisibilityIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>

                    {/* Pagination */}
                    <Box sx={{ p: 2.5, borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>Showing 1 to {filteredTrackingOrders.length} of {orders.length} entries</Typography>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {['<', '1', '2', '3', '...', '12'].map((p, i) => (
                          <Button key={i} size="small" variant={p === '1' ? 'contained' : 'outlined'} disabled={p === '<'}
                            sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, fontSize: '0.75rem', fontWeight: p === '1' ? 800 : 700, textTransform: 'none',
                              ...(p === '1' ? { bgcolor: '#d32f2f', color: 'white', boxShadow: 'none', '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' } } : { borderColor: '#e2e8f0', color: '#64748b', '&:hover': { bgcolor: '#f8fafc' } })
                            }}>{p}</Button>
                        ))}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Box>

              {/* Right: Sliding Order Details Panel */}
              <Box sx={{
                width: trackingPanelOpen ? { xs: '100%', md: '340px' } : 0,
                minWidth: trackingPanelOpen ? { xs: '100%', md: '340px' } : 0,
                overflow: 'hidden',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                ml: trackingPanelOpen ? 2.5 : 0,
                flexShrink: 0,
              }}>
                {selectedOrder && (
                  <Card sx={{
                    border: '1px solid #e2e8f0',
                    borderRadius: 3.5,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}>
                    {/* Panel Header */}
                    <Box sx={{ p: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', bgcolor: '#f8fafc' }}>
                      <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: '#1e293b' }}>Order Details</Typography>
                      <IconButton size="small" onClick={() => { setTrackingPanelOpen(false); setSelectedOrder(null); }}
                        sx={{ color: '#64748b', bgcolor: 'rgba(0,0,0,0.04)', borderRadius: 1.5, '&:hover': { bgcolor: 'rgba(0,0,0,0.08)' } }}>
                        <CloseIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>

                    <Box sx={{ p: 2.5, overflowY: 'auto', flex: 1 }} className="dark-scroll">
                      {/* Order ID + Status */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Order ID</Typography>
                          <Typography sx={{ fontWeight: 900, color: '#d32f2f', fontSize: '0.88rem', mt: 0.3 }}>{selectedOrder.id}</Typography>
                        </Box>
                        <Chip icon={getStatusIcon(selectedOrder.status)} label={selectedOrder.status} size="small"
                          sx={{ ...getStatusChipStyles(selectedOrder.status), fontWeight: 700, fontSize: '0.7rem', height: 24, borderRadius: '6px', px: 0.5, '& .MuiChip-icon': { color: 'inherit' } }} />
                      </Box>

                      <Divider sx={{ mb: 2 }} />

                      {/* Details Grid */}
                      {[
                        { label: 'Order Date', value: `${selectedOrder.date} ${selectedOrder.time}` },
                        { label: 'MR Name', value: selectedOrder.mrName },
                        { label: 'Party Name', value: selectedOrder.partyName },
                        { label: 'Party Address', value: selectedOrder.city },
                        { label: 'Dept. Category', value: selectedOrder.deptCategory },
                        { label: 'Total Groups', value: selectedOrder.totalGroups },
                        { label: 'Last Updated', value: selectedOrder.lastUpdated },
                      ].map(item => (
                        <Box key={item.label} sx={{ mb: 1.8 }}>
                          <Typography sx={{ fontSize: '0.67rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>{item.label}</Typography>
                          <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', mt: 0.3 }}>{item.value}</Typography>
                        </Box>
                      ))}

                      <Divider sx={{ my: 2 }} />

                      {/* Status Timeline */}
                      <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, mb: 1.5 }}>Status Timeline</Typography>
                      {[
                        { step: 'Submitted', desc: 'Order submitted and pending for approval', done: true },
                        { step: 'Approved', desc: '', done: ['Approved', 'Dispatched', 'Delivered'].includes(selectedOrder.status) },
                        { step: 'Dispatched', desc: '', done: ['Dispatched', 'Delivered'].includes(selectedOrder.status) },
                        { step: 'Delivered', desc: '', done: selectedOrder.status === 'Delivered' },
                      ].map((step, idx) => (
                        <Box key={step.step} sx={{ display: 'flex', gap: 1.5, mb: 1.2 }}>
                          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                            {step.done
                              ? <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#16a34a' }} />
                              : <RadioButtonUncheckedIcon sx={{ fontSize: 18, color: '#cbd5e1' }} />}
                            {idx < 3 && <Box sx={{ width: 2, height: 20, bgcolor: step.done ? '#16a34a' : '#e2e8f0', mt: 0.3 }} />}
                          </Box>
                          <Box sx={{ pb: 0.5 }}>
                            <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: step.done ? '#1e293b' : '#94a3b8' }}>{step.step}</Typography>
                            {step.desc && <Typography sx={{ fontSize: '0.67rem', color: '#94a3b8', fontWeight: 500, mt: 0.2 }}>{step.desc}</Typography>}
                          </Box>
                        </Box>
                      ))}

                      <Divider sx={{ my: 2 }} />

                      <Button fullWidth variant="outlined"
                        sx={{ borderColor: '#d32f2f', color: '#d32f2f', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', fontSize: '0.82rem', '&:hover': { bgcolor: '#fff8f8', borderColor: '#b71c1c' } }}>
                        View Full Order
                      </Button>
                    </Box>
                  </Card>
                )}
              </Box>
            </Box>
          ) : (
            <>
              {/* Section A: Title + Action Buttons Row */}
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4.5 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>
                    Order Management
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
                    View, track and manage all orders submitted by Medical Representatives
                  </Typography>
                </Box>

                {/* Action buttons — right side of heading */}
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Button
                    variant="outlined"
                    startIcon={<FileDownloadIcon />}
                    sx={{
                      borderColor: '#cbd5e1',
                      color: '#475569',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      borderRadius: 2.5,
                      textTransform: 'none',
                      px: 2,
                      '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' }
                    }}
                  >
                    Export
                  </Button>

                  <Button
                    variant="outlined"
                    startIcon={<FilterListIcon />}
                    sx={{
                      borderColor: '#cbd5e1',
                      color: '#475569',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      borderRadius: 2.5,
                      textTransform: 'none',
                      px: 2,
                      '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' }
                    }}
                  >
                    Filters
                  </Button>

                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => navigateMenu('party_customer')}
                    sx={{
                      bgcolor: '#d32f2f',
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      borderRadius: 2.5,
                      textTransform: 'none',
                      px: 2.5,
                      boxShadow: 'none',
                      '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' }
                    }}
                  >
                    Place New Order
                  </Button>
                </Box>
              </Box>

              {/* Section B: Stats Summary Cards (Stretched perfectly full width) */}
              <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap', width: '100%', mb: 4.5 }}>
                {[
                  { title: 'Total Orders', value: '1,256', sub: 'All Time', color: '#2563eb', icon: <DescriptionIcon />, bg: 'rgba(37, 99, 235, 0.08)' },
                  { title: 'Pending Approval', value: '28', sub: 'Awaiting Approval', color: '#ea580c', icon: <AccessTimeIcon />, bg: 'rgba(234, 88, 12, 0.08)' },
                  { title: 'Approved Orders', value: '856', sub: 'This Month', color: '#16a34a', icon: <TaskAltIcon />, bg: 'rgba(22, 163, 74, 0.08)' },
                  { title: 'Dispatched Orders', value: '642', sub: 'This Month', color: '#2563eb', icon: <LocalShippingIcon />, bg: 'rgba(37, 99, 235, 0.08)' },
                  { title: 'Cancelled Orders', value: '112', sub: 'This Month', color: '#dc2626', icon: <BlockIcon />, bg: 'rgba(220, 38, 38, 0.08)' }
                ].map(card => (
                  <Box key={card.title} sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 0px' }, minWidth: '180px' }}>
                    <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 3.5, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)', height: '100%' }}>
                      <CardContent sx={{ p: 2.2, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: card.color,
                          bgcolor: card.bg,
                          flexShrink: 0
                        }}>
                          {card.icon}
                        </Box>
                        <Box>
                          <Typography sx={{ color: '#64748b', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.3, whiteSpace: 'nowrap' }}>
                            {card.title}
                          </Typography>
                          <Typography sx={{ fontSize: '1.35rem', fontWeight: 900, color: '#1e293b', mt: 0.2, lineHeight: 1.2 }}>
                            {card.value}
                          </Typography>
                          <Typography sx={{ color: '#94a3b8', fontSize: '0.62rem', fontWeight: 600, mt: 0.4, whiteSpace: 'nowrap' }}>
                            {card.sub}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Box>
                ))}
              </Box>

              {/* Section C: Filters & Controls Table Card */}
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.02)' }}>
                <CardContent sx={{ p: 0 }}>
                  
                  {/* Filter controls row */}
                  <Box sx={{
                    p: 3,
                    borderBottom: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: { xs: 'column', lg: 'row' },
                    gap: 2.5,
                    alignItems: { xs: 'stretch', lg: 'center' }
                  }}>
                    {/* Search field */}
                    <TextField
                      placeholder="Search by Order No., Party Name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      size="small"
                      sx={{
                        minWidth: { xs: '100%', lg: '300px' },
                        '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem' }
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ fontSize: 16, color: '#94a3b8' }} />
                          </InputAdornment>
                        ),
                      }}
                    />

                     {/* Date Fields */}
                     <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                       <DatePicker
                         label="From Date"
                         value={fromDate}
                         onChange={(val) => setFromDate(val)}
                         slotProps={{
                           textField: {
                             size: 'small',
                             sx: { 
                               '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem', width: '150px' }
                             }
                           }
                         }}
                       />
                       <Typography sx={{ color: '#94a3b8', fontSize: '0.78rem', fontWeight: 600 }}>to</Typography>
                       <DatePicker
                         label="To Date"
                         value={toDate}
                         onChange={(val) => setToDate(val)}
                         slotProps={{
                           textField: {
                             size: 'small',
                             sx: { 
                               '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem', width: '150px' }
                             }
                           }
                         }}
                       />
                     </Box>

                    {/* Status select */}
                    <Select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      displayEmpty
                      size="small"
                      sx={{
                        borderRadius: 2.5,
                        fontSize: '0.82rem',
                        minWidth: '150px',
                        textAlign: 'left'
                      }}
                    >
                      <MenuItem value="">Select Status</MenuItem>
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Approved">Approved</MenuItem>
                      <MenuItem value="Dispatched">Dispatched</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>

                    {/* Clear Button */}
                    <Button
                      variant="outlined"
                      startIcon={<RefreshIcon sx={{ fontSize: 16 }} />}
                      onClick={handleClearFilters}
                      sx={{
                        borderColor: '#cbd5e1',
                        color: '#475569',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        borderRadius: 2.5,
                        textTransform: 'none',
                        px: 2,
                        height: 38,
                        '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' }
                      }}
                    >
                      Clear
                    </Button>
                  </Box>

                  {/* Orders Table */}
                  <TableContainer component={Paper} elevation={0} sx={{ border: 'none', borderRadius: 0 }}>
                    <Table sx={{ minWidth: 700 }}>
                      <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                          <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Order No.</TableCell>
                          <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Order Date</TableCell>
                          <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>MR Name</TableCell>
                          <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Party Name</TableCell>
                          <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Status</TableCell>
                          <TableCell align="center" sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredOrders.map((order) => (
                          <TableRow key={order.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                            <TableCell sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.82rem' }}>
                              {order.id}
                            </TableCell>
                            <TableCell>
                              <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b' }}>
                                {order.date}
                              </Typography>
                              <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600, mt: 0.3 }}>
                                {order.time}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ color: '#64748b', fontWeight: 700, fontSize: '0.8rem', letterSpacing: 1.5 }}>
                              {order.mrName}
                            </TableCell>
                            <TableCell>
                              <Typography sx={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b' }}>
                                {order.partyName}
                              </Typography>
                              <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600, mt: 0.3 }}>
                                {order.city}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                icon={getStatusIcon(order.status)}
                                label={order.status}
                                size="small"
                                sx={{
                                  ...getStatusChipStyles(order.status),
                                  fontWeight: 700,
                                  fontSize: '0.7rem',
                                  height: 24,
                                  borderRadius: '6px',
                                  px: 0.5,
                                  '& .MuiChip-icon': { color: 'inherit' }
                                }}
                              />
                            </TableCell>
                            <TableCell align="center">
                              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                                <IconButton 
                                  size="small" 
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    setTrackingPanelOpen(true);
                                    navigateMenu('tracking_orders');
                                  }}
                                  sx={{ color: '#64748b', '&:hover': { color: '#0f172a', bgcolor: '#f1f5f9' } }}
                                >
                                  <VisibilityIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                                <IconButton 
                                  size="small" 
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    navigateMenu('order_processing');
                                  }}
                                  sx={{ color: '#64748b', '&:hover': { color: '#0f172a', bgcolor: '#f1f5f9' } }}
                                >
                                  <EditIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                                <IconButton size="small" sx={{ color: '#64748b', '&:hover': { color: '#0f172a', bgcolor: '#f1f5f9' } }}>
                                  <MoreVertIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {/* Table Pagination row */}
                  <Box sx={{
                    p: 3,
                    borderTop: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 2
                  }}>
                    <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
                      Showing 1 to {filteredOrders.length} of {orders.length} entries
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Button variant="outlined" disabled size="small" sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'none' }}>&lt;</Button>
                        <Button variant="contained" size="small" sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, bgcolor: '#d32f2f', color: 'white', fontSize: '0.75rem', fontWeight: 800, textTransform: 'none', boxShadow: 'none', '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' } }}>1</Button>
                        <Button variant="outlined" size="small" sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc', borderColor: '#cbd5e1' } }}>2</Button>
                        <Button variant="outlined" size="small" sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc', borderColor: '#cbd5e1' } }}>3</Button>
                        <Typography sx={{ color: '#94a3b8', alignSelf: 'center', px: 0.5, fontWeight: 700 }}>...</Typography>
                        <Button variant="outlined" size="small" sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc', borderColor: '#cbd5e1' } }}>126</Button>
                        <Button variant="outlined" size="small" sx={{ minWidth: 32, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc', borderColor: '#cbd5e1' } }}>&gt;</Button>
                      </Box>

                      <Select
                        value={10}
                        size="small"
                        sx={{
                          borderRadius: 1.5,
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          height: 32,
                          minWidth: '90px'
                        }}
                      >
                        <MenuItem value={10}>10 / page</MenuItem>
                        <MenuItem value={25}>25 / page</MenuItem>
                        <MenuItem value={50}>50 / page</MenuItem>
                      </Select>
                    </Box>
                  </Box>

                </CardContent>
              </Card>
            </>
          )}
        </Box>

        {/* Footer Strip */}
        <Box sx={{
            bgcolor: '#d32f2f',
            color: 'white',
            px: { xs: 2.5, md: 4 },
            py: 2,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: { xs: 'center', md: 'space-between' },
            alignItems: 'center',
            boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
            textAlign: 'center',
            mt: 'auto'
          }}>
            <Typography variant="caption" sx={{ fontSize: '0.72rem', opacity: 0.95, fontWeight: 600 }}>
              © 2025 Dr. S.C. Deb Homoeo Research Laboratory (Pvt) Ltd. All Rights Reserved.
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.75rem', letterSpacing: 0.5 }}>
              Quality | Trust | Care
            </Typography>
          </Box>

      </Box>

    </Box>
    </LocalizationProvider>
  );
};

export default OrderManagement;
