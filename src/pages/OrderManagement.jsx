import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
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
  Menu,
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
  Divider,
  Pagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress
} from '@mui/material';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';
import PlaceOrder from './PlaceOrder';
import Sidebar from '../components/Sidebar';
import OrderProcessing from './OrderProcessing';
import Reports from './Reports';
import ChallanEntry from './ChallanEntry';
import ChallanList from './ChallanList';
import PartyList from './PartyList';
import AddParty from './AddParty';
import UserList from './UserList';
import AddUser from './AddUser';
import MrList from './MrList';
import AddMr from './AddMr';
import MyProfile from './MyProfile';
import Settings from './Settings';
import AdminPayments from './AdminPayments';
import Payments from './Payments';
import ChallanReport from './ChallanReport';
import DispatchReport from './DispatchReport';
import PaymentReport from './PaymentReport';
import DispatchSection from './DispatchSection';
import MyDispatchedDetails from './MyDispatchedDetails';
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


const OrderManagement = ({ userId, userName, userPhotoUrl, userRole, paymentManagementAccess, orderManagementAccess, dbId, onLogout, onProfileSaved, showToast }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Derive activeMenu from URL
  const getMenuFromPath = (pathname) => {
    if (pathname.includes('/place-order')) return 'place_order';
    if (pathname.includes('/tracking-orders')) return 'tracking_orders';
    if (pathname.includes('/order-processing')) return 'order_processing';
    if (pathname.includes('/challan-list')) return 'challan_list';
    if (pathname.includes('/challan-entry')) return 'challan_entry';
    if (pathname.includes('/challan-report')) return 'challan_report';
    if (pathname.includes('/dispatch-report')) return 'dispatch_report';
    if (pathname.includes('/reports')) {
      if (pathname.includes('/reports/payment-report')) return 'reports_payment';
      if (pathname.includes('/reports/mr-submitted')) return 'reports_mr_submitted';
      if (pathname.includes('/reports/mr-approved')) return 'reports_mr_approved';
      if (pathname.includes('/reports/mr-pending')) return 'reports_mr_pending';
      if (pathname.includes('/reports/mr-dispatched')) return 'reports_mr_dispatched';
      if (pathname.includes('/reports/mr-delivery')) return 'reports_mr_delivery';
      if (pathname.includes('/reports/mr-cancelled')) return 'reports_mr_cancelled';
      if (pathname.includes('/reports/mgmt-overview')) return 'reports_mgmt_overview';
      if (pathname.includes('/reports/mgmt-territory')) return 'reports_mgmt_territory';
      if (pathname.includes('/reports/mgmt-mr-wise')) return 'reports_mgmt_mr_wise';
      if (pathname.includes('/reports/mgmt-day-wise')) return 'reports_mgmt_day_wise';
      return 'reports';
    }
    if (pathname.includes('/party-customer')) return 'party_customer';
    if (pathname.includes('/add-party')) return 'add_party';
    if (pathname.includes('/user-list')) return 'user_list';
    if (pathname.includes('/add-user')) return 'add_user';
    if (pathname.includes('/mr-list')) return 'mr_list';
    if (pathname.includes('/add-mr')) return 'add_mr';
    if (pathname.includes('/my-profile')) return 'my_profile';
    if (pathname.includes('/settings')) return 'settings';
    if (pathname.includes('/payment-management')) return 'payment_management';
    if (pathname.includes('/create-payment')) return 'create_payment';
    if (pathname.includes('/select-mr-for-payment')) return 'select_mr_for_payment';
    if (pathname.includes('/select-party-for-payment')) return 'select_party_for_payment';
    if (pathname.includes('/select-mr-for-order')) return 'select_mr_for_order';
    if (pathname.includes('/select-party-for-order')) return 'select_party_for_order';
    if (pathname.includes('/my-dispatched-details')) return 'my_dispatched_details';
    return 'order_management';
  };
  const activeMenu = getMenuFromPath(location.pathname);

  const navigateMenu = (tabId) => {
    setMrSearchQuery('');
    const pathMap = {
      order_management: '/deo/order-management',
      tracking_orders: '/deo/tracking-orders',
      place_order: '/deo/place-order',
      party_customer: '/deo/party-customer',
      party_list: '/deo/party-customer',
      add_party: '/deo/add-party',
      user_list: '/deo/user-list',
      add_user: '/deo/add-user',
      mr_list: '/deo/mr-list',
      add_mr: '/deo/add-mr',
      order_processing: '/deo/order-processing',
      challan_list: '/deo/challan-list',
      challan_entry: '/deo/challan-entry',
      challan_report: '/deo/challan-report',
      dispatch_report: '/deo/dispatch-report',
      reports: '/deo/reports',
      reports_mr_submitted: '/deo/reports/mr-submitted',
      reports_mr_approved: '/deo/reports/mr-approved',
      reports_mr_pending: '/deo/reports/mr-pending',
      reports_mr_dispatched: '/deo/reports/mr-dispatched',
      reports_mr_delivery: '/deo/reports/mr-delivery',
      reports_mr_cancelled: '/deo/reports/mr-cancelled',
      reports_mgmt_overview: '/deo/reports/mgmt-overview',
      reports_mgmt_territory: '/deo/reports/mgmt-territory',
      reports_mgmt_mr_wise: '/deo/reports/mgmt-mr-wise',
      reports_mgmt_day_wise: '/deo/reports/mgmt-day-wise',
      reports_payment: '/deo/reports/payment-report',
      settings: '/deo/settings',
      my_profile: '/deo/my-profile',
      payment_management: '/deo/payment-management',
      create_payment: '/deo/create-payment',
      select_mr_for_payment: '/deo/select-mr-for-payment',
      select_party_for_payment: '/deo/select-party-for-payment',
      select_mr_for_order: '/deo/select-mr-for-order',
      select_party_for_order: '/deo/select-party-for-order',
      dispatch_section: '/deo/order-management',
      my_dispatched_details: '/deo/my-dispatched-details'
    };
    navigate(pathMap[tabId] || '/deo/order-management');
  };

  // Helper to format order number for display: show only base ID if generated, else show blank
  const formatOrderNoForDisplay = (order) => {
    if (!order) return '';
    if (order.orderNo) {
      return order.orderNo.includes('/') ? order.orderNo.split('/')[0] : order.orderNo;
    }
    return '';
  };

  const [orders, setOrders] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [statusCounts, setStatusCounts] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    dispatchedLab: 0,
    dispatchedCompany: 0,
    cancelled: 0
  });
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dispatchSectionOrder, setDispatchSectionOrder] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [headerPhotoUrl, setHeaderPhotoUrl] = useState(userPhotoUrl || '');

  // Older sessions do not contain photoUrl. Load it from the profile so the
  // header avatar is correct immediately after a refresh as well.
  useEffect(() => {
    setHeaderPhotoUrl(userPhotoUrl || '');

    const profileId = dbId || userId;
    if (!profileId) return;

    fetch(`${API_BASE_URL}/api/users/${profileId}`)
      .then(response => response.ok ? response.json() : null)
      .then(profile => {
        if (profile?.photoUrl) setHeaderPhotoUrl(profile.photoUrl);
      })
      .catch(error => console.error('Error loading header profile photo:', error));
  }, [dbId, userId, userPhotoUrl]);

  const [challans, setChallans] = useState([]);
  const [editingChallan, setEditingChallan] = useState(null);
  const [editingParty, setEditingParty] = useState(null);

  const [parties, setParties] = useState([]);

  const fetchParties = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/parties`);
      if (response.ok) {
        const data = await response.json();
        const parsed = data.map(party => ({
          ...party,
          attachments: typeof party.attachments === 'string' ? JSON.parse(party.attachments) : (party.attachments || [])
        }));
        setParties(parsed);
      }
    } catch (error) {
      console.error('Error fetching parties from backend:', error);
    }
  };

  const handleDeleteParty = async (party) => {
    if (userRole !== 'master_admin') {
      if (showToast) showToast('Unauthorized: Only Master Admin can delete parties.', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/parties/${party.id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        await fetchParties();
        if (showToast) showToast('Party deleted successfully!', 'success');
      } else {
        const err = await response.json();
        if (showToast) showToast(err.message || 'Failed to delete party', 'error');
      }
    } catch (error) {
      console.error('Error deleting party:', error);
      if (showToast) showToast('Error connecting to backend server', 'error');
    }
  };

  useEffect(() => {
    fetchParties();
  }, []);

  // Search & Filter states (All Orders / Processing)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMR, setSelectedMR] = useState('');
  const [selectedParty, setSelectedParty] = useState('');
  const [mrSearchQuery, setMrSearchQuery] = useState('');
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  // Search & Filter states (Tracking Orders)
  const [trackSearchTerm, setTrackSearchTerm] = useState('');
  const [trackStatus, setTrackStatus] = useState('');
  const [trackFromDate, setTrackFromDate] = useState(null);
  const [trackToDate, setTrackToDate] = useState(null);

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [trackPage, setTrackPage] = useState(1);
  const [trackRowsPerPage, setTrackRowsPerPage] = useState(10);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedStatus, selectedCategory, selectedMR, selectedParty, fromDate, toDate]);

  useEffect(() => {
    setTrackPage(1);
  }, [trackSearchTerm, trackStatus, trackFromDate, trackToDate]);

  // ── Fetch Orders from backend ──────────────────────────────────────────────
  const fetchOrders = async (overridePage, overrideLimit) => {
    setOrdersLoading(true);
    try {
      const isTracking = activeMenu === 'tracking_orders';
      const pageToFetch = overridePage ?? (isTracking ? trackPage : currentPage);
      const limitToFetch = overrideLimit ?? (isTracking ? trackRowsPerPage : rowsPerPage);

      const params = new URLSearchParams();
      params.append('page', pageToFetch);
      params.append('limit', limitToFetch);

      if (isTracking) {
        params.append('sort', 'latest');
        if (trackSearchTerm) params.append('search', trackSearchTerm);
        if (trackStatus) params.append('status', trackStatus);
        if (trackFromDate) params.append('fromDate', dayjs(trackFromDate).format('YYYY-MM-DD'));
        if (trackToDate) params.append('toDate', dayjs(trackToDate).format('YYYY-MM-DD'));
      } else {
        if (searchTerm) params.append('search', searchTerm);
        if (selectedStatus) params.append('status', selectedStatus);
        if (selectedMR) params.append('mrName', selectedMR);
        if (selectedMrCode) params.append('mrCode', selectedMrCode);
        if (selectedParty) params.append('partyName', selectedParty);
        if (fromDate) params.append('fromDate', dayjs(fromDate).format('YYYY-MM-DD'));
        if (toDate) params.append('toDate', dayjs(toDate).format('YYYY-MM-DD'));
      }

      const response = await fetch(`${API_BASE_URL}/api/orders?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data.orders)) {
          setOrders(data.orders);
          setTotalOrders(data.totalOrders ?? data.orders.length);
          if (data.statusCounts) {
            setStatusCounts(data.statusCounts);
          }
        } else if (Array.isArray(data)) {
          setOrders(data);
          setTotalOrders(data.length);
        }
      }
    } catch (error) {
      console.error('Error fetching orders from backend:', error);
    } finally {
      setOrdersLoading(false);
    }
  };

  const fetchChallans = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/challans`);
      if (response.ok) {
        const data = await response.json();
        setChallans(data);
      }
    } catch (error) {
      console.error('Error fetching challans from backend:', error);
    }
  };

  useEffect(() => {
    if (['order_management', 'order_processing', 'tracking_orders'].includes(activeMenu)) {
      fetchOrders();
    }
    if (['challan_list', 'challan_entry'].includes(activeMenu)) {
      fetchChallans();
    }
  }, [
    activeMenu,
    currentPage, rowsPerPage, searchTerm, selectedStatus, selectedMR, selectedParty, fromDate, toDate,
    trackPage, trackRowsPerPage, trackSearchTerm, trackStatus, trackFromDate, trackToDate
  ]);

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`);
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error fetching users from backend:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const [editingUser, setEditingUser] = useState(null);

  const [mrs, setMrs] = useState([]);
  const [editingMr, setEditingMr] = useState(null);

  const fetchMrs = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/mrs`);
      if (response.ok) {
        const data = await response.json();
        const mapped = data.map(m => ({
          ...m,
          name: m.user?.name || '',
          username: m.user?.username || '',
          email: m.user?.email || '',
          phone: m.user?.phone || '',
          status: m.user?.status || 'Active',
          photo: m.user?.photoUrl || '',
          password: m.user?.password || '',
          idType: m.idProofType,
          idNumber: m.idProofNumber
        }));
        setMrs(mapped);
      }
    } catch (error) {
      console.error('Error fetching MRs from backend:', error);
    }
  };

  useEffect(() => {
    fetchMrs();
  }, []);

  // Tracking panel state
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingPanelOpen, setTrackingPanelOpen] = useState(false);
  const [showGroupsPopup, setShowGroupsPopup] = useState(false);

  const generateNextMrCode = (existingMrs) => {
    let maxNum = 0;
    if (existingMrs && existingMrs.length > 0) {
      existingMrs.forEach(mr => {
        if (mr.code && mr.code.toUpperCase().startsWith('MR')) {
          const numPart = mr.code.toUpperCase().replace('MR', '');
          const num = parseInt(numPart, 10);
          if (!isNaN(num) && num > maxNum) {
            maxNum = num;
          }
        }
      });
    }
    const nextNum = maxNum + 1;
    return 'MR' + String(nextNum).padStart(3, '0');
  };

  // Shared state for selected customer/party in the place order form
  const [partyDetails, setPartyDetails] = useState(null);

  // Selected MR when admin places order on behalf of an MR
  const [selectedMrForOrder, setSelectedMrForOrder] = useState(null);

  // Selected MR when payment_management role creates a payment
  const [selectedMrForPayment, setSelectedMrForPayment] = useState(null);

  // Action Menu state for order list 3-dots
  const [orderMenuAnchorEl, setOrderMenuAnchorEl] = useState(null);
  const [selectedOrderForAction, setSelectedOrderForAction] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({ open: false, title: '', message: '', onConfirm: null });

  const handleOrderActionClick = (event, order) => {
    setOrderMenuAnchorEl(event.currentTarget);
    setSelectedOrderForAction(order);
  };

  const handleOrderActionClose = () => {
    setOrderMenuAnchorEl(null);
    setSelectedOrderForAction(null);
  };

  const handleDeleteOrder = (order) => {
    if (userRole !== 'master_admin') {
      if (showToast) showToast('Unauthorized: Only Master Admin can delete orders.', 'error');
      return;
    }

    setConfirmDialog({
      open: true,
      title: 'Delete Sales Order',
      message: `Are you sure you want to delete order ${order.id || order.orderNo}? This action cannot be undone.`,
      onConfirm: async () => {
        try {
          const orderIdParam = order.dbId || order.id;
          const response = await fetch(`${API_BASE_URL}/api/orders/${orderIdParam}`, {
            method: 'DELETE'
          });
          if (response.ok) {
            if (showToast) showToast('Order deleted successfully!', 'success');
            await fetchOrders(); // refresh the orders table
          } else {
            const err = await response.json();
            if (showToast) showToast(err.message || 'Failed to delete order', 'error');
          }
        } catch (error) {
          console.error('Error deleting order:', error);
          if (showToast) showToast('Error connecting to backend server', 'error');
        }
      }
    });
  };





  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const sidebarWidth = sidebarCollapsed ? 70 : 250; // Match MR sidebar width

  const handlePlaceNewOrder = () => {
    if (userRole === 'master_admin' || userRole === 'admin' || userRole === 'order_processing' || userRole === 'deo' || userRole === 'digital_user') {
      setSelectedMrForOrder(null);
      navigateMenu('select_mr_for_order');
    } else {
      navigateMenu('party_customer');
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Redirect payment_management role away from order_management (they have no access to it)
  useEffect(() => {
    if (userRole === 'payment_management' && activeMenu === 'order_management') {
      navigate('/deo/payment-management', { replace: true });
    }
    if (activeMenu === 'my_profile' && userRole !== 'master_admin') {
      navigate('/deo/order-management', { replace: true });
    }
  }, [userRole, activeMenu, navigate]);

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
    setSelectedCategory('');
    setSelectedMR('');
    setSelectedParty('');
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
  const uniqueMRs = [...new Set([
    ...mrs.map(m => m.name).filter(Boolean),
    ...orders.map(o => o.mrName).filter(Boolean)
  ])].sort();

  const selectedMrRecord = mrs.find(m => m.name === selectedMR);
  const selectedMrCode = selectedMrRecord?.code || '';

  const uniqueParties = [...new Set([
    ...parties
      .filter(p => {
        if (!selectedMR) return true;
        const pMrName = (p.mrName || '').toLowerCase();
        const pMrCode = (p.mrCode || '').toLowerCase();
        const selName = selectedMR.toLowerCase();
        const selCode = selectedMrCode.toLowerCase();
        return (
          pMrName.includes(selName) ||
          (pMrCode && selCode && pMrCode === selCode)
        );
      })
      .map(p => p.name)
      .filter(Boolean),
    ...orders
      .filter(o => {
        if (!selectedMR) return true;
        const oMrName = (o.mrName || '').toLowerCase();
        const selName = selectedMR.toLowerCase();
        const selCode = selectedMrCode.toLowerCase();
        return (
          oMrName.includes(selName) ||
          (o.mrCode && selCode && String(o.mrCode).toLowerCase() === selCode)
        );
      })
      .map(o => o.partyName)
      .filter(Boolean)
  ])].sort();

  const getGroupsList = (order) => {
    let groups = order?.groups;
    if (groups && typeof groups === 'string') {
      try { groups = JSON.parse(groups); } catch (e) { groups = null; }
    }
    if (!Array.isArray(groups)) groups = [];
    return groups;
  };

  const getDispatchCategory = (order) => {
    if (!order) return '—';
    const st = (order.status || '').trim();
    if (st !== 'Dispatched from Company') {
      return '—';
    }

    let sendDetails = order.sendThroughDetails;
    if (sendDetails && typeof sendDetails === 'string') {
      try { sendDetails = JSON.parse(sendDetails); } catch (e) { sendDetails = {}; }
    }
    sendDetails = sendDetails || {};

    if (sendDetails.finalDispatched === true) {
      return 'Final Dispatch';
    }
    if (sendDetails.finalDispatched === false) {
      return 'Part Dispatch';
    }

    const groups = getGroupsList(order);
    if (groups.length > 0) {
      const dispatchedGroups = groups.filter(g => g && (g.dispatched === true || g.selected === true));
      if (dispatchedGroups.length > 0) {
        if (dispatchedGroups.length === groups.length) {
          return 'Final Dispatch';
        }
        return 'Part Dispatch';
      }
    }

    return 'Part Dispatch';
  };

  const getOrderSerial = (order) => {
    const base = (order.orderNo || order.id || '');
    const firstPart = String(base).includes('/') ? String(base).split('/')[0] : String(base);
    const num = parseInt(firstPart.replace(/SCDORD/gi, ''), 10);
    return isNaN(num) ? 0 : num;
  };

  const getOrderTimestamp = (order) => {
    const dt = `${order.date || ''} ${order.time || ''}`.trim();
    const parsed = new Date(dt);
    return isNaN(parsed.getTime()) ? 0 : parsed.getTime();
  };

  const filteredOrders = orders.filter(order => {
    const q = (searchTerm || '').toLowerCase().trim();

    const invoicesList = Array.isArray(order.invoices) ? order.invoices : [];
    const hasInvoiceMatch = invoicesList.some(inv => inv && inv.invoiceNo && String(inv.invoiceNo).toLowerCase().includes(q));

    let groupsList = order.groups;
    if (typeof groupsList === 'string') {
      try { groupsList = JSON.parse(groupsList); } catch { groupsList = []; }
    }
    const hasGroupInvoiceMatch = Array.isArray(groupsList) && groupsList.some(g => g && g.invoiceNo && String(g.invoiceNo).toLowerCase().includes(q));

    const matchesSearch = !q ||
      (order.id && String(order.id).toLowerCase().includes(q)) ||
      (order.orderNo && String(order.orderNo).toLowerCase().includes(q)) ||
      (order.invoiceNo && String(order.invoiceNo).toLowerCase().includes(q)) ||
      hasInvoiceMatch ||
      hasGroupInvoiceMatch ||
      (order.partyName && String(order.partyName).toLowerCase().includes(q)) ||
      (order.mrName && String(order.mrName).toLowerCase().includes(q));
    
    const matchesStatus = selectedStatus === '' || order.status === selectedStatus;
    const matchesCategory = selectedCategory === '' || getDispatchCategory(order) === selectedCategory;
    const matchesMR = !selectedMR || 
      (order.mrName || '').toLowerCase().includes(selectedMR.toLowerCase()) ||
      (order.mrCode && selectedMrCode && String(order.mrCode).toLowerCase() === selectedMrCode.toLowerCase());
    const matchesParty = selectedParty === '' || order.partyName === selectedParty;
    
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
    
    return matchesSearch && matchesStatus && matchesCategory && matchesMR && matchesParty && matchesDate;
  }).sort((a, b) => {
    const aPending = String(a.status || '').toLowerCase() === 'pending';
    const bPending = String(b.status || '').toLowerCase() === 'pending';
    if (aPending !== bPending) return aPending ? 1 : -1;
    if (aPending && bPending) {
      return getOrderTimestamp(b) - getOrderTimestamp(a);
    }
    return getOrderSerial(b) - getOrderSerial(a);
  });

  // Filter Orders logic (Tracking Orders)
  const filteredTrackingOrders = orders.filter(order => {
    const q = (trackSearchTerm || '').toLowerCase().trim();
    const matchesSearch = !q ||
      (order.id && String(order.id).toLowerCase().includes(q)) ||
      (order.orderNo && String(order.orderNo).toLowerCase().includes(q)) ||
      (order.partyName && String(order.partyName).toLowerCase().includes(q)) ||
      (order.mrName && String(order.mrName).toLowerCase().includes(q));
    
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
  }).sort((a, b) => {
    const timeA = getOrderTimestamp(a) || (a.dbId || 0);
    const timeB = getOrderTimestamp(b) || (b.dbId || 0);
    if (timeA !== timeB) {
      return timeB - timeA;
    }
    return getOrderSerial(b) - getOrderSerial(a);
  });

  const getOrderAllAttachments = (o) => {
    if (!o) return [];
    const list = [];

    const isValidOrderAttachment = (val) => {
      if (!val) return false;
      if (typeof val === 'string') {
        const s = val.trim();
        if (s.length < 5) return false;
        const lower = s.toLowerCase();
        if (lower === 'attached order photo' || lower === 'attached order document' || lower === 'null' || lower === 'undefined') return false;
        return true;
      }
      if (typeof val === 'object' && val !== null) {
        if (val.type === 'GST' || val.type === 'GIST' || val.isDispatchDoc) return false;
        const url = val.dataUrl || val.url || val.file;
        if (url && typeof url === 'string') {
          const lower = url.trim().toLowerCase();
          if (lower.length >= 5 && lower !== 'attached order photo' && lower !== 'attached order document' && lower !== 'null' && lower !== 'undefined') {
            return true;
          }
        }
        if (val.name && typeof val.name === 'string' && val.name.trim().length > 0) return true;
      }
      return false;
    };

    const photos = (Array.isArray(o.photos) && o.photos.length > 0 
      ? o.photos 
      : (o.photoUrl ? [o.photoUrl] : [])).filter(isValidOrderAttachment);

    const rawDocs = Array.isArray(o.documents) ? o.documents : (typeof o.documents === 'string' ? (JSON.parse(o.documents) || []) : []);
    const docs = rawDocs.filter(isValidOrderAttachment);

    const pdfPhotosCount = photos.filter(p => typeof p === 'string' && (p.startsWith('data:application/pdf') || p.toLowerCase().includes('.pdf') || p.startsWith('data:octet-stream'))).length;
    const imgPhotosCount = photos.length - pdfPhotosCount;

    let pdfIdx = 0;
    let imgIdx = 0;

    photos.forEach((p, idx) => {
      const isPdf = typeof p === 'string' && (p.startsWith('data:application/pdf') || p.toLowerCase().includes('.pdf') || p.startsWith('data:octet-stream'));
      const orderIdStr = o.dbId || o.id;
      const url = (typeof p === 'string' && (p.startsWith('http://') || p.startsWith('https://'))) ? p : `${API_BASE_URL}/api/orders/${orderIdStr}/photo?index=${idx}`;
      
      let label = '';
      if (isPdf) {
        pdfIdx++;
        label = pdfPhotosCount > 1 ? `View PDF ${pdfIdx}` : `View PDF`;
      } else {
        imgIdx++;
        label = imgPhotosCount > 1 ? `View Photo ${imgIdx}` : `View Photo`;
      }
      list.push({ url, label });
    });

    const pdfDocsCount = docs.filter(d => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url || '') : (d || '');
      const dName = typeof d === 'object' && d !== null ? (d.name || '') : '';
      return (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || dName.toLowerCase().endsWith('.pdf');
    }).length;
    const otherDocsCount = docs.length - pdfDocsCount;

    let docPdfIdx = 0;
    let docOtherIdx = 0;

    docs.forEach((d, idx) => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url) : d;
      const customName = typeof d === 'object' && d !== null && d.name ? d.name.trim() : null;
      const isPdf = (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || (customName && customName.toLowerCase().endsWith('.pdf'));
      
      let label = '';
      if (customName) {
        label = customName.toLowerCase().startsWith('view') ? customName : `View ${customName}`;
      } else if (isPdf) {
        docPdfIdx++;
        label = pdfDocsCount > 1 ? `View PDF ${docPdfIdx}` : `View PDF`;
      } else {
        docOtherIdx++;
        label = otherDocsCount > 1 ? `View Document ${docOtherIdx}` : `View Document`;
      }

      const orderIdStr = o.dbId || o.id;
      const url = (dUrl && typeof dUrl === 'string' && (dUrl.startsWith('http://') || dUrl.startsWith('https://'))) ? dUrl : `${API_BASE_URL}/api/orders/${orderIdStr}/document?index=${idx}`;
      list.push({ url, label });
    });

    return list;
  };

  const fetchFullMatchingOrders = async (isTracking = false) => {
    try {
      const params = new URLSearchParams();
      if (isTracking) {
        if (trackSearchTerm) params.append('search', trackSearchTerm);
        if (trackStatus) params.append('status', trackStatus);
        if (trackFromDate) params.append('fromDate', dayjs(trackFromDate).format('YYYY-MM-DD'));
        if (trackToDate) params.append('toDate', dayjs(trackToDate).format('YYYY-MM-DD'));
      } else {
        if (searchTerm) params.append('search', searchTerm);
        if (selectedStatus) params.append('status', selectedStatus);
        if (selectedMR) params.append('mrName', selectedMR);
        if (selectedMrCode) params.append('mrCode', selectedMrCode);
        if (selectedParty) params.append('partyName', selectedParty);
        if (fromDate) params.append('fromDate', dayjs(fromDate).format('YYYY-MM-DD'));
        if (toDate) params.append('toDate', dayjs(toDate).format('YYYY-MM-DD'));
      }

      const response = await fetch(`${API_BASE_URL}/api/orders?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        return Array.isArray(data) ? data : (data.orders || []);
      }
    } catch (error) {
      console.error('Error fetching full orders for export:', error);
    }
    return orders;
  };

  const handleExportOrdersExcelAsync = async (isTracking = false) => {
    if (showToast) showToast('Preparing full Excel report...', 'info');
    const targetOrders = await fetchFullMatchingOrders(isTracking);
    handleExportOrdersExcel(targetOrders);
  };

  const handleExportOrdersPDFAsync = async (isTracking = false) => {
    if (showToast) showToast('Preparing full PDF report...', 'info');
    const targetOrders = await fetchFullMatchingOrders(isTracking);
    handleExportOrdersPDF(targetOrders);
  };

  const handleExportOrdersExcel = (targetOrders) => {
    if (!targetOrders || targetOrders.length === 0) {
      if (showToast) showToast('No order data available to export.', 'info');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllItems = 0;

    const parseJSON = (val) => {
      if (!val) return [];
      if (Array.isArray(val)) return val;
      try {
        return JSON.parse(val);
      } catch {
        return [];
      }
    };

    targetOrders.forEach((o) => {
      const itemsList = parseJSON(o.items);
      const groupsList = parseJSON(o.groups);
      const isPending = String(o.status || '').toLowerCase() === 'pending';

      const totalOrderItems = itemsList.length;
      
      let totalOrderQty = 0;
      if (!isPending && groupsList.length > 0) {
        totalOrderQty = groupsList.reduce((s, g) => s + (parseInt(g.count) || 0), 0);
      } else {
        totalOrderQty = itemsList.reduce((s, i) => s + (i.qty || i.quantity || 0), 0);
      }
      
      totalAllItems += totalOrderItems;
      totalAllQty += totalOrderQty;

      // Order Meta Row
      rowsHtml += `
        <tr style="height: 28px;">
          <td colspan="2" style="background-color: #e2e8f0; font-weight: bold; border: 1px solid #cbd5e1; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">ORDER NO: ${formatOrderNoForDisplay(o)}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Date: ${o.date} ${o.time || ''}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Status: ${o.status || 'Pending'}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Party Name: ${o.partyName}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Sales Rep: ${o.mrName || '--'}</td>
        </tr>
      `;

      const allAttachments = getOrderAllAttachments(o);

      if (allAttachments.length > 0) {
        let linksHtml = '';
        allAttachments.forEach((att) => {
          linksHtml += `
            <a href="${att.url}" target="_blank" style="color: #0d47a1; font-weight: bold; font-family: 'Segoe UI', Arial, sans-serif; text-decoration: underline; font-size: 9.5pt; margin-right: 15px;">${att.label}</a>
          `;
        });

        rowsHtml += `
          <tr style="height: 30px;">
            <td colspan="2" style="background-color: #f8fafc; border: 1px solid #cbd5e1; font-weight: bold; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px; vertical-align: middle;">Attachment Link:</td>
            <td colspan="8" style="background-color: #ffffff; border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: middle;">
              ${linksHtml}
            </td>
          </tr>
        `;
      }

      /*
      // Item Headers
      rowsHtml += `
        <tr style="height: 26px; background-color: #0d47a1; color: #ffffff; font-weight: bold; text-align: left;">
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Sl.</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Category</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Item Name</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Packing Size</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: center;">Qty</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Remarks</th>
        </tr>
      `;

      // Add items
      itemsList.forEach((item, idx) => {
        rowsHtml += `
          <tr style="height: 24px; background-color: #ffffff;">
            <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-family: 'Segoe UI', Arial, sans-serif;">${idx + 1}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 700; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${item.category || "--"}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 800; color: #0f172a; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${item.item || item.name || "--"}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif;">${item.packingSize || item.packing || "--"}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-weight: bold; color: #d32f2f; font-family: 'Segoe UI', Arial, sans-serif;">${item.qty || item.quantity || 0}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; color: #64748b; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">${item.remarks || "--"}</td>
          </tr>
        `;
      });
      */

      // Group packaging list (only if not pending)
      if (!isPending && groupsList.length > 0) {
        rowsHtml += `
          <tr style="height: 26px; background-color: #16a34a; color: #ffffff; font-weight: bold; text-align: left;">
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Sl.</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Group Name</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Packing Size</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: center;">Qty</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">Remarks</th>
          </tr>
        `;

        groupsList.forEach((grp, gIdx) => {
          const gName = grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : grp.name;
          rowsHtml += `
            <tr style="height: 24px; background-color: #ffffff;">
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-family: 'Segoe UI', Arial, sans-serif;">${gIdx + 1}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 700; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${gName}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 800; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${grp.size || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-weight: bold; color: #d32f2f; font-family: 'Segoe UI', Arial, sans-serif;">${grp.count || 0}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; color: #64748b; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">${grp.remarks || "--"}</td>
            </tr>
          `;
        });
      }

      // Order Summary Row
      rowsHtml += `
        <tr style="height: 26px; background-color: #f8fafc; font-weight: bold;">
          <td style="border: 1px solid #cbd5e1; padding: 5px; color: #0f172a; font-family: 'Segoe UI', Arial, sans-serif;">SUMMARY:</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">Total Items in Order: ${totalOrderItems}</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; text-align: center; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;" colspan="5">Total Order Quantity: ${totalOrderQty}</td>
        </tr>
        <tr style="height: 15px;"><td colspan="10" style="border: none;"></td></tr>
      `;
    });

    // Grand Totals Banner
    const grandTotalsHtml = `
      <tr style="height: 28px; background-color: #ecfdf5; font-weight: bold;">
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">GRAND TOTALS:</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Total Orders: ${targetOrders.length}</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Total Items: ${totalAllItems}</td>
        <td style="border: 2px solid #10b981; padding: 6px; text-align: center; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Grand Total Quantity: ${totalAllQty}</td>
      </tr>
    `;

    const htmlTemplate = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>Sales Orders Report</x:Name>
                <x:WorksheetOptions>
                  <x:DisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
          table { border-collapse: collapse; font-family: 'Segoe UI', Calibri, Arial, sans-serif; }
          th, td { font-size: 10pt; vertical-align: middle; }
        </style>
      </head>
      <body>
        <table>
          <!-- Main Title Banner -->
          <tr style="height: 45px;">
            <td colspan="10" style="font-size: 16pt; font-weight: 800; text-align: center; color: #0d47a1; border: none; font-family: 'Segoe UI', Arial, sans-serif;">
              DR S C DEB HOMOEO LABORATORY PVT. LTD. - SALES ORDERS LOG REPORT
            </td>
          </tr>
          <tr style="height: 20px;">
            <td colspan="10" style="font-size: 9.5pt; text-align: center; color: #64748b; border: none; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif;">
              Report Generated On: ${new Date().toLocaleString('en-GB')}
            </td>
          </tr>
          <tr style="height: 20px;"><td colspan="10" style="border: none;"></td></tr>
          
          ${rowsHtml}
          ${grandTotalsHtml}
        </table>
      </body>
      </html>
    `;

    // Download file
    const blob = new Blob([htmlTemplate], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Sales_Orders_Report_${new Date().toISOString().split('T')[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    if (showToast) showToast('Excel sheet exported successfully!', 'success');
  };

  const handleExportOrdersPDF = (targetOrders) => {
    if (!targetOrders || targetOrders.length === 0) {
      if (showToast) showToast('No order data available to export.', 'info');
      return;
    }

    const runExport = () => {
      const element = document.createElement('div');

      let rowsHtml = '';
      let totalAllQty = 0;
      let totalAllItems = 0;

      const parseJSON = (val) => {
        if (!val) return [];
        if (Array.isArray(val)) return val;
        try { return JSON.parse(val); } catch { return []; }
      };

      targetOrders.forEach((o, idx) => {
        const itemsList = parseJSON(o.items);
        const groupsList = parseJSON(o.groups);
        const isPending = String(o.status || '').toLowerCase() === 'pending';

        const totalOrderItems = itemsList.length;
        let totalOrderQty = 0;
        if (!isPending && groupsList.length > 0) {
          totalOrderQty = groupsList.reduce((s, g) => s + (parseInt(g.count) || 0), 0);
        } else {
          totalOrderQty = itemsList.reduce((s, i) => s + (i.qty || i.quantity || 0), 0);
        }
        totalAllItems += totalOrderItems;
        totalAllQty += totalOrderQty;

        const orderPhotos = Array.isArray(o.photos) && o.photos.length > 0
          ? o.photos : (o.photoUrl ? [o.photoUrl] : []);

        // Main order row
        rowsHtml += `
          <tbody style="page-break-inside: avoid;">
            <tr style="background-color: #f8fafc;">
              <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; text-align: center; font-weight: bold; width: 40px;">${idx + 1}</td>
              <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: bold; color: #1e293b;">${formatOrderNoForDisplay(o)}</td>
              <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.date} ${o.time || ''}</td>
              <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: bold;">${o.partyName || '--'}</td>
              <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: bold; text-transform: uppercase;">${o.status || 'Pending'}</td>
              <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.mrName || '--'}</td>
            </tr>
            <tr>
              <td colspan="6" style="border: 1px solid #cbd5e1; padding: 10px 15px 14px 40px; background-color: #fcfcfc;">
        `;

        const allAttachments = getOrderAllAttachments(o);

        // Attachments
        if (allAttachments.length > 0) {
          let linksHtml = '';
          allAttachments.forEach((att) => {
            linksHtml += `<a href="${att.url}" target="_blank" style="color: #1e293b; font-weight: bold; text-decoration: underline; font-size: 8pt; margin-right: 12px;">${att.label}</a>`;
          });
          rowsHtml += `<div style="margin-bottom: 8px; font-size: 8pt;"><span style="font-weight: 700; color: #475569; text-transform: uppercase;">Attachments: </span>${linksHtml}</div>`;
        }

        /*
        // Items sub-table
        if (itemsList.length > 0) {
          rowsHtml += `
            <div style="margin-bottom: 8px;">
              <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Items List:</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
                <thead>
                  <tr style="background-color: #f1f5f9; border-bottom: 1px solid #cbd5e1;">
                    <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Category</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Item Name</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsList.map((item, iIdx) => `
                    <tr style="border-bottom: 1px dashed #e2e8f0;">
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${iIdx + 1}</td>
                      <td style="padding: 4px 6px; font-weight: 600; color: #475569; border: 1px solid #e2e8f0;">${item.category || '--'}</td>
                      <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${item.item || item.name || '--'}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.packingSize || item.packing || '--'}</td>
                      <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${item.qty || item.quantity || 0}</td>
                      <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${item.remarks || '--'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;
        }
        */

        // Groups sub-table
        if (!isPending && groupsList.length > 0) {
          rowsHtml += `
            <div>
              <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin: 6px 0 4px 0;">Group Packaging:</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
                <thead>
                  <tr style="background-color: #f1f5f9; border-bottom: 1px solid #cbd5e1;">
                    <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Group Name</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing Size</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  ${groupsList.map((grp, gIdx) => {
                    const gName = grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : (grp.name || '--');
                    return `
                      <tr style="border-bottom: 1px dashed #e2e8f0;">
                        <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${gIdx + 1}</td>
                        <td style="padding: 4px 6px; font-weight: 700; border: 1px solid #e2e8f0;">${gName}</td>
                        <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${grp.size || '--'}</td>
                        <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${grp.count || 0}</td>
                        <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${grp.remarks || '--'}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `;
        }

        rowsHtml += `
              </td>
            </tr>
          </tbody>
        `;
      });

      element.innerHTML = `
        <div style="width: 720px; font-family: 'Segoe UI', Calibri, Arial, sans-serif; color: #1e293b; padding: 10px; box-sizing: border-box;">
          <div style="display: flex; align-items: flex-start; gap: 15px; margin-bottom: 20px;">
            <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="DR. S.C. DEB Logo" style="height: 48px; width: auto;" />
            <div>
              <div style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.</div>
              <div style="font-size: 9.5px; color: #444444; margin: 0; font-weight: 500; line-height: 1.4;">59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.</div>
            </div>
          </div>

          <div style="font-size: 13pt; font-weight: 800; text-align: center; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px;">Sales Orders Log Report</div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr>
                <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; text-align: center; width: 40px; letter-spacing: 0.3px;">Sl.</th>
                <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; letter-spacing: 0.3px;">Order ID</th>
                <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; letter-spacing: 0.3px;">Order Date</th>
                <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; letter-spacing: 0.3px;">Party Name</th>
                <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; letter-spacing: 0.3px;">Status</th>
                <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; letter-spacing: 0.3px;">Sales Representative</th>
              </tr>
            </thead>
            ${rowsHtml}
          </table>

          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Orders: ${targetOrders.length}</td>
              <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Items: ${totalAllItems}</td>
              <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc; text-align: right;">Grand Total Quantity: ${totalAllQty}</td>
            </tr>
          </table>

          <table style="width: 100%; margin-top: 60px; border: none;">
            <tr>
              <td style="text-align: right; padding-right: 40px; font-size: 9.5pt; font-weight: bold; color: #475569;">
                <div style="width: 170px; border-bottom: 1.5px solid #94a3b8; margin: 0 0 8px auto;"></div>
                Signature &amp; Stamp
              </td>
            </tr>
          </table>
        </div>
      `;

      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Sales_Orders_Report_${new Date().toISOString().split('T')[0]}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      window.html2pdf().set(opt).from(element).save();
    };

    if (window.html2pdf) {
      runExport();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.onload = runExport;
      document.body.appendChild(script);
    }
  };


  const getStatusChipStyles = (status) => {
    switch (status) {
      case 'Pending':
        return { bgcolor: '#fff7ed', color: '#ea580c', border: '1px solid #ffedd5' };
      case 'Approved':
        return { bgcolor: '#f0fdf4', color: '#16a34a', border: '1px solid #dcfce7' };
      case 'Dispatched from Lab':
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
      case 'Dispatched from Lab':
        return <LocalShippingIcon sx={{ fontSize: 13, mr: 0.5 }} />;
      case 'Cancelled':
        return <BlockIcon sx={{ fontSize: 13, mr: 0.5 }} />;
      default:
        return null;
    }
  };


  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box className="print-main-wrapper" sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc', width: '100%', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Sidebar — managed by Sidebar.jsx */}
      <Box component="nav" sx={{ width: { md: sidebarWidth }, transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)', flexShrink: { md: 0 }, position: 'sticky', top: 0, height: '100vh' }}>
        <Sidebar
          collapsed={sidebarCollapsed}
          onExpand={() => setSidebarCollapsed(false)}
          activeTab={activeMenu}
          paymentManagementAccess={paymentManagementAccess}
          orderManagementAccess={orderManagementAccess}
          onMenuClick={(tabId) => {
            setEditingChallan(null);
            sessionStorage.removeItem('editingChallan');
            sessionStorage.removeItem('editingChallanId');
            if (tabId === 'place_order') {
              // Admin/master_admin: first pick MR, then party
              if (userRole === 'master_admin' || userRole === 'admin') {
                setSelectedMrForOrder(null);
                navigateMenu('select_mr_for_order');
              } else {
                navigateMenu('party_customer');
              }
            } else if (tabId === 'create_payment') {
              // Both Admin, Master Admin and Payment Management select MR first
              setSelectedMrForPayment(null);
              navigateMenu('select_mr_for_payment');
            } else {
              navigateMenu(tabId);
            }
            setTrackingPanelOpen(false);
            setSelectedOrder(null);
          }}
          onLogout={onLogout}
          role={userRole || 'deo'}
          orderCount={totalOrders}
        />
      </Box>

      {/* Main Content Area */}
      <Box className="print-content-area" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
        {/* Top Header */}
        <Box sx={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            bgcolor: 'white',
            borderBottom: '1px solid #e2e8f0',
            px: { xs: 2.5, md: 4 },
            py: 1.8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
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

              {/* Desktop Sidebar Toggle hamburger */}
              <IconButton
                color="inherit"
                edge="start"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                sx={{ display: { xs: 'none', md: 'inline-flex' }, color: '#475569', mr: 0.5 }}
              >
                <MenuIcon />
              </IconButton>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5, display: 'flex', alignItems: 'center' }}>
                  SCD <span style={{ color: '#d32f2f', marginLeft: '6px' }}>HomoeoLink</span>
                </Typography>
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


              {/* User Profile */}
              <Box 
                onClick={() => {
                  if (userRole === 'master_admin') {
                    navigateMenu('my_profile');
                  }
                }}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1.2,
                  cursor: userRole === 'master_admin' ? 'pointer' : 'default',
                  padding: '4px 8px',
                  borderRadius: '8px',
                  transition: 'background-color 0.2s',
                  '&:hover': {
                    backgroundColor: userRole === 'master_admin' ? 'rgba(0,0,0,0.04)' : 'transparent'
                  }
                }}
                title={userRole === 'master_admin' ? 'Click to manage my profile' : ''}
              >
                <Avatar src={headerPhotoUrl || undefined} alt={`${userName || userId || 'User'} profile photo`} sx={{ bgcolor: '#4a148c', width: 36, height: 36, fontSize: '0.85rem', fontWeight: 800 }}>
                  {(userName || userId)?.slice(0, 2).toUpperCase() || 'AD'}
                </Avatar>
                <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', lineHeight: 1.1 }}>
                    {userName || userId || 'admin_deo'}
                  </Typography>
                   <Typography sx={{ fontSize: '0.68rem', fontWeight: 600, color: '#64748b', mt: 0.2 }}>
                    Role: {userRole === 'master_admin' ? 'Master Admin' : 
                           userRole === 'admin' ? 'Admin' : 
                           userRole === 'order_processing' ? 'Order Processing' : 
                           userRole === 'payment_management' ? 'Payment Management' : 
                           userRole === 'digital_user' ? 'Digital User' : 
                           userRole === 'deo' ? 'Admin' : 
                           userRole === 'order' ? 'Order Processing' : 
                           userRole || 'DEO Admin'}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

        {/* Content Body */}
        <Box className="print-content-body" sx={{ flexGrow: 1, p: { xs: 2.5, md: 4 }, overflowY: 'auto', textAlign: 'left' }}>
          
          {activeMenu === 'place_order' ? (
            !partyDetails ? (
              // No party selected (e.g. after page refresh) — send back to party/MR selector
              (() => {
                const isAdminRole = userRole === 'master_admin' || userRole === 'admin' || userRole === 'order_processing' || userRole === 'deo' || userRole === 'digital_user';
                if (isAdminRole) {
                  navigateMenu('select_mr_for_order');
                } else {
                  navigateMenu('party_customer');
                }
                return null;
              })()
            ) : (
              <PlaceOrder 
                partyDetails={partyDetails}
                setActiveTab={navigateMenu}
                backTab="order_management"
                mrName={selectedMrForOrder ? selectedMrForOrder.name : (userName || userId)}
                mrCode={selectedMrForOrder ? selectedMrForOrder.code : 'ADMIN01'}
              />
            )
          ) : activeMenu === 'party_customer' ? (
            <PartyList 
              parties={parties}
              mrs={mrs}
              fetchParties={fetchParties}
              mrName={userName || userId}
              userRole={userRole === 'master_admin' ? 'Master Admin' : userRole === 'admin' ? 'Admin' : userRole === 'deo' ? 'Admin' : userRole}
              mrCode="ADMIN01"
              formattedDate={formattedDate}
              formattedDay={formattedDay}
              isAdmin={userRole === 'master_admin' || userRole === 'admin'}
              isMasterAdmin={userRole === 'master_admin'}
              onAddPartyClick={() => {
                setEditingParty(null);
                navigateMenu('add_party');
              }}
              onEditPartyClick={(party) => {
                setEditingParty(party);
                navigateMenu('add_party');
              }}
              onDeletePartyClick={handleDeleteParty}
              onSelectParty={(party, mode) => {
                setPartyDetails({
                  id: party.id,
                  name: party.name,
                  code: party.code,
                  address: party.address,
                  area: party.area
                });
                // Payment Management role goes to create_payment; others go to place_order
                navigateMenu(userRole === 'payment_management' ? 'create_payment' : 'place_order');
              }}
            />
          ) : activeMenu === 'select_mr_for_order' ? (
            /* ── MR PICKER for admin placing order ── */
            <Box>
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
                  <Box sx={{ width: 4, height: 28, bgcolor: '#d32f2f', borderRadius: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>Select Medical Representative</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#64748b', ml: 3.5, fontWeight: 500 }}>Choose an MR to place the order on their behalf</Typography>
              </Box>
              {mrs.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 10 }}>
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No MRs found. Please add MRs first.</Typography>
                </Box>
              ) : (
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ mb: 4, ml: 3.5, maxWidth: 400 }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Search MR by name, code, mobile, username..."
                      value={mrSearchQuery}
                      onChange={(e) => setMrSearchQuery(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
                          </InputAdornment>
                        ),
                        endAdornment: mrSearchQuery && (
                          <InputAdornment position="end">
                            <IconButton size="small" onClick={() => setMrSearchQuery('')}>
                              <ClearIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'white',
                          border: '1.5px solid #e2e8f0',
                          '& fieldset': { border: 'none' },
                          '&:hover fieldset': { border: 'none' },
                          '&.Mui-focused fieldset': { border: 'none' },
                          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                          transition: 'all 0.2s',
                          '&.Mui-focused': {
                            borderColor: '#d32f2f',
                            boxShadow: '0 4px 12px rgba(211,47,47,0.08)'
                          }
                        }
                      }}
                    />
                  </Box>

                  {(() => {
                    const filtered = mrs
                      .filter(mr => mr.status === 'active' || mr.status === 'Active' || !mr.status)
                      .filter(mr => {
                        if (!mrSearchQuery) return true;
                        const q = mrSearchQuery.toLowerCase();
                        const name = (mr.name || '').toLowerCase();
                        const phone = (mr.phone || mr.mobile || '').toLowerCase();
                        const code = (mr.code || mr.mrCode || '').toLowerCase();
                        const username = (mr.username || '').toLowerCase();
                        return name.includes(q) || phone.includes(q) || code.includes(q) || username.includes(q);
                      });

                    if (filtered.length === 0) {
                      return (
                        <Box sx={{ width: '100%', textAlign: 'center', py: 10 }}>
                          <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No Medical Representatives match your search.</Typography>
                        </Box>
                      );
                    }

                    return (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, width: '100%' }}>
                        {filtered.map(mr => (
                          <Box
                            key={mr.id || mr.code}
                            onClick={() => {
                              setSelectedMrForOrder({ name: mr.name, code: mr.code || mr.mrCode, id: mr.id });
                              navigateMenu('select_party_for_order');
                            }}
                            sx={{
                              width: { xs: '100%', sm: 'calc(50% - 10px)', md: 'calc(33.33% - 14px)' },
                              bgcolor: 'white', border: '2px solid #e2e8f0', borderRadius: 3.5,
                              p: 3, cursor: 'pointer', transition: 'all 0.2s',
                              '&:hover': { borderColor: '#d32f2f', boxShadow: '0 6px 20px rgba(211,47,47,0.12)', transform: 'translateY(-2px)' }
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              {mr.photo ? (
                                <Box 
                                  component="img"
                                  src={mr.photo}
                                  alt={mr.name}
                                  sx={{
                                    width: 48, height: 48, borderRadius: '50%', 
                                    border: '2px solid #fecaca', objectFit: 'cover', flexShrink: 0
                                  }}
                                />
                              ) : (
                                <Box sx={{
                                  width: 48, height: 48, borderRadius: '50%', bgcolor: '#fff5f5',
                                  border: '2px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontSize: '1.1rem', fontWeight: 900, color: '#d32f2f', flexShrink: 0
                                }}>
                                  {(mr.name || '').slice(0, 2).toUpperCase()}
                                </Box>
                              )}
                              <Box sx={{ minWidth: 0 }}>
                                <Typography sx={{ fontWeight: 800, color: '#1e293b', fontSize: '0.95rem', mb: 0.2 }}>{mr.name}</Typography>
                                <Typography sx={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{mr.code || mr.mrCode}</Typography>
                                {mr.territory && <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', mt: 0.2 }}>{mr.territory}</Typography>}
                              </Box>
                              <Box sx={{ ml: 'auto', color: '#d32f2f', opacity: 0.6 }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                              </Box>
                            </Box>
                          </Box>
                        ))}
                      </Box>
                    );
                  })()}
                </Box>
              )}
            </Box>
          ) : activeMenu === 'select_party_for_order' ? (
            /* ── PARTY PICKER after MR is selected ── */
            <Box>
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                  <Box
                    onClick={() => { setSelectedMrForOrder(null); navigateMenu('select_mr_for_order'); }}
                    sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#64748b', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, '&:hover': { color: '#d32f2f' } }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
                    Back to MR List
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                  <Box sx={{ width: 4, height: 28, bgcolor: '#d32f2f', borderRadius: 2 }} />
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>Select Party</Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.3 }}>Placing order on behalf of <strong style={{ color: '#d32f2f' }}>{selectedMrForOrder?.name}</strong></Typography>
                  </Box>
                </Box>
              </Box>
              <PartyList
                parties={parties}
                mrName={selectedMrForOrder?.name || (userName || userId)}
                userRole="Order"
                mrCode={selectedMrForOrder?.code || 'ADMIN01'}
                formattedDate={formattedDate}
                formattedDay={formattedDay}
                isAdmin={false}
                isMasterAdmin={false}
                onAddPartyClick={() => {}}
                onEditPartyClick={() => {}}
                onDeletePartyClick={() => {}}
                onSelectParty={(party) => {
                  setPartyDetails({
                    id: party.id,
                    name: party.name,
                    code: party.code,
                    address: party.address,
                    area: party.area
                  });
                  navigateMenu('place_order');
                }}
              />
            </Box>
          ) : activeMenu === 'add_party' ? (
            <AddParty 
              editingParty={editingParty}
              mrs={mrs}
              onSave={async (savedParty) => {
                try {
                  const url = editingParty 
                    ? `${API_BASE_URL}/api/parties/${savedParty.id}`
                    : `${API_BASE_URL}/api/parties`;
                  const method = editingParty ? 'PUT' : 'POST';
                  
                  const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(savedParty)
                  });

                  if (response.ok) {
                    await fetchParties();
                    showToast(editingParty ? 'Party updated successfully!' : 'Party registered successfully!', 'success');
                  } else {
                    const err = await response.json();
                    showToast(err.message || 'Failed to save party', 'error');
                  }
                } catch (error) {
                  console.error('Error saving party:', error);
                  showToast('Error connecting to backend server', 'error');
                }
                setEditingParty(null);
                navigateMenu('party_customer');
              }}
              onCancel={() => {
                setEditingParty(null);
                navigateMenu('party_customer');
              }}
            />
          ) : activeMenu === 'mr_list' ? (
            <MrList 
              mrs={mrs}
              mrName={userName || userId}
              userRole={userRole === 'master_admin' ? 'Master Admin' : userRole === 'admin' ? 'Admin' : userRole === 'deo' ? 'Admin' : userRole}
              mrCode="ADMIN01"
              formattedDate={formattedDate}
              formattedDay={formattedDay}
              onAddMrClick={() => {
                setEditingMr(null);
                navigateMenu('add_mr');
              }}
              onEditMrClick={(mr) => {
                setEditingMr(mr);
                navigateMenu('add_mr');
              }}
              onDeleteMrClick={(mr) => {
                if (userRole !== 'master_admin') {
                  if (showToast) showToast('Unauthorized: Only Master Admin can delete MR profiles.', 'error');
                  return;
                }
                setConfirmDialog({
                  open: true,
                  title: 'Delete MR Profile',
                  message: `Are you sure you want to delete MR profile ${mr.name} (${mr.code})? This action cannot be undone and will delete their login credentials.`,
                  onConfirm: async () => {
                    try {
                      const response = await fetch(`${API_BASE_URL}/api/mrs/${mr.id}`, {
                        method: 'DELETE'
                      });
                      if (response.ok) {
                        await fetchMrs();
                        if (showToast) showToast('MR profile deleted successfully!', 'success');
                      } else {
                        const err = await response.json();
                        if (showToast) showToast(err.message || 'Failed to delete MR profile.', 'error');
                      }
                    } catch (error) {
                      if (showToast) showToast('Error connecting to backend server', 'error');
                    }
                  }
                });
              }}
              onToggleStatus={async (mrId) => {
                try {
                  const response = await fetch(`${API_BASE_URL}/api/mrs/${mrId}/toggle-status`, {
                    method: 'PATCH'
                  });
                  if (response.ok) {
                    await fetchMrs();
                    if (showToast) {
                      showToast('MR status updated successfully!', 'success');
                    }
                  } else {
                    alert('Failed to toggle MR status');
                  }
                } catch (error) {
                  alert('Error connecting to backend server');
                }
              }}
            />
          ) : activeMenu === 'add_mr' ? (
            <AddMr 
              editingMr={editingMr}
              nextMrCode={generateNextMrCode(mrs)}
              onSave={async (savedMr) => {
                try {
                  const url = editingMr 
                    ? `${API_BASE_URL}/api/mrs/${editingMr.id}` 
                    : `${API_BASE_URL}/api/mrs`;
                  const method = editingMr ? 'PUT' : 'POST';
                  
                  const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(savedMr)
                  });
                  
                  if (response.ok) {
                    await fetchMrs();
                    setEditingMr(null);
                    navigateMenu('mr_list');
                    if (showToast) {
                      showToast(editingMr ? 'MR updated successfully!' : 'MR created successfully!', 'success');
                    }
                  } else {
                    const errData = await response.json();
                    alert(errData.message || 'Failed to save MR profile');
                  }
                } catch (error) {
                  alert('Error connecting to backend server');
                }
              }}
              onCancel={() => {
                setEditingMr(null);
                navigateMenu('mr_list');
              }}
            />
          ) : activeMenu === 'user_list' || activeMenu === 'user_management' ? (
            <UserList 
              users={users.filter(u => u.role && u.role.toLowerCase() !== 'mr')}
              mrName={userName || userId}
              userRole={userRole === 'master_admin' ? 'Master Admin' : userRole === 'admin' ? 'Admin' : userRole === 'deo' ? 'Admin' : userRole}
              mrCode="ADMIN01"
              formattedDate={formattedDate}
              formattedDay={formattedDay}
              onAddUserClick={() => {
                setEditingUser(null);
                navigateMenu('add_user');
              }}
              onEditUserClick={(user) => {
                setEditingUser(user);
                navigateMenu('add_user');
              }}
              onDeleteUserClick={(user) => {
                if (userRole !== 'master_admin') {
                  if (showToast) showToast('Unauthorized: Only Master Admin can delete user accounts.', 'error');
                  return;
                }
                setConfirmDialog({
                  open: true,
                  title: 'Delete User Account',
                  message: `Are you sure you want to delete user account ${user.name} (${user.username || user.email})? This action cannot be undone.`,
                  onConfirm: async () => {
                    try {
                      const response = await fetch(`${API_BASE_URL}/api/users/${user.id}`, {
                        method: 'DELETE'
                      });
                      if (response.ok) {
                        await fetchUsers();
                        if (showToast) showToast('User account deleted successfully!', 'success');
                      } else {
                        const err = await response.json();
                        if (showToast) showToast(err.message || 'Failed to delete user account.', 'error');
                      }
                    } catch (error) {
                      if (showToast) showToast('Error connecting to backend server', 'error');
                    }
                  }
                });
              }}
              onToggleStatus={async (userId) => {
                try {
                  const response = await fetch(`${API_BASE_URL}/api/users/${userId}/toggle-status`, {
                    method: 'PATCH'
                  });
                  if (response.ok) {
                    await fetchUsers();
                    if (showToast) {
                      showToast('User status updated successfully!', 'success');
                    }
                  } else {
                    alert('Failed to toggle status');
                  }
                } catch (error) {
                  alert('Error connecting to backend server');
                }
              }}
            />
          ) : activeMenu === 'add_user' ? (
            <AddUser 
              editingUser={editingUser}
              currentUserRole={userRole}
              onSave={async (savedUser) => {
                try {
                  const roleMapping = {
                    'Admin': 'admin',
                    'Order Processing': 'order_processing',
                    'Payment Management': 'payment_management',
                    'Digital User': 'digital_user'
                  };
                  const payload = {
                    ...savedUser,
                    role: roleMapping[savedUser.role] || savedUser.role
                  };

                  const url = editingUser 
                    ? `${API_BASE_URL}/api/users/${editingUser.id}` 
                    : `${API_BASE_URL}/api/users`;
                  const method = editingUser ? 'PUT' : 'POST';

                  const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                  });

                  if (response.ok) {
                    await fetchUsers();
                    setEditingUser(null);
                    navigateMenu('user_list');
                    if (showToast) {
                      showToast(editingUser ? 'User updated successfully!' : 'User created successfully!', 'success');
                    }
                  } else {
                    const errData = await response.json();
                    alert(errData.message || 'Failed to save user');
                  }
                } catch (error) {
                  alert('Error connecting to backend server');
                }
              }}
              onCancel={() => {
                setEditingUser(null);
                navigateMenu('user_list');
              }}
            />
          ) : (activeMenu === 'order_management' && dispatchSectionOrder && userRole === 'digital_user') ? (
            <DispatchSection
              order={dispatchSectionOrder}
              parties={parties}
              mrs={mrs}
              userName={userName}
              userId={userId}
              userRole={userRole}
              onBack={() => {
                setDispatchSectionOrder(null);
                fetchOrders();
              }}
            />
          ) : activeMenu === 'my_dispatched_details' ? (
            <MyDispatchedDetails
              orders={orders}
              parties={parties}
              mrs={mrs}
              userName={userName}
              userId={userId}
              userRole={userRole}
            />
          ) : activeMenu === 'order_processing' ? (
            <OrderProcessing 
              selectedOrder={selectedOrder}
              setSelectedOrder={setSelectedOrder}
              orders={orders}
              setOrders={setOrders}
              userName={userName}
              userId={userId}
              userRole={userRole}
              onBack={() => {
                fetchOrders();
                navigateMenu('order_management');
              }}
            />
          ) : activeMenu === 'create_payment' ? (
            <Payments
              partyDetails={partyDetails}
              setActiveTab={navigateMenu}
              mrName={selectedMrForPayment ? selectedMrForPayment.name : (userName || userId)}
              mrCode={selectedMrForPayment ? selectedMrForPayment.code : 'PAYMT01'}
              redirectTab="payment_management"
            />
          ) : activeMenu === 'select_mr_for_payment' ? (
            /* ── MR PICKER for payment_management role ── */
            <Box>
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
                  <Box sx={{ width: 4, height: 28, bgcolor: '#16a34a', borderRadius: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>Select Medical Representative</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#64748b', ml: 3.5, fontWeight: 500 }}>Choose an MR to add payment on their behalf</Typography>
              </Box>
              {mrs.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 10 }}><Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No MRs found.</Typography></Box>
              ) : (
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ mb: 4, ml: 3.5, maxWidth: 400 }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Search MR by name, code, mobile, username..."
                      value={mrSearchQuery}
                      onChange={(e) => setMrSearchQuery(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
                          </InputAdornment>
                        ),
                        endAdornment: mrSearchQuery && (
                          <InputAdornment position="end">
                            <IconButton size="small" onClick={() => setMrSearchQuery('')}>
                              <ClearIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'white',
                          border: '1.5px solid #e2e8f0',
                          '& fieldset': { border: 'none' },
                          '&:hover fieldset': { border: 'none' },
                          '&.Mui-focused fieldset': { border: 'none' },
                          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                          transition: 'all 0.2s',
                          '&.Mui-focused': {
                            borderColor: '#16a34a',
                            boxShadow: '0 4px 12px rgba(22,163,74,0.08)'
                          }
                        }
                      }}
                    />
                  </Box>

                  {(() => {
                    const filtered = mrs
                      .filter(mr => mr.status === 'active' || mr.status === 'Active' || !mr.status)
                      .filter(mr => {
                        if (!mrSearchQuery) return true;
                        const q = mrSearchQuery.toLowerCase();
                        const name = (mr.name || '').toLowerCase();
                        const phone = (mr.phone || mr.mobile || '').toLowerCase();
                        const code = (mr.code || mr.mrCode || '').toLowerCase();
                        const username = (mr.username || '').toLowerCase();
                        return name.includes(q) || phone.includes(q) || code.includes(q) || username.includes(q);
                      });

                    if (filtered.length === 0) {
                      return (
                        <Box sx={{ width: '100%', textAlign: 'center', py: 10 }}>
                          <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No Medical Representatives match your search.</Typography>
                        </Box>
                      );
                    }

                    return (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, width: '100%' }}>
                        {filtered.map(mr => (
                          <Box
                            key={mr.id || mr.code}
                            onClick={() => {
                              setSelectedMrForPayment({ name: mr.name, code: mr.code || mr.mrCode, id: mr.id });
                              navigateMenu('select_party_for_payment');
                            }}
                            sx={{
                              width: { xs: '100%', sm: 'calc(50% - 10px)', md: 'calc(33.33% - 14px)' },
                              bgcolor: 'white', border: '2px solid #e2e8f0', borderRadius: 3.5,
                              p: 3, cursor: 'pointer', transition: 'all 0.2s',
                              '&:hover': { borderColor: '#16a34a', boxShadow: '0 6px 20px rgba(22,163,74,0.12)', transform: 'translateY(-2px)' }
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              {mr.photo ? (
                                <Box 
                                  component="img"
                                  src={mr.photo}
                                  alt={mr.name}
                                  sx={{
                                    width: 48, height: 48, borderRadius: '50%', 
                                    border: '2px solid #bbf7d0', objectFit: 'cover', flexShrink: 0
                                  }}
                                />
                              ) : (
                                <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: '#f0fdf4', border: '2px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 900, color: '#16a34a', flexShrink: 0 }}>
                                  {(mr.name || '').slice(0, 2).toUpperCase()}
                                </Box>
                              )}
                              <Box sx={{ minWidth: 0 }}>
                                <Typography sx={{ fontWeight: 800, color: '#1e293b', fontSize: '0.95rem', mb: 0.2 }}>{mr.name}</Typography>
                                <Typography sx={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{mr.code || mr.mrCode}</Typography>
                                {mr.territory && <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', mt: 0.2 }}>{mr.territory}</Typography>}
                              </Box>
                              <Box sx={{ ml: 'auto', color: '#16a34a', opacity: 0.7 }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                              </Box>
                            </Box>
                          </Box>
                        ))}
                      </Box>
                    );
                  })()}
                </Box>
              )}
            </Box>
          ) : activeMenu === 'select_party_for_payment' ? (
            /* ── PARTY PICKER after MR is selected for payment ── */
            <Box>
              <Box sx={{ mb: 4 }}>
                <Box
                  onClick={() => { setSelectedMrForPayment(null); navigateMenu('select_mr_for_payment'); }}
                  sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: '#64748b', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, mb: 2, '&:hover': { color: '#16a34a' } }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  Back to MR List
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 4, height: 28, bgcolor: '#16a34a', borderRadius: 2 }} />
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>Select Party</Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.3 }}>Adding payment for <strong style={{ color: '#16a34a' }}>{selectedMrForPayment?.name}</strong></Typography>
                  </Box>
                </Box>
              </Box>
              <PartyList
                parties={parties}
                mrName={selectedMrForPayment?.name || (userName || userId)}
                userRole="Payment"
                mrCode={selectedMrForPayment?.code || 'PAYMT01'}
                formattedDate={formattedDate}
                formattedDay={formattedDay}
                isAdmin={false}
                isMasterAdmin={false}
                onAddPartyClick={() => {}}
                onEditPartyClick={() => {}}
                onDeletePartyClick={() => {}}
                onSelectParty={(party) => {
                  setPartyDetails({
                    id: party.id,
                    name: party.name,
                    code: party.code,
                    address: party.address,
                    area: party.area
                  });
                  navigateMenu('create_payment');
                }}
              />
            </Box>
          ) : activeMenu === 'payment_management' ? (
            <AdminPayments showToast={showToast} userRole={userRole} />
          ) : activeMenu === 'reports_payment' ? (
            (userRole === 'master_admin' || (userRole === 'admin' && paymentManagementAccess)) ? (
              <PaymentReport showToast={showToast} />
            ) : (
              <Box sx={{ p: 4, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="error" sx={{ fontWeight: 900, mb: 1 }}>Access Denied</Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Only Master Admin and authorized Admins are permitted to view the Payment Report.
                </Typography>
              </Box>
            )
          ) : activeMenu.startsWith('reports') ? (
            (userRole === 'admin' && paymentManagementAccess && !orderManagementAccess) ? (
              <Box sx={{ p: 4, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="error" sx={{ fontWeight: 900, mb: 1 }}>Access Denied</Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Admins with Payment Management Access are not permitted to view Reports.
                </Typography>
              </Box>
            ) : (
              <Reports activeSubmenu={activeMenu} onTabChange={navigateMenu} />
            )
          ) : activeMenu === 'challan_list' || activeMenu === 'challan_history' ? (
            (userRole === 'admin' && paymentManagementAccess && !orderManagementAccess) ? (
              <Box sx={{ p: 4, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="error" sx={{ fontWeight: 900, mb: 1 }}>Access Denied</Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Admins with Payment Management Access are not permitted to view Challans.
                </Typography>
              </Box>
            ) : (
              <ChallanList 
                challans={challans}
                userRole={userRole}
                onAddChallanClick={() => {
                  setEditingChallan(null);
                  sessionStorage.removeItem('editingChallan');
                  sessionStorage.removeItem('editingChallanId');
                  navigateMenu('challan_entry');
                }}
                onEditChallanClick={(challan) => {
                  setEditingChallan(challan);
                  navigateMenu('challan_entry');
                }}
                onDeleteChallanClick={async (challan) => {
                  if (userRole !== 'master_admin') {
                    showToast('Unauthorized: Only Master Admin can delete challans.', 'error');
                    return;
                  }
                  try {
                    const response = await fetch(`${API_BASE_URL}/api/challans/${challan.dbId || challan.id}`, {
                      method: 'DELETE'
                    });
                    if (response.ok) {
                      showToast('Challan deleted successfully.', 'success');
                      fetchChallans();
                    } else {
                      const err = await response.json();
                      showToast(err.message || 'Failed to delete challan.', 'error');
                    }
                  } catch (error) {
                    showToast('Error deleting challan.', 'error');
                  }
                }}
              />
            )
          ) : activeMenu === 'challan_entry' ? (
            (userRole === 'admin' && paymentManagementAccess && !orderManagementAccess) ? (
              <Box sx={{ p: 4, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="error" sx={{ fontWeight: 900, mb: 1 }}>Access Denied</Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Admins with Payment Management Access are not permitted to edit Challans.
                </Typography>
              </Box>
            ) : (
              <ChallanEntry 
                challans={challans}
                setChallans={setChallans}
                editingChallan={editingChallan}
                setEditingChallan={setEditingChallan}
                orders={orders}
                fetchChallans={fetchChallans}
                onBack={() => {
                  setEditingChallan(null);
                  sessionStorage.removeItem('editingChallan');
                  sessionStorage.removeItem('editingChallanId');
                  navigateMenu('challan_list');
                }}
              />
            )
          ) : activeMenu === 'challan_report' ? (
            (userRole === 'admin' && paymentManagementAccess && !orderManagementAccess) ? (
              <Box sx={{ p: 4, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="error" sx={{ fontWeight: 900, mb: 1 }}>Access Denied</Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Admins with Payment Management Access are not permitted to view Challan Reports.
                </Typography>
              </Box>
            ) : (
              <ChallanReport />
            )
          ) : activeMenu === 'dispatch_report' ? (
            (userRole === 'admin' && paymentManagementAccess && !orderManagementAccess) ? (
              <Box sx={{ p: 4, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="error" sx={{ fontWeight: 900, mb: 1 }}>Access Denied</Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>
                  Admins with Payment Management Access are not permitted to view Dispatch Reports.
                </Typography>
              </Box>
            ) : (
              <DispatchReport />
            )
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
                      onClick={() => handleExportOrdersExcelAsync(true)}
                      sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>Export Excel</Button>
                    <Button variant="outlined" startIcon={<FileDownloadIcon />}
                      onClick={() => handleExportOrdersPDFAsync(true)}
                      sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>Export PDF</Button>
                    <Button variant="outlined" startIcon={<RefreshIcon />}
                      onClick={() => fetchOrders()}
                      sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>Refresh</Button>
                    <Button variant="contained" startIcon={<AddIcon />}
                      onClick={handlePlaceNewOrder}
                      sx={{ bgcolor: '#d32f2f', color: 'white', fontSize: '0.8rem', fontWeight: 800, borderRadius: 2.5, textTransform: 'none', px: 2.5, boxShadow: 'none', '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' } }}>Place New Order</Button>
                  </Box>
                </Box>

                {/* Stats Cards — Dynamic from backend */}
                <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap', width: '100%', mb: 4 }}>
                  {[
                    { title: 'Total Orders',   value: statusCounts.total,                                         color: '#2563eb', icon: <DescriptionIcon />,    bg: 'rgba(37,99,235,0.08)' },
                    { title: 'Pending',        value: statusCounts.pending,                                       color: '#ea580c', icon: <AccessTimeIcon />,      bg: 'rgba(234,88,12,0.08)' },
                    { title: 'Approved',       value: statusCounts.approved,                                      color: '#16a34a', icon: <TaskAltIcon />,         bg: 'rgba(22,163,74,0.08)' },
                    { title: 'Dispatched from Lab', value: statusCounts.dispatchedLab,                            color: '#2563eb', icon: <LocalShippingIcon />,   bg: 'rgba(37,99,235,0.08)' },
                    { title: 'Cancelled',      value: statusCounts.cancelled,                                     color: '#dc2626', icon: <BlockIcon />,           bg: 'rgba(220,38,38,0.08)' },
                  ].map(card => (
                    <Box key={card.title} sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 0px' }, minWidth: '160px' }}>
                      <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 3, boxShadow: 'none', height: '100%' }}>
                        <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box sx={{ width: 40, height: 40, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color, bgcolor: card.bg, flexShrink: 0 }}>{card.icon}</Box>
                          <Box>
                            <Typography sx={{ color: '#64748b', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.3 }}>{card.title}</Typography>
                            <Typography sx={{ fontSize: '1.25rem', fontWeight: 900, color: '#1e293b', lineHeight: 1.2 }}>
                              {ordersLoading ? '…' : card.value.toLocaleString()}
                            </Typography>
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
                        <MenuItem value="Dispatched from Lab">Dispatched from Lab</MenuItem>
                        <MenuItem value="Dispatched from Company">Dispatched from Company</MenuItem>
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
                          {ordersLoading ? (
                            <TableRow>
                              <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                                <CircularProgress size={36} sx={{ color: '#d32f2f' }} />
                                <Typography sx={{ mt: 1.5, color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                                  Loading tracking orders...
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ) : orders.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                                <ReceiptLongIcon sx={{ fontSize: 40, color: '#cbd5e1', mb: 1 }} />
                                <Typography sx={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                                  No orders found
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ) : (
                            orders.map(order => (
                            <TableRow key={order.id} hover
                              sx={{ cursor: 'pointer', '&:last-child td': { border: 0 }, bgcolor: selectedOrder?.id === order.id ? 'rgba(211,47,47,0.03)' : 'transparent' }}
                            >
                              <TableCell sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.8rem' }}>
                                {formatOrderNoForDisplay(order)}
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
                          )))}
                        </TableBody>
                      </Table>
                    </TableContainer>

                    {/* Pagination */}
                    <Box sx={{ p: 2.5, borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                      <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
                        Showing {totalOrders > 0 ? (trackPage - 1) * trackRowsPerPage + 1 : 0} to {Math.min(trackPage * trackRowsPerPage, totalOrders)} of {totalOrders} entries
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Pagination
                          count={Math.max(1, Math.ceil(totalOrders / trackRowsPerPage))}
                          page={trackPage}
                          onChange={(e, val) => setTrackPage(val)}
                          size="small"
                          sx={{
                            '& .MuiPaginationItem-root': {
                              borderRadius: 1.5,
                              fontSize: '0.75rem',
                              fontWeight: 700
                            },
                            '& .Mui-selected': {
                              bgcolor: '#d32f2f !important',
                              color: 'white !important'
                            }
                          }}
                        />
                        <Select
                          value={trackRowsPerPage}
                          size="small"
                          onChange={(e) => {
                            setTrackRowsPerPage(parseInt(e.target.value));
                            setTrackPage(1);
                          }}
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
                          <Typography sx={{ fontWeight: 900, color: '#d32f2f', fontSize: '0.88rem', mt: 0.3 }}>
                            {formatOrderNoForDisplay(selectedOrder) || 'Pending Generation'}
                          </Typography>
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
                        { step: 'Approved', desc: '', done: ['Approved', 'Dispatched from Lab', 'Dispatched from Company'].includes(selectedOrder.status) },
                        { step: 'Dispatched from Lab', desc: '', done: ['Dispatched from Lab', 'Dispatched from Company'].includes(selectedOrder.status) },
                        { step: 'Dispatched from Company', desc: '', done: selectedOrder.status === 'Dispatched from Company' },
                      ].map((step, idx) => {
                        const isClickable = 
                          (step.step === 'Dispatched from Lab' && (selectedOrder.status === 'Dispatched from Lab' || selectedOrder.status === 'Dispatched from Company')) ||
                          (step.step === 'Dispatched from Company' && selectedOrder.status === 'Dispatched from Company');
                        return (
                          <Box
                            key={step.step}
                            onClick={isClickable ? () => setShowGroupsPopup(true) : undefined}
                            sx={{
                              display: 'flex', gap: 1.5, mb: 1.2,
                              ...(isClickable ? { cursor: 'pointer', borderRadius: 1.5, p: 0.5, '&:hover': { bgcolor: '#f0f6ff' } } : {})
                            }}
                          >
                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                              {step.done
                                ? <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#16a34a' }} />
                                : <RadioButtonUncheckedIcon sx={{ fontSize: 18, color: '#cbd5e1' }} />}
                              {idx < 3 && <Box sx={{ width: 2, height: 20, bgcolor: step.done ? '#16a34a' : '#e2e8f0', mt: 0.3 }} />}
                            </Box>
                            <Box sx={{ pb: 0.5, flex: 1 }}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: step.done ? '#1e293b' : '#94a3b8' }}>{step.step}</Typography>
                                {isClickable && (
                                  <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: '#0d47a1' }}>
                                    View Group Items ▸
                                  </Typography>
                                )}
                              </Box>
                              {step.desc && <Typography sx={{ fontSize: '0.67rem', color: '#94a3b8', fontWeight: 500, mt: 0.2 }}>{step.desc}</Typography>}
                            </Box>
                          </Box>
                        );
                      })}

                      <Divider sx={{ my: 2 }} />

                      <Button fullWidth variant="outlined"
                        onClick={() => {
                          if (selectedOrder) {
                            navigateMenu('order_processing');
                          }
                        }}
                        sx={{ borderColor: '#d32f2f', color: '#d32f2f', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', fontSize: '0.82rem', '&:hover': { bgcolor: '#fff8f8', borderColor: '#b71c1c' } }}>
                        View Full Order
                      </Button>
                    </Box>
                  </Card>
                )}
              </Box>
            </Box>
          ) : activeMenu === 'settings' ? (
            <Settings userRole={userRole} showToast={showToast} />
          ) : activeMenu === 'my_profile' ? (
            <MyProfile 
              userId={userId} 
              onProfileSaved={(newName, newPhotoUrl) => {
                onProfileSaved?.(newName, newPhotoUrl);
              }}
              onCancel={() => navigateMenu('order_management')}
              showToast={showToast}
            />
          ) : (
            <>
              {/* Section A: Title + Action Buttons Row */}
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4.5 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    {userRole === 'digital_user' ? (
                      <>
                        <Box component="span" sx={{ color: '#ef4444' }}>🚚</Box>
                        {' DISPATCH SECTION'}
                      </>
                    ) : 'Order Management'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
                    {userRole === 'digital_user'
                      ? 'View and dispatch orders with generated Order IDs'
                      : 'View, track and manage all orders submitted by Medical Representatives'}
                  </Typography>
                </Box>

                {/* Action buttons — right side of heading */}
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
                    <Button
                      variant="outlined"
                      startIcon={<FileDownloadIcon />}
                      onClick={() => handleExportOrdersExcelAsync(false)}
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
                      Export Excel
                    </Button>

                    <Button
                      variant="outlined"
                      startIcon={<FileDownloadIcon />}
                      onClick={() => handleExportOrdersPDFAsync(false)}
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
                      Export PDF
                    </Button>

                    <Button
                      variant="outlined"
                      startIcon={<RefreshIcon />}
                      onClick={() => fetchOrders()}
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
                      Refresh
                    </Button>

                   <Button
                     variant="contained"
                     startIcon={<AddIcon />}
                     onClick={handlePlaceNewOrder}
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
                   { title: 'Total Orders',     value: ordersLoading ? '…' : statusCounts.total.toLocaleString(),                                        sub: 'All Time',           color: '#2563eb', icon: <DescriptionIcon />,   bg: 'rgba(37, 99, 235, 0.08)' },
                   { title: 'Pending Approval', value: ordersLoading ? '…' : statusCounts.pending.toLocaleString(),                                      sub: 'Awaiting Approval',  color: '#ea580c', icon: <AccessTimeIcon />,     bg: 'rgba(234, 88, 12, 0.08)' },
                   { title: 'Approved Orders',  value: ordersLoading ? '…' : statusCounts.approved.toLocaleString(),                                     sub: 'This Month',         color: '#16a34a', icon: <TaskAltIcon />,        bg: 'rgba(22, 163, 74, 0.08)' },
                   { title: 'Dispatched from Lab Orders',value: ordersLoading ? '…' : statusCounts.dispatchedLab.toLocaleString(),                        sub: 'This Month',         color: '#2563eb', icon: <LocalShippingIcon />,  bg: 'rgba(37, 99, 235, 0.08)' },
                   { title: 'Cancelled Orders', value: ordersLoading ? '…' : statusCounts.cancelled.toLocaleString(),                                    sub: 'This Month',         color: '#dc2626', icon: <BlockIcon />,          bg: 'rgba(220, 38, 38, 0.08)' }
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
                    flexWrap: 'wrap',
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
                      <MenuItem value="Dispatched from Lab">Dispatched from Lab</MenuItem>
                      <MenuItem value="Dispatched from Company">Dispatched from Company</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>

                    {/* Category select (shown for digital_user) */}
                    {userRole === 'digital_user' && (
                      <Select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        displayEmpty
                        size="small"
                        sx={{
                          borderRadius: 2.5,
                          fontSize: '0.82rem',
                          minWidth: '150px',
                          textAlign: 'left'
                        }}
                      >
                        <MenuItem value="">Select Category</MenuItem>
                        <MenuItem value="Part Dispatch">Part Dispatch</MenuItem>
                        <MenuItem value="Final Dispatch">Final Dispatch</MenuItem>
                      </Select>
                    )}

                    {/* MR Filter select */}
                    <Select
                      value={selectedMR}
                      onChange={(e) => {
                        setSelectedMR(e.target.value);
                        setSelectedParty('');
                      }}
                      displayEmpty
                      size="small"
                      sx={{
                        borderRadius: 2.5,
                        fontSize: '0.82rem',
                        minWidth: '150px',
                        textAlign: 'left'
                      }}
                    >
                      <MenuItem value="">Select MRs</MenuItem>
                      {uniqueMRs.map(mr => (
                        <MenuItem key={mr} value={mr}>{mr}</MenuItem>
                      ))}
                    </Select>

                    {/* Party Filter select */}
                    <Select
                      value={selectedParty}
                      onChange={(e) => setSelectedParty(e.target.value)}
                      displayEmpty
                      size="small"
                      sx={{
                        borderRadius: 2.5,
                        fontSize: '0.82rem',
                        minWidth: '150px',
                        textAlign: 'left'
                      }}
                    >
                      <MenuItem value="">Select Parties</MenuItem>
                      {uniqueParties.map(party => (
                        <MenuItem key={party} value={party}>{party}</MenuItem>
                      ))}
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
                          {userRole === 'digital_user' && (
                            <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Category</TableCell>
                          )}
                          <TableCell align="center" sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {ordersLoading ? (
                          <TableRow>
                            <TableCell colSpan={userRole === 'digital_user' ? 7 : 6} align="center" sx={{ py: 8 }}>
                              <CircularProgress size={36} sx={{ color: '#d32f2f' }} />
                              <Typography sx={{ mt: 1.5, color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                                Loading orders...
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ) : filteredOrders.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={userRole === 'digital_user' ? 7 : 6} align="center" sx={{ py: 8 }}>
                              <ReceiptLongIcon sx={{ fontSize: 40, color: '#cbd5e1', mb: 1 }} />
                              <Typography sx={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                                No orders found
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredOrders.map((order) => (
                          <TableRow key={order.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                            <TableCell sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.82rem' }}>
                              {formatOrderNoForDisplay(order)}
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
                            {userRole === 'digital_user' && (
                              <TableCell>
                                {(() => {
                                  const cat = getDispatchCategory(order);
                                  if (cat === 'Final Dispatch') {
                                    return (
                                      <Chip
                                        label="Final Dispatch"
                                        size="small"
                                        sx={{
                                          fontWeight: 800,
                                          fontSize: '0.7rem',
                                          height: 24,
                                          borderRadius: '6px',
                                          px: 0.5,
                                          bgcolor: '#e0f2fe',
                                          color: '#0369a1',
                                          border: '1px solid #bae6fd'
                                        }}
                                      />
                                    );
                                  }
                                  if (cat === 'Part Dispatch') {
                                    return (
                                      <Chip
                                        label="Part Dispatch"
                                        size="small"
                                        sx={{
                                          fontWeight: 800,
                                          fontSize: '0.7rem',
                                          height: 24,
                                          borderRadius: '6px',
                                          px: 0.5,
                                          bgcolor: '#fef3c7',
                                          color: '#b45309',
                                          border: '1px solid #fde68a'
                                        }}
                                      />
                                    );
                                  }
                                  return (
                                    <Typography sx={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                                      —
                                    </Typography>
                                  );
                                })()}
                              </TableCell>
                            )}
                            <TableCell align="center">
                              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                                {userRole !== 'digital_user' && (
                                  <IconButton 
                                    size="small" 
                                    onClick={async () => {
                                      setSelectedOrder(order);
                                      setTrackingPanelOpen(true);
                                      navigateMenu('tracking_orders');
                                      try {
                                        const res = await fetch(`${API_BASE_URL}/api/orders/${order.dbId || order.id}`);
                                        if (res.ok) {
                                          const fullOrder = await res.json();
                                          setSelectedOrder(fullOrder);
                                        }
                                      } catch (e) {
                                        console.error('Error fetching full order details:', e);
                                      }
                                    }}
                                    sx={{ color: '#64748b', '&:hover': { color: '#0f172a', bgcolor: '#f1f5f9' } }}
                                  >
                                    <VisibilityIcon sx={{ fontSize: 16 }} />
                                  </IconButton>
                                )}
                                {(() => {
                                  const isDisabled = (userRole === 'digital_user' && !order.orderNo);
                                  return (
                                    <IconButton 
                                      size="small" 
                                      onClick={async () => {
                                        if (userRole === 'digital_user') {
                                          setDispatchSectionOrder(order);
                                          navigateMenu('dispatch_section');
                                        } else {
                                          setSelectedOrder(order);
                                          navigateMenu('order_processing');
                                        }
                                        try {
                                          const res = await fetch(`${API_BASE_URL}/api/orders/${order.dbId || order.id}`);
                                          if (res.ok) {
                                            const fullOrder = await res.json();
                                            if (userRole === 'digital_user') {
                                              setDispatchSectionOrder(fullOrder);
                                            } else {
                                              setSelectedOrder(fullOrder);
                                            }
                                          }
                                        } catch (e) {
                                          console.error('Error fetching full order for dispatch/processing:', e);
                                        }
                                      }}
                                      disabled={isDisabled}
                                      sx={{ 
                                        color: isDisabled ? '#cbd5e1' : '#64748b', 
                                        '&:hover': { 
                                          color: isDisabled ? '#cbd5e1' : '#0f172a', 
                                          bgcolor: isDisabled ? 'transparent' : '#f1f5f9' 
                                        } 
                                      }}
                                    >
                                      <EditIcon sx={{ fontSize: 16 }} />
                                    </IconButton>
                                  );
                                })()}
                                <IconButton 
                                  size="small" 
                                  onClick={(e) => handleOrderActionClick(e, order)}
                                  sx={{ color: '#64748b', '&:hover': { color: '#0f172a', bgcolor: '#f1f5f9' } }}
                                >
                                  <MoreVertIcon sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Box>
                            </TableCell>
                          </TableRow>
                        )))}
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
                      Showing {totalOrders > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0} to {Math.min(currentPage * rowsPerPage, totalOrders)} of {totalOrders} entries
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                      <Pagination
                        count={Math.max(1, Math.ceil(totalOrders / rowsPerPage))}
                        page={currentPage}
                        onChange={(e, val) => setCurrentPage(val)}
                        size="small"
                        sx={{
                          '& .MuiPaginationItem-root': {
                            borderRadius: 1.5,
                            fontSize: '0.75rem',
                            fontWeight: 700
                          },
                          '& .Mui-selected': {
                            bgcolor: '#d32f2f !important',
                            color: 'white !important'
                          }
                        }}
                      />

                      <Select
                        value={rowsPerPage}
                        size="small"
                        onChange={(e) => {
                          setRowsPerPage(parseInt(e.target.value));
                          setCurrentPage(1);
                        }}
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

        {/* Action Dropdown Menu for 3-dots */}
        <Menu
          anchorEl={orderMenuAnchorEl}
          open={Boolean(orderMenuAnchorEl)}
          onClose={handleOrderActionClose}
          PaperProps={{
            sx: { boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderRadius: 2, minWidth: 120 }
          }}
        >
          <MenuItem 
            onClick={() => {
              handleOrderActionClose();
              handleDeleteOrder(selectedOrderForAction);
            }}
            disabled={userRole !== 'master_admin'}
            sx={{ color: userRole === 'master_admin' ? '#dc2626' : '#94a3b8', fontWeight: 600, fontSize: '0.82rem' }}
          >
            Delete Order
          </MenuItem>
        </Menu>

        {/* Custom Confirm Dialog Modal */}
        {confirmDialog.open && (
          <Box sx={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            bgcolor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 99999
          }}>
            <Box sx={{
              bgcolor: 'white', borderRadius: 4, p: 4, width: '100%', maxWidth: 420,
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
              textAlign: 'center', border: '1px solid #f1f5f9'
            }}>
              {/* Warning Icon Badge */}
              <Box sx={{
                width: 56, height: 56, borderRadius: '50%', bgcolor: '#fff1f2',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                mx: 'auto', mb: 2.5, border: '2px solid #ffe4e6'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e11d48" strokeWidth="2.5">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', mb: 1, letterSpacing: -0.2 }}>
                {confirmDialog.title}
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748b', mb: 4, fontWeight: 500, lineHeight: 1.5 }}>
                {confirmDialog.message}
              </Typography>

              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setConfirmDialog({ open: false, title: '', message: '', onConfirm: null })}
                  sx={{
                    borderColor: '#cbd5e1', color: '#475569', fontWeight: 700,
                    fontSize: '0.82rem', borderRadius: 2.5, textTransform: 'none', py: 1.2,
                    '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' }
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => {
                    if (confirmDialog.onConfirm) confirmDialog.onConfirm();
                    setConfirmDialog({ open: false, title: '', message: '', onConfirm: null });
                  }}
                  sx={{
                    bgcolor: '#e11d48', color: 'white', fontWeight: 800,
                    fontSize: '0.82rem', borderRadius: 2.5, textTransform: 'none', py: 1.2,
                    boxShadow: 'none', '&:hover': { bgcolor: '#be123c', boxShadow: 'none' }
                  }}
                >
                  Confirm Delete
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>

      <Dialog open={showGroupsPopup} onClose={() => setShowGroupsPopup(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1rem', color: '#1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <span>Group Items — {selectedOrder ? formatOrderNoForDisplay(selectedOrder) : ''}</span>
          <IconButton onClick={() => setShowGroupsPopup(false)} sx={{ color: '#94a3b8' }}>
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2 }}>
          {selectedOrder && getGroupsList(selectedOrder).filter(g => g.dispatched === true || (g.challanNo && String(g.challanNo).trim() !== '')).length > 0 ? (
            <Box>
              {getGroupsList(selectedOrder).filter(g => g.dispatched === true || (g.challanNo && String(g.challanNo).trim() !== '')).map((group, idx) => (
                <Box key={group.id || idx} sx={{ p: 1.5, bgcolor: idx % 2 === 0 ? '#f8fafc' : '#ffffff', borderRadius: 1.5, mb: 1, border: '1px solid #e2e8f0' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontSize: '0.9rem', fontWeight: 800, color: '#0d47a1' }}>{group.name || '--'}</Typography>
                      <Chip
                        label={group.dispatched ? "Dispatched from Company" : "Dispatched from Lab"}
                        size="small"
                        sx={{
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          height: 18,
                          borderRadius: '4px',
                          bgcolor: group.dispatched ? '#f0fdf4' : '#eff6ff',
                          color: group.dispatched ? '#15803d' : '#2563eb',
                          border: group.dispatched ? '1px solid #dcfce7' : '1px solid #dbeafe'
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, color: '#64748b' }}>{group.size || '--'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Typography sx={{ fontSize: '0.75rem', color: '#475569' }}>Qty: <b>{group.count ?? 0}</b></Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#475569' }}>Remarks: <b>{group.remarks || '--'}</b></Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography sx={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
              No group items found for this order.
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setShowGroupsPopup(false)} variant="contained" sx={{ bgcolor: '#0d47a1', '&:hover': { bgcolor: '#0a3577' }, fontWeight: 700, textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
    </LocalizationProvider>
  );
};

export default OrderManagement;
