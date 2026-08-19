import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import * as XLSX from 'xlsx';

// Custom icons as SVG components
const BioIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.25-2.5 3-2.5 5h20c0-2-1-3.75-2.5-5"></path>
    <path d="M12 2C6.5 2 2 6.5 2 12c0 2.5 1 4.5 2.5 6"></path>
    <path d="M22 12c0-5.5-4.5-10-10-10"></path>
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M12 9V5"></path>
    <path d="M12 19v-4"></path>
    <path d="M15 12h4"></path>
    <path d="M5 12h4"></path>
  </svg>
);

const DilutionIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z"></path>
  </svg>
);

const TinctureIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 22c1.25-1.5 3-2.5 5-2.5h10c2 0 3.75 1 5 2.5"></path>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"></path>
    <path d="M9 12h6"></path>
  </svg>
);

const PatentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="9" y1="9" x2="15" y2="9"></line>
    <line x1="9" y1="13" x2="15" y2="13"></line>
    <line x1="9" y1="17" x2="13" y2="17"></line>
  </svg>
);

const GroupIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const BankIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="22" x2="21" y2="22"></line>
    <line x1="6" y1="18" x2="6" y2="11"></line>
    <line x1="10" y1="18" x2="10" y2="11"></line>
    <line x1="14" y1="18" x2="14" y2="11"></line>
    <line x1="18" y1="18" x2="18" y2="11"></line>
    <polygon points="12 2 20 7 4 7"></polygon>
  </svg>
);

const AddIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"></path>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const Settings = ({ userRole, showToast }) => {
  // Active Master State (which card is clicked)
  const [activeMaster, setActiveMaster] = useState('bio');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Custom confirm dialog state
  const [confirmDialog, setConfirmDialog] = useState({ open: false, id: null });

  // Excel import sheet-selector modal state
  const [importModal, setImportModal] = useState({ open: false, workbook: null, selectedSheet: '', sheetInfo: [], swapColumns: false });

  // Form states for adding/editing items
  const [itemCode, setItemCode] = useState('');
  const [itemName, setItemName] = useState('');
  const [extraField1, setExtraField1] = useState(''); // e.g. Potency, Formula, Botanical
  const [extraField2, setExtraField2] = useState(''); // e.g. Pack Size, Price Factor, Alcohol strength
  const [itemStatus, setItemStatus] = useState('Active');

  // Master databases
  const [bioList, setBioList] = useState([]);

  const fetchBios = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/bios`);
      if (response.ok) {
        const data = await response.json();
        setBioList(data);
      }
    } catch (error) {
      console.error('Error fetching Bios:', error);
    }
  };

  useEffect(() => {
    fetchBios();
  }, []);

  const canEdit = userRole === 'master_admin' || userRole === 'admin';
  const canDelete = userRole === 'master_admin';

  const [dilutionList, setDilutionList] = useState([]);

  const fetchDilutions = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/dilutions`);
      if (response.ok) {
        const data = await response.json();
        setDilutionList(data);
      }
    } catch (error) {
      console.error('Error fetching Dilutions:', error);
    }
  };

  useEffect(() => {
    fetchDilutions();
  }, []);

  const [tinctureList, setTinctureList] = useState([]);

  const fetchTinctures = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tinctures`);
      if (response.ok) {
        const data = await response.json();
        setTinctureList(data);
      }
    } catch (error) {
      console.error('Error fetching Tinctures:', error);
    }
  };

  useEffect(() => {
    fetchTinctures();
  }, []);

  const [patentList, setPatentList] = useState([]);

  const fetchPatents = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/patents`);
      if (response.ok) {
        const data = await response.json();
        setPatentList(data);
      }
    } catch (error) {
      console.error('Error fetching Patents:', error);
    }
  };

  useEffect(() => {
    fetchPatents();
  }, []);

  const [groupItemList, setGroupItemList] = useState([]);

  const fetchGroupItems = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/group-items`);
      if (response.ok) {
        const data = await response.json();
        setGroupItemList(data);
      }
    } catch (error) {
      console.error('Error fetching Group Items:', error);
    }
  };

  useEffect(() => {
    fetchGroupItems();
  }, []);

  const [transporterList, setTransporterList] = useState([]);

  const fetchTransporters = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/transporters`);
      if (response.ok) {
        const data = await response.json();
        setTransporterList(data);
      }
    } catch (error) {
      console.error('Error fetching Transporters:', error);
    }
  };

  useEffect(() => {
    fetchTransporters();
  }, []);

  const [territoryList, setTerritoryList] = useState([]);

  const fetchTerritories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/territories`);
      if (response.ok) {
        const data = await response.json();
        setTerritoryList(data);
      }
    } catch (error) {
      console.error('Error fetching Territories:', error);
    }
  };

  useEffect(() => {
    fetchTerritories();
  }, []);

  const [bankList, setBankList] = useState([]);

  const fetchBanks = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/banks`);
      if (response.ok) {
        const data = await response.json();
        setBankList(data);
      }
    } catch (error) {
      console.error('Error fetching Banks:', error);
    }
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  // Card details definition
  const masters = [
    { id: 'bio', title: 'Bio Master', desc: 'Configure Biochemic tissue remedies, formulas & combinations.', count: bioList.length, icon: <BioIcon />, grad: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)', badgeColor: '#3b82f6' },
    { id: 'dilution', title: 'Dilution Master', desc: 'Manage liquid dilution formulas, base potencies & coefficients.', count: dilutionList.length, icon: <DilutionIcon />, grad: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)', badgeColor: '#8b5cf6' },
    { id: 'tincture', title: 'Mother Tincture', desc: 'Configure raw herb mother tincture formulations & raw extracts.', count: tinctureList.length, icon: <TinctureIcon />, grad: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)', badgeColor: '#10b981' },
    { id: 'patent', title: 'Patent Master', desc: 'Manage proprietary patented remedies, tonics & packaging sizes.', count: patentList.length, icon: <PatentIcon />, grad: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)', badgeColor: '#f59e0b' },
    { id: 'group_item', title: 'Group Master', desc: 'Manage group products and packaging size wise item entries.', count: groupItemList.length, icon: <GroupIcon />, grad: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)', badgeColor: '#ec4899' },
    { id: 'transporter', title: 'Transporter Master', desc: 'Manage transporter names used in challan entries.', count: transporterList.length, icon: <GroupIcon />, grad: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', badgeColor: '#0ea5e9' },
    { id: 'territory', title: 'Territory Master', desc: 'Manage territory/area names used in challan entries.', count: territoryList.length, icon: <GroupIcon />, grad: 'linear-gradient(135deg, #84cc16 0%, #65a30d 100%)', badgeColor: '#84cc16' },
    { id: 'bank', title: 'Bank Master', desc: 'Manage bank names for payment & challan records.', count: bankList.length, icon: <BankIcon />, grad: 'linear-gradient(135deg, #64748b 0%, #334155 100%)', badgeColor: '#64748b' },
  ];

  // Get active list database
  const getActiveList = () => {
    switch (activeMaster) {
      case 'bio': return bioList;
      case 'dilution': return dilutionList;
      case 'tincture': return tinctureList;
      case 'patent': return patentList;
      case 'group_item': return groupItemList;
      case 'transporter': return transporterList;
      case 'territory': return territoryList;
      case 'bank': return bankList;
      default: return [];
    }
  };

  const getFilteredList = () => {
    const list = getActiveList();
    if (!searchTerm.trim()) return list;
    return list.filter(item => 
      (item.code || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
      (item.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // CRUD handlers
  const handleOpenAdd = () => {
    setEditingItem(null);
    setItemCode('');
    setItemName('');
    setExtraField1('');
    setExtraField2('');
    setItemStatus('Active');
    setShowModal(true);
  };
  // Step 1: parse file and show sheet-selector modal
  const handleExcelImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = null;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // build info for each sheet: name + how many data rows it has
        const sheetInfo = workbook.SheetNames.map(sheetName => {
          const sheet = workbook.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
          // count rows that have a numeric Sl.No in col A and a name in col B
          let count = 0;
          for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row) continue;
            if (activeMaster === 'patent' || activeMaster === 'group_item') {
              if (row.length < 1) continue;
              const nameVal = row[0];
              const headerText = activeMaster === 'patent' ? 'patent product name with pack size' : 'group name (paking size wise item entry)';
              if (nameVal && String(nameVal).trim() && String(nameVal).toLowerCase() !== headerText) {
                count++;
              }
            } else {
              if (row.length < 2) continue;
              const slNo = Number(row[0]);
              if (!isNaN(slNo) && row[0] !== '' && row[0] !== null && row[0] !== undefined && row[1] && String(row[1]).trim()) {
                count++;
              }
            }
          }
          return { name: sheetName, count };
        });

        setImportModal({
          open: true,
          workbook,
          selectedSheet: sheetInfo[0]?.name || '',
          sheetInfo,
          swapColumns: false
        });
      } catch (error) {
        console.error('Error reading Excel:', error);
        if (showToast) showToast('Error reading Excel file', 'error');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Step 2: user confirmed — import only from selected sheet
  const handleConfirmImport = async () => {
    const { workbook, selectedSheet } = importModal;
    if (!workbook || !selectedSheet) return;

    try {
      const sheet = workbook.Sheets[selectedSheet];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      const importedItems = [];
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row) continue;
        
        if (activeMaster === 'patent' || activeMaster === 'group_item') {
          if (row.length < 1) continue;
          const nameVal = row[0];
          const packSizeVal = row[1] ? String(row[1]).trim() : '';
          const mrpVal = row[2] ? String(row[2]).trim() : '';
          const headerText = activeMaster === 'patent' ? 'patent product name with pack size' : 'group name (paking size wise item entry)';
          if (nameVal && String(nameVal).trim() && String(nameVal).toLowerCase() !== headerText) {
            const itemObj = {
              name: String(nameVal).trim().toUpperCase(),
              packSize: packSizeVal,
              status: 'Active'
            };
            if (activeMaster === 'patent') {
              itemObj.mrp = mrpVal;
            }
            importedItems.push(itemObj);
          }
        } else {
          if (row.length < 2) continue;
          const slNo = Number(row[0]);
          if (isNaN(slNo) || row[0] === null || row[0] === undefined || row[0] === '') continue;
          const nameVal = row[1];
          
          if (activeMaster === 'bio') {
            // swapColumns: Col C=Power, Col D=PackSize (for HOMEOPATHIC type sheets)
            // default:     Col C=PackSize, Col D=Power (for BIO PLUS type sheets)
            const colC = row[2] ? String(row[2]).trim() : '';
            const colD = row[3] ? String(row[3]).trim() : '';
            const packSizeVal = importModal.swapColumns ? colD : colC;
            const powerVal    = importModal.swapColumns ? colC : colD;
            if (nameVal && String(nameVal).trim()) {
              importedItems.push({
                name: String(nameVal).trim().toUpperCase(),
                packSize: packSizeVal,
                power: powerVal,
                status: 'Active'
              });
            }
          } else if (activeMaster === 'dilution') {
            // Col B = Name, Col C = Potency, Col D = Pack Size
            const potencyVal = row[2] ? String(row[2]).trim() : '';
            const packSizeVal = row[3] ? String(row[3]).trim() : '';
            if (nameVal && String(nameVal).trim()) {
              importedItems.push({
                name: String(nameVal).trim().toUpperCase(),
                potency: potencyVal,
                packSize: packSizeVal,
                status: 'Active'
              });
            }
          } else if (activeMaster === 'tincture') {
            // Col B = Name, Col C = (ignored/spacer), Col D = Pack Size (or fallback to Col C)
            const colC = row[2] ? String(row[2]).trim() : '';
            const colD = row[3] ? String(row[3]).trim() : '';
            const packSizeVal = colD || colC;
            if (nameVal && String(nameVal).trim()) {
              importedItems.push({
                name: String(nameVal).trim().toUpperCase(),
                packSize: packSizeVal,
                status: 'Active'
              });
            }
          }
        }
      }

      setImportModal({ open: false, workbook: null, selectedSheet: '', sheetInfo: [], swapColumns: false });

      if (importedItems.length === 0) {
        if (showToast) showToast('No valid items found in selected sheet', 'error');
        return;
      }

      const endpoint = activeMaster === 'bio' 
        ? `${API_BASE_URL}/api/bios/bulk` 
        : activeMaster === 'dilution'
          ? `${API_BASE_URL}/api/dilutions/bulk`
          : activeMaster === 'tincture'
            ? `${API_BASE_URL}/api/tinctures/bulk`
            : activeMaster === 'patent'
              ? `${API_BASE_URL}/api/patents/bulk`
              : `${API_BASE_URL}/api/group-items/bulk`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(importedItems)
      });

      if (response.ok) {
        if (activeMaster === 'bio') {
          await fetchBios();
        } else if (activeMaster === 'dilution') {
          await fetchDilutions();
        } else if (activeMaster === 'tincture') {
          await fetchTinctures();
        } else if (activeMaster === 'patent') {
          await fetchPatents();
        } else if (activeMaster === 'group_item') {
          await fetchGroupItems();
        }
        if (showToast) showToast(`Successfully imported ${importedItems.length} items from "${selectedSheet}"!`, 'success');
      } else {
        const err = await response.json();
        if (showToast) showToast(err.message || 'Failed to import items', 'error');
      }
    } catch (error) {
      console.error('Error importing Excel:', error);
      if (showToast) showToast('Error parsing selected sheet', 'error');
    }
  };
  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setItemCode(item.code);
    setItemName(item.name);
    if (activeMaster === 'bio') {
      setExtraField1(item.packSize);
      setExtraField2(item.power || '');
    } else if (activeMaster === 'dilution') {
      setExtraField1(item.potency);
      setExtraField2(item.packSize);
    } else if (activeMaster === 'tincture') {
      setExtraField1(item.packSize);
      setExtraField2('');
    } else if (activeMaster === 'patent') {
      setExtraField1(item.packSize);
      setExtraField2(item.mrp);
    } else if (activeMaster === 'group_item') {
      setExtraField1(item.packSize);
      setExtraField2('');
    } else if (activeMaster === 'transporter') {
      setExtraField1('');
      setExtraField2('');
    } else if (activeMaster === 'territory') {
      setExtraField1('');
      setExtraField2('');
    } else if (activeMaster === 'bank') {
      setExtraField1('');
      setExtraField2('');
    }
    setItemStatus(item.status);
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!itemName.trim()) {
      alert('Name is required');
      return;
    }

    if (activeMaster === 'bio') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/bios/${editingItem.id}`
          : `${API_BASE_URL}/api/bios`;
        const method = editingItem ? 'PUT' : 'POST';
        
        const payload = {
          name: itemName.toUpperCase(),
          packSize: extraField1,
          power: extraField2,
          status: itemStatus
        };

        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          await fetchBios();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Bio item updated successfully!' : 'Bio item created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Bio item');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'dilution') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/dilutions/${editingItem.id}`
          : `${API_BASE_URL}/api/dilutions`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = {
          name: itemName.toUpperCase(),
          potency: extraField1,
          packSize: extraField2,
          status: itemStatus
        };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchDilutions();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Dilution updated successfully!' : 'Dilution created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Dilution');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'tincture') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/tinctures/${editingItem.id}`
          : `${API_BASE_URL}/api/tinctures`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = { name: itemName.toUpperCase(), packSize: extraField1, status: itemStatus };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchTinctures();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Mother Tincture updated successfully!' : 'Mother Tincture created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Mother Tincture');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }
    if (activeMaster === 'patent') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/patents/${editingItem.id}`
          : `${API_BASE_URL}/api/patents`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = {
          name: itemName.toUpperCase(),
          packSize: extraField1,
          mrp: extraField2,
          status: itemStatus
        };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchPatents();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Patent item updated successfully!' : 'Patent item created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Patent item');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }
    if (activeMaster === 'group_item') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/group-items/${editingItem.id}`
          : `${API_BASE_URL}/api/group-items`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = {
          name: itemName.toUpperCase(),
          packSize: extraField1,
          status: itemStatus
        };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchGroupItems();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Group Master item updated successfully!' : 'Group Master item created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Group Master item');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'transporter') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/transporters/${editingItem.id}`
          : `${API_BASE_URL}/api/transporters`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = { name: itemName.toUpperCase(), status: itemStatus };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchTransporters();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Transporter updated successfully!' : 'Transporter created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Transporter');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'territory') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/territories/${editingItem.id}`
          : `${API_BASE_URL}/api/territories`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = { name: itemName.toUpperCase(), status: itemStatus };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchTerritories();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Territory updated successfully!' : 'Territory created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Territory');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'bank') {
      try {
        const url = editingItem
          ? `${API_BASE_URL}/api/banks/${editingItem.id}`
          : `${API_BASE_URL}/api/banks`;
        const method = editingItem ? 'PUT' : 'POST';
        const payload = { name: itemName.toUpperCase(), status: itemStatus };
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          await fetchBanks();
          setShowModal(false);
          if (showToast) showToast(editingItem ? 'Bank updated successfully!' : 'Bank created successfully!', 'success');
        } else {
          const err = await response.json();
          alert(err.message || 'Failed to save Bank');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    setShowModal(false);
  };

  const handleDelete = async (id) => {
    if (!canDelete) {
      if (showToast) showToast('Unauthorized: Only Master Admin can delete master database items.', 'error');
      return;
    }
    setConfirmDialog({ open: true, id });
  };

  const confirmDelete = async () => {
    if (!canDelete) {
      if (showToast) showToast('Unauthorized: Only Master Admin can delete master database items.', 'error');
      setConfirmDialog({ open: false, id: null });
      return;
    }
    const id = confirmDialog.id;
    setConfirmDialog({ open: false, id: null });

    if (activeMaster === 'bio') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/bios/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          await fetchBios();
          if (showToast) showToast('Bio item deleted successfully!', 'success');
        } else {
          if (showToast) showToast('Failed to delete Bio item', 'error');
        }
      } catch (error) {
        if (showToast) showToast('Error connecting to backend server', 'error');
      }
      return;
    }

    if (activeMaster === 'dilution') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/dilutions/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          await fetchDilutions();
          if (showToast) showToast('Dilution deleted successfully!', 'success');
        } else {
          if (showToast) showToast('Failed to delete Dilution', 'error');
        }
      } catch (error) {
        if (showToast) showToast('Error connecting to backend server', 'error');
      }
      return;
    }

    if (activeMaster === 'tincture') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/tinctures/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          await fetchTinctures();
          if (showToast) showToast('Mother Tincture deleted successfully!', 'success');
        } else {
          if (showToast) showToast('Failed to delete Mother Tincture', 'error');
        }
      } catch (error) {
        if (showToast) showToast('Error connecting to backend server', 'error');
      }
      return;
    }

    if (activeMaster === 'patent') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/patents/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          await fetchPatents();
          if (showToast) showToast('Patent item deleted successfully!', 'success');
        } else {
          if (showToast) showToast('Failed to delete Patent item', 'error');
        }
      } catch (error) {
        if (showToast) showToast('Error connecting to backend server', 'error');
      }
      return;
    }
    if (activeMaster === 'group_item') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/group-items/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          await fetchGroupItems();
          if (showToast) showToast('Group Master item deleted successfully!', 'success');
        } else {
          if (showToast) showToast('Failed to delete Group Master item', 'error');
        }
      } catch (error) {
        if (showToast) showToast('Error connecting to backend server', 'error');
      }
      return;
    }
    if (activeMaster === 'transporter') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/transporters/${id}`, { method: 'DELETE' });
        if (response.ok) { await fetchTransporters(); if (showToast) showToast('Transporter deleted successfully!', 'success'); }
        else { if (showToast) showToast('Failed to delete Transporter', 'error'); }
      } catch (error) { if (showToast) showToast('Error connecting to backend server', 'error'); }
      return;
    }
    if (activeMaster === 'territory') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/territories/${id}`, { method: 'DELETE' });
        if (response.ok) { await fetchTerritories(); if (showToast) showToast('Territory deleted successfully!', 'success'); }
        else { if (showToast) showToast('Failed to delete Territory', 'error'); }
      } catch (error) { if (showToast) showToast('Error connecting to backend server', 'error'); }
      return;
    }
    if (activeMaster === 'bank') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/banks/${id}`, { method: 'DELETE' });
        if (response.ok) { await fetchBanks(); if (showToast) showToast('Bank deleted successfully!', 'success'); }
        else { if (showToast) showToast('Failed to delete Bank', 'error'); }
      } catch (error) { if (showToast) showToast('Error connecting to backend server', 'error'); }
      return;
    }
    if (showToast) showToast('Item deleted successfully!', 'success');
  };

  const toggleStatus = async (item) => {
    if (activeMaster === 'bio') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/bios/${item.id}/toggle-status`, {
          method: 'PATCH'
        });
        if (response.ok) {
          await fetchBios();
        } else {
          alert('Failed to toggle status');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'dilution') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/dilutions/${item.id}/toggle-status`, {
          method: 'PATCH'
        });
        if (response.ok) {
          await fetchDilutions();
        } else {
          alert('Failed to toggle status');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'tincture') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/tinctures/${item.id}/toggle-status`, {
          method: 'PATCH'
        });
        if (response.ok) {
          await fetchTinctures();
        } else {
          alert('Failed to toggle status');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }

    if (activeMaster === 'patent') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/patents/${item.id}/toggle-status`, {
          method: 'PATCH'
        });
        if (response.ok) {
          await fetchPatents();
        } else {
          alert('Failed to toggle status');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }
    if (activeMaster === 'group_item') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/group-items/${item.id}/toggle-status`, {
          method: 'PATCH'
        });
        if (response.ok) {
          await fetchGroupItems();
        } else {
          alert('Failed to toggle status');
        }
      } catch (error) {
        alert('Error connecting to backend server');
      }
      return;
    }
    if (activeMaster === 'transporter') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/transporters/${item.id}/toggle-status`, { method: 'PATCH' });
        if (response.ok) { await fetchTransporters(); } else { alert('Failed to toggle status'); }
      } catch (error) { alert('Error connecting to backend server'); }
      return;
    }
    if (activeMaster === 'territory') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/territories/${item.id}/toggle-status`, { method: 'PATCH' });
        if (response.ok) { await fetchTerritories(); } else { alert('Failed to toggle status'); }
      } catch (error) { alert('Error connecting to backend server'); }
      return;
    }
    if (activeMaster === 'bank') {
      try {
        const response = await fetch(`${API_BASE_URL}/api/banks/${item.id}/toggle-status`, { method: 'PATCH' });
        if (response.ok) { await fetchBanks(); } else { alert('Failed to toggle status'); }
      } catch (error) { alert('Error connecting to backend server'); }
      return;
    }
  };

  const ITEMS_PER_PAGE = 20;
  const filteredList = getFilteredList();
  const totalPages = Math.ceil(filteredList.length / ITEMS_PER_PAGE);
  const paginatedList = filteredList.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="settings-wrapper">
      <style>{`
        .settings-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
        }

        /* Page title header */
        .settings-header {
          margin-bottom: 24px;
        }
        .settings-header h2 {
          font-size: 1.35rem;
          font-weight: 900;
          color: #0f172a;
          margin: 0 0 6px 0;
          letter-spacing: -0.3px;
        }
        .settings-header p {
          font-size: 0.78rem;
          color: #64748b;
          font-weight: 500;
          margin: 0;
        }

        /* Master Tab Bar */
        .master-tabs-bar {
          display: flex;
          gap: 6px;
          margin-bottom: 20px;
          background: #f1f5f9;
          border-radius: 14px;
          padding: 5px;
          overflow-x: auto;
        }
        .master-tabs-bar::-webkit-scrollbar { display: none; }

        .master-tab {
          display: flex;
          align-items: center;
          gap: 9px;
          flex: 1;
          min-width: 0;
          padding: 9px 14px;
          border-radius: 10px;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          white-space: nowrap;
        }
        .master-tab:hover {
          background: rgba(255,255,255,0.7);
        }
        .master-tab.active {
          background: #ffffff;
          box-shadow: 0 2px 8px -2px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04);
        }

        .tab-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          transition: transform 0.2s;
        }
        .master-tab:hover .tab-icon-wrap {
          transform: scale(1.08);
        }

        .tab-text-wrap {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-width: 0;
          overflow: hidden;
        }
        .tab-label {
          font-size: 0.78rem;
          font-weight: 800;
          color: #334155;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 120px;
          line-height: 1.2;
        }
        .master-tab.active .tab-label {
          color: #1e293b;
        }
        .tab-count-badge {
          font-size: 0.6rem;
          font-weight: 700;
          color: white;
          padding: 1px 7px;
          border-radius: 99px;
          margin-top: 3px;
          line-height: 1.6;
          letter-spacing: 0.2px;
        }

        /* Details list card styling */
        .details-list-card {
          background-color: #ffffff;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.01);
          padding: 24px;
        }

        .list-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }
        .toolbar-title h4 {
          font-size: 0.95rem;
          font-weight: 900;
          color: #0f172a;
          margin: 0 0 4px 0;
        }
        .toolbar-title p {
          font-size: 0.72rem;
          color: #64748b;
          margin: 0;
          font-weight: 500;
        }

        .toolbar-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .search-input-box {
          position: relative;
        }
        .search-input-box input {
          width: 220px;
          height: 34px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 0 12px 0 32px;
          outline: none;
          background-color: #f8fafc;
        }
        .search-input-box input:focus {
          border-color: #4f46e5;
          background-color: #ffffff;
        }
        .search-input-box .icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          display: flex;
          align-items: center;
        }

        .btn-add-item {
          background-color: #d32f2f;
          color: white;
          border: none;
          height: 34px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }
        .btn-add-item:hover {
          background-color: #b71c1c;
        }

        /* Database table styling */
        .master-table-container {
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
        }
        .master-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.78rem;
        }
        .master-table th {
          background-color: #f8fafc;
          color: #475569;
          font-weight: 800;
          text-align: left;
          padding: 10px 16px;
          border-bottom: 1px solid #e2e8f0;
        }
        .master-table td {
          padding: 10px 16px;
          border-bottom: 1px solid #e2e8f0;
          color: #1e293b;
          font-weight: 600;
        }
        .master-table tr:last-child td {
          border-bottom: none;
        }
        .master-table tr:hover td {
          background-color: #f8fafc;
        }

        /* Status Pill badges */
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.66rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: 6px;
          cursor: pointer;
        }
        .status-badge.active {
          background-color: #ecfdf5;
          color: #047857;
        }
        .status-badge.inactive {
          background-color: #fef2f2;
          color: #b91c1c;
        }
        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .status-badge.active .status-dot {
          background-color: #10b981;
        }
        .status-badge.inactive .status-dot {
          background-color: #ef4444;
        }

        .actions-cell {
          display: flex;
          gap: 6px;
        }
        .btn-table-icon {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          border: 1px solid #cbd5e1;
          background-color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748b;
          transition: all 0.2s;
        }
        .btn-table-icon.edit:hover {
          color: #4f46e5;
          border-color: #a5b4fc;
          background-color: #f5f3ff;
        }
        .btn-table-icon.delete:hover {
          color: #ef4444;
          border-color: #fca5a5;
          background-color: #fef2f2;
        }

        /* Custom Confirm Dialog */
        .confirm-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100vw; height: 100vh;
          background: rgba(15, 23, 42, 0.55);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: fadeIn 0.15s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .confirm-card {
          background: #ffffff;
          border-radius: 16px;
          width: 380px;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
          overflow: hidden;
          animation: slideUp 0.2s ease-out;
        }

        .confirm-icon-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 28px 24px 10px;
        }

        .confirm-icon-circle {
          width: 56px; height: 56px;
          border-radius: 50%;
          background: #fef2f2;
          border: 2px solid #fecaca;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .confirm-body {
          padding: 10px 28px 24px;
          text-align: center;
        }

        .confirm-title {
          font-size: 1rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .confirm-desc {
          font-size: 0.82rem;
          color: #64748b;
          line-height: 1.55;
        }

        .confirm-actions {
          display: flex;
          gap: 10px;
          padding: 0 24px 24px;
        }

        .confirm-btn-cancel {
          flex: 1;
          height: 40px;
          border: 1.5px solid #e2e8f0;
          background: #f8fafc;
          color: #475569;
          border-radius: 10px;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
        }
        .confirm-btn-cancel:hover { background: #e2e8f0; }

        .confirm-btn-delete {
          flex: 1;
          height: 40px;
          border: none;
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
          border-radius: 10px;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.35);
        }
        .confirm-btn-delete:hover {
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          box-shadow: 0 6px 16px rgba(239, 68, 68, 0.45);
          transform: translateY(-1px);
        }

        /* Modal Overlay & Card matching standard look */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .modal-card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #cbd5e1;
          width: 440px;
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
          overflow: hidden;
          animation: slideUp 0.2s ease-out;
        }

        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .modal-header {
          background: linear-gradient(90deg, #f8fafc 0%, #eef2ff 100%);
          border-bottom: 1px solid #cbd5e1;
          padding: 12px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .modal-header span {
          font-size: 0.82rem;
          font-weight: 800;
          color: #1e1b4b;
        }
        .modal-close-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #64748b;
          display: flex;
          align-items: center;
        }

        .modal-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .modal-footer {
          padding: 12px 20px;
          border-top: 1.5px solid #f1f5f9;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }

        .btn-cancel {
          background-color: #f1f5f9;
          color: #475569;
          border: 1px solid #cbd5e1;
          height: 34px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
        }
        .btn-cancel:hover {
          background-color: #e2e8f0;
        }

        .btn-save {
          background-color: #4f46e5;
          color: white;
          border: none;
          height: 34px;
          padding: 0 16px;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
        }
        .btn-save:hover {
          background-color: #3b35b3;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 0.74rem;
          font-weight: 700;
          color: #374151;
          letter-spacing: 0.3px;
        }

        .form-input {
          width: 100%;
          height: 38px;
          padding: 0 12px;
          border: 1.5px solid #e2e8f0;
          border-radius: 8px;
          font-size: 0.82rem;
          color: #1e293b;
          background-color: #f8fafc;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }
        .form-input:focus {
          border-color: #4f46e5;
          background-color: #fff;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.08);
        }
        .form-input::placeholder {
          color: #94a3b8;
          font-size: 0.78rem;
        }

        .form-select {
          width: 100%;
          height: 38px;
          padding: 0 12px;
          border: 1.5px solid #e2e8f0;
          border-radius: 8px;
          font-size: 0.82rem;
          color: #1e293b;
          background-color: #f8fafc;
          outline: none;
          box-sizing: border-box;
          cursor: pointer;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          padding-right: 32px;
        }
        .form-select:focus {
          border-color: #4f46e5;
          background-color: #fff;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.08);
        }

        .modal-card-footer {
          padding: 14px 20px;
          border-top: 1.5px solid #f1f5f9;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          background: #f8fafc;
        }

        /* Pagination Styling */
        .pagination-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          font-family: inherit;
        }
        .pagination-info {
          font-size: 0.74rem;
          font-weight: 700;
          color: #64748b;
        }
        .pagination-buttons {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .pagination-btn {
          height: 32px;
          min-width: 32px;
          padding: 0 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
          color: #64748b;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          user-select: none;
        }
        .pagination-btn:hover:not(:disabled) {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #1e293b;
        }
        .pagination-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .pagination-btn.active {
          background: #b71c1c; /* matches party's pagination color */
          color: #ffffff;
          border-color: #b71c1c;
        }
        .pagination-ellipsis {
          color: #94a3b8;
          font-weight: 700;
          font-size: 0.74rem;
          padding: 0 4px;
        }
      `}</style>

      {/* Settings header info */}
      <div className="settings-header">
        <h2>Settings & Configurations</h2>
        <p>Manage and configure master databases, dilution potency coefficients, mother tinctures, and patent products</p>
      </div>

      {/* Master Tab Navigation */}
      <div className="master-tabs-bar">
        {masters.map(card => (
          <button
            key={card.id}
            className={`master-tab ${activeMaster === card.id ? 'active' : ''}`}
            onClick={() => { setActiveMaster(card.id); setSearchTerm(''); setCurrentPage(1); }}
          >
            <div className="tab-icon-wrap" style={{ background: card.grad }}>
              {card.icon}
            </div>
            <div className="tab-text-wrap">
              <span className="tab-label">{card.title}</span>
              <span className="tab-count-badge" style={{ background: card.badgeColor }}>
                {card.count} items
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Active Master Detail view */}
      <div className="details-list-card">
        
        {/* List Toolbar */}
        <div className="list-toolbar">
          <div className="toolbar-title">
            <h4>
              {activeMaster === 'bio' && 'Biochemic Tissue Master'}
              {activeMaster === 'dilution' && 'Dilution Potency Master'}
              {activeMaster === 'tincture' && 'Mother Tincture Formulation Master'}
              {activeMaster === 'patent' && 'Patent Proprietary Product Master'}
              {activeMaster === 'group_item' && 'Group Name (Packaging Size Wise Item Entry) Master'}
              {activeMaster === 'transporter' && 'Transporter Master'}
              {activeMaster === 'territory' && 'Territory Master'}
              {activeMaster === 'bank' && 'Bank Master'}
            </h4>
            <p>
              {activeMaster === 'bio' && 'Manage chemical tissue combinations and active cell mineral salts.'}
              {activeMaster === 'dilution' && 'Configure active liquid potency ratios and price coefficient coefficients.'}
              {activeMaster === 'tincture' && 'Configure raw botanical source extraction metrics and alcohol levels.'}
              {activeMaster === 'patent' && 'Manage trademark remedies, syrups, healthcare tonics and list prices.'}
              {activeMaster === 'group_item' && 'Manage packaging wise item groups, custom sizes and entries.'}
              {activeMaster === 'transporter' && 'Manage transporter names used in challan entry forms.'}
              {activeMaster === 'territory' && 'Manage territory/area names used in challan entry forms.'}
              {activeMaster === 'bank' && 'Manage bank names used in payment and challan records.'}
            </p>
          </div>

          <div className="toolbar-actions">
            <div className="search-input-box">
              <span className="icon"><SearchIcon /></span>
              <input 
                type="text" 
                placeholder={`Search ${activeMaster === 'transporter' ? 'Transporter' : activeMaster === 'territory' ? 'Territory' : activeMaster === 'bank' ? 'Bank' : activeMaster === 'bio' ? 'Bio' : activeMaster === 'dilution' ? 'Dilution' : activeMaster === 'tincture' ? 'Tincture' : activeMaster === 'patent' ? 'Patent' : 'Group'}...`}
                value={searchTerm}
                onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>
            {(activeMaster === 'bio' || activeMaster === 'dilution' || activeMaster === 'tincture' || activeMaster === 'patent' || activeMaster === 'group_item' || activeMaster === 'transporter' || activeMaster === 'territory') && canEdit && (
              <>
                <input
                  type="file"
                  id="excel-import-input"
                  accept=".xlsx, .xls, .csv"
                  style={{ display: 'none' }}
                  onChange={handleExcelImport}
                />
                <label 
                  htmlFor="excel-import-input" 
                  className="btn-add-item" 
                  style={{ 
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    cursor: 'pointer',
                    padding: '0 14px',
                    height: '34px',
                    borderRadius: '6px',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: 'white',
                    boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.2)',
                    transition: 'all 0.2s',
                    border: 'none',
                    marginRight: '8px'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  Import Excel
                </label>
              </>
            )}
            {canEdit && (
              <button className="btn-add-item" onClick={handleOpenAdd}>
                <AddIcon /> Add New Item
              </button>
            )}
          </div>
        </div>

        {/* Database List Table */}
        <div className="master-table-container">
          <table className="master-table">
            <thead>
              <tr>
                <th style={{ width: 50, textAlign: 'center' }}>S.No</th>
                <th>{activeMaster === 'bio' ? 'Bio Name' : activeMaster === 'dilution' ? 'Dilution Name' : activeMaster === 'tincture' ? 'Mother Tincture Name' : activeMaster === 'patent' ? 'Patent Name' : activeMaster === 'group_item' ? 'Group Name' : activeMaster === 'bank' ? 'Bank Name' : 'Name'}</th>
                
                {/* Dynamic Columns based on active card */}
                {activeMaster === 'bio' && (
                  <>
                    <th>Power</th>
                    <th>Packaging Size</th>
                  </>
                )}
                {activeMaster === 'dilution' && (
                  <>
                    <th>Potency</th>
                    <th>Packaging Size</th>
                  </>
                )}
                {activeMaster === 'tincture' && <th>Packaging Size</th>}
                {activeMaster === 'patent' && (
                  <>
                    <th>Packaging Size</th>
                    <th>MRP</th>
                  </>
                )}
                {activeMaster === 'group_item' && <th>Packaging Size</th>}
                
                <th>Status</th>
                {(canEdit || canDelete) && <th style={{ width: 80, textAlign: 'center' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={canEdit || canDelete ? 8 : 7} style={{ textAlign: 'center', color: '#64748b', padding: '24px 0' }}>
                    No matching items found. Add a new item to get started.
                  </td>
                </tr>
              ) : (
                paginatedList.map((item, index) => (
                  <tr key={item.id}>
                    <td style={{ textAlign: 'center', fontWeight: 600, color: '#64748b' }}>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                    <td style={{ fontWeight: 800 }}>{item.name}</td>
                    
                    {activeMaster === 'bio' && (
                      <>
                        <td style={{ color: '#7c3aed', fontWeight: 700 }}>{item.power || '—'}</td>
                        <td>{item.packSize}</td>
                      </>
                    )}
                    {activeMaster === 'dilution' && (
                      <>
                        <td>{item.potency}</td>
                        <td>{item.packSize}</td>
                      </>
                    )}
                    {activeMaster === 'tincture' && <td>{item.packSize}</td>}
                    {activeMaster === 'patent' && (
                      <>
                        <td>{item.packSize}</td>
                        <td style={{ color: '#ea580c', fontWeight: 800 }}>{item.mrp}</td>
                      </>
                    )}
                    {activeMaster === 'group_item' && <td>{item.packSize}</td>}
                    
                    <td>
                      <span 
                        className={`status-badge ${item.status === 'Active' ? 'active' : 'inactive'}`}
                        onClick={canEdit ? () => toggleStatus(item) : undefined}
                        style={{ cursor: canEdit ? 'pointer' : 'default' }}
                        title={canEdit ? "Click to toggle status" : ""}
                      >
                        <div className="status-dot" />
                        {item.status}
                      </span>
                    </td>
                     {(canEdit || canDelete) && (
                      <td>
                        <div className="actions-cell">
                          {canEdit && (
                            <button className="btn-table-icon edit" onClick={() => handleOpenEdit(item)} title="Edit">
                              <EditIcon />
                            </button>
                          )}
                          {canDelete && (
                            <button className="btn-table-icon delete" onClick={() => handleDelete(item.id)} title="Delete">
                              <DeleteIcon />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Pagination Bar */}
          {filteredList.length > 0 && (
            <div className="pagination-container">
              <span className="pagination-info">
                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredList.length)} of {filteredList.length} entries
              </span>

              <div className="pagination-buttons">
                {/* Prev */}
                <button 
                  className="pagination-btn" 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                >
                  &lt;
                </button>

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
                      <span key={`ellipsis-${idx}`} className="pagination-ellipsis">...</span>
                    ) : (
                      <button
                        key={item}
                        className={`pagination-btn ${currentPage === item ? 'active' : ''}`}
                        onClick={() => setCurrentPage(item)}
                      >
                        {item}
                      </button>
                    )
                  )
                }

                {/* Next */}
                <button 
                  className="pagination-btn" 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                >
                  &gt;
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Edit / Add Modal Popup */}
      {showModal && (
        <div className="modal-overlay">
          <form className="modal-card" onSubmit={handleSave}>
            
            <div className="modal-header">
              <span>
              {activeMaster === 'transporter' && (editingItem ? 'Edit Transporter' : 'Add New Transporter')}
              {activeMaster === 'territory' && (editingItem ? 'Edit Territory' : 'Add New Territory')}
              {activeMaster === 'bank' && (editingItem ? 'Edit Bank' : 'Add New Bank')}
              {activeMaster !== 'transporter' && activeMaster !== 'territory' && activeMaster !== 'bank' && (editingItem ? 'Edit Master Item' : 'Add New Master Item')}
            </span>
              <button type="button" className="modal-close-btn" onClick={() => setShowModal(false)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="modal-body">

              <div className="form-group">
                <label className="form-label">
                  {activeMaster === 'bio' ? 'Bio Name' : activeMaster === 'dilution' ? 'Dilution Name' : activeMaster === 'tincture' ? 'Mother Tincture Name' : activeMaster === 'patent' ? 'Patent Name' : activeMaster === 'group_item' ? 'Group Name' : activeMaster === 'bank' ? 'Bank Name' : 'Item Name'}
                  <span style={{ color: '#ef4444', marginLeft: '3px' }}>*</span>
                </label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder={activeMaster === 'bio' ? "Enter Bio Name" : activeMaster === 'dilution' ? "Enter Dilution Name" : activeMaster === 'tincture' ? "Enter Mother Tincture Name" : activeMaster === 'patent' ? "Enter Patent Name" : activeMaster === 'group_item' ? "Enter Group Name" : activeMaster === 'bank' ? "Enter Bank Name" : "Enter full item name"}
                  value={itemName}
                  onChange={e => setItemName(e.target.value)}
                  required
                />
              </div>

              {/* Dynamic Modal Fields depending on active master type */}
              {activeMaster === 'bio' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Power / Potency</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. 3x, 6x, 12x, 30C"
                      value={extraField2}
                      onChange={e => setExtraField2(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Packaging Size</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. 25g, 100g, 450g"
                      value={extraField1}
                      onChange={e => setExtraField1(e.target.value)}
                    />
                  </div>
                </>
              )}

              {activeMaster === 'dilution' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Base Potency</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. 30C, 200C, 1M"
                      value={extraField1}
                      onChange={e => setExtraField1(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Packaging Size</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. 30ml, 100ml, 450ml"
                      value={extraField2}
                      onChange={e => setExtraField2(e.target.value)}
                    />
                  </div>
                </>
              )}

              {activeMaster === 'tincture' && (
                <div className="form-group">
                  <label className="form-label">Packaging Size</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. 30ml, 100ml, 450ml"
                    value={extraField1}
                    onChange={e => setExtraField1(e.target.value)}
                  />
                </div>
              )}

              {activeMaster === 'patent' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Packaging Size</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. 30ml, 25gm, 30gm+100ml"
                      value={extraField1}
                      onChange={e => setExtraField1(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">MRP</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. ₹180"
                      value={extraField2}
                      onChange={e => setExtraField2(e.target.value)}
                    />
                  </div>
                </>
              )}

              {activeMaster === 'group_item' && (
                <div className="form-group">
                  <label className="form-label">Packaging Size</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. 30ml, 100ml, 25gm"
                    value={extraField1}
                    onChange={e => setExtraField1(e.target.value)}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={itemStatus} onChange={e => setItemStatus(e.target.value)}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

            </div>

            <div className="modal-card-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-save">Save Item</button>
            </div>

          </form>
        </div>
      )}

      {/* Custom Delete Confirmation Dialog */}
      {confirmDialog.open && (
        <div className="confirm-overlay" onClick={() => setConfirmDialog({ open: false, id: null })}>
          <div className="confirm-card" onClick={e => e.stopPropagation()}>
            <div className="confirm-icon-wrap">
              <div className="confirm-icon-circle">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </div>
            </div>
            <div className="confirm-body">
              <div className="confirm-title">Delete Item?</div>
              <div className="confirm-desc">
                Are you sure you want to permanently delete this master item?<br/>
                <strong style={{ color: '#ef4444' }}>This action cannot be undone.</strong>
              </div>
            </div>
            <div className="confirm-actions">
              <button className="confirm-btn-cancel" onClick={() => setConfirmDialog({ open: false, id: null })}>
                Cancel
              </button>
              <button className="confirm-btn-delete" onClick={confirmDelete}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Excel Sheet Selector Modal */}
      {importModal.open && (
        <div className="confirm-overlay" onClick={() => setImportModal({ open: false, workbook: null, selectedSheet: '', sheetInfo: [], swapColumns: false })}>
          <div className="confirm-card" style={{ maxWidth: 420, width: '90%' }} onClick={e => e.stopPropagation()}>
            
            {/* Header */}
            <div style={{ padding: '20px 20px 0', borderBottom: '1.5px solid #f1f5f9', paddingBottom: '14px', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg,#10b981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1e293b' }}>Import from Excel</div>
                  <div style={{ fontSize: '0.73rem', color: '#64748b', marginTop: '2px' }}>
                    {importModal.sheetInfo.length} sheet{importModal.sheetInfo.length !== 1 ? 's' : ''} found — select one to import
                  </div>
                </div>
              </div>
            </div>

            {/* Sheet list */}
            <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {importModal.sheetInfo.map(sheet => (
                <label
                  key={sheet.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    border: `2px solid ${importModal.selectedSheet === sheet.name ? '#10b981' : '#e2e8f0'}`,
                    borderRadius: '10px',
                    background: importModal.selectedSheet === sheet.name ? '#f0fdf4' : '#f8fafc',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="radio"
                      name="sheetSelect"
                      value={sheet.name}
                      checked={importModal.selectedSheet === sheet.name}
                      onChange={() => setImportModal(prev => ({ ...prev, selectedSheet: sheet.name }))}
                      style={{ accentColor: '#10b981', width: '16px', height: '16px' }}
                    />
                    <span style={{ fontWeight: 600, fontSize: '0.82rem', color: '#1e293b' }}>{sheet.name}</span>
                  </div>
                  <span style={{
                    fontSize: '0.72rem', fontWeight: 700,
                    background: importModal.selectedSheet === sheet.name ? '#10b981' : '#e2e8f0',
                    color: importModal.selectedSheet === sheet.name ? 'white' : '#64748b',
                    padding: '2px 10px', borderRadius: '20px', transition: 'all 0.15s'
                  }}>
                    {sheet.count} items
                  </span>
                </label>
              ))}
            </div>

            {/* Column Layout Toggle */}
            {activeMaster === 'bio' && (
              <div style={{ margin: '14px 20px 0', padding: '12px 14px', background: '#f8fafc', borderRadius: '10px', border: '1.5px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Column Layout
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="colLayout"
                      checked={!importModal.swapColumns}
                      onChange={() => setImportModal(prev => ({ ...prev, swapColumns: false }))}
                      style={{ accentColor: '#10b981', width: '14px', height: '14px' }}
                    />
                    <span style={{ fontSize: '0.78rem', color: '#1e293b' }}>
                      <strong>Col C</strong> = Packaging Size &nbsp;|&nbsp; <strong>Col D</strong> = Power
                      <span style={{ color: '#64748b', marginLeft: 6 }}>(e.g. BIO PLUS sheet)</span>
                    </span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="colLayout"
                      checked={importModal.swapColumns}
                      onChange={() => setImportModal(prev => ({ ...prev, swapColumns: true }))}
                      style={{ accentColor: '#7c3aed', width: '14px', height: '14px' }}
                    />
                    <span style={{ fontSize: '0.78rem', color: '#1e293b' }}>
                      <strong>Col C</strong> = Power &nbsp;|&nbsp; <strong>Col D</strong> = Packaging Size
                      <span style={{ color: '#64748b', marginLeft: 6 }}>(e.g. Homeopathic Tab sheet)</span>
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: '10px', padding: '16px 20px 20px', justifyContent: 'flex-end' }}>
              <button
                className="confirm-btn-cancel"
                onClick={() => setImportModal({ open: false, workbook: null, selectedSheet: '', sheetInfo: [], swapColumns: false })}
              >
                Cancel
              </button>
              <button
                className="confirm-btn-delete"
                style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}
                onClick={handleConfirmImport}
                disabled={!importModal.selectedSheet}
              >
                Import {importModal.sheetInfo.find(s => s.name === importModal.selectedSheet)?.count || 0} Items
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Settings;
