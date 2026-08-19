import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  Slide,
  TextField,
  InputAdornment,
  IconButton
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import ShieldIcon from '@mui/icons-material/Shield';
import PeopleIcon from '@mui/icons-material/People';
import SpeedIcon from '@mui/icons-material/Speed';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import CloseIcon from '@mui/icons-material/Close';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import FavoriteIcon from '@mui/icons-material/Favorite';

// SVG Seal Logo Component for Dr. S.C. Deb Homoeo Research Laboratory
const DrScdLogoSeal = () => (
  <svg width="68" height="68" viewBox="0 0 100 100" style={{ marginRight: 12, flexShrink: 0 }}>
    {/* Outer borders */}
    <circle cx="50" cy="50" r="46" fill="none" stroke="#0d47a1" strokeWidth="3" />
    <circle cx="50" cy="50" r="42" fill="none" stroke="#d32f2f" strokeWidth="1" />
    <circle cx="50" cy="50" r="40" fill="#0d47a1" />
    
    {/* Curved Text SCDHL on Top */}
    <path id="textPathTop" d="M 16 50 A 34 34 0 0 1 84 50" fill="none" />
    <text fill="white" fontSize="8" fontWeight="bold" letterSpacing="0.8">
      <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
        SCDHL
      </textPath>
    </text>

    {/* Curved Text QUALITY OF RESEARCH on Bottom */}
    <path id="textPathBottom" d="M 84 52 A 34 34 0 0 1 16 52" fill="none" />
    <text fill="white" fontSize="5.5" fontWeight="bold" letterSpacing="0.3">
      <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
        QUALITY OF RESEARCH
      </textPath>
    </text>

    {/* Inner circular white seal */}
    <circle cx="50" cy="50" r="23" fill="white" stroke="#d32f2f" strokeWidth="1.5" />
    
    {/* Inner symbol - Mortar, Pestle and Red Cross */}
    <path d="M 45 42 L 45 46 L 39 59 A 10 10 0 0 0 61 59 L 55 46 L 55 42 Z" fill="#0d47a1" />
    <rect x="43" y="40" width="14" height="2.5" rx="1" fill="#0d47a1" />
    <rect x="48.5" y="45" width="3" height="9" fill="#d32f2f" />
    <rect x="45.5" y="48" width="9" height="3" fill="#d32f2f" />
  </svg>
);

// Portal SVG Icons
const MRLoginIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ClipboardIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" fill="white" />
    <path d="M9 12h6" />
    <path d="M9 16h6" />
    <path d="M12 8h.01" />
  </svg>
);

const PaymentIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" ry="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <path d="M6 15h2" />
    <circle cx="17" cy="15" r="2" fill="white" opacity="0.4" />
    <circle cx="19" cy="15" r="2" fill="white" opacity="0.6" />
  </svg>
);

const AdminIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="2" y1="21" x2="22" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <path d="M6 8h4v4H6z" />
    <path d="M14 8h4" />
    <path d="M14 12h4" />
  </svg>
);

const DigitalUserIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
    <path d="M9 7h6" />
    <path d="M9 11h6" />
  </svg>
);

