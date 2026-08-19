import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';
import Sidebar from '../components/Sidebar';
import PartyList from './PartyList';
import PlaceOrder from './PlaceOrder';
import Payments from './Payments';
import MyOrders from './MyOrders';
import MyPayments from './MyPayments';
import { API_BASE_URL } from '../config';
import {
  Box,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Card,
  CardContent,
  Grid,
  Button,
  Drawer,
  Menu,
  MenuItem,
  Divider
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PaymentIcon from '@mui/icons-material/Payment';
import PersonIcon from '@mui/icons-material/Person';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import HeadphonesIcon from '@mui/icons-material/Headphones';
import LockIcon from '@mui/icons-material/Lock';

const MrDashboard = ({ userId, userName, userPhotoUrl, dbId, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Derive activeTab from the URL path
  const getTabFromPath = (pathname) => {
    if (pathname.includes('/place-order')) return 'place_order';
    if (pathname.includes('/party-list')) return 'party_list';
    if (pathname.includes('/my-orders')) return 'my_orders';
    if (pathname.includes('/my-payments')) return 'my_payments';
    if (pathname.includes('/payments')) return 'payments';
    return 'dashboard';
  };
  const activeTab = getTabFromPath(location.pathname);

  const navigateTab = (tabId) => {
    const pathMap = {
      dashboard: '/mr/dashboard',
      place_order: '/mr/place-order',
      party_list: '/mr/party-list',
      my_orders: '/mr/my-orders',
      my_payments: '/mr/my-payments',
      payments: '/mr/payments',
    };
    navigate(pathMap[tabId] || '/mr/dashboard');
  };

  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Shared state for selected customer/party in the place order form
  const [partyDetails, setPartyDetails] = useState({
    name: 'SHREE MEDICAL STORE',
    code: 'P0001',
    address: 'Exhibition Road, Patna, Bihar - 800001',
    area: 'Patna'
  });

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

  const mrCode = userId || 'MR1258';
  const mrName = userName || (userId === 'MR1258' ? 'Asit Mandal' : userId);

  // Header profile picture (from login session, with DB fallback for older sessions)
  const [headerPhotoUrl, setHeaderPhotoUrl] = useState(userPhotoUrl || '');
  useEffect(() => {
    setHeaderPhotoUrl(userPhotoUrl || '');
    const profileId = dbId || userId;
    if (!profileId) return;
    fetch(`${API_BASE_URL}/api/users/${profileId}`)
      .then(res => res.ok ? res.json() : null)
      .then(profile => {
        if (profile && profile.photoUrl) setHeaderPhotoUrl(profile.photoUrl);
      })
      .catch(error => console.error('Error loading header profile photo:', error));
  }, [dbId, userId, userPhotoUrl]);

  // --- REAL-TIME NOTIFICATIONS LOGIC FOR MR PORTAL ---
  const [notifications, setNotifications] = useState([]);
  const [notiAnchorEl, setNotiAnchorEl] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/notifications?mrCode=${mrCode}`);
        if (res.ok) {
          const data = await res.json();
          setNotifications(data || []);
        }
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      }
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, [mrCode]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleBellClick = (event) => {
    setNotiAnchorEl(event.currentTarget);
  };

  const handleNotiClose = () => {
    setNotiAnchorEl(null);
  };

  const handleMarkAllRead = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/notifications/read-all`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mrCode })
      });
      if (res.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      }
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  };

  const handleNotificationItemClick = async (n) => {
    if (!n.isRead) {
      try {
        const res = await fetch(`${API_BASE_URL}/api/notifications/${n.id}/read`, {
          method: 'PUT'
        });
        if (res.ok) {
          setNotifications(prev => prev.map(item => item.id === n.id ? { ...item, isRead: true } : item));
        }
      } catch (err) {
        console.error('Failed to mark notification as read:', err);
      }
    }
    navigateTab('my_orders');
    handleNotiClose();
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuClick = (tabId) => {
    if (tabId === 'place_order' || tabId === 'payments') {
      navigateTab('party_list');
    } else {
      navigateTab(tabId);
    }
    setMobileOpen(false);
  };

  // Callback when a party is clicked and Log Visit is triggered
  const handleSelectPartyForOrder = (party, mode = 'order') => {
    setPartyDetails({
      id: party.id,
      name: party.name,
      code: party.code,
      address: party.address,
      area: party.area
    });
    if (mode === 'payment') {
      navigateTab('payments');
    } else {
      navigateTab('place_order');
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc', width: '100%', fontFamily: 'Inter, sans-serif' }}>
      
      {/* -------------------- SIDEBAR DRAWERS (DESKTOP & MOBILE) -------------------- */}
      <Box
        component="nav"
        sx={{ width: { md: 250 }, flexShrink: { md: 0 } }}
      >
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
          }}
        >
          <Sidebar 
            activeTab={activeTab} 
            onMenuClick={handleMenuClick} 
            onLogout={onLogout} 
          />
        </Drawer>

        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250, borderRight: '1px solid #e2e8f0', boxShadow: '2px 0 8px rgba(0,0,0,0.01)' },
          }}
          open
        >
          <Sidebar 
            activeTab={activeTab} 
            onMenuClick={handleMenuClick} 
            onLogout={onLogout} 
          />
        </Drawer>
      </Box>

      {/* -------------------- MAIN PAGE CONTAINER -------------------- */}
      <Box
        component="main"
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          width: { md: `calc(100% - 250px)` }, 
          minHeight: '100vh' 
        }}
      >
        
        {/* -------------------- HEADER NAVBAR -------------------- */}
        {/* Desktop Header */}
        <Box sx={{ 
          display: { xs: 'none', md: 'flex' },
          bgcolor: '#ffffff',
          boxShadow: '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px 0 rgba(0,0,0,0.03)',
          borderBottom: '1px solid #f1f5f9',
          px: 4, 
          py: 2.2,
          alignItems: 'center', 
          justifyContent: 'space-between',
          zIndex: 10
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h5" sx={{ fontWeight: 900, fontSize: '1.5rem', display: 'flex', gap: 0.4, letterSpacing: -0.6 }}>
              <span style={{ color: '#d32f2f' }}>SCD</span>
              <span style={{ color: '#0d47a1' }}>HomoeoLink</span>
            </Typography>
            <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', color: '#d32f2f', fontSize: '0.65rem', fontWeight: 800, px: 1.5, py: 0.3, borderRadius: 1.5, ml: 1, letterSpacing: 0.5 }}>
              MR PORTAL
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {/* Clock */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                <CalendarTodayIcon sx={{ fontSize: 15, color: '#94a3b8' }} />
                <span>{formattedDate}</span>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                <AccessTimeIcon sx={{ fontSize: 15, color: '#94a3b8' }} />
                <span>{formattedTime}</span>
              </Box>
            </Box>

            {/* Notification Bell */}
            <IconButton onClick={handleBellClick} size="medium" sx={{ color: '#64748b', bgcolor: '#f8fafc', p: 1, '&:hover': { bgcolor: '#f1f5f9' } }}>
              <Badge badgeContent={unreadCount} color="error" sx={{ '& .MuiBadge-badge': { fontWeight: 'bold' } }}>
                <NotificationsIcon sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>

            {/* Profile Avatar */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, borderLeft: '1px solid #e2e8f0', pl: 3.5 }}>
              <Avatar src={headerPhotoUrl || undefined} alt={`${mrName} profile photo`} sx={{ bgcolor: '#d32f2f', fontWeight: 800, width: 36, height: 36, fontSize: '0.95rem' }}>
                {mrName.charAt(0)}
              </Avatar>
              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b', lineHeight: 1.2 }}>
                  {mrName}
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, fontSize: '0.72rem' }}>
                  Code: {mrCode}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Mobile Header */}
        <Box sx={{ 
          display: { xs: 'flex', md: 'none' },
          flexDirection: 'column',
          bgcolor: '#ffffff',
          boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
          borderBottom: '4px solid #d32f2f',
          zIndex: 10
        }}>
          {/* Top Row with Hamburger, Logo & Bell */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.2 }}>
            <IconButton onClick={handleDrawerToggle} sx={{ color: '#d32f2f' }}>
              <MenuIcon />
            </IconButton>
            
            <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: '40px', width: 'auto' }} />
            
            <IconButton onClick={handleBellClick} sx={{ color: '#d32f2f' }}>
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Box>
          
          {/* Bottom Title block */}
          <Box sx={{ textAlign: 'center', pb: 2, pt: 0.5, px: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 900, display: 'flex', justifyContent: 'center', gap: 0.5, letterSpacing: -0.5 }}>
              <span style={{ color: '#d32f2f' }}>SCD</span>
              <span style={{ color: '#0d47a1' }}>HomoeoLink</span>
            </Typography>
            <Typography variant="caption" sx={{ bgcolor: 'rgba(211, 47, 47, 0.1)', color: '#d32f2f', fontSize: '0.62rem', fontWeight: 900, px: 1, py: 0.2, borderRadius: 1, mt: 0.5, display: 'inline-block' }}>
              MR PORTAL
            </Typography>
            <Typography variant="body2" sx={{ color: '#718096', fontWeight: 600, fontSize: '0.65rem', mt: 0.8 }}>
              Medical Representative Order & Challan Management Portal
            </Typography>
          </Box>
        </Box>

        {/* -------------------- MAIN CONTENT VIEW PORT -------------------- */}
        <Box sx={{ flexGrow: 1, px: { xs: 2.5, md: 4 }, py: 3, width: '100%', zIndex: 1, position: 'relative' }}>
          
          {/* ========================================================================= */}
          {/* 1. DASHBOARD VIEW TAB */}
          {/* ========================================================================= */}
          {activeTab === 'dashboard' && (
            <Box>
              {/* Welcome Banner Card */}
              <Card sx={{ 
                background: 'linear-gradient(135deg, #b71c1c 0%, #d32f2f 100%)', 
                color: 'white', 
                borderRadius: 4, 
                mb: 4.5, 
                boxShadow: '0 10px 25px -5px rgba(211, 47, 47, 0.25), 0 8px 10px -6px rgba(211, 47, 47, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Box sx={{
                  position: 'absolute',
                  right: '-10%',
                  top: '-30%',
                  width: '320px',
                  height: '320px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)',
                  pointerEvents: 'none'
                }} />

                <CardContent sx={{ p: { xs: 3, md: 4.5 } }}>
                  <Grid container alignItems="center" spacing={3}>
                    <Grid item xs={12} sm={8}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                        <Avatar src={headerPhotoUrl || undefined} alt={`${mrName} profile photo`} sx={{ 
                          bgcolor: 'rgba(255,255,255,0.15)', 
                          color: 'white', 
                          width: { xs: 56, md: 68 }, 
                          height: { xs: 56, md: 68 }, 
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                          border: '2px solid rgba(255,255,255,0.2)'
                        }}>
                          <PersonIcon sx={{ fontSize: { xs: 32, md: 38 } }} />
                        </Avatar>
                        <Box sx={{ textAlign: 'left' }}>
                          <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, opacity: 0.75, fontWeight: 700, fontSize: '0.7rem' }}>
                            Welcome Back,
                          </Typography>
                          <Typography variant="h4" sx={{ fontWeight: 900, fontSize: { xs: '1.4rem', md: '1.9rem' }, mt: 0.3, letterSpacing: -0.5 }}>
                            {mrName}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            bgcolor: 'rgba(255,255,255,0.12)', 
                            border: '1px solid rgba(255,255,255,0.18)',
                            px: 1.5, 
                            py: 0.4, 
                            borderRadius: 1.5, 
                            mt: 1.2, 
                            display: 'inline-block', 
                            fontWeight: 700, 
                            fontSize: '0.72rem',
                            letterSpacing: 0.3
                          }}>
                            MR Code: {mrCode}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                    
                    {/* Calendar Card Block */}
                    <Grid item xs={12} sm={4} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
                      <Box sx={{ 
                        backdropFilter: 'blur(8px)',
                        background: 'rgba(255, 255, 255, 0.08)', 
                        border: '1px solid rgba(255, 255, 255, 0.15)', 
                        borderRadius: 3, 
                        p: 2.2, 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 2,
                        minWidth: { xs: '100%', sm: '190px' },
                        textAlign: 'left',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                      }}>
                        <CalendarTodayIcon sx={{ fontSize: 24, color: 'rgba(255,255,255,0.9)' }} />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.88rem', letterSpacing: 0.1 }}>
                            {formattedDate}
                          </Typography>
                          <Typography variant="caption" sx={{ opacity: 0.8, fontWeight: 600, fontSize: '0.72rem' }}>
                            {formattedDay}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Quick Access Menu Cards */}
              <Grid container spacing={{ xs: 2, md: 4 }}>
                
                {/* Card 1: Place New Order */}
                <Grid item xs={12} sm={6} sx={{ display: 'flex', width: { xs: '100%', sm: 'unset' } }}>
                  <Card 
                    onClick={() => navigateTab('party_list')}
                    sx={{ 
                      width: '100%',
                      height: '100%', 
                      cursor: 'pointer',
                      border: '1px solid #f1f5f9',
                      borderRadius: 4,
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
                      transition: 'all 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-6px)',
                        borderColor: '#fca5a5',
                        boxShadow: '0 12px 20px -3px rgba(211, 47, 47, 0.08), 0 4px 6px -2px rgba(211, 47, 47, 0.03)',
                        '& .icon-box': {
                          bgcolor: '#fef2f2',
                          color: '#ef4444'
                        },
                        '& .arrow-icon': {
                          transform: 'translateX(4px)',
                          color: '#ef4444'
                        }
                      }
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2.5, md: 5 }, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', height: '100%', minHeight: '210px' }}>
                      <Box 
                        className="icon-box"
                        sx={{ 
                          bgcolor: '#fff5f5', 
                          color: '#d32f2f', 
                          borderRadius: '24px', 
                          p: 2, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          mb: 3,
                          width: 68,
                          height: 68,
                          transition: 'all 0.25s ease',
                          boxShadow: '0 2px 8px rgba(211, 47, 47, 0.05)'
                        }}
                      >
                        <AssignmentIcon sx={{ fontSize: 30 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.2rem', letterSpacing: 0.2 }}>
                        Place New Order
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', mt: 1, fontWeight: 500, fontSize: '0.85rem', lineHeight: 1.5 }}>
                        Create and submit new orders instantly
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 3, color: '#94a3b8', fontWeight: 700, fontSize: '0.8rem' }}>
                        <span>Launch Module</span>
                        <ChevronRightIcon 
                          className="arrow-icon"
                          sx={{ fontSize: 16, transition: 'all 0.25s ease' }} 
                        />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Card 2: Payments */}
                <Grid item xs={12} sm={6} sx={{ display: 'flex', width: { xs: '100%', sm: 'unset' } }}>
                  <Card 
                    onClick={() => navigateTab('party_list')}
                    sx={{ 
                      width: '100%',
                      height: '100%', 
                      cursor: 'pointer',
                    border: '1px solid #f1f5f9',
                    borderRadius: 4,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
                    transition: 'all 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      borderColor: '#c084fc',
                      boxShadow: '0 12px 20px -3px rgba(74, 20, 140, 0.08), 0 4px 6px -2px rgba(74, 20, 140, 0.03)',
                      '& .icon-box': {
                        bgcolor: '#faf5ff',
                        color: '#8b5cf6'
                      },
                      '& .arrow-icon': {
                        transform: 'translateX(4px)',
                        color: '#8b5cf6'
                      }
                    }
                  }}>
                    <CardContent sx={{ p: { xs: 2.5, md: 5 }, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', height: '100%', minHeight: '210px' }}>
                      <Box 
                        className="icon-box"
                        sx={{ 
                          bgcolor: '#faf5ff', 
                          color: '#4a148c', 
                          borderRadius: '24px', 
                          p: 2, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          mb: 3,
                          width: 68,
                          height: 68,
                          transition: 'all 0.25s ease',
                          boxShadow: '0 2px 8px rgba(74, 20, 140, 0.05)'
                        }}
                      >
                        <PaymentIcon sx={{ fontSize: 30 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.2rem', letterSpacing: 0.2 }}>
                        Payments
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', mt: 1, fontWeight: 500, fontSize: '0.85rem', lineHeight: 1.5 }}>
                        View payment history and details
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 3, color: '#94a3b8', fontWeight: 700, fontSize: '0.8rem' }}>
                        <span>Launch Module</span>
                        <ChevronRightIcon 
                          className="arrow-icon"
                          sx={{ fontSize: 16, transition: 'all 0.25s ease' }} 
                        />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

              </Grid>

              {/* Need Help Banner */}
              <Box sx={{ mt: 7, p: 2, display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', pt: 4 }}>
                <Button
                  variant="text"
                  startIcon={<HeadphonesIcon sx={{ fontSize: 16 }} />}
                  sx={{ color: '#64748b', textTransform: 'none', fontWeight: 700, fontSize: '0.82rem', '&:hover': { color: '#d32f2f' } }}
                  onClick={() => alert('Redirecting to customer support line...')}
                >
                  Need Help? Contact Support
                </Button>
              </Box>
            </Box>
          )}

          {/* ========================================================================= */}
          {/* 2. PARTY LIST VIEW TAB */}
          {/* ========================================================================= */}
          {activeTab === 'party_list' && (
            <PartyList 
              mrName={mrName}
              mrCode={mrCode}
              formattedDate={formattedDate}
              formattedDay={formattedDay}
              onSelectParty={handleSelectPartyForOrder}
            />
          )}

          {/* ========================================================================= */}
          {/* 3. PLACE ORDER VIEW TAB */}
          {/* ========================================================================= */}
          {activeTab === 'place_order' && (
            <PlaceOrder 
              partyDetails={partyDetails}
              setActiveTab={navigateTab}
              mrName={mrName}
              mrCode={mrCode}
              backTab="my_orders"
            />
          )}

          {/* ========================================================================= */}
          {/* 3b. MY ORDERS VIEW TAB */}
          {/* ========================================================================= */}
          {activeTab === 'my_orders' && (
            <MyOrders mrCode={mrCode} />
          )}

          {/* ========================================================================= */}
          {/* 3c. MY PAYMENTS VIEW TAB */}
          {/* ========================================================================= */}
          {activeTab === 'my_payments' && (
            <MyPayments mrCode={mrCode} />
          )}

          {/* ========================================================================= */}
          {/* 4. PAYMENTS VIEW TAB */}
          {/* ========================================================================= */}
          {activeTab === 'payments' && (
            <Payments 
              partyDetails={partyDetails}
              setActiveTab={navigateTab}
              mrName={mrName}
              mrCode={mrCode}
              redirectTab="my_payments"
            />
          )}

        </Box>

        {/* -------------------- FOOTER STRIP -------------------- */}
        <Box sx={{ 
          bgcolor: '#d32f2f', 
          color: 'white', 
          px: { xs: 2, md: 4 }, 
          py: 2.2, 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: { xs: 'center', md: 'space-between' }, 
          alignItems: 'center',
          gap: { xs: 1.5, md: 2 },
          zIndex: 2,
          boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
          textAlign: 'center',
          mt: 'auto'
        }}>
          {/* Left Side: Authorized Access */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: { xs: '100%', md: 'auto' } }}>
            <LockIcon sx={{ fontSize: 17 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.78rem', letterSpacing: 0.5 }}>
              Authorized Access Only
            </Typography>
          </Box>

          {/* Center: Copyright */}
          <Typography variant="caption" sx={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 500, textAlign: 'center', flexGrow: 1, minWidth: { xs: 'auto', md: '280px' }, width: { xs: '100%', md: 'auto' } }}>
            © 2025 Dr. S.C. Deb Homoeo Research Laboratory (Pvt) Ltd. All Rights Reserved.
          </Typography>

          {/* Right Side: Slogan */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: { xs: '100%', md: 'auto' } }}>
            <Box sx={{ width: 6, height: 6, bgcolor: 'white', borderRadius: '50%', display: { xs: 'none', md: 'block' } }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.78rem', letterSpacing: 0.5 }}>
              Quality | Trust | Care
            </Typography>
          </Box>
        </Box>

      </Box>

      {/* Real-time Notifications Popover Menu */}
      <Menu
        anchorEl={notiAnchorEl}
        open={Boolean(notiAnchorEl)}
        onClose={handleNotiClose}
        PaperProps={{
          sx: {
            width: 340,
            maxHeight: 450,
            boxShadow: '0 10px 30px -5px rgba(0,0,0,0.1), 0 8px 20px -6px rgba(0,0,0,0.05)',
            borderRadius: 3,
            mt: 1.5,
            border: '1px solid #e2e8f0',
            overflow: 'hidden'
          }
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <Typography sx={{ fontWeight: 800, color: '#0f172a', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 1 }}>
            Notifications
            {unreadCount > 0 && (
              <Box sx={{ bgcolor: '#ef4444', color: 'white', fontSize: '0.68rem', fontWeight: 900, px: 1, py: 0.2, borderRadius: '50%', minWidth: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {unreadCount}
              </Box>
            )}
          </Typography>
          {unreadCount > 0 && (
            <Button 
              size="small" 
              onClick={handleMarkAllRead} 
              sx={{ textTransform: 'none', fontWeight: 800, fontSize: '0.72rem', color: '#d32f2f', p: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }}
            >
              Mark all read
            </Button>
          )}
        </Box>
        
        <Box sx={{ maxHeight: 380, overflowY: 'auto' }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center', color: '#94a3b8' }}>
              <NotificationsIcon sx={{ fontSize: 32, mb: 1, color: '#cbd5e1' }} />
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 600 }}>No notifications yet</Typography>
            </Box>
          ) : (
            notifications.map((n) => {
              const isUnread = !n.isRead;
              const formattedTime = new Date(n.createdAt).toLocaleString('en-GB');
              return (
                <MenuItem
                  key={n.id}
                  onClick={() => handleNotificationItemClick(n)}
                  sx={{
                    whiteSpace: 'normal',
                    bgcolor: isUnread ? 'rgba(211, 47, 47, 0.02)' : 'transparent',
                    borderLeft: isUnread ? '4px solid #d32f2f' : '4px solid transparent',
                    py: 1.6,
                    px: 2.2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 0.5,
                    borderBottom: '1px solid #f1f5f9',
                    '&:hover': { bgcolor: '#f8fafc' }
                  }}
                >
                  <Typography sx={{ fontWeight: 900, color: n.type === 'error' ? '#ef4444' : (n.type === 'success' ? '#16a34a' : '#2563eb'), textTransform: 'uppercase', fontSize: '0.62rem', letterSpacing: 0.5 }}>
                    {n.title}
                  </Typography>
                  <Typography sx={{ fontSize: '0.76rem', color: '#334155', fontWeight: isUnread ? 800 : 500, lineHeight: 1.4 }}>
                    {n.message}
                  </Typography>
                  <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', mt: 0.5, fontWeight: 600 }}>
                    {formattedTime}
                  </Typography>
                </MenuItem>
              );
            })
          )}
        </Box>
      </Menu>

    </Box>
  );
};

export default MrDashboard;
