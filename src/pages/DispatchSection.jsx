import React, { useState, useRef, useMemo, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import {
  Box,
  Typography,
  Grid,
  Button,
  IconButton,
  TextField,
  Checkbox,
  FormControlLabel,
  Divider,
  Chip,
  CircularProgress,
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
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DeleteIcon from '@mui/icons-material/Delete';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import MergeTypeIcon from '@mui/icons-material/MergeType';
import SendIcon from '@mui/icons-material/Send';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DescriptionIcon from '@mui/icons-material/Description';
import RefreshIcon from '@mui/icons-material/Refresh';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SaveIcon from '@mui/icons-material/Save';

// ── Section header — dark navy bar (matches SS1 design) ─────────────────────
const SectionHeader = ({ number, icon, title }) => (
  <Box sx={{
    display: 'flex', alignItems: 'center', gap: 1.5,
    bgcolor: '#1e293b', color: 'white',
    borderRadius: '10px 10px 0 0',
    px: 2.5, py: 1.5,
  }}>
    <Box sx={{
      width: 26, height: 26, borderRadius: '50%',
      bgcolor: '#ef4444', color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '0.78rem', fontWeight: 900, flexShrink: 0,
    }}>{number}</Box>
    {icon && <Box sx={{ color: '#f87171', display: 'flex', alignItems: 'center' }}>{icon}</Box>}
    <Typography sx={{ fontWeight: 800, fontSize: '0.88rem', letterSpacing: 0.6, textTransform: 'uppercase' }}>
      {title}
    </Typography>
  </Box>
);

// ── White card body below each section header ────────────────────────────────
const SectionBody = ({ children, sx = {} }) => (
  <Box sx={{
    border: '1px solid #e2e8f0', borderTop: 'none',
    borderRadius: '0 0 10px 10px',
    p: 2.5, bgcolor: '#fff', mb: 3,
    ...sx,
  }}>
    {children}
  </Box>
);

// ── Compact label + value row (matches the "Order Details Extracted" style) ──
const InfoRow = ({ label, value }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
    <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>{label}</Typography>
    <Typography sx={{ fontSize: '0.76rem', color: '#1e293b', fontWeight: 800, textAlign: 'right', wordBreak: 'break-word', maxWidth: '68%' }}>
      {value || '—'}
    </Typography>
  </Box>
);

// ── Small field label ────────────────────────────────────────────────────────
const FieldLabel = ({ children, required }) => (
  <Typography sx={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', mb: 0.5, textTransform: 'uppercase', letterSpacing: 0.2 }}>
    {children}{required && <span style={{ color: '#ef4444' }}> *</span>}
  </Typography>
);

// ── TextField sx matching OrderProcessing style ──────────────────────────────
const inputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    fontSize: '0.82rem',
    fontWeight: 600,
    bgcolor: '#f8fafc',
    '&:hover fieldset': { borderColor: '#94a3b8' },
    '&.Mui-focused fieldset': { borderColor: '#1e293b', borderWidth: 2 },
  },
};

const DOC_TYPES = [
  { key: 'GIST',        label: 'GIST',         color: '#1565c0', bg: '#e3f2fd', border: '#90caf9' },
  { key: 'PackingSlip', label: 'Packing Slip',  color: '#00695c', bg: '#e0f2f1', border: '#80cbc4' },
  { key: 'Invoice',     label: 'Invoice',       color: '#e65100', bg: '#fff3e0', border: '#ffcc80' },
  { key: 'Challan',     label: 'Challan',       color: '#2e7d32', bg: '#e8f5e9', border: '#a5d6a7' },
  { key: 'Other',       label: 'Other Docs',    color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
];

export default function DispatchSection({ order, parties = [], mrs = [], userName, userId, onBack }) {
  // Helper to parse documents from order prop
  const parseInitialDocs = (ord) => {
    if (!ord || !ord.documents) return [];
    let docsArr = [];
    if (Array.isArray(ord.documents)) {
      docsArr = ord.documents;
    } else if (typeof ord.documents === 'string') {
      try {
        let parsed = JSON.parse(ord.documents);
        if (typeof parsed === 'string') {
          try { parsed = JSON.parse(parsed); } catch {}
        }
        docsArr = Array.isArray(parsed) ? parsed : (parsed ? [parsed] : []);
      } catch {
        docsArr = [ord.documents];
      }
    }

    return docsArr.map((d, index) => {
      if (!d) return null;

      if (typeof d === 'string') {
        const url = d;
        let inferredName = `Document_${index + 1}.pdf`;
        let inferredType = 'Other Docs';
        const lowerUrl = url.toLowerCase();

        if (lowerUrl.includes('invoice')) inferredType = 'Invoice';
        else if (lowerUrl.includes('packing')) inferredType = 'Packing Slip';
        else if (lowerUrl.includes('challan')) inferredType = 'Challan';
        else if (lowerUrl.includes('gist') || lowerUrl.includes('gst')) inferredType = 'GIST';

        if (lowerUrl.includes('.png')) inferredName = `Document_${index + 1}.png`;
        else if (lowerUrl.includes('.jpg') || lowerUrl.includes('.jpeg')) inferredName = `Document_${index + 1}.jpg`;

        return {
          id: `doc_${index}_${Date.now()}`,
          type: inferredType,
          name: inferredName,
          size: 'Attached',
          uploadedOn: ord.date || new Date().toLocaleDateString('en-GB'),
          dataUrl: url,
        };
      }

      if (typeof d === 'object' && d !== null) {
        const url = d.dataUrl || d.url || d.file || '';
        const name = d.name || d.fileName || `Document_${index + 1}`;
        const type = d.type || d.docType || 'Document';
        const size = d.size || 'Attached';
        const uploadedOn = d.uploadedOn || d.date || ord.date || new Date().toLocaleDateString('en-GB');

        return {
          id: d.id || `doc_${index}_${Date.now()}`,
          type: type,
          name: name,
          size: size,
          uploadedOn: uploadedOn,
          dataUrl: url,
        };
      }

      return null;
    }).filter(Boolean);
  };

  const getDraftData = (ord) => {
    if (!ord || !ord.draftData) return null;
    let d = ord.draftData;
    if (typeof d === 'object' && d !== null) return d;
    try { return JSON.parse(d); } catch { return null; }
  };

  const initialDraft = getDraftData(order);

  // ── Invoice ─────────────────────────────────────────────────────────────
  const [invoiceNo,    setInvoiceNo]    = useState(initialDraft?.invoiceNo || '');
  const [invoiceDate,  setInvoiceDate]  = useState(initialDraft?.invoiceDate || new Date().toISOString().slice(0, 10));
  const [invoiceAmt,   setInvoiceAmt]   = useState(initialDraft?.invoiceAmount ? String(initialDraft.invoiceAmount) : '');
  const [gstAmt,       setGstAmt]       = useState(initialDraft?.gstAmount ? String(initialDraft.gstAmount) : '');
  const totalAmt = parseFloat(invoiceAmt) || 0;

  // ── Documents ─────────────────────────────────────────────────────────────
  const [documents, setDocuments] = useState(() => initialDraft ? parseInitialDocs({ documents: initialDraft.documents }) : []);

  useEffect(() => {
    if (order) {
      const draft = getDraftData(order);
      if (draft) {
        setInvoiceNo(draft.invoiceNo || '');
        setInvoiceDate(draft.invoiceDate || new Date().toISOString().slice(0, 10));
        setInvoiceAmt(draft.invoiceAmount ? String(draft.invoiceAmount) : '');
        setGstAmt(draft.gstAmount ? String(draft.gstAmount) : '');
        setDocuments(parseInitialDocs({ documents: draft.documents }));
        setMergedPdfUrl(draft.mergedPdfUrl || '');

        const send = draft.sendThroughDetails || {};
        if (send.partyMobile1 !== undefined) setPartyMob1(cleanVal(send.partyMobile1));
        if (send.partyMobile2 !== undefined) setPartyMob2(cleanVal(send.partyMobile2));
        if (send.partyEmail1 !== undefined) setPartyEml1(cleanVal(send.partyEmail1));
        if (send.partyEmail2 !== undefined) setPartyEml2(cleanVal(send.partyEmail2));
        if (send.asmMobile1 !== undefined) setAsmMob1(cleanVal(send.asmMobile1));
        if (send.asmMobile2 !== undefined) setAsmMob2(cleanVal(send.asmMobile2));
        if (send.asmEmail !== undefined) setAsmEmail(cleanVal(send.asmEmail));

        setCheckPartyMob1(Boolean(send.checkPartyMob1));
        setCheckPartyMob2(Boolean(send.checkPartyMob2));
        setCheckPartyEml1(Boolean(send.checkPartyEml1));
        setCheckPartyEml2(Boolean(send.checkPartyEml2));
        setCheckAsmMob1(Boolean(send.checkAsmMob1));
        setCheckAsmMob2(Boolean(send.checkAsmMob2));
        setCheckAsmEml(Boolean(send.checkAsmEml));
        setSelectAll(Boolean(send.selectAll));
      } else {
        setInvoiceNo('');
        setInvoiceDate(new Date().toISOString().slice(0, 10));
        setInvoiceAmt('');
        setGstAmt('');
        setDocuments([]);
        setMergedPdfUrl('');

        setCheckPartyMob1(false);
        setCheckPartyMob2(false);
        setCheckPartyEml1(false);
        setCheckPartyEml2(false);
        setCheckAsmMob1(false);
        setCheckAsmMob2(false);
        setCheckAsmEml(false);
        setSelectAll(false);
      }
    }
  }, [order?.id, order?.dbId, order?.draftData]);

  // ── Confirm Modal States ──────────────────────────────────────────────────
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmParams, setConfirmParams] = useState(null);
  const [activeDocIndex, setActiveDocIndex] = useState(0);
  const [showMergedPreview, setShowMergedPreview] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [showSinglePreview, setShowSinglePreview] = useState(false);

  // Memoized blob URL for previewing active single document from upload list
  const singlePdfBlobUrl = useMemo(() => {
    if (!previewDoc || !previewDoc.dataUrl) return null;
    const data = previewDoc.dataUrl;
    if (data.startsWith('http://') || data.startsWith('https://') || data.startsWith('/')) {
      return data;
    }
    const isPdf = previewDoc.name.toLowerCase().endsWith('.pdf') || data.startsWith('data:application/pdf') || data.startsWith('data:octet-stream');
    if (!isPdf) return null;
    try {
      const [header, base64Data] = data.split(',');
      if (!base64Data) return null;
      const mimeMatch = header.match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const byteChars = atob(base64Data);
      const byteNumbers = new Uint8Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
      const blob = new Blob([byteNumbers], { type: mime });
      return URL.createObjectURL(blob);
    } catch (e) {
      console.error("Error generating blob URL for single preview PDF:", e);
      return null;
    }
  }, [previewDoc, showSinglePreview]);

  // Memoized blob URL for previewing active document if it's a base64 PDF
  const activePdfBlobUrl = useMemo(() => {
    if (!documents || documents.length === 0) return null;
    const activeDoc = documents[activeDocIndex] || documents[0];
    if (!activeDoc || !activeDoc.dataUrl) return null;
    const data = activeDoc.dataUrl;
    if (data.startsWith('http://') || data.startsWith('https://') || data.startsWith('/')) {
      return data;
    }
    const isPdf = activeDoc.name.toLowerCase().endsWith('.pdf') || data.startsWith('data:application/pdf') || data.startsWith('data:octet-stream');
    if (!isPdf) return null;
    try {
      const [header, base64Data] = data.split(',');
      if (!base64Data) return null;
      const mimeMatch = header.match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const byteChars = atob(base64Data);
      const byteNumbers = new Uint8Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
      const blob = new Blob([byteNumbers], { type: mime });
      return URL.createObjectURL(blob);
    } catch (e) {
      console.error("Error generating blob URL for confirm modal PDF:", e);
      return null;
    }
  }, [documents, activeDocIndex, showConfirmModal]);

  // ── Groups with per-group challan ────────────────────────────────────────
  const rawGroups = Array.isArray(order?.groups) ? order.groups : [];
  const [groups, setGroups] = useState(() =>
    rawGroups.map(g => {
      const isDispatched = g.dispatched === true;
      return { 
        ...g, 
        dispatched: isDispatched, 
        selected: isDispatched, 
        challanNo: g.challanNo || '', 
        challanDate: g.challanDate || '',
        invoiceNo: g.invoiceNo || (isDispatched ? (order.invoiceNo || '') : ''),
        invoiceDate: g.invoiceDate || (isDispatched ? (order.invoiceDate || '') : ''),
        invoiceAmount: g.invoiceAmount || (isDispatched ? (order.invoiceAmount || 0) : 0),
        gstAmount: g.gstAmount || (isDispatched ? (order.gstAmount || 0) : 0),
        totalInvoiceAmount: g.totalInvoiceAmount || (isDispatched ? (order.totalInvoiceAmount || 0) : 0),
        documents: g.documents || (isDispatched ? (order.documents || []) : [])
      };
    })
  );
  const allSelected = groups.length > 0 && groups.every(g => g.selected || g.dispatched);
  const allDispatched = groups.length > 0 && groups.every(g => g.dispatched);
  const toggleAll   = () => {
    const undispatched = groups.filter(g => !g.dispatched);
    const someUndispatchedSelected = undispatched.some(g => g.selected);
    const targetVal = !someUndispatchedSelected;
    setGroups(gs => gs.map(g => g.dispatched ? g : { ...g, selected: targetVal }));
  };
  const toggleOne   = (id) => setGroups(gs => gs.map(g => (g.id === id && !g.dispatched) ? { ...g, selected: !g.selected } : g));
  const updateGroup = (id, field, val) => setGroups(gs => gs.map(g => g.id === id ? { ...g, [field]: val } : g));
  const fileRefs = useRef({});

  const handleUpload = (docType, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      setDocuments(prev => [...prev, {
        id: Date.now(), type: docType,
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        uploadedOn: new Date().toLocaleDateString('en-GB'),
        dataUrl: ev.target.result,
      }]);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // ── Send Through ──────────────────────────────────────────────────────────
  const partyObj = parties.find(p => p.code === order?.partyCode || p.name === order?.partyName);
  const mrObj = mrs.find(m => m.code === order?.mrCode || m.name === order?.mrName);

  const savedSend = (() => {
    const s = initialDraft?.sendThroughDetails;
    if (!s) return {};
    if (typeof s === 'object') return s;
    try { return JSON.parse(s); } catch { return {}; }
  })();

  const alreadyFinallyDispatched = savedSend.finalDispatched === true;

  const cleanVal = (val) => {
    if (!val || val === '--') return '';
    return String(val).trim();
  };

  const [partyMob1, setPartyMob1] = useState(cleanVal(partyObj?.phone)  || cleanVal(savedSend.partyMobile1) || '');
  const [partyMob2, setPartyMob2] = useState(cleanVal(partyObj?.phone2) || cleanVal(savedSend.partyMobile2) || '');
  const [partyEml1, setPartyEml1] = useState(cleanVal(partyObj?.email)  || cleanVal(savedSend.partyEmail1)  || '');
  const [partyEml2, setPartyEml2] = useState(cleanVal(partyObj?.email2) || cleanVal(savedSend.partyEmail2)  || '');
  const [asmMob1,   setAsmMob1]   = useState(cleanVal(mrObj?.phone)  || cleanVal(savedSend.asmMobile1) || '');
  const [asmMob2,   setAsmMob2]   = useState(cleanVal(mrObj?.phone2) || cleanVal(savedSend.asmMobile2) || '');
  const [asmEmail,  setAsmEmail]  = useState(cleanVal(mrObj?.email)  || cleanVal(savedSend.asmEmail)   || '');

  const [checkPartyMob1, setCheckPartyMob1] = useState(false);
  const [checkPartyMob2, setCheckPartyMob2] = useState(false);
  const [checkPartyEml1, setCheckPartyEml1] = useState(false);
  const [checkPartyEml2, setCheckPartyEml2] = useState(false);
  const [checkAsmMob1,   setCheckAsmMob1]   = useState(false);
  const [checkAsmMob2,   setCheckAsmMob2]   = useState(false);
  const [checkAsmEml,    setCheckAsmEml]    = useState(false);

  const [selectAll, setSelectAll] = useState(false);
  const [mergedPdfUrl, setMergedPdfUrl] = useState('');
  const [mergingFiles, setMergingFiles] = useState(false);

  const handleSelectAllChange = (checked) => {
    setSelectAll(checked);
    setCheckPartyMob1(checked);
    setCheckPartyMob2(checked);
    setCheckPartyEml1(checked);
    setCheckPartyEml2(checked);
    setCheckAsmMob1(checked);
    setCheckAsmMob2(checked);
    setCheckAsmEml(checked);
  };

  const handleMergeFiles = async () => {
    if (documents.length === 0) return;
    setMergingFiles(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/orders/merge-files`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documents })
      });
      if (response.ok) {
        const data = await response.json();
        setMergedPdfUrl(data.url);
        alert('All documents merged successfully into a single PDF!');
      } else {
        const err = await response.json();
        alert(`Merge failed: ${err.message || 'Unknown error'}`);
      }
    } catch (e) {
      alert(`Error merging files: ${e.message}`);
    } finally {
      setMergingFiles(false);
    }
  };

  const [saving, setSaving] = useState(false);

  const getOrderId = () => {
    if (!order) return '';
    const no = order.orderNo || order.id;
    if (!no) return '';
    return no.toString().includes('/') ? no.toString().split('/')[0] : no.toString();
  };

  const handleSaveDraft = async () => {
    setSaving(true);
    try {
      const id = order?.dbId || order?.id;
      const res = await fetch(`${API_BASE_URL}/api/orders/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isDraftSave: true,
          invoiceNo,
          invoiceDate,
          invoiceAmount: parseFloat(invoiceAmt) || 0,
          gstAmount:     parseFloat(gstAmt)     || 0,
          totalInvoiceAmount: totalAmt,
          sendThroughDetails: { 
            partyMobile1: partyMob1, 
            partyMobile2: partyMob2, 
            partyEmail1: partyEml1, 
            partyEmail2: partyEml2, 
            asmMobile1: asmMob1, 
            asmMobile2: asmMob2, 
            asmEmail,
            checkPartyMob1,
            checkPartyMob2,
            checkPartyEml1,
            checkPartyEml2,
            checkAsmMob1,
            checkAsmMob2,
            checkAsmEml,
            finalDispatched: alreadyFinallyDispatched
          },
          documents,
          mergedPdfUrl,
          dispatchedBy: userName || userId || ''
        }),
      });
      if (res.ok) {
        if (order) {
          order.draftData = {
            invoiceNo,
            invoiceDate,
            invoiceAmount: parseFloat(invoiceAmt) || 0,
            gstAmount: parseFloat(gstAmt) || 0,
            totalInvoiceAmount: totalAmt,
            documents,
            mergedPdfUrl,
            sendThroughDetails: { 
              partyMobile1: partyMob1, 
              partyMobile2: partyMob2, 
              partyEmail1: partyEml1, 
              partyEmail2: partyEml2, 
              asmMobile1: asmMob1, 
              asmMobile2: asmMob2, 
              asmEmail,
              checkPartyMob1,
              checkPartyMob2,
              checkPartyEml1,
              checkPartyEml2,
              checkAsmMob1,
              checkAsmMob2,
              checkAsmEml,
              finalDispatched: alreadyFinallyDispatched
            }
          };
        }
        alert('Draft saved successfully! Attached files and details have been saved.');
        if (onBack) onBack();
      } else {
        const err = await res.json();
        alert(`Failed to save draft: ${err.message || err.error || 'Unknown error'}`);
      }
    } catch (e) {
      alert(`Error saving draft: ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSave = (status, label) => {
    if (!invoiceNo.trim()) { alert('Invoice Number is required.'); return; }
    
    // For Part Dispatch, verify at least one group item is checked
    if (label === 'Part Dispatch') {
      const selectedCount = groups.filter(g => g.selected && !g.dispatched).length;
      if (selectedCount === 0) {
        alert('Please select at least one item for Part Dispatch.');
        return;
      }
    }

    if (documents && documents.length > 0) {
      setActiveDocIndex(0);
    }

    setConfirmParams({ status, label });
    setShowConfirmModal(true);
  };

  const executeSave = async (status, label) => {
    setShowConfirmModal(false);
    setSaving(true);
    try {
      const id = order?.dbId || order?.id;
      const res = await fetch(`${API_BASE_URL}/api/orders/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          groups: groups.map((g) => {
            const isCurrentlySelected = g.selected && !g.dispatched;
            return {
              id: g.id,
              name: g.name,
              size: g.size,
              count: g.count,
              remarks: g.remarks,
              challanNo: g.challanNo,
              challanDate: g.challanDate,
              selected: g.selected,
              dispatched: g.dispatched || isCurrentlySelected,
              invoiceNo: isCurrentlySelected ? invoiceNo : (g.invoiceNo || ''),
              invoiceDate: isCurrentlySelected ? invoiceDate : (g.invoiceDate || ''),
              invoiceAmount: isCurrentlySelected ? (parseFloat(invoiceAmt) || 0) : (g.invoiceAmount || 0),
              gstAmount: isCurrentlySelected ? (parseFloat(gstAmt) || 0) : (g.gstAmount || 0),
              totalInvoiceAmount: isCurrentlySelected ? totalAmt : (g.totalInvoiceAmount || 0),
              documents: isCurrentlySelected ? documents : (g.documents || [])
            };
          }),
          invoiceNo, invoiceDate,
          invoiceAmount: parseFloat(invoiceAmt) || 0,
          gstAmount:     parseFloat(gstAmt)     || 0,
          totalInvoiceAmount: totalAmt,
          sendThroughDetails: { 
            partyMobile1: partyMob1, 
            partyMobile2: partyMob2, 
            partyEmail1: partyEml1, 
            partyEmail2: partyEml2, 
            asmMobile1: asmMob1, 
            asmMobile2: asmMob2, 
            asmEmail,
            checkPartyMob1,
            checkPartyMob2,
            checkPartyEml1,
            checkPartyEml2,
            checkAsmMob1,
            checkAsmMob2,
            checkAsmEml,
            finalDispatched: label === 'Final Dispatch'
          },
          documents,
          mergedPdfUrl,
          dispatchedBy: userName || userId || ''
        }),
      });
      if (res.ok) {
        alert(`${label} saved successfully!`);
        window.location.reload();
      } else {
        const err = await res.json();
        alert(`Failed: ${err.message || err.error || 'Unknown error'}`);
      }
    } catch (e) {
      alert(`Error: ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  if (!order) {
    return (
      <Box sx={{ p: 6, textAlign: 'center' }}>
        <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No order selected.</Typography>
        <Button onClick={onBack} sx={{ mt: 2 }} startIcon={<ArrowBackIcon />}>Go Back</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ fontFamily: 'Inter, sans-serif', width: '100%' }}>

      {/* ── Breadcrumb ─────────────────────────────────────────────────────── */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
        <IconButton 
          onClick={onBack}
          sx={{ 
            bgcolor: 'white', 
            border: '1px solid #cbd5e1', 
            color: '#475569', 
            '&:hover': { bgcolor: '#f1f5f9', borderColor: '#94a3b8' } 
          }}
          size="small"
        >
          <ArrowBackIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <Box sx={{
          display: 'inline-flex', alignItems: 'center', gap: 0.8,
          bgcolor: '#ef4444', color: 'white', borderRadius: 2,
          px: 1.8, py: 0.55,
        }}>
          <LocalShippingIcon sx={{ fontSize: 15 }} />
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            Dispatch Section
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, color: '#94a3b8' }}>
          <NavigateNextIcon sx={{ fontSize: 16 }} />
          <HomeIcon sx={{ fontSize: 14 }} />
          <NavigateNextIcon sx={{ fontSize: 14 }} />
          <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748b' }}>
            Dispatch Section
          </Typography>
        </Box>
      </Box>

      {/* ═══════════════════════════════════════════════════════════════════════
          TWO-COLUMN LAYOUT — left 58% / right 40%
      ════════════════════════════════════════════════════════════════════════ */}
      <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start', flexWrap: { xs: 'wrap', lg: 'nowrap' } }}>

        {/* ╔══════════════════════════════════════════════════════════════════╗
            ║  LEFT COLUMN                                                     ║
            ╚══════════════════════════════════════════════════════════════════╝ */}
        <Box sx={{ flex: '1 1 58%', minWidth: 0 }}>

          {/* 1. ORDER DETAILS (ESTIMATED) */}
          <SectionHeader number="1" icon={<ReceiptIcon sx={{ fontSize: 16 }} />} title="Order Details (Estimated)" />
          <SectionBody>
            {/* Two sub-columns: extracted info | Order ID */}
            <Grid container spacing={3}>
              {/* Left: extracted metadata */}
              <Grid item xs={12} sm={6} sx={{ borderRight: { sm: '1px solid #e2e8f0' }, pr: { sm: 3 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 2 }}>
                  Order Details (Extracted)
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <InfoRow label="Party Name"    value={order.partyName} />
                  {order.partyAddress && <InfoRow label="Party Address" value={order.partyAddress || order.address} />}
                  <InfoRow label="Order Date"    value={`${order.date || ''}${order.time ? '  ' + order.time : ''}`} />
                  <InfoRow label="MR Name"       value={`${order.mrName || ''}${order.mrCode ? ' (' + order.mrCode + ')' : ''}`} />
                  <InfoRow label="Remarks"       value={order.remarks} />
                </Box>
              </Grid>

              {/* Right: Order ID display */}
              <Grid item xs={12} sm={6} sx={{ pl: { sm: 3 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 2 }}>Order ID</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  {(() => {
                    const fullNo = order?.orderNo || '';
                    const parts = fullNo.split('/');
                    const part1 = parts[0] || `SCDORD${String(order?.id || '').padStart(3, '0')}`;
                    const part2 = parts[1] || new Date(order?.createdAt || Date.now()).toLocaleDateString('en-GB').replace(/\//g, '-');
                    const part3 = parts[2] || 'M';
                    return (
                      <>
                        <TextField
                          size="small"
                          InputProps={{ readOnly: true }}
                          value={part1}
                          sx={{ width: '120px', '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem', bgcolor: '#f8fafc', fontWeight: 800, color: '#1e293b' } }}
                        />
                        <Typography sx={{ color: '#94a3b8', fontWeight: 800 }}>/</Typography>
                        <TextField
                          size="small"
                          InputProps={{ readOnly: true }}
                          value={part2}
                          sx={{ width: '100px', '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem', bgcolor: '#f8fafc', fontWeight: 800, color: '#1e293b' } }}
                        />
                        <Typography sx={{ color: '#94a3b8', fontWeight: 800 }}>/</Typography>
                        <TextField
                          size="small"
                          InputProps={{ readOnly: true }}
                          value={part3}
                          sx={{ width: '80px', '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem', bgcolor: '#f8fafc', fontWeight: 800, color: '#1e293b' } }}
                        />
                      </>
                    );
                  })()}
                  <IconButton
                    size="small"
                    sx={{ bgcolor: '#f1f5f9', color: '#64748b' }}
                  >
                    <RefreshIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
              </Grid>
            </Grid>

            {/* Groups table */}
            {groups.length > 0 && (
              <>
                <Divider sx={{ my: 2.5 }} />
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2.5 }}>
                  <Table size="small">
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                      <TableRow>
                        <TableCell padding="checkbox" sx={{ py: 1, borderBottom: '2px solid #e2e8f0' }}>
                          <Checkbox
                            checked={allSelected}
                            indeterminate={groups.some(g => g.selected) && !allSelected}
                            onChange={toggleAll}
                            disabled={allDispatched}
                            size="small"
                            sx={{ '&.Mui-checked': { color: '#d32f2f' }, '&.MuiCheckbox-indeterminate': { color: '#d32f2f' } }}
                          />
                        </TableCell>
                        {['Group', 'Packing Size', 'QTY', 'Remarks', 'Challan No.', 'Challan Date'].map(h => (
                          <TableCell key={h} sx={{ fontWeight: 800, fontSize: '0.73rem', color: '#475569', py: 1, borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>
                            {h}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {groups.map(g => (
                        <TableRow key={g.id} sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: '#fafafa' } }}>
                          <TableCell padding="checkbox" sx={{ py: 0.8 }}>
                            <Checkbox
                              checked={g.selected || !!g.dispatched}
                              onChange={() => toggleOne(g.id)}
                              disabled={!!g.dispatched}
                              size="small"
                              sx={{ '&.Mui-checked': { color: '#d32f2f' } }}
                            />
                          </TableCell>
                          <TableCell sx={{ py: 0.8 }}>
                            <Box sx={{
                              width: 30, height: 30, borderRadius: '50%',
                              bgcolor: '#1e293b', color: 'white',
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '0.72rem', fontWeight: 800,
                            }}>
                              {(g.name || g.groupName || '').slice(0, 2).toUpperCase()}
                            </Box>
                          </TableCell>
                          <TableCell sx={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', py: 0.8, whiteSpace: 'nowrap' }}>
                            {g.size || g.packingSize || '—'}
                          </TableCell>
                          <TableCell sx={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', py: 0.8 }}>
                            {g.count || g.qty || 0}
                          </TableCell>
                          <TableCell sx={{ fontSize: '0.78rem', color: '#94a3b8', py: 0.8 }}>
                            {g.remarks || '—'}
                          </TableCell>
                          <TableCell sx={{ py: 0.8 }}>
                            <TextField
                              size="small"
                              placeholder="Challan No."
                              value={g.challanNo}
                              disabled={!!g.dispatched}
                              onChange={e => updateGroup(g.id, 'challanNo', e.target.value)}
                              sx={{ ...inputSx, width: 120 }}
                              inputProps={{ style: { fontSize: '0.78rem', padding: '5px 10px' } }}
                            />
                          </TableCell>
                          <TableCell sx={{ py: 0.8 }}>
                            <TextField
                              size="small"
                              type="date"
                              value={g.challanDate}
                              disabled={!!g.dispatched}
                              onChange={e => updateGroup(g.id, 'challanDate', e.target.value)}
                              sx={{ ...inputSx, width: 145 }}
                              inputProps={{ style: { fontSize: '0.78rem', padding: '5px 10px' } }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}

            {groups.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 3, color: '#94a3b8', bgcolor: '#f8fafc', borderRadius: 2, border: '1px dashed #e2e8f0', mt: 2 }}>
                <Typography sx={{ fontSize: '0.82rem', fontWeight: 500 }}>No group packaging data available for this order.</Typography>
              </Box>
            )}
          </SectionBody>

          {/* 2. ATTACH DOCUMENTS */}
          <SectionHeader number="2" icon={<DescriptionIcon sx={{ fontSize: 16 }} />} title="Attach Documents" />
          <SectionBody>
            <Typography sx={{ fontSize: '0.76rem', color: '#64748b', mb: 2.5 }}>
              Upload related documents (PDF, JPG, PNG – Max 10MB each)
            </Typography>

            {/* Upload buttons row */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
              {DOC_TYPES.map(dt => (
                <Box key={dt.key}>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    style={{ display: 'none' }}
                    ref={el => (fileRefs.current[dt.key] = el)}
                    onChange={e => handleUpload(dt.label, e)}
                  />
                  <Button
                    variant="outlined"
                    onClick={() => fileRefs.current[dt.key]?.click()}
                    startIcon={<DescriptionIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      borderColor: dt.border,
                      color: dt.color,
                      bgcolor: dt.bg,
                      textTransform: 'none',
                      fontWeight: 700,
                      borderRadius: 2.5,
                      fontSize: '0.78rem',
                      px: 1.8, py: 0.7,
                      '&:hover': { bgcolor: dt.color, color: 'white', borderColor: dt.color },
                    }}
                  >
                    {dt.label}
                    <Typography component="span" sx={{ fontSize: '0.68rem', ml: 0.5, opacity: 0.75 }}>↑ Upload</Typography>
                  </Button>
                </Box>
              ))}
            </Box>

            {/* Uploaded files table */}
            <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', mb: 1.5, textTransform: 'uppercase', letterSpacing: 0.3 }}>
              Uploaded Files
            </Typography>

            {documents.length > 0 ? (
              <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2.5, mb: 2.5 }}>
                <Table size="small">
                  <TableHead sx={{ bgcolor: '#f8fafc' }}>
                    <TableRow>
                      {['File Name', 'Type', 'Size', 'Uploaded On', 'Action'].map(h => (
                        <TableCell key={h} sx={{ fontWeight: 800, fontSize: '0.73rem', color: '#475569', py: 1, borderBottom: '2px solid #e2e8f0' }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {documents.map(doc => (
                      <TableRow key={doc.id} sx={{ '&:last-child td': { border: 0 } }}>
                        <TableCell sx={{ fontSize: '0.78rem', fontWeight: 600, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', py: 0.8 }}>
                          {doc.name}
                        </TableCell>
                        <TableCell sx={{ py: 0.8 }}>
                          <Chip label={doc.type} size="small" sx={{ fontSize: '0.68rem', fontWeight: 700, bgcolor: '#f1f5f9' }} />
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.78rem', py: 0.8 }}>{doc.size}</TableCell>
                        <TableCell sx={{ fontSize: '0.78rem', py: 0.8 }}>{doc.uploadedOn}</TableCell>
                        <TableCell sx={{ py: 0.8, display: 'flex', gap: 0.5, alignItems: 'center' }}>
                          <IconButton
                            size="small"
                            onClick={() => { setPreviewDoc(doc); setShowSinglePreview(true); }}
                            sx={{ color: '#3b82f6', '&:hover': { bgcolor: '#eff6ff' } }}
                          >
                            <VisibilityIcon sx={{ fontSize: 15 }} />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => setDocuments(prev => prev.filter(d => d.id !== doc.id))}
                            sx={{ color: '#ef4444', '&:hover': { bgcolor: '#fee2e2' } }}
                          >
                            <DeleteIcon sx={{ fontSize: 15 }} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Box sx={{ textAlign: 'center', py: 3, bgcolor: '#f8fafc', borderRadius: 2, border: '1px dashed #e2e8f0', mb: 2.5 }}>
                <PictureAsPdfIcon sx={{ color: '#cbd5e1', fontSize: 28, mb: 0.5 }} />
                <Typography sx={{ color: '#94a3b8', fontSize: '0.78rem' }}>No files uploaded yet.</Typography>
              </Box>
            )}

            {/* Merge Documents row */}
            <Box sx={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2,
              bgcolor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 2.5, p: 2,
              flexWrap: 'wrap',
            }}>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#1e293b' }}>Merge Documents</Typography>
                <Typography sx={{ fontSize: '0.74rem', color: '#64748b' }}>Merge all uploaded documents into a single PDF file.</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Button
                  variant="contained"
                  disabled={documents.length === 0 || mergingFiles}
                  startIcon={mergingFiles ? <CircularProgress size={16} color="inherit" /> : <MergeTypeIcon />}
                  onClick={handleMergeFiles}
                  sx={{
                    bgcolor: mergedPdfUrl ? '#16a34a' : '#ef4444',
                    '&:hover': { bgcolor: mergedPdfUrl ? '#15803d' : '#dc2626' },
                    fontWeight: 700, textTransform: 'none', borderRadius: 2.5,
                    whiteSpace: 'nowrap',
                    '&.Mui-disabled': { bgcolor: '#f1f5f9', color: '#94a3b8' },
                  }}
                >
                  {mergingFiles ? 'Merging...' : (mergedPdfUrl ? 'Merged ✓' : '✕ Merge All Files')}
                </Button>
                {mergedPdfUrl && (
                  <Button
                    variant="outlined"
                    startIcon={<VisibilityIcon />}
                    onClick={() => setShowMergedPreview(true)}
                    sx={{
                      borderColor: '#16a34a', color: '#16a34a',
                      '&:hover': { borderColor: '#15803d', bgcolor: '#f0fdf4' },
                      fontWeight: 700, textTransform: 'none', borderRadius: 2.5,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    View Merged
                  </Button>
                )}
              </Box>
            </Box>
          </SectionBody>
        </Box>

        {/* ╔══════════════════════════════════════════════════════════════════╗
            ║  RIGHT COLUMN                                                    ║
            ╚══════════════════════════════════════════════════════════════════╝ */}
        <Box sx={{ flex: '1 1 38%', minWidth: 280 }}>

          {/* 3. INVOICE DETAILS */}
          <SectionHeader number="3" icon={<ReceiptIcon sx={{ fontSize: 16 }} />} title="Invoice Details" />
          <SectionBody>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FieldLabel required>Invoice Number</FieldLabel>
                <TextField
                  fullWidth size="small"
                  placeholder="Enter Invoice Number"
                  value={invoiceNo}
                  onChange={e => setInvoiceNo(e.target.value)}
                  sx={inputSx}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FieldLabel required>Invoice Date</FieldLabel>
                <TextField
                  fullWidth size="small" type="date"
                  value={invoiceDate}
                  onChange={e => setInvoiceDate(e.target.value)}
                  sx={inputSx}
                  inputProps={{ max: new Date().toISOString().slice(0, 10) }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FieldLabel required>Invoice Amount (₹)</FieldLabel>
                <TextField
                  fullWidth size="small" type="number"
                  placeholder="Enter Invoice Amount"
                  value={invoiceAmt}
                  onChange={e => setInvoiceAmt(e.target.value)}
                  InputProps={{ startAdornment: <Typography sx={{ mr: 0.5, color: '#94a3b8', fontWeight: 700, fontSize: '0.85rem' }}>₹</Typography> }}
                  sx={inputSx}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FieldLabel>GST Amount (₹)</FieldLabel>
                <TextField
                  fullWidth size="small" type="number"
                  placeholder="Enter GST Amount"
                  value={gstAmt}
                  onChange={e => setGstAmt(e.target.value)}
                  InputProps={{ startAdornment: <Typography sx={{ mr: 0.5, color: '#94a3b8', fontWeight: 700, fontSize: '0.85rem' }}>₹</Typography> }}
                  sx={inputSx}
                />
              </Grid>
              <Grid item xs={12}>
                <FieldLabel>Total Invoice Amount (₹)</FieldLabel>
                <Box sx={{
                  border: '1.5px solid #e2e8f0', borderRadius: 2,
                  px: 2, py: 1.2, bgcolor: '#f8fafc',
                }}>
                  <Typography sx={{
                    fontSize: '1.5rem', fontWeight: 900,
                    color: totalAmt > 0 ? '#16a34a' : '#94a3b8',
                    letterSpacing: -0.5,
                  }}>
                    {totalAmt > 0 ? `₹ ${totalAmt.toFixed(2)}` : '0.00'}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </SectionBody>

          {/* 4. SEND THROUGH (PARTY DETAILS) */}
          <SectionHeader number="4" icon={<SendIcon sx={{ fontSize: 16 }} />} title="Send Through (Party Details)" />
          <SectionBody>
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectAll}
                  onChange={e => handleSelectAllChange(e.target.checked)}
                  size="small"
                  sx={{ '&.Mui-checked': { color: '#d32f2f' } }}
                />
              }
              label={<Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569' }}>Select All</Typography>}
              sx={{ mb: 2 }}
            />

            {/* To Party */}
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#ef4444', textTransform: 'uppercase', letterSpacing: 0.5, mb: 1.5 }}>
              To Party
            </Typography>
            <Grid container spacing={1.5} sx={{ mb: 2 }}>
              {[
                { label: 'Party Mobile Number 1', val: partyMob1, set: setPartyMob1, checked: checkPartyMob1, setChecked: setCheckPartyMob1, icon: <PhoneIcon sx={{ fontSize: 15 }} />, type: 'tel',   ph: 'Enter Mobile Number' },
                { label: 'Party Mobile Number 2', val: partyMob2, set: setPartyMob2, checked: checkPartyMob2, setChecked: setCheckPartyMob2, icon: <PhoneIcon sx={{ fontSize: 15 }} />, type: 'tel',   ph: 'Enter Mobile Number' },
                { label: 'Party Email 1',          val: partyEml1, set: setPartyEml1, checked: checkPartyEml1, setChecked: setCheckPartyEml1, icon: <EmailIcon sx={{ fontSize: 15 }} />, type: 'email', ph: 'Enter Email' },
                { label: 'Party Email 2',          val: partyEml2, set: setPartyEml2, checked: checkPartyEml2, setChecked: setCheckPartyEml2, icon: <EmailIcon sx={{ fontSize: 15 }} />, type: 'email', ph: 'Enter Email' },
              ].map(f => (
                <Grid item xs={12} sm={6} key={f.label}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                    <Checkbox
                      size="small"
                      checked={f.checked}
                      onChange={e => f.setChecked(e.target.checked)}
                      sx={{ p: 0, '&.Mui-checked': { color: '#d32f2f' } }}
                    />
                    <Typography sx={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.2 }}>
                      {f.label}
                    </Typography>
                  </Box>
                  <TextField
                    fullWidth size="small" type={f.type}
                    placeholder={f.ph}
                    value={f.val}
                    onChange={e => f.set(e.target.value)}
                    InputProps={{ startAdornment: <Box sx={{ mr: 0.5, color: '#94a3b8', display: 'flex', alignItems: 'center' }}>{f.icon}</Box> }}
                    sx={inputSx}
                  />
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ mb: 2 }} />

            {/* To ASM */}
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#1d4ed8', textTransform: 'uppercase', letterSpacing: 0.5, mb: 1.5 }}>
              To ASM
            </Typography>
            <Grid container spacing={1.5}>
              {[
                { label: 'ASM Mobile Number 1', val: asmMob1,  set: setAsmMob1,  checked: checkAsmMob1, setChecked: setCheckAsmMob1, icon: <PhoneIcon sx={{ fontSize: 15 }} />, type: 'tel',   ph: 'Enter Mobile Number', sm: 6 },
                { label: 'ASM Mobile Number 2', val: asmMob2,  set: setAsmMob2,  checked: checkAsmMob2, setChecked: setCheckAsmMob2, icon: <PhoneIcon sx={{ fontSize: 15 }} />, type: 'tel',   ph: 'Enter Mobile Number', sm: 6 },
                { label: 'ASM Email',            val: asmEmail, set: setAsmEmail, checked: checkAsmEml,  setChecked: setCheckAsmEml,  icon: <EmailIcon sx={{ fontSize: 15 }} />, type: 'email', ph: 'Enter Email',         sm: 12 },
              ].map(f => (
                <Grid item xs={12} sm={f.sm} key={f.label}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                    <Checkbox
                      size="small"
                      checked={f.checked}
                      onChange={e => f.setChecked(e.target.checked)}
                      sx={{ p: 0, '&.Mui-checked': { color: '#d32f2f' } }}
                    />
                    <Typography sx={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.2 }}>
                      {f.label}
                    </Typography>
                  </Box>
                  <TextField
                    fullWidth size="small" type={f.type}
                    placeholder={f.ph}
                    value={f.val}
                    onChange={e => f.set(e.target.value)}
                    InputProps={{ startAdornment: <Box sx={{ mr: 0.5, color: '#94a3b8', display: 'flex', alignItems: 'center' }}>{f.icon}</Box> }}
                    sx={inputSx}
                  />
                </Grid>
              ))}
            </Grid>
          </SectionBody>
        </Box>
      </Box>

      {/* ── Bottom Action Buttons ──────────────────────────────────────────── */}
      <Box sx={{
        display: 'flex', gap: 1.5, justifyContent: 'flex-end',
        flexWrap: 'wrap', pt: 2.5, mt: 0.5,
        borderTop: '1.5px solid #e2e8f0',
      }}>
        <Button
          variant="contained"
          onClick={onBack}
          disabled={saving}
          sx={{
            bgcolor: '#ef4444', '&:hover': { bgcolor: '#dc2626' },
            fontWeight: 700, textTransform: 'none', borderRadius: 2.5, px: 3,
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={saving || alreadyFinallyDispatched}
          onClick={handleSaveDraft}
          startIcon={saving ? <CircularProgress size={14} color="inherit" /> : <SaveIcon sx={{ fontSize: 18 }} />}
          sx={{
            bgcolor: '#0284c7', '&:hover': { bgcolor: '#0369a1' },
            fontWeight: 700, textTransform: 'none', borderRadius: 2.5, px: 3,
            '&.Mui-disabled': { bgcolor: '#f1f5f9', color: '#94a3b8' },
          }}
        >
          Save as Draft
        </Button>
        <Button
          variant="contained"
          disabled={saving || alreadyFinallyDispatched}
          onClick={() => handleSave('Dispatched from Company', 'Part Dispatch')}
          startIcon={saving ? <CircularProgress size={14} color="inherit" /> : <LocalShippingIcon sx={{ fontSize: 18 }} />}
          sx={{
            bgcolor: '#1d4ed8', '&:hover': { bgcolor: '#1e40af' },
            fontWeight: 700, textTransform: 'none', borderRadius: 2.5, px: 3,
          }}
        >
          Part Dispatch &amp; Send
        </Button>
        <Button
          variant="contained"
          disabled={saving || alreadyFinallyDispatched}
          onClick={() => handleSave('Dispatched from Company', 'Final Dispatch')}
          startIcon={saving ? <CircularProgress size={14} color="inherit" /> : <CheckCircleIcon sx={{ fontSize: 18 }} />}
          sx={{
            bgcolor: '#16a34a', '&:hover': { bgcolor: '#15803d' },
            fontWeight: 700, textTransform: 'none', borderRadius: 2.5, px: 3,
          }}
        >
          Final Dispatch &amp; Send
        </Button>
      </Box>

      {/* ── Confirmation & Preview Dialog ────────────────────────────────────── */}
      <Dialog
        open={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', pb: 1 }}>
          Confirm Dispatch Preview
        </DialogTitle>
        <DialogContent dividers sx={{ py: 2 }}>
          {confirmParams && (
            <Grid container spacing={3}>
              {/* Left Column: Document Preview */}
              <Grid item xs={12} md={7.5} sx={{ display: 'flex', flexDirection: 'column', borderRight: { md: '1px solid #e2e8f0' }, pr: { md: 3 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.82rem', color: '#1e293b', mb: 1.5 }}>
                  Document Preview
                </Typography>
                {documents.length > 0 ? (
                  <>
                    {/* Switcher Row */}
                    <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                      {documents.map((doc, idx) => (
                        <Chip
                          key={doc.id || idx}
                          label={`${doc.type}: ${doc.name}`}
                          onClick={() => setActiveDocIndex(idx)}
                          color={activeDocIndex === idx ? "primary" : "default"}
                          variant={activeDocIndex === idx ? "filled" : "outlined"}
                          size="small"
                          sx={{ 
                            fontWeight: 700, 
                            fontSize: '0.7rem',
                            height: 24,
                            cursor: 'pointer',
                            '&.MuiChip-filledPrimary': { bgcolor: '#1d4ed8' }
                          }}
                        />
                      ))}
                    </Box>

                    {/* Preview box */}
                    <Box sx={{ height: '520px', border: '1px solid #e2e8f0', borderRadius: 2.5, overflow: 'hidden', bgcolor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      {(() => {

                        const currentDoc = documents[activeDocIndex] || documents[0];
                        if (!currentDoc) return null;
                        const isPdf = currentDoc.name.toLowerCase().endsWith('.pdf') || currentDoc.dataUrl.startsWith('data:application/pdf') || currentDoc.dataUrl.startsWith('data:octet-stream');
                        if (isPdf) {
                          return (
                            <iframe
                              src={activePdfBlobUrl || currentDoc.dataUrl}
                              title="Document PDF Preview"
                              style={{ width: '100%', height: '100%', border: 'none' }}
                            />
                          );
                        } else {
                          return (
                            <img
                              src={currentDoc.dataUrl}
                              alt="Document Image Preview"
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                            />
                          );
                        }
                      })()}
                    </Box>
                  </>
                ) : (
                  <Box sx={{ height: '350px', border: '1.5px dashed #cbd5e1', borderRadius: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f8fafc' }}>
                    <Typography sx={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 600, fontStyle: 'italic' }}>
                      No documents uploaded for preview
                    </Typography>
                  </Box>
                )}
              </Grid>

              {/* Right Column: Dispatch Details */}
              <Grid item xs={12} md={4.5}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#64748b', mb: 2, textTransform: 'uppercase' }}>
                  Action: {confirmParams.label}
                </Typography>
                
                {/* Invoice details */}
                <Box sx={{ bgcolor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 2.5, p: 2, mb: 3 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1.5, borderBottom: '1px solid #e2e8f0', pb: 0.5 }}>
                    Invoice Details
                  </Typography>
                  <Grid container spacing={1.5}>
                    <Grid item xs={6}>
                      <Typography sx={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Invoice No.</Typography>
                      <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b' }}>{invoiceNo}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography sx={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Invoice Date</Typography>
                      <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b' }}>{invoiceDate}</Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography sx={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Total Invoice Amount</Typography>
                      <Typography sx={{ fontSize: '1rem', fontWeight: 900, color: '#16a34a' }}>₹ {totalAmt.toFixed(2)}</Typography>
                    </Grid>
                  </Grid>
                </Box>

                {/* Group items */}
                <Box sx={{ mb: 3 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1.5 }}>
                    Group Items being Dispatched
                  </Typography>
                  {(() => {
                    const itemsToDisp = confirmParams.label === 'Part Dispatch'
                      ? groups.filter(g => g.selected && !g.dispatched)
                      : groups.filter(g => !g.dispatched);
                    
                    if (itemsToDisp.length === 0) {
                      return <Typography sx={{ fontSize: '0.78rem', color: '#64748b', fontStyle: 'italic' }}>No group items.</Typography>;
                    }

                    return (
                      <List disablePadding sx={{ border: '1px solid #e2e8f0', borderRadius: 2.5, overflow: 'hidden', maxHeight: '200px', overflowY: 'auto' }}>
                        {itemsToDisp.map((g, idx) => (
                          <ListItem
                            key={g.id || idx}
                            divider={idx < itemsToDisp.length - 1}
                            sx={{ py: 1, px: 2, bgcolor: idx % 2 === 0 ? '#f8fafc' : '#ffffff' }}
                          >
                            <ListItemText
                              primary={
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, color: '#0d47a1' }}>
                                    {g.name} ({g.size})
                                  </Typography>
                                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b' }}>
                                    Qty: {g.count || g.qty || 0}
                                  </Typography>
                                </Box>
                              }
                              secondary={g.remarks ? `Remarks: ${g.remarks}` : null}
                              secondaryTypographyProps={{ sx: { fontSize: '0.7rem', color: '#64748b', mt: 0.2 } }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    );
                  })()}
                </Box>

                {/* Document attachments */}
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1.5 }}>
                    Attachments Included ({documents.length})
                  </Typography>
                  {documents.length > 0 ? (
                    <List disablePadding sx={{ border: '1px solid #e2e8f0', borderRadius: 2.5, overflow: 'hidden', maxHeight: '150px', overflowY: 'auto' }}>
                      {documents.map((doc, idx) => (
                        <ListItem
                          key={doc.id || idx}
                          divider={idx < documents.length - 1}
                          sx={{ py: 0.8, px: 1.5, bgcolor: idx % 2 === 0 ? '#f8fafc' : '#ffffff' }}
                        >
                          <ListItemText
                            primary={
                              <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>
                                {doc.name}
                              </Typography>
                            }
                            secondary={doc.type}
                            secondaryTypographyProps={{ sx: { fontSize: '0.65rem', color: '#94a3b8' } }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <Typography sx={{ fontSize: '0.75rem', color: '#64748b', fontStyle: 'italic', p: 1, border: '1px dashed #cbd5e1', borderRadius: 2, textAlign: 'center' }}>
                      No files uploaded yet.
                    </Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button
            variant="outlined"
            onClick={() => setShowConfirmModal(false)}
            sx={{
              borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.8rem',
              color: '#64748b', borderColor: '#cbd5e1'
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => executeSave(confirmParams.status, confirmParams.label)}
            sx={{
              borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.8rem',
              bgcolor: confirmParams?.label === 'Final Dispatch' ? '#16a34a' : '#1d4ed8',
              '&:hover': { bgcolor: confirmParams?.label === 'Final Dispatch' ? '#15803d' : '#1e40af' }
            }}
          >
            Acknowledge &amp; Confirm Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Separate Merged PDF Preview Dialog ────────────────────────────────── */}
      <Dialog
        open={showMergedPreview}
        onClose={() => setShowMergedPreview(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Merged PDF Preview</span>
          <Button variant="outlined" size="small" onClick={() => setShowMergedPreview(false)} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>Close</Button>
        </DialogTitle>
        <DialogContent dividers sx={{ py: 2 }}>
          {mergedPdfUrl ? (
            <Box sx={{ height: '600px', border: '1px solid #e2e8f0', borderRadius: 2.5, overflow: 'hidden', bgcolor: '#f8fafc' }}>
              {(() => {
                let srcUrl = mergedPdfUrl;
                const isBase64Pdf = mergedPdfUrl.startsWith('data:application/pdf') || mergedPdfUrl.startsWith('data:octet-stream');
                if (isBase64Pdf) {
                  try {
                    const [header, base64Data] = mergedPdfUrl.split(',');
                    const mimeMatch = header.match(/:(.*?);/);
                    const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
                    const byteChars = atob(base64Data);
                    const byteNumbers = new Uint8Array(byteChars.length);
                    for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
                    const blob = new Blob([byteNumbers], { type: mime });
                    srcUrl = URL.createObjectURL(blob);
                  } catch (e) {
                    console.error("Error generating blob URL for merged PDF:", e);
                  }
                } else {
                  if (!mergedPdfUrl.startsWith('http') && !mergedPdfUrl.startsWith('data:')) {
                    srcUrl = `${API_BASE_URL}${mergedPdfUrl.startsWith('/') ? '' : '/'}${mergedPdfUrl}`;
                  }
                }
                return (
                  <iframe
                    src={srcUrl}
                    title="Merged Document PDF Preview"
                    style={{ width: '100%', height: '100%', border: 'none' }}
                  />
                );
              })()}
            </Box>
          ) : (
            <Typography sx={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', py: 4 }}>
              No merged PDF available.
            </Typography>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Separate Single Document Preview Dialog ────────────────────────────── */}
      <Dialog
        open={showSinglePreview}
        onClose={() => { setShowSinglePreview(false); setPreviewDoc(null); }}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Preview: {previewDoc?.name}</span>
          <Button variant="outlined" size="small" onClick={() => { setShowSinglePreview(false); setPreviewDoc(null); }} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>Close</Button>
        </DialogTitle>
        <DialogContent dividers sx={{ py: 2 }}>
          {previewDoc ? (
            <Box sx={{ height: '600px', border: '1px solid #e2e8f0', borderRadius: 2.5, overflow: 'hidden', bgcolor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {(() => {
                const docUrl = previewDoc.dataUrl || previewDoc.url || '';
                const isPdf = (previewDoc.name && previewDoc.name.toLowerCase().endsWith('.pdf')) || docUrl.startsWith('data:application/pdf') || docUrl.startsWith('data:octet-stream');
                if (isPdf) {
                  return (
                    <iframe
                      src={singlePdfBlobUrl || docUrl}
                      title="Single Document PDF Preview"
                      style={{ width: '100%', height: '100%', border: 'none' }}
                    />
                  );
                } else {
                  return (
                    <img
                      src={singlePdfBlobUrl || docUrl}
                      alt="Single Document Image Preview"
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    />
                  );
                }
              })()}
            </Box>
          ) : (
            <Typography sx={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', py: 4 }}>
              No document available for preview.
            </Typography>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