function Home({ onLoginSuccess }) {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [loginPortal, setLoginPortal] = useState(null); // 'mr', 'order', 'payment', 'deo', 'digital'
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({ username: '', password: '' });

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDateTime.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }); // e.g. "20 May 2025"

  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }); // e.g. "11:30 AM"

  const handleOpenLogin = (portalType) => {
    setLoginPortal(portalType);
    setCredentials({ username: '', password: '' });
    setErrors({ username: '', password: '' });
    setShowPassword(false);
  };

  const handleCloseLogin = () => {
    setLoginPortal(null);
    setErrors({ username: '', password: '' });
  };

  const handleLoginSubmit = async () => {
    const newErrors = { username: '', password: '' };
    let isValid = true;

    if (!credentials.username.trim()) {
      newErrors.username = `${portalConfigs[loginPortal]?.placeholder || 'User ID'} cannot be empty`;
      isValid = false;
    }

    if (!credentials.password.trim()) {
      newErrors.password = 'Password cannot be empty';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username: credentials.username,
            password: credentials.password,
            portalType: loginPortal
          })
        });

        const data = await response.json();

        if (!response.ok) {
          const isPasswordError = data.message && data.message.toLowerCase().includes('password');
          setErrors({
            username: !isPasswordError ? (data.message || 'Login failed') : '',
            password: isPasswordError ? (data.message || 'Login failed') : ''
          });
          return;
        }

        if (onLoginSuccess) {
          onLoginSuccess(data.user.role, data.user.id, data.user.name, data.user.paymentManagementAccess, data.user.dbId, data.user.photoUrl, data.user.orderManagementAccess);
        }
        handleCloseLogin();
      } catch (err) {
        setErrors({
          username: 'Cannot connect to backend server. Make sure it is running.',
          password: ''
        });
      }
    }
  };

  // Configurations for login modals
  const portalConfigs = {
    mr: {
      title: 'ASM & General Party Log in',
      color: '#d32f2f',
      placeholder: 'USER NAME'
    },
    order: {
      title: 'Order Management Login',
      color: '#0d47a1',
      placeholder: 'Manager ID'
    },
    payment: {
      title: 'Payment Processing Login',
      color: '#2e7d32',
      placeholder: 'Accountant ID'
    },
    deo: {
      title: 'Admin Login',
      color: '#4a148c',
      placeholder: 'Admin ID'
    },
    digital: {
      title: 'Dispatch Section Login',
      color: '#e65100',
      placeholder: 'User ID'
    }
  };

  const currentConfig = loginPortal ? portalConfigs[loginPortal] : null;

  return (
    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', overflowX: 'hidden', bgcolor: '#ffffff' }}>
      
      {/* Top Header Section */}
      <Box sx={{ 
        borderBottom: '4px solid #d32f2f', 
        bgcolor: '#ffffff',
        boxShadow: '0px 4px 18px rgba(0, 0, 0, 0.05)',
        px: 3, 
        py: 1,
        display: { xs: 'none', md: 'flex' }, 
        alignItems: 'center', 
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Left Side: Logo & Company Name */}
        <Box sx={{ display: 'flex', alignItems: 'center', py: 0.5 }}>
          <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: '70px', width: 'auto', marginRight: '12px', objectFit: 'contain' }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', color: '#b71c1c', lineHeight: 1.15 }}>
            <Typography variant="body2" sx={{ fontWeight: 800, fontSize: { xs: '0.75rem', sm: '0.85rem' }, color: '#b71c1c', letterSpacing: 0.1 }}>
              DR. S.C. DEB HOMOEO
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 800, fontSize: { xs: '0.75rem', sm: '0.85rem' }, color: '#b71c1c', letterSpacing: 0.1 }}>
              RESEARCH LABORATORY (PVT) LTD.
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.62rem', color: '#555', mt: 0.2 }}>
              (BONDED & WAREHOUSE)
            </Typography>
            <Box sx={{ 
              bgcolor: '#d32f2f', 
              color: 'white', 
              fontSize: '0.52rem', 
              fontWeight: 800, 
              px: 1, 
              py: 0.15, 
              mt: 0.4,
              borderRadius: '2px',
              display: 'inline-block',
              textAlign: 'center',
              letterSpacing: 0.3,
              alignSelf: 'flex-start'
            }}>
              AN ISO 9001:2008 & G.M.P. CERTIFIED COMPANY
            </Box>
            <Typography variant="caption" sx={{ fontSize: '0.52rem', color: '#d32f2f', fontWeight: 'bold', mt: 0.3, fontStyle: 'italic', letterSpacing: 0.2 }}>
              DR. S.C. DEB'S TRULY WORLD CLASS HOMOEOPATHY
            </Typography>
          </Box>
        </Box>

        {/* Vertical divider */}
        <Box sx={{ width: '1.5px', height: '65px', bgcolor: '#e0e0e0', mx: { md: 3, lg: 4 }, display: { xs: 'none', md: 'block' } }} />

        {/* Central Portal Brand */}
        <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, textAlign: { xs: 'left', md: 'left' }, mt: { xs: 2, md: 0 }, minWidth: '220px' }}>
          <Typography variant="h4" sx={{ fontWeight: 900, fontSize: { xs: '1.6rem', md: '2.1rem' }, display: 'flex', gap: 0.8, letterSpacing: -0.5 }}>
            <span style={{ color: '#d32f2f' }}>SCD</span>
            <span style={{ color: '#0d47a1' }}>HomoeoLink</span>
          </Typography>
          <Typography variant="body2" sx={{ color: '#555', fontWeight: 600, fontSize: { xs: '0.75rem', md: '0.85rem' }, mt: 0.2 }}>
            Order Processing & Challan Management Portal
          </Typography>
        </Box>

        {/* Right Side: Date/Time & Secure Portal Shield */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          mt: { xs: 2, lg: 0 }, 
          width: { xs: '100%', lg: 'auto' }, 
          justifyContent: { xs: 'space-between', lg: 'flex-end' } 
        }}>
          {/* Date & Time display */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: { xs: 2, sm: 3 }, 
            mr: { lg: 4 }, 
            fontSize: '0.85rem', 
            color: '#333', 
            fontWeight: 700 
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
              <CalendarTodayIcon sx={{ fontSize: 16, color: '#d32f2f' }} />
              <span>{formattedDate}</span>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
              <AccessTimeIcon sx={{ fontSize: 16, color: '#d32f2f' }} />
              <span>{formattedTime}</span>
            </Box>
          </Box>

          {/* Red diagonal Secure Portal Ribbon */}
          <Box sx={{
            bgcolor: '#b71c1c',
            color: 'white',
            px: { xs: 3, sm: 4 },
            height: '84px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minWidth: '130px',
            clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)',
            textAlign: 'center',
            marginRight: { xs: '-16px', md: '-24px' },
            my: -1.5,
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)'
          }}>
            <ShieldIcon sx={{ fontSize: 24, mb: 0.2 }} />
            <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.75rem', letterSpacing: 0.5 }}>
              Secure
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.75rem', letterSpacing: 0.5, mt: -0.3 }}>
              Portal
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Mobile Header Section */}
      <Box sx={{ 
        display: { xs: 'flex', md: 'none' },
        flexDirection: 'column',
        alignItems: 'center',
        borderBottom: '4px solid #d32f2f', 
        bgcolor: '#ffffff',
        boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
        p: 2,
        textAlign: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Logo at top */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 1.5 }}>
          <img src={drScdLogoImg} alt="DR. S.C. DEB Logo" style={{ height: '55px', width: 'auto', marginBottom: '8px', objectFit: 'contain' }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', color: '#b71c1c', alignItems: 'center', lineHeight: 1.15 }}>
            <Typography variant="body2" sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#b71c1c', letterSpacing: 0.1 }}>
              DR. S.C. DEB HOMOEO
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#b71c1c', letterSpacing: 0.1 }}>
              RESEARCH LABORATORY (PVT) LTD.
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.55rem', color: '#555' }}>
              (BONDED & WAREHOUSE)
            </Typography>
            <Box sx={{ 
              bgcolor: '#d32f2f', 
              color: 'white', 
              fontSize: '0.45rem', 
              fontWeight: 800, 
              px: 1, 
              py: 0.1, 
              mt: 0.3,
              borderRadius: '2px',
              textAlign: 'center',
              letterSpacing: 0.2,
            }}>
              AN ISO 9001:2008 & G.M.P. CERTIFIED COMPANY
            </Box>
          </Box>
        </Box>
        
        {/* App Title */}
        <Typography variant="h5" sx={{ fontWeight: 900, display: 'flex', gap: 0.5, letterSpacing: -0.5 }}>
          <span style={{ color: '#d32f2f' }}>SCD</span>
          <span style={{ color: '#0d47a1' }}>HomoeoLink</span>
        </Typography>
        <Typography variant="caption" sx={{ color: '#555', fontWeight: 600, fontSize: '0.65rem', mt: 0.2 }}>
          Medical Representative Order & Challan Management Portal
        </Typography>
      </Box>

      {/* Main Section with curved background image on the left */}
      <Box sx={{ flexGrow: 1, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 2, md: 6 }, py: 6, zIndex: 1 }}>
        


        {/* Homeopathy Background Image on the left (faded, no borders/curves) */}
        <Box sx={{
          position: 'absolute',
          top: -300,
          left: -80,
          bottom: 0,
          width: '450px',
          backgroundImage: 'url(/homoeo_bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'left center',
          opacity: 0.85,
          zIndex: 0,
          pointerEvents: 'none',
          maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)',
          display: { xs: 'none', md: 'block' }
        }} />

        {/* Welcome Text Section (Desktop only) */}
        <Box sx={{ textAlign: 'center', mb: 6, zIndex: 1, position: 'relative', display: { xs: 'none', md: 'block' } }}>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 800, fontSize: { xs: '2rem', md: '2.8rem' }, letterSpacing: -0.5, mb: 1 }}>
            <span style={{ color: '#2d3748' }}>Welcome to </span>
            <span style={{ color: '#d32f2f' }}>SCD</span>
            <span style={{ color: '#0d47a1' }}> HomoeoLink</span>
          </Typography>
          <Typography variant="body1" sx={{ color: '#4a5568', fontWeight: 500, fontSize: { xs: '0.9rem', md: '1.05rem' } }}>
            A unified platform for Medical Representatives, Orders, Payments & Operations
          </Typography>
        </Box>

        {/* 4 Login Portal Cards (Desktop only) */}
        <Box sx={{ maxWidth: '1200px', mx: 'auto', width: '100%', zIndex: 1, position: 'relative', mb: 6, display: { xs: 'none', md: 'block' } }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' }, 
            gap: 3.5, 
            justifyContent: 'center',
            alignItems: 'stretch',
            width: '100%'
          }}>
            
            {/* Card 1: MR LOGIN */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 12px 24px rgba(211, 47, 47, 0.15)'
                }
              }}>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 3 }}>
                  <Box sx={{ 
                    bgcolor: '#d32f2f', 
                    width: 76, 
                    height: 76, 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mb: 2.5,
                    boxShadow: '0 4px 10px rgba(211, 47, 47, 0.3)'
                  }}>
                    <MRLoginIcon />
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '1.1rem', letterSpacing: 0.3 }}>
                     SALES DASHBOARD
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096', mt: 1, minHeight: '40px', fontWeight: 500 }}>
                    Login for ASM and General Party
                  </Typography>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={() => handleOpenLogin('mr')}
                    sx={{ 
                      mt: 4, 
                      bgcolor: '#d32f2f', 
                      color: 'white',
                      fontWeight: 'bold',
                      py: 1.1,
                      '&:hover': { bgcolor: '#b71c1c' }
                    }}
                  >
                    Login Now &nbsp;&nbsp;➔
                  </Button>
                </CardContent>
              </Card>
            </Box>

            {/* Card 2: ORDER MANAGEMENT */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 12px 24px rgba(13, 71, 161, 0.15)'
                }
              }}>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 3 }}>
                  <Box sx={{ 
                    bgcolor: '#0d47a1', 
                    width: 76, 
                    height: 76, 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mb: 2.5,
                    boxShadow: '0 4px 10px rgba(13, 71, 161, 0.3)'
                  }}>
                    <ClipboardIcon />
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 800, color: '#0d47a1', fontSize: '1.1rem', letterSpacing: 0.3 }}>
                    ORDER MANAGEMENT
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096', mt: 1, minHeight: '40px', fontWeight: 500 }}>
                    Order Processing & Management System
                  </Typography>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={() => handleOpenLogin('order')}
                    sx={{ 
                      mt: 4, 
                      bgcolor: '#0d47a1', 
                      color: 'white',
                      fontWeight: 'bold',
                      py: 1.1,
                      '&:hover': { bgcolor: '#0a3c85' }
                    }}
                  >
                    Login Now &nbsp;&nbsp;➔
                  </Button>
                </CardContent>
              </Card>
            </Box>

            {/* Card 3: PAYMENT MANAGEMENT */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 12px 24px rgba(46, 125, 50, 0.15)'
                }
              }}>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 3 }}>
                  <Box sx={{ 
                    bgcolor: '#2e7d32', 
                    width: 76, 
                    height: 76, 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mb: 2.5,
                    boxShadow: '0 4px 10px rgba(46, 125, 50, 0.3)'
                  }}>
                    <PaymentIcon />
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 800, color: '#2e7d32', fontSize: '1.1rem', letterSpacing: 0.3 }}>
                    PAYMENT MANAGEMENT
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096', mt: 1, minHeight: '40px', fontWeight: 500 }}>
                    Payment Processing & Reconciliation System
                  </Typography>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={() => handleOpenLogin('payment')}
                    sx={{ 
                      mt: 4, 
                      bgcolor: '#2e7d32', 
                      color: 'white',
                      fontWeight: 'bold',
                      py: 1.1,
                      '&:hover': { bgcolor: '#235f26' }
                    }}
                  >
                    Login Now &nbsp;&nbsp;➔
                  </Button>
                </CardContent>
              </Card>
            </Box>

            {/* Card 4: ADMIN */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 12px 24px rgba(74, 20, 140, 0.15)'
                }
              }}>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 3 }}>
                  <Box sx={{ 
                    bgcolor: '#4a148c', 
                    width: 76, 
                    height: 76, 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mb: 2.5,
                    boxShadow: '0 4px 10px rgba(74, 20, 140, 0.3)'
                  }}>
                    <AdminIcon />
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 800, color: '#4a148c', fontSize: '1.1rem', letterSpacing: 0.3 }}>
                    ADMIN
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096', mt: 1, minHeight: '40px', fontWeight: 500 }}>
                    Admin Management System
                  </Typography>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={() => handleOpenLogin('deo')}
                    sx={{ 
                      mt: 4, 
                      bgcolor: '#4a148c', 
                      color: 'white',
                      fontWeight: 'bold',
                      py: 1.1,
                      '&:hover': { bgcolor: '#380e6b' }
                    }}
                  >
                    Login Now &nbsp;&nbsp;➔
                  </Button>
                </CardContent>
              </Card>
            </Box>

          </Box>

          {/* Card 5: DIGITAL USER (separate row) */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Box sx={{ width: 280, display: 'flex', flexDirection: 'column' }}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 12px 24px rgba(230, 81, 0, 0.15)'
                }
              }}>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 3 }}>
                  <Box sx={{ 
                    bgcolor: '#e65100', 
                    width: 76, 
                    height: 76, 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mb: 2.5,
                    boxShadow: '0 4px 10px rgba(230, 81, 0, 0.3)'
                  }}>
                    <DigitalUserIcon />
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 800, color: '#e65100', fontSize: '1.1rem', letterSpacing: 0.3 }}>
                    DISPATCH SECTION
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096', mt: 1, minHeight: '40px', fontWeight: 500 }}>
                     Login for Dispatch Section
                  </Typography>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={() => handleOpenLogin('digital')}
                    sx={{ 
                      mt: 4, 
                      bgcolor: '#e65100', 
                      color: 'white',
                      fontWeight: 'bold',
                      py: 1.1,
                      '&:hover': { bgcolor: '#bf360c' }
                    }}
                  >
                    Login Now &nbsp;&nbsp;➔
                  </Button>
                </CardContent>
              </Card>
            </Box>
          </Box>

        </Box>

        {/* Mobile Login List Items (display on mobile only) */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column', gap: 2.2, zIndex: 1, width: '100%', mb: 4, mt: 1 }}>
          
          {/* Mobile Card 1: MR LOGIN */}
          <Box 
            onClick={() => handleOpenLogin('mr')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: '#ffffff',
              borderRadius: '8px',
              borderLeft: '5px solid #d32f2f',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
              p: 2,
              cursor: 'pointer',
              transition: 'transform 0.1s ease',
              '&:active': { transform: 'scale(0.98)' }
            }}
          >
            <Box sx={{ 
              bgcolor: '#d32f2f', 
              width: 48, 
              height: 48, 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              mr: 2,
              flexShrink: 0
            }}>
              <MRLoginIcon />
            </Box>
            <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.92rem', lineHeight: 1.2 }}>
                SALES DASHBOARD
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', fontWeight: 600 }}>
                Login for ASM and General Party
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: '#d32f2f' }} />
          </Box>

          {/* Mobile Card 2: ORDER MANAGEMENT */}
          <Box 
            onClick={() => handleOpenLogin('order')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: '#ffffff',
              borderRadius: '8px',
              borderLeft: '5px solid #0d47a1',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
              p: 2,
              cursor: 'pointer',
              transition: 'transform 0.1s ease',
              '&:active': { transform: 'scale(0.98)' }
            }}
          >
            <Box sx={{ 
              bgcolor: '#0d47a1', 
              width: 48, 
              height: 48, 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              mr: 2,
              flexShrink: 0
            }}>
              <ClipboardIcon />
            </Box>
            <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0d47a1', fontSize: '0.92rem', lineHeight: 1.2 }}>
                ORDER MANAGEMENT
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', fontWeight: 600 }}>
                Order Processing & Management System
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: '#0d47a1' }} />
          </Box>

          {/* Mobile Card 3: PAYMENT MANAGEMENT */}
          <Box 
            onClick={() => handleOpenLogin('payment')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: '#ffffff',
              borderRadius: '8px',
              borderLeft: '5px solid #2e7d32',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
              p: 2,
              cursor: 'pointer',
              transition: 'transform 0.1s ease',
              '&:active': { transform: 'scale(0.98)' }
            }}
          >
            <Box sx={{ 
              bgcolor: '#2e7d32', 
              width: 48, 
              height: 48, 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              mr: 2,
              flexShrink: 0
            }}>
              <PaymentIcon />
            </Box>
            <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#2e7d32', fontSize: '0.92rem', lineHeight: 1.2 }}>
                PAYMENT MANAGEMENT
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', fontWeight: 600 }}>
                Payment Processing & Reconciliation System
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: '#2e7d32' }} />
          </Box>

          {/* Mobile Card 4: DEO ADMIN */}
          <Box 
            onClick={() => handleOpenLogin('deo')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: '#ffffff',
              borderRadius: '8px',
              borderLeft: '5px solid #4a148c',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
              p: 2,
              cursor: 'pointer',
              transition: 'transform 0.1s ease',
              '&:active': { transform: 'scale(0.98)' }
            }}
          >
            <Box sx={{ 
              bgcolor: '#4a148c', 
              width: 48, 
              height: 48, 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              mr: 2,
              flexShrink: 0
            }}>
              <AdminIcon />
            </Box>
            <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#4a148c', fontSize: '0.92rem', lineHeight: 1.2 }}>
                DEO ADMIN
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', fontWeight: 600 }}>
                Data Entry Operations Management System
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: '#4a148c' }} />
          </Box>

          {/* Mobile Card 5: DIGITAL USER */}
          <Box 
            onClick={() => handleOpenLogin('digital')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: '#ffffff',
              borderRadius: '8px',
              borderLeft: '5px solid #e65100',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
              p: 2,
              cursor: 'pointer',
              transition: 'transform 0.1s ease',
              '&:active': { transform: 'scale(0.98)' }
            }}
          >
            <Box sx={{ 
              bgcolor: '#e65100', 
              width: 48, 
              height: 48, 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              mr: 2,
              flexShrink: 0
            }}>
              <DigitalUserIcon />
            </Box>
            <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#e65100', fontSize: '0.92rem', lineHeight: 1.2 }}>
                DIGITAL USER
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', fontWeight: 600 }}>
                Digital Platform Access & Management System
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: '#e65100' }} />
          </Box>

        </Box>
        <Box sx={{ display: { xs: 'none', md: 'block' }, width: '100%', pt: 5, pb: 2, zIndex: 1, position: 'relative' }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' }, 
            gap: 3, 
            justifyContent: 'center',
            alignItems: 'stretch',
            width: '100%'
          }}>
            
            {/* Feature 1 */}
            <Box sx={{ 
              flex: 1, 
              bgcolor: '#f8fafc', 
              border: '1px solid #e2e8f0', 
              borderRadius: 3, 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: '#d32f2f',
                boxShadow: '0 8px 16px rgba(211, 47, 47, 0.05)'
              }
            }}>
              <Box sx={{ 
                bgcolor: 'rgba(211, 47, 47, 0.08)', 
                color: '#d32f2f', 
                borderRadius: '50%', 
                p: 1.5, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                width: 48,
                height: 48,
                boxShadow: '0 2px 5px rgba(211, 47, 47, 0.1)'
              }}>
                <ShieldIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#2d3748', fontSize: '0.95rem' }}>
                Secure Access
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', mt: 1, fontWeight: 500, lineHeight: 1.45 }}>
                Role-based secure login for authorized users only.
              </Typography>
            </Box>

            {/* Feature 2 */}
            <Box sx={{ 
              flex: 1, 
              bgcolor: '#f8fafc', 
              border: '1px solid #e2e8f0', 
              borderRadius: 3, 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: '#d32f2f',
                boxShadow: '0 8px 16px rgba(211, 47, 47, 0.05)'
              }
            }}>
              <Box sx={{ 
                bgcolor: 'rgba(211, 47, 47, 0.08)', 
                color: '#d32f2f', 
                borderRadius: '50%', 
                p: 1.5, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                width: 48,
                height: 48,
                boxShadow: '0 2px 5px rgba(211, 47, 47, 0.1)'
              }}>
                <PeopleIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#2d3748', fontSize: '0.95rem' }}>
                User Friendly
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', mt: 1, fontWeight: 500, lineHeight: 1.45 }}>
                Simple, intuitive and easy to use interface.
              </Typography>
            </Box>

            {/* Feature 3 */}
            <Box sx={{ 
              flex: 1, 
              bgcolor: '#f8fafc', 
              border: '1px solid #e2e8f0', 
              borderRadius: 3, 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: '#d32f2f',
                boxShadow: '0 8px 16px rgba(211, 47, 47, 0.05)'
              }
            }}>
              <Box sx={{ 
                bgcolor: 'rgba(211, 47, 47, 0.08)', 
                color: '#d32f2f', 
                borderRadius: '50%', 
                p: 1.5, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                width: 48,
                height: 48,
                boxShadow: '0 2px 5px rgba(211, 47, 47, 0.1)'
              }}>
                <SpeedIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#2d3748', fontSize: '0.95rem' }}>
                Efficient Processing
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', mt: 1, fontWeight: 500, lineHeight: 1.45 }}>
                Fast order processing & real-time updates.
              </Typography>
            </Box>

            {/* Feature 4 */}
            <Box sx={{ 
              flex: 1, 
              bgcolor: '#f8fafc', 
              border: '1px solid #e2e8f0', 
              borderRadius: 3, 
              p: 3, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: '#d32f2f',
                boxShadow: '0 8px 16px rgba(211, 47, 47, 0.05)'
              }
            }}>
              <Box sx={{ 
                bgcolor: 'rgba(211, 47, 47, 0.08)', 
                color: '#d32f2f', 
                borderRadius: '50%', 
                p: 1.5, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                width: 48,
                height: 48,
                boxShadow: '0 2px 5px rgba(211, 47, 47, 0.1)'
              }}>
                <TrendingUpIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#2d3748', fontSize: '0.95rem' }}>
                Complete Control
              </Typography>
              <Typography variant="caption" sx={{ color: '#718096', mt: 1, fontWeight: 500, lineHeight: 1.45 }}>
                Integrated management of orders, payments & data.
              </Typography>
            </Box>

          </Box>
        </Box>

        {/* 4 Bottom Features Strip (Mobile only) */}
        <Box sx={{ 
          display: { xs: 'block', md: 'none' }, 
          width: '100%', 
          pt: 3, 
          pb: 2, 
          zIndex: 1, 
          position: 'relative', 
          borderTop: '1px solid #e2e8f0' 
        }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            width: '100%',
            textAlign: 'center'
          }}>
            
            {/* Feature 1 */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, px: 0.5 }}>
              <ShieldIcon sx={{ fontSize: 24, color: '#d32f2f', mb: 0.8 }} />
              <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.66rem', color: '#2d3748', lineHeight: 1.25 }}>
                Secure System
              </Typography>
            </Box>

            {/* Feature 2 */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, px: 0.5 }}>
              <WorkspacePremiumIcon sx={{ fontSize: 24, color: '#d32f2f', mb: 0.8 }} />
              <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.66rem', color: '#2d3748', lineHeight: 1.25 }}>
                Quality Assurance
              </Typography>
            </Box>

            {/* Feature 3 */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, px: 0.5 }}>
              <FavoriteIcon sx={{ fontSize: 24, color: '#d32f2f', mb: 0.8 }} />
              <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.66rem', color: '#2d3748', lineHeight: 1.25 }}>
                Trust & Care
              </Typography>
            </Box>

            {/* Feature 4 */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, px: 0.5 }}>
              <LockIcon sx={{ fontSize: 24, color: '#d32f2f', mb: 0.8 }} />
              <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.66rem', color: '#2d3748', lineHeight: 1.25 }}>
                Authorized Access
              </Typography>
            </Box>

          </Box>
        </Box>

      </Box>

      {/* Bottom Footer Strip */}
      <Box sx={{ 
        bgcolor: '#d32f2f', 
        color: 'white', 
        px: { xs: 2, md: 4 }, 
        py: 2, 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: { xs: 'center', md: 'space-between' }, 
        alignItems: 'center',
        gap: { xs: 1.5, md: 2 },
        zIndex: 2,
        boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        {/* Left Side: Authorized Access */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: { xs: '100%', md: 'auto' } }}>
          <LockIcon sx={{ fontSize: 18 }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', fontSize: '0.78rem', letterSpacing: 0.5 }}>
            Authorized Access Only
          </Typography>
        </Box>

        {/* Center: Copyright and developer credit */}
        <Box sx={{ textAlign: 'center', flexGrow: 1, minWidth: { xs: 'auto', md: '280px' }, width: { xs: '100%', md: 'auto' } }}>
          <Typography variant="caption" component="div" sx={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 500 }}>
            © 2025 Dr. S.C. Deb Homoeo Research Laboratory (Pvt) Ltd. All Rights Reserved.
          </Typography>
          <Typography variant="caption" component="div" sx={{ fontSize: '0.68rem', opacity: 0.95, mt: 0.25 }}>
            Developed by{' '}
            <Box
              component="a"
              href="https://thinktechsoftware.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: 'inherit', fontWeight: 800, textDecoration: 'underline' }}
            >
              Thinktech Software
            </Box>
          </Typography>
        </Box>

        {/* Right Side: Slogan */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: { xs: '100%', md: 'auto' } }}>
          <Box sx={{ width: 6, height: 6, bgcolor: 'white', borderRadius: '50%', display: { xs: 'none', md: 'block' } }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', fontSize: '0.78rem', letterSpacing: 0.5 }}>
            Quality | Trust | Care
          </Typography>
        </Box>
      </Box>

      {/* ====================================================== */}
      {/* Premium Animated Login Modal                           */}
      {/* ====================================================== */}
      <Dialog 
        open={loginPortal !== null} 
        onClose={handleCloseLogin}
        maxWidth="xs"
        fullWidth
        TransitionComponent={Slide}
        TransitionProps={{ direction: 'up' }}
        PaperProps={{
          sx: { 
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 32px 64px rgba(0,0,0,0.18)',
            mx: 2
          }
        }}
        sx={{
          backdropFilter: 'blur(8px)',
          '& .MuiBackdrop-root': {
            bgcolor: 'rgba(15, 23, 42, 0.55)'
          }
        }}
      >
        {/* Colored gradient header band */}
        <Box sx={{
          background: currentConfig 
            ? `linear-gradient(135deg, ${currentConfig.color}ee 0%, ${currentConfig.color} 100%)`
            : 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)',
          px: 3.5,
          pt: 3.5,
          pb: 3,
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circle blobs */}
          <Box sx={{
            position: 'absolute', top: -20, right: -20,
            width: 100, height: 100,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.07)'
          }} />
          <Box sx={{
            position: 'absolute', bottom: -30, right: 30,
            width: 70, height: 70,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.05)'
          }} />

          {/* Close button */}
          <IconButton
            onClick={handleCloseLogin}
            size="small"
            sx={{
              position: 'absolute', top: 12, right: 12,
              color: 'rgba(255,255,255,0.75)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.12)', color: 'white' }
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>

          {/* Icon badge */}
          <Box sx={{
            width: 52, height: 52,
            bgcolor: 'rgba(255,255,255,0.18)',
            borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            mb: 2,
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(255,255,255,0.25)'
          }}>
            <LockIcon sx={{ fontSize: 26, color: 'white' }} />
          </Box>

          <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: 'white', lineHeight: 1.2, letterSpacing: -0.3 }}>
            {currentConfig?.title}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.78rem', fontWeight: 500, mt: 0.5 }}>
            Enter your credentials to access the secure module
          </Typography>
        </Box>

        {/* Form body */}
        <DialogContent sx={{ p: 3.5, bgcolor: '#ffffff' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 0.5 }}>
            <TextField
              label={currentConfig?.placeholder || 'User ID'}
              variant="outlined"
              fullWidth
              autoFocus
              value={credentials.username}
              onChange={(e) => {
                setCredentials({ ...credentials, username: e.target.value });
                if (errors.username) setErrors({ ...errors, username: '' });
              }}
              error={!!errors.username}
              helperText={errors.username}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleLoginSubmit();
                }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2.5,
                  '&.Mui-focused fieldset': { borderColor: currentConfig?.color || '#d32f2f', borderWidth: 2 }
                },
                '& label.Mui-focused': { color: currentConfig?.color || '#d32f2f' }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Box sx={{ color: currentConfig?.color || '#d32f2f', display: 'flex' }}>
                      <LockIcon sx={{ fontSize: 18 }} />
                    </Box>
                  </InputAdornment>
                ),
              }}
            />
            
            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              fullWidth
              value={credentials.password}
              onChange={(e) => {
                setCredentials({ ...credentials, password: e.target.value });
                if (errors.password) setErrors({ ...errors, password: '' });
              }}
              error={!!errors.password}
              helperText={errors.password}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleLoginSubmit();
                }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2.5,
                  '&.Mui-focused fieldset': { borderColor: currentConfig?.color || '#d32f2f', borderWidth: 2 }
                },
                '& label.Mui-focused': { color: currentConfig?.color || '#d32f2f' }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Box sx={{ color: currentConfig?.color || '#d32f2f', display: 'flex' }}>
                      <LockIcon sx={{ fontSize: 18 }} />
                    </Box>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                      {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Action buttons */}
          <Box sx={{ display: 'flex', gap: 1.5, mt: 3.5 }}>
            <Button
              onClick={handleCloseLogin}
              variant="outlined"
              fullWidth
              sx={{
                borderRadius: 2.5,
                textTransform: 'none',
                fontWeight: 700,
                color: '#64748b',
                borderColor: '#e2e8f0',
                py: 1.2,
                '&:hover': { borderColor: '#cbd5e1', bgcolor: '#f8fafc' }
              }}
            >
              Cancel
            </Button>
            <Button 
              variant="contained"
              fullWidth
              onClick={handleLoginSubmit}
              sx={{ 
                bgcolor: currentConfig?.color || '#d32f2f',
                color: 'white',
                fontWeight: 800,
                textTransform: 'none',
                borderRadius: 2.5,
                py: 1.2,
                boxShadow: `0 4px 14px ${currentConfig?.color || '#d32f2f'}55`,
                '&:hover': {
                  bgcolor: currentConfig?.color || '#d32f2f',
                  opacity: 0.9,
                  boxShadow: `0 6px 18px ${currentConfig?.color || '#d32f2f'}66`,
                }
              }}
            >
              Sign In →
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

    </Box>
  );
}

export default Home;
