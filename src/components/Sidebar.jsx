import React, { useState } from 'react';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  Collapse,
  Divider
} from '@mui/material';

import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PaymentIcon from '@mui/icons-material/Payment';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PersonIcon from '@mui/icons-material/Person';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import SettingsIcon from '@mui/icons-material/Settings';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import AddIcon from '@mui/icons-material/Add';
import DescriptionIcon from '@mui/icons-material/Description';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HelpIcon from '@mui/icons-material/Help';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import CustomNotification from './CustomNotification';

const Sidebar = ({ activeTab, onMenuClick, onLogout, role = 'mr', orderCount = 0, paymentManagementAccess = false, orderManagementAccess = false, collapsed = false, onExpand }) => {
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'info' });
  const [orderMenuOpen, setOrderMenuOpen] = useState(false);
  const [reportsMenuOpen, setReportsMenuOpen] = useState(false);
  const [partyMenuOpen, setPartyMenuOpen] = useState(false);
  const [mrMenuOpen, setMrMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [pmMenuOpen, setPmMenuOpen] = useState(false);
  const [challanMenuOpen, setChallanMenuOpen] = useState(false);

  const handleDropdownClick = (menuOpenSetter, menuOpenState) => {
    if (collapsed && onExpand) {
      onExpand();
      menuOpenSetter(true);
    } else {
      menuOpenSetter(!menuOpenState);
    }
  };

  // Auto-expand the dropdown corresponding to the active tab
  React.useEffect(() => {
    if (activeTab) {
      if (['order_management', 'order_processing', 'tracking_orders'].includes(activeTab)) {
        setOrderMenuOpen(true);
      }
      if (activeTab.startsWith('reports')) {
        setReportsMenuOpen(true);
      }
      if (['party_customer', 'add_party'].includes(activeTab)) {
        setPartyMenuOpen(true);
      }
      if (['mr_list', 'add_mr'].includes(activeTab)) {
        setMrMenuOpen(true);
      }
      if (['user_list', 'add_user'].includes(activeTab)) {
        setUserMenuOpen(true);
      }
      if (['payment_management', 'create_payment', 'select_mr_for_payment', 'select_party_for_payment'].includes(activeTab)) {
        setPmMenuOpen(true);
      }
      if (['challan_list', 'challan_entry'].includes(activeTab)) {
        setChallanMenuOpen(true);
      }
    }
  }, [activeTab]);

  const handleCloseNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
  };

  const handleItemClick = (tabId) => {
    const allowedMrTabs = ['dashboard', 'place_order', 'party_list', 'payments', 'my_orders', 'my_payments'];
    const allowedDeoTabs = [
      'dashboard',
      'order_management',
      'tracking_orders',
      'place_order',
      'order_processing',
      'party_customer',
      'reports',
      'reports_mr_submitted',
      'reports_mr_approved',
      'reports_mr_pending',
      'reports_mr_dispatched',
      'reports_mr_delivery',
      'reports_mr_cancelled',
      'reports_mgmt_overview',
      'reports_mgmt_territory',
      'reports_mgmt_mr_wise',
      'reports_mgmt_day_wise',
      'challan_list',
      'challan_entry',
      'challan_history',
      'add_party',
      'mr_list',
      'add_mr',
      'user_list',
      'add_user',
      'settings',
      'delivery_dispatch',
      'delivery_tracking',
      'transport_mgmt',
      'challan_report',
      'dispatch_report',
      'patent_item_report',
      'group_wise_sales_report',
      'payment_management',
      'create_payment',
      'select_mr_for_order',
      'select_party_for_order',
      'select_mr_for_payment',
      'select_party_for_payment',
      'territory_wise_report',
      'reports_payment',
      'dispatch_section',
      'my_dispatched_details'
    ];

    const isPartyAdmin = role === 'master_admin' || role === 'admin';
    if (tabId === 'add_party' && !isPartyAdmin) {
      setNotification({
        open: true,
        title: 'Access Denied',
        message: 'Only Master Admin and Admin are authorized to add or edit parties.',
        type: 'error'
      });
      return;
    }

    if (tabId === 'reports_payment') {
      if (role !== 'master_admin' && !(role === 'admin' && paymentManagementAccess)) {
        setNotification({
          open: true,
          title: 'Access Denied',
          message: 'Only Master Admin and authorized Admins can access the Payment Report.',
          type: 'error'
        });
        return;
      }
    }

    const isChallanOrReportTab = [
      'challan_list', 'challan_entry', 'challan_report', 'dispatch_report',
      'reports', 'reports_mr_submitted', 'reports_mr_approved', 'reports_mr_pending',
      'reports_mr_dispatched', 'reports_mr_delivery', 'reports_mr_cancelled',
      'reports_mgmt_overview', 'reports_mgmt_territory', 'reports_mgmt_mr_wise', 'reports_mgmt_day_wise'
    ].includes(tabId);

    if (isChallanOrReportTab && role === 'admin' && paymentManagementAccess && !orderManagementAccess) {
      setNotification({
        open: true,
        title: 'Access Denied',
        message: 'Admins with Payment Management Access are not permitted to access Challan & Delivery or Reports.',
        type: 'error'
      });
      return;
    }

    if (['payment_management', 'create_payment', 'select_mr_for_payment', 'select_party_for_payment'].includes(tabId)) {
      if (role === 'admin' && !paymentManagementAccess) {
        setNotification({
          open: true,
          title: 'Access Denied',
          message: 'You do not have permission to access Payment Management.',
          type: 'error'
        });
        return;
      }
    }

    if (['order_management', 'order_processing', 'tracking_orders'].includes(tabId)) {
      if (role === 'admin' && !orderManagementAccess) {
        setNotification({
          open: true,
          title: 'Access Denied',
          message: 'You do not have permission to access Order Management.',
          type: 'error'
        });
        return;
      }
    }

    const isAllowed = role === 'mr' ? allowedMrTabs.includes(tabId) : allowedDeoTabs.includes(tabId);

    if (isAllowed) {
      onMenuClick(tabId);
    } else {
      setNotification({
        open: true,
        title: 'Coming Soon!',
        message: `The ${tabId.replace('_', ' ').toUpperCase()} module is currently a visual placeholder and will be fully connected in the next integration phase.`,
        type: 'info'
      });
    }
  };

  const activeItemSx = {
    borderRadius: 2,
    color: 'white',
    bgcolor: '#d32f2f',
    py: 1,
    px: 1.5,
    '&:hover': { bgcolor: '#b71c1c', color: 'white' }
  };

  const inactiveItemSx = {
    borderRadius: 2,
    color: '#94a3b8',
    py: 1,
    px: 1.5,
    '&:hover': { bgcolor: 'rgba(255,255,255,0.02)', color: 'white' }
  };

  const activeSubItemSx = {
    borderRadius: 1.5,
    py: 0.6,
    px: 1.5,
    color: 'white',
    bgcolor: '#d32f2f',
    '&:hover': { bgcolor: '#b71c1c', color: 'white' }
  };

  const inactiveSubItemSx = {
    borderRadius: 1.5,
    py: 0.6,
    px: 1.5,
    color: '#94a3b8',
    bgcolor: 'transparent',
    '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.04)' }
  };

  if (role === 'mr') {
    const menuItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, id: 'dashboard' },
      { text: 'Party List', icon: <PeopleIcon />, id: 'party_list' },
      { text: 'Place New Order', icon: <AssignmentIcon />, id: 'place_order' },
      { text: 'My Orders', icon: <ReceiptLongIcon />, id: 'my_orders' },
      { text: 'My Payments', icon: <PaymentIcon />, id: 'my_payments' },
      { text: 'Payments', icon: <PaymentIcon />, id: 'payments' },
      // { text: 'My Profile', icon: <PersonIcon />, id: 'profile' },
    ];

    return (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f172a', color: 'white' }}>
        <Box sx={{ 
          p: collapsed ? 2 : 3, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: collapsed ? 'center' : 'flex-start',
          gap: collapsed ? 0 : 1.8, 
          borderBottom: '1px solid rgba(255,255,255,0.06)' 
        }}>
          <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: collapsed ? '28px' : '42px', width: 'auto' }} />
          {!collapsed && (
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f87171', fontSize: '0.85rem', lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
                SCD HOMOEO
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(148,163,184,0.7)', fontWeight: 700, fontSize: '0.68rem', letterSpacing: 0.3, whiteSpace: 'nowrap' }}>
                MR PORTAL
              </Typography>
            </Box>
          )}
        </Box>

        <List sx={{ px: collapsed ? 1 : 2, py: 3, flexGrow: 1 }}>
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleItemClick(item.id)}
                  title={collapsed ? item.text : ""}
                  sx={{
                    ...(isActive ? activeItemSx : inactiveItemSx),
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    px: collapsed ? 1.5 : 2
                  }}
                >
                  <ListItemIcon sx={{ color: isActive ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                    {React.cloneElement(item.icon, { sx: { fontSize: 18 } })}
                  </ListItemIcon>
                  {!collapsed && <ListItemText primary={item.text} sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ p: collapsed ? 1 : 3, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'center' }}>
          <Button
            fullWidth={!collapsed}
            variant="outlined"
            color="error"
            title={collapsed ? "Logout Session" : ""}
            onClick={onLogout}
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 700,
              py: collapsed ? 1.2 : 1.1,
              px: collapsed ? 0 : 2,
              minWidth: collapsed ? 40 : 'auto',
              fontSize: '0.85rem',
              borderColor: 'rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              display: 'flex',
              justifyContent: 'center',
              '&:hover': {
                borderColor: '#ef4444',
                bgcolor: 'rgba(239, 68, 68, 0.04)'
              }
            }}
          >
            <ExitToAppIcon sx={{ mr: collapsed ? 0 : 1 }} />
            {!collapsed && "Logout Session"}
          </Button>
        </Box>

        <CustomNotification
          open={notification.open}
          onClose={handleCloseNotification}
          title={notification.title}
          message={notification.message}
          type={notification.type}
        />
      </Box>
    );
  }

  // ─── DIGITAL USER role: Dispatch Section & My Dispatched Details ─────────────
  if (role === 'digital_user') {
    const isDispatchActive = activeTab === 'order_management';
    const isDispatchedDetailsActive = activeTab === 'my_dispatched_details';

    return (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f172a', color: 'white' }}>
        {/* Brand header */}
        <Box sx={{ 
          p: collapsed ? 2 : 2.5, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: collapsed ? 'center' : 'flex-start',
          gap: collapsed ? 0 : 1.5, 
          borderBottom: '1px solid rgba(255,255,255,0.06)' 
        }}>
          <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: collapsed ? '28px' : '42px', width: 'auto' }} />
          {!collapsed && (
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f87171', fontSize: '0.85rem', lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
                DR. S.C. DEB
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.62rem', fontWeight: 600, display: 'block', mt: 0.2, whiteSpace: 'nowrap' }}>
                DISPATCH PORTAL
              </Typography>
            </Box>
          )}
        </Box>

        {/* Nav items */}
        <Box sx={{ flexGrow: 1, px: collapsed ? 1 : 2, py: 3 }}>
          {collapsed ? (
            <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.06)' }} />
          ) : (
            <Typography variant="caption" sx={{ color: '#475569', fontWeight: 800, px: 2, fontSize: '0.68rem', letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', mb: 1.5 }}>
              Main Navigation
            </Typography>
          )}
          <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <ListItem disablePadding sx={{ display: 'block' }}>
              <ListItemButton
                onClick={() => onMenuClick('order_management')}
                title={collapsed ? 'Dispatch Section' : ''}
                sx={{
                  ...(isDispatchActive ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: isDispatchActive ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <LocalShippingIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Dispatch Section" sx={{ '& .MuiListItemText-primary': { fontSize: '13.5px !important', fontWeight: '700 !important', whiteSpace: 'nowrap' } }} />}
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ display: 'block' }}>
              <ListItemButton
                onClick={() => onMenuClick('my_dispatched_details')}
                title={collapsed ? 'My Dispatched Details' : ''}
                sx={{
                  ...(isDispatchedDetailsActive ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: isDispatchedDetailsActive ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <AssignmentIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="My Dispatched Details" sx={{ '& .MuiListItemText-primary': { fontSize: '13.5px !important', fontWeight: '700 !important', whiteSpace: 'nowrap' } }} />}
              </ListItemButton>
            </ListItem>
          </List>
        </Box>

        {/* Logout */}
        <Box sx={{ p: collapsed ? 1 : 3, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'center' }}>
          <Button
            fullWidth={!collapsed}
            variant="outlined"
            color="error"
            title={collapsed ? 'Logout Session' : ''}
            onClick={onLogout}
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 700,
              py: collapsed ? 1.2 : 1.1,
              px: collapsed ? 0 : 2,
              minWidth: collapsed ? 40 : 'auto',
              fontSize: '0.85rem',
              borderColor: 'rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              display: 'flex',
              justifyContent: 'center',
              '&:hover': {
                borderColor: '#ef4444',
                bgcolor: 'rgba(239, 68, 68, 0.04)'
              }
            }}
          >
            <ExitToAppIcon sx={{ mr: collapsed ? 0 : 1 }} />
            {!collapsed && 'Logout Session'}
          </Button>
        </Box>

        <CustomNotification open={notification.open} onClose={handleCloseNotification} title={notification.title} message={notification.message} type={notification.type} />
      </Box>
    );
  }

  // ─── PAYMENT MANAGEMENT role: restricted dropdown sidebar ───────────────────
  if (role === 'payment_management') {
    const isCreateActive = activeTab === 'create_payment' || activeTab === 'select_mr_for_payment' || activeTab === 'select_party_for_payment';
    const isListActive = activeTab === 'payment_management';
    const isPmActive = isCreateActive || isListActive;

    return (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f172a', color: 'white' }}>
        {/* Brand header */}
        <Box sx={{ 
          p: collapsed ? 2 : 2.5, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: collapsed ? 'center' : 'flex-start',
          gap: collapsed ? 0 : 1.5, 
          borderBottom: '1px solid rgba(255,255,255,0.06)' 
        }}>
          <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: collapsed ? '28px' : '42px', width: 'auto' }} />
          {!collapsed && (
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f87171', fontSize: '0.85rem', lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
                DR. S.C. DEB
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.62rem', fontWeight: 600, display: 'block', mt: 0.2, whiteSpace: 'nowrap' }}>
                PAYMENT PORTAL
              </Typography>
            </Box>
          )}
        </Box>

        {/* Nav items */}
        <Box sx={{ flexGrow: 1, px: collapsed ? 1 : 2, py: 3 }}>
          {collapsed ? (
            <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.06)' }} />
          ) : (
            <Typography variant="caption" sx={{ color: '#475569', fontWeight: 800, px: 2, fontSize: '0.68rem', letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', mb: 1.5 }}>
              Main Navigation
            </Typography>
          )}
          <List disablePadding>
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setPmMenuOpen, pmMenuOpen)}
                title={collapsed ? "Payment Management" : ""}
                sx={{
                  ...(isPmActive ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: isPmActive ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <PaymentIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Payment Management" sx={{ '& .MuiListItemText-primary': { fontSize: '13.5px !important', fontWeight: '600 !important', whiteSpace: 'nowrap' } }} />}
                {!collapsed && (pmMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16, flexShrink: 0 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16, flexShrink: 0 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={pmMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                    <ListItemButton
                      onClick={() => onMenuClick('create_payment')}
                      sx={isCreateActive ? activeSubItemSx : inactiveSubItemSx}
                    >
                      <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: isCreateActive ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                      <ListItemText primary="Create Payment" sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: isCreateActive ? '700 !important' : '500 !important' } }} />
                    </ListItemButton>

                    <ListItemButton
                      onClick={() => onMenuClick('payment_management')}
                      sx={isListActive ? activeSubItemSx : inactiveSubItemSx}
                    >
                      <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: isListActive ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                      <ListItemText primary="Payment List" sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: isListActive ? '700 !important' : '500 !important' } }} />
                    </ListItemButton>
                  </List>
                </Collapse>
              )}
            </ListItem>
          </List>
        </Box>

        {/* Logout */}
        <Box sx={{ p: collapsed ? 1 : 3, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'center' }}>
          <Button
            fullWidth={!collapsed}
            variant="outlined"
            color="error"
            title={collapsed ? "Logout Session" : ""}
            onClick={onLogout}
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 700,
              py: collapsed ? 1.2 : 1.1,
              px: collapsed ? 0 : 2,
              minWidth: collapsed ? 40 : 'auto',
              fontSize: '0.85rem',
              borderColor: 'rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              display: 'flex',
              justifyContent: 'center',
              '&:hover': {
                borderColor: '#ef4444',
                bgcolor: 'rgba(239, 68, 68, 0.04)'
              }
            }}
          >
            <ExitToAppIcon sx={{ mr: collapsed ? 0 : 1 }} />
            {!collapsed && "Logout Session"}
          </Button>
        </Box>

        <CustomNotification open={notification.open} onClose={handleCloseNotification} title={notification.title} message={notification.message} type={notification.type} />
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f172a', color: 'white' }}>
      <Box sx={{ 
        p: collapsed ? 2 : 2.5, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: collapsed ? 'center' : 'flex-start',
        gap: collapsed ? 0 : 1.5, 
        borderBottom: '1px solid rgba(255,255,255,0.06)' 
      }}>
        <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: collapsed ? '28px' : '42px', width: 'auto' }} />
        {!collapsed && (
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f87171', fontSize: '0.85rem', lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
              DR. S.C. DEB
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.62rem', fontWeight: 600, display: 'block', mt: 0.2, whiteSpace: 'nowrap' }}>
              HOMOEO RESEARCH LAB
            </Typography>
          </Box>
        )}
      </Box>

      <Box className="dark-scroll" sx={{ flexGrow: 1, overflowY: 'auto', px: collapsed ? 1 : 2, py: 2 }}>
        {collapsed ? (
          <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.06)' }} />
        ) : (
          <Typography variant="caption" sx={{ color: '#475569', fontWeight: 800, px: 2, fontSize: '0.68rem', letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', mb: 1 }}>
            Main Navigation
          </Typography>
        )}

        <List disablePadding>
          {role !== 'order_processing' && (
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleItemClick('dashboard')}
                title={collapsed ? "Dashboard" : ""}
                sx={{
                  ...(activeTab === 'dashboard' ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: activeTab === 'dashboard' ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <DashboardIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Dashboard" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
              </ListItemButton>
            </ListItem>
          )}

          {(role !== 'admin' || orderManagementAccess) && role !== 'payment_management' && (
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setOrderMenuOpen, orderMenuOpen)}
                title={collapsed ? "Order Management" : ""}
                sx={{
                  ...((activeTab === 'order_management' || activeTab === 'order_processing' || activeTab === 'tracking_orders') ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: (activeTab === 'order_management' || activeTab === 'order_processing' || activeTab === 'tracking_orders') ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <ReceiptLongIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Order Management" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
                {!collapsed && (orderMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={orderMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                    {[
                      { name: 'All Orders', id: 'order_management', showBadge: true, count: orderCount ?? 0 },
                      { name: 'Order Processing', id: 'order_processing', showBadge: false },
                      { name: 'Tracking Orders', id: 'tracking_orders', showBadge: false },
                      { name: 'Dispatched Details', id: 'my_dispatched_details', showBadge: false },
                    ].map((sub) => (
                      <ListItemButton
                        key={sub.name}
                        onClick={() => handleItemClick(sub.id)}
                        sx={activeTab === sub.id ? activeSubItemSx : inactiveSubItemSx}
                      >
                        <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: activeTab === sub.id ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                        <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: activeTab === sub.id ? '700 !important' : '500 !important' } }} />
                        {sub.showBadge && (
                          <Box sx={{
                            bgcolor: '#ef4444',
                            color: 'white',
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            px: 0.8,
                            py: 0.1,
                            borderRadius: '10px',
                            ml: 1,
                            flexShrink: 0
                          }}>
                            {sub.count.toString().padStart(2, '0')}
                          </Box>
                        )}
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </ListItem>
          )}

          {!(role === 'admin' && paymentManagementAccess && !orderManagementAccess) && (
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setChallanMenuOpen, challanMenuOpen)}
                title={collapsed ? "Challan & Delivery" : ""}
                sx={{
                  ...((activeTab === 'challan_list' || activeTab === 'challan_entry') ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: (activeTab === 'challan_list' || activeTab === 'challan_entry') ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <LocalShippingIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Challan & Delivery" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
                {!collapsed && (challanMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={challanMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                    {[
                      { name: 'Challan List', id: 'challan_list' },
                      { name: 'Order Entry in Challan', id: 'challan_entry' },
                    ].map((sub) => (
                      <ListItemButton
                        key={sub.name}
                        onClick={() => handleItemClick(sub.id)}
                        sx={activeTab === sub.id ? activeSubItemSx : inactiveSubItemSx}
                      >
                        <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: activeTab === sub.id ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                        <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: activeTab === sub.id ? '700 !important' : '500 !important' } }} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </ListItem>
          )}

          {/* Payment Management Dropdown */}
          {role !== 'order_processing' && (role !== 'admin' || paymentManagementAccess) && (
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setPmMenuOpen, pmMenuOpen)}
                title={collapsed ? "Payment Management" : ""}
                sx={{
                  ...((activeTab === 'payment_management' || activeTab === 'create_payment' || activeTab === 'select_mr_for_payment' || activeTab === 'select_party_for_payment') ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: (activeTab === 'payment_management' || activeTab === 'create_payment' || activeTab === 'select_mr_for_payment' || activeTab === 'select_party_for_payment') ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <PaymentIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Payment Management" sx={{ '& .MuiListItemText-primary': { fontSize: '13.5px !important', fontWeight: '600 !important', whiteSpace: 'nowrap' } }} />}
                {!collapsed && (pmMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16, flexShrink: 0 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16, flexShrink: 0 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={pmMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                    {[
                      { name: 'Create Payment', id: 'create_payment' },
                      { name: 'Payment List', id: 'payment_management' },
                    ].map((sub) => {
                      const isSubActive = activeTab === sub.id || (sub.id === 'create_payment' && (activeTab === 'select_mr_for_payment' || activeTab === 'select_party_for_payment'));
                      return (
                        <ListItemButton
                          key={sub.name}
                          onClick={() => handleItemClick(sub.id)}
                          sx={isSubActive ? activeSubItemSx : inactiveSubItemSx}
                        >
                          <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: isSubActive ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                          <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: isSubActive ? '700 !important' : '500 !important' } }} />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </ListItem>
          )}

          {/* User Management Dropdown */}
          {(role === 'master_admin' || role === 'admin') && (
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setUserMenuOpen, userMenuOpen)}
                title={collapsed ? "User Management" : ""}
                sx={{
                  ...((activeTab === 'user_list' || activeTab === 'add_user') ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: (activeTab === 'user_list' || activeTab === 'add_user') ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <SupervisorAccountIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="User Management" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
                {!collapsed && (userMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={userMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                    {[
                      { name: 'User List', id: 'user_list' },
                      { name: 'Add New User', id: 'add_user' }
                    ].map((sub) => (
                      <ListItemButton
                        key={sub.name}
                        onClick={() => handleItemClick(sub.id)}
                        sx={activeTab === sub.id ? activeSubItemSx : inactiveSubItemSx}
                      >
                        <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: activeTab === sub.id ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                        <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: activeTab === sub.id ? '700 !important' : '500 !important' } }} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </ListItem>
          )}

          {/* ASM and General Party Management Dropdown */}
          {(role === 'master_admin' || role === 'admin') && (
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setMrMenuOpen, mrMenuOpen)}
                title={collapsed ? "ASM and General Party Management" : ""}
                sx={{
                  ...((activeTab === 'mr_list' || activeTab === 'add_mr') ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: (activeTab === 'mr_list' || activeTab === 'add_mr') ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <AssignmentIndIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="ASM and General Party Management" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
                {!collapsed && (mrMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={mrMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                    {[
                      { name: 'MR List', id: 'mr_list' },
                      { name: 'Add New MR', id: 'add_mr' }
                    ].map((sub) => (
                      <ListItemButton
                        key={sub.name}
                        onClick={() => handleItemClick(sub.id)}
                        sx={activeTab === sub.id ? activeSubItemSx : inactiveSubItemSx}
                      >
                        <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: activeTab === sub.id ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                        <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: activeTab === sub.id ? '700 !important' : '500 !important' } }} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </ListItem>
          )}

          <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
            <ListItemButton
              onClick={() => handleDropdownClick(setPartyMenuOpen, partyMenuOpen)}
              title={collapsed ? "Party / Customer" : ""}
              sx={{
                ...((activeTab === 'party_customer' || activeTab === 'add_party') ? activeItemSx : inactiveItemSx),
                justifyContent: collapsed ? 'center' : 'flex-start',
                px: collapsed ? 1.5 : 2
              }}
            >
              <ListItemIcon sx={{ color: (activeTab === 'party_customer' || activeTab === 'add_party') ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                <PeopleIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              {!collapsed && <ListItemText primary="Party / Customer" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
              {!collapsed && (partyMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />)}
            </ListItemButton>

            {!collapsed && (
              <Collapse in={partyMenuOpen} timeout="auto" unmountOnExit>
                <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                  {[
                    { name: 'Party List', id: 'party_customer' },
                    (role === 'master_admin' || role === 'admin') && { name: 'Add New Party', id: 'add_party' }
                  ].filter(Boolean).map((sub) => (
                    <ListItemButton
                      key={sub.name}
                      onClick={() => handleItemClick(sub.id)}
                      sx={activeTab === sub.id ? activeSubItemSx : inactiveSubItemSx}
                    >
                      <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: activeTab === sub.id ? '#ef4444' : '#64748b', mr: 1, flexShrink: 0 }} />
                      <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: activeTab === sub.id ? '700 !important' : '500 !important' } }} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </ListItem>

          {!(role === 'admin' && paymentManagementAccess && !orderManagementAccess) && (
            <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
              <ListItemButton
                onClick={() => handleDropdownClick(setReportsMenuOpen, reportsMenuOpen)}
                title={collapsed ? "Order and Challan Report" : ""}
                sx={{
                  ...((activeTab === 'reports' || activeTab.startsWith('reports_')) ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: (activeTab === 'reports' || activeTab.startsWith('reports_')) ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <AssessmentIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Order and Challan Report" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
                {!collapsed && (reportsMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />)}
              </ListItemButton>

              {!collapsed && (
                <Collapse in={reportsMenuOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2.5, mt: 0.5, display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                    <Typography sx={{ color: '#475569', fontWeight: 800, fontSize: '0.68rem', mt: 1, mb: 0.5, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#ef4444' }}></span> MR Performance
                    </Typography>
                    {[
                      { name: 'Orders Submitted', id: 'reports_mr_submitted' },
                      { name: 'Pending Orders', id: 'reports_mr_pending' },
                      { name: 'Orders Approved', id: 'reports_mr_approved' },
                      { name: 'Dispatched from Lab Orders', id: 'reports_mr_dispatched' },
                      { name: 'Dispatched from Company', id: 'reports_mr_delivery' },
                      { name: 'Cancelled Orders', id: 'reports_mr_cancelled' }
                    ].map((sub) => (
                      <ListItemButton
                        key={sub.id}
                        onClick={() => handleItemClick(sub.id)}
                        sx={activeTab === sub.id ? { ...activeSubItemSx, color: 'white' } : inactiveSubItemSx}
                      >
                        <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: '600 !important' } }} />
                      </ListItemButton>
                    ))}

                    <Typography sx={{ color: '#475569', fontWeight: 800, fontSize: '0.68rem', mt: 1.5, mb: 0.5, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#ef4444' }}></span> Challan Report
                    </Typography>
                    <ListItemButton
                      onClick={() => handleItemClick('challan_report')}
                      sx={activeTab === 'challan_report' ? activeSubItemSx : inactiveSubItemSx}
                    >
                      <ListItemText primary="Challan Report" sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: '600 !important' } }} />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handleItemClick('dispatch_report')}
                      sx={activeTab === 'dispatch_report' ? activeSubItemSx : inactiveSubItemSx}
                    >
                      <ListItemText primary="Dispatched from Lab Report" sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: '600 !important' } }} />
                    </ListItemButton>

                    <Typography sx={{ color: '#475569', fontWeight: 800, fontSize: '0.68rem', mt: 1.5, mb: 0.5, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#ef4444' }}></span> Management Dashboard
                    </Typography>
                    {[
                      { name: 'Overview Dashboard', id: 'reports_mgmt_overview' },
                      { name: 'Territory-wise Analysis', id: 'reports_mgmt_territory' },
                      { name: 'MR-wise Analysis', id: 'reports_mgmt_mr_wise' },
                      { name: 'Day Wise Order Report', id: 'reports_mgmt_day_wise' }
                    ].map((sub) => (
                      <ListItemButton
                        key={sub.id}
                        onClick={() => handleItemClick(sub.id)}
                        sx={activeTab === sub.id ? { ...activeSubItemSx, color: 'white' } : inactiveSubItemSx}
                      >
                        <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: '600 !important' } }} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </ListItem>
          )}

          {/* Payment Report standalone menu item */}
          {(role === 'master_admin' || (role === 'admin' && paymentManagementAccess)) && (
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleItemClick('reports_payment')}
                title={collapsed ? "Payment Report" : ""}
                sx={{
                  ...(activeTab === 'reports_payment' ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: activeTab === 'reports_payment' ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <PaymentIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Payment Report" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
              </ListItemButton>
            </ListItem>
          )}

          {(role === 'master_admin' || role === 'admin') && (
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleItemClick('settings')}
                title={collapsed ? "Settings" : ""}
                sx={{
                  ...(activeTab === 'settings' ? activeItemSx : inactiveItemSx),
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1.5 : 2
                }}
              >
                <ListItemIcon sx={{ color: activeTab === 'settings' ? 'white' : '#64748b', minWidth: collapsed ? 0 : 32, mr: collapsed ? 0 : 0 }}>
                  <SettingsIcon sx={{ fontSize: 18 }} />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Settings" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />}
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Box>

      <Box sx={{ p: collapsed ? 1 : 2, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'center' }}>
        <Button
          fullWidth={!collapsed}
          variant="outlined"
          title={collapsed ? "Logout Session" : ""}
          onClick={onLogout}
          sx={{
            borderColor: 'rgba(255,255,255,0.1)',
            color: '#ef4444',
            textTransform: 'none',
            fontSize: '0.8rem',
            fontWeight: 700,
            py: 1,
            px: collapsed ? 0 : 2,
            minWidth: collapsed ? 40 : 'auto',
            borderRadius: 2,
            whiteSpace: 'nowrap',
            display: 'flex',
            justifyContent: 'center',
            '&:hover': {
              bgcolor: 'rgba(239, 68, 68, 0.08)',
              borderColor: '#ef4444'
            }
          }}
        >
          <ExitToAppIcon sx={{ mr: collapsed ? 0 : 1 }} />
          {!collapsed && "Logout Session"}
        </Button>
      </Box>

      <CustomNotification
        open={notification.open}
        onClose={handleCloseNotification}
        title={notification.title}
        message={notification.message}
        type={notification.type}
      />
    </Box>
  );
};

export default Sidebar;
