import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { API_BASE_URL } from '../config';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Menu,
  MenuItem,
  Chip
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PaymentIcon from '@mui/icons-material/Payment';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';

const WarningIconSvg = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const PartyList = ({ parties: propParties, mrs = [], fetchParties, mrName, mrCode, formattedDate, formattedDay, onSelectParty, isAdmin, isMasterAdmin, onAddPartyClick, onEditPartyClick, onDeletePartyClick, userRole }) => {
  const fileInputRef = React.useRef(null);
  const [backendParties, setBackendParties] = useState(null);
  const [partiesLoading, setPartiesLoading] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);

  const handleExcelImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const data = evt.target.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        const consolidatedParties = [];
        const existingCodes = new Set(parties.map(p => (p.code || '').toString().trim().toUpperCase()));
        const generatedCodesInThisBatch = new Set();
        
        for (const sheetName of workbook.SheetNames) {
          const worksheet = workbook.Sheets[sheetName];
          const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
          
          for (let i = 0; i < rawRows.length; i++) {
            const row = rawRows[i];
            const rowNum = i + 2; // Row number in Excel sheet (1-based + 1 for header row)

            // Normalize column keys (trim, remove non-alphanumeric/spaces, convert to uppercase)
            const rowDataNormalized = {};
            Object.keys(row).forEach(key => {
              const normalizedKey = key.trim().toUpperCase().replace(/\s+/g, ' ');
              rowDataNormalized[normalizedKey] = row[key];
            });

            // Skip empty rows (no party name)
            const partyName1Val = rowDataNormalized['PARTY NAME 1'] || rowDataNormalized['PARTY NAME1'] || '';
            const partyName2Val = rowDataNormalized['PARTY NAME 2'] || rowDataNormalized['PARTY NAME2'] || '';
            const partyTypeVal = rowDataNormalized['PARTY TYPE'] || '';
            const underMrVal = rowDataNormalized['UNDER MR'] || rowDataNormalized['MR NAME'] || '';

            if (!partyName1Val.toString().trim() && !partyName2Val.toString().trim() && !partyTypeVal.toString().trim() && !underMrVal.toString().trim()) {
              // Entirely blank row, skip it
              continue;
            }

            // Mandatory Validation: Party Name 1
            if (!partyName1Val.toString().trim()) {
              alert(`Sheet "${sheetName}", Row ${rowNum}: Party Name 1 is required.`);
              return;
            }

            // Mandatory Validation: Party Name 2
            if (!partyName2Val.toString().trim()) {
              alert(`Sheet "${sheetName}", Row ${rowNum}: Party Name 2 is required.`);
              return;
            }

            // Mandatory Validation: Party Type
            const partyTypeClean = partyTypeVal.toString().trim();
            if (!partyTypeClean) {
              alert(`Sheet "${sheetName}", Row ${rowNum}: Party Type is required.`);
              return;
            }
            // Normalize party type (Shop, Doctor, General)
            let finalPartyType = 'Shop';
            const ptLower = partyTypeClean.toLowerCase();
            if (ptLower.includes('doctor') || ptLower.includes('dr')) {
              finalPartyType = 'Doctor';
            } else if (ptLower.includes('general') || ptLower.includes('gen')) {
              finalPartyType = 'General';
            } else if (ptLower.includes('shop')) {
              finalPartyType = 'Shop';
            } else {
              finalPartyType = 'Shop';
            }

            // Mandatory Validation: Under MR Name
            const mrNameClean = underMrVal.toString().trim();
            const mrNameToCheck = mrNameClean || sheetName.trim(); // fallback to Sheet Name if Under MR is empty
            if (!mrNameToCheck) {
              alert(`Sheet "${sheetName}", Row ${rowNum}: Under MR Name is required.`);
              return;
            }

            // Verify MR exists in the system
            const matchedMr = mrs.find(mr => {
              const sysNameLower = (mr.name || '').toLowerCase().replace(/^mr\s+/i, '').trim();
              const sysCodeLower = (mr.code || '').toLowerCase().trim();
              const sysFullLower = `${mr.name || ''} (${mr.code || ''})`.toLowerCase().trim();
              const checkLower = mrNameToCheck.toLowerCase().replace(/^mr\s+/i, '').trim();

              return sysNameLower === checkLower || 
                     sysCodeLower === checkLower ||
                     sysFullLower === checkLower ||
                     (mr.name || '').toLowerCase().trim() === mrNameToCheck.toLowerCase().trim();
            });

            if (!matchedMr) {
              alert(`this mr is not exist in the system: ${mrNameToCheck}`);
              return;
            }

            // Optional mappings
            const ownedNameVal = rowDataNormalized['OWNER NAME(IF SHOP)'] || rowDataNormalized['OWNER NAME'] || '--';
            const addressVal = rowDataNormalized['ADDRESS'] || '';
            const pinCodeVal = rowDataNormalized['PIN CODE'] || rowDataNormalized['PINCODE'] || '';
            const districtVal = rowDataNormalized['DISTRICE'] || rowDataNormalized['DISTRICT'] || '';
            const stateVal = rowDataNormalized['STATE'] || '';
            const countryVal = rowDataNormalized['COUNTRY'] || 'India';
            const phone1Val = rowDataNormalized['MOBILE NUMBER 1'] || rowDataNormalized['MOBILE NUMBER1'] || rowDataNormalized['PHONE'] || '';
            const phone2Val = rowDataNormalized['MOBILE NUMBER 2'] || rowDataNormalized['MOBILE NUMBER2'] || '';
            const emailVal = rowDataNormalized['EMAIL ID'] || rowDataNormalized['EMAIL'] || '--';
            const drugLicenseVal = rowDataNormalized['DRUG LICENSE NO.'] || rowDataNormalized['DRUG LICENSE'] || '--';
            const registrationNoVal = rowDataNormalized['REGISTRATION NO.'] || rowDataNormalized['REGISTRATION'] || '--';
            const gstNoVal = rowDataNormalized['GST NO.'] || rowDataNormalized['GST'] || '--';
            const panNoVal = rowDataNormalized['PAN NO.'] || rowDataNormalized['PAN'] || '--';

            // Clean address parts
            const addressParts = [];
            if (addressVal.toString().trim()) addressParts.push(addressVal.toString().trim());
            if (districtVal.toString().trim()) addressParts.push(districtVal.toString().trim());
            if (stateVal.toString().trim()) addressParts.push(stateVal.toString().trim());
            const mainAddr = addressParts.join(', ');
            const fullAddress = pinCodeVal.toString().trim() ? `${mainAddr}${mainAddr ? ' - ' : ''}${pinCodeVal.toString().trim()}` : mainAddr;

            // Generate unique code (P + 4 digits) or use the excel provided party code if unique
            let finalCode = '';
            const excelCode = (rowDataNormalized['PARTY CODE'] || rowDataNormalized['CODE'] || rowDataNormalized['CUSTOMER CODE'] || '').toString().trim().toUpperCase();
            if (excelCode && !existingCodes.has(excelCode) && !generatedCodesInThisBatch.has(excelCode)) {
              finalCode = excelCode;
            } else {
              let randomCode = '';
              let attempts = 0;
              do {
                randomCode = 'P' + Math.floor(1000 + Math.random() * 9000);
                attempts++;
              } while ((existingCodes.has(randomCode) || generatedCodesInThisBatch.has(randomCode)) && attempts < 10000);

              if (existingCodes.has(randomCode) || generatedCodesInThisBatch.has(randomCode)) {
                randomCode = 'P' + Date.now().toString().slice(-4) + Math.floor(10 + Math.random() * 90);
              }
              finalCode = randomCode;
            }
            generatedCodesInThisBatch.add(finalCode);

            consolidatedParties.push({
              name: partyName1Val.toString().toUpperCase().trim(),
              name2: (rowDataNormalized['PARTY NAME2'] || rowDataNormalized['PARTY NAME 2'] || '').toString().toUpperCase().trim(),
              code: finalCode,
              address: fullAddress || '--',
              country: countryVal.toString().trim() || 'India',
              state: stateVal.toString().trim() || '--',
              district: districtVal.toString().trim() || '--',
              pinCode: pinCodeVal.toString().trim() || '--',
              area: districtVal.toString().trim() || '--',
              phone: phone1Val.toString().trim() || '--',
              phone2: phone2Val.toString().trim() || '--',
              email: emailVal.toString().trim() || '--',
              email2: '--',
              outstanding: '₹ 0.00',
              lastOrder: 'Never',
              partyType: finalPartyType,
              ownedName: finalPartyType === 'Shop' ? ownedNameVal.toString().trim() : '--',
              mrName: `${matchedMr.name} (${matchedMr.code})`,
              mrCode: matchedMr.code,
              registrationNo: registrationNoVal.toString().trim() || '--',
              gstNo: gstNoVal.toString().trim() || '--',
              panNo: panNoVal.toString().trim() || '--',
              drugLicense: drugLicenseVal.toString().trim() || '--',
              attachments: '[]',
              status: 'Active'
            });
          }
        }

        if (consolidatedParties.length === 0) {
          alert('No valid party records found in the uploaded Excel file.');
          return;
        }

        // Display confirmation summary
        const proceed = window.confirm(`Found ${consolidatedParties.length} parties across ${workbook.SheetNames.length} sheet(s).\n\nDo you want to import them now?`);
        if (!proceed) return;

        // Post bulk save
        setPartiesLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/parties/bulk`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(consolidatedParties)
        });

        if (response.ok) {
          alert('Import completed successfully!');
          if (fetchParties) {
            await fetchParties();
          }
          // Also fetch local backend parties if loaded locally:
          const responseLocal = await fetch(`${API_BASE_URL}/api/parties`);
          if (responseLocal.ok) {
            const data = await responseLocal.json();
            setBackendParties(data);
          }
        } else {
          const errData = await response.json();
          alert(`Import failed: ${errData.message || errData.error}`);
        }
      } catch (err) {
        console.error('Error during Excel import parsing:', err);
        alert(`Failed to parse Excel file: ${err.message}`);
      } finally {
        setPartiesLoading(false);
        // Clear file input
        e.target.value = '';
      }
    };

    reader.readAsBinaryString(file);
  };

  useEffect(() => {
    if (!propParties) {
      setPartiesLoading(true);
      const fetchBackendParties = async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/api/parties`);
          if (response.ok) {
            const data = await response.json();
            setBackendParties(data);
          }
        } catch (error) {
          console.error('Error fetching parties in PartyList:', error);
        } finally {
          setPartiesLoading(false);
        }
      };
      fetchBackendParties();
    }
  }, [propParties]);

  const parties = propParties || backendParties || [];

  const isMrPortal = !isAdmin && !isMasterAdmin && userRole !== 'order_processing' && userRole !== 'payment_management' && userRole !== 'Payment' && userRole !== 'Order';
  const shouldFilterByMr = isMrPortal || userRole === 'Order' || userRole === 'Payment';

  const doesPartyBelongToMr = (party, mrName, mrCode) => {
    if (!mrName && !mrCode) return true;
    
    const searchName = (mrName || '').toLowerCase();
    const searchCode = (mrCode || '').toLowerCase();
    const cleanSearchName = searchName.replace(/^mr\s+/i, '').trim();
    
    // 1. Authoritative match on the party's mrCode column
    const partyCode = (party.mrCode || '').toLowerCase();
    if (searchCode && partyCode) {
      return partyCode === searchCode || partyCode.includes(searchCode) || searchCode.includes(partyCode);
    }
    
    // 2. Fallback for parties without mrCode: match against mrName text
    const partyMr = (party.mrName || '').toLowerCase();
    const cleanPartyMr = partyMr.replace(/^mr\s+/i, '').trim();
    
    if (searchCode && cleanPartyMr.includes(searchCode)) return true;
    if (cleanSearchName && cleanPartyMr.includes(cleanSearchName)) return true;
    
    // 3. Last resort: extract the MR code token "(MR###)" from mrName and compare
    const codeMatch = partyMr.match(/\(([^)]*mr\d+)\)/);
    if (codeMatch) {
      const extractedCode = codeMatch[1].trim().toLowerCase();
      if (searchCode && (extractedCode === searchCode || extractedCode.includes(searchCode) || searchCode.includes(extractedCode))) return true;
      if (cleanSearchName && cleanSearchName.includes(extractedCode)) return true;
    }
    
    return !!(cleanSearchName && cleanPartyMr.startsWith(cleanSearchName));
  };

  const ITEMS_PER_PAGE = 10;
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedParty, setSelectedParty] = useState(null);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [partyToDelete, setPartyToDelete] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedMrFilter, setSelectedMrFilter] = useState('');

  const uniqueMRs = Array.from(new Set(parties.map(p => p.mrName).filter(Boolean)));

  const handlePartySelect = (party) => {
    if (userRole === 'order_processing') return; // View only, no actions
    setSelectedParty(party);
    setShowActionDialog(true);
  };

  const handleLogVisit = () => {
    onSelectParty(selectedParty);
    setShowActionDialog(false);
  };

  const filteredParties = parties.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (p.name2 && p.name2.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          p.code.toLowerCase().includes(searchQuery.toLowerCase());
    if (shouldFilterByMr) {
      return matchesSearch && doesPartyBelongToMr(p, mrName, mrCode);
    }
    const matchesMr = selectedMrFilter ? p.mrName === selectedMrFilter : true;
    return matchesSearch && matchesMr;
  });

  const totalPages = Math.ceil(filteredParties.length / ITEMS_PER_PAGE);
  const paginatedParties = filteredParties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setCurrentPage(1); // reset to page 1 on search
  };


  return (
    <Box sx={{ textAlign: 'left' }}>
      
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
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Grid container alignItems="center" spacing={3}>
            <Grid item xs={12} sm={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white', width: 52, height: 52 }}>
                  <PersonIcon sx={{ fontSize: 30 }} />
                </Avatar>
                <Box>
                  <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, opacity: 0.8, fontWeight: 700, fontSize: '0.7rem' }}>
                    Welcome Back,
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.1 }}>
                    {mrName}
                  </Typography>
                  <Typography variant="caption" sx={{ bgcolor: 'rgba(255,255,255,0.15)', px: 1, py: 0.2, borderRadius: 1, mt: 0.5, display: 'inline-block', fontWeight: 700, fontSize: '0.68rem' }}>
                    {userRole ? `Role: ${userRole}` : `MR Code: ${mrCode}`}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={12} sm={4} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
              <Box sx={{ 
                background: 'rgba(255, 255, 255, 0.08)', 
                border: '1px solid rgba(255, 255, 255, 0.15)', 
                borderRadius: 3, 
                p: 1.8, 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1.5
              }}>
                <CalendarTodayIcon sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.82rem' }}>
                    {formattedDate}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.68rem' }}>
                    {formattedDay}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* SEARCH & FILTER STRIP */}
      <Box sx={{ 
        display: 'flex', 
        bgcolor: '#ffffff', 
        p: 1.5, 
        borderRadius: 2.5, 
        border: '1px solid #e2e8f0', 
        mb: 3, 
        gap: 2,
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'stretch', sm: 'center' }
      }}>
        <Box sx={{ 
          bgcolor: '#b71c1c', 
          color: 'white', 
          fontWeight: 900, 
          px: 2.5, 
          py: 1.2, 
          borderRadius: 1.5,
          fontSize: '0.82rem',
          letterSpacing: 0.5,
          textAlign: 'center',
          minWidth: '120px'
        }}>
          PARTY LIST
        </Box>
        
        {/* Search field */}
        <TextField
          placeholder="Search by Party Name / Code"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          sx={{ 
            flexGrow: 1,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              fontSize: '0.85rem',
              bgcolor: '#f8fafc'
            }
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />

        {/* Filter button */}
        {!isMrPortal && (
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ 
              color: selectedMrFilter ? '#b71c1c' : '#4a5568', 
              borderColor: selectedMrFilter ? '#b71c1c' : '#cbd5e1', 
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 750,
              fontSize: '0.85rem',
              py: 1,
              px: 2,
              '&:hover': {
                borderColor: '#b71c1c',
                bgcolor: '#f8fafc'
              }
            }}
          >
            {selectedMrFilter ? 'Filtered' : 'Filter'}
          </Button>
        )}

        {/* Filter dropdown menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: {
              borderRadius: 2.5,
              mt: 1.5,
              minWidth: 200,
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.05)'
            }
          }}
        >
          <MenuItem 
            onClick={() => { setSelectedMrFilter(''); setAnchorEl(null); setCurrentPage(1); }}
            selected={!selectedMrFilter}
            sx={{ fontSize: '0.82rem', fontWeight: 650, py: 1.2 }}
          >
            All MRs (Clear Filter)
          </MenuItem>
          {uniqueMRs.map((mrName) => (
            <MenuItem 
              key={mrName} 
              onClick={() => { setSelectedMrFilter(mrName); setAnchorEl(null); setCurrentPage(1); }}
              selected={selectedMrFilter === mrName}
              sx={{ fontSize: '0.82rem', fontWeight: 700, py: 1.2 }}
            >
              {mrName}
            </MenuItem>
          ))}
        </Menu>

        {/* Add & Import buttons for Admin only */}
        {isAdmin && (
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              onClick={() => setImportDialogOpen(true)}
              sx={{ 
                borderColor: '#b71c1c', 
                color: '#b71c1c', 
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 800,
                fontSize: '0.85rem',
                py: 1,
                px: 2.5,
                '&:hover': {
                  bgcolor: '#fff5f5',
                  borderColor: '#b71c1c'
                }
              }}
            >
              Import Excel
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={onAddPartyClick}
              sx={{ 
                bgcolor: '#b71c1c', 
                color: 'white', 
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 800,
                fontSize: '0.85rem',
                py: 1,
                px: 2.5,
                '&:hover': {
                  bgcolor: '#8f1414'
                }
              }}
            >
              Add Party
            </Button>
          </Box>
        )}
      </Box>

      {/* Active Filter Chips */}
      {selectedMrFilter && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, ml: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 800, color: '#64748b', fontSize: '0.78rem' }}>
            Active Filter:
          </Typography>
          <Chip 
            label={`MR: ${selectedMrFilter}`}
            onDelete={() => { setSelectedMrFilter(''); setCurrentPage(1); }}
            sx={{ 
              bgcolor: '#fee2e2', 
              color: '#b71c1c', 
              fontWeight: 800, 
              fontSize: '0.75rem',
              '& .MuiChip-deleteIcon': {
                color: '#b71c1c',
                opacity: 0.8,
                '&:hover': {
                  color: '#b71c1c',
                  opacity: 1
                }
              }
            }}
          />
        </Box>
      )}

      {/* PARTY DATA TABLE */}
      <TableContainer component={Paper} sx={{ borderRadius: 3.5, border: '1px solid #e2e8f0', boxShadow: 'none', overflow: 'hidden' }}>
        <Table aria-label="parties table">
          <TableHead sx={{ bgcolor: '#b71c1c' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, color: 'white', fontSize: '0.92rem', py: 2.2, pl: 3 }}>Party Name</TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'white', fontSize: '0.92rem', py: 2.2 }}>MR Name</TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'white', fontSize: '0.92rem', py: 2.2, width: isAdmin ? '20%' : '25%', pr: isAdmin ? 0 : 3 }}>Area</TableCell>
              {isAdmin && <TableCell sx={{ fontWeight: 800, color: 'white', fontSize: '0.92rem', py: 2.2, textAlign: 'center', pr: 3, width: '10%' }}>Action</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedParties.map((party) => (
              <TableRow 
                key={party.id} 
                onClick={() => handlePartySelect(party)}
                sx={{ 
                  cursor: 'pointer',
                  '&:hover': { bgcolor: '#fff5f5' },
                  transition: 'background-color 0.2s ease',
                  borderBottom: '1.5px solid #f1f5f9'
                }}
              >
                <TableCell sx={{ py: 2, pl: 3 }}>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e293b' }}>
                    {party.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, display: 'block', mt: 0.3 }}>
                    Code: {party.code} | Address: {party.address}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2, fontWeight: 700, color: '#4a5568' }}>
                  {party.mrName || 'MR RAHUL KUMAR (MR1258)'}
                </TableCell>
                <TableCell sx={{ py: 2, pr: isAdmin ? 0 : 3, fontWeight: 700, color: '#4a5568' }}>
                  {party.area}
                </TableCell>
                {isAdmin && (
                  <TableCell sx={{ py: 2, pr: 3, textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onEditPartyClick(party)}
                        sx={{ 
                          borderColor: '#cbd5e1', 
                          color: '#b71c1c', 
                          minWidth: 'auto', 
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 1.5,
                          textTransform: 'none',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          '&:hover': {
                            bgcolor: '#fff5f5',
                            borderColor: '#b71c1c'
                          }
                        }}
                      >
                        Edit
                      </Button>
                      {isMasterAdmin && (
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => {
                            setPartyToDelete(party);
                            setDeleteConfirmOpen(true);
                          }}
                          sx={{ 
                            borderColor: '#fee2e2', 
                            color: '#dc2626', 
                            minWidth: 'auto', 
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 1.5,
                            textTransform: 'none',
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            '&:hover': {
                              bgcolor: '#fef2f2',
                              borderColor: '#ef4444'
                            }
                          }}
                        >
                          Delete
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                )}
              </TableRow>
            ))}
            {filteredParties.length === 0 && (
              <TableRow>
                <TableCell colSpan={isAdmin ? 4 : 3} sx={{ py: 5, textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                  {partiesLoading ? 'Loading parties...' : 'No parties found. Add a new party to get started.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── PAGINATION BAR ── */}
      {filteredParties.length > 0 && (
        <Box sx={{
          mt: 0,
          px: 3,
          py: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          bgcolor: 'white',
          borderRadius: '0 0 14px 14px',
          border: '1px solid #e2e8f0',
          borderTop: 'none'
        }}>
          <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
            Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredParties.length)} of {filteredParties.length} entries
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            {/* Prev */}
            <Button
              size="small"
              variant="outlined"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              sx={{ minWidth: 36, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.78rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc' } }}
            >&lt;</Button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
              .reduce((acc, page, idx, arr) => {
                if (idx > 0 && page - arr[idx - 1] > 1) acc.push('...');
                acc.push(page);
                return acc;
              }, [])
              .map((item, idx) =>
                item === '...' ? (
                  <Typography key={`ellipsis-${idx}`} sx={{ px: 0.5, color: '#94a3b8', fontWeight: 700, alignSelf: 'center', fontSize: '0.78rem' }}>...</Typography>
                ) : (
                  <Button
                    key={item}
                    size="small"
                    variant={currentPage === item ? 'contained' : 'outlined'}
                    onClick={() => setCurrentPage(item)}
                    sx={{
                      minWidth: 36, p: 0.8, borderRadius: 1.5, fontSize: '0.75rem', fontWeight: currentPage === item ? 800 : 700, textTransform: 'none',
                      ...(currentPage === item
                        ? { bgcolor: '#b71c1c', color: 'white', boxShadow: 'none', '&:hover': { bgcolor: '#9b1515', boxShadow: 'none' } }
                        : { borderColor: '#e2e8f0', color: '#64748b', '&:hover': { bgcolor: '#f8fafc', borderColor: '#cbd5e1' } }
                      )
                    }}
                  >{item}</Button>
                )
              )
            }

            {/* Next */}
            <Button
              size="small"
              variant="outlined"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              sx={{ minWidth: 36, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.78rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc' } }}
            >&gt;</Button>
          </Box>
        </Box>
      )}

      {/* ─── CUSTOM DELETE CONFIRMATION DIALOG ─── */}
      <Dialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5, p: 2 } }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 2, pt: 1 }}>
          <Box sx={{ bgcolor: '#fef2f2', p: 2, borderRadius: '50%', display: 'inline-flex' }}>
            <WarningIconSvg />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 850, color: '#1e293b', mb: 1, fontSize: '1.1rem' }}>
              Delete Party Profile?
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, px: 2, lineHeight: 1.5 }}>
              Are you sure you want to permanently delete <strong>{partyToDelete?.name}</strong>? This will remove all associated customer data.
            </Typography>
          </Box>
        </Box>
        <DialogActions sx={{ justifyContent: 'center', gap: 1.5, mt: 3, pb: 1 }}>
          <Button
            onClick={() => setDeleteConfirmOpen(false)}
            sx={{
              bgcolor: '#f1f5f9',
              color: '#475569',
              fontWeight: 700,
              px: 3,
              py: 0.8,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '0.8rem',
              '&:hover': { bgcolor: '#e2e8f0' }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (partyToDelete) {
                onDeletePartyClick(partyToDelete);
              }
              setDeleteConfirmOpen(false);
              setPartyToDelete(null);
            }}
            sx={{
              bgcolor: '#dc2626',
              color: '#ffffff',
              fontWeight: 700,
              px: 3,
              py: 0.8,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '0.8rem',
              '&:hover': { bgcolor: '#b91c1c' }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* -------------------- 1. PARTY ACTION DIALOG -------------------- */}
      <Dialog 
        open={showActionDialog} 
        onClose={() => setShowActionDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.1rem', pb: 1, textAlign: 'left' }}>
          Select Action for Party
        </DialogTitle>
        <DialogContent sx={{ pb: 1, textAlign: 'left' }}>
          <Typography variant="subtitle2" sx={{ color: '#d32f2f', fontWeight: 800, mb: 2 }}>
            {selectedParty?.name} ({selectedParty?.code})
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
            
            {/* Option 1: View Details */}
            <Box 
              onClick={() => {
                setShowActionDialog(false);
                setShowDetailsDialog(true);
              }}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: '#f8fafc',
                  borderColor: '#94a3b8'
                }
              }}
            >
              <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', color: '#d32f2f', p: 1.2, borderRadius: 2 }}>
                <AssessmentIcon sx={{ fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e293b' }}>
                  1. View Details
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                  (for tracking and old summary)
                </Typography>
              </Box>
            </Box>

            {/* Option 2: Log Visit - Create Order — hidden for Payment Management role */}
            {userRole !== 'Payment' && (
              <Box 
                onClick={() => {
                  onSelectParty(selectedParty, 'order');
                  setShowActionDialog(false);
                }}
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  border: '1px solid #e2e8f0',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#fff5f5',
                    borderColor: '#fca5a5'
                  }
                }}
              >
                <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', color: '#d32f2f', p: 1.2, borderRadius: 2 }}>
                  <AssignmentIcon sx={{ fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#d32f2f' }}>
                    2. Log Visit - Create Order
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                    (place new order for this party)
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Option 3: Log Visit - Record Payment — hidden for Order placement flow */}
            {userRole !== 'Order' && (
              <Box 
                onClick={() => {
                  onSelectParty(selectedParty, 'payment');
                  setShowActionDialog(false);
                }}
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  border: '1px solid #e2e8f0',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#faf5ff',
                    borderColor: '#d8b4fe'
                  }
                }}
              >
                <Box sx={{ bgcolor: 'rgba(139, 92, 246, 0.08)', color: '#8b5cf6', p: 1.2, borderRadius: 2 }}>
                  <PaymentIcon sx={{ fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#8b5cf6' }}>
                      {userRole === 'Payment' ? '2' : '3'}. Log Visit - Record Payment
                    </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                    (submit payment receipt for this party)
                  </Typography>
                </Box>
              </Box>
            )}

          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setShowActionDialog(false)} sx={{ color: '#64748b', fontWeight: 'bold' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* -------------------- 2. PARTY DETAILS DIALOG -------------------- */}
      <Dialog 
        open={showDetailsDialog} 
        onClose={() => setShowDetailsDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, bgcolor: '#b71c1c', color: 'white', py: 2, textAlign: 'left' }}>
          Party Details
        </DialogTitle>
        <DialogContent sx={{ p: 3, textAlign: 'left', mt: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}>
            <Box>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Party Name</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1e293b' }}>{selectedParty?.name}</Typography>
              <Typography variant="caption" sx={{ bgcolor: '#f1f5f9', px: 1, py: 0.2, borderRadius: 0.8, color: '#64748b', fontWeight: 700, mt: 0.5, display: 'inline-block' }}>
                Code: {selectedParty?.code}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Contact Details</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b', mt: 0.3 }}>Phone: {selectedParty?.phone}</Typography>
              {selectedParty?.phone2 && selectedParty?.phone2 !== '--' && (
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>Phone 2: {selectedParty?.phone2}</Typography>
              )}
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>Email: {selectedParty?.email}</Typography>
              {selectedParty?.email2 && selectedParty?.email2 !== '--' && (
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>Email 2: {selectedParty?.email2}</Typography>
              )}
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Address & Area</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b', mt: 0.3, lineHeight: 1.4 }}>{selectedParty?.address}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 800, color: '#475569', mt: 0.5 }}>Area: {selectedParty?.area}</Typography>
            </Box>

            <Box sx={{ borderTop: '1px solid #f1f5f9', pt: 2, display: 'flex', justifycontent: 'space-between' }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Last Order</Typography>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e293b' }}>{selectedParty?.lastOrder}</Typography>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 700 }}>Outstanding</Typography>
                <Typography variant="body2" sx={{ fontWeight: 900, color: '#ef4444' }}>{selectedParty?.outstanding}</Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid #f1f5f9' }}>
          <Button onClick={() => setShowDetailsDialog(false)} sx={{ color: '#64748b', fontWeight: 'bold' }}>
            Close
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              setShowDetailsDialog(false);
              setShowActionDialog(true);
            }}
            sx={{ bgcolor: '#d32f2f', color: 'white', fontWeight: 'bold', '&:hover': { bgcolor: '#b71c1c' } }}
          >
            Log Visit / Actions
          </Button>
        </DialogActions>
      </Dialog>

      {/* Excel Import Dialog */}
      <Dialog
        open={importDialogOpen}
        onClose={() => setImportDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3.5, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.2rem', pb: 1, textAlign: 'left' }}>
          Import Parties from Excel
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'left' }}>
          <Typography variant="body2" sx={{ color: '#64748b', mb: 3, lineHeight: 1.5 }}>
            Upload an Excel sheet (.xlsx, .xls) containing your party details. The workbook should have sheets named after your MRs, or contain an <strong>UNDER MR</strong> column matching your system MR names.
          </Typography>
          
          <Box sx={{
            border: '2px dashed #cbd5e1',
            borderRadius: 3.5,
            p: 4.5,
            textAlign: 'center',
            bgcolor: '#f8fafc',
            cursor: 'pointer',
            transition: 'border-color 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              borderColor: '#b71c1c',
              bgcolor: '#fff5f5'
            }
          }}
          onClick={() => fileInputRef.current?.click()}
          >
            <Box sx={{ color: '#b71c1c', mb: 1.5 }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b' }}>
              Click to select Excel file
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 0.5 }}>
              Supports .xlsx, .xls spreadsheets
            </Typography>
          </Box>
          
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            accept=".xlsx, .xls"
            onChange={(e) => {
              handleExcelImport(e);
              setImportDialogOpen(false);
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid #f1f5f9' }}>
          <Button 
            onClick={() => setImportDialogOpen(false)} 
            sx={{ color: '#64748b', fontWeight: 'bold' }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default PartyList;
