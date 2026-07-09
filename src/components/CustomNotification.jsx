import React from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button
} from '@mui/material';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const CustomNotification = ({ open, onClose, title, message, type = 'success' }) => {
  // Theme coloring mapping
  const getColor = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'rgba(34, 197, 94, 0.09)',
          text: '#22c55e',
          btnBg: '#22c55e',
          btnHover: '#16a34a'
        };
      case 'warning':
        return {
          bg: 'rgba(245, 158, 11, 0.09)',
          text: '#f59e0b',
          btnBg: '#f59e0b',
          btnHover: '#d97706'
        };
      case 'info':
      default:
        return {
          bg: 'rgba(211, 47, 47, 0.08)',
          text: '#d32f2f',
          btnBg: '#d32f2f',
          btnHover: '#b71c1c'
        };
    }
  };

  const colors = getColor();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4.5,
          p: 1.5,
          boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
          border: '1px solid #f1f5f9',
          mx: 2 // Margin spacing on mobile devices
        }
      }}
      sx={{
        backdropFilter: 'blur(6px)',
        zIndex: 9999
      }}
    >
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', py: 4, px: 3 }}>
        
        {/* Dynamic Badge Icon */}
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 76,
          height: 76,
          borderRadius: '50%',
          mb: 3,
          bgcolor: colors.bg,
          color: colors.text
        }}>
          {type === 'success' ? (
            <TaskAltIcon sx={{ fontSize: 46 }} />
          ) : type === 'warning' ? (
            <WarningAmberIcon sx={{ fontSize: 46 }} />
          ) : (
            <InfoOutlinedIcon sx={{ fontSize: 46 }} />
          )}
        </Box>

        {/* Heading */}
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', mb: 1.5, fontSize: '1.25rem', letterSpacing: -0.2, fontFamily: 'Inter, sans-serif' }}>
          {title}
        </Typography>

        {/* Description body */}
        <Typography variant="body2" sx={{ color: '#64748b', mb: 3.5, lineHeight: 1.6, fontWeight: 600, fontSize: '0.86rem', fontFamily: 'Inter, sans-serif' }}>
          {message}
        </Typography>

        {/* Action Button */}
        <Button
          onClick={onClose}
          variant="contained"
          fullWidth
          sx={{
            bgcolor: colors.btnBg,
            color: '#ffffff',
            fontWeight: 800,
            textTransform: 'none',
            borderRadius: 3,
            py: 1.3,
            fontSize: '0.88rem',
            fontFamily: 'Inter, sans-serif',
            boxShadow: 'none',
            '&:hover': {
              bgcolor: colors.btnHover,
              boxShadow: 'none'
            }
          }}
        >
          Acknowledge
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default CustomNotification;
