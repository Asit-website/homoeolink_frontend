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
  Collapse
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
import AddIcon from '@mui/icons-material/Add';
import DescriptionIcon from '@mui/icons-material/Description';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HelpIcon from '@mui/icons-material/Help';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import CustomNotification from './CustomNotification';

const Sidebar = ({ activeTab, onMenuClick, onLogout, role = 'mr' }) => {
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'info' });
  const [orderMenuOpen, setOrderMenuOpen] = useState(true);
  const [reportsMenuOpen, setReportsMenuOpen] = useState(false);

  const handleCloseNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
  };

  const handleItemClick = (tabId) => {
    const allowedMrTabs = ['dashboard', 'place_order', 'party_list', 'payments'];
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
      'reports_mr_delivery',
      'reports_mgmt_overview',
      'reports_mgmt_territory',
      'reports_mgmt_mr_wise',
      'reports_mgmt_day_wise',
      'challan_entry',
      'challan_history',
      'delivery_dispatch',
      'delivery_tracking',
      'transport_mgmt',
      'challan_report',
      'dispatch_report',
      'patent_item_report',
      'group_wise_sales_report',
      'territory_wise_report'
    ];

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
      { text: 'Payments', icon: <PaymentIcon />, id: 'payments' },
      { text: 'My Profile', icon: <PersonIcon />, id: 'profile' },
    ];

    return (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f172a', color: 'white' }}>
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: '42px', width: 'auto' }} />
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f87171', fontSize: '0.85rem', lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
              SCD HOMOEO
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(148,163,184,0.7)', fontWeight: 700, fontSize: '0.68rem', letterSpacing: 0.3, whiteSpace: 'nowrap' }}>
              MR PORTAL
            </Typography>
          </Box>
        </Box>

        <List sx={{ px: 2, py: 3, flexGrow: 1 }}>
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleItemClick(item.id)}
                  sx={isActive ? activeItemSx : inactiveItemSx}
                >
                  <ListItemIcon sx={{ color: isActive ? 'white' : '#64748b', minWidth: 32 }}>
                    {React.cloneElement(item.icon, { sx: { fontSize: 18 } })}
                  </ListItemIcon>
                  <ListItemText primary={item.text} sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ p: 3, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <Button
            fullWidth
            variant="outlined"
            color="error"
            startIcon={<ExitToAppIcon />}
            onClick={onLogout}
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 700,
              py: 1.1,
              fontSize: '0.85rem',
              borderColor: 'rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              '&:hover': {
                borderColor: '#ef4444',
                bgcolor: 'rgba(239, 68, 68, 0.04)'
              }
            }}
          >
            Logout Session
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

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0f172a', color: 'white' }}>
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: '42px', width: 'auto' }} />
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f87171', fontSize: '0.85rem', lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
            DR. S.C. DEB
          </Typography>
          <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.62rem', fontWeight: 600, display: 'block', mt: 0.2, whiteSpace: 'nowrap' }}>
            HOMOEO RESEARCH LAB
          </Typography>
        </Box>
      </Box>

      <Box className="dark-scroll" sx={{ flexGrow: 1, overflowY: 'auto', px: 2, py: 2 }}>
        <Typography variant="caption" sx={{ color: '#475569', fontWeight: 800, px: 2, fontSize: '0.68rem', letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', mb: 1 }}>
          Main Navigation
        </Typography>

        <List disablePadding>
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleItemClick('dashboard')}
              sx={activeTab === 'dashboard' ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: activeTab === 'dashboard' ? 'white' : '#64748b', minWidth: 32 }}>
                <DashboardIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="Dashboard" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
            <ListItemButton
              onClick={() => setOrderMenuOpen(!orderMenuOpen)}
              sx={(activeTab === 'order_management' || activeTab === 'order_processing' || activeTab === 'tracking_orders') ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: (activeTab === 'order_management' || activeTab === 'order_processing' || activeTab === 'tracking_orders') ? 'white' : '#64748b', minWidth: 32 }}>
                <ReceiptLongIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="Order Management" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
              {orderMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
            </ListItemButton>

            <Collapse in={orderMenuOpen} timeout="auto" unmountOnExit>
              <List disablePadding sx={{ pl: 2, mt: 0.5 }}>
                {[
                  { name: 'All Orders', id: 'order_management', showBadge: true, count: 10 },
                  { name: 'Order Processing', id: 'order_processing', showBadge: false },
                  { name: 'Tracking Orders', id: 'tracking_orders', showBadge: false },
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
          </ListItem>

          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleItemClick('party_customer')}
              sx={activeTab === 'party_customer' ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: activeTab === 'party_customer' ? 'white' : '#64748b', minWidth: 32 }}>
                <PeopleIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="Party / Customer" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleItemClick('products')}
              sx={activeTab === 'products' ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: activeTab === 'products' ? 'white' : '#64748b', minWidth: 32 }}>
                <LocalMallIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="Products" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 0.5, display: 'block' }}>
            <ListItemButton
              onClick={() => setReportsMenuOpen(!reportsMenuOpen)}
              sx={(activeTab === 'reports' || activeTab.startsWith('reports_')) ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: (activeTab === 'reports' || activeTab.startsWith('reports_')) ? 'white' : '#64748b', minWidth: 32 }}>
                <AssessmentIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="Reports" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
              {reportsMenuOpen ? <KeyboardArrowUpIcon sx={{ fontSize: 16 }} /> : <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
            </ListItemButton>

            <Collapse in={reportsMenuOpen} timeout="auto" unmountOnExit>
              <List disablePadding sx={{ pl: 2.5, mt: 0.5, display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                <Typography sx={{ color: '#475569', fontWeight: 800, fontSize: '0.68rem', mt: 1, mb: 0.5, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#ef4444' }}></span> MR Performance
                </Typography>
                {[
                  { name: 'Orders Submitted', id: 'reports_mr_submitted' },
                  { name: 'Orders Approved', id: 'reports_mr_approved' },
                  { name: 'Pending Orders', id: 'reports_mr_pending' },
                  { name: 'Delivery Report', id: 'reports_mr_delivery' }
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
          </ListItem>

          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleItemClick('user_management')}
              sx={activeTab === 'user_management' ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: activeTab === 'user_management' ? 'white' : '#64748b', minWidth: 32 }}>
                <SupervisorAccountIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="User Management" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleItemClick('settings')}
              sx={activeTab === 'settings' ? activeItemSx : inactiveItemSx}
            >
              <ListItemIcon sx={{ color: activeTab === 'settings' ? 'white' : '#64748b', minWidth: 32 }}>
                <SettingsIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              <ListItemText primary="Settings" sx={{ '& .MuiListItemText-primary': { fontSize: '14px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          </ListItem>
        </List>

        <Typography variant="caption" sx={{ color: '#475569', fontWeight: 800, px: 2, fontSize: '0.68rem', letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', mt: 3, mb: 1 }}>
          Challan & Delivery
        </Typography>

        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
          {[
            { name: 'Order Entry in Challan', id: 'challan_entry' },
            { name: 'Challan History', id: 'challan_history' },
            { name: 'Delivery / Dispatch', id: 'delivery_dispatch' },
            { name: 'Delivery Tracking', id: 'delivery_tracking' },
            { name: 'Transport Management', id: 'transport_mgmt' }
          ].map((sub) => (
            <ListItemButton
              key={sub.id}
              onClick={() => handleItemClick(sub.id)}
              sx={activeTab === sub.id ? activeItemSx : {
                borderRadius: 1.5,
                py: 0.6,
                px: 2,
                color: '#64748b',
                '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.02)' }
              }}
            >
              <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          ))}
        </List>

        <Typography variant="caption" sx={{ color: '#475569', fontWeight: 800, px: 2, fontSize: '0.68rem', letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', mt: 3, mb: 1 }}>
          Reports
        </Typography>

        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
          {[
            { name: 'Challan Report', id: 'challan_report' },
            { name: 'Dispatch Report', id: 'dispatch_report' },
            { name: 'Patent Item Report', id: 'patent_item_report' },
            { name: 'Group Wise Sales Report', id: 'group_wise_sales_report' },
            { name: 'Territory Wise Report', id: 'territory_wise_report' }
          ].map((sub) => (
            <ListItemButton
              key={sub.id}
              onClick={() => handleItemClick(sub.id)}
              sx={activeTab === sub.id ? activeItemSx : {
                borderRadius: 1.5,
                py: 0.6,
                px: 2,
                color: '#64748b',
                '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.02)' }
              }}
            >
              <ListItemText primary={sub.name} sx={{ '& .MuiListItemText-primary': { fontSize: '13px !important', fontWeight: '600 !important' } }} />
            </ListItemButton>
          ))}
        </List>
      </Box>

      <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<ExitToAppIcon />}
          onClick={onLogout}
          sx={{
            borderColor: 'rgba(255,255,255,0.1)',
            color: '#ef4444',
            textTransform: 'none',
            fontSize: '0.8rem',
            fontWeight: 700,
            py: 1,
            borderRadius: 2,
            whiteSpace: 'nowrap',
            '&:hover': {
              bgcolor: 'rgba(239, 68, 68, 0.08)',
              borderColor: '#ef4444'
            }
          }}
        >
          Logout Session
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
