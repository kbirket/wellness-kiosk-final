// @ts-nocheck
'use client';
import { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner, Html5Qrcode } from 'html5-qrcode';
import { Users, Search, QrCode, CreditCard, X, CheckCircle, AlertCircle, TrendingUp, Calendar, MapPin, Mail, LogOut, ShieldCheck, Phone, Activity, ChevronRight, LayoutDashboard, Filter, Download, Bell, FileText, Plus, Smartphone, Clock, Camera, UserCircle, Lock, Printer, Trash2, Briefcase, KeyRound, Eye, HelpCircle, RotateCcw, Pencil } from 'lucide-react';

const QRCode = ({ data, size = 160, darkColor = '#001f3f' }) => { const hexColor = darkColor.replace('#', ''); const safeData = encodeURIComponent(data || "WC-000"); const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${safeData}&color=${hexColor}&bgcolor=ffffff`; return <img src={qrUrl} alt="QR Code" style={{ width: size, height: size, display: 'block' }} />; };

const DonutChart = ({ data, totalLabel }) => { const total = data.reduce((sum, d) => sum + d.value, 0) || 1; let currentPercent = 0; const stops = data.filter(d => d.value > 0).map(d => { const percent = (d.value / total) * 100; const stop = `${d.color} ${currentPercent}% ${currentPercent + percent}%`; currentPercent += percent; return stop; }).join(', '); return (<div className="flex items-center justify-center gap-8 print:gap-4"><div className="relative w-48 h-48 print:w-36 print:h-36 rounded-full shadow-sm" style={{ background: stops ? `conic-gradient(${stops})` : '#e2e8f0', printColorAdjust: 'exact' }}><div className="absolute inset-5 print:inset-4 bg-white rounded-full flex flex-col items-center justify-center shadow-inner"><span className="text-3xl print:text-2xl font-black text-[#001f3f] leading-none">{total === 1 && data.every(d => d.value === 0) ? 0 : data.reduce((s,d)=>s+d.value,0)}</span><span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest print:text-[7px]">{totalLabel}</span></div></div><div className="space-y-2 flex-1 print:space-y-1">{data.filter(d => d.value > 0).map((d, i) => (<div key={i} className="flex justify-between items-center text-sm print:text-xs border-b border-slate-50 print:border-slate-200 last:border-0 pb-1"><div className="flex items-center gap-2 print:gap-1"><span className="w-3 h-3 print:w-2 print:h-2 rounded-full" style={{ backgroundColor: d.color, printColorAdjust: 'exact' }}></span><span className="font-bold text-slate-600 print:text-black">{d.label}</span></div><span className="font-black text-[#001f3f]">{d.value}</span></div>))}</div></div>); };
const MemberPhoto = ({ src, name, size = 40, className = '' }) => {
  if (src) return <img src={src} alt={name} className={`rounded-full object-cover shrink-0 ${className}`} style={{ width: size, height: size }} />;
  return <div className={`rounded-full bg-slate-200 flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }}><span className="font-black text-slate-400" style={{ fontSize: size * 0.38 }}>{name ? name.charAt(0).toUpperCase() : '?'}</span></div>;
};

const LOGO_URL = 'https://pattersonhc.org/sites/default/files/wellness_white.png';

const THERAPY_DEPTS = ['Physical Therapy', 'Occupational Therapy', 'Cardiopulmonary Therapy', 'Speech Therapy'];
const REFERRING_PROVIDERS = ['Dr. Kibar', 'Dr. Leavitt', 'Karlie Parker', 'Megan Ricke', 'Madi Koster', 'Mattie Passet', 'Renee Pence', 'Elizabeth Caudillo', 'Leah Gerdes (Hospitalist)'];
// Turns the specific name into a countable category for reporting.
const passSourceFor = (name) => {
  if (!name) return 'Paid at Desk';
  if (name === 'Staff Comp') return 'Staff Comp';
  if (name === 'Former Member') return 'Former Member';
  if (THERAPY_DEPTS.indexOf(name) !== -1) return 'Therapy';
  if (REFERRING_PROVIDERS.indexOf(name) !== -1) return 'Provider';
  return 'Other';
};
const PassSourceSelect = ({ id, defaultValue, className }) => {
  const known = ['', 'Staff Comp'].concat(THERAPY_DEPTS).concat(REFERRING_PROVIDERS);
  const legacy = defaultValue && known.indexOf(defaultValue) === -1 ? defaultValue : null;
  return (
    <select id={id} defaultValue={defaultValue || ''} className={className}>
      <option value="">Paid at desk (no referral)</option>
      <option value="Staff Comp">Staff comp</option>
      {legacy && <option value={legacy}>{legacy} (existing)</option>}
      <optgroup label="Therapy Department">
        {THERAPY_DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
      </optgroup>
      <optgroup label="Referring Provider">
        {REFERRING_PROVIDERS.map(pv => <option key={pv} value={pv}>{pv}</option>)}
      </optgroup>
    </select>
  );
};

const PeriodSelector = ({ value, onChange, customStart, customEnd, onCustomStartChange, onCustomEndChange }) => (
    <div className="flex flex-wrap items-center gap-2">
    <select value={value} onChange={onChange} className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] font-bold text-slate-700 cursor-pointer shadow-sm">
      <optgroup label="Monthly">
        {['01-2026','02-2026','03-2026','04-2026','05-2026','06-2026','07-2026','08-2026','09-2026','10-2026','11-2026','12-2026'].map(v => { const [m, y] = v.split('-'); return <option key={v} value={v}>{new Date(y, m - 1).toLocaleDateString('en-US', {month: 'long', year: 'numeric'})}</option>; })}
      </optgroup>
      <optgroup label="Quarterly">
        <option value="Q1-2026">Q1 2026 (Jan - Mar)</option>
        <option value="Q2-2026">Q2 2026 (Apr - Jun)</option>
        <option value="Q3-2026">Q3 2026 (Jul - Sep)</option>
        <option value="Q4-2026">Q4 2026 (Oct - Dec)</option>
      </optgroup>
      <optgroup label="Custom">
        <option value="custom">Custom Range...</option>
      </optgroup>
    </select>
    {value === 'custom' && customStart !== undefined && (
      <>
        <input type="date" value={customStart} max={customEnd} onChange={onCustomStartChange} className="p-3 bg-white border border-[#1080ad] rounded-xl outline-none font-bold text-slate-700 cursor-pointer shadow-sm" title="Start date" />
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">to</span>
        <input type="date" value={customEnd} min={customStart} onChange={onCustomEndChange} className="p-3 bg-white border border-[#1080ad] rounded-xl outline-none font-bold text-slate-700 cursor-pointer shadow-sm" title="End date" />
      </>
    )}
    </div>
  );

export default function WellnessHub() {
  const [isMounted, setIsMounted] = useState(false);
  const [currentDateString, setCurrentDateString] = useState('');
  const [paymentModal, setPaymentModal] = useState(null);   const [checkNumber, setCheckNumber] = useState(''); const [proratePayment, setProratePayment] = useState(false); const [customPayAmount, setCustomPayAmount] = useState(''); const [paymentNote, setPaymentNote] = useState('');
    const [firstPayment, setFirstPayment] = useState({ open: false, prorated: false, method: null, memberData: null });
  const [view, setView] = useState(() => {   if (typeof window !== 'undefined') {     const params = new URLSearchParams(window.location.search);     return params.get('view') || 'landing';   }   return 'landing'; });
  const [user, setUser] = useState(null);
  const [activeMember, setActiveMember] = useState(null);
  const [activeCorp, setActiveCorp] = useState(null);
  const [sessionToken, setSessionToken] = useState(null);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [members, setMembers] = useState([]);
  const [visits, setVisits] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
const [searchQuery, setSearchQuery] = useState('');       const [memberFilter, setMemberFilter] = useState('all');     const [recentCutoffDate, setRecentCutoffDate] = useState(() => { var d = new Date(); d.setDate(d.getDate() - 30); return d.toLocaleDateString('en-CA'); });
  const [customRangeStart, setCustomRangeStart] = useState(() => { const d = new Date(); d.setDate(d.getDate() - 30); return d.toLocaleDateString('en-CA'); });
  const [customRangeEnd, setCustomRangeEnd] = useState(() => new Date().toLocaleDateString('en-CA'));
  const [quickSearch, setQuickSearch] = useState('');
  const [viewingCenter, setViewingCenter] = useState('both');
  const [selectedMember, setSelectedMember] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [scannerActive, setScannerActive] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newMemberPin, setNewMemberPin] = useState(null);
  const [familyFlow, setFamilyFlow] = useState(null);
  const [existingFamSearch, setExistingFamSearch] = useState('');
  const [corporatePartners, setCorporatePartners] = useState([]);
  const [selectedSponsor, setSelectedSponsor] = useState('');
  const [customSponsor, setCustomSponsor] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [kioskMessage, setKioskMessage] = useState({text: '', type: '', subtext: ''});
  const [kioskInput, setKioskInput] = useState('');   const [checkInProcessing, setCheckInProcessing] = useState(false);
  const [pinModal, setPinModal] = useState(null);
  const [pinInput, setPinInput] = useState('');
  const [visitors, setVisitors] = useState([]);
  const [showAllCheckins, setShowAllCheckins] = useState(false);   const [checkinDate, setCheckinDate] = useState(() => new Date().toLocaleDateString('en-CA'));
  const [showAllMemberVisits, setShowAllMemberVisits] = useState(false);
  const [activeClass, setActiveClass] = useState(null);   const [savedClassRosters, setSavedClassRosters] = useState({});
  const [kioskMode, setKioskMode] = useState('Gym');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showAllBriefings, setShowAllBriefings] = useState(false);
  const [toast, setToast] = useState(null);
  const [reportMonth, setReportMonth] = useState(() => {
    const now = new Date();
    return `${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()}`;
  });
  
  const [usageBasedCorps, setUsageBasedCorps] = useState(() => { try { return JSON.parse(localStorage.getItem('wellnessUsagePrefs')) || {}; } catch(e) { return {}; } });
  const [expandedCorpId, setExpandedCorpId] = useState(null);
  const [editingCorp, setEditingCorp] = useState(null);
  const [corpPaymentModal, setCorpPaymentModal] = useState(null);
  const [invoiceMenu, setInvoiceMenu] = useState(null);
  const [showResolvedFlags, setShowResolvedFlags] = useState(false);
  const [showAddVisitorModal, setShowAddVisitorModal] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [memberSearch, setMemberSearch] = useState('');
  const [memberPinStep, setMemberPinStep] = useState(null);
  const [memberPinInput, setMemberPinInput] = useState('');
  const [memberLoginError, setMemberLoginError] = useState('');
  const [helpSearch, setHelpSearch] = useState('');
  const [kioskStaffMenu, setKioskStaffMenu] = useState(false);
  const [editingVisitor, setEditingVisitor] = useState(null);
 const [corpSearch, setCorpSearch] = useState('');
  const [compedSearch, setCompedSearch] = useState('');
  const [addExistingModal, setAddExistingModal] = useState(null);
  const [addExistingSearch, setAddExistingSearch] = useState('');
  const [renewMenuOpen, setRenewMenuOpen] = useState(null);   
 const [editVisitModal, setEditVisitModal] = useState(null);
  const [payments, setPayments] = useState([]);
 const [cardRequestModal, setCardRequestModal] = useState(null);
const [cardRequestNote, setCardRequestNote] = useState('');
const [visitorDupMatch, setVisitorDupMatch] = useState(null);
  const [cardRequestType, setCardRequestType] = useState('Fob');
  const [letterLang, setLetterLang] = useState('en');
  const [kioskLang, setKioskLang] = useState('en');
  const [requestCardOnAdd, setRequestCardOnAdd] = useState(false);
  const [requestCardNoteOnAdd, setRequestCardNoteOnAdd] = useState('');
  const [cardQueue, setCardQueue] = useState([]);
const [selectedFobs, setSelectedFobs] = useState([]);
const [fobCenterFilter, setFobCenterFilter] = useState('all');  
const [editPaymentModal, setEditPaymentModal] = useState(null);
const [savingOnboarding, setSavingOnboarding] = useState(false);
const [blockedCheckins, setBlockedCheckins] = useState([]);
  const [airtableClasses, setAirtableClasses] = useState([]);
const [classOverrides, setClassOverrides] = useState([]);
  const [editingClass, setEditingClass] = useState(null);
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [cancellingClass, setCancellingClass] = useState(null);
  const [oneOffClass, setOneOffClass] = useState(null);
  const [savingClass, setSavingClass] = useState(false);  const [convertingVisitor, setConvertingVisitor] = useState(null);
  const [convertingBusy, setConvertingBusy] = useState(false);
  const saveOnboardingField = async (member, fields) => {
    setSavingOnboarding(true);
    try {
      const res = await logFetch('/api/update-onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ airtableId: member.airtableId, fields })
      });
      const result = await res.json();
      if (result.success) {
        setMembers(prev => prev.map(m => {
          if (m.airtableId !== member.airtableId) return m;
          const updated = { ...m };
          if ('Basic Orientation' in fields) updated.basicOrientation = fields['Basic Orientation'];
          if ('Basic Orientation Date' in fields) updated.basicOrientationDate = fields['Basic Orientation Date'] || '';
          if ('Paperwork Completed' in fields) updated.paperworkCompleted = fields['Paperwork Completed'];
          if ('Paperwork Completed Date' in fields) updated.paperworkCompletedDate = fields['Paperwork Completed Date'] || '';
          if ('24/7 Access Orientation' in fields) updated.accessOrientation24 = fields['24/7 Access Orientation'];
          if ('24/7 Access Orientation Date' in fields) updated.accessOrientationDate24 = fields['24/7 Access Orientation Date'] || '';
          if ('First Day Free' in fields) updated.firstDayFree = fields['First Day Free'];
          if ('First Day Free Date' in fields) updated.firstDayFreeDate = fields['First Day Free Date'] || '';
          if ('Onboarding Notes' in fields) updated.onboardingNotes = fields['Onboarding Notes'] || '';
          if ('Is Minor' in fields) updated.isMinor = fields['Is Minor'];
          if ('Turns 18 Date' in fields) updated.turns18Date = fields['Turns 18 Date'] || '';
                if ('Parent Permission Form' in fields) updated.parentPermission = fields['Parent Permission Form'];
                if ('May Attend Alone' in fields) updated.mayAttendAlone = fields['May Attend Alone'];
                if ('Parent Permission Form Date' in fields) updated.parentPermissionDate = fields['Parent Permission Form Date'] || '';
                if ('Auto-Pay ACH' in fields) updated.achAutoPay = fields['Auto-Pay ACH'];
                if ('ACH Draft Day' in fields) updated.achDraftDay = fields['ACH Draft Day'];
                               if ('Corporate ACH' in fields) updated.corpAchPay = fields['Corporate ACH'];
                if ('Family Primary' in fields) updated.familyPrimary = fields['Family Primary'];
          return updated;
        }));
        setSelectedMember(prev => {
          if (!prev || prev.airtableId !== member.airtableId) return prev;
          const updated = { ...prev };
          if ('Basic Orientation' in fields) updated.basicOrientation = fields['Basic Orientation'];
          if ('Basic Orientation Date' in fields) updated.basicOrientationDate = fields['Basic Orientation Date'] || '';
          if ('Paperwork Completed' in fields) updated.paperworkCompleted = fields['Paperwork Completed'];
          if ('Paperwork Completed Date' in fields) updated.paperworkCompletedDate = fields['Paperwork Completed Date'] || '';
          if ('24/7 Access Orientation' in fields) updated.accessOrientation24 = fields['24/7 Access Orientation'];
          if ('24/7 Access Orientation Date' in fields) updated.accessOrientationDate24 = fields['24/7 Access Orientation Date'] || '';
          if ('First Day Free' in fields) updated.firstDayFree = fields['First Day Free'];
          if ('First Day Free Date' in fields) updated.firstDayFreeDate = fields['First Day Free Date'] || '';
          if ('Onboarding Notes' in fields) updated.onboardingNotes = fields['Onboarding Notes'] || '';
          if ('Is Minor' in fields) updated.isMinor = fields['Is Minor'];
          if ('Turns 18 Date' in fields) updated.turns18Date = fields['Turns 18 Date'] || '';
                if ('Parent Permission Form' in fields) updated.parentPermission = fields['Parent Permission Form'];
                if ('May Attend Alone' in fields) updated.mayAttendAlone = fields['May Attend Alone'];
                if ('Parent Permission Form Date' in fields) updated.parentPermissionDate = fields['Parent Permission Form Date'] || '';
                if ('Auto-Pay ACH' in fields) updated.achAutoPay = fields['Auto-Pay ACH'];
                if ('ACH Draft Day' in fields) updated.achDraftDay = fields['ACH Draft Day'];
                                if ('Corporate ACH' in fields) updated.corpAchPay = fields['Corporate ACH'];
                if ('Family Primary' in fields) updated.familyPrimary = fields['Family Primary'];
          return updated;
        });
      } else {
        alert('Save failed: ' + (result.error || 'Unknown error'));
      }
    } catch (err) {
      alert('Network error saving onboarding.');
    }
    setSavingOnboarding(false);
  };  const [showDuplicatesModal, setShowDuplicatesModal] = useState(false);
  const [dismissedDuplicatePairs, setDismissedDuplicatePairs] = useState(() => { try { return JSON.parse(localStorage.getItem('wellnessDismissedDupes')) || []; } catch (e) { return []; } });
  const [mergingPair, setMergingPair] = useState(null);  const [refundModal, setRefundModal] = useState(null);
  const [refundAmount, setRefundAmount] = useState('');
  const [refundReason, setRefundReason] = useState('');
  const [refundMethod, setRefundMethod] = useState('Cash');
  const [refundCheckNumber, setRefundCheckNumber] = useState('');
  const [refundDate, setRefundDate] = useState(() => new Date().toLocaleDateString('en-CA'));
useEffect(() => { localStorage.setItem('wellnessUsagePrefs', JSON.stringify(usageBasedCorps)); }, [usageBasedCorps]);
  useEffect(() => { localStorage.setItem('wellnessDismissedDupes', JSON.stringify(dismissedDuplicatePairs)); }, [dismissedDuplicatePairs]);
  // Emergency local backup
  useEffect(() => {
    if (members.length > 0) {
      const backupData = members.map(m => ({
        id: m.id, airtableId: m.airtableId, name: `${m.firstName} ${m.lastName}`, pin: m.password,
        inactive: m.inactive, authAnthony: m.orientationAnthony, authHarper: m.orientationHarper
      }));
      localStorage.setItem('wellness_backup_roster', JSON.stringify(backupData));
    }
  }, [members]);
  useEffect(() => {
    setShowAllMemberVisits(false);
  }, [selectedMember]);
useEffect(() => {
  setShowAllMemberVisits(false);
}, [selectedMember]);
  useEffect(function() {
    setVisits(function(prev) {
      var sorted = prev.slice().sort(function(a, b) { return new Date(b.time) - new Date(a.time); });
      var changed = false;
      for (var i = 0; i < sorted.length; i++) { if (sorted[i] !== prev[i]) { changed = true; break; } }
      return changed ? sorted : prev;
    });
  }, [visits.length]);
  
  // --- CENTRAL PRICING ---
const getBaseRate = (p, b) => {
    const r = {
      'SINGLE': { 'Month-to-Month': 35, 'Auto-Draft': 32, '6-Month Prepay': 200, '12-Month Prepay': 378 },
      'FAMILY': { 'Month-to-Month': 55, 'Auto-Draft': 50, '6-Month Prepay': 313, '12-Month Prepay': 594 },
      'SENIOR': { 'Month-to-Month': 22, 'Auto-Draft': 20, '6-Month Prepay': 125, '12-Month Prepay': 238 },
      'SENIOR CITIZEN': { 'Month-to-Month': 22, 'Auto-Draft': 20, '6-Month Prepay': 125, '12-Month Prepay': 238 },
      'SENIOR FAMILY': { 'Month-to-Month': 40, 'Auto-Draft': 36, '6-Month Prepay': 228, '12-Month Prepay': 432 },
      'STUDENT': { 'Month-to-Month': 20, 'Auto-Draft': 18, '6-Month Prepay': 114, '12-Month Prepay': 216 }
    };
    if (p === 'CORPORATE') return 25;
    if (p === 'CORPORATE FAMILY') return 45;      if (p === 'CORPORATE STUDENT') return 20;
    if (['MILITARY', 'MILITARY FAMILY', 'HD6', 'HD6 FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY', 'HERITAGE ESTATES'].includes(p)) return 0;
    if (!r[p]) return 0;
    var lumpSum = r[p][b] || r[p]['Month-to-Month'];
    if (b === '6-Month Prepay') return Math.round((lumpSum / 6) * 100) / 100;
    if (b === '12-Month Prepay') return Math.round((lumpSum / 12) * 100) / 100;
        return lumpSum;
  };

  const inFamily = (m) => !!(m && (m.familyGroupId || m.familyName));
  const isFamilyPrimary = (m) => !inFamily(m) || !!m.familyPrimary;
  const familyOf = (m) => !m ? [] : members.filter(x => (m.familyGroupId && x.familyGroupId === m.familyGroupId) || (m.familyName && x.familyName && x.familyName === m.familyName));
  // Pull a member who ALREADY has a file into this family. Without this the only
  // family button opened the Add Member form, so the one way to attach an existing
  // spouse or adult child was to create a second, duplicate record for them.
  const openAddExisting = async (member) => {
    let famRecordId = member.familyGroupId;
    let famName = member.familyName;
    if (!famRecordId) {
      if (!window.confirm('This member has no family group yet. Create one now and make ' + member.firstName + ' the primary?')) return;
      try {
        const rate = parseFloat(String(member.monthlyRate).replace(/[^0-9.]/g, '')) || 0;
        const cfg = await logFetch('/api/create-family-group', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: member.airtableId, familyName: member.familyName || (member.lastName + ' Family'), plan: member.type, monthlyRate: rate }) });
        const cfgData = await cfg.json();
        if (!cfgData.success) { alert('Could not create family group: ' + (cfgData.error || 'unknown error')); return; }
        famRecordId = cfgData.familyRecordId;
        famName = cfgData.familyName;
        setMembers(prev => prev.map(m => m.airtableId === member.airtableId ? Object.assign({}, m, { familyGroupId: famRecordId, familyName: famName }) : m));
        setSelectedMember(prev => prev ? Object.assign({}, prev, { familyGroupId: famRecordId, familyName: famName }) : prev);
      } catch (e) { alert('Error creating family group: ' + e.message); return; }
    }
    setAddExistingSearch('');
    setAddExistingModal({ familyRecordId: famRecordId, familyName: famName || (member.lastName + ' Family'), hostId: member.airtableId });
  };

  const addExistingToFamily = async (target) => {
    if (!addExistingModal) return;
    const warn = target.familyName && target.familyGroupId !== addExistingModal.familyRecordId
      ? '\n\nHeads up: they are currently in the ' + target.familyName + '. This moves them out of it.'
      : '';
    if (!window.confirm('Add ' + target.firstName + ' ' + target.lastName + ' to the ' + addExistingModal.familyName + '?' + warn)) return;
    try {
      const res = await logFetch('/api/add-to-family', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: target.airtableId, familyRecordId: addExistingModal.familyRecordId }) });
      const data = await res.json();
      if (!data.success) { alert('Could not add to family: ' + (data.error || 'unknown error')); return; }
      setMembers(prev => prev.map(m => m.airtableId === target.airtableId ? Object.assign({}, m, { familyGroupId: addExistingModal.familyRecordId, familyName: addExistingModal.familyName }) : m));
      showToast(target.firstName + ' ' + target.lastName + ' added to the ' + addExistingModal.familyName + '.', 'success', 4000);
      setAddExistingModal(null);
      setAddExistingSearch('');
    } catch (e) { alert('Network error: ' + e.message); }
  };

  const setFamilyPrimary = async (member) => {
    const fam = familyOf(member);
    const rate = getBaseRate(member.type, member.billingMethod || 'Month-to-Month');
    for (const fm of fam) {
      const makeIt = fm.airtableId === member.airtableId;
      try {
              const pr = await logFetch('/api/update-onboarding', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: fm.airtableId, fields: { 'Family Primary': makeIt } }) });
        const pj = await pr.json();
        if (!pj.success) throw new Error('Could not set the payer flag: ' + (pj.error || 'unknown error') + '. Check that a "Family Primary" checkbox field exists on the Members table.');
        await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: fm.airtableId, monthlyRate: makeIt ? rate : 0, billingMethod: makeIt ? (member.billingMethod || 'Month-to-Month') : '' }) });
      } catch (e) {}
    }
    setMembers(prev => prev.map(x => fam.some(f => f.airtableId === x.airtableId) ? Object.assign({}, x, { familyPrimary: x.airtableId === member.airtableId, monthlyRate: x.airtableId === member.airtableId ? rate : 0, billingMethod: x.airtableId === member.airtableId ? (member.billingMethod || 'Month-to-Month') : '' }) : x));
    return rate;
  };

  // ---- CHANGE LOG -------------------------------------------------------
  // Every write to /api/* goes through logFetch, which records what changed.
  const LOGGED_ROUTES = {
    'update-member':        ['Member',       'Updated member'],
    'add-member':           ['Member',       'Added member'],
    'delete-member':        ['Member',       'Deleted member'],
    'merge-members':        ['Member',       'Merged duplicate members'],
    'update-onboarding':    ['Member',       'Updated onboarding'],
    'update-orientation':   ['Member',       'Updated orientation'],
    'update-pin':           ['Member',       'Changed PIN'],
    'upload-photo':         ['Member',       'Changed photo'],
    'log-payment':          ['Payment',      'Logged payment'],
    'log-refund':           ['Payment',      'Issued refund'],
    'update-payment':       ['Payment',      'Edited payment'],
    'delete-payment':       ['Payment',      'Deleted payment'],
    'add-visitor':          ['Visitor',      'Added visitor'],
    'update-visitor':       ['Visitor',      'Updated visitor'],
    'update-visitor-orientation': ['Visitor', 'Updated visitor orientation'],
    'convert-visitor-to-member':  ['Visitor', 'Converted visitor to member'],
    'update-corporate':     ['Corporate',    'Updated corporate partner'],
    'request-card':         ['Card Request', 'Requested a card or fob'],
    'void-payment':         ['Payment',      'Cancelled a payment'],
    'log-day-pass':         ['Payment',      'Sold day passes'],
    'update-card-request':  ['Card Request', 'Updated card request'],
    'create-family-group':  ['Family',       'Created family group'],
    'add-family-member':    ['Family',       'Added to family'],
    'link-existing-member': ['Family',       'Linked member to family'],
    'rename-family-group':  ['Family',       'Renamed family group'],
    'update-visit-time':    ['Member',       'Edited a check-in time'],
    'update-visit-method':  ['Member',       'Edited a check-in method'],
    'delete-visit':         ['Member',       'Deleted a check-in'],
    'save-class':           ['Member',       'Saved a class'],
    'save-class-override':  ['Member',       'Changed a class session']
  };
  const FIELD_TO_PROP = { plan: 'type', sponsor: 'sponsorName', access247: 'access247', badgeNumber: 'badgeNumber', nextPayment: 'nextPayment', monthlyRate: 'monthlyRate', billingMethod: 'billingMethod', discountCode: 'discountCode', discountExpiration: 'discountExpiration' };
  const FIELD_LABELS = { firstName: 'First name', lastName: 'Last name', email: 'Email', phone: 'Phone', address: 'Address', city: 'City', state: 'State', zip: 'ZIP', plan: 'Plan', billingMethod: 'Billing method', center: 'Home center', sponsor: 'Corporate sponsor', access247: '24/7 access', badgeNumber: 'Badge number', notes: 'Director notes', discountCode: 'Discount', discountExpiration: 'Discount expires', monthlyRate: 'Monthly rate', nextPayment: 'Next payment due', amount: 'Amount', method: 'Method', date: 'Date', status: 'Status', familyName: 'Family name', familyPrimary: 'Family payer', statusNote: 'Note to director', printType: 'Print type' };
  const SKIP_KEYS = ['airtableId', 'recordId', 'memberRecId', 'familyGroupId', 'id', 'photoBase64', 'photo', 'pin', 'newPin'];

  const describeRecord = (body) => {
    const id = body.airtableId || body.recordId || body.memberRecId;
    if (id) {
      const m = membersRef.current.find(x => x.airtableId === id);
      if (m) return (m.firstName || '') + ' ' + (m.lastName || '') + (m.id ? ' (' + m.id + ')' : '');
    }
    if (body.firstName || body.lastName) return ((body.firstName || '') + ' ' + (body.lastName || '')).trim();
    if (body.name) return String(body.name);
    if (body.familyName) return String(body.familyName);
    if (body.company) return String(body.company);
    return id ? String(id) : '';
  };

  const writeLog = async (entry) => {
    try {
      await window.fetch('/api/log-change', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
    } catch (e) {}
  };

  const logFetch = async (url, opts) => {
    const res = await window.fetch(url, opts);
    try {
      const key = String(url).replace('/api/', '');
      const meta = LOGGED_ROUTES[key];
      if (meta && opts && String(opts.method).toUpperCase() === 'POST') {
        const copy = res.clone();
        let ok = true;
        try { const j = await copy.json(); ok = j && j.success !== false; } catch (e) { ok = res.ok; }
        if (ok) {
          const body = JSON.parse(opts.body || '{}');
          const flat = body.fields && typeof body.fields === 'object' ? body.fields : body;
          if (key === 'log-day-pass') {
            const dpName = describeRecord(body);
            if (body.visitOnly) {
              writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Member', recordName: dpName, action: 'Used a day pass', fields: (body.passesRemaining === 0 ? 'No passes left' : body.passesRemaining + ' left'), notes: '' });
            } else {
              const dpQty = parseInt(body.quantity) || 0;
              writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Payment', recordName: dpName, action: 'Sold day passes', fields: dpQty + ' pass' + (dpQty === 1 ? '' : 'es') + ' - $' + (Number(body.amount) || 0).toFixed(2) + ' ' + String(body.method || '') + ' - now ' + body.passesRemaining + ' on the card', notes: '' });
            }
            return res;
          }
          const existingId = body.airtableId || body.recordId || body.memberRecId;
          const before = existingId ? membersRef.current.find(x => x.airtableId === existingId) : null;
          const show = (v) => (v === '' || v === null || v === undefined) ? '(blank)' : String(v);
          const changed = Object.keys(flat)
            .filter(k => SKIP_KEYS.indexOf(k) === -1 && flat[k] !== undefined)
            .filter(k => {
              if (!before) return true;
              const prop = FIELD_TO_PROP[k] || k;
              if (!(prop in before)) return true;
              return String(before[prop] === null || before[prop] === undefined ? '' : before[prop]) !== String(flat[k]);
            })
            .map(k => {
              const prop = FIELD_TO_PROP[k] || k;
              const label = FIELD_LABELS[k] || k;
              if (before && (prop in before)) return label + ': ' + show(before[prop]) + ' \u2192 ' + show(flat[k]);
              return label + ': ' + show(flat[k]);
            });
          if (changed.length === 0) return res;
          writeLog({
            user: (user && user.name) || 'Unknown',
            center: (user && user.center) || '',
            recordType: meta[0],
            recordName: describeRecord(body),
            action: meta[1],
            fields: changed.join(' | ').slice(0, 900),
            notes: ''
          });
        }
      }
    } catch (e) {}
    return res;
  };

  const [corpCharges, setCorpCharges] = useState([]);
  const [openChargeMonths, setOpenChargeMonths] = useState({});
  const [paySearch, setPaySearch] = useState('');
  const [chargesLoaded, setChargesLoaded] = useState(false);
  const [generatingCharges, setGeneratingCharges] = useState(false);

  const monthKey = (d) => {
    const dt = d || new Date();
    return String(dt.getMonth() + 1).padStart(2, '0') + '-' + dt.getFullYear();
  };
  const monthLabel = (key) => {
    const kp = String(key).split('-');
    if (kp.length !== 2) return key;
    const dt = new Date(parseInt(kp[1]), parseInt(kp[0]) - 1, 1);
    return isNaN(dt.getTime()) ? key : dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };
  const monthSort = (a, b) => {
    const pa = String(a).split('-'), pb = String(b).split('-');
    return (parseInt(pb[1]) - parseInt(pa[1])) || (parseInt(pb[0]) - parseInt(pa[0]));
  };

  // PHC (HD6) and the Health Foundation comp their people, so they never get billed.
  // Keeping them in the corporate list made the billing confusing, so they live on their own tab.
  const COMPED_SPONSOR_KEYS = ['hd6', 'hchf', 'phc', 'patterson', 'health foundation'];
  // Comped plans never pay, so they have no renewal date to collect.
  const COMPED_TYPES = ['HD6', 'HD6 FAMILY', 'HCHF', 'MILITARY', 'MILITARY FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY', 'HERITAGE ESTATES'];
  const isCompedType = (t) => COMPED_TYPES.indexOf(String(t || '').toUpperCase().trim()) !== -1;

  const isCompedPartner = (cp) => {
    if (!cp) return false;
    const hay = ((cp.name || '') + ' ' + (cp.sponsorMatch || '')).toLowerCase();
    return COMPED_SPONSOR_KEYS.some(k => hay.indexOf(k) !== -1);
  };

  const loadCorpCharges = async () => {
    try {
      const res = await window.fetch('/api/get-corporate-charges', { cache: 'no-store' });
      const j = await res.json();
      if (j.success) { setCorpCharges(j.charges || []); setChargesLoaded(true); return j.charges || []; }
    } catch (e) {}
    setChargesLoaded(true);
    return [];
  };

  // charges for the current month are created once, automatically
  const generateThisMonth = async (existing, loud) => {
    if (generatingCharges) return;
    const key = monthKey();
    if (!corporatePartners.length) { if (loud) alert('Corporate partners have not loaded yet. Wait a moment and try again.'); return; }
    const already = (existing || corpCharges).filter(c => c.month === key && c.status !== 'Removed');
    const alreadyFor = {};
    already.forEach(c => { if (c.memberRecId) alreadyFor[c.companyId + '|' + c.memberRecId] = true; });
    const rows = [];
    corporatePartners.forEach(cp => {
      if (isCompedPartner(cp)) return; // comped — nothing to bill
      membersRef.current
        .filter(m => m.sponsorName === cp.sponsorMatch && m.status !== 'INACTIVE' && !m.inactive)
        .forEach(m => {
          // a covered family member is billed through the family payer, never separately.
          // if nobody in the household has been flagged yet, fall back to whoever carries the rate.
          const inFam = !!(m.familyGroupId || m.familyName);
          if (inFam && !m.familyPrimary) {
            const household = membersRef.current.filter(x =>
              (m.familyGroupId && x.familyGroupId === m.familyGroupId) ||
              (m.familyName && x.familyName && x.familyName === m.familyName));
            const flagged = household.some(x => x.familyPrimary);
            if (flagged) return;
          }
          if (alreadyFor[cp.id + '|' + m.airtableId]) return;
          const rate = parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0;
          if (rate <= 0) return;
          rows.push({
            companyId: cp.id,
            memberRecId: m.airtableId,
            memberName: (m.firstName || '') + ' ' + (m.lastName || '') + (m.id ? ' (' + m.id + ')' : ''),
            month: key,
            amount: rate,
            status: 'Owed',
            notes: 'Generated automatically'
          });
        });
    });
    if (!rows.length) {
      if (loud) {
        if (already.length) alert(monthLabel(key) + ' is already complete. Everyone with a rate has a charge.');
        else alert('Nothing to generate.\n\nNo corporate members were found with a monthly rate above $0.\n\nCheck that members have a Corporate Sponsor matching a partner, and that their Monthly Rate is not blank.');
      }
      return;
    }
    setGeneratingCharges(true);
    try {
      const res = await window.fetch('/api/save-corporate-charge', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ create: rows })
      });
      const j = await res.json();
      if (j.success) {
        await loadCorpCharges();
        writeLog({ user: (user && user.name) || 'System', center: (user && user.center) || '', recordType: 'Corporate', recordName: 'All corporate partners', action: already.length ? 'Added missing charges' : 'Generated monthly charges', fields: monthLabel(key) + ': ' + j.created + (already.length ? ' member(s) added' : ' charges created'), notes: '' });
        if (loud) showToast(already.length
          ? j.created + ' member' + (j.created === 1 ? '' : 's') + ' added to ' + monthLabel(key) + '.'
          : j.created + ' charges created for ' + monthLabel(key) + '.', 'success', 5000);
      } else if (loud) {
        alert('Could not create the charges:\n\n' + (j.error || 'unknown error'));
      }
    } catch (e) {
      if (loud) alert('Could not reach the server: ' + e.message);
    }
    setGeneratingCharges(false);
  };

  const [changeLog, setChangeLog] = useState([]);
  const [logLoading, setLogLoading] = useState(false);
  const [logUserFilter, setLogUserFilter] = useState('all');
  const [logTypeFilter, setLogTypeFilter] = useState('all');
  const [logSearch, setLogSearch] = useState('');
  const loadChangeLog = async () => {
    setLogLoading(true);
    try {
      const res = await window.fetch('/api/get-change-log', { cache: 'no-store' });
      const j = await res.json();
      if (j.success) setChangeLog(j.entries || []);
    } catch (e) {}
    setLogLoading(false);
  };
  const membersRef = useRef(members);
  const lastScanRef = useRef({});
  useEffect(() => { membersRef.current = members; }, [members]);
  const centerRef = useRef(viewingCenter);
  useEffect(() => { centerRef.current = viewingCenter; }, [viewingCenter]);

  useEffect(() => {
    setIsMounted(true);
    setCurrentDateString(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }));
    const savedToken = localStorage.getItem('wellnessToken');
    const savedCenter = localStorage.getItem('wellnessCenter');
    if (savedToken) {
      logFetch('/api/verify-session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: savedToken }) })
      .then(res => res.json()).then(data => {
        if (data.valid) { setSessionToken(savedToken); setLastActivity(Date.now()); if (data.type === 'director' && data.user) { setUser(data.user); setViewingCenter(data.user.center); if (data.user.role === 'business') setActiveTab('reports'); setView('dashboard'); } else if (data.type === 'corporate' && data.corp) { setActiveCorp(data.corp); setView('corp_portal'); } }
        else { localStorage.removeItem('wellnessToken'); localStorage.removeItem('wellnessCenter'); }
      }).catch(() => { localStorage.removeItem('wellnessToken'); });
    }
    if (savedCenter) setViewingCenter(savedCenter);
  }, []);

  const handleLogin = async () => { const u = document.getElementById('u_in').value.toLowerCase().trim(); const p = document.getElementById('p_in').value.trim(); try { const res = await logFetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, password: p, loginType: 'director' }) }); const data = await res.json(); if (data.success) { setUser(data.user); setSessionToken(data.token); setViewingCenter(data.user.center); setLastActivity(Date.now()); localStorage.setItem('wellnessToken', data.token); localStorage.setItem('wellnessCenter', data.user.center); if (data.user.role === 'business') { setActiveTab('reports'); } setView('dashboard'); } else { alert('Incorrect credentials.'); } } catch (err) { alert('Login failed. Please try again.'); } };
  const handleCorpLogin = async () => { const u = document.getElementById('c_in').value.toLowerCase().trim(); const p = document.getElementById('c_pin').value.trim(); try { const res = await logFetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, password: p, loginType: 'corporate' }) }); const data = await res.json(); if (data.success) { setActiveCorp(data.corp); setSessionToken(data.token); setLastActivity(Date.now()); localStorage.setItem('wellnessToken', data.token); setView('corp_portal'); } else { alert('Incorrect corporate credentials.'); } } catch (err) { alert('Login failed. Please try again.'); } };
  const handleLogout = () => { setUser(null); setActiveCorp(null); setSessionToken(null); localStorage.removeItem('wellnessToken'); localStorage.removeItem('wellnessCenter'); setView('landing'); };
 const handleMarkOrientation = async (center) => {
    // Determine which field we are flipping
    const field = center === 'anthony' ? 'orientationAnthony' : 'orientationHarper';
    // If it's currently true, we want to set it to false (uncheck it)
    const newValue = !selectedMember[field];

    try {
    const otherField = center === 'anthony' ? 'orientationHarper' : 'orientationAnthony';
      const eitherDone = newValue || selectedMember[otherField];
      const res = await logFetch('/api/update-orientation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          airtableId: selectedMember.airtableId, 
          center: center,
          status: newValue
        })
      });
      
      if (res.ok) {
        const updated = { ...selectedMember, [field]: newValue, needsOrientation: !eitherDone };
        setSelectedMember(updated);
        setMembers(prev => prev.map(m => m.airtableId === updated.airtableId ? updated : m));
      }
    } catch (err) { alert("Failed to update orientation."); }
  };
const handleSelfieUpload = async (imageData, memberId) => {
    try {
      const res = await logFetch('/api/upload-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ airtableId: memberId, fileData: imageData })
      });
      const result = await res.json();
      if (result.success) {
        setMembers(prev => prev.map(m => m.airtableId === memberId ? { ...m, photoUrl: result.photoUrl } : m));
        setActiveMember(prev => ({ ...prev, photoUrl: result.photoUrl }));
        alert("Headshot updated! Check-in to see your new photo.");
      }
    } catch (err) {
      alert("Camera upload failed. Check your connection.");
    }
  };
  const SESSION_TIMEOUT = 8 * 60 * 60 * 1000;
  useEffect(() => { const u = () => setLastActivity(Date.now()); window.addEventListener('click', u); window.addEventListener('keydown', u); window.addEventListener('scroll', u); window.addEventListener('touchstart', u); return () => { window.removeEventListener('click', u); window.removeEventListener('keydown', u); window.removeEventListener('scroll', u); window.removeEventListener('touchstart', u); }; }, []);
  useEffect(() => { if (!user && !activeCorp) return; const interval = setInterval(() => { if (Date.now() - lastActivity > SESSION_TIMEOUT) { alert('Your session has expired due to inactivity. Please log in again.'); handleLogout(); } }, 60 * 1000); return () => clearInterval(interval); }, [user, activeCorp, lastActivity]);

  useEffect(() => {
    // Corporate charges are the source for corporate dollars on BOTH the Payments and
    // Reports screens, so they have to be loaded at startup. They used to load only when
    // someone opened the Corporate tab, which is why corporate money appeared on Payments
    // after visiting Corporate first and was missing otherwise.
    loadCorpCharges().catch(() => {});
    logFetch('/api/get-corporate-partners').then(res => res.json()).then(data => {
      console.log('[Wellness Hub] Corporate Partners raw:', data.records?.length, 'records', data.records?.map(r => r.fields['Company Name']));
      if (data.records) { setCorporatePartners(data.records.map(r => { const rawName = r.fields['Company Name']; const name = Array.isArray(rawName) ? rawName[0] : (rawName || ''); const rawMatch = r.fields['Sponsor Match']; const sponsorMatch = Array.isArray(rawMatch) ? rawMatch[0] : (rawMatch || name); return { id: r.id, name: String(name).trim(), sponsorMatch: String(sponsorMatch).trim(), contactName: r.fields['Contact Name'] || '', contactEmail: r.fields['Contact Email'] || '', paidMonths: r.fields['Paid Months'] || '', paidMonthsHarper: r.fields['Paid Months Harper'] || '', paidMonthsAnthony: r.fields['Paid Months Anthony'] || '', usageBased: !!r.fields['Usage Based'], address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || 'KS', zip: r.fields['Zip'] || '' }; }).filter(p => p.name).sort((a,b) => a.name.localeCompare(b.name))); }
    }).catch(() => {});
     logFetch('/api/get-payments').then(res => res.json()).then(data => { if (data.records) { setPayments(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; var refundOfLink = r.fields['Refund Of'] || []; var refundOfId = Array.isArray(refundOfLink) ? refundOfLink[0] || '' : refundOfLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), memberId: r.fields['Member Lookup'] && Array.isArray(r.fields['Member Lookup']) ? r.fields['Member Lookup'][0] : (r.fields['Member Lookup'] || 'VISITOR'), amount: r.fields['Amount'] || 0, method: r.fields['Payment Method'] || 'Cash', date: r.fields['Payment Date'] || '', notes: r.fields['Notes'] || '', checkNumber: r.fields['Check Number'] || '', status: r.fields['Status'] || 'Completed', isRefund: !!r.fields['Is Refund'], refundOf: String(refundOfId).trim(), center: r.fields['Center'] || '', createdAt: r.createdTime || '' }; })); } }).catch(function() {});
        logFetch('/api/get-card-queue').then(res => res.json()).then(data => { if (data.records) { setCardQueue(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), requestedBy: r.fields['Requested By'] || '', requestedDate: r.fields['Requested Date'] || '', note: r.fields['Note'] || '', status: r.fields['Status'] || 'Pending', printedDate: r.fields['Printed Date'] || '', issuedDate: r.fields['Issued Date'] || '', printType: r.fields['Print Type'] || 'Card', statusNote: r.fields['Status Note'] || '' }; })); } }).catch(function() {});     logFetch('/api/get-blocked-checkins').then(res => res.json()).then(data => { if (data.records) { setBlockedCheckins(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), memberId: r.fields['Member ID'] || '', memberName: r.fields['Member Name'] || 'Unknown', timestamp: r.fields['Timestamp'] || '', reason: r.fields['Reason'] || '', center: r.fields['Center'] || '', outcome: r.fields['Outcome'] || 'Pending', notes: r.fields['Notes'] || '' }; })); } }).catch(function() {});     logFetch('/api/get-classes').then(res => res.json()).then(data => { if (data.records) { setAirtableClasses(data.records.map(function(r) { return { airtableId: r.id, name: r.fields['Name'] || 'Untitled', center: (r.fields['Center'] || 'Anthony').toLowerCase(), days: Array.isArray(r.fields['Days']) ? r.fields['Days'] : (r.fields['Days'] ? [r.fields['Days']] : []), time: r.fields['Start Time'] || '', startDate: r.fields['Start Date'] || '', endDate: r.fields['End Date'] || '', instructor: r.fields['Instructor'] || '', colorAccent: r.fields['Color Accent'] || 'Navy', archived: !!r.fields['Archived'], notes: r.fields['Notes'] || '' }; })); } }).catch(function() {});     logFetch('/api/get-class-overrides').then(res => res.json()).then(data => { if (data.records) { setClassOverrides(data.records.map(function(r) { var classLink = r.fields['Class'] || []; var classId = Array.isArray(classLink) ? classLink[0] || '' : classLink; return { airtableId: r.id, classId: classId, overrideDate: r.fields['Override Date'] || '', overrideType: r.fields['Override Type'] || '', reason: r.fields['Reason'] || '', overrideTime: r.fields['Override Time'] || '' }; })); } }).catch(function() {});     logFetch('/api/get-visitors').then(res => res.json()).then(data => {
      if (data.records) {
        setVisitors(data.records.map(r => ({
          airtableId: r.id, firstName: r.fields['First Name'] || '', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', passType: r.fields['Pass Type'] || '', amountPaid: r.fields['Amount Paid'] || 0, paymentMethod: r.fields['Payment Method'] || 'Card', referringProvider: r.fields['Referring Provider'] || '', purchaseDate: r.fields['Purchase Date'] || '', expirationDate: r.fields['Expiration Date'] || '', center: r.fields['Center'] || '', pin: r.fields['PIN'] || '', orientationComplete: !!r.fields['Orientation Complete'], totalVisits: r.fields['Total Visits'] || 0, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || '', zip: r.fields['Zip'] || '', notes: r.fields['Notes'] || '', passActivated: r.fields['Pass Activated'] !== false && r.fields['Pass Activated'] !== 'false', passesRemaining: r.fields['Passes Remaining'] !== undefined ? Number(r.fields['Passes Remaining']) : null,
          legacyMemberId: r.fields['Legacy Member ID'] || '',             convertedToMember: !!r.fields['Converted to Member'],             convertedDate: r.fields['Converted Date'] || '',             memberRecordId: r.fields['Member Record ID'] || '',
        })));
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    logFetch('/api/members').then(res => res.json()).then(data => {
      if (data.error) { setApiError(data.error.message || JSON.stringify(data.error)); setLoading(false); return; }
      if (data.records) {
        const mappedMembers = data.records.filter(r => r.fields['First Name'] && r.fields['First Name'] !== '').map(r => {
          let planText = r.fields['Plan Name'] ? (Array.isArray(r.fields['Plan Name']) ? r.fields['Plan Name'][0] : r.fields['Plan Name']) : 'UNKNOWN PLAN';
          let rawPassword = String(r.fields['Password'] || '').trim();
          let finalPassword = (rawPassword === '' || rawPassword.includes('ERROR')) ? '1111' : rawPassword;
          return { airtableId: r.id, id: r.fields['Member ID'] || r.id, firstName: r.fields['First Name'] || 'Unknown', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', password: finalPassword, status: (r.fields['Membership Status'] || 'ACTIVE').toUpperCase(), type: String(planText).toUpperCase().trim(), center: r.fields['Home Center'] || 'Anthony', visits: Number(r.fields['Total Visits'] || 0), nextPayment: r.fields['Next Payment Due'] || null, sponsor: !!r.fields['Corporate Sponsor'], sponsorName: r.fields['Corporate Sponsor'] ? String(r.fields['Corporate Sponsor']).trim() : '', needsOrientation: !!r.fields['Needs Orientation'],               orientationAnthony: r.fields['Orientation Anthony'] !== undefined ? !!r.fields['Orientation Anthony'] : !r.fields['Needs Orientation'],               orientationHarper: r.fields['Orientation Harper'] !== undefined ? !!r.fields['Orientation Harper'] : !r.fields['Needs Orientation'], familyName: r.fields['Family Name'] ? (Array.isArray(r.fields['Family Name']) ? r.fields['Family Name'][0] : r.fields['Family Name']) : '', familyGroupId: r.fields['Family Group'] ? (Array.isArray(r.fields['Family Group']) ? r.fields['Family Group'][0] : r.fields['Family Group']) : '', billingMethod: r.fields['Billing Method'] || '', familyPrimary: !!r.fields['Family Primary'], monthlyRate: r.fields['Monthly Rate'] || '', passesRemaining: parseInt(r.fields['Passes Remaining']) || 0, access247: !!r.fields['24/7 Access'], badgeNumber: r.fields['Badge Number'] || '', startDate: r.fields['Start Date'] || null, notes: r.fields['Notes'] || '', discountCode: r.fields['Discount Code'] || '', discountExpiration: r.fields['Discount Expiration'] || null, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || 'KS', zip: r.fields['Zip'] || '', paymentMethod: Array.isArray(r.fields['Payment Method']) ? r.fields['Payment Method'][r.fields['Payment Method'].length - 1] : (r.fields['Payment Method'] || ''), checkNumber: r.fields['Check Number'] || '',inactive: !!r.fields['Inactive'], merged: !!r.fields['Merged'], legacyMemberIds: r.fields['Legacy Member IDs'] || '', isMinor: !!r.fields['Is Minor'], turns18Date: r.fields['Turns 18 Date'] || '', parentPermission: !!r.fields['Parent Permission Form'], parentPermissionDate: r.fields['Parent Permission Form Date'] || '', mayAttendAlone: !!r.fields['May Attend Alone'], achAutoPay: !!r.fields['Auto-Pay ACH'], corpAchPay: !!r.fields['Corporate ACH'], achDraftDay: r.fields['ACH Draft Day'] || '3rd', basicOrientation: !!r.fields['Basic Orientation'], basicOrientationDate: r.fields['Basic Orientation Date'] || '', paperworkCompleted: !!r.fields['Paperwork Completed'], paperworkCompletedDate: r.fields['Paperwork Completed Date'] || '', accessOrientation24: !!r.fields['24/7 Access Orientation'], accessOrientationDate24: r.fields['24/7 Access Orientation Date'] || '', firstDayFree: !!r.fields['First Day Free'], firstDayFreeDate: r.fields['First Day Free Date'] || '', onboardingNotes: r.fields['Onboarding Notes'] || '', photoUrl: r.fields['Photo URL'] || (r.fields['Photo'] && r.fields['Photo'].length > 0 ? r.fields['Photo'][0].url : '') };
        });
        setMembers(mappedMembers.filter(m => !m.merged)); setApiError('');
        logFetch('/api/get-visits').then(res => res.json()).then(visitData => {
          if (visitData.records) { const mappedVisits = visitData.records.map(v => { const linkedArray = v.fields['Member'] || v.fields['Members'] || []; const linkId = linkedArray[0]; const foundMember = mappedMembers.find(m => m.airtableId === linkId); const fallbackName = Array.isArray(v.fields['Name']) ? v.fields['Name'][0] : v.fields['Name'] || 'Unknown Member'; return { airtableId: v.id, memberRecId: linkId || (foundMember && foundMember.airtableId) || '', name: foundMember ? `${foundMember.firstName} ${foundMember.lastName}` : fallbackName, center: v.fields['Center'] || v.fields['Location'] || 'Both', time: v.fields['Check-in Time'] || v.fields['Time'] || v.fields['Date'] || v.createdTime, type: foundMember ? foundMember.type : (String(fallbackName).indexOf('(Visitor)') !== -1 ? 'VISITOR' : 'Unknown'), method: v.fields['Check-in Method'] || v.fields['Method'] || 'General' }; }); mappedVisits.sort((a,b) => new Date(b.time) - new Date(a.time)); setVisits(mappedVisits); }
          setLoading(false);
        }).catch(err => { console.error("Could not fetch historical visits:", err); setLoading(false); });
      } else { setLoading(false); }
    }).catch(err => { setApiError(err.message || "Failed to fetch from Vercel"); setLoading(false); });
  }, []);

  const scopedMembers = members.filter(m => viewingCenter === 'both' || (m.center && m.center.toLowerCase().includes(viewingCenter)));
   const filteredVisits = visits.filter(v => viewingCenter === 'both' || (v.center && v.center.toLowerCase().includes(viewingCenter)));
  const memberMatches = kioskInput.length >= 2 ? members.filter(m => !m.inactive && ((m.firstName + ' ' + m.lastName).toLowerCase().includes(kioskInput.toLowerCase()) || m.id.toLowerCase().includes(kioskInput.toLowerCase()))).slice(0, 4) : [];
  const visitorMatches = kioskInput.length >= 2 ? visitors.filter(v => { const today = new Date(); const exp = new Date(v.expirationDate + 'T23:59:59'); const hasPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0; return (exp >= today || hasPasses) && !v.convertedToMember && v.orientationComplete && v.passActivated && (v.firstName + ' ' + v.lastName).toLowerCase().includes(kioskInput.toLowerCase()); }).slice(0, 2) : [];
  const kioskMatches = [...memberMatches.map(m => ({...m, _type: 'member'})), ...visitorMatches.map(v => ({...v, id: 'VISITOR', _type: 'visitor'}))];
  const stats = { total: scopedMembers.length, active: scopedMembers.filter(m => !m.inactive && m.status === 'ACTIVE').length, inactive: scopedMembers.filter(m => m.inactive).length, overdue: scopedMembers.filter(m => !m.inactive && m.status === 'OVERDUE').length, expiring: scopedMembers.filter(m => !m.inactive && m.status === 'EXPIRING').length, today: filteredVisits.filter(v => new Date(v.time).toDateString() === new Date().toDateString()).length };
  
const reportStats = { 
      single: scopedMembers.filter(m => m.type === 'SINGLE').length, 
      family: scopedMembers.filter(m => m.type === 'FAMILY').length, 
      senior: scopedMembers.filter(m => m.type === 'SENIOR' || m.type === 'SENIOR CITIZEN').length, 
      seniorFamily: scopedMembers.filter(m => m.type === 'SENIOR FAMILY').length, 
      student: scopedMembers.filter(m => m.type.includes('STUDENT')).length, 
      corporate: scopedMembers.filter(m => m.type === 'CORPORATE').length, 
      corporateFamily: scopedMembers.filter(m => m.type === 'CORPORATE FAMILY').length, 
      dayPass: scopedMembers.filter(m => m.type.includes('DAY PASS')).length, 
      staff: scopedMembers.filter(m => m.type.includes('HD6')).length, 
      hd6hchf: scopedMembers.filter(m => m.type.includes('HD6') || m.type === 'HCHF').length,
      military: scopedMembers.filter(m => m.type.includes('MILITARY')).length 
  };
  
const planChartData = [{label:'Single',value:reportStats.single,color:'#1080ad'},{label:'Family',value:reportStats.family,color:'#f59e0b'},{label:'Senior',value:reportStats.senior+reportStats.seniorFamily,color:'#16a34a'},{label:'Student',value:reportStats.student,color:'#8b5cf6'},{label:'Paying Corporate',value:reportStats.corporate+reportStats.corporateFamily,color:'#ef4444'},{label:'HD6 / HCHF',value:reportStats.hd6hchf,color:'#dba51f'},{label:'Other (Mil/Pass)',value:reportStats.military+reportStats.dayPass,color:'#64748b'}];
  const statusChartData = [{label:'Active',value:stats.active,color:'#16a34a'},{label:'Expiring Soon',value:stats.expiring,color:'#f59e0b'},{label:'Overdue / Locked',value:stats.overdue,color:'#ef4444'},{label:'Inactive',value:stats.inactive,color:'#94a3b8'}];
  const familyMembers = activeMember ? members.filter(m => m.id !== activeMember.id && ((m.email && m.email.toLowerCase() === activeMember.email.toLowerCase()) || (m.phone && m.phone === activeMember.phone))) : [];

  const handleUpdateProfile = async () => { setIsUpdating(true); const newEmail = document.getElementById('edit_email').value.trim(); const newPhone = document.getElementById('edit_phone').value.trim(); setActiveMember({...activeMember, email: newEmail, phone: newPhone}); setEditMode(false); try { await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: activeMember.airtableId, email: newEmail, phone: newPhone }) }); } catch (err) { alert("App updated locally."); } setIsUpdating(false); };

const handleAddMemberSubmit = async (e) => {
    e.preventDefault(); setIsAdding(true); setNewMemberPin(null);
    const firstName = e.target.fname.value; 
    const lastName = e.target.lname.value; // We are going to make sure we actually USE this!
    const email = e.target.email.value; 
    const phone = e.target.phone.value; 
    const plan = e.target.plan.value; 
    const center = e.target.center.value;
    const orientDone = e.target.orientDone?.checked || false;
    const needsOrientation = !orientDone;
    const basicOrient = orientDone;
    const paperworkDone = e.target.paperwork?.checked || false;
    const isFamily = plan.includes('FAMILY'); 
    const isCorporate = plan.includes('CORPORATE') || plan.includes('HD6') || plan.includes('HCHF');
    const sponsor = isCorporate ? (selectedSponsor === '__other__' ? customSponsor : selectedSponsor) : '';
    const address = e.target.address?.value || ''; 
    const city = e.target.city?.value || ''; 
    const mstate = e.target.mstate?.value || 'KS'; 
    const mzip = e.target.mzip?.value || '';
    const billing = (plan === 'CORPORATE' || plan === 'CORPORATE FAMILY' || plan === 'CORPORATE STUDENT') ? 'Month-to-Month' : (e.target.billing?.value || 'Month-to-Month'); 
    const access247 = e.target.access247?.checked || false; 
    const startDate = document.getElementById('startDate').value; 
    const renewalEl = document.getElementById('newRenewal');
    const nextPayment = renewalEl ? renewalEl.value : '';
    if (!nextPayment && !isCompedType(plan)) {
      setIsAdding(false);
      alert('A renewal date is required.\n\nThis is the date their next payment is due. Without it they show as N/A and never come up as overdue.');
      if (renewalEl) { renewalEl.focus(); renewalEl.style.borderColor = '#dc2626'; }
      return;
    }
    const badgeNumber = e.target.badgenum?.value || '';
    const discountCode = e.target.discount?.value || '';
    const discountExpiration = e.target.discount_exp?.value || '';

    const basePrice = getBaseRate(plan, billing);
    const discountMatch = discountCode.match(/\$(\d+)/);
    const discountAmount = discountMatch ? parseInt(discountMatch[1], 10) : 0;
    const finalMonthlyRate = Math.max(0, basePrice - discountAmount);

    if (isFamily && !familyFlow) {
      try {
        const res = await logFetch('/api/add-family-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ firstName, lastName, email, phone, plan, center, corporateSponsor: sponsor, needsOrientation, basicOrientation: !needsOrientation || basicOrient, basicOrientationDate: (!needsOrientation || basicOrient) ? new Date().toLocaleDateString('en-CA') : '', paperworkCompleted: !needsOrientation || paperworkDone, paperworkCompletedDate: (!needsOrientation || paperworkDone) ? new Date().toLocaleDateString('en-CA') : '', orientationHarper: !needsOrientation && center.toLowerCase().includes('harper'), orientationAnthony: !needsOrientation && center.toLowerCase().includes('anthony'), startDate, address, city, state: mstate, zip: mzip, billingMethod: billing, access247, badgeNumber, discountCode, discountExpiration, monthlyRate: finalMonthlyRate }) });
        const result = await res.json();
        if (result.success) { setFamilyFlow({ familyRecordId: result.familyRecordId, familyName: result.familyName, lastName, plan, center, email, phone, corporateSponsor: sponsor, addedMembers: [{ name: `${firstName} ${lastName}`, pin: result.pin, isPrimary: true }] }); setNewMemberPin({ name: `${firstName} ${lastName}`, pin: result.pin }); if (requestCardOnAdd && result.memberAirtableId) { try { const cardRes = await logFetch('/api/request-card', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: result.memberAirtableId, requestedBy: user ? user.name : 'Unknown', note: requestCardNoteOnAdd || 'New family member sign-up' }) }); const cardData = await cardRes.json().catch(function(){ return {}; }); if (cardRes.ok && cardData.success !== false) { showToast('Card request added to Kristen\'s queue.', 'success', 4000); logFetch('/api/get-card-queue').then(res => res.json()).then(data => { if (data.records) { setCardQueue(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), requestedBy: r.fields['Requested By'] || '', requestedDate: r.fields['Requested Date'] || '', note: r.fields['Note'] || '', status: r.fields['Status'] || 'Pending', printedDate: r.fields['Printed Date'] || '', issuedDate: r.fields['Issued Date'] || '', printType: r.fields['Print Type'] || 'Card', statusNote: r.fields['Status Note'] || '' }; })); } }); } else { showToast('Card request FAILED: ' + (cardData.error || 'Airtable rejected it') + '. Try from their profile.', 'warning', 8000); } } catch (cardErr) { showToast('Member created, but card request failed (network). Try from their profile.', 'warning', 5000); } setRequestCardOnAdd(false); setRequestCardNoteOnAdd(''); } } else { alert('Error: ' + result.error); }
      } catch (err) { alert('Network error. Please try again.'); }
    } else if (isFamily && familyFlow) {
      try {
        // FIX: We are now sending `lastName` instead of forcing `familyFlow.lastName`
        const res = await logFetch('/api/add-family-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ firstName, lastName, email: email || familyFlow.email, phone: phone || familyFlow.phone, plan: familyFlow.plan, center: familyFlow.center, familyRecordId: familyFlow.familyRecordId, corporateSponsor: familyFlow.corporateSponsor, needsOrientation, basicOrientation: !needsOrientation || basicOrient, basicOrientationDate: (!needsOrientation || basicOrient) ? new Date().toLocaleDateString('en-CA') : '', paperworkCompleted: !needsOrientation || paperworkDone, paperworkCompletedDate: (!needsOrientation || paperworkDone) ? new Date().toLocaleDateString('en-CA') : '', orientationHarper: !needsOrientation && familyFlow.center.toLowerCase().includes('harper'), orientationAnthony: !needsOrientation && familyFlow.center.toLowerCase().includes('anthony'), address, city, state: mstate, zip: mzip, access247, badgeNumber, discountCode, discountExpiration, monthlyRate: 0 }) });
        const result = await res.json();
        // FIX: Also updated the success state to use `lastName` instead of `familyFlow.lastName`
        if (result.success) { const updated = { ...familyFlow, addedMembers: [...familyFlow.addedMembers, { name: `${firstName} ${lastName}`, pin: result.pin, isPrimary: false }] }; setFamilyFlow(updated); setNewMemberPin({ name: `${firstName} ${lastName}`, pin: result.pin }); if (requestCardOnAdd && result.memberAirtableId) { try { const cardRes = await logFetch('/api/request-card', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: result.memberAirtableId, requestedBy: user ? user.name : 'Unknown', note: requestCardNoteOnAdd || 'New family member sign-up' }) }); const cardData = await cardRes.json().catch(function(){ return {}; }); if (cardRes.ok && cardData.success !== false) { showToast('Card request added to Kristen\'s queue.', 'success', 4000); logFetch('/api/get-card-queue').then(res => res.json()).then(data => { if (data.records) { setCardQueue(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), requestedBy: r.fields['Requested By'] || '', requestedDate: r.fields['Requested Date'] || '', note: r.fields['Note'] || '', status: r.fields['Status'] || 'Pending', printedDate: r.fields['Printed Date'] || '', issuedDate: r.fields['Issued Date'] || '', printType: r.fields['Print Type'] || 'Card', statusNote: r.fields['Status Note'] || '' }; })); } }); } else { showToast('Card request FAILED: ' + (cardData.error || 'Airtable rejected it') + '. Try from their profile.', 'warning', 8000); } } catch (cardErr) { showToast('Member created, but card request failed (network). Try from their profile.', 'warning', 5000); } setRequestCardOnAdd(false); setRequestCardNoteOnAdd(''); } } else { alert('Error: ' + result.error); }
      } catch (err) { alert('Network error. Please try again.'); }
    } else {
      try {
        const res = await logFetch('/api/add-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ firstName, lastName, email, phone, plan, center, corporateSponsor: sponsor, needsOrientation, basicOrientation: !needsOrientation || basicOrient, basicOrientationDate: (!needsOrientation || basicOrient) ? new Date().toLocaleDateString('en-CA') : '', paperworkCompleted: !needsOrientation || paperworkDone, paperworkCompletedDate: (!needsOrientation || paperworkDone) ? new Date().toLocaleDateString('en-CA') : '', orientationHarper: !needsOrientation && center.toLowerCase().includes('harper'), orientationAnthony: !needsOrientation && center.toLowerCase().includes('anthony'), address, city, state: mstate, zip: mzip, billingMethod: billing, access247, badgeNumber, startDate, nextPayment, discountCode, discountExpiration, monthlyRate: finalMonthlyRate }) });
        const result = await res.json();
        if (result.success) {
          setNewMemberPin({ name: `${firstName} ${lastName}`, pin: result.pin || '1111' });
          if (requestCardOnAdd && result.airtableId) {
            try {
              const cardRes = await logFetch('/api/request-card', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ memberAirtableId: result.airtableId, requestedBy: user ? user.name : 'Unknown', note: requestCardNoteOnAdd || 'New member sign-up' })
              });
              const cardData = await cardRes.json().catch(function(){ return {}; });
              if (cardRes.ok && cardData.success !== false) {
                showToast('Card request added to Kristen\'s queue.', 'success', 4000);
                logFetch('/api/get-card-queue').then(res => res.json()).then(data => { if (data.records) { setCardQueue(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), requestedBy: r.fields['Requested By'] || '', requestedDate: r.fields['Requested Date'] || '', note: r.fields['Note'] || '', status: r.fields['Status'] || 'Pending', printedDate: r.fields['Printed Date'] || '', issuedDate: r.fields['Issued Date'] || '', printType: r.fields['Print Type'] || 'Card', statusNote: r.fields['Status Note'] || '' }; })); } });
              } else {
                showToast('Card request FAILED: ' + (cardData.error || 'Airtable rejected it') + '. Try from their profile.', 'warning', 8000);
              }
            } catch (cardErr) {
              showToast('Member created, but card request failed (network). Try again from their profile.', 'warning', 5000);
            }
            setRequestCardOnAdd(false);
            setRequestCardNoteOnAdd('');
          }
        } else { alert('Error: ' + result.error); }
      } catch (err) { alert('Network error. Please try again.'); }
    }
    setIsAdding(false);
  };

 // Core logger - shared by the Visitors tab button and Staff Check-In.
 const logVisitorVisitAt = async (v, visitISO, quiet) => {
    const counts = v.passesRemaining !== null && v.passesRemaining !== undefined;
    if (counts && v.passesRemaining <= 0) { alert(v.firstName + ' has no passes left. Renew their pass first.'); return false; }
    const centerLabel = v.center || (viewingCenter === 'harper' ? 'Harper Wellness Center' : 'Anthony Wellness Center');
    const todayStr = new Date().toDateString();
    const isBack = new Date(visitISO).toDateString() !== todayStr;
    const dupe = visits.some(x => x.name === (v.firstName + ' ' + v.lastName) && Math.abs(new Date(x.time) - new Date(visitISO)) < 30 * 60 * 1000);
    if (dupe && !window.confirm(v.firstName + ' already has a visit logged near that time.\n\nLog another one anyway?')) return false;
    try {
      const res = await logFetch('/api/visitor-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitorAirtableId: v.airtableId, center: centerLabel, decrementPass: counts, visitDate: visitISO }) });
      const result = await res.json();
      if (!result.success) { alert('Could not log visit: ' + (result.error || 'unknown error')); return false; }
      const newRemaining = (result.passesRemaining !== undefined && result.passesRemaining !== null) ? result.passesRemaining : (counts ? v.passesRemaining - 1 : null);
      setVisitors(prev => prev.map(x => x.airtableId === v.airtableId ? Object.assign({}, x, { totalVisits: (x.totalVisits || 0) + 1, passesRemaining: newRemaining }) : x));
      setVisits(prev => { const updated = [{ name: v.firstName + ' ' + v.lastName + ' (Visitor)', center: centerLabel, time: visitISO, type: 'VISITOR - ' + (v.passType || 'Pass'), method: isBack ? 'Staff Entry - Backdated' : 'Staff Entry' }].concat(prev); updated.sort((a, b) => new Date(b.time) - new Date(a.time)); return updated; });
      if (!quiet) showToast('Visit logged for ' + v.firstName + ' on ' + new Date(visitISO).toLocaleDateString() + '.' + (counts ? ' ' + newRemaining + ' left.' : ''), 'success', 4000);
      return true;
    } catch (e) { alert('Network error: ' + e.message); return false; }
  };
 const handleLogVisitorVisit = async (v) => {
    const counts = v.passesRemaining !== null && v.passesRemaining !== undefined;
    if (counts && v.passesRemaining <= 0) { alert(v.firstName + ' has no passes left. Renew their pass first.'); return; }
    const todayISO = new Date().toLocaleDateString('en-CA');
    const passLine = counts ? ' This uses one pass (' + v.passesRemaining + ' left, will be ' + (v.passesRemaining - 1) + ').' : '';
    const entered = window.prompt('Log a visit for ' + v.firstName + ' ' + v.lastName + '.' + passLine + '\n\nDate of visit (MM/DD/YYYY) - leave as today unless you are catching up:', formatMDY(todayISO));
    if (entered === null) return;
    const iso = parseMDY(entered.trim());
    if (!iso) { alert('Please enter the date as MM/DD/YYYY, for example 07/15/2026.'); return; }
    if (iso > todayISO) { alert('That date is in the future. Please enter today or an earlier date.'); return; }
    await logVisitorVisitAt(v, new Date(iso + 'T12:00:00').toISOString());
  };

 const handleRenewVisitor = async (visitor, newPassType, passCount) => {
    const confirmMsg = newPassType === 'Prepaid Passes' && passCount
      ? `Renew ${visitor.firstName} ${visitor.lastName} with ${passCount} prepaid passes?`
      : `Renew ${visitor.firstName} ${visitor.lastName} for a new ${newPassType}?`;
    const confirmRenew = window.confirm(confirmMsg);
    if (!confirmRenew) return;
    try {
      const res = await logFetch('/api/add-visitor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ firstName: visitor.firstName, lastName: visitor.lastName, email: visitor.email, phone: visitor.phone, address: visitor.address, city: visitor.city, state: visitor.state, zip: visitor.zip, passType: newPassType, passesRemaining: newPassType === 'Prepaid Passes' ? passCount : (newPassType === 'Day Pass' ? 1 : null), center: viewingCenter === 'both' ? 'Anthony Wellness Center' : viewingCenter === 'harper' ? 'Harper Wellness Center' : 'Anthony Wellness Center', referringProvider: visitor.referringProvider, notes: `Renewed on ${new Date().toLocaleDateString()}` }) });
      const result = await res.json();
      if (result.success) {
        alert(`Pass Renewed!\n\nNew PIN: ${result.pin}\nExpires: ${result.expirationDate}`);
        logFetch('/api/get-visitors').then(r => r.json()).then(data => { if (data.records) setVisitors(data.records.map(r => ({ airtableId: r.id, firstName: r.fields['First Name'] || '', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', passType: r.fields['Pass Type'] || '', amountPaid: r.fields['Amount Paid'] || 0, referringProvider: r.fields['Referring Provider'] || '', purchaseDate: r.fields['Purchase Date'] || '', expirationDate: r.fields['Expiration Date'] || '', center: r.fields['Center'] || '', pin: r.fields['PIN'] || '', orientationComplete: !!r.fields['Orientation Complete'], totalVisits: r.fields['Total Visits'] || 0, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || '', zip: r.fields['Zip'] || '', notes: r.fields['Notes'] || '', passActivated: r.fields['Pass Activated'] !== false && r.fields['Pass Activated'] !== 'false', passesRemaining: r.fields['Passes Remaining'] !== undefined ? Number(r.fields['Passes Remaining']) : null, legacyMemberId: r.fields['Legacy Member ID'] || '', convertedToMember: !!r.fields['Converted to Member'], convertedDate: r.fields['Converted Date'] || '', memberRecordId: r.fields['Member Record ID'] || '' }))); });
      }
    } catch (err) { alert('Renewal failed.'); }
  };

  const handleDeleteMember = async () => { if (!user || user.role !== 'admin') { alert('Only System Admins can delete members.'); return; } if (!window.confirm(`Permanently delete ${selectedMember.firstName} ${selectedMember.lastName}?`)) return; setIsDeleting(true); try { const res = await logFetch('/api/delete-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId }) }); const result = await res.json(); if (result.success) { setMembers(prev => prev.filter(m => m.airtableId !== selectedMember.airtableId)); setSelectedMember(null); } else { alert('Error: ' + result.error); } } catch (err) { alert('Network error.'); } setIsDeleting(false); };
  const printReceipt = (member, method, amount, wasProrated, nextDue) => {
    const isHarper = member.center && member.center.toLowerCase().includes('harper');
    const centerName = isHarper ? 'Harper Wellness Center' : 'Anthony Wellness Center';
    const centerAddr = isHarper ? '615 W 12th St, Harper, KS 67058' : '309 W Main St, Anthony, KS 67003';
    const centerPhone = isHarper ? '(620) 896-1202' : '(620) 842-5190';
    const directorName = isHarper ? 'Patrick Johnson' : 'Deanna Smithhisler';
    const receiptNum = 'R-' + Date.now().toString(36).toUpperCase();
    const addressBlock = member.address ? `${member.address}<br/>${member.city}, ${member.state} ${member.zip}` : '';
    const w = window.open('', '_blank');
    w.document.write(`<!DOCTYPE html><html><head><title>Receipt - ${member.firstName} ${member.lastName}</title><style>@page{margin:0.5in}@media print{body{margin:0}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0}.page{max-width:680px;margin:0 auto}.hdr{background:#003d6b;padding:20px 44px;display:flex;justify-content:space-between;align-items:center}.hdr-left{display:flex;align-items:center;gap:16px}.hdr-logo{height:36px;opacity:.95}.hdr-name{font-size:18px;font-weight:700;color:#fff}.hdr-sub{font-size:10px;color:#8bb8d9;letter-spacing:1px;margin-top:2px}.accent{height:3px;background:linear-gradient(to right,#dba51f,#dd6d22)}.body{padding:32px 44px}.top-row{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px}.addr{font-size:14px;line-height:1.6}.meta{text-align:right;font-size:12px;color:#64748b;line-height:1.8}.meta-val{color:#003d6b;font-weight:700}.title{font-size:22px;font-weight:900;color:#003d6b;margin-bottom:4px}.subtitle{font-size:12px;color:#16a34a;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:24px}.box{border:1.5px solid #003d6b;border-radius:6px;overflow:hidden;margin-bottom:20px}.box-hdr{background:#003d6b;padding:8px 16px;font-size:10px;font-weight:700;color:#fff;letter-spacing:1.5px}.box-body{padding:2px 16px}.row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #e2e8f0}.row:last-child{border-bottom:none}.lbl{font-size:12px;color:#64748b}.val{font-size:12px;font-weight:700;color:#003d6b}.total-row{background:#f0fdf4;border-radius:6px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;margin:20px 0;border:1.5px solid #bbf7d0}.total-lbl{font-size:14px;font-weight:700;color:#003d6b}.total-val{font-size:28px;font-weight:900;color:#16a34a}.note{font-size:11px;color:#94a3b8;line-height:1.8;margin-top:20px;padding:12px 16px;background:#f8fafc;border-radius:6px;border:1px solid #e2e8f0}.sign{font-size:13px;margin-top:24px;margin-bottom:2px}.sign-name{font-size:13px;font-weight:700;color:#003d6b}.sign-title{font-size:11px;color:#94a3b8}.ftr{border-top:2px solid #003d6b;padding:10px 44px;display:flex;justify-content:space-between;align-items:center;margin-top:24px}.ftr-l{font-size:10px;color:#94a3b8}.ftr-r{font-size:10px;color:#1080ad}</style></head><body><div class="page"><div class="hdr"><div class="hdr-left"><img src="https://pattersonhc.org/sites/default/files/wellness_white.png" class="hdr-logo" /><div><div class="hdr-name">${centerName}</div><div class="hdr-sub">${centerAddr} | ${centerPhone}</div></div></div></div><div class="accent"></div><div class="body"><div class="top-row"><div class="addr"><strong>${member.firstName} ${member.lastName}</strong>${addressBlock ? '<br/>' + addressBlock : ''}</div><div class="meta">Date: <span class="meta-val">${new Date().toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'})}</span><br/>Receipt #: <span class="meta-val">${receiptNum}</span></div></div><div class="title">Payment Receipt</div><div class="subtitle">Payment Received - Thank You</div><div class="box"><div class="box-hdr">PAYMENT DETAILS</div><div class="box-body"><div class="row"><span class="lbl">Member ID</span><span class="val">${member.id}</span></div><div class="row"><span class="lbl">Membership Type</span><span class="val">${member.type}</span></div><div class="row"><span class="lbl">Billing Method</span><span class="val">${member.billingMethod || 'Month-to-Month'}</span></div><div class="row"><span class="lbl">Payment Method</span><span class="val">${method}</span></div>${wasProrated ? '<div class="row"><span class="lbl">Proration</span><span class="val">First month prorated</span></div>' : ''}<div class="row"><span class="lbl">Payment Date</span><span class="val">${new Date().toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'})}</span></div>${nextDue ? '<div class="row"><span class="lbl">Next Payment Due</span><span class="val">' + new Date(nextDue + 'T00:00:00').toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'}) + '</span></div>' : ''}</div></div><div class="total-row"><span class="total-lbl">Amount Paid</span><span class="total-val">$${amount}</span></div><div class="note">This receipt confirms your payment to ${centerName}. Please retain for your records. If you have any questions about your account, contact us at ${centerPhone}.</div><div class="sign">Thank you,</div><div class="sign-name">${directorName}</div><div class="sign-title">Director, ${centerName}</div></div><div class="ftr"><span class="ftr-l">${centerName} | Harper County, KS</span><span class="ftr-r">pattersonhc.org/wellness-centers</span></div></div></body></html>`);
    w.document.close();
    setTimeout(() => w.print(), 500);
  };
  const handleConvertToVisitor = async (member) => {
    const confirmMsg = `Convert ${member.firstName} ${member.lastName} from Member to Visitor?\n\n` +
      `• Their existing PIN and QR badge will continue to work\n` +
      `• They will appear in the Visitors tab with no active pass\n` +
      `• You can add a Day Pass, Prepaid Passes, or Courtesy Pass afterward\n` +
      `• The member record will be marked INACTIVE with a conversion note\n\n` +
      `Continue?`;
    if (!window.confirm(confirmMsg)) return;

    try {
      // Step 1: Create the visitor record with "Converted" as pass type (no active pass yet)
      const res = await logFetch('/api/add-visitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: member.firstName,
          lastName: member.lastName,
          email: member.email,
          phone: member.phone,
          address: member.address,
          city: member.city,
          state: member.state,
          zip: member.zip,
          passType: 'Converted Member',
          center: member.center,
          referringProvider: 'Former Member',
          notes: `Converted from Member on ${new Date().toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'})}. Original Member ID: ${member.id}`,
          pin: member.password,
          legacyMemberId: member.id,
          passActivated: false,
        })
      });
      const result = await res.json();

      if (!result.success) {
        alert('Conversion failed: ' + (result.error || 'Unknown error'));
        return;
      }

      // Step 2: Mark the old member record as inactive plus a conversion note
      const existingNotes = member.notes || '';
      const conversionNote = `[${new Date().toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'})}] Converted to Visitor status.`;
      const newNotes = existingNotes.trim() === '' ? conversionNote : `${existingNotes}\n${conversionNote}`;

      await logFetch('/api/update-member', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          airtableId: member.airtableId,
          inactive: true,
          notes: newNotes,
        })
      });

      // Step 3: Update local state
      setMembers(prev => prev.map(m => m.airtableId === member.airtableId ? { ...m, inactive: true, notes: newNotes } : m));

      // Step 4: Refresh visitors list to show the new record
      logFetch('/api/get-visitors').then(r => r.json()).then(data => {
        if (data.records) {
          setVisitors(data.records.map(r => ({
            airtableId: r.id, firstName: r.fields['First Name'] || '', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', passType: r.fields['Pass Type'] || '', amountPaid: r.fields['Amount Paid'] || 0, paymentMethod: r.fields['Payment Method'] || 'Card', referringProvider: r.fields['Referring Provider'] || '', purchaseDate: r.fields['Purchase Date'] || '', expirationDate: r.fields['Expiration Date'] || '', center: r.fields['Center'] || '', pin: r.fields['PIN'] || '', orientationComplete: !!r.fields['Orientation Complete'], totalVisits: r.fields['Total Visits'] || 0, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || '', zip: r.fields['Zip'] || '', notes: r.fields['Notes'] || '', passActivated: r.fields['Pass Activated'] !== false && r.fields['Pass Activated'] !== 'false', passesRemaining: r.fields['Passes Remaining'] !== undefined ? Number(r.fields['Passes Remaining']) : null,
            legacyMemberId: r.fields['Legacy Member ID'] || '',             convertedToMember: !!r.fields['Converted to Member'],             convertedDate: r.fields['Converted Date'] || '',             memberRecordId: r.fields['Member Record ID'] || '',
          })));
        }
      });

      setSelectedMember(null);
      showToast(`${member.firstName} converted to Visitor. Their PIN and badge still work. Add a pass type from the Visitors tab when ready.`, 'success', 7000);
    } catch (err) {
      alert('Network error during conversion.');
    }
  };
    const handleSetPin = async (member, newPin) => {
      if (!/^[0-9]{4}$/.test(newPin)) { alert('PIN must be exactly 4 digits.'); return; }
      if (newPin === '0000' || newPin === '1111') { alert('Please avoid 0000 or 1111 - they are too easy to guess.'); return; }
      try {
        const res = await logFetch('/api/update-pin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: member.airtableId, newPin }) });
        const result = await res.json().catch(() => ({}));
        if (res.ok && result.success !== false) {
          setMembers(prev => prev.map(m => m.airtableId === member.airtableId ? { ...m, password: newPin } : m));
          setSelectedMember(prev => prev && prev.airtableId === member.airtableId ? { ...prev, password: newPin } : prev);
          showToast(member.firstName + "'s PIN is now " + newPin + '. Please give it to them.', 'success', 8000);
        } else { alert('Could not update PIN: ' + (result.error || 'unknown error')); }
      } catch (err) { alert('Network error - could not update PIN.'); }
    };
    const handleResetPin = (member) => {
      const entered = window.prompt('Set a new 4-digit PIN for ' + member.firstName + ' ' + member.lastName + '.\n\nType the 4 digits you want, or leave blank to generate a random one:', '');
      if (entered === null) return;
      const pin = entered.trim() === '' ? String(Math.floor(1000 + Math.random() * 9000)) : entered.trim();
      handleSetPin(member, pin);
    };
  useEffect(() => {
    if (kioskLang !== 'es') return;
    const t = setTimeout(() => setKioskLang('en'), 90000);
    return () => clearTimeout(t);
  }, [kioskLang, kioskInput, kioskMessage.text]);
  useEffect(() => {
    if (view !== 'dashboard' || !user) return;
    var refreshTimer = setInterval(function() {
      logFetch('/api/get-visits').then(function(r) { return r.json(); }).then(function(data) {
        if (data.records) {
          var mapped = data.records.map(function(v) {
            var linkedArray = v.fields['Member'] || v.fields['Members'] || [];
            var linkId = linkedArray[0];
            var foundMember = members.find(function(m) { return m.airtableId === linkId; });
            var fallbackName = Array.isArray(v.fields['Name']) ? v.fields['Name'][0] : v.fields['Name'] || 'Unknown Member';
            return { airtableId: v.id, memberRecId: linkId || (foundMember && foundMember.airtableId) || '', name: foundMember ? (foundMember.firstName + ' ' + foundMember.lastName) : fallbackName, center: v.fields['Center'] || v.fields['Location'] || 'Both', time: v.fields['Check-in Time'] || v.fields['Time'] || v.fields['Date'] || v.createdTime, type: foundMember ? foundMember.type : (String(fallbackName).indexOf('(Visitor)') !== -1 ? 'VISITOR' : 'Unknown'), method: v.fields['Check-in Method'] || v.fields['Method'] || 'General' };
          });
          mapped.sort(function(a, b) { return new Date(b.time) - new Date(a.time); });
          setVisits(mapped);
        }
      }).catch(function() {});
    }, 60000);
    return function() { clearInterval(refreshTimer); };
  }, [view, user, members]);
  useEffect(() => {
    var memberRefreshTimer = setInterval(function() {
      logFetch('/api/members').then(function(r) { return r.json(); }).then(function(data) {
        if (data.records) {
          var mapped = data.records.filter(function(r) { return r.fields['First Name'] && r.fields['First Name'] !== ''; }).map(function(r) {
            var planText = r.fields['Plan Name'] ? (Array.isArray(r.fields['Plan Name']) ? r.fields['Plan Name'][0] : r.fields['Plan Name']) : 'UNKNOWN PLAN';
            var rawPassword = String(r.fields['Password'] || '').trim();
            var finalPassword = (rawPassword === '' || rawPassword.includes('ERROR')) ? '1111' : rawPassword;
            return { airtableId: r.id, id: r.fields['Member ID'] || r.id, firstName: r.fields['First Name'] || 'Unknown', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', password: finalPassword, status: (r.fields['Membership Status'] || 'ACTIVE').toUpperCase(), type: String(planText).toUpperCase().trim(), center: r.fields['Home Center'] || 'Anthony', visits: Number(r.fields['Total Visits'] || 0), nextPayment: r.fields['Next Payment Due'] || null, sponsor: !!r.fields['Corporate Sponsor'], sponsorName: r.fields['Corporate Sponsor'] ? String(r.fields['Corporate Sponsor']).trim() : '', needsOrientation: !!r.fields['Needs Orientation'], orientationAnthony: r.fields['Orientation Anthony'] !== undefined ? !!r.fields['Orientation Anthony'] : !r.fields['Needs Orientation'], orientationHarper: r.fields['Orientation Harper'] !== undefined ? !!r.fields['Orientation Harper'] : !r.fields['Needs Orientation'], familyName: r.fields['Family Name'] ? (Array.isArray(r.fields['Family Name']) ? r.fields['Family Name'][0] : r.fields['Family Name']) : '', familyGroupId: r.fields['Family Group'] ? (Array.isArray(r.fields['Family Group']) ? r.fields['Family Group'][0] : r.fields['Family Group']) : '', billingMethod: r.fields['Billing Method'] || '', familyPrimary: !!r.fields['Family Primary'], monthlyRate: r.fields['Monthly Rate'] || '', passesRemaining: parseInt(r.fields['Passes Remaining']) || 0, access247: !!r.fields['24/7 Access'], badgeNumber: r.fields['Badge Number'] || '', startDate: r.fields['Start Date'] || null, notes: r.fields['Notes'] || '', discountCode: r.fields['Discount Code'] || '', discountExpiration: r.fields['Discount Expiration'] || null, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || 'KS', zip: r.fields['Zip'] || '', paymentMethod: Array.isArray(r.fields['Payment Method']) ? r.fields['Payment Method'][r.fields['Payment Method'].length - 1] : (r.fields['Payment Method'] || ''), checkNumber: r.fields['Check Number'] || '', inactive: !!r.fields['Inactive'], merged: !!r.fields['Merged'], legacyMemberIds: r.fields['Legacy Member IDs'] || '', isMinor: !!r.fields['Is Minor'], turns18Date: r.fields['Turns 18 Date'] || '', parentPermission: !!r.fields['Parent Permission Form'], parentPermissionDate: r.fields['Parent Permission Form Date'] || '', mayAttendAlone: !!r.fields['May Attend Alone'], achAutoPay: !!r.fields['Auto-Pay ACH'], corpAchPay: !!r.fields['Corporate ACH'], achDraftDay: r.fields['ACH Draft Day'] || '3rd', basicOrientation: !!r.fields['Basic Orientation'], basicOrientationDate: r.fields['Basic Orientation Date'] || '', paperworkCompleted: !!r.fields['Paperwork Completed'], paperworkCompletedDate: r.fields['Paperwork Completed Date'] || '', accessOrientation24: !!r.fields['24/7 Access Orientation'], accessOrientationDate24: r.fields['24/7 Access Orientation Date'] || '', firstDayFree: !!r.fields['First Day Free'], firstDayFreeDate: r.fields['First Day Free Date'] || '', onboardingNotes: r.fields['Onboarding Notes'] || '', photoUrl: r.fields['Photo URL'] || (r.fields['Photo'] && r.fields['Photo'].length > 0 ? r.fields['Photo'][0].url : '') };
          }).filter(function(m) { return !m.merged; });
          setMembers(mapped);
        }
      }).catch(function() {});
    }, 300000);
    return function() { clearInterval(memberRefreshTimer); };
  }, []);
  const blockedCountRef = useRef(0);
  useEffect(() => {
    if (!user) return;
    blockedCountRef.current = blockedCheckins.filter(function(b) { return b.outcome === 'Pending' && b.reason !== 'Cooldown (2-hr)'; }).length;
    var blockedTimer = setInterval(function() {
      logFetch('/api/get-blocked-checkins').then(function(r) { return r.json(); }).then(function(data) {
        if (data.records) {
          var mapped = data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), memberId: r.fields['Member ID'] || '', memberName: r.fields['Member Name'] || 'Unknown', timestamp: r.fields['Timestamp'] || '', reason: r.fields['Reason'] || '', center: r.fields['Center'] || '', outcome: r.fields['Outcome'] || 'Pending', notes: r.fields['Notes'] || '' }; });
          var newPendingCount = mapped.filter(function(b) { return b.outcome === 'Pending' && b.reason !== 'Cooldown (2-hr)'; }).length;
          if (newPendingCount > blockedCountRef.current) {
            try {
              var ctx = new (window.AudioContext || window.webkitAudioContext)();
              var osc = ctx.createOscillator(); var gain = ctx.createGain();
              osc.connect(gain); gain.connect(ctx.destination);
              osc.frequency.value = 880; osc.type = 'sine'; gain.gain.value = 0.3;
              osc.start(); gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
              osc.stop(ctx.currentTime + 0.5);
              setTimeout(function() { var osc2 = ctx.createOscillator(); var gain2 = ctx.createGain(); osc2.connect(gain2); gain2.connect(ctx.destination); osc2.frequency.value = 1100; osc2.type = 'sine'; gain2.gain.value = 0.3; osc2.start(); gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4); osc2.stop(ctx.currentTime + 0.4); }, 300);
            } catch (e) {}
            var newest = mapped.filter(function(b) { return b.outcome === 'Pending' && b.reason !== 'Cooldown (2-hr)'; }).sort(function(a, b) { return new Date(b.timestamp) - new Date(a.timestamp); })[0];
            if (newest) showToast('Blocked at kiosk: ' + newest.memberName + ' — ' + newest.reason, 'error', 8000);
          }
          blockedCountRef.current = newPendingCount;
          setBlockedCheckins(mapped);
        }
      }).catch(function() {});
    }, 60000);
    return function() { clearInterval(blockedTimer); };
  }, [user]);
  const tKiosk = (s) => {
    if (kioskLang !== 'es' || !s) return s;
    var reps = [["You're all set! Friendly reminder: your employer's payment is past due. Please remind them to submit it. Thank you!","¡Todo listo! Recordatorio: el pago de su empleador está vencido. Por favor, recuérdeles que lo envíen. ¡Gracias!"],["Yes, Check Me In","Sí, regístrenme"],["Or tap anywhere to cancel","O toque para cancelar"],["Tap to continue","Toque para continuar"],["Camera unavailable","Cámara no disponible"],["Please search your name below instead.","Por favor, busque su nombre abajo."],["Parent or guardian must be present.","Debe estar acompañado por un padre o tutor."],["Please see the front desk at your convenience.","Acuda a recepción cuando pueda."],["Please see the front desk to purchase more.","Acuda a recepción para comprar más."],["Please see front desk to complete your Anthony orientation.","Acuda a recepción para completar su orientación de Anthony."],["Please see front desk to complete your Harper orientation.","Acuda a recepción para completar su orientación de Harper."],["was checked in within the last 2 hours.","se registró en las últimas 2 horas."],["We need to quickly update your account.","Necesitamos actualizar su cuenta."],["still needs to complete ","aún debe completar "],["signed parent permission form","formulario de permiso de los padres firmado"],["Already checked in!","¡Ya se registró!"],["Membership Inactive","Membresía inactiva"],["Orientation Required","Orientación requerida"],["No passes remaining","No quedan pases"],["Member not found","Miembro no encontrado"],["ID not found.","ID no encontrada."],["Check-in Error","Error de registro"],["System Error","Error del sistema"],["Network Error","Error de red"],["Please try again.","Intente de nuevo."],["Please see the front desk.","Por favor, acuda a recepción."],["Please see front desk.","Por favor, acuda a recepción."],["Welcome, ","¡Bienvenido/a, "],["orientation","orientación"],["paperwork","papeleo"],[" & "," y "]];
    var out = s;
    reps.forEach(function(p){ out = out.split(p[0]).join(p[1]); });
    return out;
  };
  const parseMDY = (str) => {
    if (!str) return null;
    const digits = String(str).replace(/[^0-9]/g, '');
    const slashed = String(str).replace(/[^0-9]/g, '/').replace(/\/+/g, '/').replace(/^\/|\/$/g, '');
    const parts = slashed.split('/').filter(Boolean);
    let mm, dd, yy;
    if (parts.length === 3) { mm = parseInt(parts[0], 10); dd = parseInt(parts[1], 10); yy = parseInt(parts[2], 10); }
    else if (digits.length === 8) { mm = parseInt(digits.slice(0, 2), 10); dd = parseInt(digits.slice(2, 4), 10); yy = parseInt(digits.slice(4, 8), 10); }
    else if (digits.length === 6) { mm = parseInt(digits.slice(0, 2), 10); dd = parseInt(digits.slice(2, 4), 10); yy = parseInt(digits.slice(4, 6), 10); }
    else return null;
    if (isNaN(mm) || isNaN(dd) || isNaN(yy)) return null;
    if (yy < 100) yy += 2000;
    if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || yy < 1900 || yy > 2100) return null;
    const d = new Date(yy, mm - 1, dd);
    if (d.getFullYear() !== yy || d.getMonth() !== mm - 1 || d.getDate() !== dd) return null;
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    return yy + '-' + pad(mm) + '-' + pad(dd);
  };
  const formatMDY = (iso) => {
    if (!iso) return '';
    const p = String(iso).split('-');
    if (p.length !== 3) return '';
    return p[1] + '/' + p[2] + '/' + p[0];
  };
  useEffect(() => {
    if (activeTab !== 'dashboard' && activeTab !== 'notif') return;
    logFetch('/api/get-blocked-checkins').then(res => res.json()).then(data => { if (data.records) { setBlockedCheckins(data.records.map(function(r) { var memberLink = r.fields['Member'] || []; var memberRecId = Array.isArray(memberLink) ? memberLink[0] || '' : memberLink; return { airtableId: r.id, memberRecId: String(memberRecId).trim(), memberId: r.fields['Member ID'] || '', memberName: r.fields['Member Name'] || 'Unknown', timestamp: r.fields['Timestamp'] || '', reason: r.fields['Reason'] || '', center: r.fields['Center'] || '', outcome: r.fields['Outcome'] || 'Pending', notes: r.fields['Notes'] || '' }; })); } }).catch(function() {});
  }, [activeTab]);
  const logVisitForBlocked = async (mem, blockedRecordId, memberName, blockedAt) => {
    if (!mem) { alert('Member record not found. Open their profile and check them in from the Staff Check-In tab.'); return; }
    // Use the time they were actually flagged at the kiosk, not the time of this click.
    let when = null;
    if (blockedAt) {
      const bs = String(blockedAt);
      const parsed = (bs.length === 10 && bs.indexOf('T') === -1) ? new Date(bs + 'T00:00:00') : new Date(bs);
      if (!isNaN(parsed.getTime())) when = parsed;
    }
    if (!when) when = new Date();
    const visitISO = when.toISOString();
    const whenLabel = when.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' at ' + when.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dupe = visits.some(v => v.name === (mem.firstName + ' ' + mem.lastName) && Math.abs(new Date(v.time) - when) < 30 * 60 * 1000);
    if (dupe && !window.confirm(memberName + ' already has a visit logged near ' + whenLabel + '.\n\nLog another one anyway?')) return;
    if (!dupe && !window.confirm('Log a visit for ' + memberName + ' on ' + whenLabel + '?\n\nThat is when they were flagged at the kiosk.')) return;
    try {
      const label = 'Director Override (Flagged but Allowed)';
      const res = await logFetch('/api/visits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: mem.airtableId, center: mem.center, time: visitISO, method: label }) });
      const result = await res.json();
      if (!result.success) { alert('Could not log visit: ' + (result.error || 'unknown error')); return; }
      setVisits(prev => { const updated = [{ name: mem.firstName + ' ' + mem.lastName, center: mem.center, time: visitISO, type: mem.type, method: label }].concat(prev); updated.sort((a, b) => new Date(b.time) - new Date(a.time)); return updated; });
      setMembers(prev => prev.map(x => x.airtableId === mem.airtableId ? Object.assign({}, x, { visits: (x.visits || 0) + 1 }) : x));
      if (blockedRecordId) {
        try { await logFetch('/api/update-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: blockedRecordId, outcome: 'Dismissed by Staff' }) }); } catch (e) {}
        setBlockedCheckins(prev => prev.map(b => b.airtableId === blockedRecordId ? Object.assign({}, b, { outcome: 'Dismissed by Staff' }) : b));
      }
      showToast('Visit logged for ' + memberName + ' (' + whenLabel + ').', 'success', 4000);
    } catch (e) { alert('Network error: ' + e.message); }
  };
 // Is their membership still covered? This used to compare the renewal date against
 // the 1st of NEXT month, which marked two groups unpaid who weren't: anyone on a
 // mid-month renewal cycle, and every short promo pass (a 2-week free pass expires
 // inside the current month, so it could never satisfy that test).
 const isPaidUp = (m) => {
   if (!m || !m.nextPayment) return false;
   const due = new Date(m.nextPayment + 'T00:00:00');
   if (isNaN(due.getTime())) return false;
   const t = new Date();
   const onAuto = m.achAutoPay || m.corpAchPay || (m.familyName && members.some(fm => fm.familyName === m.familyName && fm.achAutoPay));
   // a draft can land a few days after the due date, so give auto-pay a week of slack
   if (onAuto) return due >= new Date(t.getFullYear(), t.getMonth(), t.getDate() - 7);
   return due >= new Date(t.getFullYear(), t.getMonth(), t.getDate());
 };

 const getStoplight = (member) => { if (!member || !member.nextPayment) return 'green'; const comped = ['HD6', 'HD6 FAMILY', 'HCHF', 'MILITARY', 'MILITARY FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY']; if (comped.includes(member.type)) return 'green'; if (member.inactive) return 'red'; const due = new Date(member.nextPayment + 'T00:00:00'); const today = new Date(); const diffMs = today - due; const daysPastDue = Math.ceil(diffMs / (1000*60*60*24)); const daysUntilDue = Math.ceil((due - today) / (1000*60*60*24)); if (member.achAutoPay || member.corpAchPay) { if (daysPastDue > 7) return 'red'; return 'green'; } if (daysPastDue > 5) return 'red'; if (daysPastDue >= 1) return 'yellow'; return 'green'; };
const filteredMembers = scopedMembers.filter(m => { if (!(m.firstName + ' ' + m.lastName + ' ' + m.id).toLowerCase().includes(searchQuery.toLowerCase())) return false; const today = new Date(); const firstOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1); const paidThisPeriod = isPaidUp(m); const isComped = ['HD6', 'HD6 FAMILY', 'HCHF', 'MILITARY', 'MILITARY FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY', 'HERITAGE ESTATES'].includes(m.type); if (memberFilter === 'paid') return paidThisPeriod || isComped; if (memberFilter === 'unpaid') return !paidThisPeriod && !isComped; if (memberFilter === 'overdue') return getStoplight(m) === 'red'; if (memberFilter === '247') return m.access247; if (memberFilter === 'orientation') return m.needsOrientation; if (memberFilter === 'onboarding') return !m.basicOrientation || !m.paperworkCompleted; if (memberFilter === 'inactive') return m.inactive; if (memberFilter === 'corporate') return m.type.includes('CORPORATE') || m.sponsorName; if (memberFilter === 'family') return m.type.includes('FAMILY') || m.familyName; if (memberFilter === 'notes') return m.notes && m.notes.trim() !== ''; if (memberFilter === 'minors') return m.isMinor; if (memberFilter === 'minors-parent') return m.isMinor && !m.mayAttendAlone; if (memberFilter === 'recent') { if (!m.startDate) return false; return new Date(m.startDate + 'T00:00:00') >= new Date(recentCutoffDate + 'T00:00:00'); } return true; }).sort((a, b) => a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName));
const processCheckIn = async (memberId, method = "Manual Entry", overrideCooldown = false) => {
    const id = memberId.toUpperCase().trim();
    const m = membersRef.current.find(m => {
      if (m.id === id) return true;
      if (m.legacyMemberIds && m.legacyMemberIds.split(',').map(x => x.trim().toUpperCase()).includes(id)) return true;
      const fullName = (m.firstName + ' ' + m.lastName).toUpperCase().trim();
      if (fullName === id) return true;
      return false;
    });

    // If no active member matches, check if this is a converted visitor using their legacy badge
    if (!m) {
      const legacyVisitor = visitors.find(v => {
        if (!v.legacyMemberId) return false;
        if (v.legacyMemberId.toUpperCase() !== id) return false;
        const today = new Date();
        const exp = new Date(v.expirationDate + 'T23:59:59');
return exp >= today && !v.convertedToMember && v.orientationComplete && v.passActivated;
      });
      if (legacyVisitor) {
        await processVisitorCheckIn(legacyVisitor);
        return true;
      }
    }

    if (m) {
      // Instant double-scan guard: a fob read twice in a few seconds shouldn't
      // create two visits. This runs off a ref, so it catches the second scan
      // even before the first one finishes writing to state.
      var scanKey = m.airtableId || m.id;
      var lastScan = lastScanRef.current[scanKey] || 0;
      if (!overrideCooldown && (Date.now() - lastScan) < 8000) {
        // Don't write a second visit - but don't go dead quiet either. Someone who typed
        // their name and then tapped their fob out of habit used to get a blank screen,
        // which looks exactly like a broken reader.
        setKioskMessage({ text: 'You are already checked in!', type: 'success', subtext: m.firstName + ', you are all set. Have a good workout.', photoUrl: m.photoUrl });
        setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '' }); }, 4000);
        return false;
      }
      lastScanRef.current[scanKey] = Date.now();
      if (m.inactive) {
        logFetch('/api/log-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: m.airtableId, memberId: m.id, memberName: m.firstName + ' ' + m.lastName, reason: 'Inactive Membership', center: ((m.center && m.center.toLowerCase().includes('harper')) ? 'Harper' : 'Anthony') }) }).catch(function(){});
        setKioskMessage({ text: 'Membership Inactive', type: 'error', subtext: 'Please see the front desk.' });
        setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 4500);
        return false;
      }

      // Check for location-specific orientation
      const currentLoc = centerRef.current.toLowerCase(); 
      const needsAnthony = m.needsOrientation && currentLoc.includes('anthony') && !m.orientationAnthony;
      const needsHarper = m.needsOrientation && currentLoc.includes('harper') && !m.orientationHarper;

      if (needsAnthony || needsHarper) {
        const centerName = needsAnthony ? "Anthony" : "Harper";
        logFetch('/api/log-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: m.airtableId, memberId: m.id, memberName: m.firstName + ' ' + m.lastName, reason: centerName + ' Orientation', center: centerName }) }).catch(function(){});
        setKioskMessage({ 
          text: 'Orientation Required', 
          type: 'error', 
          subtext: `Please see front desk to complete your ${centerName} orientation.` 
        });
        setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000);
        return false;
      }

      const light = getStoplight(m);
      if (light === 'red') {
        var isCorpMember = m.type.includes('CORPORATE') || m.sponsorName;
        if (!isCorpMember) {
          logFetch('/api/log-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: m.airtableId, memberId: m.id, memberName: m.firstName + ' ' + m.lastName, reason: 'Past Due Payment', center: ((m.center && m.center.toLowerCase().includes('harper')) ? 'Harper' : 'Anthony') }) }).catch(function(){});
          setKioskMessage({ text: 'Please see front desk.', type: 'error', subtext: 'We need to quickly update your account.' });
          setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 4500);
          return false;
        }
      }

      const scanCenter = currentLoc === 'both' ? m.center : currentLoc.charAt(0).toUpperCase() + currentLoc.slice(1);
      const currentTime = new Date().toISOString();

var onboardingIncomplete = m.needsOrientation && (!m.basicOrientation || !m.paperworkCompleted || (m.isMinor && !m.parentPermission));
      if (onboardingIncomplete && !overrideCooldown) {
        try {
          var freshRes = await logFetch('/api/get-member?id=' + m.airtableId);
          var freshData = await freshRes.json();
          if (freshData && freshData.fields) {
            var f = freshData.fields;
            var freshBasic = !!f['Basic Orientation'];
            var freshPaperwork = !!f['Paperwork Completed'];
            var freshParent = !!f['Parent Permission Form'];
            var freshNeedsOrient = !!f['Needs Orientation'];
            var stillIncomplete = freshNeedsOrient && (!freshBasic || !freshPaperwork || (m.isMinor && !freshParent));
            if (!stillIncomplete) {
              var updatedMember = Object.assign({}, m, { needsOrientation: freshNeedsOrient, basicOrientation: freshBasic, paperworkCompleted: freshPaperwork, parentPermission: freshParent });
              setMembers(prev => prev.map(mm => mm.airtableId === m.airtableId ? Object.assign({}, mm, updatedMember) : mm));
              onboardingIncomplete = false;
            }
          }
        } catch (e) {}
      }
      if (onboardingIncomplete && !overrideCooldown) {
        var missing = [];
        if (!m.basicOrientation) missing.push('orientation');
        if (!m.paperworkCompleted) missing.push('paperwork');
        if (m.isMinor && !m.parentPermission) missing.push('signed parent permission form');
        var reasonCode = (m.isMinor && !m.parentPermission) ? ((!m.basicOrientation || !m.paperworkCompleted) ? 'Missing Parent Permission + Onboarding' : 'Missing Parent Permission') : (!m.basicOrientation && !m.paperworkCompleted) ? 'Missing Both' : !m.basicOrientation ? 'Missing Basic Orientation' : 'Missing Paperwork';
        var blockCenter = (m.center && m.center.toLowerCase().includes('harper')) ? 'Harper' : (m.center && m.center.toLowerCase().includes('anthony')) ? 'Anthony' : 'Harper';
        logFetch('/api/log-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: m.airtableId, memberId: m.id, memberName: m.firstName + ' ' + m.lastName, reason: reasonCode, center: blockCenter }) }).catch(function() {});
        setKioskMessage({ text: 'Please see the front desk.', type: 'warning', subtext: m.firstName + ' still needs to complete ' + missing.join(' & ') + '.', onboardingBlocked: true, memberId: m.id, memberName: m.firstName + ' ' + m.lastName });
        setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '', onboardingBlocked: false }); }, 8000);
        return false;
      }
      var isDropIn = String(m.status || '').toUpperCase() === 'DROP-IN';
      if (isDropIn && !overrideCooldown) {
        if (!m.passesRemaining || m.passesRemaining < 1) {
          var dpCenter = (m.center && m.center.toLowerCase().includes('harper')) ? 'Harper' : 'Anthony';
          logFetch('/api/log-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: m.airtableId, memberId: m.id, memberName: m.firstName + ' ' + m.lastName, reason: 'No day pass', center: dpCenter, time: currentTime }) });
          setKioskMessage({ text: 'Please see the front desk.', type: 'warning', subtext: m.firstName + ' needs to buy a day pass before working out.', onboardingBlocked: true, memberId: m.id, memberName: m.firstName + ' ' + m.lastName });
          setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '', onboardingBlocked: false }); }, 8000);
          return false;
        }
        var leftAfter = m.passesRemaining - 1;
        logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: m.airtableId, passesRemaining: leftAfter }) });
        setMembers(function(prev) { return prev.map(function(x) { return x.airtableId === m.airtableId ? Object.assign({}, x, { passesRemaining: leftAfter }) : x; }); });
        setVisits(function(prev) { return [{ name: m.firstName + ' ' + m.lastName, memberRecId: m.airtableId, center: scanCenter, time: currentTime, type: 'DAY PASS', method: method }, ...prev]; });
        setKioskMessage({ text: 'Welcome, ' + m.firstName + '!', type: 'success', subtext: leftAfter === 0 ? 'That was your last day pass. See the front desk to buy more.' : leftAfter + ' day pass' + (leftAfter === 1 ? '' : 'es') + ' left.', photoUrl: m.photoUrl });
        setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '' }); }, 5000);
        return true;
      }
      // Match the member's own record where we have it. Matching on the printed name
      // meant two members who share a name locked each other out for two hours.
      var myFullName = m.firstName + ' ' + m.lastName;
      var recentDupe = visits.some(function(v) {
        var samePerson = v.memberRecId ? (v.memberRecId === m.airtableId) : (v.name === myFullName);
        if (!samePerson) return false;
        return (new Date(currentTime) - new Date(v.time)) < 2 * 60 * 60 * 1000;
      });
      if (recentDupe && !overrideCooldown) {
        var dupeCenter = (m.center && m.center.toLowerCase().includes('harper')) ? 'Harper' : (m.center && m.center.toLowerCase().includes('anthony')) ? 'Anthony' : 'Harper';
        logFetch('/api/log-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: m.airtableId, memberId: m.id, memberName: m.firstName + ' ' + m.lastName, reason: 'Cooldown (2-hr)', center: dupeCenter }) }).catch(function() {});
        setKioskMessage({ text: 'Already checked in!', type: 'warning', subtext: m.firstName + ' was checked in within the last 2 hours.', cooldownBlocked: true, memberId: m.id, memberName: m.firstName + ' ' + m.lastName });
        setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '', cooldownBlocked: false }); }, 8000);
        return false;
      }

      setVisits(prev => [{name: m.firstName + ' ' + m.lastName, memberRecId: m.airtableId, center: scanCenter, time: currentTime, type: m.type, method: method}, ...prev]);
      setMembers(prev => prev.map(member => member.id === id ? { ...member, visits: member.visits + 1 } : member));
      if (activeMember && activeMember.id === id) setActiveMember(prev => ({...prev, visits: prev.visits + 1}));
      if (light === 'red') {
        setKioskMessage({ text: `Welcome, ${m.firstName}!`, type: 'warning', subtext: "You're all set! Friendly reminder: your employer's payment is past due. Please remind them to submit it. Thank you!", photoUrl: m.photoUrl });
      } else if (light === 'yellow') {
        setKioskMessage({ text: `Welcome, ${m.firstName}!`, type: 'success', subtext: 'Friendly reminder: your payment is past due. Please stop by the front desk when you get a chance.', photoUrl: m.photoUrl });
      } else if (m.isMinor && !m.mayAttendAlone) {
        setKioskMessage({ text: `Welcome, ${m.firstName}!`, type: 'warning', subtext: 'Parent or guardian must be present.', photoUrl: m.photoUrl });
      } else if (m.nextPayment && !['HD6', 'HD6 FAMILY', 'HCHF', 'MILITARY', 'MILITARY FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY', 'HERITAGE ESTATES'].includes(m.type) && (() => { var dd = new Date(m.nextPayment + 'T00:00:00'); var dl = Math.ceil((dd - new Date()) / (1000*60*60*24)); return dl >= 0 && dl <= 5; })()) {
        setKioskMessage({ text: `Welcome, ${m.firstName}!`, type: 'success', subtext: 'Friendly reminder: your payment is coming due soon.', photoUrl: m.photoUrl });
      } else {
        setKioskMessage({ text: `Welcome, ${m.firstName}!`, type: 'success', subtext: '', photoUrl: m.photoUrl });
      }
      setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000);
      try {
        const res = await logFetch('/api/visits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ airtableId: m.airtableId, center: scanCenter, time: currentTime, method: method })
        });
        const result = await res.json();
        if (!result.success) {
          setVisits(prev => prev.filter((v, i) => i > 0 || v.name !== (m.firstName + ' ' + m.lastName) || v.time !== currentTime));
          setMembers(prev => prev.map(member => member.id === id ? { ...member, visits: member.visits - 1 } : member));
          setKioskMessage({ text: 'System Error', type: 'error', subtext: 'Please see the front desk.' });
          setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 4000);
          return false;
        }
        return true;
      } catch (err) {
        // The connection dropped or timed out. The member really is here, so hold the
        // visit on this machine and let the uploader send it when the line comes back,
        // rather than telling them to try again and losing the check-in.
        try {
          var queued = JSON.parse(localStorage.getItem('pending_visits') || '[]');
          queued.push({ id: m.id, airtableId: m.airtableId, time: currentTime, center: scanCenter, method: method });
          localStorage.setItem('pending_visits', JSON.stringify(queued));
        } catch (e2) {}
        setKioskMessage({ text: 'Welcome, ' + m.firstName + '!', type: 'warning', subtext: 'Slow connection - your check-in is saved and will sync shortly.', photoUrl: m.photoUrl });
        setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000);
        return true;
      }
    } else {
      // START OF RECOVERY LOGIC (If member not found in live data)
      const backup = JSON.parse(localStorage.getItem('wellness_backup_roster') || '[]');
      const offlineMember = backup.find(bm => bm.id === id);
      
      if (offlineMember) {
        setKioskMessage({ 
          text: `Welcome, ${offlineMember.name.split(' ')[0]}!`, 
          type: 'warning', 
          subtext: 'Offline mode: Check-in saved locally.' 
        });
        const pending = JSON.parse(localStorage.getItem('pending_visits') || '[]');
        pending.push({ id, airtableId: offlineMember.airtableId || '', time: new Date().toISOString(), center: centerRef.current, method: method });
        localStorage.setItem('pending_visits', JSON.stringify(pending));
        setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000);
        return true;
      }
      
      setKioskMessage({ text: 'ID not found.', type: 'error', subtext: 'Please see front desk.' });
      setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 3500);
      return false;
    }
  };

  // Anything parked by a dropped or slow connection gets sent as soon as the line is
  // back. Runs on load, every half minute, and the moment the browser says it is online.
  const syncPendingVisits = async () => {
    var queued = [];
    try { queued = JSON.parse(localStorage.getItem('pending_visits') || '[]'); } catch (e) { return; }
    if (!queued.length) return;
    var stillQueued = [];
    for (var i = 0; i < queued.length; i++) {
      var q = queued[i];
      var recId = q.airtableId;
      if (!recId) {
        var mm = membersRef.current.find(function(x) { return x.id === q.id; });
        if (mm) recId = mm.airtableId;
      }
      if (!recId) { stillQueued.push(q); continue; }
      try {
        var res = await window.fetch('/api/visits', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ airtableId: recId, center: q.center || 'Anthony', time: q.time, method: q.method || 'Offline Check-In' })
        });
        var j = await res.json();
        if (!j.success) stillQueued.push(q);
      } catch (e) {
        // still no connection - leave this one and everything after it for next time
        stillQueued = stillQueued.concat(queued.slice(i));
        break;
      }
    }
    try { localStorage.setItem('pending_visits', JSON.stringify(stillQueued)); } catch (e) {}
    if (stillQueued.length < queued.length) {
      var sent = queued.length - stillQueued.length;
      try { showToast(sent + ' offline check-in' + (sent === 1 ? '' : 's') + ' synced.', 'success', 4000); } catch (e) {}
    }
  };

  useEffect(function() {
    syncPendingVisits();
    var t = setInterval(syncPendingVisits, 30000);
    var onBack = function() { syncPendingVisits(); };
    window.addEventListener('online', onBack);
    return function() { clearInterval(t); window.removeEventListener('online', onBack); };
  }, []);

  const processVisitorCheckIn = async (visitor) => {
    var vScanKey = 'vis_' + (visitor.airtableId || visitor.id);
    if ((Date.now() - (lastScanRef.current[vScanKey] || 0)) < 8000) { return; }
    lastScanRef.current[vScanKey] = Date.now();
    const currentCenter = centerRef.current;
    const scanCenter = currentCenter === 'both' ? (visitor.center || 'Anthony') : currentCenter.charAt(0).toUpperCase() + currentCenter.slice(1);
    try {
      if (visitor.passesRemaining !== null && visitor.passesRemaining !== undefined && visitor.passesRemaining <= 0) { setKioskMessage({ text: 'No passes remaining', type: 'error', subtext: 'Please see the front desk to purchase more.' }); setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000); return; }       const res = await logFetch('/api/visitor-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitorAirtableId: visitor.airtableId, center: scanCenter, decrementPass: visitor.passesRemaining !== null }) });
      const result = await res.json();
     if (result.success) {
        var newRemaining = visitor.passesRemaining !== null ? visitor.passesRemaining - 1 : null;
        setVisitors(prev => prev.map(v => v.airtableId === visitor.airtableId ? { ...v, totalVisits: (v.totalVisits || 0) + 1, passesRemaining: newRemaining } : v));
        setVisits(prev => [{ name: visitor.firstName + ' ' + visitor.lastName, center: scanCenter, time: new Date().toISOString(), type: 'VISITOR - ' + (visitor.passType || 'Pass'), method: 'Kiosk Search' }, ...prev]);
        var passMsg = newRemaining !== null ? ' (' + newRemaining + ' pass' + (newRemaining !== 1 ? 'es' : '') + ' remaining)' : '';
        var passWarn = newRemaining !== null && newRemaining <= 1;
        setKioskMessage({ text: `Welcome, ${visitor.firstName}!`, type: passWarn ? 'warning' : 'success', subtext: newRemaining !== null ? passMsg + (newRemaining <= 1 ? ' — Please see front desk to purchase more.' : '') : '' });
        setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000);
      } else {
        setKioskMessage({ text: 'Check-in Error', type: 'error', subtext: result.error || 'Please see the front desk.' });
        setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 4500);
      }
    } catch (err) {
      setKioskMessage({ text: 'Network Error', type: 'error', subtext: 'Please try again.' });
      setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 4000);
    }
  };

useEffect(() => { let scanner = null; if (view === 'secret_scanner' && scannerActive) { scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: {width: 280, height: 280}, rememberLastUsedCamera: true, showTorchButtonIfSupported: true }, false); scanner.render((decodedText) => { processCheckIn(decodedText, "Camera Scan"); }, () => {}); } return () => { if(scanner) scanner.clear().catch(e => console.error(e)); }; }, [view, scannerActive]);
// --- QR SCANNER ENGINE FOR THE KIOSK ---
  useEffect(() => {
    let scanner = null;
    if (view === 'kiosk' && isScanning) {
      let cancelled = false;
      const stopScanner = () => {
        if (!scanner) return;
        try { scanner.stop().then(() => { try { scanner.clear(); } catch (e) {} }).catch(() => {}); } catch (e) {}
      };
      const timer = setTimeout(async () => {
        if (cancelled) return;
        // Html5Qrcode starts the camera itself, so the browser asks for permission right away
        // instead of showing the library's own Request Camera / Scan File buttons.
        scanner = new Html5Qrcode("reader");
        const config = { fps: 20, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 };
        var scanHandled = false;
        const onScan = (decodedText) => {
          if (scanHandled) return;              // ignore the burst of frames after the first read
          scanHandled = true;
          try { scanner.stop().catch(function(){}); } catch (e) {}   // kill the camera immediately
          processCheckIn(decodedText, "Kiosk Camera");
          setIsScanning(false);
        };
        // Starting the camera is the slow part of a scan, and this used to always try
        // the front camera first. On a tablet where that is not the right one, every
        // single scan paid for a failed attempt before getting to the camera that works.
        // Remember whichever one succeeded and lead with it next time.
        var rememberedCam = '';
        try { rememberedCam = localStorage.getItem('phcKioskCam') || ''; } catch (e) {}
        const camFor = (tag) => (tag === 'user' || tag === 'environment') ? { facingMode: tag } : tag;
        const tryStart = async (tag) => {
          await scanner.start(camFor(tag), config, onScan, () => {});
          // If someone closed the scanner while the camera was still coming up - which is
          // exactly what happens when they give up and type their name instead - the old
          // code left that camera running with nothing tracking it. The device stayed busy
          // and the next person's scan had to fight it for the hardware.
          if (cancelled) {
            try { await scanner.stop(); } catch (e) {}
            try { scanner.clear(); } catch (e) {}
            return;
          }
          try { localStorage.setItem('phcKioskCam', String(tag)); } catch (e) {}
        };

        var order = [];
        if (rememberedCam) order.push(rememberedCam);
        ['user', 'environment'].forEach(function (t) { if (order.indexOf(t) === -1) order.push(t); });

        var started = false;
        for (var oi = 0; oi < order.length && !started && !cancelled; oi++) {
          try {
            await tryStart(order[oi]);
            started = true;
          } catch (eStart) {
            // a remembered camera that no longer exists should not slow down every future scan
            if (order[oi] === rememberedCam) { try { localStorage.removeItem('phcKioskCam'); } catch (e) {} }
          }
        }

        if (!started && !cancelled) {
          try {
            const cams = await Html5Qrcode.getCameras();
            if (cams && cams.length) { await tryStart(cams[0].id); started = true; }
          } catch (eList) {}
        }

        if (!started && !cancelled) {
          setIsScanning(false);
          setKioskMessage({ text: 'Camera unavailable', type: 'error', subtext: 'Please search your name below instead.' });
          setTimeout(() => setKioskMessage({ text: '', type: '', subtext: '' }), 5000);
        }
      }, 300);
      return () => { cancelled = true; clearTimeout(timer); stopScanner(); };
    }
    return () => { if (scanner) { try { if (scanner.stop) { scanner.stop().then(() => { try { scanner.clear(); } catch (e) {} }).catch(() => {}); } else { scanner.clear(); } } catch (e) {} } };
  }, [view, isScanning]);

  const handleExportCSV = () => { if (filteredMembers.length === 0) return; const headers = ["Member ID","First Name","Last Name","Email","Phone","Membership Type","Home Center","Status","Total Visits","Next Payment","Sponsor"]; const csvRows = [headers.join(','), ...filteredMembers.map(m => `"${m.id}","${m.firstName}","${m.lastName}","${m.email}","${m.phone}","${m.type}","${m.center}","${m.status}","${m.visits}","${m.nextPayment}","${m.sponsorName}"`)].join('\n'); const blob = new Blob([csvRows], { type: 'text/csv' }); const url = window.URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `Wellness_Members_${new Date().toLocaleDateString('en-CA')}.csv`; a.click(); window.URL.revokeObjectURL(url); };
  
  const ProStatCard = ({ value, label, color }) => (<div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 print:shadow-none print:border-slate-300" style={{ borderLeft: `6px solid ${color}` }}><p className="text-5xl font-extrabold mb-1 print:text-3xl" style={{ color }}>{value}</p><p className="text-xs font-bold text-[#001f3f] uppercase tracking-tight print:text-[10px]">{label}</p></div>);
  const ProListCard = ({ title, children, actions }) => (<div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 h-full print:h-auto print:p-4 print:shadow-none print:border-slate-300 print:break-inside-avoid"><div className="flex justify-between items-center mb-6 print:mb-2"><h3 className="text-lg font-bold text-[#001f3f] print:text-base">{title}</h3>{actions}</div>{children}</div>);

  // --- MINI BAR CHART FOR REPORTS ---
  const MiniBarChart = ({ data, maxVal }) => {
    const peak = maxVal || Math.max(...data.map(d => d.value), 1);
    return (
      <div className="flex items-end gap-1.5 h-28">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
            <span className="text-[9px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">{d.value}</span>
            <div className="w-full rounded-t-md transition-all duration-500" style={{ height: `${Math.max(4, (d.value / peak) * 100)}%`, backgroundColor: d.color || '#1080ad' }}></div>
            <span className="text-[9px] font-bold text-slate-400 truncate w-full text-center">{d.label}</span>
          </div>
        ))}
      </div>
    );
  };

  // --- HORIZONTAL PROGRESS BAR ---
  const ProgressBar = ({ value, max, color = '#1080ad', label }) => {
    const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
    return (
      <div className="space-y-1">
        {label && <div className="flex justify-between text-xs"><span className="font-bold text-slate-500">{label}</span><span className="font-black text-[#001f3f]">{value} / {max}</span></div>}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }}></div>
        </div>
     </div>
    );
  };

  const handleUpdateVisitTime = async (visit, newTimeISO) => {
    const matchMem = members.find(function(m) { return (m.firstName + ' ' + m.lastName) === visit.name; });
    if (!matchMem) { showToast('Member not found.', 'error', 3000); return; }
    var dupeCheck = visits.some(function(v) { return v.name === visit.name && v.time !== visit.time && Math.abs(new Date(newTimeISO) - new Date(v.time)) < 30 * 60 * 1000; });
    if (dupeCheck) { showToast('Another check-in exists within 30 minutes of that time.', 'error', 4500); return; }
    try {
      const res = await logFetch('/api/update-visit-time', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: matchMem.airtableId, oldTime: visit.time, oldCenter: visit.center, newTime: newTimeISO }) });
      const result = await res.json();
      if (result.success) {
        setVisits(function(prev) { var updated = prev.map(function(v) { if (v.name === visit.name && v.time === visit.time && v.center === visit.center) { return Object.assign({}, v, { time: newTimeISO }); } return v; }); updated.sort(function(a, b) { return new Date(b.time) - new Date(a.time); }); return updated; });
        setEditVisitModal(null);
        showToast('Check-in time updated.', 'success', 3000);
      } else {
        showToast('Update failed: ' + (result.error || 'Unknown error'), 'error', 4500);
      }
    } catch (err) {
showToast('Network error.', 'error', 3000);
    }
  };

  const handleClassCheckIn = async (mem, className, classCenter, classDate, classTime) => {
    const fullName = mem.firstName + ' ' + mem.lastName;
    const scanCenter = classCenter === 'anthony' ? 'Anthony' : 'Harper';
    const classMethod = 'Class: ' + className;
    const targetDateStr = new Date(classDate + 'T00:00:00').toDateString();
    
    // Parse class time "10:00 AM" → "10:00:00", "12:15 PM" → "12:15:00"
    const parseClassTime = function(timeStr) {
      if (!timeStr) return '12:00:00';
      const match = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
      if (!match) return '12:00:00';
      let hr = parseInt(match[1]);
      const min = match[2];
      const ampm = match[3].toUpperCase();
      if (ampm === 'PM' && hr !== 12) hr += 12;
      if (ampm === 'AM' && hr === 12) hr = 0;
      return String(hr).padStart(2, '0') + ':' + min + ':00';
    };
    const classTimeStr = parseClassTime(classTime);
    
    // Check if member already has a visit on this date NEAR the class time (within 1 hour)
    const classDateTime = new Date(classDate + 'T' + classTimeStr);
    const sameDayVisits = visits.filter(function(v) {
      return v.name === fullName && new Date(v.time).toDateString() === targetDateStr;
    });
    // Already on this class roster?
    const alreadyInClass = sameDayVisits.find(function(v) { return v.method === classMethod; });
    if (alreadyInClass) {
      showToast(mem.firstName + ' is already on the class roster.', 'warning', 3000);
      return false;
    }
    // Find the closest non-class visit within 1 hour of the class time
    var existingVisit = null;
    var closestDiff = Infinity;
    sameDayVisits.forEach(function(v) {
      if (v.method && v.method.startsWith('Class:')) return;
      var diff = Math.abs(new Date(v.time) - classDateTime);
      if (diff < 60 * 60 * 1000 && diff < closestDiff) {
        closestDiff = diff;
        existingVisit = v;
      }
    });
    
  if (existingVisit) {
      // They have a non-class visit within 1 hour of the class — relabel it
      try {
        const res = await logFetch('/api/update-visit-method', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ memberAirtableId: mem.airtableId, visitTime: existingVisit.time, visitCenter: existingVisit.center, newMethod: classMethod })
        });
        const result = await res.json();
        if (result.success) {
          setVisits(function(prev) { return prev.map(function(v) { return (v.name === fullName && v.time === existingVisit.time && v.center === existingVisit.center) ? Object.assign({}, v, { method: classMethod }) : v; }); });
          showToast(mem.firstName + ' added to class (existing visit updated).', 'success', 3000);
          return true;
        } else {
          showToast('Update failed: ' + (result.error || 'Unknown error'), 'error', 4500);
          return false;
        }
      } catch (err) {
        showToast('Network error.', 'error', 3000);
        return false;
      }
    } else {
    // No visit yet today — create a new one
      // Always use the class's scheduled time (not the current clock time)
      // so that late-logged check-ins still match the class's actual start time
      const visitISO = new Date(classDate + 'T' + classTimeStr).toISOString();
      try {
        const res = await logFetch('/api/visits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ airtableId: mem.airtableId, center: scanCenter, time: visitISO, method: classMethod })
        });
        const result = await res.json();
        if (result.success) {
          setVisits(function(prev) {
            var updated = [{ name: fullName, center: scanCenter, time: visitISO, type: mem.type, method: classMethod }].concat(prev);
            updated.sort(function(a, b) { return new Date(b.time) - new Date(a.time); });
            return updated;
          });
          setMembers(function(prev) { return prev.map(function(m) { return m.id === mem.id ? Object.assign({}, m, { visits: m.visits + 1 }) : m; }); });
          showToast(mem.firstName + ' added to class.', 'success', 3000);
          return true;
        } else {
          showToast('Check-in failed: ' + (result.error || 'Unknown error'), 'error', 4500);
          return false;
        }
      } catch (err) {
        showToast('Network error.', 'error', 3000);
        return false;
      }
    }
  };

var showToast = function(message, type, duration) { setToast({ message: message, type: type || 'success' }); setTimeout(function() { setToast(null); }, duration || 4000); };

 if (!isMounted) return <div className="min-h-screen bg-[#001f3f]" />;

  const a11yStyles = (
    <style>{`
      *:focus-visible {
        outline: 3px solid #dba51f !important;
        outline-offset: 2px !important;
        border-radius: 4px;
      }
      *:focus:not(:focus-visible) {
        outline: none;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `}</style>
  );
  if (view === 'landing') { return (<div className="min-h-screen bg-[#001f3f] flex items-center justify-center font-sans p-6 relative">{a11yStyles}<div className="text-center max-w-6xl w-full relative z-10"><img src={LOGO_URL} alt="Logo" className="h-40 mx-auto mb-16 opacity-100 drop-shadow-2xl" /><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"><button onClick={() => { setView('kiosk'); setViewingCenter(viewingCenter === 'both' ? 'anthony' : viewingCenter); setKioskInput(''); }} className="bg-white/10 border border-white/20 p-10 rounded-3xl text-white hover:bg-white/20 transition-all flex flex-col items-center gap-4 group"><Smartphone size={56} className="text-[#1080ad] group-hover:scale-110 transition-transform" /><span className="text-xl font-bold">Public Kiosk</span></button><button onClick={() => setView('member_login')} className="bg-white/10 border border-white/20 p-10 rounded-3xl text-white hover:bg-white/20 transition-all flex flex-col items-center gap-4 group"><UserCircle size={56} className="text-[#16a34a] group-hover:scale-110 transition-transform" /><span className="text-xl font-bold">Member Portal</span></button><button onClick={() => setView('corp_login')} className="bg-white/10 border border-white/20 p-10 rounded-3xl text-white hover:bg-white/20 transition-all flex flex-col items-center gap-4 group"><Briefcase size={56} className="text-[#8b5cf6] group-hover:scale-110 transition-transform" /><span className="text-xl font-bold">Corporate Portal</span></button><button onClick={() => setView('login')} className="bg-white/10 border border-white/20 p-10 rounded-3xl text-white hover:bg-white/20 transition-all flex flex-col items-center gap-4 group border-b-4 border-b-[#f59e0b]"><ShieldCheck size={56} className="text-[#f59e0b] group-hover:scale-110 transition-transform" /><span className="text-xl font-bold">Director Portal</span></button></div></div><button onClick={() => { var overlay = document.createElement('div'); overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,15,40,0.98);z-index:9999;display:flex;align-items:center;justify-content:center'; var box = document.createElement('div'); box.style.cssText = 'background:white;border-radius:24px;padding:48px;text-align:center;max-width:320px;width:90%'; box.innerHTML = '<p style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;margin-bottom:16px">Staff Auth Required</p><input type="password" maxlength="4" style="width:100%;padding:20px;font-size:32px;text-align:center;letter-spacing:0.3em;border:2px solid #e2e8f0;border-radius:12px;outline:none;font-weight:900" autofocus /><p style="font-size:11px;color:#cbd5e1;margin-top:12px">Enter 4-digit code</p>'; overlay.appendChild(box); document.body.appendChild(overlay); var inp = box.querySelector('input'); inp.addEventListener('input', function() { if (inp.value.length === 4) { if (inp.value === '2026') { document.body.removeChild(overlay); setView('secret_scanner'); setViewingCenter('both'); } else { inp.value = ''; inp.style.borderColor = '#ef4444'; setTimeout(function() { inp.style.borderColor = '#e2e8f0'; }, 500); } } }); overlay.addEventListener('click', function(e) { if (e.target === overlay) document.body.removeChild(overlay); }); }} className="absolute bottom-6 right-6 opacity-10 hover:opacity-50 transition-opacity p-4"><Lock size={20} className="text-white"/></button></div>); }

  if (view === 'login') { 
    return (
      <div className="min-h-screen bg-[#001f3f] flex items-center justify-center p-4 font-sans">{a11yStyles}
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 w-full max-w-md border-t-8 border-[#f59e0b]">
          <div className="flex justify-center mb-6"><ShieldCheck size={64} className="text-[#f59e0b]" /></div>
          <h2 className="text-4xl font-black text-center text-slate-900 mb-2 tracking-tight">Director Access</h2>
          <p className="text-slate-400 mb-10 text-center font-medium tracking-tight">Log in to manage your wellness center.</p>
          <input type="text" placeholder="Username" id="u_in" className="w-full p-5 bg-slate-100 rounded-2xl mb-4 outline-none border-2 border-transparent focus:border-[#f59e0b]/40 text-lg" onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
          <input type="password" placeholder="Password" id="p_in" className="w-full p-5 bg-slate-100 rounded-2xl mb-8 outline-none border-2 border-transparent focus:border-[#f59e0b]/40 text-lg" onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
          <button onClick={handleLogin} className="w-full bg-[#f59e0b] text-white p-5 rounded-2xl font-bold text-xl shadow-xl hover:bg-amber-600 transition-all">Sign In</button>
          <button onClick={() => setView('landing')} className="w-full mt-6 text-slate-400 font-bold hover:text-slate-600 transition-colors">Return to Home</button>
        </div>
      </div>
    ); 
  }

  if (view === 'member_login') {
    const searchResults = memberSearch.length >= 2 ? members.filter(m => (m.firstName + ' ' + m.lastName).toLowerCase().includes(memberSearch.toLowerCase()) || m.id.toLowerCase().includes(memberSearch.toLowerCase())).slice(0, 5) : [];
    return (
      <div className="min-h-screen bg-[#001f3f] flex items-center justify-center p-4 font-sans">{a11yStyles}
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 w-full max-w-md border-t-8 border-[#16a34a]">
          <div className="flex justify-center mb-6"><UserCircle size={64} className="text-[#16a34a]" /></div>
          <h2 className="text-4xl font-black text-center text-slate-900 mb-2 tracking-tight">Member Portal</h2>
          <p className="text-slate-400 mb-10 text-center font-medium tracking-tight">View your membership details.</p>
          {!memberPinStep ? (
            <div>
              <input type="text" placeholder="Search your name or Member ID" value={memberSearch} onChange={(e) => { setMemberSearch(e.target.value); setMemberLoginError(''); }} className="w-full p-5 bg-slate-100 rounded-2xl mb-2 outline-none border-2 border-transparent focus:border-[#16a34a]/40 text-lg" />
              {searchResults.length > 0 && (
                <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden mb-4">
                  {searchResults.map(m => (
                    <button key={m.id} onClick={() => { setMemberPinStep(m); setMemberPinInput(''); setMemberLoginError(''); }} className="w-full p-4 text-left border-b border-slate-100 last:border-0 hover:bg-[#16a34a]/5 flex justify-between items-center transition-all">
                      <div>
                        <span className="font-bold text-[#001f3f]">{m.firstName} {m.lastName}</span>
                        <span className="text-xs text-slate-400 ml-2">{m.id}</span>
                      </div>
                      <ChevronRight size={16} className="text-slate-300" />
                    </button>
                  ))}
                </div>
              )}
              {memberSearch.length >= 2 && searchResults.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-4">No members found.</p>
              )}
            </div>
          ) : (
            <div>
              <div className="bg-[#16a34a]/5 rounded-2xl p-4 mb-6 text-center">
                <p className="text-lg font-bold text-[#001f3f]">{memberPinStep.firstName} {memberPinStep.lastName}</p>
                <p className="text-xs text-slate-400">{memberPinStep.id}</p>
              </div>
              <input type="password" placeholder="Enter your 4-digit PIN" maxLength={4} value={memberPinInput} onChange={(e) => {
                const val = e.target.value;
                setMemberPinInput(val);
                setMemberLoginError('');
               if (val.length === 4) {
                  if (memberPinStep.inactive) {
                    setMemberLoginError('Your membership is currently inactive. Please contact the front desk.');
                    setMemberPinInput('');
                  } else if (val === memberPinStep.password) {
                    setActiveMember(memberPinStep);
                    setView('member_portal');
                    setMemberPinInput('');
                    setMemberSearch('');
                    setMemberPinStep(null);
                  } else {
                    setMemberLoginError('Incorrect PIN. Please try again.');
                    setMemberPinInput('');
                  }
                }
              }} className="w-full p-5 bg-slate-100 rounded-2xl mb-4 outline-none border-2 border-transparent focus:border-[#16a34a]/40 text-lg text-center tracking-[0.3em]" autoFocus />
              {memberLoginError && <p className="text-red-500 text-sm text-center mb-4 font-bold">{memberLoginError}</p>}
              <button onClick={() => { setMemberPinStep(null); setMemberPinInput(''); setMemberLoginError(''); }} className="w-full text-slate-400 text-sm font-bold hover:text-slate-600 transition-colors">Back to Search</button>
            </div>
          )}
          <button onClick={() => { setView('landing'); setMemberSearch(''); setMemberPinStep(null); setMemberPinInput(''); setMemberLoginError(''); }} className="w-full mt-6 text-slate-400 font-bold hover:text-slate-600 transition-colors">Return to Home</button>
        </div>
      </div>
    );
  }

 if (view === 'member_portal' && activeMember) {
    const memberVisits = visits.filter(v => v.name === (activeMember.firstName + ' ' + activeMember.lastName));
    const recentVisits = memberVisits.slice(0, 10);
    const light = getStoplight(activeMember);
    const statusColor = light === 'green' ? '#16a34a' : light === 'yellow' ? '#f59e0b' : '#ef4444';
    const statusLabel = light === 'green' ? 'Good Standing' : light === 'yellow' ? 'Payment Due Soon' : 'Please See Front Desk';
    const currentMember = members.find(m => m.id === activeMember.id) || activeMember;
    return (
      <div className="min-h-screen bg-[#f0f2f5] font-sans">
        {a11yStyles}
        <div className="bg-[#001f3f] text-white px-8 py-6 flex justify-between items-center">
         <div className="flex items-center gap-4">
            <img src={LOGO_URL} alt="Logo" className="h-8 opacity-90" />
            <MemberPhoto src={currentMember.photoUrl} name={currentMember.firstName} size={36} className="border-2 border-white/20" />
            <div>
              <p className="font-bold text-lg leading-none">{currentMember.firstName} {currentMember.lastName}</p>
              <p className="text-white/50 text-xs">{currentMember.id}</p>
            </div>
          </div>
          <button onClick={() => { setActiveMember(null); setView('landing'); }} className="flex items-center gap-2 text-white/50 hover:text-white text-sm font-bold transition-colors"><LogOut size={16} /> Sign Out</button>
        </div>
        <div className="max-w-4xl mx-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200" style={{ borderLeft: '6px solid ' + statusColor }}>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Account Status</p>
              <p className="text-2xl font-black" style={{ color: statusColor }}>{statusLabel}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200" style={{ borderLeft: '6px solid #1080ad' }}>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Visits</p>
              <p className="text-4xl font-black text-[#1080ad]">{currentMember.visits}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200" style={{ borderLeft: '6px solid #8b5cf6' }}>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Membership</p>
              <p className="text-xl font-black text-[#001f3f]">{currentMember.type}</p>
              <p className="text-xs text-slate-400 mt-1">{currentMember.billingMethod || 'Month-to-Month'}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-[#001f3f] mb-6">My Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-slate-50 pb-3"><span className="text-sm text-slate-400 font-bold">Member ID</span><span className="text-sm font-bold text-[#001f3f]">{currentMember.id}</span></div>
                <div className="flex justify-between border-b border-slate-50 pb-3"><span className="text-sm text-slate-400 font-bold">Home Center</span><span className="text-sm font-bold text-[#001f3f]">{currentMember.center}</span></div>
                <div className="flex justify-between border-b border-slate-50 pb-3"><span className="text-sm text-slate-400 font-bold">Email</span><span className="text-sm font-bold text-[#001f3f]">{currentMember.email || 'Not on file'}</span></div>
                <div className="flex justify-between border-b border-slate-50 pb-3"><span className="text-sm text-slate-400 font-bold">Phone</span><span className="text-sm font-bold text-[#001f3f]">{currentMember.phone || 'Not on file'}</span></div>
                {currentMember.nextPayment && <div className="flex justify-between border-b border-slate-50 pb-3"><span className="text-sm text-slate-400 font-bold">Next Payment</span><span className="text-sm font-bold" style={{ color: statusColor }}>{new Date(currentMember.nextPayment + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span></div>}
                {currentMember.sponsorName && <div className="flex justify-between border-b border-slate-50 pb-3"><span className="text-sm text-slate-400 font-bold">Corporate Sponsor</span><span className="text-sm font-bold text-[#001f3f]">{currentMember.sponsorName}</span></div>}
                {currentMember.startDate && <div className="flex justify-between pb-3"><span className="text-sm text-slate-400 font-bold">Member Since</span><span className="text-sm font-bold text-[#001f3f]">{new Date(currentMember.startDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span></div>}
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
             <div className="flex flex-col items-center">
  <div className="relative mb-4">
    {/* Member Photo with Camera Overlay */}
    <MemberPhoto src={currentMember.photoUrl} name={currentMember.firstName} size={110} className="border-4 border-white shadow-xl" />
    
    <label className="absolute bottom-0 right-0 bg-[#1080ad] text-white p-2.5 rounded-full cursor-pointer shadow-lg hover:scale-110 active:scale-95 transition-all border-2 border-white">
      <input 
        type="file" 
        accept="image/*" 
        capture="user" 
        className="hidden" 
        onChange={(e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => handleSelfieUpload(ev.target.result, currentMember.airtableId);
          reader.readAsDataURL(file);
        }} 
      />
      <Camera size={18} />
    </label>
  </div>
  
  <p className="text-[10px] font-black text-[#1080ad] uppercase tracking-widest mb-6">Tap Camera to Update Photo</p>
  
  <QRCode data={currentMember.id} size={180} />
  <p className="mt-4 text-xs text-slate-400 font-bold">Scan at the kiosk for quick check-in</p>
</div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-[#001f3f] mb-6">Recent Visits</h3>
            {recentVisits.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">No visits recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {recentVisits.map((v, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-slate-50 pb-3 last:border-0">
                    <div className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-[#16a34a]" />
                      <span className="text-sm font-bold text-[#001f3f]">{v.center}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-bold">{new Date(v.time).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {new Date(v.time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* --- PUBLIC KIOSK VIEW --- */
  if (view === 'kiosk') {
    const kioskMemberMatches = kioskInput.length >= 2 ? members.filter(m => !m.inactive && ((m.firstName + ' ' + m.lastName).toLowerCase().includes(kioskInput.toLowerCase()) || m.id.toLowerCase().includes(kioskInput.toLowerCase()))).slice(0, 8) : [];
    const kioskVisitorMatches = kioskInput.length >= 2 ? visitors.filter(v => { const today = new Date(); const exp = new Date(v.expirationDate + 'T23:59:59'); const hasPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0; return (exp >= today || hasPasses) && !v.convertedToMember && v.orientationComplete && v.passActivated && (v.firstName + ' ' + v.lastName).toLowerCase().includes(kioskInput.toLowerCase()); }).slice(0, 2) : [];
    const allKioskMatches = [...kioskMemberMatches.map(m => ({...m, _type: 'member'})), ...kioskVisitorMatches.map(v => ({...v, _type: 'visitor'}))];
    const isHarper = viewingCenter === 'harper';
    const centerColor = isHarper ? '#dd6d22' : '#1080ad';
    const centerColorLight = isHarper ? '#f59e0b' : '#1080ad';
    const centerName = isHarper ? 'Harper' : 'Anthony';
    const centerAddress = isHarper ? '615 W 12th St, Harper, KS 67058' : '309 W Main St, Anthony, KS 67003';
    
    return (
      <div className="fixed inset-0 bg-[#001f3f] z-[100] flex flex-col font-sans overflow-hidden text-slate-900">
        {a11yStyles}
        <style>{`
          @keyframes scan { 0% { top: 0%; opacity: 0.3; } 50% { opacity: 1; } 100% { top: 100%; opacity: 0.3; } }
          .animate-scan {
            position: absolute;
            left: 0;
            width: 100%;
            height: 6px;
            background: linear-gradient(to bottom, transparent, #1080ad, transparent);
            box-shadow: 0 0 20px #1080ad;
            animation: scan 2.5s ease-in-out infinite;
            z-index: 50;
          }
        `}</style>

        {viewingCenter === 'both' ? (
          /* CENTER SELECTION SPLASH */
          <div className="flex-1 flex flex-col">
            <div className="h-16 flex items-center justify-between px-8 shrink-0">
              <img src={LOGO_URL} alt="Logo" className="h-6 opacity-50" />
              <button onClick={function() { var pw = ''; var done = false; var overlay = document.createElement('div'); overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,15,40,0.98);z-index:9999;display:flex;align-items:center;justify-content:center'; var box = document.createElement('div'); box.style.cssText = 'background:white;border-radius:24px;padding:48px;text-align:center;max-width:320px;width:90%'; box.innerHTML = '<p style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;margin-bottom:16px">Staff Auth Required</p><input type="password" maxlength="4" style="width:100%;padding:20px;font-size:32px;text-align:center;letter-spacing:0.3em;border:2px solid #e2e8f0;border-radius:12px;outline:none;font-weight:900" autofocus /><p style="font-size:11px;color:#cbd5e1;margin-top:12px">Enter 4-digit code</p>'; overlay.appendChild(box); document.body.appendChild(overlay); var inp = box.querySelector('input'); inp.addEventListener('input', function() { if (inp.value.length === 4) { if (inp.value === '2026') { document.body.removeChild(overlay); setView('landing'); } else { inp.value = ''; inp.style.borderColor = '#ef4444'; setTimeout(function() { inp.style.borderColor = '#e2e8f0'; }, 500); } } }); overlay.addEventListener('click', function(e) { if (e.target === overlay) document.body.removeChild(overlay); }); }} className="text-white/15 hover:text-white/60 p-2 transition-all"><X size={22} /></button>
            </div>
            <div className="flex-1 flex flex-col md:flex-row p-6 pt-2 gap-6">
              <button onClick={() => setViewingCenter('harper')} className="flex-1 group relative overflow-hidden rounded-[2.5rem] transition-all duration-500 hover:scale-[1.005]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b] to-[#dd6d22] opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 p-16 flex flex-col items-center justify-center h-full text-white text-center">
                  <h2 className="text-7xl font-black tracking-tighter leading-tight text-white">HARPER</h2>
                  <p className="text-2xl font-light tracking-[0.25em] uppercase opacity-95 mt-2">Wellness Center</p>
                  <div className="mt-14 px-12 py-5 bg-white text-[#dd6d22] rounded-full font-black text-xl tracking-wide">TOUCH TO START</div>
                </div>
              </button>
              <button onClick={() => setViewingCenter('anthony')} className="flex-1 group relative overflow-hidden rounded-[2.5rem] transition-all duration-500 hover:scale-[1.005]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1080ad] to-[#003d6b] opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 p-16 flex flex-col items-center justify-center h-full text-white text-center">
                  <h2 className="text-7xl font-black tracking-tighter leading-tight text-white">ANTHONY</h2>
                  <p className="text-2xl font-light tracking-[0.25em] uppercase opacity-95 mt-2">Wellness Center</p>
                  <div className="mt-14 px-12 py-5 bg-white text-[#003d6b] rounded-full font-black text-xl tracking-wide">TOUCH TO START</div>
                </div>
              </button>
            </div>
          </div>
        ) : (
          /* CHECK-IN SCREEN */
          <div className="flex-1 flex flex-col bg-[#faf8f4]">

            {/* HEADER */}
            <div className="flex items-center justify-between px-8 py-3 shrink-0" style={{ background: 'linear-gradient(180deg, #0a3158, #001f3f)', borderBottom: '5px solid #dba51f' }}>
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-full border-[3px] border-[#dba51f] flex items-center justify-center shrink-0 overflow-hidden">
                  <img src={LOGO_URL} alt="" className="h-[72px] w-[72px] object-contain" />
                </div>
                <div>
                  <h1 className="text-4xl font-black text-white tracking-tight leading-none">{centerName}</h1>
                  <p className="text-white text-lg font-bold uppercase tracking-[0.12em] mt-1">{kioskLang === 'es' ? 'Centro de Bienestar' : 'Wellness Center'}</p>
                </div>
              </div>
              <button onClick={() => setKioskLang(kioskLang === 'es' ? 'en' : 'es')} className="shrink-0 bg-white/10 border-2 border-white/40 text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-[#001f3f] transition-all flex items-center gap-3">&#127760; {kioskLang === 'es' ? 'English' : 'Español'}</button>
            </div>

            {/* BODY */}
            <div className="flex-1 min-h-0 flex flex-col items-center justify-center px-8 py-4 relative">
              <h2 className="text-5xl font-black text-[#001f3f] tracking-tight">{kioskLang === 'es' ? 'Regístrese' : 'Check In'}</h2>
              <p className="text-xl text-slate-700 mt-2 mb-5">{kioskLang === 'es' ? "¡Bienvenido! Nos alegra tenerle aquí." : "Welcome! We're glad you're here."}</p>

              {/* SCAN CARD - primary */}
              <button onClick={() => setIsScanning(true)} className="w-full max-w-2xl bg-white rounded-[2rem] px-8 py-6 flex flex-col items-center gap-3 shadow-xl border border-slate-100 hover:border-[#1080ad] transition-all">
                <div className="w-28 h-28 rounded-full bg-[#eaf2fb] flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white border-4 border-[#cfe2f5] flex items-center justify-center">
                    <KeyRound size={42} className="text-[#001f3f]" />
                  </div>
                </div>
                <div className="text-4xl font-black text-[#001f3f] tracking-tight text-center">{kioskLang === 'es' ? 'Escanea tu llavero' : 'Scan your key fob'}</div>
                <div className="text-xl text-slate-700 text-center leading-snug">{kioskLang === 'es' ? 'Toca y acerca tu llavero a la cámara' : 'Tap, then hold your key fob near the camera'}</div>
              </button>

              {/* OR divider */}
              <div className="flex items-center gap-5 w-full max-w-2xl my-4">
                <div className="h-px flex-1 bg-slate-300"></div>
                <span className="text-lg font-bold text-slate-600">{kioskLang === 'es' ? 'O' : 'OR'}</span>
                <div className="h-px flex-1 bg-slate-300"></div>
              </div>

              {/* SEARCH BY NAME - secondary */}
              <div className="flex items-center gap-3 mb-1">
                <UserCircle size={30} className="text-[#001f3f]" />
                <span className="text-2xl font-black text-[#001f3f] tracking-tight">{kioskLang === 'es' ? 'Buscar por Nombre' : 'Search by Name'}</span>
              </div>
              <p className="text-lg text-slate-700 mb-3">{kioskLang === 'es' ? "¿No tiene su llavero?" : "Don't have your key fob?"}</p>

              <div className="w-full max-w-2xl relative">
                <div className="bg-white border-2 border-slate-300 rounded-full px-7 py-4 flex items-center gap-3 focus-within:border-[#1080ad] transition-colors">
                  <Search size={24} className="text-slate-600 shrink-0" />
                  <input className="w-full bg-transparent text-xl font-bold outline-none text-[#001f3f] placeholder-slate-300" placeholder={kioskLang === 'es' ? 'Escriba su nombre...' : 'Type your name...'} value={kioskInput} onChange={(e) => setKioskInput(e.target.value)} />
                </div>
               {allKioskMatches.length > 0 && (
                  <div className="absolute bottom-full mb-3 left-0 right-0 bg-white border-2 border-[#1080ad] shadow-2xl rounded-2xl z-50 max-h-[40vh] overflow-y-auto overscroll-contain">
                    {allKioskMatches.map((m, idx) => (
                      <button key={m._type + '-' + (m.airtableId || m.id || idx)} onClick={() => { setPinModal({...m, _kioskType: m._type}); setKioskInput(''); }} className="w-full px-7 py-5 text-left border-b-2 border-slate-100 last:border-0 hover:bg-blue-50 active:bg-blue-100 flex justify-between items-center group transition-colors">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-black text-[#001f3f] group-hover:text-[#1080ad] transition-colors">{m.firstName} {m.lastName}</span>
                          {m._type === 'visitor' && <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-[10px] font-black uppercase tracking-wider">{kioskLang === 'es' ? 'Visitante' : 'Visitor'}</span>}
                        </div>
                        <div className="bg-[#1080ad] text-white px-5 py-2 rounded-xl text-sm font-bold shadow-sm shrink-0">{kioskLang === 'es' ? 'Elegir' : 'Select'}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* All kiosk messages are full-screen overlays so they never push the layout */}
              {kioskMessage.text && (
                <div onClick={() => setKioskMessage({ text: '', type: '', subtext: '' })} className={`fixed inset-0 z-[100] flex flex-col items-center justify-center text-white cursor-pointer p-10 ${kioskMessage.type === 'success' ? 'bg-gradient-to-br from-green-500 to-green-700' : kioskMessage.type === 'warning' ? 'bg-gradient-to-br from-amber-500 to-amber-600' : 'bg-gradient-to-br from-red-500 to-red-700'}`}>
                  {kioskMessage.photoUrl && <MemberPhoto src={kioskMessage.photoUrl} name="" size={200} className="border-8 border-white/80 shadow-2xl mb-8" />}
                  <div className={`font-black text-center leading-tight ${kioskMessage.type === 'success' ? 'text-8xl' : 'text-6xl'}`}>{tKiosk(kioskMessage.text)}</div>
                  {kioskMessage.subtext && <div className="text-3xl font-bold mt-8 opacity-90 text-center max-w-4xl leading-snug">{tKiosk(kioskMessage.subtext)}</div>}
                  {kioskMessage.cooldownBlocked && (<button onClick={(e) => { e.stopPropagation(); processCheckIn(kioskMessage.memberId, 'Repeat Visit (Same Day)', true); }} className="mt-12 bg-white text-amber-700 px-16 py-8 rounded-3xl text-5xl font-black shadow-2xl hover:bg-amber-50 transition-colors border-4 border-white">{tKiosk('Yes, Check Me In')}</button>)}
                  <div className={(kioskMessage.cooldownBlocked ? "mt-8 text-2xl" : "mt-12 text-xl") + " font-bold uppercase tracking-widest opacity-95"}>{kioskMessage.cooldownBlocked ? tKiosk('Or tap anywhere to cancel') : tKiosk('Tap to continue')}</div>
                </div>
              )}
            </div>

            {/* FOOTER */}
            <div className="border-t border-slate-200 px-8 py-2 flex justify-end items-center shrink-0">
              <button onClick={function() { var overlay = document.createElement('div'); overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,15,40,0.98);z-index:9999;display:flex;align-items:center;justify-content:center'; var box = document.createElement('div'); box.style.cssText = 'background:white;border-radius:24px;padding:48px;text-align:center;max-width:320px;width:90%'; box.innerHTML = '<p style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;margin-bottom:16px">Staff Auth Required</p><input type="password" maxlength="4" style="width:100%;padding:20px;font-size:32px;text-align:center;letter-spacing:0.3em;border:2px solid #e2e8f0;border-radius:12px;outline:none;font-weight:900" autofocus /><p style="font-size:11px;color:#cbd5e1;margin-top:12px">Enter 4-digit code</p>'; overlay.appendChild(box); document.body.appendChild(overlay); var inp = box.querySelector('input'); inp.addEventListener('input', function() { if (inp.value.length === 4) { if (inp.value === '2026') { document.body.removeChild(overlay); setKioskStaffMenu(true); } else { inp.value = ''; inp.style.borderColor = '#ef4444'; setTimeout(function() { inp.style.borderColor = '#e2e8f0'; }, 500); } } }); overlay.addEventListener('click', function(e) { if (e.target === overlay) document.body.removeChild(overlay); }); }} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-all text-sm">
                <Lock size={14} /> <span className="font-bold tracking-widest uppercase">Staff</span>
              </button>
            </div>

          </div>
        )}

        {/* STAFF MENU OVERLAY */}
        {kioskStaffMenu && (
          <div className="fixed inset-0 bg-[#001f3f]/95 backdrop-blur-xl z-[250] flex items-center justify-center p-6">
            <div className="bg-white rounded-[2.5rem] p-12 w-full max-w-sm text-center shadow-2xl">
              <ShieldCheck size={40} className="text-[#dba51f] mx-auto mb-4" />
              <h3 className="text-2xl font-black text-[#001f3f] mb-2">Staff Menu</h3>
              <p className="text-sm text-slate-600 mb-8">What would you like to do?</p>
              <div className="space-y-3">
                <button onClick={() => { setKioskStaffMenu(false); setViewingCenter('both'); }} className="w-full bg-[#1080ad] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#0d6d94] transition-colors">Switch Center</button>
                <button onClick={() => { setKioskStaffMenu(false); setView('landing'); setViewingCenter('both'); }} className="w-full bg-[#001f3f] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#002d5a] transition-colors">Main Menu</button>
                <button onClick={() => setKioskStaffMenu(false)} className="w-full text-slate-600 py-3 font-bold hover:text-slate-900 transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        )}

 {/* SCANNER OVERLAY */}
        {isScanning && (
          <div className="fixed inset-0 bg-[#001226]/95 backdrop-blur-2xl z-[200] flex flex-col items-center justify-center p-6">
            <style>{`
              #reader__dashboard_section_csr a, #reader a, #reader__filescan_input, #reader button, #reader span { color: #1080ad !important; font-weight: 700 !important; font-size: 16px !important; text-decoration: underline !important; }
              #reader__dashboard_section_csr { background: rgba(16, 128, 173, 0.1) !important; padding: 20px !important; border-radius: 16px !important; }
              #reader__camera_selection { background: rgba(255,255,255,0.95) !important; color: #001f3f !important; font-weight: 700 !important; padding: 8px !important; border-radius: 8px !important; border: 2px solid #1080ad !important; }
              #reader * { color: #fff; }
            `}</style>
            <button onClick={() => setIsScanning(false)} className="absolute top-10 right-10 text-white/20 hover:text-white"><X size={60} /></button>
            <div className="mb-12 text-center">
              <h2 className="text-white text-4xl font-black mb-4 tracking-[0.2em] uppercase">{kioskLang === 'es' ? 'Escáner QR' : 'Badge Scanner'}</h2>
              <p className="text-[#1080ad] font-bold tracking-widest animate-pulse uppercase text-3xl">{kioskLang === 'es' ? 'Alinee el código QR' : 'Align QR Code within the markers'}</p>
            </div>
            <div className="relative w-full max-w-xl aspect-square bg-black/40 rounded-[5rem] overflow-hidden border-2 border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
               <div id="reader" className="w-full h-full scale-110"></div>
               <div className="animate-scan"></div>
            </div>
            <button onClick={() => setIsScanning(false)} className="mt-16 text-white/40 font-black text-xl uppercase tracking-[0.3em]">{kioskLang === 'es' ? 'Cancelar Escaneo' : 'Cancel Scan'}</button>
          </div>
        )}

        {/* PIN VERIFICATION */}
        {pinModal && (
          <div className="fixed inset-0 bg-[#001f3f]/98 backdrop-blur-3xl z-[300] flex items-center justify-center p-6">
            <div className={`bg-white rounded-[3rem] p-14 w-full max-w-xl text-center shadow-2xl border-t-[8px] ${pinModal._kioskType === 'visitor' ? 'border-[#8b5cf6]' : 'border-[#1080ad]'}`}>
              <h2 className="text-4xl font-black text-slate-900 mb-10 tracking-tight uppercase">Verify PIN</h2>
              <p className="text-2xl font-bold text-slate-600 mb-2 uppercase tracking-widest">Hello, {pinModal.firstName}!</p>
              {pinModal._kioskType === 'visitor' && <p className="text-sm font-black text-purple-500 mb-8 uppercase tracking-widest">Visitor Pass</p>}
              {pinModal._kioskType !== 'visitor' && <div className="mb-8"></div>}
              <input type="password" maxLength={4} autoFocus className={`w-full p-7 bg-slate-50 rounded-2xl text-center text-7xl tracking-[0.4em] font-black mb-10 outline-none border-4 border-slate-100 text-slate-900 ${pinModal._kioskType === 'visitor' ? 'focus:border-[#8b5cf6]' : 'focus:border-[#1080ad]'}`}
                onChange={(e) => {
                  if (e.target.value.length === 4) {
                    const enteredPin = e.target.value;
                    if (pinModal._kioskType === 'visitor') {
                      if (enteredPin === pinModal.pin) {
                        processVisitorCheckIn(pinModal);
                        setPinModal(null);
                      } else { alert("Incorrect PIN"); e.target.value = ''; }
                    } else {
                      if (enteredPin === pinModal.password) { processCheckIn(pinModal.id, "Kiosk Search"); setPinModal(null); }
                      else { alert("Incorrect PIN"); e.target.value = ''; }
                    }
                  }
                }} 
              />
              <button onClick={() => setPinModal(null)} className="text-slate-600 font-black text-lg uppercase tracking-widest">Cancel</button>
            </div>
          </div>
        )}
        <div className="h-8 bg-black/20 flex items-center justify-center shrink-0"><span className="text-[8px] text-white/15 font-bold tracking-[0.3em] uppercase">{centerName || 'Wellness'} Center Terminal</span></div>
      </div>
    );
  }

  if (view === 'corp_login') { return (<div className="min-h-screen bg-[#001f3f] flex items-center justify-center p-4 font-sans">{a11yStyles}<div className="bg-white rounded-[3rem] shadow-2xl p-12 w-full max-w-md border-t-8 border-[#8b5cf6]"><div className="flex justify-center mb-6"><Briefcase size={64} className="text-[#8b5cf6]" /></div><h2 className="text-4xl font-black text-center text-slate-900 mb-2 tracking-tight">Partner Login</h2><p className="text-slate-600 mb-10 text-center font-medium tracking-tight">Access your employee wellness roster.</p><input type="text" placeholder="Company Username" id="c_in" className="w-full p-5 bg-slate-100 rounded-2xl mb-4 outline-none border-2 border-transparent focus:border-purple-500/20 text-lg" onKeyDown={(e) => e.key === 'Enter' && handleCorpLogin()} /><input type="password" placeholder="Access PIN" id="c_pin" className="w-full p-5 bg-slate-100 rounded-2xl mb-8 outline-none border-2 border-transparent focus:border-purple-500/20 text-lg" onKeyDown={(e) => e.key === 'Enter' && handleCorpLogin()} /><button onClick={handleCorpLogin} className="w-full bg-[#8b5cf6] text-white p-5 rounded-2xl font-bold text-xl shadow-xl hover:bg-purple-700 transition-all">Sign In</button><button onClick={() => setView('landing')} className="w-full mt-6 text-slate-600 font-bold hover:text-slate-900 transition-colors">Return to Home</button></div></div>); }

  if (view === 'corp_portal' && activeCorp) { const corpMembers = members.filter(m => m.sponsorName.toLowerCase() === activeCorp.companyName.toLowerCase()); const totalCorpVisits = corpMembers.reduce((sum, m) => sum + m.visits, 0); const singlePlans = corpMembers.filter(m => m.type.includes('SINGLE')).length; const familyPlans = corpMembers.filter(m => m.type.includes('FAMILY')).length; return (<div className="min-h-screen bg-[#f0f2f5] font-sans print:bg-white"><nav className="bg-[#001f3f] text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-10 print:hidden"><div className="flex items-center gap-3"><img src={LOGO_URL} alt="Logo" className="h-6" /><span className="font-bold tracking-tight border-l border-white/20 pl-3">Corporate Partner Portal</span></div><button onClick={handleLogout} className="bg-red-500/20 text-red-100 hover:bg-red-500 hover:text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-bold transition-all"><LogOut size={16}/> Logout</button></nav><main className="max-w-5xl mx-auto p-8 space-y-8 mt-4 print:p-0 print:m-0 print:max-w-none print:mt-0"><div className="flex justify-between items-end print:hidden"><div><h1 className="text-4xl font-black text-[#001f3f] tracking-tight mb-1">{activeCorp.companyName} Wellness Roster</h1><p className="text-slate-700 font-medium">Review your enrolled employees and gym utilization.</p></div><button onClick={() => window.print()} className="bg-white border border-slate-200 text-[#001f3f] px-6 py-3 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all"><Printer size={16} /> Print Roster</button></div><div className="hidden print:block mb-6 border-b-4 border-[#001f3f] pb-6 text-center"><img src={LOGO_URL} alt="Logo" className="h-12 mx-auto mb-4 invert grayscale" /><h1 className="text-3xl font-black text-[#001f3f] tracking-tight">{activeCorp.companyName} Wellness Roster</h1><p className="text-slate-700 font-bold uppercase tracking-widest mt-2">{currentDateString}</p></div><div className="grid grid-cols-1 md:grid-cols-4 gap-6 print:grid-cols-4 print:gap-4"><ProStatCard value={corpMembers.length} label="Total Enrolled" color="#001f3f" /><ProStatCard value={totalCorpVisits} label="Total Visits" color="#1080ad" /><ProStatCard value={singlePlans} label="Individual Plans" color="#16a34a" /><ProStatCard value={familyPlans} label="Family Plans" color="#f59e0b" /></div><div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden print:border-slate-300 print:shadow-none print:rounded-none"><div className="p-6 border-b border-slate-100 bg-slate-50 print:bg-white print:p-4"><h3 className="text-lg font-bold text-[#001f3f]">Employee Directory</h3></div><table className="w-full text-left border-collapse print:text-sm"><thead className="bg-white text-[11px] font-black text-slate-600 uppercase tracking-widest border-b border-slate-100 print:border-b-2 print:border-slate-800"><tr><th className="px-8 py-4 print:py-2">Employee Name</th><th className="px-8 py-4 print:py-2">Member ID</th><th className="px-8 py-4 print:py-2">Plan Type</th><th className="px-8 py-4 print:py-2 text-right">Lifetime Visits</th></tr></thead><tbody className="text-sm">{corpMembers.length === 0 ? (<tr><td colSpan="4" className="text-center py-12 text-slate-600 font-medium italic">No employees currently enrolled.</td></tr>) : (corpMembers.map(m => (<tr key={m.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors print:border-slate-200"><td className="px-8 py-5 print:py-2 font-bold text-slate-800">{m.firstName} {m.lastName}</td><td className="px-8 py-5 print:py-2 font-mono text-slate-600">{m.id}</td><td className="px-8 py-5 print:py-2"><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 print:bg-transparent print:px-0 print:text-black text-[10px] font-black tracking-tight">{m.type}</span></td><td className="px-8 py-5 print:py-2 text-right font-black text-[#1080ad] print:text-black text-lg print:text-base">{m.visits}</td></tr>)))}</tbody></table></div></main></div>); }

// MAIN DIRECTOR DASHBOARD
  return (
    <div className="flex min-h-screen bg-[#f0f2f5] font-sans text-slate-800">
      {a11yStyles}
      <aside className="w-64 bg-[#001f3f] text-white flex flex-col min-h-screen relative z-10 print:hidden">
        <div className="p-8 border-b border-white/10 flex justify-center"><img src={LOGO_URL} alt="Logo" className="h-10 opacity-90 drop-shadow-md" /></div>
        <div className="p-6"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-lg bg-[#f59e0b] flex items-center justify-center font-bold text-lg text-[#001f3f]">{user?.name.charAt(0)}</div><div><p className="text-sm font-bold leading-none">{user?.name}</p><p className="text-[11px] text-white/50">{user?.role === 'business' ? 'Business Office' : `@${user?.username}`}</p></div></div><button onClick={handleLogout} className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors"><LogOut size={14} /> Sign Out</button></div>
        <div className="px-4 mb-8"><p className="px-2 text-[10px] font-bold text-white/30 uppercase tracking-widest mb-3">Viewing</p><div className="space-y-1">{[{k:'both',c:'#ffffff'},{k:'harper',c:'#f59e0b'},{k:'anthony',c:'#1080ad'}].map(item => (<button key={item.k} onClick={() => { setViewingCenter(item.k); localStorage.setItem('wellnessCenter', item.k); }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${viewingCenter === item.k ? 'bg-white/20 font-bold' : 'text-white/60 hover:bg-white/5'}`}><span className="w-1.5 h-6 rounded-full" style={{ backgroundColor: item.c }} />{item.k === 'both' ? 'Both Centers' : `${item.k.charAt(0).toUpperCase() + item.k.slice(1)}`}</button>))}</div></div>
        <nav className="flex-1 px-4 space-y-1">{[{id:'dashboard',label:'Dashboard',icon:<LayoutDashboard size={18}/>},{id:'members',label:'Members',icon:<Users size={18}/>},{id:'classes',label:'Classes',icon:<Calendar size={18}/>},{id:'badge',label:'Staff Check-In',icon:<QrCode size={18}/>},{id:'notif',label:'Notifications',icon:<Bell size={18}/>},{id:'visitors',label:'Visitors',icon:<Eye size={18}/>},{id:'corporate',label:'Corporate',icon:<Briefcase size={18}/>},{id:'comped',label:'PHC / HCHF',icon:<ShieldCheck size={18}/>},{id:'payments',label:'Payments',icon:<CreditCard size={18}/>},{id:'cardqueue',label:'Card Queue',icon:<QrCode size={18}/>,adminOnly:true},{id:'mycards',label:'My Card Requests',icon:<QrCode size={18}/>,directorOnly:true},{id:'reports',label:'Reports',icon:<FileText size={18}/>},{id:'changelog',label:'Change Log',icon:<FileText size={18}/>},{id:'help',label:'Help & Training',icon:<HelpCircle size={18}/>}].filter(item => { if (user?.role === 'business') return ['reports', 'corporate', 'comped'].includes(item.id); if (item.adminOnly) return user?.role === 'admin'; if (item.directorOnly) return user?.role !== 'admin'; return true; }).map(item => { const pendingCardCount = cardQueue.filter(c => c.status === 'Pending').length; return (<button key={item.id} onClick={() => { setActiveTab(item.id); setKioskInput(''); setHelpSearch(''); if (item.id === 'changelog') loadChangeLog(); if (item.id === 'corporate') { loadCorpCharges().then(cs => generateThisMonth(cs)); } }} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${activeTab === item.id ? 'bg-[#1080ad] text-white font-bold' : 'text-white/60 hover:bg-white/5'}`}>{item.icon} {item.label}{item.id === 'notif' && stats.overdue > 0 && <span className="ml-auto w-5 h-5 rounded-full bg-red-500 text-[10px] flex items-center justify-center font-bold tracking-tight">{stats.overdue}</span>}{item.id === 'cardqueue' && pendingCardCount > 0 && <span className="ml-auto w-5 h-5 rounded-full bg-[#dba51f] text-[10px] flex items-center justify-center font-bold tracking-tight">{pendingCardCount}</span>}{item.id === 'mycards' && (function() { var n = cardQueue.filter(function(c) { if (c.status !== 'Pending') return false; if (c.requestedBy && user?.name && c.requestedBy === user.name) return true; var mm = members.find(function(x) { return x.airtableId === c.memberRecId; }); if (!mm || !mm.center || !user?.center) return false; if (user.center === 'both') return true; return mm.center.toLowerCase().includes(user.center.toLowerCase()); }).length; return n > 0 ? <span className="ml-auto w-5 h-5 rounded-full bg-[#dba51f] text-[10px] flex items-center justify-center font-bold tracking-tight">{n}</span> : null; })()}</button>); })}</nav>
      </aside>

      <main className="flex-1 p-10 h-screen overflow-y-auto relative print:m-0 print:p-0 print:h-auto print:overflow-visible">
        <div className="mb-6 print:hidden">{['members', 'payments', 'visitors', 'corporate', 'comped', 'badge'].indexOf(activeTab) === -1 && <h2 className="text-3xl font-bold text-[#001f3f] capitalize tracking-tight">{activeTab === 'notif' ? 'Notifications' : activeTab === 'help' ? '' : activeTab}</h2>}{activeTab !== 'help' && <p className="text-sm text-slate-400 font-medium">{viewingCenter === 'both' ? 'All Centers' : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1) + ' Center'} · {currentDateString}</p>}</div>

        {activeTab === 'dashboard' && (() => {
          const today = new Date(); const todayStr = today.toDateString(); const weekFromNow = new Date(today.getTime() + 7*24*60*60*1000);
          const dueTodayMembers = scopedMembers.filter(m => m.nextPayment && new Date(m.nextPayment).toDateString() === todayStr);
          const overdueMembers = scopedMembers.filter(m => m.status === 'OVERDUE');
          const orientationMembers = scopedMembers.filter(function(m) { if (!m.needsOrientation) return false; if (viewingCenter === 'anthony') return !m.orientationAnthony; if (viewingCenter === 'harper') return !m.orientationHarper; return !m.orientationAnthony && !m.orientationHarper; });
          const expiringThisWeek = scopedMembers.filter(m => { if (!m.nextPayment || m.status === 'OVERDUE') return false; const d = new Date(m.nextPayment); return d > today && d <= weekFromNow; });
          const pendingCardRequests = user?.role === 'admin' ? cardQueue.filter(c => c.status === 'Pending') : [];
       
          const briefingItems = [...overdueMembers.map(m => ({name:`${m.firstName} ${m.lastName}`,detail:`Overdue since ${m.nextPayment}`,type:'overdue',id:m.id})),...dueTodayMembers.map(m => ({name:`${m.firstName} ${m.lastName}`,detail:'Payment due today',type:'due',id:m.id})),...orientationMembers.map(m => ({name:`${m.firstName} ${m.lastName}`,detail:'Needs facility orientation',type:'orientation',id:m.id})),...expiringThisWeek.map(m => ({name:`${m.firstName} ${m.lastName}`,detail:`Expires ${m.nextPayment}`,type:'expiring',id:m.id})),...pendingCardRequests.map(req => { const m = members.find(mem => mem.airtableId === req.memberRecId); return { name: m ? (m.firstName + ' ' + m.lastName) : 'Unknown', detail: 'Card requested by ' + req.requestedBy, type: 'card', id: m ? m.id : '' }; })];
          const quickResults = quickSearch.length >= 2 ? scopedMembers.filter(m => `${m.firstName} ${m.lastName} ${m.id} ${m.email}`.toLowerCase().includes(quickSearch.toLowerCase())).slice(0,5) : [];
          const exportTodaysLog = () => { const tv = filteredVisits.filter(v => new Date(v.time).toDateString() === todayStr); if (tv.length === 0) { alert('No check-ins today yet.'); return; } const csv = ["Name,Center,Time,Type,Check-In Method",...tv.map(v => `"${v.name}","${v.center}","${new Date(v.time).toLocaleTimeString()}","${v.type}","${v.method || 'General Workout'}"`)].join('\n'); const b = new Blob([csv],{type:'text/csv'}); const u = window.URL.createObjectURL(b); const a = document.createElement('a'); a.href=u; a.download=`Check_Ins_${new Date().toLocaleDateString('en-CA')}.csv`; a.click(); window.URL.revokeObjectURL(u); };         
          const greeting = today.getHours() < 12 ? 'Good morning' : today.getHours() < 17 ? 'Good afternoon' : 'Good evening';
          
          const ninetyMinsAgo = new Date(Date.now() - 90 * 60 * 1000);
          const currentOccupancy = filteredVisits.filter(v => new Date(v.time) > ninetyMinsAgo).length;
        // Scale thresholds based on whether viewing one center or both
          const isBoth = viewingCenter === 'both';
          const steadyMin = isBoth ? 7 : 4;
          const steadyMax = isBoth ? 16 : 8;
          const busyMin = isBoth ? 17 : 9;
          let occStatus = 'Quiet'; 
          let occColor = '#16a34a';
          if (currentOccupancy === 0) { occStatus = 'Empty'; occColor = '#94a3b8'; }
          else if (currentOccupancy >= steadyMin && currentOccupancy <= steadyMax) { occStatus = 'Steady'; occColor = '#f59e0b'; }
          else if (currentOccupancy >= busyMin) { occStatus = 'Busy'; occColor = '#ef4444'; }

          return (
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-[#001f3f] to-[#003d6b] rounded-3xl p-8 text-white relative overflow-hidden"><div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div><div className="relative z-10"><div className="flex justify-between items-start mb-6"><div><h2 className="text-2xl font-black tracking-tight">{greeting}, {user?.name?.split(' ')[0] || 'Director'}.</h2><p className="text-white/60 text-sm font-medium mt-1">{currentDateString} · {viewingCenter === 'both' ? 'All Centers' : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1) + ' Center'}</p></div><div className="flex flex-col items-end gap-2"><div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-xl"><Activity size={16} className="text-[#dba51f]" /><span className="text-sm font-bold">{stats.today} check-in{stats.today !== 1 ? 's' : ''} today</span></div><div className="flex items-center gap-3 bg-black/30 px-4 py-2 rounded-xl border border-white/10 shadow-inner"><span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: occColor }}></span><span className="relative inline-flex rounded-full h-3 w-3" style={{ backgroundColor: occColor }}></span></span><span className="text-xs font-bold text-white/80 uppercase tracking-widest">Est. Occupancy: <span style={{ color: occColor, fontSize: '14px', marginLeft: '4px' }}>{currentOccupancy} ({occStatus})</span></span></div></div></div></div></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative"><h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Search size={14}/> Quick Member Lookup</h3><div className="relative"><input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm" placeholder="Type a name, ID, or email..." value={quickSearch} onChange={e => setQuickSearch(e.target.value)} />{quickResults.length > 0 && (<div className="absolute top-full left-0 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 overflow-hidden">{quickResults.map(m => (<button key={m.id} onClick={() => { setSelectedMember(m); setQuickSearch(''); }} className="w-full p-4 border-b border-slate-50 last:border-0 hover:bg-blue-50 transition-colors flex justify-between items-center text-left"><div><p className="font-bold text-[#001f3f]">{m.firstName} {m.lastName}</p><p className="text-[10px] text-slate-400">{m.id} · {m.type}</p></div><span className={`px-2 py-1 rounded-full text-[9px] font-black ${getStoplight(m)==='green'?'bg-green-100 text-green-600':getStoplight(m)==='yellow'?'bg-yellow-100 text-yellow-600':'bg-red-100 text-red-600'}`}>{getStoplight(m)==='green'?'ACTIVE':getStoplight(m)==='yellow'?'GRACE':'LOCKED'}</span></button>))}</div>)}</div></div><div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between"><h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><FileText size={14}/> Quick Export</h3><div className="space-y-3"><button onClick={exportTodaysLog} className="w-full bg-[#1080ad] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-sm"><Download size={16}/> Export Today's Check-in Log</button><button onClick={handleExportCSV} className="w-full bg-slate-100 text-[#001f3f] py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"><Download size={16}/> Export Full Member List</button></div></div></div>

             
              {(() => {
                const uniqueByMember = new Map();
                blockedCheckins.filter(b => b.outcome === 'Pending' && b.reason !== 'Cooldown (2-hr)').forEach(b => {
                  if (!b.timestamp) return;
                  var tsStr = String(b.timestamp);
                  var tsD = (tsStr.length === 10 && tsStr.indexOf('T') === -1) ? new Date(tsStr + 'T00:00:00') : new Date(tsStr);
                  if (isNaN(tsD.getTime()) || tsD.toDateString() !== new Date().toDateString()) return;
                  const key = b.memberRecId || b.memberName;
                  if (!uniqueByMember.has(key) || new Date(b.timestamp) > new Date(uniqueByMember.get(key).timestamp)) uniqueByMember.set(key, b);
                });
                const flagged = Array.from(uniqueByMember.values());
                const forCenter = (c) => flagged.filter(b => (b.center || '').toLowerCase().indexOf(c) !== -1).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
                const reasonCls = (r) => r === 'Past Due Payment' ? 'bg-red-100 text-red-700' : r === 'Inactive Membership' ? 'bg-slate-200 text-slate-700' : ((r || '').indexOf('No Passes') !== -1 ? 'bg-orange-100 text-orange-700' : 'bg-amber-100 text-amber-700');
                const cols = [{ name: 'Anthony', list: forCenter('anthony'), color: '#1080ad' }, { name: 'Harper', list: forCenter('harper'), color: '#dd6d22' }].filter(col => viewingCenter === 'both' || String(viewingCenter).toLowerCase() === col.name.toLowerCase());
                return (<div className={'grid gap-6 mb-8 ' + (cols.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2')}>
                  {cols.map(col => (
                    <div key={col.name} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Bell size={14} style={{ color: col.color }}/> {col.name} — Blocked at Kiosk ({col.list.length})</h3>
                      {col.list.length === 0 ? (<p className="text-sm text-slate-400 italic bg-slate-50 p-4 rounded-xl">No blocked sign-ins.</p>) : (
                        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                          {col.list.map(b => { const mem = members.find(m => m.airtableId === b.memberRecId); return (
                            <div key={b.airtableId} onClick={() => mem && setSelectedMember(mem)} className="flex justify-between items-center gap-2 bg-slate-50 hover:bg-red-50 p-3 rounded-xl border border-slate-100 cursor-pointer transition-colors">
                              <div className="min-w-0"><p className="font-bold text-slate-800 text-sm truncate">{b.memberName}</p><p className="text-[10px] text-slate-400">{b.timestamp ? new Date(b.timestamp).toLocaleDateString('en-US', {month:'short', day:'numeric'}) + ' ' + new Date(b.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : ''}</p></div>
                              <span className={'shrink-0 px-2 py-1 rounded text-[9px] font-black uppercase tracking-tight ' + reasonCls(b.reason)}>{b.reason}</span>
                              <button onClick={(e) => { e.stopPropagation(); logVisitForBlocked(mem, b.airtableId, b.memberName, b.timestamp); }} className="shrink-0 bg-white border border-slate-200 text-slate-500 hover:bg-[#1080ad] hover:text-white hover:border-[#1080ad] px-2 py-1 rounded text-[9px] font-black uppercase tracking-tight transition-colors" title="Log a visit - they were let in anyway">+ Visit</button>
                            </div>); })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>);
              })()}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <ProListCard title="Check-in Log" actions={<div className="flex items-center gap-2"><button onClick={() => { var d = new Date(checkinDate + 'T00:00:00'); d.setDate(d.getDate() - 1); setCheckinDate(d.toLocaleDateString('en-CA')); setShowAllCheckins(false); }} className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 font-black transition-colors">&lt;</button><input type="date" value={checkinDate} onChange={(e) => { setCheckinDate(e.target.value); setShowAllCheckins(false); }} className="px-4 py-2.5 bg-white border-2 border-slate-200 rounded-xl text-sm font-bold text-[#001f3f] outline-none focus:border-[#1080ad] cursor-pointer shadow-sm" /><button onClick={() => { var d = new Date(checkinDate + 'T00:00:00'); d.setDate(d.getDate() + 1); setCheckinDate(d.toLocaleDateString('en-CA')); setShowAllCheckins(false); }} className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 font-black transition-colors">&gt;</button><button onClick={() => { setCheckinDate(new Date().toLocaleDateString('en-CA')); setShowAllCheckins(false); }} className="px-3 py-2.5 bg-[#1080ad] text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm">Today</button></div>}>
                  {(() => {
                    const selectedDateStr = new Date(checkinDate + 'T00:00:00').toDateString();
                    const isToday = selectedDateStr === new Date().toDateString();
                    const todayVisits = filteredVisits.filter(v => new Date(v.time).toDateString() === selectedDateStr).sort(function(a, b) { return new Date(b.time) - new Date(a.time); });
                    const todayByPlan = todayVisits.reduce((acc, v) => { acc[v.type] = (acc[v.type] || 0) + 1; return acc; }, {});
                    const displayedVisits = showAllCheckins ? todayVisits : todayVisits.slice(0, 5);
                    return (
                      <div className="space-y-6">
                        {Object.keys(todayByPlan).length > 0 && (
                          <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100">
                            {Object.entries(todayByPlan).sort((a,b) => b[1] - a[1]).map(([plan, count]) => (
                              <div key={plan} className="bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg flex items-center gap-2">
                                <span className="text-[10px] font-bold text-slate-500 uppercase">{plan}</span>
                                <span className="text-sm font-black text-[#001f3f]">{count}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="space-y-4">
                          {todayVisits.length === 0 ? (
                            <p className="text-slate-400 italic text-sm">{isToday ? 'Waiting for activity...' : 'No check-ins on this date.'}</p>
                          ) : (
                            displayedVisits.map((v, i) => (
                             <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div>
                                  <p className="font-bold text-slate-800">{v.name}</p>
                                  <p className="text-[11px] font-bold text-[#f59e0b] uppercase">
                                    {v.center?.toLowerCase() === 'harper' ? 'Harper Wellness Center' : v.center?.toLowerCase() === 'anthony' ? 'Anthony Wellness Center' : v.center} • {v.type}
                                  </p>
                                </div>
                                <div className="flex items-center gap-3 text-slate-400 text-xs font-medium">
                                  {v.method && (() => { const m = String(v.method).toLowerCase(); const label = m.indexOf('staff') !== -1 ? 'Staff Entry' : m.indexOf('camera') !== -1 || m.indexOf('kiosk camera') !== -1 ? 'Fob Scan' : m.indexOf('search') !== -1 ? 'Name Search' : m.indexOf('backdat') !== -1 ? 'Backdated' : m.indexOf('override') !== -1 || m.indexOf('flagged') !== -1 ? 'Override' : m.indexOf('visitor') !== -1 ? 'Visitor' : m.indexOf('staff') !== -1 ? 'Staff Entry' : v.method; const cls = m.indexOf('camera') !== -1 || m.indexOf('scan') !== -1 ? 'bg-blue-100 text-blue-700' : m.indexOf('search') !== -1 ? 'bg-teal-100 text-teal-700' : m.indexOf('backdat') !== -1 ? 'bg-amber-100 text-amber-700' : m.indexOf('override') !== -1 || m.indexOf('flagged') !== -1 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500'; return <span className={'px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tight ' + cls}>{label}</span>; })()}
                                  <Clock size={14}/> {new Date(v.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                  <button onClick={function(e) { e.stopPropagation(); setEditVisitModal(v); }} className="text-slate-300 hover:text-[#1080ad] transition-colors p-1 rounded-lg hover:bg-blue-50" title="Edit check-in time"><Pencil size={14}/></button>
                                  <button onClick={function(e) { e.stopPropagation(); if (!window.confirm('Remove check-in for ' + v.name + ' at ' + new Date(v.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) + '?')) return; var matchMem = members.find(function(m) { return (m.firstName + ' ' + m.lastName) === v.name; }); if (matchMem) { logFetch('/api/delete-visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitAirtableId: v.airtableId, memberAirtableId: matchMem.airtableId, visitTime: v.time, visitCenter: v.center }) }).catch(function(err) { console.error('Delete visit error:', err); }); setMembers(function(prev) { return prev.map(function(m) { return m.id === matchMem.id ? Object.assign({}, m, { visits: Math.max(0, m.visits - 1) }) : m; }); }); } setVisits(function(prev) { return prev.filter(function(visit) { return !(visit.name === v.name && visit.time === v.time && visit.center === v.center); }); }); }} className="text-slate-300 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50" title="Remove this check-in"><X size={14}/></button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                        {todayVisits.length > 5 && (
                          <button onClick={() => setShowAllCheckins(!showAllCheckins)} className="w-full py-2 mt-2 text-sm font-bold text-[#1080ad] hover:text-[#001f3f] transition-colors bg-blue-50/50 rounded-lg border border-blue-100 hover:bg-blue-50">
                            {showAllCheckins ? 'Collapse List ↑' : 'See All ' + todayVisits.length + ' Check-ins →'}
                          </button>
                        )}
                      </div>
                    );
                  })()}
                </ProListCard>
                <ProListCard title="Account Health">
                  <div className="py-4"><DonutChart data={statusChartData} totalLabel="Accounts" /></div>
                </ProListCard>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ProListCard title="Membership Breakdown">
                  <div className="py-4"><DonutChart data={planChartData} totalLabel="Members" /></div>
                </ProListCard>
                <ProListCard title="7-Day Visit Streak">
                  <div className="space-y-3 mt-4">
                    {Array(7).fill(0).map(function(_, i) {
                      var d = new Date(); d.setDate(d.getDate() - (6 - i));
                      var dayStr = d.toDateString();
                      var dayLabel = d.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'});
                      var isToday = dayStr === new Date().toDateString();
                      var dayCount = filteredVisits.filter(function(v) { return new Date(v.time).toDateString() === dayStr; }).length;
                      var maxDay = Math.max.apply(null, Array(7).fill(0).map(function(__, j) { var dd = new Date(); dd.setDate(dd.getDate() - (6 - j)); return filteredVisits.filter(function(v) { return new Date(v.time).toDateString() === dd.toDateString(); }).length; })) || 1;
                      var pct = Math.max(4, Math.round((dayCount / maxDay) * 100));
                      return (
                        <div key={i} className="flex items-center gap-3">
                          <span className={"text-[10px] font-bold w-20 text-right " + (isToday ? "text-[#1080ad]" : "text-slate-400")}>{isToday ? 'Today' : dayLabel}</span>
                          <div className="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden relative">
                            <div className="h-full rounded-lg transition-all duration-700" style={{width: pct + '%', background: isToday ? '#1080ad' : dayCount > 0 ? '#003d6b' : '#e2e8f0'}}></div>
                          </div>
                          <span className={"text-sm font-black w-8 " + (isToday ? "text-[#1080ad]" : dayCount > 0 ? "text-[#001f3f]" : "text-slate-300")}>{dayCount}</span>
                        </div>
                      );
                    })}
                  </div>
                </ProListCard>
              </div>
            </div>
          );
        })()}

        {activeTab === 'members' && (<div className="space-y-6"><div className="flex justify-between items-center mb-8"><div><h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Members</h2></div><div className="flex gap-3"><button onClick={() => setShowDuplicatesModal(true)} className="bg-white border border-slate-200 text-[#001f3f] px-6 py-2 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all" title="Find and merge duplicate member records"><Users size={16}/> Find Duplicates</button><button onClick={handleExportCSV} className="bg-white border border-slate-200 text-[#001f3f] px-6 py-2 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all"><Download size={16}/> Export CSV</button><button onClick={() => { setShowAddModal(true); setNewMemberPin(null); setFamilyFlow(null); setSelectedSponsor(''); setCustomSponsor(''); setFirstPayment({ open: false, prorated: false, method: null, memberData: null }); }} className="bg-[#001f3f] text-white px-6 py-2 rounded-xl font-bold text-sm shadow-xl shadow-blue-900/10 flex items-center gap-2 hover:bg-blue-900 transition-colors"><Plus size={16}/> Add Member</button></div></div><div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"><div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} /><input className="pl-12 pr-4 py-2 border rounded-xl text-sm w-full outline-none" placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} /></div><div className="flex flex-wrap gap-2 items-center">{[{k:'all',label:'All Members'},{k:'recent',label:'Recent'},{k:'paid',label:'Paid'},{k:'unpaid',label:'Unpaid'},{k:'overdue',label:'Overdue'},{k:'247',label:'24/7 Access'},{k:'orientation',label:'Needs Orientation'},{k:'onboarding',label:'Needs Onboarding'},{k:'inactive',label:'Inactive'},{k:'corporate',label:'Corporate'},{k:'family',label:'Family Plans'},{k:'minors',label:'Minors'},{k:'minors-parent',label:'Minors - Needs Parent'},{k:'notes',label:'Has Notes'}].map(f => (<button key={f.k} onClick={() => setMemberFilter(memberFilter === f.k ? 'all' : f.k)} className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${memberFilter === f.k ? 'bg-[#001f3f] text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{f.label}</button>))}{memberFilter === 'recent' && (<div className="flex items-center gap-2 ml-2 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg"><span className="text-[10px] font-black text-[#1080ad] uppercase tracking-widest">Joined since:</span><input type="date" value={recentCutoffDate} onChange={e => setRecentCutoffDate(e.target.value)} className="bg-white border border-blue-200 rounded px-2 py-1 text-[11px] font-bold text-[#001f3f] outline-none focus:border-[#1080ad]" /><span className="text-[10px] font-bold text-blue-600">({filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''})</span></div>)}</div></div>{loading ? (<div className="text-center py-20 text-slate-300 font-medium italic">Syncing Airtable...</div>) : apiError ? (<div className="bg-red-50 border-2 border-red-200 text-red-700 p-10 rounded-2xl text-center shadow-sm"><AlertCircle size={48} className="mx-auto mb-4 text-red-500" /><h3 className="text-2xl font-black mb-2">Airtable Refused Connection</h3><p className="font-mono text-sm bg-white p-4 rounded-lg border border-red-100 max-w-2xl mx-auto">{apiError}</p></div>) : (<div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-visible pb-24"><table className="w-full text-left border-collapse"><thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b"><tr><th className="px-6 py-4 w-56">Member</th><th className="px-4 py-4">ID</th><th className="px-4 py-4 w-36">Type</th><th className="px-4 py-4 w-28">Status</th><th className="px-4 py-4 w-28">Payment</th><th className="px-4 py-4 w-24">Info</th></tr></thead><tbody className="text-sm">{filteredMembers.map(m => { const light = getStoplight(m); return (<tr key={m.id} className="border-b hover:bg-slate-50/80 cursor-pointer" onClick={() => setSelectedMember(m)}><td className="px-6 py-4"><div className="flex items-center gap-3"><MemberPhoto src={m.photoUrl} name={m.firstName} size={32} /><div><p className="font-bold text-slate-800">{m.firstName} {m.lastName}</p><p className="text-[11px] text-slate-400">{m.email}{m.needsOrientation && <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-blue-100 text-blue-700 uppercase">Orientation</span>}{(!m.basicOrientation || !m.paperworkCompleted) && <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-amber-100 text-amber-700 uppercase">Onboarding</span>}{m.isMinor && <span className={'ml-2 px-2 py-0.5 rounded text-[9px] font-black uppercase ' + (m.mayAttendAlone ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700')}>{m.mayAttendAlone ? 'Minor · OK alone' : '⚠ Minor · Parent'}</span>}{m.familyName && (() => { const fam = members.filter(f => f.familyName === m.familyName && f.airtableId !== m.airtableId); return <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-purple-100 text-purple-700">{m.familyName}{fam.length > 0 && <span className="font-medium text-purple-500">: {fam.map(f => f.firstName).join(', ')}</span>}</span>; })()}{m.sponsorName && <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-orange-100 text-orange-700 uppercase">{m.sponsorName}</span>}{m.access247 && <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-amber-100 text-amber-700 uppercase">24/7</span>}{m.inactive && <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-red-100 text-red-600 uppercase">Inactive</span>}</p>{m.notes && (<p className="mt-1.5 text-[10px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-1 rounded-md truncate max-w-[220px]" title={m.notes}><strong>Note:</strong> {m.notes}</p>)}</div></div></td><td className="px-4 py-4 font-mono text-slate-400 text-xs">{m.id}</td><td className="px-4 py-4"><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black tracking-tight">{m.type}</span></td><td className="px-4 py-4"><span className={`px-3 py-1 rounded-full text-[10px] font-black ${m.inactive?'bg-red-100 text-red-600':light==='green'?'bg-green-100 text-green-600':light==='yellow'?'bg-yellow-100 text-yellow-600':'bg-red-100 text-red-600'}`}>{m.inactive?'INACTIVE':light==='green'?'ACTIVE':light==='yellow'?'GRACE':'LOCKED'}</span></td><td className="px-4 py-4 text-center">{(() => { const isCorp = m.sponsorName && (m.type.includes('CORPORATE') || m.type.includes('HD6') || m.type.includes('HCHF')); const isComped = ['HD6', 'HD6 FAMILY', 'HCHF', 'MILITARY', 'MILITARY FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY', 'HERITAGE ESTATES'].includes(m.type); if (isComped) return <div className="relative group inline-flex flex-col items-center"><span className="px-3 py-1 rounded-full text-[10px] font-black bg-slate-100 text-slate-500">COMPED</span><div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#001f3f] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg z-10">Comped - no payment required</div></div>; const today = new Date(); const firstOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1); const paidThisPeriod = isPaidUp(m); /* Who actually pays for this household? Flagged payer first; if nobody is flagged yet, fall back to whoever carries the rate - the same rule billing uses. */ const famAll = (m.familyGroupId || m.familyName) ? members.filter(x => (m.familyGroupId && x.familyGroupId === m.familyGroupId) || (m.familyName && x.familyName && x.familyName === m.familyName)) : []; const famPayer = famAll.length > 1 ? (famAll.find(x => x.familyPrimary) || famAll.slice().sort(function(p1, p2) { var r1 = parseFloat(String(p1.monthlyRate).replace(/[^0-9.]/g, '')) || 0; var r2 = parseFloat(String(p2.monthlyRate).replace(/[^0-9.]/g, '')) || 0; return r2 - r1; })[0]) : null; const iAmPayer = !!(famPayer && famPayer.airtableId === m.airtableId); let isPaid = paidThisPeriod; let paidLabel = paidThisPeriod ? `Paid: ${m.paymentMethod || 'Logged'}` : 'Not paid this month'; if (isCorp) { const sponsor = corporatePartners.find(cp => cp.sponsorMatch === m.sponsorName); const isMemHarper = m.center && m.center.toLowerCase().includes('harper'); const isMemAnthony = m.center && m.center.toLowerCase().includes('anthony'); /* Charge rows first - that is what marking a company paid actually writes now. The paidMonths text is the old way, kept so historical months still read right. Without this the member file said CORP PENDING forever after the company paid. */ /* A covered family member is billed through the family payer, so no charge row is ever written against their own record. Looking only at their own record meant every spouse and child under a corporate sponsor read CORP PENDING forever. Check the whole household. */ const famHousehold = famAll; const coveredRecIds = [m.airtableId].concat(famHousehold.map(x => x.airtableId)); const myCharge = corpCharges.find(c => coveredRecIds.indexOf(c.memberRecId) !== -1 && c.month === reportMonth && c.status === 'Paid'); const payerName = (myCharge && myCharge.memberRecId !== m.airtableId) ? (function() { var pm = famHousehold.find(x => x.airtableId === myCharge.memberRecId); return pm ? (pm.firstName + ' ' + pm.lastName) : ''; })() : ''; const unifiedPaid = sponsor && sponsor.paidMonths && sponsor.paidMonths.split(',').find(str => str.startsWith(reportMonth)); const harperPaid = sponsor && sponsor.paidMonthsHarper && sponsor.paidMonthsHarper.split(',').find(str => str.startsWith(reportMonth)); const anthonyPaid = sponsor && sponsor.paidMonthsAnthony && sponsor.paidMonthsAnthony.split(',').find(str => str.startsWith(reportMonth)); const corpPaidEntry = (myCharge ? (reportMonth + ':' + (myCharge.paymentMethod || 'Logged')) : null) || unifiedPaid || (isMemHarper && harperPaid) || (isMemAnthony && anthonyPaid); if (corpPaidEntry) { isPaid = true; paidLabel = payerName ? `Covered under ${payerName} (${m.sponsorName})` : `Corp Paid: ${corpPaidEntry.split(':')[1] || 'Logged'} (${m.sponsorName})`; } else if (!paidThisPeriod) { paidLabel = `Awaiting ${m.sponsorName} payment`; } } const pillClass = isPaid ? (isCorp && !paidThisPeriod ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700') : 'bg-red-100 text-red-700'; const pillText = isPaid ? (isCorp && !paidThisPeriod ? 'CORP PAID' : 'PAID') : (isCorp ? 'CORP PENDING' : 'NOT PAID'); return (<div className="relative group inline-flex flex-col items-center"><span className={`px-3 py-1 rounded-full text-[10px] font-black ${pillClass}`}>{pillText}</span>{famPayer && (iAmPayer ? <span className="mt-1 text-[9px] font-black text-[#dba51f] uppercase tracking-widest whitespace-nowrap">Pays for family</span> : <span className="mt-1 text-[9px] font-bold text-slate-600 whitespace-nowrap">via {famPayer.firstName} {String(famPayer.lastName || '').charAt(0)}.</span>)}<div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#001f3f] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg z-10">{paidLabel}{m.nextPayment && <span className="block text-white/50">Due: {m.nextPayment}</span>}</div></div>); })()}</td><td className="px-4 py-4"><button className="p-2 bg-[#1080ad] text-white rounded-lg shadow-md"><QrCode size={16}/></button></td></tr>);})}</tbody></table></div>)}</div>)}

        {activeTab === 'classes' && (() => {
         const allClasses = [
            { name: 'Low-Impact Aerobics', center: 'anthony', days: 'Mon - Fri', time: '9:30 AM', capacity: 25, color: 'border-[#1080ad]' },
            { name: 'Sit & Get Fit', center: 'anthony', days: 'Mon - Fri', time: '11:00 AM', capacity: 20, color: 'border-[#1080ad]' },
            { name: 'Modified Sit & Get Fit', center: 'anthony', days: 'Mon, Wed, Fri', time: '2:00 PM', capacity: 20, color: 'border-[#1080ad]' },
            { name: 'Low Impact Aerobics', center: 'harper', days: 'Mon, Wed, Fri', time: '10:00 AM', capacity: 25, color: 'border-[#f59e0b]' },
            { name: 'Chair Class', center: 'harper', days: 'Mon, Wed, Fri', time: '11:00 AM', capacity: 20, color: 'border-[#f59e0b]' },
            { name: 'Water Aerobics', center: 'harper', days: 'Mon, Wed, Fri', time: '12:15 PM', capacity: 50, color: 'border-[#1080ad]', startDate: '2026-06-08', endDate: '2026-07-06', instructor: 'Loretta', makeupDates: ['2026-06-30', '2026-07-02'] }
          ];
          const selectedClassDate = new Date(checkinDate + 'T00:00:00');
          const todayIdx = selectedClassDate.getDay();
          const dayMap = {0:'Sun',1:'Mon',2:'Tue',3:'Wed',4:'Thu',5:'Fri',6:'Sat'};
          const todayName = dayMap[todayIdx];
          const colorAccentToClass = { 'Navy': 'border-[#003d6b]', 'Gold': 'border-[#dba51f]', 'Blue': 'border-[#1080ad]', 'Orange': 'border-[#dd6d22]' };
          const dayIdxToName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          const selectedDayName = dayIdxToName[todayIdx];
          const airtableClassesForDisplay = airtableClasses.filter(c => !c.archived).map(c => ({
            airtableId: c.airtableId,
            name: c.name,
            center: c.center,
            days: Array.isArray(c.days) && c.days.length > 0 ? c.days.join(', ') : '',
            daysArray: Array.isArray(c.days) ? c.days : [],
            time: c.time,
            capacity: 50,
            color: colorAccentToClass[c.colorAccent] || 'border-[#003d6b]',
            startDate: c.startDate,
            endDate: c.endDate,
            instructor: c.instructor,
            fromAirtable: true
          }));
          const combinedClasses = [...allClasses, ...airtableClassesForDisplay];
          const displayedClasses = combinedClasses.filter(c => {
            const isRightCenter = viewingCenter === 'both' || c.center === viewingCenter;
            const selectedDateStr = checkinDate;
            const overridesForClass = c.fromAirtable ? classOverrides.filter(o => o.classId === c.airtableId && o.overrideDate === selectedDateStr) : [];
            const isCancelled = overridesForClass.some(o => o.overrideType === 'Cancelled');
            const isAddedMakeup = overridesForClass.some(o => o.overrideType === 'Added');
            const isHardcodedMakeup = c.makeupDates && c.makeupDates.includes(selectedDateStr);
            let isRightDay;
            if (c.daysArray && c.daysArray.length > 0) {
              isRightDay = c.daysArray.includes(selectedDayName);
            } else {
              isRightDay = c.days === 'Mon - Fri' ? (todayIdx >= 1 && todayIdx <= 5) : c.days.includes(selectedDayName);
            }
            const scheduleAllowed = isRightDay || isHardcodedMakeup || isAddedMakeup;
            const afterStart = !c.startDate || selectedDateStr >= c.startDate;
            const beforeEnd = !c.endDate || selectedDateStr <= c.endDate;
            const shouldShow = isRightCenter && scheduleAllowed && afterStart && beforeEnd;
            if (!shouldShow) return false;
            // Attach cancellation info for display
            c._cancelReason = isCancelled ? (overridesForClass.find(o => o.overrideType === 'Cancelled')?.reason || 'Cancelled') : null;
            c._isCancelled = isCancelled;
            c._overrideTime = overridesForClass.find(o => o.overrideTime)?.overrideTime || null;
            return true;
          });
          const todayStr = selectedClassDate.toDateString();
          const isViewingToday = todayStr === new Date().toDateString();
          return (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-8"><div><h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Class Attendance</h2><p className="text-slate-400 font-medium">Select a class to log attendee check-ins.</p></div><div className="flex items-center gap-3"><div className="flex items-center gap-2"><button onClick={function() { var d = new Date(checkinDate + 'T00:00:00'); d.setDate(d.getDate() - 1); setCheckinDate(d.toLocaleDateString('en-CA')); }} className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-500 font-black transition-colors shadow-sm">&lt;</button><input type="date" value={checkinDate} onChange={function(e) { setCheckinDate(e.target.value); }} className="px-4 py-2.5 bg-white border-2 border-slate-200 rounded-xl text-sm font-bold text-[#001f3f] outline-none focus:border-[#1080ad] cursor-pointer shadow-sm" /><button onClick={function() { var d = new Date(checkinDate + 'T00:00:00'); d.setDate(d.getDate() + 1); setCheckinDate(d.toLocaleDateString('en-CA')); }} className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-500 font-black transition-colors shadow-sm">&gt;</button><button onClick={function() { setCheckinDate(new Date().toLocaleDateString('en-CA')); }} className="px-3 py-2.5 bg-[#1080ad] text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm">Today</button><button onClick={function() { setEditingClass(null); setShowAddClassModal(true); }} className="px-4 py-2.5 bg-[#003d6b] text-white rounded-xl text-xs font-bold hover:bg-[#001f3f] transition-colors shadow-sm flex items-center gap-2"><Plus size={14}/> Add Class</button><button onClick={function() { setOneOffClass({ open: true, classId: '', date: checkinDate }); }} className="px-4 py-2.5 bg-white border border-slate-200 text-[#003d6b] rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors shadow-sm">+ One-Off Session</button></div><button onClick={function() { var allClassesForReport = [{ name: 'Low-Impact Aerobics', center: 'anthony' },{ name: 'Sit & Get Fit', center: 'anthony' },{ name: 'Modified Sit & Get Fit', center: 'anthony' },{ name: 'Low Impact Aerobics', center: 'harper' },{ name: 'Chair Class', center: 'harper' },{ name: 'Water Aerobics', center: 'harper' }]; var classNames = allClassesForReport.filter(function(c) { return viewingCenter === 'both' || c.center === viewingCenter; }).map(function(c) { return c.name; }); var periodParts = reportMonth.split('-'); var yr = parseInt(periodParts[1]); var mo = parseInt(periodParts[0]) - 1; var monthName = new Date(yr, mo).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); var monthVisits = visits.filter(function(v) { if (!v.time) return false; var d = new Date(v.time); return d.getFullYear() === yr && d.getMonth() === mo; }); var centerName = viewingCenter === 'both' ? 'All Centers' : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1) + ' Wellness Center'; var classStats = classNames.map(function(cn) { var cv = monthVisits.filter(function(v) { return v.method === 'Class: ' + cn; }); if (cv.length === 0) return null; var dayMap = {}; cv.forEach(function(v) { var dayKey = new Date(v.time).toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'}); if (!dayMap[dayKey]) dayMap[dayKey] = []; dayMap[dayKey].push(v.name); }); var days = {}; cv.forEach(function(v) { days[new Date(v.time).toDateString()] = true; }); var sess = Object.keys(days).length; return { name: cn, total: cv.length, sessions: sess, avg: sess > 0 ? Math.round(cv.length / sess) : 0, byDay: dayMap }; }).filter(Boolean); if (classStats.length === 0) { alert('No class attendance data for ' + monthName); return; } var classBlocks = classStats.map(function(c) { var dayRows = Object.entries(c.byDay).map(function(entry) { return '<tr><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#334155;">' + entry[0] + '</td><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:900;color:#1080ad;">' + entry[1].length + '</td><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;font-size:11px;color:#64748b;">' + entry[1].join(', ') + '</td></tr>'; }).join(''); return '<div style="margin-bottom:24px"><h3 style="font-size:16px;font-weight:900;color:#003d6b;margin-bottom:8px;padding-bottom:4px;border-bottom:3px solid #dba51f;">' + c.name + '</h3><div style="display:flex;gap:20px;margin-bottom:12px"><div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:6px;padding:8px 16px;text-align:center"><div style="font-size:22px;font-weight:900;color:#1080ad">' + c.total + '</div><div style="font-size:8px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px">Total Attendees</div></div><div style="background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:8px 16px;text-align:center"><div style="font-size:22px;font-weight:900;color:#f59e0b">' + c.sessions + '</div><div style="font-size:8px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px">Sessions</div></div><div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:6px;padding:8px 16px;text-align:center"><div style="font-size:22px;font-weight:900;color:#16a34a">' + c.avg + '</div><div style="font-size:8px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px">Avg / Session</div></div></div><table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th style="background:#003d6b;color:white;text-align:left;padding:8px 12px;font-size:9px;text-transform:uppercase;letter-spacing:1px">Date</th><th style="background:#003d6b;color:white;text-align:center;padding:8px 12px;font-size:9px;text-transform:uppercase;letter-spacing:1px">Count</th><th style="background:#003d6b;color:white;text-align:left;padding:8px 12px;font-size:9px;text-transform:uppercase;letter-spacing:1px">Attendees</th></tr></thead><tbody>' + dayRows + '</tbody></table></div>'; }).join(''); var totalAtt = classStats.reduce(function(s, c) { return s + c.total; }, 0); var totalSess = classStats.reduce(function(s, c) { return s + c.sessions; }, 0); var html = '<!DOCTYPE html><html><head><title>Class Attendance Report - ' + monthName + '</title><style>@page{margin:0.5in}@media print{body{margin:0;padding:20px}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0;padding:30px;max-width:800px;margin:0 auto}</style></head><body><div style="background:#003d6b;padding:16px 28px;display:flex;justify-content:space-between;align-items:center;border-radius:8px 8px 0 0"><img src="' + LOGO_URL + '" style="height:32px" /><div style="text-align:right;color:white"><h1 style="font-size:20px;font-weight:900;margin:0">Class Attendance Report</h1><div style="font-size:10px;color:#8bb8d9;letter-spacing:1px;margin-top:2px">' + centerName + ' · ' + monthName + '</div></div></div><div style="height:3px;background:linear-gradient(to right,#dba51f,#dd6d22);margin-bottom:24px"></div><div style="display:flex;gap:16px;margin-bottom:24px"><div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;border-left:4px solid #1080ad"><div style="font-size:28px;font-weight:900;color:#1080ad">' + totalAtt + '</div><div style="font-size:9px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px">Total Class Attendees</div></div><div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;border-left:4px solid #f59e0b"><div style="font-size:28px;font-weight:900;color:#f59e0b">' + totalSess + '</div><div style="font-size:9px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px">Total Sessions</div></div><div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;border-left:4px solid #16a34a"><div style="font-size:28px;font-weight:900;color:#16a34a">' + classStats.length + '</div><div style="font-size:9px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px">Active Classes</div></div></div>' + classBlocks + '<div style="margin-top:24px;padding-top:12px;border-top:2px solid #003d6b;font-size:11px;color:#94a3b8;display:flex;justify-content:space-between"><span>Prepared by Patterson Health Center · Wellness Hub</span><span>' + new Date().toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) + '</span></div></body></html>'; var w = window.open('', '_blank'); w.document.write(html); w.document.close(); setTimeout(function() { w.print(); }, 500); }} className="bg-[#f59e0b] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-amber-600 transition-colors"><Printer size={16}/> Class Report</button><div className="bg-white px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 shadow-sm">{selectedClassDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div></div></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {displayedClasses.map((c, i) => {
                  var classVisits = filteredVisits.filter(function(v) { return new Date(v.time).toDateString() === todayStr && v.method === 'Class: ' + c.name; });
                  return (
                    <div key={i} className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 ${c.color} flex flex-col justify-between`}>
                      <div>
                        <div className="flex justify-between items-start mb-4"><div><h3 className={`font-black text-lg leading-tight ${c._isCancelled ? 'text-red-500 line-through' : 'text-[#001f3f]'}`}>{c.name}</h3><p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{c.center === 'anthony' ? 'Anthony Center' : 'Harper Center'}</p><p className="text-sm font-medium text-slate-500 mt-1">{c.days}</p></div><span className={`px-3 py-1 rounded-lg text-xs font-black whitespace-nowrap ${c._isCancelled ? 'bg-red-100 text-red-600' : 'bg-slate-50 text-slate-600'}`}>{c._overrideTime || c.time}</span></div>{c._isCancelled && (<div className="mb-4 bg-red-50 border-2 border-red-200 rounded-xl p-3"><div className="flex justify-between items-start"><div><p className="text-[10px] font-black text-red-700 uppercase tracking-widest mb-1">⚠ Cancelled</p><p className="text-xs text-red-600 font-medium">{c._cancelReason}</p></div>{c.fromAirtable && (<button onClick={async (e) => { e.stopPropagation(); const cancelOverride = classOverrides.find(o => o.classId === c.airtableId && o.overrideDate === checkinDate && o.overrideType === 'Cancelled'); if (!cancelOverride) return; if (!window.confirm('Restore this cancelled session?')) return; try { const res = await logFetch('/api/save-class-override', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: cancelOverride.airtableId, deleteRecord: true }) }); const result = await res.json(); if (result.success) { setClassOverrides(prev => prev.filter(o => o.airtableId !== cancelOverride.airtableId)); showToast('Session restored.', 'success', 3000); } else { alert('Failed to restore: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="text-[10px] font-bold text-red-700 underline hover:text-red-900">Undo</button>)}</div></div>)}                         {c.fromAirtable && !c._isCancelled && (<div className="flex gap-2 mb-3"><button onClick={(e) => { e.stopPropagation(); setEditingClass(c); setShowAddClassModal(true); }} className="text-[10px] font-bold text-slate-500 hover:text-[#003d6b] px-2 py-1 rounded hover:bg-slate-50 transition-colors">✎ Edit</button><button onClick={(e) => { e.stopPropagation(); setCancellingClass({ classId: c.airtableId, className: c.name, date: checkinDate }); }} className="text-[10px] font-bold text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50 transition-colors">✕ Cancel This Session</button></div>)}
                        {classVisits.length > 0 && (<div className="mt-4 bg-slate-50 rounded-xl p-3 border border-slate-100"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Current Roster</p><div className="flex flex-wrap gap-1.5">{classVisits.slice(0, 6).map((v, idx) => (<span key={idx} className="bg-white border border-slate-200 text-slate-700 text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">{v.name.split(' ')[0]} {v.name.split(' ')[1] ? v.name.split(' ')[1].charAt(0) + '.' : ''}</span>))}{classVisits.length > 6 && (<span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">+{classVisits.length - 6} more</span>)}</div></div>)}
                      </div>
                      <div className="flex justify-between items-end mt-6"><div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Attendees</p><p className="text-3xl font-black text-[#1080ad] leading-none">{classVisits.length}</p></div><button onClick={() => setActiveClass(c)} className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-5 py-3 rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center justify-center gap-2"><Users size={16} /> Manage Roster</button></div>
                    </div>
                  );
                })}
              </div>            
              {activeClass && (() => {
                var classVisits = filteredVisits.filter(function(v) { return new Date(v.time).toDateString() === new Date(checkinDate + 'T00:00:00').toDateString() && v.method === 'Class: ' + activeClass.name; });
                return (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
                    <div className="bg-white rounded-3xl w-full max-w-4xl p-10 relative shadow-2xl flex flex-col md:flex-row gap-8">
                      <button onClick={function() { setActiveClass(null); setKioskInput(''); }} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-10"><X size={24}/></button>                       <button onClick={function() { var targetDateStr = new Date(checkinDate + 'T00:00:00').toDateString(); var currentRoster = filteredVisits.filter(function(v) { return new Date(v.time).toDateString() === targetDateStr && v.method === 'Class: ' + activeClass.name; }); if (currentRoster.length === 0) { alert('No attendees logged for this class on the selected date.'); return; } var csv = ['Name,Type,Time'].concat(currentRoster.map(function(v) { return '"' + v.name + '","' + (v.type || '') + '","' + new Date(v.time).toLocaleTimeString() + '"'; })).join('\n'); var b = new Blob([csv], {type: 'text/csv'}); var u = window.URL.createObjectURL(b); var a = document.createElement('a'); a.href = u; a.download = activeClass.name.replace(/\s+/g, '_') + '_' + checkinDate + '.csv'; a.click(); window.URL.revokeObjectURL(u); }} className="absolute top-6 right-20 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 z-10"><Download size={14}/> Export</button>
                      <div className="flex-1 relative">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-4 inline-block">Live Class Scanner</span>
                        <h2 className="text-4xl font-black text-[#001f3f] leading-tight mb-2">{activeClass.name}</h2>
                        <p className="text-slate-500 font-medium mb-12 flex items-center gap-2"><Clock size={16}/> {activeClass.time} • {activeClass.center === 'anthony' ? 'Anthony Wellness Center' : 'Harper Wellness Center'}</p>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Scan Badge or Type Name</label>
                        <div className="flex gap-3">
                          <input autoFocus className="flex-1 p-5 border-2 border-slate-200 rounded-2xl outline-none focus:border-[#1080ad] text-2xl bg-slate-50" placeholder="e.g. Smith" value={kioskInput} onChange={(e) => setKioskInput(e.target.value)}onKeyDown={(e) => { if (e.key === 'Enter') { var foundMember = members.find(function(mem) { return mem.id === kioskInput.toUpperCase().trim() || (mem.firstName + ' ' + mem.lastName).toLowerCase().includes(kioskInput.toLowerCase()); }); if (foundMember) { handleClassCheckIn(foundMember, activeClass.name, activeClass.center, checkinDate, activeClass.time); } else { showToast('Member not found. Try searching by name.', 'error', 3000); } setKioskInput(''); } }} />
                          <button onClick={() => { var foundMem = members.find(function(mem) { return mem.id === kioskInput.toUpperCase().trim() || (mem.firstName + ' ' + mem.lastName).toLowerCase().includes(kioskInput.toLowerCase()); }); if (foundMem) { handleClassCheckIn(foundMem, activeClass.name, activeClass.center, checkinDate, activeClass.time); } else { showToast('Member not found. Try searching by name.', 'error', 3000); } setKioskInput(''); }} className="bg-[#001f3f] text-white px-8 rounded-2xl font-bold text-xl hover:bg-blue-900 transition-colors shadow-lg">Check In</button>
                        </div>
                        {kioskMatches.length > 0 && (<div className="absolute top-[80%] left-0 right-0 mt-2 bg-white border-2 border-[#1080ad] rounded-2xl shadow-2xl z-50 overflow-hidden text-left">{kioskMatches.map(m => (<button key={m._type + (m.airtableId || m.id)} onClick={() => { handleClassCheckIn(m, activeClass.name, activeClass.center, checkinDate, activeClass.time); setKioskInput(''); }} className="w-full p-4 border-b border-slate-100 hover:bg-blue-50 transition-colors flex justify-between items-center group"><div><p className="font-bold text-[#001f3f] text-lg">{m.firstName} {m.lastName}</p></div><div className="bg-[#1080ad] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md group-hover:scale-105 transition-transform">Check In</div></button>))}</div>)}
                        {kioskMessage.text && (<div className={`mt-6 p-4 rounded-xl text-center font-bold text-lg ${kioskMessage.type==='success'?'bg-green-100 text-green-700':kioskMessage.type==='warning'?'bg-yellow-100 text-yellow-700':'bg-red-100 text-red-700'}`}>{kioskMessage.text}{kioskMessage.subtext && <p className="text-sm mt-1">{kioskMessage.subtext}</p>}</div>)}
                      </div>
                      <div className="w-full md:w-80 bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col h-[400px]">
                        <div className="flex justify-between items-center mb-4"><h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Activity size={14}/> Live Roster</h3><span className="bg-[#1080ad] text-white px-2 py-1 rounded font-bold text-xs">{classVisits.length}</span></div>
                        <div className="flex-1 overflow-y-auto space-y-3 pr-2">{classVisits.length === 0 ? (<p className="text-slate-400 italic text-sm text-center mt-10">Waiting for class check-ins...</p>) : (classVisits.map((v, i) => (<div key={i} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm transition-all duration-300 flex justify-between items-center"><div><p className="font-bold text-slate-800 text-sm">{v.name}</p><p className="text-[10px] font-bold text-[#f59e0b] uppercase mt-1">{new Date(v.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • Checked In</p></div><button onClick={async () => { if (!window.confirm('Remove ' + v.name + ' from this class? Their visit will revert to a regular check-in.')) return; var matchMem = members.find(function(m) { return (m.firstName + ' ' + m.lastName) === v.name; }); if (!matchMem) { showToast('Member not found.', 'error', 3000); return; } try { var res = await logFetch('/api/update-visit-method', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: matchMem.airtableId, visitTime: v.time, visitCenter: v.center, newMethod: 'Manual Entry' }) }); var result = await res.json(); if (result.success) { setVisits(function(prev) { return prev.map(function(visit) { return (visit.name === v.name && visit.time === v.time && visit.center === v.center) ? Object.assign({}, visit, { method: 'Manual Entry' }) : visit; }); }); showToast(v.name + ' removed from class (kept as regular visit).', 'success', 3000); } else { showToast('Update failed: ' + (result.error || 'Unknown error'), 'error', 4500); } } catch (err) { showToast('Network error.', 'error', 3000); } }} className="text-slate-300 hover:text-red-500 transition-colors p-1 shrink-0" title="Remove from class"><X size={14}/></button></div>)))}</div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })()}

        {activeTab === 'visitors' && (<div className="space-y-6">
          <div className="flex justify-between items-center mb-8">
            <div><h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Visitors</h2><p className="text-slate-400 font-medium">Day passes, courtesy passes & referrals</p></div>
            <button onClick={() => { setVisitorDupMatch(null); setShowAddVisitorModal(true); }} className="bg-[#001f3f] text-white px-6 py-2 rounded-xl font-bold text-sm shadow-xl shadow-blue-900/10 flex items-center gap-2 hover:bg-blue-900 transition-colors"><Plus size={16}/> Add Visitor</button>
          </div>
          <div className="grid grid-cols-4 gap-6">
            <ProStatCard value={visitors.filter(v => { const exp = new Date(v.expirationDate + 'T23:59:59'); const hasPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0; const outOfPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining <= 0; return !outOfPasses && (exp >= new Date() || hasPasses); }).length} label="Active Passes" color="#16a34a" />
            <ProStatCard value={visitors.filter(v => { const exp = new Date(v.expirationDate + 'T23:59:59'); const hasPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0; const outOfPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining <= 0; return outOfPasses || (exp < new Date() && !hasPasses); }).length} label="Expired" color="#dc2626" />
            <ProStatCard value={visitors.filter(v => v.passType === 'Day Pass').length} label="Walk-in Day Passes (all-time)" color="#1080ad" />
            <ProStatCard value={visitors.filter(v => v.passType !== 'Day Pass').length} label="Courtesy Passes" color="#8b5cf6" />
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-visible pb-24">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b"><tr><th className="px-6 py-4">Visitor</th><th className="px-4 py-4">Pass Type</th><th className="px-4 py-4">Pass Source</th><th className="px-4 py-4">Good For</th><th className="px-4 py-4">Status</th><th className="px-4 py-4">Visits</th><th className="px-4 py-4">Actions</th></tr></thead>
              <tbody className="text-sm">{(() => {
                const stillValid = (x) => {
                  const outP = x.passesRemaining !== null && x.passesRemaining !== undefined && x.passesRemaining <= 0;
                  const dExp = new Date(x.expirationDate + 'T23:59:59') < new Date();
                  return !outP && !dExp;
                };
                const groupMap = new Map();
                visitors.forEach(x => {
                  const key = ((x.firstName || '') + '|' + (x.lastName || '') + '|' + (x.phone || x.email || '')).toLowerCase().trim();
                  if (!groupMap.has(key)) groupMap.set(key, []);
                  groupMap.get(key).push(x);
                });
                const visitorGroups = Array.from(groupMap.values()).map(list => {
                  const ranked = list.slice().sort((a, b) => {
                    const av = stillValid(a) ? 1 : 0, bv = stillValid(b) ? 1 : 0;
                    if (av !== bv) return bv - av;
                    return new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0);
                  });
                  return { rep: ranked[0], passCount: list.length, totalVisits: list.reduce((s, x) => s + (x.totalVisits || 0), 0), totalPaid: list.reduce((s, x) => s + (parseFloat(String(x.amountPaid).replace(/[^0-9.]/g, '')) || 0), 0) };
                }).sort((a, b) => (a.rep.lastName || '').localeCompare(b.rep.lastName || '') || (a.rep.firstName || '').localeCompare(b.rep.firstName || ''));
                return visitorGroups.length === 0 ? (<tr><td colSpan="7" className="text-center py-12 text-slate-400 font-medium italic">No visitors yet.</td></tr>) : visitorGroups.map(g => { const v = g.rep; const dateExpired = new Date(v.expirationDate + 'T23:59:59') < new Date(); const hasPassesLeft = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0; const outOfPasses = v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining <= 0; const expired = outOfPasses || (dateExpired && !hasPassesLeft); return (<tr key={v.airtableId} className="border-b hover:bg-slate-50/80"><td className="px-6 py-4"><p className="font-bold text-slate-800 cursor-pointer hover:text-[#1080ad]" onClick={() => setSelectedVisitor(v)}>{v.firstName} {v.lastName}</p><p className="text-[11px] text-slate-400">{v.email || v.phone || 'No contact info'}{!v.orientationComplete && <span className="ml-2 px-2 py-0.5 rounded text-[9px] font-black bg-blue-100 text-blue-700 uppercase">Needs Orientation</span>}</p></td><td className="px-4 py-4"><span className={`px-3 py-1 rounded-full text-[10px] font-black ${v.passType === 'Day Pass' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>{v.passType}</span></td><td className="px-4 py-4 text-xs">{(() => { const cat = passSourceFor(v.referringProvider); const cls = cat === 'Therapy' ? 'bg-teal-100 text-teal-700' : cat === 'Provider' ? 'bg-indigo-100 text-indigo-700' : cat === 'Staff Comp' ? 'bg-amber-100 text-amber-700' : cat === 'Former Member' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-500'; return (<><span className={'px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tight ' + cls}>{cat}</span>{v.referringProvider && cat !== 'Staff Comp' && cat !== 'Former Member' && <p className="text-[11px] text-slate-600 font-bold mt-1">{v.referringProvider}</p>}</>); })()}</td><td className="px-4 py-4 text-xs">{(v.passesRemaining !== null && v.passesRemaining !== undefined) ? (<span className={outOfPasses ? 'text-red-500 font-bold' : 'text-slate-700 font-bold'}>{v.passesRemaining} {v.passesRemaining === 1 ? 'visit' : 'visits'} left</span>) : (<span className={dateExpired ? 'text-red-500 font-bold' : 'text-slate-600'}>{v.expirationDate ? 'Through ' + new Date(v.expirationDate + 'T00:00:00').toLocaleDateString('en-US', {month:'short',day:'numeric'}) : 'No limit set'}</span>)}<p className="text-[10px] text-slate-300 mt-0.5">{(v.passesRemaining !== null && v.passesRemaining !== undefined) ? 'counted by visit' : 'counted by date'}</p></td><td className="px-4 py-4"><span className={`px-3 py-1 rounded-full text-[10px] font-black ${expired ? 'bg-red-100 text-red-600' : !v.passActivated ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>{outOfPasses && !dateExpired ? 'NO PASSES LEFT' : expired ? 'EXPIRED' : !v.passActivated ? 'PENDING' : 'ACTIVE'}</span></td><td className="px-4 py-4"><span className="font-black text-[#1080ad]">{g.totalVisits}</span>{(g.passCount > 1 || g.totalPaid > 0) && <p className="text-[10px] text-slate-400 font-bold mt-0.5">{g.passCount > 1 ? g.passCount + ' passes' : '1 pass'}{g.totalPaid > 0 ? ' · $' + g.totalPaid.toFixed(2) + ' total' : ''}</p>}</td><td className="px-4 py-4 flex gap-2">
                <button onClick={() => handleLogVisitorVisit(v)} className="px-3 py-2 bg-[#1080ad] text-white rounded-lg shadow-md hover:bg-[#0d6d94] text-[10px] font-black uppercase tracking-tight whitespace-nowrap" title="Record a visit and use one pass">Log Visit</button>
                {!v.passActivated && (<button onClick={async () => { if (!window.confirm(`Activate pass for ${v.firstName} ${v.lastName}?`)) return; try { const res = await logFetch('/api/update-visitor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitorAirtableId: v.airtableId, passActivated: true }) }); const result = await res.json(); if (result.success) { setVisitors(prev => prev.map(vis => vis.airtableId === v.airtableId ? {...vis, passActivated: true} : vis)); } else { alert('Error: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-[10px] font-bold hover:bg-green-700 transition-colors" title="Activate this pass">Activate</button>)}
                {!v.orientationComplete && (<button onClick={async () => { try { const res = await logFetch('/api/update-visitor-orientation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitorAirtableId: v.airtableId }) }); const result = await res.json(); if (result.success) { setVisitors(prev => prev.map(vis => vis.airtableId === v.airtableId ? {...vis, orientationComplete: true} : vis)); } else { alert('Error: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-bold hover:bg-blue-700 transition-colors" title="Mark Orientation Complete">Orient</button>)}
                <button onClick={() => setEditingVisitor(v)} className="px-3 py-1.5 bg-slate-500 text-white rounded-lg text-[10px] font-bold hover:bg-slate-600 transition-colors" title="Edit Visitor">Edit</button>
                <div className="relative">
                  <button onClick={() => setRenewMenuOpen(renewMenuOpen === v.airtableId ? null : v.airtableId)} className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-[10px] font-bold hover:bg-purple-700 transition-colors">Renew Pass</button>
                  {renewMenuOpen === v.airtableId && (<>
                    <div className="fixed inset-0 z-40" onClick={() => setRenewMenuOpen(null)}></div>
                    <div className="absolute right-0 top-full mt-1 bg-white border border-slate-200 shadow-xl rounded-xl z-50 overflow-hidden w-40">
                      <button onClick={() => { handleRenewVisitor(v, 'Day Pass'); setRenewMenuOpen(null); }} className="w-full text-left px-4 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50 border-b border-slate-100">Day Pass ($5)</button>                       <button onClick={() => { var numPasses = prompt('How many prepaid passes?', '8'); if (!numPasses) return; var count = parseInt(numPasses); if (isNaN(count) || count < 1) { alert('Please enter a valid number.'); return; } handleRenewVisitor(v, 'Prepaid Passes', count); setRenewMenuOpen(null); }} className="w-full text-left px-4 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50 border-b border-slate-100">Prepaid Passes</button>
                      <button onClick={() => { handleRenewVisitor(v, '2-Week Courtesy'); setRenewMenuOpen(null); }} className="w-full text-left px-4 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50 border-b border-slate-100">2-Week Courtesy</button>
                      <button onClick={() => { handleRenewVisitor(v, 'Month Courtesy'); setRenewMenuOpen(null); }} className="w-full text-left px-4 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50">Month Courtesy</button>
                    </div>
                  </>)}
                </div>
              </td></tr>); });
              })()}</tbody>
            </table>
          </div>
          {visitors.filter(v => { const dateExp = new Date(v.expirationDate + 'T23:59:59') < new Date(); const noPasses = !(v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0); return dateExp && noPasses && (v.email || v.phone); }).length > 0 && (
            <ProListCard title="Conversion Leads — Expired Passes with Contact Info">
              <p className="text-sm text-slate-400 mb-4">These visitors had passes that expired. They have contact info and could be converted to full members.</p>
              <div className="space-y-3">{visitors.filter(v => { if (v.convertedToMember) return false; const dateExp = new Date(v.expirationDate + 'T23:59:59') < new Date(); const noPasses = !(v.passesRemaining !== null && v.passesRemaining !== undefined && v.passesRemaining > 0); return dateExp && noPasses && (v.email || v.phone); }).map(v => (<div key={v.airtableId} className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100"><div><p className="font-bold text-slate-800">{v.firstName} {v.lastName}</p><p className="text-[11px] text-slate-400">{v.email} {v.phone ? `· ${v.phone}` : ''}</p><p className="text-[10px] text-purple-500 font-bold">{v.passType} · Referred by {v.referringProvider || 'N/A'} · {v.totalVisits} visit{v.totalVisits !== 1 ? 's' : ''}</p></div><div className="flex gap-2"><button onClick={() => setConvertingVisitor(v)} className="p-2 bg-[#8b5cf6] text-white rounded-lg shadow-md hover:bg-purple-700 transition-colors" title="Convert to Member"><Users size={16}/></button><button className="p-2 bg-[#1080ad] text-white rounded-lg shadow-md" title="Email"><Mail size={16}/></button><button className="p-2 bg-[#dd6d22] text-white rounded-lg shadow-md" title="Call"><Phone size={16}/></button></div></div>))}</div>
            </ProListCard>
          )}
        </div>)}

{activeTab === 'comped' && (() => {
  const compedPartners = corporatePartners.filter(cp => isCompedPartner(cp));
  const scoped = (mem) => {
    if (viewingCenter === 'both') return true;
    return !!(mem.center && mem.center.toLowerCase().includes(viewingCenter));
  };
  const rosterFor = (cp) => members
    .filter(mem => mem.sponsorName === cp.sponsorMatch && scoped(mem))
    .sort((a, b) => String(a.lastName || '').localeCompare(String(b.lastName || '')));
  const lastVisitFor = (mem) => {
    const full = ((mem.firstName || '') + ' ' + (mem.lastName || '')).toLowerCase().trim();
    let newest = null;
    visits.forEach(v => {
      if (!v.time || String(v.name || '').toLowerCase().trim() !== full) return;
      const d = new Date(v.time);
      if (isNaN(d.getTime())) return;
      if (!newest || d > newest) newest = d;
    });
    return newest;
  };
  // Anyone on a PHC/HCHF plan whose sponsor field is blank or points somewhere odd would
  // otherwise be invisible here. Collect them so a missing sponsor shows up as a to-do
  // instead of a person nobody can find.
  const compedMatches = compedPartners.map(cp => cp.sponsorMatch).filter(Boolean);
  const orphanComped = members.filter(mem => {
    const t = String(mem.type || '').toUpperCase();
    const isPhcPlan = t.indexOf('HD6') !== -1 || t.indexOf('HCHF') !== -1;
    if (!isPhcPlan || !scoped(mem)) return false;
    return compedMatches.indexOf(mem.sponsorName) === -1;
  }).sort((a, b) => String(a.lastName || '').localeCompare(String(b.lastName || '')));
  const allComped = compedPartners.reduce((acc, cp) => acc.concat(rosterFor(cp)), []).concat(orphanComped);
  // Search matches name, WC ID or plan. The tiles above stay as whole-tab totals; only the
  // rosters narrow, and the bar reports how many people matched.
  const compedQuery = compedSearch.trim().toLowerCase();
  const matchesComped = (mem) => {
    if (!compedQuery) return true;
    const hay = ((mem.firstName || '') + ' ' + (mem.lastName || '') + ' ' + (mem.id || '') + ' ' + (mem.type || '')).toLowerCase();
    return hay.indexOf(compedQuery) !== -1;
  };
  const shownFor = (cp) => rosterFor(cp).filter(matchesComped);
  const shownOrphans = orphanComped.filter(matchesComped);
  const shownCount = compedPartners.reduce((n, cp) => n + shownFor(cp).length, 0) + shownOrphans.length;
  const activeCount = allComped.filter(m => !m.inactive && m.status !== 'INACTIVE').length;
  const sinceCutoff = new Date(); sinceCutoff.setDate(sinceCutoff.getDate() - 30);
  const visitedRecently = allComped.filter(m => { const lv = lastVisitFor(m); return lv && lv >= sinceCutoff; }).length;

  return (
  <div className="space-y-6">
    <div className="mb-4">
      <h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">PHC / HCHF Memberships</h2>
      <p className="text-slate-600 font-medium">Comped memberships through Hospital District No. 6 and the Health Foundation. Nothing here is billed or invoiced.</p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Comped Members</p>
        <p className="text-2xl font-black text-[#001f3f]">{allComped.length}</p>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Active</p>
        <p className="text-2xl font-black text-[#16a34a]">{activeCount}</p>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Used In 30 Days</p>
        <p className="text-2xl font-black text-[#1080ad]">{visitedRecently}</p>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Billed</p>
        <p className="text-2xl font-black text-slate-400">$0</p>
      </div>
    </div>

    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
      <Search className="text-slate-400 shrink-0" size={18} />
      <input className="flex-1 outline-none text-sm font-medium text-[#001f3f] placeholder-slate-400" placeholder="Search by name, ID or plan..." value={compedSearch} onChange={e => setCompedSearch(e.target.value)} />
      {compedSearch && <button onClick={() => setCompedSearch('')} className="text-slate-400 hover:text-red-500 transition-colors"><X size={16}/></button>}
      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest shrink-0">{compedQuery ? shownCount + ' of ' + allComped.length : allComped.length + ' total'}</span>
    </div>

    {compedPartners.length === 0 && (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
        <p className="font-bold text-[#001f3f] mb-1">No comped sponsors found.</p>
        <p className="text-sm font-medium text-slate-600">This tab picks up any corporate partner whose name includes HD6, HCHF, PHC, Patterson or Health Foundation. If one is missing, check how it is spelled on the Corporate tab.</p>
      </div>
    )}

    {compedPartners.map(cp => {
      const roster = shownFor(cp);
      if (compedQuery && roster.length === 0) return null;
      return (
        <ProListCard key={cp.id} title={cp.name} actions={<span className="text-[10px] font-black text-[#dba51f] uppercase tracking-widest bg-yellow-50 border border-yellow-200 px-3 py-1 rounded-full">Comped · {roster.length} {roster.length === 1 ? 'person' : 'people'}</span>}>
          {roster.length === 0 ? (
            <p className="text-sm font-medium text-slate-600 italic">Nobody is currently sponsored by {cp.name}{viewingCenter !== 'both' ? ' at this center' : ''}.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-2 px-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">Name</th>
                    <th className="text-left py-2 px-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">ID</th>
                    <th className="text-left py-2 px-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">Center</th>
                    <th className="text-left py-2 px-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">Plan</th>
                    <th className="text-left py-2 px-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">Status</th>
                    <th className="text-left py-2 px-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">Last Visit</th>
                  </tr>
                </thead>
                <tbody>
                  {roster.map(mem => {
                    const lv = lastVisitFor(mem);
                    const isOut = mem.inactive || mem.status === 'INACTIVE';
                    return (
                      <tr key={mem.airtableId} className="border-b border-slate-100 last:border-0">
                        <td className="py-2 px-2 font-bold text-[#001f3f]">{mem.firstName} {mem.lastName}{mem.familyName ? <span className="ml-2 text-[10px] font-black text-[#f59e0b] uppercase tracking-widest">Family</span> : null}</td>
                        <td className="py-2 px-2 font-mono text-xs font-bold text-slate-700">{mem.id || '—'}</td>
                        <td className="py-2 px-2 font-medium text-slate-700">{mem.center || '—'}</td>
                        <td className="py-2 px-2 font-medium text-slate-700">{mem.type || '—'}</td>
                        <td className="py-2 px-2">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${isOut ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>{isOut ? 'Inactive' : 'Active'}</span>
                        </td>
                        <td className="py-2 px-2 font-medium text-slate-700">{lv ? lv.toLocaleDateString('en-US') : <span className="text-slate-500 italic">never</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </ProListCard>
      );
    })}

    {compedQuery && shownCount === 0 && (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
        <p className="font-bold text-[#001f3f] mb-1">No match for &ldquo;{compedSearch}&rdquo;.</p>
        <p className="text-sm font-medium text-slate-600">Searches names, WC IDs and plan names on this tab only.</p>
      </div>
    )}

    {shownOrphans.length > 0 && (
      <ProListCard title="Needs a sponsor set" actions={<span className="text-[10px] font-black text-[#dd6d22] uppercase tracking-widest bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">{shownOrphans.length} to fix</span>}>
        <p className="text-sm font-medium text-slate-600 mb-3">These members are on a PHC or HCHF plan but their Corporate Sponsor field is blank, so they do not show under either sponsor above. Open each one and set the sponsor.</p>
        <div className="space-y-1">
          {shownOrphans.map(mem => (
            <button key={mem.airtableId} onClick={() => { setSelectedMember(mem); setActiveTab('members'); }} className="w-full flex justify-between items-center bg-white rounded-lg px-3 py-2 border border-orange-100 hover:border-[#dd6d22] transition-colors text-left">
              <div>
                <p className="text-sm font-black text-[#001f3f]">{mem.firstName} {mem.lastName}</p>
                <p className="text-[11px] font-bold text-slate-600">{mem.id || 'no ID'} &middot; {mem.type || 'no plan'} &middot; {mem.center || 'no center'}</p>
              </div>
              <span className="text-[10px] font-black text-[#dd6d22] uppercase tracking-widest">Open &rarr;</span>
            </button>
          ))}
        </div>
      </ProListCard>
    )}
  </div>);
})()}

{activeTab === 'corporate' && (() => { 
  const payingPartners = corporatePartners.filter(c => !isCompedPartner(c));
  const SPLIT_CORPS = ['Harper Industries', 'USD 361', 'Harper County', 'SCTelcom', 'HD6', 'HCHF'];
  const isSplitPayer = (cp) => SPLIT_CORPS.some(sc => (cp.name || '').toLowerCase().includes(sc.toLowerCase()) || (cp.sponsorMatch || '').toLowerCase().includes(sc.toLowerCase()));
  const centerOfCharge = (c) => {
    const m = membersRef.current.find(x => x.airtableId === c.memberRecId);
    const ctr = (m && m.center) || '';
    return ctr.toLowerCase().includes('harper') ? 'Harper' : 'Anthony';
  };
  const chargesFor = (cp) => corpCharges.filter(c => c.companyId === cp.id && c.status !== 'Removed');
  // On a usage-based partner, a charge is only billable if that member actually came in that month.
  // Charges are still created for everyone each month; this decides which ones count.
  const chargeIsBillable = (cp, c) => {
    if (!cp || !cp.usageBased) return true;
    const kp = String(c.month || '').split('-');
    if (kp.length !== 2) return true;
    const kMo = parseInt(kp[0]) - 1, kYr = parseInt(kp[1]);
    if (isNaN(kMo) || isNaN(kYr)) return true;
    const mem = members.find(x => x.airtableId === c.memberRecId);
    if (!mem) return false;
    const full = (mem.firstName + ' ' + mem.lastName).toLowerCase();
    return visits.some(v => {
      if (!v.time || String(v.name || '').toLowerCase() !== full) return false;
      const d = new Date(v.time);
      return d.getFullYear() === kYr && d.getMonth() === kMo;
    });
  };
  const owedFor = (cp) => chargesFor(cp).filter(c => c.status === 'Owed' && chargeIsBillable(cp, c));
  const owedTotal = (cp) => owedFor(cp).reduce((s, c) => s + c.amount, 0);
  const owedMonths = (cp) => Array.from(new Set(owedFor(cp).map(c => c.month))).sort(monthSort);

  const markMonthPaid = async (cp, mo, ctr) => {
    const allRows = chargesFor(cp).filter(c => c.month === mo && c.status === 'Owed' && (!ctr || centerOfCharge(c) === ctr));
    const rows = allRows.filter(c => chargeIsBillable(cp, c));
    const notBilled = allRows.filter(c => !chargeIsBillable(cp, c));
    if (!rows.length && !notBilled.length) return;
    const total = rows.reduce((s, c) => s + c.amount, 0);
    const how = window.prompt('How did ' + cp.name + ' pay ' + monthLabel(mo) + (ctr ? ' - ' + ctr + ' side' : '') + '? ($' + total.toFixed(2) + ')\n\nCheck number, ACH, cash, etc.', 'Check');
    if (how === null) return;
    const todayISO = new Date().toLocaleDateString('en-CA');
    const whenRaw = window.prompt('What date did they pay?\n\nUse MM/DD/YYYY, or leave it as today.', new Date().toLocaleDateString('en-US'));
    if (whenRaw === null) return;
    let today = todayISO;
    if (whenRaw.trim()) {
      const d = new Date(whenRaw.trim());
      if (isNaN(d.getTime())) { alert('That date did not make sense. Use MM/DD/YYYY.'); return; }
      today = d.toLocaleDateString('en-CA');
    }
    const payNote = window.prompt('Anything to note about this payment? (optional)\n\nFor example: Oct dues, partial payment, paid with Sept.', '');
    if (payNote === null) return;
    try {
      const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updates: rows.map(r => ({ recordId: r.airtableId, status: 'Paid', paidDate: today, paymentMethod: how, notes: payNote.trim() || r.notes })).concat(notBilled.map(r => ({ recordId: r.airtableId, status: 'Removed', notes: 'Not billed - no visits that month (usage-based)' }))) }) });
      const j = await res.json();
      if (!j.success) { alert('Could not mark paid: ' + (j.error || 'unknown error')); return; }
      setCorpCharges(prev => prev.map(c => notBilled.some(r => r.airtableId === c.airtableId) ? Object.assign({}, c, { status: 'Removed' }) : rows.some(r => r.airtableId === c.airtableId) ? Object.assign({}, c, { status: 'Paid', paidDate: today, paymentMethod: how }) : c));
      writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name, action: 'Marked a month paid', fields: monthLabel(mo) + (ctr ? ' (' + ctr + ')' : '') + ': $' + total.toFixed(2) + ' - ' + how + ' on ' + today + (payNote.trim() ? ' - ' + payNote.trim() : ''), notes: '' });
      showToast(cp.name + ' - ' + monthLabel(mo) + (ctr ? ' ' + ctr : '') + ' marked paid.', 'success', 4000);
    } catch (e) { alert('Network error.'); }
  };

  const addOwedMonth = async (cp) => {
    const mo = window.prompt('Which month does ' + cp.name + ' still owe?\n\nUse MM-YYYY, for example 09-2026.', '');
    if (mo === null) return;
    if (!/^\d{2}-\d{4}$/.test(mo.trim())) { alert('Use MM-YYYY, for example 09-2026.'); return; }
    const key = mo.trim();
    if (chargesFor(cp).some(c => c.month === key)) {
      if (!window.confirm(monthLabel(key) + ' already has charges for ' + cp.name + '.\n\nAdd more anyway?')) return;
    }
    const how = window.prompt('How do you want to enter ' + monthLabel(key) + '?\n\n1. A balance - just the total they owe\n2. Member by member - a line for each person at their rate\n\nType 1 or 2.', '1');
    if (how === null) return;

    if (how.trim() === '1') {
      const amt = window.prompt('What does ' + cp.name + ' owe for ' + monthLabel(key) + '?', '');
      if (amt === null) return;
      const total = parseFloat(String(amt).replace(/[^0-9.]/g, ''));
      if (isNaN(total) || total <= 0) { alert('Enter a dollar amount.'); return; }
      let ctr = '';
      if (isSplitPayer(cp)) {
        const side = window.prompt(cp.name + ' bills each center separately.\n\nWhich side is this $' + total.toFixed(2) + ' for?\n\nType A for Anthony or H for Harper.', 'A');
        if (side === null) return;
        ctr = side.trim().toUpperCase().startsWith('H') ? 'Harper' : 'Anthony';
      }
      const note = window.prompt('Anything to note about it? (optional)', 'Balance entered by hand');
      if (note === null) return;
      const anyMember = membersRef.current.find(m => m.sponsorName === cp.sponsorMatch && (!ctr || ((m.center || '').toLowerCase().includes('harper') ? 'Harper' : 'Anthony') === ctr));
      const rows = [{
        companyId: cp.id,
        memberRecId: anyMember ? anyMember.airtableId : '',
        memberName: (ctr ? ctr + ' balance' : 'Balance') + ' - ' + monthLabel(key),
        month: key,
        amount: total,
        status: 'Owed',
        notes: note || 'Balance entered by hand'
      }];
      try {
        const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ create: rows }) });
        const j = await res.json();
        if (!j.success) { alert('Could not add: ' + (j.error || 'unknown error')); return; }
        await loadCorpCharges();
        writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name, action: 'Added a balance owed', fields: monthLabel(key) + (ctr ? ' (' + ctr + ')' : '') + ': $' + total.toFixed(2) + (note ? ' - ' + note : ''), notes: '' });
        showToast('Added $' + total.toFixed(2) + ' for ' + monthLabel(key) + '.', 'success', 4000);
      } catch (e) { alert('Network error.'); }
      return;
    }

    const mems = membersRef.current.filter(m => m.sponsorName === cp.sponsorMatch);
    if (!mems.length) { alert('No members are linked to ' + cp.name + '.'); return; }
    const who = window.prompt('Who was it for?\n\n' + mems.map((m, i) => (i + 1) + '. ' + m.firstName + ' ' + m.lastName).join('\n') + '\n\nType a number, or "all" for everyone.', 'all');
    if (who === null) return;
    const picked = who.trim().toLowerCase() === 'all' ? mems : [mems[parseInt(who) - 1]].filter(Boolean);
    if (!picked.length) { alert('That was not one of the numbers.'); return; }
    const rows = picked.map(m => ({ companyId: cp.id, memberRecId: m.airtableId, memberName: (m.firstName || '') + ' ' + (m.lastName || '') + (m.id ? ' (' + m.id + ')' : ''), month: key, amount: parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0, status: 'Owed', notes: 'Added by hand' })).filter(r => r.amount > 0);
    if (!rows.length) { alert('Nobody picked has a rate above $0.'); return; }
    try {
      const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ create: rows }) });
      const j = await res.json();
      if (!j.success) { alert('Could not add: ' + (j.error || 'unknown error')); return; }
      await loadCorpCharges();
      writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name, action: 'Added a month owed', fields: monthLabel(key) + ': ' + rows.length + ' charge(s)', notes: '' });
      showToast('Added ' + monthLabel(key) + ' for ' + rows.length + ' member(s).', 'success', 4000);
    } catch (e) { alert('Network error.'); }
  };

  const markMonthUnpaid = async (cp, mo, ctr) => {
    const rows = chargesFor(cp).filter(c => c.month === mo && c.status === 'Paid' && (!ctr || centerOfCharge(c) === ctr));
    if (!rows.length) return;
    const total = rows.reduce((s, c) => s + c.amount, 0);
    if (!window.confirm('Put ' + monthLabel(mo) + (ctr ? ' - ' + ctr : '') + ' back to unpaid for ' + cp.name + '?\n\n$' + total.toFixed(2) + ' across ' + rows.length + ' line' + (rows.length === 1 ? '' : 's') + ' will show as owed again.')) return;
    try {
      const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updates: rows.map(r => ({ recordId: r.airtableId, status: 'Owed', paidDate: '', paymentMethod: '', notes: 'Payment undone' })) }) });
      const j = await res.json();
      if (!j.success) { alert('Could not undo: ' + (j.error || 'unknown error')); return; }
      await loadCorpCharges();
      writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name + (ctr ? ' (' + ctr + ')' : ''), action: 'Undid a payment', fields: monthLabel(mo) + ': $' + total.toFixed(2) + ' back to owed', notes: '' });
      showToast(monthLabel(mo) + ' is owed again.', 'success', 4000);
    } catch (e) { alert('Network error - nothing was changed.'); }
  };

  const clearCredit = async (cp, ctr) => {
    const rows = chargesFor(cp).filter(c => c.status === 'Credit' && (!ctr || (c.memberName || '').indexOf(ctr) === 0));
    if (!rows.length) return;
    const amt = rows.reduce((s, c) => s + Math.abs(c.amount), 0);
    if (!window.confirm('Remove the $' + amt.toFixed(2) + ' credit' + (ctr ? ' on the ' + ctr + ' side' : '') + ' for ' + cp.name + '?')) return;
    try {
      const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updates: rows.map(r => ({ recordId: r.airtableId, status: 'Removed', notes: 'Credit cleared by hand' })) }) });
      const j = await res.json();
      if (!j.success) { alert('Could not clear it: ' + (j.error || 'unknown error')); return; }
      await loadCorpCharges();
      writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name + (ctr ? ' (' + ctr + ')' : ''), action: 'Cleared a credit', fields: '$' + amt.toFixed(2), notes: '' });
      showToast('Credit removed.', 'success', 3000);
    } catch (e) { alert('Network error.'); }
  };

  const creditFor = (cp, ctr) => chargesFor(cp)
    .filter(c => c.status === 'Credit' && (!ctr || (c.memberName || '').indexOf(ctr) === 0))
    .reduce((s, c) => s + Math.abs(c.amount), 0);

  const recordPayment = async (cp, ctr) => {
    const owedRows = chargesFor(cp).filter(c => c.status === 'Owed' && chargeIsBillable(cp, c) && (!ctr || centerOfCharge(c) === ctr))
      .sort((a, b) => {
        const pa = String(a.month).split('-'), pb = String(b.month).split('-');
        return (parseInt(pa[1]) - parseInt(pb[1])) || (parseInt(pa[0]) - parseInt(pb[0]));
      });
    const owedTotalNow = owedRows.reduce((s, c) => s + c.amount, 0);
    const creditNow = creditFor(cp, ctr);

    const amtRaw = window.prompt(
      'Record a payment from ' + cp.name + (ctr ? ' - ' + ctr + ' side' : '') + '.\n\n' +
      'Currently owed: $' + owedTotalNow.toFixed(2) +
      (creditNow ? '\nCredit on file: $' + creditNow.toFixed(2) : '') +
      '\n\nHow much did they send?', '');
    if (amtRaw === null) return;
    const paid = parseFloat(String(amtRaw).replace(/[^0-9.]/g, ''));
    if (isNaN(paid) || paid <= 0) { alert('Enter a dollar amount.'); return; }

    const how = window.prompt('How did they pay?\n\nCheck number, ACH, cash, etc.', 'Check');
    if (how === null) return;
    const whenRaw = window.prompt('What date did they pay?\n\nUse MM/DD/YYYY, or leave it as today.', new Date().toLocaleDateString('en-US'));
    if (whenRaw === null) return;
    let payDate = new Date().toLocaleDateString('en-CA');
    if (whenRaw.trim()) {
      const d = new Date(whenRaw.trim());
      if (isNaN(d.getTime())) { alert('That date did not make sense. Use MM/DD/YYYY.'); return; }
      payDate = d.toLocaleDateString('en-CA');
    }
    const note = window.prompt('Anything to note? (optional)\n\nFor example: Sept and Oct together, short payment.', '');
    if (note === null) return;

    // the money plus any credit already on file, applied oldest month first
    let pot = paid + creditNow;
    const updates = [];
    const creates = [];
    const covered = [];
    for (const row of owedRows) {
      if (pot <= 0) break;
      if (pot >= row.amount) {
        pot -= row.amount;
        updates.push({ recordId: row.airtableId, status: 'Paid', paidDate: payDate, paymentMethod: how, notes: note.trim() || row.notes });
        covered.push(row.month);
      } else {
        // part of this line is covered — split it so the books still add up
        const remainder = Number((row.amount - pot).toFixed(2));
        const part = Number(pot.toFixed(2));
        updates.push({ recordId: row.airtableId, amount: part, status: 'Paid', paidDate: payDate, paymentMethod: how, notes: (note.trim() ? note.trim() + ' - ' : '') + 'partial payment' });
        creates.push({ companyId: cp.id, memberRecId: row.memberRecId, memberName: row.memberName, month: row.month, amount: remainder, status: 'Owed', notes: 'Remainder after a partial payment' });
        pot = 0;
        covered.push(row.month);
      }
    }
    // any credit already on file has now been spent
    const oldCredits = chargesFor(cp).filter(c => c.status === 'Credit' && (!ctr || (c.memberName || '').indexOf(ctr) === 0));
    oldCredits.forEach(c => updates.push({ recordId: c.airtableId, status: 'Removed', notes: 'Applied to a payment on ' + payDate }));
    // and whatever is left over becomes a new credit
    const leftover = Number(pot.toFixed(2));
    if (leftover > 0) {
      creates.push({ companyId: cp.id, memberRecId: (owedRows[0] && owedRows[0].memberRecId) || '', memberName: (ctr ? ctr + ' credit on account' : 'Credit on account'), month: monthKey(), amount: leftover, status: 'Credit', notes: 'Overpayment on ' + payDate + (note.trim() ? ' - ' + note.trim() : '') });
    }

    try {
      if (updates.length) {
        const r1 = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updates }) });
        const j1 = await r1.json();
        if (!j1.success) { alert('Could not apply the payment: ' + (j1.error || 'unknown error')); return; }
      }
      if (creates.length) {
        const r2 = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ create: creates }) });
        const j2 = await r2.json();
        if (!j2.success) { alert('Payment applied, but a follow-up line failed: ' + (j2.error || 'unknown error')); }
      }
      await loadCorpCharges();
      const months = Array.from(new Set(covered)).map(monthLabel);
      writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name + (ctr ? ' (' + ctr + ')' : ''), action: 'Recorded a payment',
        fields: '$' + paid.toFixed(2) + ' ' + how + ' on ' + payDate + (months.length ? ' - covered ' + months.join(', ') : '') + (leftover > 0 ? ' - $' + leftover.toFixed(2) + ' credit left' : '') + (note.trim() ? ' - ' + note.trim() : ''), notes: '' });
      alert('Payment recorded.\n\n$' + paid.toFixed(2) + (creditNow ? ' plus $' + creditNow.toFixed(2) + ' credit' : '') +
        (months.length ? '\nCovered: ' + months.join(', ') : '\nNothing was owed.') +
        (leftover > 0 ? '\nLeft over: $' + leftover.toFixed(2) + ' credit, applied to their next charges.' : ''));
    } catch (e) { alert('Network error - nothing was changed.'); }
  };

  const editCharge = async (cp, c) => {
    const what = window.prompt(c.memberName + ' - ' + monthLabel(c.month) + '\n\nType a new amount, or type REMOVE to take this charge off the bill.', String(c.amount));
    if (what === null) return;
    const today = new Date().toLocaleDateString('en-CA');
    if (what.trim().toUpperCase() === 'REMOVE') {
      const why = window.prompt('Why is this coming off? (recorded in the change log)', '');
      if (why === null) return;
      const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: c.airtableId, status: 'Removed', notes: why }) });
      const j = await res.json();
      if (!j.success) { alert('Could not remove: ' + (j.error || 'unknown error')); return; }
      setCorpCharges(prev => prev.map(x => x.airtableId === c.airtableId ? Object.assign({}, x, { status: 'Removed', notes: why }) : x));
      writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name, action: 'Removed a charge', fields: c.memberName + ' - ' + monthLabel(c.month) + ' - $' + c.amount.toFixed(2) + ' - ' + why, notes: '' });
      showToast('Charge removed.', 'success', 3000);
      return;
    }
    const amt = parseFloat(what);
    if (isNaN(amt) || amt < 0) { alert('Enter a number, or REMOVE.'); return; }
    const res = await window.fetch('/api/save-corporate-charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: c.airtableId, amount: amt }) });
    const j = await res.json();
    if (!j.success) { alert('Could not change the amount: ' + (j.error || 'unknown error')); return; }
    setCorpCharges(prev => prev.map(x => x.airtableId === c.airtableId ? Object.assign({}, x, { amount: amt }) : x));
    writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: cp.name, action: 'Changed a charge amount', fields: c.memberName + ' - ' + monthLabel(c.month) + ': $' + c.amount.toFixed(2) + ' -> $' + amt.toFixed(2), notes: '' });
    showToast('Amount updated.', 'success', 3000);
  };

  const isCustomRange = reportMonth === 'custom';
          let periodStr, yearStr, y, targetMonths = [], displayPeriod = '';
          let rangeStart = null, rangeEnd = null;
          if (isCustomRange) {
            rangeStart = new Date(customRangeStart + 'T00:00:00');
            rangeEnd = new Date(customRangeEnd + 'T23:59:59');
            y = rangeStart.getFullYear();
            const monthSet = new Set();
            for (let d = new Date(rangeStart); d <= rangeEnd; d.setDate(d.getDate() + 1)) {
              monthSet.add(d.getFullYear() + '-' + d.getMonth());
            }
            targetMonths = Array.from(monthSet).filter(k => k.startsWith(y + '-')).map(k => parseInt(k.split('-')[1])).sort((a, b) => a - b);
            const fmt = (dt) => dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            displayPeriod = fmt(rangeStart) + ' — ' + fmt(rangeEnd);
          } else {
            [periodStr, yearStr] = reportMonth.split('-');
            y = parseInt(yearStr);
            if (periodStr.startsWith('Q')) { const q = parseInt(periodStr.replace('Q', '')); targetMonths = [ (q-1)*3, (q-1)*3 + 1, (q-1)*3 + 2 ]; displayPeriod = `Q${q} ${y}`; } else { targetMonths = [ parseInt(periodStr) - 1 ]; displayPeriod = new Date(y, targetMonths[0]).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); }
          }
          
          const isInPeriod = (dateValue) => {
            if (!dateValue) return false;
            const d = (dateValue instanceof Date) ? dateValue : new Date(typeof dateValue === 'string' && dateValue.length === 10 ? dateValue + 'T12:00:00' : dateValue);
            if (isNaN(d.getTime())) return false;
            if (isCustomRange) return d >= rangeStart && d <= rangeEnd;
            return d.getFullYear() === y && targetMonths.includes(d.getMonth());
          };
          const currentPeriodVisits = visits.filter(v => { if (!v.time) return false; const d = new Date(v.time); return d.getFullYear() === y && targetMonths.includes(d.getMonth()); });
          return (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4"><div><h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Corporate Partners</h2><p className="text-slate-400 font-medium">Manage corporate sponsorships and billing rosters.</p><button onClick={() => { loadCorpCharges().then(cs => generateThisMonth(cs, true)); }} className="mt-2 bg-white border border-slate-200 text-[#001f3f] px-4 py-1.5 rounded-lg font-bold text-xs shadow-sm hover:bg-slate-50">{generatingCharges ? 'Working...' : 'Generate this month\'s charges'}</button></div><div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200"><PeriodSelector value={reportMonth} onChange={(e) => setReportMonth(e.target.value)} customStart={customRangeStart} customEnd={customRangeEnd} onCustomStartChange={(e) => setCustomRangeStart(e.target.value)} onCustomEndChange={(e) => setCustomRangeEnd(e.target.value)} /></div></div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
              <Search className="text-slate-300 shrink-0" size={18} />
              <input className="flex-1 outline-none text-sm font-medium text-[#001f3f] placeholder-slate-300" placeholder="Search corporate partners..." value={corpSearch} onChange={e => setCorpSearch(e.target.value)} />
              {corpSearch && <button onClick={() => setCorpSearch('')} className="text-slate-300 hover:text-red-400 transition-colors"><X size={16}/></button>}
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest shrink-0">{payingPartners.filter(c => c.name.toLowerCase().includes(corpSearch.toLowerCase())).length} of {payingPartners.length}</span>
            </div>
            <div className="space-y-3">
              {payingPartners.filter(c => c.name.toLowerCase().includes(corpSearch.toLowerCase())).length === 0 && (
                <div className="text-center py-12 text-slate-400 font-medium italic">No corporate partners match your search.</div>
              )}
              {payingPartners.filter(c => c.name.toLowerCase().includes(corpSearch.toLowerCase())).map(corp => {
                 const isUsageBased = !!corp.usageBased;
                 const corpMembers = members.filter(mem => mem.sponsorName === corp.sponsorMatch);
                 let totalOwed = 0; let totalPeriodVisits = 0;
                 var famPrimary = {}; corpMembers.forEach(function(cm) { if (cm.familyName) { var cmRate = parseFloat(String(cm.monthlyRate).replace(/[^0-9.]/g, '')) || 0; var cur = famPrimary[cm.familyName]; if (!cur) { famPrimary[cm.familyName] = { id: cm.airtableId, rate: cmRate, flagged: !!cm.familyPrimary }; } else if (cm.familyPrimary && !cur.flagged) { famPrimary[cm.familyName] = { id: cm.airtableId, rate: cmRate, flagged: true }; } else if (!cur.flagged && cmRate > cur.rate) { famPrimary[cm.familyName] = { id: cm.airtableId, rate: cmRate, flagged: false }; } } }); const chargeInPeriod = (c) => {
                   const kp = String(c.month || '').split('-');
                   if (kp.length !== 2) return false;
                   const kMo = parseInt(kp[0]) - 1, kYr = parseInt(kp[1]);
                   if (isNaN(kMo) || isNaN(kYr)) return false;
                   if (isCustomRange && rangeStart && rangeEnd) {
                     const d = new Date(kYr, kMo, 1);
                     return d >= new Date(rangeStart.getFullYear(), rangeStart.getMonth(), 1) && d <= rangeEnd;
                   }
                   return kYr === y && targetMonths.includes(kMo);
                 };
                 // What a company is billed comes from the saved charge rows, not from who happens
                 // to be sponsored today. Someone who left still owes for the months they were here,
                 // and a month that was never generated bills nothing.
                 const periodCharges = corpCharges.filter(c => c.companyId === corp.id && c.status !== 'Removed' && c.status !== 'Credit' && chargeInPeriod(c));
                 const visitsFor = (mem) => mem ? currentPeriodVisits.filter(v => v.name.toLowerCase() === (mem.firstName + ' ' + mem.lastName).toLowerCase()) : [];
                 const chargeCounts = (c) => {
                   if (!isUsageBased) return true;
                   const mem = members.find(x => x.airtableId === c.memberRecId);
                   const kp = String(c.month || '').split('-');
                   const kMo = parseInt(kp[0]) - 1, kYr = parseInt(kp[1]);
                   return visitsFor(mem).some(v => { const d = new Date(v.time); return d.getFullYear() === kYr && d.getMonth() === kMo; });
                 };
                 const billedIds = Array.from(new Set(periodCharges.map(c => c.memberRecId).filter(Boolean)));
                 const rosterIds = corpMembers.map(m => m.airtableId);
                 const everyoneIds = Array.from(new Set(rosterIds.concat(billedIds)));
                 const enrichedMembers = everyoneIds.map(id => {
                   const mem = members.find(x => x.airtableId === id);
                   const mine = periodCharges.filter(c => c.memberRecId === id);
                   const counted = mine.filter(chargeCounts);
                   const memVisits = visitsFor(mem);
                   totalPeriodVisits += memVisits.length;
                   const memberOwed = counted.reduce((s, c) => s + c.amount, 0);
                   const activeMonthsCount = Array.from(new Set(counted.map(c => c.month))).length;
                   totalOwed += memberOwed;
                   const fallbackName = (mine[0] && mine[0].memberName) || 'Former member';
                   const base = mem || { airtableId: id, firstName: fallbackName, lastName: '', id: '', type: 'FORMER', status: 'INACTIVE', center: '', familyName: '', monthlyRate: '0' };
                   return Object.assign({}, base, { periodVisits: memVisits.length, memberOwed, activeMonthsCount, noLongerEnrolled: !mem });
                 }).sort((a, b) => (b.memberOwed - a.memberOwed) || String(a.lastName || '').localeCompare(String(b.lastName || '')));
                 const activeMembersCount = enrichedMembers.filter(m => m.memberOwed > 0 || m.status === 'ACTIVE').length;
                 const isInternal = corp.name.toUpperCase().includes('HD6') || corp.name.toUpperCase().includes('HCHF') || corp.sponsorMatch.toUpperCase().includes('HD6') || corp.sponsorMatch.toUpperCase().includes('HCHF');
                 const splitCorpNames = ['Harper Industries', 'USD 361', 'Harper County'];
                 const isSplitPaid = splitCorpNames.some(sc => corp.name.toLowerCase().includes(sc.toLowerCase()) || corp.sponsorMatch.toLowerCase().includes(sc.toLowerCase()));
                 const paidMatch = corp.paidMonths ? corp.paidMonths.split(',').find(str => str.startsWith(reportMonth)) : null;
                 const paidMatchHarper = corp.paidMonthsHarper ? corp.paidMonthsHarper.split(',').find(str => str.startsWith(reportMonth)) : null;
                 const paidMatchAnthony = corp.paidMonthsAnthony ? corp.paidMonthsAnthony.split(',').find(str => str.startsWith(reportMonth)) : null;
                 const corpOwedRows = corpCharges.filter(c => c.companyId === corp.id && c.status === 'Owed' && chargeIsBillable(corp, c));
                 const corpOwedTotal = corpOwedRows.reduce((s, c) => s + c.amount, 0);
                 const corpOwedMonthCount = Array.from(new Set(corpOwedRows.map(c => c.month))).length;
                 const isPaidHarper = isInternal || !!paidMatchHarper;
                 const isPaidAnthony = isInternal || !!paidMatchAnthony;
                 const isPaid = isSplitPaid ? (isPaidHarper && isPaidAnthony) : (isInternal || !!paidMatch);
                 const corpPayMethod = paidMatch && paidMatch.includes(':') ? paidMatch.split(':')[1] : '';
                 const corpPayMethodHarper = paidMatchHarper && paidMatchHarper.includes(':') ? paidMatchHarper.split(':')[1] : '';
                 const corpPayMethodAnthony = paidMatchAnthony && paidMatchAnthony.includes(':') ? paidMatchAnthony.split(':')[1] : '';
                 const togglePayment = async (targetCenter) => {
                   if (isSplitPaid && targetCenter) {
                     const fieldKey = targetCenter === 'harper' ? 'paidMonthsHarper' : 'paidMonthsAnthony';
                     const airtableField = targetCenter === 'harper' ? 'Paid Months Harper' : 'Paid Months Anthony';
                     const currentValue = corp[fieldKey] || '';
                     const currentlyPaid = targetCenter === 'harper' ? isPaidHarper : isPaidAnthony;
                     if (currentlyPaid) {
                       const newValue = currentValue.split(',').filter(mn => !mn.startsWith(reportMonth)).join(',');
                       setCorporatePartners(prev => prev.map(c => c.id === corp.id ? { ...c, [fieldKey]: newValue } : c));
                       try { await logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corp.id, [airtableField]: newValue }) }); } catch (err) { alert('Failed to sync payment status to Airtable.'); }
                     } else {
                       setCorpPaymentModal({ ...corp, reportMonth, displayPeriod, splitCenter: targetCenter });
                     }
                   } else {
                     if (isPaid) {
                       let newPaidMonths = corp.paidMonths || '';
                       newPaidMonths = newPaidMonths.split(',').filter(mn => !mn.startsWith(reportMonth)).join(',');
                       setCorporatePartners(prev => prev.map(c => c.id === corp.id ? { ...c, paidMonths: newPaidMonths } : c));
                       try { await logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corp.id, paidMonths: newPaidMonths }) }); } catch (err) { alert('Failed to sync payment status to Airtable.'); }
                     } else {
                       setCorpPaymentModal({ ...corp, reportMonth, displayPeriod });
                     }
                   }
                 };
                 const downloadCSV = () => { if (corpMembers.length === 0) { alert('No employees enrolled for this partner.'); return; } const headers = ["Employee Name", "Member ID", "Plan Type", "Period Visits", "Months Billed", "Total Billed"]; const rows = enrichedMembers.map(mem => `"${mem.firstName} ${mem.lastName}","${mem.id}","${mem.type}","${mem.periodVisits}","${mem.activeMonthsCount}","$${mem.memberOwed.toFixed(2)}"`); rows.push(`"","","","","",""`); rows.push(`"","","","","TOTAL DUE:","$${totalOwed.toFixed(2)}"`); const csv = [headers.join(','), ...rows].join('\n'); const b = new Blob([csv],{type:'text/csv'}); const u = window.URL.createObjectURL(b); const a = document.createElement('a'); a.href=u; a.download=`${corp.name.replace(/\s+/g, '_')}_Invoice_${reportMonth}.csv`; a.click(); window.URL.revokeObjectURL(u); };
                 const printInvoiceForCenter = (targetCenter) => { if (corpMembers.length === 0) { alert('No employees enrolled for this partner.'); return; } const isHarper = targetCenter === 'harper'; const centerName = isHarper ? 'Harper Wellness Center' : 'Anthony Wellness Center'; const centerAddr = isHarper ? '615 W 12th St, Harper, KS 67058' : '309 W Main St, Anthony, KS 67003'; const centerPhone = isHarper ? '(620) 896-1202' : '(620) 842-5190'; const directorName = isHarper ? 'Patrick Johnson' : 'Deanna Smithhisler'; const splitCorps = ['Harper Industries', 'USD 361', 'Harper County'];                      const isSplitCorp = splitCorps.some(sc => corp.name.toLowerCase().includes(sc.toLowerCase()) || corp.sponsorMatch.toLowerCase().includes(sc.toLowerCase()));                      const buildRow = (mem) => `<tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${mem.firstName} ${mem.lastName}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-family: monospace; color: #64748b;">${mem.id}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${mem.type}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center; font-weight: bold; color: ${mem.periodVisits > 0 ? '#1080ad' : '#94a3b8'};">${mem.periodVisits}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;">${mem.activeMonthsCount}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: ${mem.memberOwed > 0 ? '#16a34a' : '#94a3b8'};">$${mem.memberOwed.toFixed(2)}</td></tr>`;                      let rows = '';                      if (isSplitCorp) {                        const anthonyMems = enrichedMembers.filter(em => em.center && em.center.toLowerCase().includes('anthony'));                        const harperMems = enrichedMembers.filter(em => em.center && em.center.toLowerCase().includes('harper'));                        if (anthonyMems.length > 0) { rows += `<tr><td colspan="6" style="padding: 12px 10px 6px; font-weight: 900; color: #1080ad; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 2px solid #1080ad; background: #f0f9ff;">Anthony Wellness Center (${anthonyMems.length})</td></tr>` + anthonyMems.map(buildRow).join('') + `<tr><td colspan="5" style="padding: 8px 10px; text-align: right; font-weight: 700; color: #64748b; font-size: 11px;">Anthony Subtotal:</td><td style="padding: 8px 10px; text-align: right; font-weight: 900; color: #1080ad;">$${anthonyMems.reduce((s,m) => s + m.memberOwed, 0).toFixed(2)}</td></tr>`; }                        if (harperMems.length > 0) { rows += `<tr><td colspan="6" style="padding: 12px 10px 6px; font-weight: 900; color: #dd6d22; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 2px solid #dd6d22; background: #fff7ed;">Harper Wellness Center (${harperMems.length})</td></tr>` + harperMems.map(buildRow).join('') + `<tr><td colspan="5" style="padding: 8px 10px; text-align: right; font-weight: 700; color: #64748b; font-size: 11px;">Harper Subtotal:</td><td style="padding: 8px 10px; text-align: right; font-weight: 900; color: #dd6d22;">$${harperMems.reduce((s,m) => s + m.memberOwed, 0).toFixed(2)}</td></tr>`; }                      } else {                        rows = enrichedMembers.map(buildRow).join('');                      } const addressBlock = corp.address ? `${corp.address}<br/>${corp.city}, ${corp.state} ${corp.zip}` : 'Address not on file'; const html = `<!DOCTYPE html><html><head><title>Corporate Invoice - ${corp.name} - ${displayPeriod}</title><style>@media print{body{margin:0}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0;padding:40px}.hdr{background:#003d6b;padding:20px 44px;display:flex;justify-content:space-between;align-items:center;border-radius:8px 8px 0 0}.hdr-logo{height:40px}.hdr-text{text-align:right;color:white}.hdr-title{font-size:24px;font-weight:900;margin:0}.hdr-sub{font-size:12px;color:#8bb8d9;margin-top:4px;line-height:1.4}.accent{height:4px;background:linear-gradient(to right,#dba51f,#dd6d22);margin-bottom:40px}.bill-to{margin-bottom:30px}.bill-to h2{margin:0 0 5px 0;font-size:14px;color:#64748b;text-transform:uppercase;letter-spacing:1px}.bill-to p{margin:0;font-size:18px;font-weight:900;color:#003d6b}.summary{display:flex;gap:40px;margin-bottom:30px;background:#f8fafc;padding:20px;border-radius:8px;border:1px solid #e2e8f0}.sum-box{text-align:left}.sum-lbl{font-size:10px;font-weight:bold;color:#64748b;text-transform:uppercase;letter-spacing:1px}.sum-val{font-size:24px;font-weight:900;color:#003d6b;margin-top:5px}.sum-val.due{color:#16a34a}table{width:100%;border-collapse:collapse;margin-bottom:30px;font-size:12px}th{background:#003d6b;color:white;text-align:left;padding:12px 10px;font-size:10px;text-transform:uppercase;letter-spacing:1px}th.right{text-align:right}th.center{text-align:center}.total-row td{background:#fff;border-top:2px solid #003d6b;padding-top:20px;font-size:14px}.total-lbl{text-align:right;font-weight:900;color:#1e293b;text-transform:uppercase}.total-val{font-size:20px;font-weight:900;color:#16a34a;text-align:right}.sign{margin-top:40px;font-size:14px}.sign-name{font-weight:bold;color:#003d6b;margin-top:5px}.sign-title{color:#64748b;font-size:12px}</style></head><body><div class="hdr"><img src="${LOGO_URL}" class="hdr-logo" /><div class="hdr-text"><h1 class="hdr-title">Corporate Invoice</h1><div class="hdr-sub">${centerName}<br/>${centerAddr} | ${centerPhone}</div></div></div><div class="accent"></div><div class="bill-to"><h2>Billed To:</h2><p>${corp.name}</p><p style="font-size: 14px; font-weight: normal; color: #475569; margin-top: 4px;">Attn: ${corp.contactName || 'Benefits Administrator'}<br/>${addressBlock}</p></div><div class="summary"><div class="sum-box"><div class="sum-lbl">Billing Period</div><div class="sum-val" style="font-size: 18px;">${displayPeriod}</div></div><div class="sum-box"><div class="sum-lbl">${isUsageBased ? 'Active Employees' : 'Total Enrolled'}</div><div class="sum-val" style="font-size: 18px;">${activeMembersCount}</div></div><div class="sum-box"><div class="sum-lbl">Total Amount Due</div><div class="sum-val due" style="font-size: 18px;">$${totalOwed.toFixed(2)}</div></div></div><table><thead><tr><th>Employee Name</th><th>Member ID</th><th>Plan Type</th><th class="center">Period Visits</th><th class="center">Months Billed</th><th class="right">Amount Billed</th></tr></thead><tbody>${rows}</tbody><tfoot><tr class="total-row"><td colspan="5" class="total-lbl">Total Corporate Responsibility:</td><td class="total-val">$${totalOwed.toFixed(2)}</td></tr></tfoot></table><div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:6px;padding:16px;margin-top:20px;font-size:11px;color:#475569;line-height:1.8"><strong style="color:#003d6b">Payment Instructions:</strong><br/>Make checks payable to <strong>Patterson Health Center</strong><br/>Mail to: <strong>Patterson Health Center</strong>, Attn: ${centerName}, 485 N. KS HWY 2, Anthony, KS 67003</div><div class="sign"><p>Thank you for partnering with Patterson Health Center to keep your team healthy!</p><div class="sign-name">${directorName}</div><div class="sign-title">Director, ${centerName}</div></div></body></html>`; const w = window.open('', '_blank'); w.document.write(html); w.document.close(); setTimeout(() => w.print(), 500); };
                 return (
                   <div key={corp.id} className={`bg-white rounded-2xl shadow-sm border transition-all ${isPaid ? 'border-green-300' : 'border-slate-200'}`}>
                     {/* COMPACT HEADER ROW — always visible */}
                     <button onClick={() => setExpandedCorpId(expandedCorpId === corp.id ? null : corp.id)} className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-50/50 transition-colors rounded-2xl">
                       <div className="flex items-center gap-4 min-w-0">
                         <div className="w-10 h-10 rounded-xl bg-[#8b5cf6]/10 flex items-center justify-center shrink-0"><Briefcase size={18} className="text-[#8b5cf6]" /></div>
                         <div className="min-w-0">
                           <h3 className="font-black text-[#001f3f] text-lg truncate">{corp.name}</h3>
                           <p className="text-[11px] text-slate-400 font-bold">{corpMembers.length} enrolled · {isInternal ? 'No charge' : chargesLoaded ? (corpOwedTotal > 0 ? '$' + corpOwedTotal.toFixed(2) + ' owed across ' + corpOwedMonthCount + ' month' + (corpOwedMonthCount === 1 ? '' : 's') : 'Nothing owed') : 'Loading…'}</p>
                         </div>
                       </div>
                       <div className="flex items-center gap-3 shrink-0">
                         {isInternal ? (<span className="px-3 py-1 rounded-full text-[10px] font-black tracking-widest bg-slate-100 text-slate-600">INTERNAL · NO CHARGE</span>) : isSplitPaid ? (<div className="flex gap-1.5"><span className={`px-2 py-1 rounded-full text-[9px] font-black tracking-widest ${!corpOwedRows.some(c => centerOfCharge(c) === 'Anthony') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>ANT {!corpOwedRows.some(c => centerOfCharge(c) === 'Anthony') ? '✓' : '$' + corpOwedRows.filter(c => centerOfCharge(c) === 'Anthony').reduce((s, c) => s + c.amount, 0).toFixed(0)}</span><span className={`px-2 py-1 rounded-full text-[9px] font-black tracking-widest ${!corpOwedRows.some(c => centerOfCharge(c) === 'Harper') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>HRP {!corpOwedRows.some(c => centerOfCharge(c) === 'Harper') ? '✓' : '$' + corpOwedRows.filter(c => centerOfCharge(c) === 'Harper').reduce((s, c) => s + c.amount, 0).toFixed(0)}</span></div>) : (<span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${isInternal || corpOwedTotal === 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{isInternal ? 'NO CHARGE' : corpOwedTotal === 0 ? 'PAID' : '$' + corpOwedTotal.toFixed(0) + ' OWED'}</span>)}
                         <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${expandedCorpId === corp.id ? 'rotate-90 bg-blue-100 text-[#1080ad]' : 'bg-slate-100 text-slate-400'}`}><ChevronRight size={14} /></div>
                       </div>
                     </button>
                     {!isInternal && chargesLoaded && expandedCorpId === corp.id && (() => {
                       const months = owedMonths(corp);
                       const total = owedTotal(corp);
                       return (
                         <div className="mx-5 mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                           <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                             <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Months owed</p>
                             <div className="flex items-center gap-2">
                               <span className={"px-3 py-1 rounded-full text-[11px] font-black " + (total > 0 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700")}>{total > 0 ? "$" + total.toFixed(2) + " across " + months.length + " month" + (months.length === 1 ? "" : "s") : "Nothing owed"}</span>
                               {isSplitPayer(corp) ? (<>
                                 {creditFor(corp, 'Anthony') > 0 && <button onClick={() => clearCredit(corp, 'Anthony')} title="Click to remove this credit" className="px-3 py-1 rounded-full text-[11px] font-black bg-blue-100 text-blue-700 hover:bg-blue-200">ANT ${creditFor(corp, 'Anthony').toFixed(2)} credit</button>}
                                 {creditFor(corp, 'Harper') > 0 && <button onClick={() => clearCredit(corp, 'Harper')} title="Click to remove this credit" className="px-3 py-1 rounded-full text-[11px] font-black bg-orange-100 text-orange-700 hover:bg-orange-200">HRP ${creditFor(corp, 'Harper').toFixed(2)} credit</button>}
                               </>) : (creditFor(corp) > 0 && <button onClick={() => clearCredit(corp)} title="Click to remove this credit" className="px-3 py-1 rounded-full text-[11px] font-black bg-blue-100 text-blue-700 hover:bg-blue-200">${creditFor(corp).toFixed(2)} credit</button>)}
                               {isSplitPayer(corp) ? (<>
                                 <button onClick={() => recordPayment(corp, 'Anthony')} className="bg-[#1080ad] text-white px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-[#0d6f94]">Payment - Anthony</button>
                                 <button onClick={() => recordPayment(corp, 'Harper')} className="bg-[#dd6d22] text-white px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-[#c25d18]">Payment - Harper</button>
                               </>) : (
                                 <button onClick={() => recordPayment(corp)} className="bg-[#1080ad] text-white px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-[#0d6f94]">Record a payment</button>
                               )}
                               <button onClick={() => addOwedMonth(corp)} className="text-[11px] font-bold text-slate-400 hover:text-[#1080ad] underline">Add a month</button>
                             </div>
                           </div>
                           {months.length === 0 ? (
                             <p className="text-xs text-slate-400 font-medium">Every charge on file has been paid.</p>
                           ) : months.map(mo => {
                             const allRows = chargesFor(corp).filter(c => c.month === mo && c.status === 'Owed' && chargeIsBillable(corp, c));
                             const sub = allRows.reduce((s, c) => s + c.amount, 0);
                             const split = isSplitPayer(corp);
                             const sides = split
                               ? [['Anthony', allRows.filter(c => centerOfCharge(c) === 'Anthony')], ['Harper', allRows.filter(c => centerOfCharge(c) === 'Harper')]].filter(s => s[1].length)
                               : [[null, allRows]];
                             return (
                               <div key={mo} className="bg-white border border-slate-200 rounded-xl p-3 mb-2">
                                 <button onClick={() => setOpenChargeMonths(prev => Object.assign({}, prev, { [corp.id + '|' + mo]: !prev[corp.id + '|' + mo] }))} className="w-full flex items-center gap-2 text-left mb-2 group">
                                   <span className={'text-slate-400 text-[11px] font-black transition-transform ' + (openChargeMonths[corp.id + '|' + mo] ? 'rotate-90' : '')}>▶</span>
                                   <p className="font-black text-[#001f3f] text-sm group-hover:text-[#1080ad]">{monthLabel(mo)} <span className="text-slate-400 font-bold">· ${sub.toFixed(2)} · {allRows.length} member{allRows.length === 1 ? '' : 's'}</span>{split && <span className="ml-2 text-[10px] font-black uppercase tracking-widest text-slate-400">billed separately</span>}</p>
                                   <span className="ml-auto text-[10px] font-bold text-slate-300 group-hover:text-slate-500">{openChargeMonths[corp.id + '|' + mo] ? 'hide' : 'show who'}</span>
                                 </button>
                                 {sides.map(([ctr, rows]) => {
                                   const sideTotal = rows.reduce((s, c) => s + c.amount, 0);
                                   return (
                                     <div key={ctr || 'all'} className={ctr ? 'rounded-lg border p-2 mb-2 ' + (ctr === 'Harper' ? 'border-orange-200 bg-orange-50' : 'border-blue-200 bg-blue-50') : ''}>
                                       <div className="flex items-center justify-between gap-3 flex-wrap mb-1">
                                         {ctr ? <p className={'text-[11px] font-black uppercase tracking-widest ' + (ctr === 'Harper' ? 'text-orange-700' : 'text-blue-700')}>{ctr} Wellness Center · ${sideTotal.toFixed(2)} · {rows.length} member{rows.length === 1 ? '' : 's'}</p> : <span />}
                                         <button onClick={() => markMonthPaid(corp, mo, ctr)} className="bg-[#16a34a] text-white px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-green-700">{ctr ? 'Mark ' + ctr + ' paid' : 'Mark this month paid'}</button>
                                       </div>
                                       <div className={'mt-1 space-y-1 ' + (openChargeMonths[corp.id + '|' + mo] ? '' : 'hidden')}>
                                         {rows.map(c => (
                                           <div key={c.airtableId} className="flex items-center justify-between gap-3 text-[11px]">
                                             <span className="text-slate-500 font-medium truncate">{c.memberName}</span>
                                             <button onClick={() => editCharge(corp, c)} className="font-black text-slate-600 hover:text-[#1080ad] whitespace-nowrap">${c.amount.toFixed(2)} <span className="text-slate-300">edit</span></button>
                                           </div>
                                         ))}
                                       </div>
                                     </div>
                                   );
                                 })}
                               </div>
                             );
                           })}
                           {(() => {
                             const settled = chargesFor(corp).filter(c => c.status === 'Paid');
                             if (!settled.length) return null;
                             const byMonth = Array.from(new Set(settled.map(c => c.month))).sort(monthSort);
                             return (
                               <div className="mt-3 border-t border-slate-200 pt-3">
                                 <p className="text-[11px] font-black uppercase tracking-widest text-green-700 mb-2">Paid</p>
                                 {byMonth.map(mo2 => {
                                   const rws = settled.filter(c => c.month === mo2);
                                   const amt = rws.reduce((s, c) => s + c.amount, 0);
                                   const when = rws.find(c => c.paidDate);
                                   const how2 = rws.find(c => c.paymentMethod);
                                   const nte = rws.find(c => c.notes && c.notes !== 'Generated automatically' && c.notes !== 'Added by hand');
                                   return (
                                     <div key={mo2} className="flex items-center justify-between gap-3 text-[11px] py-1">
                                       <span className="text-[#001f3f] font-black">{monthLabel(mo2)} <button onClick={() => markMonthUnpaid(corp, mo2)} className="ml-2 text-[10px] font-black uppercase tracking-widest text-white bg-red-600 rounded-full px-2.5 py-1 hover:bg-red-700">Undo</button></span>
                                       <span className="text-slate-600 font-bold truncate text-right">
                                         ${amt.toFixed(2)}
                                         {how2 ? ' \u00b7 ' + how2.paymentMethod : ''}
                                         {when ? ' \u00b7 ' + new Date(when.paidDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                                         {nte ? ' \u00b7 ' + nte.notes : ''}
                                       </span>
                                     </div>
                                   );
                                 })}
                               </div>
                             );
                           })()}
                         </div>
                       );
                     })()}
                     
                     {/* EXPANDED DETAIL — only visible when selected */}
                     {expandedCorpId === corp.id && (
                       <div className="px-6 pb-6 border-t border-slate-100">
                         <div className="pt-5 space-y-4">
                           <div className="flex items-center justify-between">
                             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Mail size={12}/> {corp.contactEmail || 'No Email on file'}</p>
                             <button onClick={() => setEditingCorp(corp)} className="bg-blue-50 text-[#1080ad] hover:bg-blue-100 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase transition-colors">Edit</button>
                           </div>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                             <div className="bg-slate-50 p-3 rounded-lg border border-slate-100"><span className="text-[10px] font-bold text-slate-400 uppercase block">Enrolled</span><span className="text-lg font-black text-[#001f3f]">{corpMembers.length}</span></div>
                             <div className="bg-blue-50 p-3 rounded-lg border border-blue-100"><span className="text-[10px] font-bold text-blue-600 uppercase block">Visits</span><span className="text-lg font-black text-[#1080ad]">{totalPeriodVisits}</span></div>
                             <div className="bg-green-50 p-3 rounded-lg border border-green-100"><span className="text-[10px] font-bold text-green-600 uppercase block">{isInternal ? 'Charge' : 'Total Owed'}</span><span className="text-lg font-black text-[#16a34a]">{isInternal ? 'No Charge' : '$' + totalOwed.toFixed(2)}</span></div>
                             {isPaid && <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200"><span className="text-[10px] font-bold text-emerald-600 uppercase block">Paid Via</span><span className="text-lg font-black text-emerald-700">{corpPayMethod ? corpPayMethod.charAt(0).toUpperCase() + corpPayMethod.slice(1) : '—'}</span></div>}
                           </div>
                           <label className="flex items-center gap-2 cursor-pointer group w-fit"><input type="checkbox" checked={isUsageBased} onChange={async (e) => { const on = e.target.checked; setCorporatePartners(prev => prev.map(c => c.id === corp.id ? { ...c, usageBased: on } : c)); try { const r = await logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corp.id, 'Usage Based': on }) }); const j = await r.json(); if (!j.success) { setCorporatePartners(prev => prev.map(c => c.id === corp.id ? { ...c, usageBased: !on } : c)); alert('Could not save that setting: ' + (j.error || 'unknown error') + '\n\nThe Corporate Partners table needs a checkbox field named exactly "Usage Based", and /api/update-corporate has to allow it.'); return; } writeLog({ user: (user && user.name) || 'Unknown', center: (user && user.center) || '', recordType: 'Corporate', recordName: corp.name, action: on ? 'Turned on usage-based billing' : 'Turned off usage-based billing', fields: '', notes: '' }); showToast(on ? 'Usage-based billing on - everyone sees this now.' : 'Usage-based billing off.', 'success', 4000); } catch (err) { setCorporatePartners(prev => prev.map(c => c.id === corp.id ? { ...c, usageBased: !on } : c)); alert('Network error - the setting was not saved.'); } }} className="w-4 h-4 text-[#1080ad] rounded border-slate-300 cursor-pointer" /><span className="text-xs font-bold text-slate-500 uppercase tracking-widest group-hover:text-[#1080ad] transition-colors">Usage-Based Billing</span></label>
                           {/* Employee Roster */}
                           {(() => {
                             const splitCorps = ['Harper Industries', 'USD 361', 'Harper County'];
                             const isSplitCorp = splitCorps.some(sc => corp.name.toLowerCase().includes(sc.toLowerCase()) || corp.sponsorMatch.toLowerCase().includes(sc.toLowerCase()));
                             if (isSplitCorp) {
                               const anthonyEms = enrichedMembers.filter(em => em.center && em.center.toLowerCase().includes('anthony'));
                               const harperEms = enrichedMembers.filter(em => em.center && em.center.toLowerCase().includes('harper'));
                               return (<div className="space-y-3">
                                 {anthonyEms.length > 0 && (<div className="bg-blue-50 rounded-xl border border-blue-100 overflow-hidden"><div className="px-3 py-2 border-b border-blue-100 flex justify-between"><span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Anthony Wellness Center</span><span className="text-[9px] font-black text-blue-600">{anthonyEms.length} member{anthonyEms.length !== 1 ? 's' : ''} — ${anthonyEms.reduce((s, em) => s + em.memberOwed, 0).toFixed(2)}</span></div><div className="max-h-36 overflow-y-auto p-2 space-y-1">{anthonyEms.map(em => (<div key={em.id} className="flex justify-between items-center bg-white p-2 rounded-lg border border-blue-100 shadow-sm"><div><p className="text-xs font-bold text-slate-800">{em.firstName} {em.lastName}{em.noLongerEnrolled && <span className="ml-2 px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-amber-100 text-amber-700">Left</span>}</p><p className="text-[9px] text-slate-400 uppercase tracking-widest">{em.type} • {em.periodVisits} visit{em.periodVisits !== 1 ? 's' : ''}{em.noLongerEnrolled ? ' • past months only' : ''}</p></div><span className={`text-xs font-black ${em.memberOwed > 0 ? 'text-[#16a34a]' : 'text-slate-400'}`}>${em.memberOwed.toFixed(2)}</span></div>))}</div></div>)}
                                 {harperEms.length > 0 && (<div className="bg-orange-50 rounded-xl border border-orange-100 overflow-hidden"><div className="px-3 py-2 border-b border-orange-100 flex justify-between"><span className="text-[9px] font-black text-orange-600 uppercase tracking-widest">Harper Wellness Center</span><span className="text-[9px] font-black text-orange-600">{harperEms.length} member{harperEms.length !== 1 ? 's' : ''} — ${harperEms.reduce((s, em) => s + em.memberOwed, 0).toFixed(2)}</span></div><div className="max-h-36 overflow-y-auto p-2 space-y-1">{harperEms.map(em => (<div key={em.id} className="flex justify-between items-center bg-white p-2 rounded-lg border border-orange-100 shadow-sm"><div><p className="text-xs font-bold text-slate-800">{em.firstName} {em.lastName}{em.noLongerEnrolled && <span className="ml-2 px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-amber-100 text-amber-700">Left</span>}</p><p className="text-[9px] text-slate-400 uppercase tracking-widest">{em.type} • {em.periodVisits} visit{em.periodVisits !== 1 ? 's' : ''}{em.noLongerEnrolled ? ' • past months only' : ''}</p></div><span className={`text-xs font-black ${em.memberOwed > 0 ? 'text-[#16a34a]' : 'text-slate-400'}`}>${em.memberOwed.toFixed(2)}</span></div>))}</div></div>)}
                               </div>);
                             }
                             return (<div className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden"><div className="max-h-48 overflow-y-auto p-3 space-y-2">{enrichedMembers.length === 0 ? <p className="text-xs text-slate-400 italic p-2">No members enrolled.</p> : enrichedMembers.map(em => (<div key={em.id} className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-100 shadow-sm"><div><p className="text-xs font-bold text-slate-800">{em.firstName} {em.lastName}{em.noLongerEnrolled && <span className="ml-2 px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-amber-100 text-amber-700">Left</span>}</p><p className="text-[9px] text-slate-400 uppercase tracking-widest">{em.type} • {em.periodVisits} visit{em.periodVisits !== 1 ? 's' : ''}{em.noLongerEnrolled ? ' • past months only' : ''}</p></div><span className={`text-xs font-black ${em.memberOwed > 0 ? 'text-[#16a34a]' : 'text-slate-400'}`}>${em.memberOwed.toFixed(2)}</span></div>))}</div></div>);
                           })()}
                           {/* Action Buttons */}
                           <div className="flex flex-col gap-2 pt-2">
                             <div className="flex gap-2">
                               <div className="relative flex-1">{(() => { var splitCorpNames = ['Harper Industries', 'USD 361', 'Harper County']; var isSplit = splitCorpNames.some(function(sc) { return corp.name.toLowerCase().includes(sc.toLowerCase()) || corp.sponsorMatch.toLowerCase().includes(sc.toLowerCase()); }); if (!isSplit) { return <button onClick={function() { printInvoiceForCenter(viewingCenter === 'harper' ? 'harper' : 'anthony'); }} className="w-full bg-[#16a34a] text-white py-3 rounded-xl text-sm font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"><Printer size={16}/> Invoice</button>; } return (<><button onClick={function() { setInvoiceMenu(invoiceMenu === corp.id ? null : corp.id); }} className="w-full bg-[#16a34a] text-white py-3 rounded-xl text-sm font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"><Printer size={16}/> Invoice</button>{invoiceMenu === corp.id && (<><div className="fixed inset-0 z-40" onClick={function() { setInvoiceMenu(null); }}></div><div className="absolute left-0 bottom-full mb-1 bg-white border border-slate-200 shadow-xl rounded-xl z-50 overflow-hidden w-56"><button onClick={function() { printInvoiceForCenter('anthony'); setInvoiceMenu(null); }} className="w-full text-left px-4 py-3 text-sm font-bold text-[#1080ad] hover:bg-blue-50 border-b border-slate-100 flex items-center gap-2"><MapPin size={14}/> Anthony Invoice</button><button onClick={function() { printInvoiceForCenter('harper'); setInvoiceMenu(null); }} className="w-full text-left px-4 py-3 text-sm font-bold text-[#dd6d22] hover:bg-orange-50 border-b border-slate-100 flex items-center gap-2"><MapPin size={14}/> Harper Invoice</button><button onClick={function() { printInvoiceForCenter('anthony'); setTimeout(function() { printInvoiceForCenter('harper'); }, 500); setInvoiceMenu(null); }} className="w-full text-left px-4 py-3 text-sm font-bold text-[#001f3f] hover:bg-slate-50 flex items-center gap-2"><Printer size={14}/> Both Invoices</button></div></>)}</>); })()}</div>
                               <button onClick={downloadCSV} className="bg-slate-100 text-[#001f3f] px-4 py-3 rounded-xl text-sm font-bold shadow-sm flex items-center justify-center hover:bg-slate-200 transition-colors" title="Download Spreadsheet CSV"><Download size={16}/></button>
                               {corp.contactEmail && (<a href={`mailto:${corp.contactEmail}?subject=${corp.name} Wellness Roster & Invoice - ${displayPeriod}&body=Hello ${corp.contactName || 'Partner'},\n\nPlease find attached your updated wellness center roster and invoice for ${displayPeriod}.\n\nTotal Due: $${totalOwed.toFixed(2)}\n\nThank you for partnering with us to keep your team healthy!\n\n- Patterson Health Center`} className="bg-slate-100 text-slate-600 px-4 py-3 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center" title="Draft Email to Partner"><Mail size={16}/></a>)}
                             </div>
                                                           
                           </div>
                         </div>
                       </div>
                     )}
                   </div>
                 );
              })}
            </div>
          </div>
        )})()}
        
{activeTab === 'payments' && (() => {
                   var isCustomP = reportMonth === 'custom';
          var periodParts = reportMonth.split('-');
          var yr = parseInt(periodParts[1]);
          var targetMonthsP = [];
          var rStartP = null, rEndP = null, monthName;
          if (isCustomP) {
            rStartP = new Date(customRangeStart + 'T00:00:00');
            rEndP = new Date(customRangeEnd + 'T23:59:59');
            yr = rStartP.getFullYear();
            var fmtP = function(dd) { return dd.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
            monthName = fmtP(rStartP) + ' — ' + fmtP(rEndP);
          } else if (periodParts[0].charAt(0) === 'Q') {
            var qNum = parseInt(periodParts[0].replace('Q', ''));
            targetMonthsP = [(qNum - 1) * 3, (qNum - 1) * 3 + 1, (qNum - 1) * 3 + 2];
            monthName = 'Q' + qNum + ' ' + yr;
          } else {
            targetMonthsP = [parseInt(periodParts[0]) - 1];
            monthName = new Date(yr, targetMonthsP[0]).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
          }
          var inPeriodP = function(ds) {
            if (!ds) return false;
            var d = new Date(String(ds).length <= 10 ? ds + 'T00:00:00' : ds);
            if (isNaN(d.getTime())) return false;
            if (isCustomP) return d >= rStartP && d <= rEndP;
            return d.getFullYear() === yr && targetMonthsP.indexOf(d.getMonth()) !== -1;
          };
          
          // 1. Get standard member payments
          var standardPayments = payments.filter(function(p) { if (p.status === 'Cancelled') return false; if (!inPeriodP(p.date)) return false; if (viewingCenter === 'both') return true; var vc = viewingCenter.toLowerCase(); var payCenter = p.center ? p.center.toLowerCase() : ''; if (payCenter) return payCenter.includes(vc); var mem = members.find(function(mm) { return mm.airtableId === p.memberRecId; }); return mem && mem.center && mem.center.toLowerCase().includes(vc); });
          
          // 2. Extract visitor payments and format them for the ledger
         var visitorPayments = visitors.filter(function(v) { 
            if (!v.purchaseDate || !v.amountPaid || v.amountPaid <= 0) return false; 
            return inPeriodP(v.purchaseDate); 
          }).map(function(v) {
            return {
              airtableId: 'vis_' + v.airtableId,
              memberRecId: v.airtableId,
              memberId: 'VISITOR',
              amount: v.amountPaid,
              date: v.purchaseDate,
              method: v.paymentMethod || 'Unknown',
              notes: 'Visitor Pass: ' + v.passType
            };
          });

          // 3. Build corporate payment entries for this period
          // 3. Corporate payments, read from the charge rows on the date the money came in.
          //    Same source and same date basis the Reports screen uses, so the two match.
          //    (It used to re-add today's roster rates and file them under the billed month,
          //     so a November bill paid in December showed up in November at the wrong amount.)
          var corpPayEntries = [];
          var corpGroups = {};
          corpCharges.forEach(function(c) {
            if (c.status !== 'Paid' || !c.paidDate) return;
            if (!inPeriodP(c.paidDate)) return;
            var cp = corporatePartners.find(function(x) { return x.id === c.companyId; });
            if (isCompedPartner(cp)) return;
            var mem = members.find(function(x) { return x.airtableId === c.memberRecId; });
            var memCenter = (mem && mem.center) ? (mem.center.toLowerCase().indexOf('harper') !== -1 ? 'Harper' : 'Anthony') : '';
            if (viewingCenter !== 'both') {
              if (!memCenter || memCenter.toLowerCase() !== viewingCenter.toLowerCase()) return;
            }
            var gkey = c.companyId + '|' + c.paidDate + '|' + (c.paymentMethod || 'Logged') + '|' + memCenter;
            if (!corpGroups[gkey]) corpGroups[gkey] = { company: (cp && cp.name) || 'Unassigned', amount: 0, method: c.paymentMethod || 'Logged', center: memCenter || 'Both', date: c.paidDate, months: {}, people: {} };
            corpGroups[gkey].amount += (parseFloat(c.amount) || 0);
            if (c.month) corpGroups[gkey].months[c.month] = true;
            if (c.memberRecId) corpGroups[gkey].people[c.memberRecId] = true;
          });
          Object.keys(corpGroups).forEach(function(k) {
            var g = corpGroups[k];
            corpPayEntries.push({ company: g.company, amount: g.amount, method: g.method, center: g.center, date: g.date, memberCount: Object.keys(g.people).length, monthLabels: Object.keys(g.months).sort(monthSort).map(monthLabel).join(', ') });
          });
          corpPayEntries.sort(function(a, b) { return String(b.date).localeCompare(String(a.date)) || String(a.company).localeCompare(String(b.company)); });
          var corpTotalCollected = corpPayEntries.reduce(function(s, e) { return s + e.amount; }, 0);

          // 4. Combine individual + visitor payments (corporate shown separately)
          var payQuery = paySearch.trim().toLowerCase();
          var matchesSearch = function(p) {
            if (!payQuery) return true;
            var mm = members.find(function(x) { return x.airtableId === p.memberRecId; });
            var vv = !mm ? visitors.find(function(x) { return x.airtableId === p.memberRecId; }) : null;
            var who = mm ? (mm.firstName + ' ' + mm.lastName + ' ' + (mm.id || ''))
                    : vv ? ((vv.firstName || '') + ' ' + (vv.lastName || ''))
                    : '';
            var hay = [who, p.method, p.notes, p.checkNumber, p.date, p.amount != null ? String(p.amount) : '']
              .join(' ').toLowerCase();
            return hay.indexOf(payQuery) !== -1;
          };
          var periodPayments = [...standardPayments, ...visitorPayments].filter(matchesSearch);

        if (viewingCenter !== 'both') {
            var vc2 = viewingCenter.toLowerCase();
            periodPayments = periodPayments.filter(function(p) {
              var payCenter = p.center ? p.center.toLowerCase() : '';
              if (payCenter) return payCenter.includes(vc2);
              var mem = members.find(function(m) { return m.airtableId === p.memberRecId; });
              if (mem) return mem.center && mem.center.toLowerCase().includes(vc2);
              var vis = visitors.find(function(v) { return v.airtableId === p.memberRecId; });
              if (vis) return vis.center && vis.center.toLowerCase().includes(vc2);
              return false;
            });
          }
          
          var totalCollected = periodPayments.reduce(function(s, p) { var amt = parseFloat(p.amount) || 0; return s + (p.isRefund ? -amt : amt); }, 0);
          var byMethod = {};
          periodPayments.forEach(function(p) { var m = p.method || 'Unknown'; var amt = parseFloat(p.amount) || 0; byMethod[m] = (byMethod[m] || 0) + (p.isRefund ? -amt : amt); });
          
          return (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Payments</h2>
                  <p className="text-slate-400 font-medium">All logged payments for the selected period.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200">
                    <PeriodSelector value={reportMonth} onChange={function(e) { setReportMonth(e.target.value); }} customStart={customRangeStart} customEnd={customRangeEnd} onCustomStartChange={function(e) { setCustomRangeStart(e.target.value); }} onCustomEndChange={function(e) { setCustomRangeEnd(e.target.value); }} />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-[#16a34a]">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Individual + Visitor</p>
                  <p className="text-3xl font-black text-[#16a34a]">${totalCollected.toFixed(2)}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-[#8b5cf6]">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Corporate</p>
                  <p className="text-3xl font-black text-[#8b5cf6]">${corpTotalCollected.toFixed(2)}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-[#003d6b]">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Revenue</p>
                  <p className="text-3xl font-black text-[#003d6b]">${(totalCollected + corpTotalCollected).toFixed(2)}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-[#1080ad]">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Payments Logged</p>
                  <p className="text-3xl font-black text-[#1080ad]">{periodPayments.length}</p>
                </div>
                {Object.entries(byMethod).sort(function(a, b) { return b[1] - a[1]; }).slice(0, 1).map(function(entry) {
                  var colors = { Cash: '#16a34a', Check: '#f59e0b', Card: '#8b5cf6', ACH: '#1080ad', Other: '#64748b' };
                  return (
                    <div key={entry[0]} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4" style={{borderTopColor: colors[entry[0]] || '#64748b'}}>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{entry[0]}</p>
                      <p className="text-3xl font-black" style={{color: colors[entry[0]] || '#64748b'}}>${entry[1].toFixed(2)}</p>
                    </div>
                  );
                })}
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center gap-3 flex-wrap">
                  <div className="relative flex-1 min-w-[240px]">
                    <input
                      value={paySearch}
                      onChange={function(e) { setPaySearch(e.target.value); }}
                      placeholder="Search a name, member ID, check number, amount or note..."
                      className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#1080ad] focus:bg-white transition-colors"
                    />
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 text-sm">&#128269;</span>
                  </div>
                  {paySearch ? (
                    <>
                      <span className="text-xs font-black uppercase tracking-widest text-slate-400">{periodPayments.length} match{periodPayments.length === 1 ? '' : 'es'}</span>
                      <button onClick={function() { setPaySearch(''); }} className="text-xs font-bold text-slate-400 hover:text-[#1080ad] underline">Clear</button>
                    </>
                  ) : (
                    <span className="text-xs font-black uppercase tracking-widest text-slate-300">Newest first, in the order they were entered</span>
                  )}
                </div>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b">
                    <tr>
                    <th className="px-6 py-4 w-64">Member / Visitor</th>
                      <th className="px-4 py-4 w-24">ID</th>
                      <th className="px-4 py-4 w-28">Amount</th>
                      <th className="px-4 py-4 w-28">Method</th>
                      <th className="px-4 py-4 w-24">Date</th>
                      <th className="px-4 py-4 w-28">Info</th>
<th className="px-4 py-4 w-28"></th>                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {periodPayments.length === 0 ? (
                      <tr><td colSpan="7" className="text-center py-12 text-slate-400 font-medium italic">No payments logged for {monthName}.</td></tr>
                    ) : periodPayments.sort(function(a, b) {
                      // newest day first, and within a day the order they were actually entered
                      var da = String(a.date || ''), db = String(b.date || '');
                      if (da !== db) return db.localeCompare(da);
                      var ca = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                      var cb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                      if (ca !== cb) return cb - ca;
                      return String(b.airtableId || '').localeCompare(String(a.airtableId || ''));
                    }).map(function(p) {
                      var memberMatch = members.find(m => m.airtableId === p.memberRecId);
                      var visitorMatch = !memberMatch ? visitors.find(v => v.airtableId === p.memberRecId) : null;
                      var mem = memberMatch || visitorMatch;
                      var isActualVisitor = !memberMatch && visitorMatch;
                      var displayName = mem ? `${mem.firstName} ${mem.lastName}` : 'Unknown';
                      var displayId = memberMatch ? memberMatch.id : (isActualVisitor ? 'VISITOR' : '—');
                      var displayMethod = p.method === 'Check' && p.checkNumber ? 'Check #' + p.checkNumber : p.method;
                      return (
                        <tr key={p.airtableId} className="border-b hover:bg-slate-50/80">
                          <td className="px-6 py-4 font-bold text-slate-800">{displayName}</td>
                          <td className="px-4 py-4 font-mono text-slate-400 text-xs">{displayId}</td>
                          <td className={"px-4 py-4 font-black " + (p.isRefund ? "text-red-500" : "text-[#16a34a]")}>{p.isRefund ? '-$' : '$'}{(parseFloat(p.amount) || 0).toFixed(2)}{p.isRefund && <span className="ml-2 px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[8px] font-black tracking-widest">REFUND</span>}</td>
                          <td className="px-4 py-4"><span title={p.method === 'Unknown' ? 'Payment method not recorded — this is likely a historical visitor record created before payment tracking was added.' : p.method === 'Other' ? 'Non-standard payment — see notes' : ''} className={"px-3 py-1 rounded-full text-[10px] font-black " + (p.method === 'Cash' ? 'bg-green-100 text-green-700' : p.method.includes('Check') ? 'bg-amber-100 text-amber-700' : p.method === 'Card' ? 'bg-purple-100 text-purple-700' : p.method === 'Other' ? 'bg-slate-200 text-slate-700 cursor-help' : p.method === 'Unknown' ? 'bg-slate-100 text-slate-500 cursor-help' : 'bg-blue-100 text-blue-700')}>{displayMethod}</span></td>
                          <td className="px-4 py-4 text-xs text-slate-600">{p.date ? new Date(p.date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '—'}</td>
                          <td className="px-4 py-4 text-xs text-slate-400 truncate max-w-[120px]" title={p.notes}>{p.notes ? p.notes.replace('Logged by staff via Wellness Hub', '').replace(' - ', '').trim() || '—' : '—'}</td>
                          <td className="px-4 py-4">
                           {user && user.role !== 'business' && (memberMatch || isActualVisitor) && (<div className="flex gap-1 justify-end"><button onClick={function() { setEditPaymentModal(Object.assign({}, p, isActualVisitor ? { _isVisitor: true, _visitorAirtableId: p.memberRecId } : {})); }} className="text-slate-300 hover:text-[#1080ad] transition-colors p-1" title="Edit this payment"><FileText size={14}/></button>{!p.isRefund && memberMatch && (<button onClick={function() { setRefundModal({ member: memberMatch, originalPayment: p }); setRefundAmount(String(parseFloat(p.amount) || 0)); setRefundReason(''); setRefundMethod(p.method || 'Cash'); setRefundCheckNumber(''); setRefundDate(new Date().toLocaleDateString('en-CA')); }} className="text-slate-300 hover:text-orange-500 transition-colors p-1" title="Issue a refund"><RotateCcw size={14}/></button>)}{memberMatch && (p.status === 'Cancelled' ? (<button onClick={function() { if (!window.confirm('Put this payment back on the books for ' + displayName + '?')) return; logFetch('/api/void-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId: p.airtableId, undo: true }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { setPayments(function(prev) { return prev.map(function(pay) { return pay.airtableId === p.airtableId ? Object.assign({}, pay, { status: 'Completed' }) : pay; }); }); showToast('Payment restored.', 'success', 3000); } else { alert('Could not restore: ' + (result.error || 'unknown error')); } }); }} className="text-slate-300 hover:text-green-600 transition-colors p-1" title="Put this payment back on the books"><RotateCcw size={14}/></button>) : (<button onClick={function() { var why = window.prompt('Cancel this $' + (parseFloat(p.amount) || 0).toFixed(2) + ' ' + displayMethod + ' payment for ' + displayName + '?\n\nIt comes off the reports but stays in the log. Why is it being cancelled?', ''); if (why === null) return; logFetch('/api/void-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId: p.airtableId, reason: why }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { setPayments(function(prev) { return prev.map(function(pay) { return pay.airtableId === p.airtableId ? Object.assign({}, pay, { status: 'Cancelled' }) : pay; }); }); showToast('Payment cancelled - off the reports, still in the log.', 'success', 4000); } else { alert('Could not cancel: ' + (result.error || 'unknown error')); } }); }} className="text-slate-300 hover:text-red-500 transition-colors p-1" title="Cancel this payment"><X size={14}/></button>))}
                              {memberMatch && <button onClick={function() { if (!window.confirm('Delete this $' + (parseFloat(p.amount) || 0).toFixed(2) + ' ' + displayMethod + ' payment for ' + displayName + '?')) return; logFetch('/api/delete-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId: p.airtableId }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { setPayments(function(prev) { return prev.filter(function(pay) { return pay.airtableId !== p.airtableId; }); }); showToast('Payment deleted.', 'success', 3000); } else { alert('Error: ' + (result.error || 'Could not delete.')); } }).catch(function() { alert('Network error.'); }); }} className="text-slate-300 hover:text-red-500 transition-colors p-1" title="Delete this payment"><Trash2 size={14}/></button>}</div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {corpPayEntries.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm border-2 border-[#8b5cf6] overflow-hidden">
                  <div className="bg-[#8b5cf6] px-6 py-3 flex justify-between items-center">
                    <h3 className="text-white font-black text-sm uppercase tracking-widest">Corporate Payments — {monthName}</h3>
                    <span className="text-white/70 text-xs font-bold">{corpPayEntries.length} payment{corpPayEntries.length !== 1 ? 's' : ''} · ${corpTotalCollected.toFixed(2)}</span>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-purple-50 text-[11px] font-black text-purple-500 uppercase tracking-widest border-b border-purple-200">
                      <tr><th className="px-6 py-3">Company</th><th className="px-4 py-3">Date Paid</th><th className="px-4 py-3">Covers</th><th className="px-4 py-3">Members</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Center</th></tr>
                    </thead>
                    <tbody className="text-sm">{corpPayEntries.map(function(cp, idx) { return (
                      <tr key={idx} className="border-b border-purple-100 hover:bg-purple-50/40">
                        <td className="px-6 py-4 font-bold text-slate-800">{cp.company}</td>
                        <td className="px-4 py-4 text-slate-700 text-xs font-bold">{cp.date ? new Date(cp.date + 'T00:00:00').toLocaleDateString('en-US') : '—'}</td>
                        <td className="px-4 py-4 text-slate-700 text-xs font-bold">{cp.monthLabels || '—'}</td>
                        <td className="px-4 py-4 text-slate-700 text-xs font-bold">{cp.memberCount}</td>
                        <td className="px-4 py-4 font-black text-[#8b5cf6]">${cp.amount.toFixed(2)}</td>
                        <td className="px-4 py-4"><span className="px-3 py-1 rounded-full text-[10px] font-black bg-purple-100 text-purple-700">{cp.method}</span></td>
                        <td className="px-4 py-4"><span className={'px-3 py-1 rounded-full text-[10px] font-black uppercase ' + (cp.center === 'Harper' ? 'bg-orange-100 text-orange-700' : cp.center === 'Anthony' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600')}>{cp.center}</span></td>
                      </tr>); })}</tbody>
                  </table>
                </div>
              )}
              {periodPayments.length > 0 && (
                <div className="flex gap-3">
                  <button onClick={function() { var csv = ['Member,ID,Amount,Method,Date,Notes', ...periodPayments.map(function(p) { var mem = p.memberId === 'VISITOR' ? visitors.find(v => v.airtableId === p.memberRecId) : members.find(m => m.airtableId === p.memberRecId); var name = mem ? `${mem.firstName} ${mem.lastName}` : (p.memberId === 'VISITOR' ? 'Visitor' : p.memberId); var id = p.memberId === 'VISITOR' ? 'VISITOR' : (mem ? mem.id : p.memberId); return '"' + name + '","' + id + '","$' + (parseFloat(p.amount) || 0).toFixed(2) + '","' + p.method + '","' + p.date + '","' + (p.notes || '').replace(/"/g, "'") + '"'; })].join('\n'); var b = new Blob([csv], {type: 'text/csv'}); var u = window.URL.createObjectURL(b); var a = document.createElement('a'); a.href = u; a.download = 'Payments_' + reportMonth + '.csv'; a.click(); window.URL.revokeObjectURL(u); }} className="bg-[#1080ad] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-blue-700 transition-colors"><Download size={16}/> Export CSV</button>
                </div>
              )}
            </div>
          );
        })()}
       {/* ======================== ENHANCED REPORTS TAB ======================== */}
     {activeTab === 'reports' && (() => {
          const isCustomRange = reportMonth === 'custom';
          let periodStr, yearStr, y, targetMonths = [], displayPeriod = '';
          let rangeStart = null, rangeEnd = null;
          if (isCustomRange) {
            rangeStart = new Date(customRangeStart + 'T00:00:00');
            rangeEnd = new Date(customRangeEnd + 'T23:59:59');
            y = rangeStart.getFullYear();
            const monthSet = new Set();
            for (let d = new Date(rangeStart); d <= rangeEnd; d.setDate(d.getDate() + 1)) {
              monthSet.add(d.getFullYear() + '-' + d.getMonth());
            }
            targetMonths = Array.from(monthSet).filter(k => k.startsWith(y + '-')).map(k => parseInt(k.split('-')[1])).sort((a, b) => a - b);
            const fmt = (dt) => dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            displayPeriod = fmt(rangeStart) + ' — ' + fmt(rangeEnd);
          } else {
            [periodStr, yearStr] = reportMonth.split('-');
            y = parseInt(yearStr);
            if (periodStr.startsWith('Q')) { const q = parseInt(periodStr.replace('Q', '')); targetMonths = [ (q-1)*3, (q-1)*3 + 1, (q-1)*3 + 2 ]; displayPeriod = `Q${q} ${y}`; } else { targetMonths = [ parseInt(periodStr) - 1 ]; displayPeriod = new Date(y, targetMonths[0]).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); }
          }
          
          const isInPeriod = (dateValue) => {
            if (!dateValue) return false;
            const d = (dateValue instanceof Date) ? dateValue : new Date(typeof dateValue === 'string' && dateValue.length === 10 ? dateValue + 'T12:00:00' : dateValue);
            if (isNaN(d.getTime())) return false;
            if (isCustomRange) return d >= rangeStart && d <= rangeEnd;
            return d.getFullYear() === y && targetMonths.includes(d.getMonth());
          };

          const currentPeriodVisits = visits.filter(v => { if (!v.time || !isInPeriod(v.time)) return false; if (viewingCenter === 'both') return true; return v.center && v.center.toLowerCase().includes(viewingCenter); });
          const newMembersThisPeriod = scopedMembers.filter(mem => mem.startDate && isInPeriod(mem.startDate));
          const visitCounts = currentPeriodVisits.reduce((acc, v) => { const name = v.name; acc[name] = (acc[name] || 0) + 1; return acc; }, {});
          const topMembers = Object.entries(visitCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

          const twentyOneDaysAgo = new Date(); twentyOneDaysAgo.setDate(twentyOneDaysAgo.getDate() - 21);
          const slippingAway = scopedMembers.filter(mem => { if (mem.status !== 'ACTIVE') return false; const memberVisits = visits.filter(v => v.name.toLowerCase() === (mem.firstName + ' ' + mem.lastName).toLowerCase()); if (memberVisits.length === 0) return true; const lastVisit = new Date(Math.max(...memberVisits.map(v => new Date(v.time)))); return lastVisit < twentyOneDaysAgo; }).slice(0, 8);

          const visitsByPlan = currentPeriodVisits.reduce((acc, v) => { acc[v.type] = (acc[v.type] || 0) + 1; return acc; }, {});

          // --- RETENTION & ENGAGEMENT CALCULATIONS ---
          const activeMembers = scopedMembers.filter(m => m.status === 'ACTIVE');
          const activeMembersWithVisits = activeMembers.filter(m => {
            return currentPeriodVisits.some(v => v.name.toLowerCase() === `${m.firstName} ${m.lastName}`.toLowerCase());
          });
          const engagementRate = activeMembers.length > 0 ? Math.round((activeMembersWithVisits.length / activeMembers.length) * 100) : 0;
          const avgVisitsPerMember = activeMembers.length > 0 ? (currentPeriodVisits.length / activeMembers.length).toFixed(1) : '0';
          const neverVisited = scopedMembers.filter(m => m.visits === 0 && m.status === 'ACTIVE');

          // 90-day retention: members active 90 days ago who are still active
          const ninetyDaysAgo = new Date(); ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
          const membersActiveNinetyAgo = scopedMembers.filter(m => {
            if (!m.startDate) return false;
            return new Date(m.startDate) <= ninetyDaysAgo;
          });
          const retainedMembers = membersActiveNinetyAgo.filter(m => m.status === 'ACTIVE');
          const retentionRate = membersActiveNinetyAgo.length > 0 ? Math.round((retainedMembers.length / membersActiveNinetyAgo.length) * 100) : 100;

          // --- REVENUE CALCULATIONS ---
          const paidMembers = scopedMembers.filter(m => m.status === 'ACTIVE' && !m.type.includes('HD6') && !m.type.includes('HCHF') && !m.type.includes('MILITARY') && m.type !== 'FIRST DAY FREE');
          const collectedRevenueByPlan = {};
          
          paidMembers.forEach(m => {
            const rate = parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0;
            const planLabel = m.type.includes('CORPORATE') ? 'Paying Corporate' : m.type === 'SINGLE' ? 'Single' : m.type.includes('FAMILY') ? 'Family' : m.type.includes('SENIOR') ? 'Senior' : m.type.includes('STUDENT') ? 'Student' : 'Other';
            
 const isCorp = m.type.includes('CORPORATE') || m.sponsorName;
            let isCollected = false;
         if (isCorp) {
              const sponsor = corporatePartners.find(cp => cp.sponsorMatch === m.sponsorName);
              const isMemHarper = m.center && m.center.toLowerCase().includes('harper');
              const isMemAnthony = m.center && m.center.toLowerCase().includes('anthony');
              const sponsorPaidUnified = sponsor && sponsor.paidMonths && sponsor.paidMonths.split(',').some(str => str.startsWith(reportMonth));
              const sponsorPaidHarper = sponsor && sponsor.paidMonthsHarper && sponsor.paidMonthsHarper.split(',').some(str => str.startsWith(reportMonth));
              const sponsorPaidAnthony = sponsor && sponsor.paidMonthsAnthony && sponsor.paidMonthsAnthony.split(',').some(str => str.startsWith(reportMonth));
              isCollected = sponsorPaidUnified || (isMemHarper && sponsorPaidHarper) || (isMemAnthony && sponsorPaidAnthony);
            } else {
              isCollected = payments.some(p => p.date && p.memberRecId === m.airtableId && isInPeriod(p.date));
            }
           if (isCollected) { collectedRevenueByPlan[planLabel] = (collectedRevenueByPlan[planLabel] || 0) + rate; }
            var memRefundTotal = payments.filter(p => p.date && p.isRefund && p.memberRecId === m.airtableId && isInPeriod(p.date)).reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
            if (memRefundTotal > 0) { collectedRevenueByPlan[planLabel] = (collectedRevenueByPlan[planLabel] || 0) - memRefundTotal; }
          });

          // ADD VISITOR REVENUE
          const visitorRevenue = visitors.filter(v => {
            if (!v.purchaseDate || !v.amountPaid || v.amountPaid <= 0) return false;
            return isInPeriod(v.purchaseDate) && (viewingCenter === 'both' || (v.center && v.center.toLowerCase().includes(viewingCenter)));
          }).reduce((sum, v) => sum + Number(v.amountPaid), 0) - payments.filter(p => { if (!p.date || !p.isRefund || !isInPeriod(p.date)) return false; const vis = visitors.find(vv => vv.airtableId === p.memberRecId); if (!vis) return false; if (viewingCenter !== 'both' && (!vis.center || !vis.center.toLowerCase().includes(viewingCenter))) return false; return true; }).reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);

          if (visitorRevenue > 0) {
            collectedRevenueByPlan['Visitor Passes'] = visitorRevenue;
          }

          const revChartData = Object.entries(collectedRevenueByPlan).filter(([_, v]) => v > 0).sort((a, b) => b[1] - a[1]).map(([label, value]) => {
            const colorMap = { Single: '#1080ad', Family: '#f59e0b', Senior: '#16a34a', Student: '#8b5cf6', 'Paying Corporate': '#ef4444', 'Visitor Passes': '#14b8a6', Other: '#64748b' };
            return { label, value: Math.round(value), color: colorMap[label] || '#64748b' };
          });

const memberRefundsTotal = payments.filter(p => { if (!p.date || !p.isRefund || !isInPeriod(p.date)) return false; const mem = members.find(mm => mm.airtableId === p.memberRecId); if (!mem) return false; if (mem.type.includes('CORPORATE') || mem.sponsorName) return false; if (viewingCenter !== 'both' && (!mem.center || !mem.center.toLowerCase().includes(viewingCenter))) return false; return true; }).reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
          // Money actually received from members, read straight off the payment records -
          // the same rows the Payments tab lists, so the two screens agree to the penny.
          // (It used to add up monthly rates instead, which drifted any time someone
          //  prepaid, paid a different amount, or went inactive after paying.)
          const actualRevenue = payments.filter(p => {
            if (p.status === 'Cancelled') return false;
            if (!p.date || !isInPeriod(p.date)) return false;
            const mem = members.find(mm => mm.airtableId === p.memberRecId);
            if (!mem) return false;
            if (viewingCenter !== 'both') {
              const vc = viewingCenter.toLowerCase();
              const payCenter = p.center ? String(p.center).toLowerCase() : '';
              if (payCenter) { if (payCenter.indexOf(vc) === -1) return false; }
              else if (!mem.center || mem.center.toLowerCase().indexOf(vc) === -1) return false;
            }
            return true;
          }).reduce((sum, p) => { const amt = parseFloat(p.amount) || 0; return sum + (p.isRefund ? -amt : amt); }, 0);          // corporate revenue comes from the same charge rows the company cards use,
          // counted on the date the money was actually received
          const corpCollected = corpCharges.reduce((sum, c) => {
            if (c.status !== 'Paid' || !c.paidDate) return sum;
            const d = new Date(c.paidDate + 'T00:00:00');
            if (isNaN(d.getTime())) return sum;
            const inThisPeriod = isCustomRange
              ? (d >= rangeStart && d <= rangeEnd)
              : (d.getFullYear() === y && targetMonths.includes(d.getMonth()));
            if (!inThisPeriod) return sum;
            if (viewingCenter !== 'both') {
              const m = members.find(x => x.airtableId === c.memberRecId);
              const isHarper = m && m.center && m.center.toLowerCase().includes('harper');
              if (viewingCenter === 'harper' && !isHarper) return sum;
              if (viewingCenter === 'anthony' && isHarper) return sum;
            }
            return sum + c.amount;
          }, 0);

          // which companies actually paid in this period, and how much
          const corpPaidByCompany = (function() {
            const buckets = {};
            corpCharges.forEach(function(c) {
              if (c.status !== 'Paid' || !c.paidDate) return;
              const d = new Date(c.paidDate + 'T00:00:00');
              if (isNaN(d.getTime())) return;
              const inThisPeriod = isCustomRange
                ? (d >= rangeStart && d <= rangeEnd)
                : (d.getFullYear() === y && targetMonths.includes(d.getMonth()));
              if (!inThisPeriod) return;
              if (viewingCenter !== 'both') {
                const mm = members.find(x => x.airtableId === c.memberRecId);
                const isHarper = mm && mm.center && mm.center.toLowerCase().includes('harper');
                if (viewingCenter === 'harper' && !isHarper) return;
                if (viewingCenter === 'anthony' && isHarper) return;
              }
              const cp = corporatePartners.find(x => x.id === c.companyId);
              const key = (cp && cp.name) || 'Unassigned';
              if (!buckets[key]) buckets[key] = { name: key, amount: 0, people: {}, months: {} };
              buckets[key].amount += c.amount;
              if (c.memberRecId) buckets[key].people[c.memberRecId] = true;
              if (c.month) buckets[key].months[c.month] = true;
            });
            return Object.keys(buckets).map(function(k) {
              return {
                name: buckets[k].name,
                amount: buckets[k].amount,
                peopleCount: Object.keys(buckets[k].people).length,
                monthCount: Object.keys(buckets[k].months).length
              };
            }).sort(function(a, b) { return b.amount - a.amount; });
          })();

          const totalCollected = actualRevenue + corpCollected + visitorRevenue;
          const expectedRevenue = paidMembers.reduce((sum, m) => sum + (parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0), 0);
          const collectionRate = expectedRevenue > 0 ? Math.round((totalCollected / expectedRevenue) * 100) : 0;

          // --- VISITS BY DAY OF WEEK ---
          const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
          const visitsByDay = [0,0,0,0,0,0,0];
          currentPeriodVisits.forEach(v => { const d = new Date(v.time).getDay(); visitsByDay[d]++; });
          const dayChartData = dayNames.map((name, i) => ({ label: name, value: visitsByDay[i], color: i === 0 || i === 6 ? '#94a3b8' : '#1080ad' }));

    // --- BOARD REPORT PRINTER ---
          const printBoardReport = () => {
            const centerName = viewingCenter === 'both' ? 'All Centers' : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1) + ' Wellness Center';
            const directorName = viewingCenter === 'harper' ? 'Patrick Johnson' : viewingCenter === 'anthony' ? 'Deanna Smithhisler' : 'Kristen (Administrator)';
            
        // Payments-based revenue for the board period — pulls both from Payments table and Visitor purchase records, mirroring the Payments tab
            const boardStandardPayments = payments.filter(p => {
              if (!p.date || !isInPeriod(p.date)) return false;
              if (viewingCenter === 'both') return true;
              const mem = members.find(mm => mm.airtableId === p.memberRecId);
              if (mem) return mem.center && mem.center.toLowerCase().includes(viewingCenter);
              const vis = visitors.find(vv => vv.airtableId === p.memberRecId);
              if (vis) return vis.center && vis.center.toLowerCase().includes(viewingCenter);
              return false;
            });
            const boardVisitorPayments = visitors.filter(v => {
              if (!v.purchaseDate || !v.amountPaid || v.amountPaid <= 0) return false;
              if (!isInPeriod(v.purchaseDate)) return false;
              if (viewingCenter === 'both') return true;
              return v.center && v.center.toLowerCase().includes(viewingCenter);
            }).map(v => ({
              airtableId: 'vis_' + v.airtableId,
              memberRecId: v.airtableId,
              memberId: 'VISITOR',
              amount: v.amountPaid,
              date: v.purchaseDate,
              method: v.paymentMethod || 'Unknown',
              notes: 'Visitor Pass: ' + v.passType,
              isRefund: false
            }));
            const boardPayments = [...boardStandardPayments, ...boardVisitorPayments];
            const boardGross = boardPayments.filter(p => !p.isRefund).reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
            const boardRefundsTotal = boardPayments.filter(p => p.isRefund).reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
const boardNet = boardGross - boardRefundsTotal;
          const boardRevByCategory = { 'Standard Members': 0, 'Paying Corporate': 0, 'HD6 / HCHF': 0, 'Visitor Passes': 0 };
            boardPayments.forEach(p => {
              const amt = parseFloat(p.amount) || 0;
              const signedAmt = p.isRefund ? -amt : amt;
              const mem = members.find(mm => mm.airtableId === p.memberRecId);
              if (mem) {
                if (mem.type.includes('HD6') || mem.type === 'HCHF') {
                  boardRevByCategory['HD6 / HCHF'] += signedAmt;
                } else if (mem.type.includes('CORPORATE') || mem.sponsorName) {
                  boardRevByCategory['Paying Corporate'] += signedAmt;
                } else {
                  boardRevByCategory['Standard Members'] += signedAmt;
                }
              } else {
                const vis = visitors.find(vv => vv.airtableId === p.memberRecId);
                if (vis) boardRevByCategory['Visitor Passes'] += signedAmt;
              }
            });
            
            // Add HD6/HCHF count to show member roster even when revenue is $0
            const hd6hchfMemberCount = scopedMembers.filter(m => m.type.includes('HD6') || m.type === 'HCHF').length;
// Unique members by category for the board period
            const boardUniqueByCategory = {};
            const boardCatForType = (t) => {
              if (!t) return 'Other';
              if (t.includes('HD6') || t === 'HCHF') return 'HD6 / HCHF';
              if (t.includes('CORPORATE')) return 'Paying Corporate';
              if (t === 'SINGLE') return 'Single';
              if (t === 'FAMILY') return 'Family';
              if (t === 'SENIOR' || t === 'SENIOR CITIZEN') return 'Senior';
              if (t === 'SENIOR FAMILY') return 'Senior Family';
              if (t.includes('STUDENT')) return 'Student';
              if (t.includes('MILITARY')) return 'Military';
              if (t.includes('VISITOR') || t.includes('DAY PASS')) return 'Visitor Passes';
              return 'Other';
            };
            currentPeriodVisits.forEach(v => {
              const cat = boardCatForType(v.type);
              if (!boardUniqueByCategory[cat]) boardUniqueByCategory[cat] = new Set();
              boardUniqueByCategory[cat].add((v.name || '').toLowerCase().trim());
            });
            const boardCategoryOrder = ['Single', 'Family', 'Senior', 'Senior Family', 'Student', 'Paying Corporate', 'HD6 / HCHF', 'Military', 'Visitor Passes', 'Other'];
            const boardUniqueRows = boardCategoryOrder
              .filter(cat => boardUniqueByCategory[cat] && boardUniqueByCategory[cat].size > 0)
              .map(cat => `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;">${cat}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:900;color:#1080ad;">${boardUniqueByCategory[cat].size}</td></tr>`)
              .join('');
            const boardUniqueTotal = Object.values(boardUniqueByCategory).reduce((s, set) => s + set.size, 0);

const boardRevRows = Object.entries(boardRevByCategory).filter(([label, v]) => v !== 0 || label === 'HD6 / HCHF').map(([label, val]) => { if (label === 'HD6 / HCHF') { return `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#64748b;">${label} <span style="font-size:9px;color:#94a3b8;font-weight:500;">(${hd6hchfMemberCount} member${hd6hchfMemberCount !== 1 ? 's' : ''}, comped — no revenue)</span></td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:900;color:#94a3b8;">$0</td></tr>`; } return `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:900;color:${val < 0 ? '#ef4444' : '#16a34a'};">${val < 0 ? '-' : ''}$${Math.abs(val).toLocaleString()}</td></tr>`; }).join('') + (boardRefundsTotal > 0 ? `<tr><td colspan="2" style="padding:6px 12px;font-size:9px;font-style:italic;color:#94a3b8;text-align:center;border-bottom:1px solid #e2e8f0;">Category totals are net of ${boardPayments.filter(p => p.isRefund).length} refund${boardPayments.filter(p => p.isRefund).length !== 1 ? 's' : ''} totaling $${boardRefundsTotal.toLocaleString()}</td></tr>` : '');

            const planRows = planChartData.filter(d => d.value > 0).map(d => `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;">${d.label}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:900;color:#003d6b;">${d.value}</td></tr>`).join('');
            const revRows = boardRevRows || '<tr><td colspan="2" style="padding:12px;text-align:center;color:#94a3b8;font-style:italic">No payments collected this period</td></tr>';
            const topVisitorRows = topMembers.slice(0,5).map(([name, count], i) => `<tr><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;"><span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:#dba51f;color:white;text-align:center;line-height:20px;font-size:10px;font-weight:700;margin-right:8px;">${i+1}</span>${name}</td><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:900;color:#1080ad;">${count}</td></tr>`).join('');

            const html = `<!DOCTYPE html><html><head><title>Board Report - ${displayPeriod}</title><style>@media print{body{margin:0;padding:20px}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0;padding:30px;max-width:800px;margin:0 auto}.hdr{background:#003d6b;padding:16px 28px;display:flex;justify-content:space-between;align-items:center;border-radius:8px 8px 0 0}.hdr img{height:32px}.hdr-text{text-align:right;color:white}.hdr-title{font-size:20px;font-weight:900;margin:0}.hdr-sub{font-size:10px;color:#8bb8d9;letter-spacing:1px;margin-top:2px}.accent{height:3px;background:linear-gradient(to right,#dba51f,#dd6d22);margin-bottom:24px}.section{margin-bottom:20px}.section-title{font-size:11px;font-weight:900;color:#64748b;text-transform:uppercase;letter-spacing:2px;margin-bottom:10px;padding-bottom:6px;border-bottom:2px solid #003d6b}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px}.card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px}.card-val{font-size:28px;font-weight:900;color:#003d6b;margin-bottom:2px}.card-lbl{font-size:9px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px}.card-accent{border-left:4px solid}.tbl{width:100%;border-collapse:collapse;font-size:12px}th{background:#003d6b;color:white;text-align:left;padding:8px 12px;font-size:9px;text-transform:uppercase;letter-spacing:1px}th.right{text-align:right}.footer{margin-top:30px;padding-top:12px;border-top:2px solid #003d6b;font-size:11px;color:#94a3b8;display:flex;justify-content:space-between}</style></head><body>
            <div class="hdr"><img src="${LOGO_URL}" /><div class="hdr-text"><h1 class="hdr-title">Facility Summary — Board Report</h1><div class="hdr-sub">${centerName} · ${displayPeriod}</div></div></div><div class="accent"></div>
            <div class="section"><div class="section-title">Key Performance Indicators</div><div class="grid" style="grid-template-columns:repeat(3,1fr)"><div class="card card-accent" style="border-color:#1080ad"><div class="card-val" style="color:#1080ad">${currentPeriodVisits.length}</div><div class="card-lbl">Total Visits</div></div><div class="card card-accent" style="border-color:#16a34a"><div class="card-val" style="color:#16a34a">${newMembersThisPeriod.length}</div><div class="card-lbl">New Sign-ups</div></div><div class="card card-accent" style="border-color:#f59e0b"><div class="card-val" style="color:#f59e0b">${avgVisitsPerMember}</div><div class="card-lbl">Avg Visits / Member</div></div></div></div>
            <div class="grid"><div class="section"><div class="section-title">Membership Breakdown</div><table class="tbl"><thead><tr><th>Plan Type</th><th class="right">Members</th></tr></thead><tbody>${planRows}</tbody><tfoot><tr><td style="padding:10px 12px;border-top:2px solid #003d6b;font-weight:900;text-transform:uppercase;font-size:11px;">Total</td><td style="padding:10px 12px;border-top:2px solid #003d6b;text-align:right;font-weight:900;font-size:16px;color:#003d6b;">${scopedMembers.length}</td></tr></tfoot></table></div><div class="section"><div class="section-title">Monthly Revenue by Category</div><table class="tbl"><thead><tr><th>Category</th><th class="right">Amount</th></tr></thead><tbody>${revRows}</tbody><tfoot><tr><td style="padding:10px 12px;border-top:2px solid #003d6b;font-weight:900;text-transform:uppercase;font-size:11px;">Net Collected${boardRefundsTotal > 0 ? ' (after refunds)' : ''}</td><td style="padding:10px 12px;border-top:2px solid #003d6b;text-align:right;font-weight:900;font-size:16px;color:#16a34a;">$${Math.round(boardNet).toLocaleString()}</td></tr></tfoot></table></div></div> <div class="section"><div class="section-title">Unique Members by Category — Who Actually Visited</div><p style="font-size:9px;color:#94a3b8;margin:0 0 8px 0;font-style:italic">Distinct members per plan type who visited at least once during this period. This measures engagement, not roster size.</p><table class="tbl"><thead><tr><th>Category</th><th class="right">Unique Visitors</th></tr></thead><tbody>${boardUniqueRows || '<tr><td colspan="2" style="padding:12px;text-align:center;color:#94a3b8;font-style:italic">No visits recorded this period</td></tr>'}</tbody><tfoot><tr><td style="padding:10px 12px;border-top:2px solid #003d6b;font-weight:900;text-transform:uppercase;font-size:11px;">Total Unique</td><td style="padding:10px 12px;border-top:2px solid #003d6b;text-align:right;font-weight:900;font-size:16px;color:#1080ad;">${boardUniqueTotal}</td></tr></tfoot></table></div>
            <div class="grid"><div class="section"><div class="section-title">Collection Progress</div><div style="margin-top:8px"><div style="background:#e2e8f0;border-radius:6px;height:18px;overflow:hidden;position:relative"><div style="background:linear-gradient(to right,#16a34a,#1080ad);height:100%;width:${(function() { var g = viewingCenter === 'harper' ? 1000 : viewingCenter === 'anthony' ? 4000 : 5000; return g > 0 ? Math.min(100, Math.round((boardNet / g) * 100)) : 0; })()}%;border-radius:6px;transition:width 0.5s"></div></div><div style="display:flex;justify-content:space-between;margin-top:4px;font-size:10px;color:#94a3b8;font-weight:700"><span>Collection Rate</span><span style="color:#003d6b;font-weight:900">${(function() { var g = viewingCenter === 'harper' ? 1000 : viewingCenter === 'anthony' ? 4000 : 5000; return g > 0 ? Math.round((boardNet / g) * 100) : 0; })()}% ($${Math.round(boardNet).toLocaleString()} of $${(viewingCenter === 'harper' ? 1000 : viewingCenter === 'anthony' ? 4000 : 5000).toLocaleString()})</span></div></div></div><div class="section"><div class="section-title">Top 5 Most Active Members</div><table class="tbl"><thead><tr><th>Member</th><th class="right">Visits</th></tr></thead><tbody>${topVisitorRows || '<tr><td colspan="2" style="padding:12px;text-align:center;color:#94a3b8;font-style:italic">No data</td></tr>'}</tbody></table></div></div>
                       ${(function() { var classNames = ['Low-Impact Aerobics', 'Sit & Get Fit', 'Modified Sit & Get Fit', 'Low Impact Aerobics', 'Chair Class', 'Water Aerobics']; var classStats = classNames.map(function(cn) { var classVisits = currentPeriodVisits.filter(function(v) { return v.method === 'Class: ' + cn; }); if (classVisits.length === 0) return null; var uniqueDays = {}; classVisits.forEach(function(v) { uniqueDays[new Date(v.time).toDateString()] = true; }); var sessions = Object.keys(uniqueDays).length; return { name: cn, total: classVisits.length, sessions: sessions, avg: sessions > 0 ? Math.round(classVisits.length / sessions) : 0 }; }).filter(Boolean); if (classStats.length === 0) return ''; var rows = classStats.map(function(c) { return '<tr><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;">' + c.name + '</td><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:900;color:#1080ad;">' + c.total + '</td><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;text-align:center;">' + c.sessions + '</td><td style="padding:6px 12px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:700;color:#f59e0b;">' + c.avg + '</td></tr>'; }).join(''); return '<div class="section"><div class="section-title">Class Attendance</div><table class="tbl"><thead><tr><th>Class</th><th class="right">Total Attendees</th><th class="right">Sessions</th><th class="right">Avg / Session</th></tr></thead><tbody>' + rows + '</tbody></table></div>'; })()}
            <div class="footer"><span>Prepared by ${directorName} · Patterson Health Center</span><span>${new Date().toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'})}</span></div></body></html>`;
            const w = window.open('', '_blank'); w.document.write(html); w.document.close(); setTimeout(() => w.print(), 500);
          };

          return (
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-black text-[#001f3f]">Facility Summary Report</h2>
                  <p className="text-sm text-slate-500">Filter your facility data by month or quarter.</p>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <PeriodSelector value={reportMonth} onChange={(e) => setReportMonth(e.target.value)} customStart={customRangeStart} customEnd={customRangeEnd} onCustomStartChange={(e) => setCustomRangeStart(e.target.value)} onCustomEndChange={(e) => setCustomRangeEnd(e.target.value)} />
                  <button onClick={() => {
                    if (currentPeriodVisits.length === 0) { alert('No visits to export for this period.'); return; }
                    const csv = ["Date,Time,Name,Center,Plan Type,Check-In Method",...currentPeriodVisits.map(v => `"${new Date(v.time).toLocaleDateString()}","${new Date(v.time).toLocaleTimeString()}","${v.name}","${v.center}","${v.type}","${v.method || 'General Workout'}"`)].join('\n');
                    const b = new Blob([csv],{type:'text/csv'}); const u = window.URL.createObjectURL(b); const a = document.createElement('a'); a.href=u; a.download=`Visits_${reportMonth}.csv`; a.click(); window.URL.revokeObjectURL(u);
                  }} className="px-4 py-2 bg-[#1080ad] text-white rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-blue-800"><Download size={16}/> Visits CSV</button>

                  <button onClick={() => {
                    const isCustomRange = reportMonth === 'custom';
                    let rangeStart = null, rangeEnd = null, rangeMonthKeys = [];
                    if (isCustomRange) {
                      rangeStart = new Date(customRangeStart + 'T00:00:00');
                      rangeEnd = new Date(customRangeEnd + 'T23:59:59');
                      const monthSet = new Set();
                      for (let d = new Date(rangeStart); d <= rangeEnd; d.setDate(d.getDate() + 1)) {
                        monthSet.add(String(d.getMonth() + 1).padStart(2, '0') + '-' + d.getFullYear());
                      }
                      rangeMonthKeys = Array.from(monthSet);
                    }
                    const isInPeriod = (dateValue) => {
                      if (!dateValue) return false;
                      const d = (dateValue instanceof Date) ? dateValue : new Date(typeof dateValue === 'string' && dateValue.length === 10 ? dateValue + 'T12:00:00' : dateValue);
                      if (isNaN(d.getTime())) return false;
                      if (isCustomRange) return d >= rangeStart && d <= rangeEnd;
                      const [pStr, yStr] = reportMonth.split('-');
                      const yr = parseInt(yStr);
                      let targetMonths = [];
                      if (pStr.startsWith('Q')) { const q = parseInt(pStr.replace('Q', '')); targetMonths = [(q-1)*3, (q-1)*3+1, (q-1)*3+2]; } else { targetMonths = [parseInt(pStr) - 1]; }
                      return d.getFullYear() === yr && targetMonths.includes(d.getMonth());
                    };
                    const corporatePaidForPeriod = (sponsor, fieldName) => {
                      if (!sponsor || !sponsor[fieldName]) return false;
                      const entries = sponsor[fieldName].split(',');
                      if (isCustomRange) return rangeMonthKeys.some(k => entries.some(e => e.startsWith(k)));
                      return entries.some(e => e.startsWith(reportMonth));
                    };
                    const activePaidMembers = scopedMembers.filter(m => { if (m.status !== 'ACTIVE') return false; if (m.type.includes('HD6') || m.type.includes('HCHF') || m.type.includes('MILITARY') || m.type === 'FIRST DAY FREE') return false; if (m.type.includes('CORPORATE') || m.sponsorName) { const sponsor = corporatePartners.find(cp => cp.sponsorMatch === m.sponsorName); if (!sponsor) return false; const isMemHarper = m.center && m.center.toLowerCase().includes('harper'); const isMemAnthony = m.center && m.center.toLowerCase().includes('anthony'); if (corporatePaidForPeriod(sponsor, 'paidMonths')) return true; if (isMemHarper && corporatePaidForPeriod(sponsor, 'paidMonthsHarper')) return true; if (isMemAnthony && corporatePaidForPeriod(sponsor, 'paidMonthsAnthony')) return true; return false; } return payments.some(p => p.memberRecId === m.airtableId && !p.isRefund && isInPeriod(p.date)); });
                    if (activePaidMembers.length === 0) { alert('No completed payments found to report.'); return; }
                    const centerName = viewingCenter === 'both' ? 'All Centers' : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1) + ' Wellness Center';
                    let displayPeriod = '';
                    if (isCustomRange) {
                      const fmt = (dt) => dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      displayPeriod = fmt(rangeStart) + ' — ' + fmt(rangeEnd);
                    } else {
                      const [pStr, yStr] = reportMonth.split('-');
                      if (pStr.startsWith('Q')) { const q = parseInt(pStr.replace('Q', '')); displayPeriod = 'Q' + q + ' ' + yStr; } else { displayPeriod = new Date(parseInt(yStr), parseInt(pStr) - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); }
                    }
                    const standardMembers = activePaidMembers.filter(m => !m.type.includes('CORPORATE') && !m.sponsorName);
                    const corporateMembers = activePaidMembers.filter(m => m.type.includes('CORPORATE') || m.sponsorName);
                    const isCorpMem = (m) => m.type.includes('CORPORATE') || m.sponsorName;
                    const amountForMember = (m) => { if (isCorpMem(m)) return parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0; var paid = payments.filter(p => p.memberRecId === m.airtableId && !p.isRefund && p.date && isInPeriod(p.date)).reduce((s, p) => s + (parseFloat(String(p.amount).replace(/[^0-9.]/g, '')) || 0), 0); return paid > 0 ? paid : (parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0); };
                    const calcTotal = (mems) => mems.reduce((sum, m) => sum + amountForMember(m), 0);
                    const standardTotal = calcTotal(standardMembers); const corpTotal = calcTotal(corporateMembers); const grandTotal = standardTotal + corpTotal;
                    const getPayMethod = (m) => { if (m.type.includes('CORPORATE') || m.sponsorName) { const sponsor = corporatePartners.find(cp => cp.sponsorMatch === m.sponsorName); if (sponsor) { const findMatch = (field) => { if (!sponsor[field]) return null; const entries = sponsor[field].split(','); if (isCustomRange) return entries.find(e => rangeMonthKeys.some(k => e.startsWith(k))); return entries.find(e => e.startsWith(reportMonth)); }; const match = findMatch('paidMonths') || findMatch('paidMonthsHarper') || findMatch('paidMonthsAnthony'); if (match) return match.includes(':') ? match.split(':')[1] : 'Corp Payment'; } } var pm = m.paymentMethod || 'None Logged'; if (pm === 'Check' && m.checkNumber) pm = 'Check #' + m.checkNumber; return pm; };
                    const getPaymentForMember = (m) => {
                      const payList = payments.filter(p => p.memberRecId === m.airtableId);
                      if (payList.length === 0) return null;
                      const periodPay = payList.find(p => p.date && isInPeriod(p.date));
                      return periodPay || payList[payList.length - 1];
                    };
                    const cleanNote = (n) => {
                      if (!n) return '';
                      return n.replace(/\|?\s*(Check #[^\s\-]+ - )?Logged by staff via Wellness Hub\s*\|?/gi, '').replace(/\|\s*\|/g, '|').replace(/^\s*\|\s*|\s*\|\s*$/g, '').trim();
                    };
                    const buildTable = (mems, title, total) => { if (mems.length === 0) return ''; const rows = mems.map(m => { const finalRate = amountForMember(m); const payMethod = getPayMethod(m); const pay = getPaymentForMember(m); const payDate = pay && pay.date ? new Date(pay.date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '—'; const payNote = pay ? cleanNote(pay.notes) : ''; return `<tr><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${m.firstName} ${m.lastName}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${m.type}${m.sponsorName ? ` (${m.sponsorName})` : ''}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${payMethod}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 11px;">${payDate}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; color: #475569; font-size: 11px; font-style: ${payNote ? 'normal' : 'italic'};">${payNote || '—'}</td><td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight:bold; color: #16a34a;">$${finalRate.toFixed(2)}</td></tr>`; }).join(''); return `<h3 style="color:#003d6b; margin-top:30px; margin-bottom:10px; font-size:16px; text-transform:uppercase; letter-spacing:1px;">${title}</h3><table><thead><tr><th>Member Name</th><th>Plan Type</th><th>Payment Method</th><th>Payment Date</th><th>Notes</th><th>Final Rate</th></tr></thead><tbody>${rows}</tbody><tfoot><tr class="total-row"><td colspan="5" class="total-lbl">${title} Revenue:</td><td class="total-val">$${total.toFixed(2)}</td></tr></tfoot></table>`; };
                    const noteworthyPayments = activePaidMembers.map(m => { const pay = getPaymentForMember(m); if (!pay) return null; const n = cleanNote(pay.notes); if (!n) return null; return { member: m, note: n, amount: parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0, date: pay.date, method: getPayMethod(m) }; }).filter(Boolean);
                    const noteworthyBlock = noteworthyPayments.length === 0 ? '' : `<div style="margin-top: 20px; background: #fffbeb; border: 2px solid #f59e0b; border-radius: 8px; padding: 16px 20px;"><h3 style="color:#92400e; margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; display: flex; align-items: center; gap: 6px;">⚠ Noteworthy Payments (${noteworthyPayments.length})</h3><p style="font-size:10px; color:#a16207; margin: 0 0 12px 0; font-style: italic;">Payments with special notes or context that require attention</p><table style="width: 100%; font-size: 11px;"><thead><tr><th style="background: #f59e0b; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Member</th><th style="background: #f59e0b; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Date</th><th style="background: #f59e0b; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Method</th><th style="background: #f59e0b; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Amount</th><th style="background: #f59e0b; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Note</th></tr></thead><tbody>${noteworthyPayments.map(np => `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #fde68a; font-weight: bold;">${np.member.firstName} ${np.member.lastName}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fde68a; color: #64748b;">${np.date ? new Date(np.date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '—'}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fde68a;">${np.method}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fde68a; color: #16a34a; font-weight: bold;">$${np.amount.toFixed(2)}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fde68a; color: #475569;">${np.note}</td></tr>`).join('')}</tbody></table></div>`;
                    
const periodRefunds = payments.filter(p => { if (!p.date || !p.isRefund || !isInPeriod(p.date)) return false; if (viewingCenter === 'both') return true; const mem = members.find(mm => mm.airtableId === p.memberRecId); if (mem) return mem.center && mem.center.toLowerCase().includes(viewingCenter); const vis = visitors.find(vv => vv.airtableId === p.memberRecId); if (vis) return vis.center && vis.center.toLowerCase().includes(viewingCenter); return false; });
                    const refundsTotal = periodRefunds.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
                    const refundsBlock = periodRefunds.length === 0 ? '' : `<div style="margin-top: 20px; background: #fef2f2; border: 2px solid #ef4444; border-radius: 8px; padding: 16px 20px;"><h3 style="color:#991b1b; margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">↩ Refunds Issued (${periodRefunds.length})</h3><p style="font-size:10px; color:#b91c1c; margin: 0 0 12px 0; font-style: italic;">These are subtracted from total collected revenue below.</p><table style="width: 100%; font-size: 11px;"><thead><tr><th style="background: #ef4444; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Member / Visitor</th><th style="background: #ef4444; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Refund Date</th><th style="background: #ef4444; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Method</th><th style="background: #ef4444; color: white; text-align: right; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Amount</th><th style="background: #ef4444; color: white; text-align: left; padding: 8px 10px; font-size: 9px; text-transform: uppercase;">Reason</th></tr></thead><tbody>${periodRefunds.map(rp => { const mem = members.find(mm => mm.airtableId === rp.memberRecId); const vis = !mem ? visitors.find(vv => vv.airtableId === rp.memberRecId) : null; const name = mem ? `${mem.firstName} ${mem.lastName}` : vis ? `${vis.firstName} ${vis.lastName} (Visitor)` : 'Unknown'; const note = cleanNote(rp.notes).replace(/REFUND - Issued by staff via Wellness Hub/gi, '').replace(/\|/g, '').trim() || '—'; return `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #fecaca; font-weight: bold;">${name}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fecaca; color: #64748b;">${rp.date ? new Date(rp.date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '—'}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fecaca;">${rp.method}${rp.checkNumber ? ' #' + rp.checkNumber : ''}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fecaca; color: #ef4444; font-weight: bold; text-align: right;">-$${(parseFloat(rp.amount) || 0).toFixed(2)}</td><td style="padding: 8px 10px; border-bottom: 1px solid #fecaca; color: #475569;">${note}</td></tr>`; }).join('')}</tbody><tfoot><tr><td colspan="3" style="padding: 12px 10px; text-align: right; font-weight: 900; color: #991b1b; text-transform: uppercase; font-size: 11px;">Total Refunds:</td><td style="padding: 12px 10px; text-align: right; font-weight: 900; color: #ef4444; font-size: 14px;">-$${refundsTotal.toFixed(2)}</td><td></td></tr></tfoot></table></div>`;
                    const netCollected = grandTotal - refundsTotal;
                    
                    const html = `<!DOCTYPE html><html><head><title>Financial Report - ${centerName}</title><style>@media print { body { margin: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } } body { font-family: Arial, sans-serif; color: #1e293b; margin: 0; padding: 40px; } .hdr { background: #003d6b; padding: 20px; display: flex; align-items: center; gap: 15px; border-radius: 8px 8px 0 0; } .hdr img { height: 40px; } .hdr-text { color: white; } .hdr-title { font-size: 24px; font-weight: 900; margin: 0; } .hdr-sub { font-size: 12px; color: #8bb8d9; text-transform: uppercase; letter-spacing: 1px; } .accent { height: 4px; background: linear-gradient(to right, #dba51f, #dd6d22); margin-bottom: 30px; } .summary { display: flex; gap: 40px; margin-bottom: 20px; background: #f8fafc; padding: 15px 20px; border-radius: 8px; border: 1px solid #e2e8f0; } .sum-box { text-align: left; } .sum-lbl { font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase; letter-spacing: 1px; } .sum-val { font-size: 20px; font-weight: 900; color: #003d6b; margin-top: 5px; } table { width: 100%; border-collapse: collapse; font-size: 12px; } th { background: #003d6b; color: white; text-align: left; padding: 12px 10px; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; } td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; } tr:nth-child(even) { background-color: #f8fafc; } .total-row td { background: #fff; border-top: 2px solid #003d6b; border-bottom: none; padding-top: 20px; font-size: 14px; } .total-lbl { text-align: right; font-weight: 900; color: #1e293b; text-transform: uppercase; letter-spacing: 1px; } .total-val { font-size: 16px; font-weight: 900; color: #16a34a; text-align: left; padding-left: 12px;} .grand-total { margin-top: 30px; padding: 20px; background: #003d6b; color: white; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; font-size: 18px; font-weight: 900; } .gross-row { margin-top: 20px; padding: 12px 20px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #166534; } .gross-row strong { font-size: 15px; }</style></head><body><div class="hdr"><img src="${LOGO_URL}" /><div class="hdr-text"><h1 class="hdr-title">Financial Report</h1><div class="hdr-sub">${centerName} • ${displayPeriod}</div></div></div><div class="accent"></div><div class="summary"><div class="sum-box"><div class="sum-lbl">Total Paying Accounts</div><div class="sum-val">${activePaidMembers.length}</div></div><div class="sum-box"><div class="sum-lbl">Standard Members</div><div class="sum-val" style="color: #1080ad;">${standardMembers.length}</div></div><div class="sum-box"><div class="sum-lbl">Corporate Members</div><div class="sum-val" style="color: #8b5cf6;">${corporateMembers.length}</div></div></div>${buildTable(standardMembers, 'Standard Memberships', standardTotal)}${buildTable(corporateMembers, 'Corporate Memberships', corpTotal)}${refundsBlock}${periodRefunds.length > 0 ? `<div class="gross-row"><span>Gross Collected (before refunds)</span><strong>$${grandTotal.toFixed(2)}</strong></div>` : ''}<div class="grand-total"><span>NET COLLECTED REVENUE${periodRefunds.length > 0 ? ' (after refunds)' : ''}:</span><span>$${netCollected.toFixed(2)}</span></div></body></html>`;
                    const w = window.open('', '_blank'); w.document.write(html); w.document.close(); setTimeout(() => w.print(), 500);
                  }} className="px-4 py-2 bg-[#16a34a] text-white rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-green-700"><Printer size={16}/> Financials</button>

                  <button onClick={printBoardReport} className="px-4 py-2 bg-[#003d6b] text-white rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-[#001f3f] transition-colors"><FileText size={16}/> Board Report</button>

                  <button onClick={() => {
                    const centerName = viewingCenter === 'both' ? 'All Centers' : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1) + ' Wellness Center';
                    const isCustomRange = reportMonth === 'custom';
                    let yr, mo, monthName, rangeStart = null, rangeEnd = null, daysInMonth;
                    if (isCustomRange) {
                      rangeStart = new Date(customRangeStart + 'T00:00:00');
                      rangeEnd = new Date(customRangeEnd + 'T23:59:59');
                      yr = rangeStart.getFullYear();
                      mo = rangeStart.getMonth();
                      const fmt = (dt) => dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      monthName = fmt(rangeStart) + ' — ' + fmt(rangeEnd);
                      daysInMonth = Math.max(1, Math.round((rangeEnd - rangeStart) / (1000 * 60 * 60 * 24)) + 1);
                    } else {
                      const [pStr, yStr] = reportMonth.split('-');
                      if (pStr.startsWith('Q')) { alert('Monthly Summary needs a specific month or custom range, not a quarter.'); return; }
                      yr = parseInt(yStr);
                      mo = parseInt(pStr) - 1;
                      monthName = new Date(yr, mo).toLocaleDateString('en-US', { month: 'long' });
                      daysInMonth = new Date(yr, mo + 1, 0).getDate();
                    }
                    const isInPeriod = (dateValue) => {
                      if (!dateValue) return false;
                      const d = (dateValue instanceof Date) ? dateValue : new Date(typeof dateValue === 'string' && dateValue.length === 10 ? dateValue + 'T12:00:00' : dateValue);
                      if (isNaN(d.getTime())) return false;
                      if (isCustomRange) return d >= rangeStart && d <= rangeEnd;
                      return d.getFullYear() === yr && d.getMonth() === mo;
                    };
                    
                    // Visit data for the selected period
                    const monthVisits = visits.filter(v => { if (!v.time || !isInPeriod(v.time)) return false; if (viewingCenter === 'both') return true; return v.center && v.center.toLowerCase().includes(viewingCenter); });
                    const monthDayPasses = monthVisits.filter(v => v.type && v.type.includes('VISITOR')).length;
                                        // Weighted operating days: Mon-Fri count as a full day, Sat and Sun as half.
                    // A month still in progress only counts the days that have actually happened.
                    const weightedDays = (() => {
                      const now = new Date();
                      let from, to;
                      if (isCustomRange) { from = new Date(rangeStart); to = new Date(rangeEnd); }
                      else { from = new Date(yr, mo, 1); to = new Date(yr, mo + 1, 0); }
                      const todayOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                      if (to > todayOnly) to = todayOnly;
                      let total = 0;
                      for (let d = new Date(from.getFullYear(), from.getMonth(), from.getDate()); d <= to; d.setDate(d.getDate() + 1)) {
                        const wd = d.getDay();
                        total += (wd === 0 || wd === 6) ? 0.5 : 1;
                      }
                      return Math.max(0.5, total);
                    })();
                    const avgPerDay = Math.round(monthVisits.length / weightedDays);
                    
                    // Employee + family visits
                    const corpVisits = monthVisits.filter(v => v.type && v.type.includes('CORPORATE'));                     const hd6hchfVisits = monthVisits.filter(v => v.type && (v.type.includes('HD6') || v.type === 'HCHF'));
                    
                    // Unique members by category (distinct names, not visit counts)
                    const monthlyUniqueByCategory = {};
                    const catForType = (t) => {
                      if (!t) return 'Other';
                      if (t.includes('HD6') || t === 'HCHF') return 'HD6 / HCHF';
                      if (t.includes('CORPORATE')) return 'Paying Corporate';
                      if (t === 'SINGLE') return 'Single';
                      if (t === 'FAMILY') return 'Family';
                      if (t === 'SENIOR' || t === 'SENIOR CITIZEN') return 'Senior';
                      if (t === 'SENIOR FAMILY') return 'Senior Family';
                      if (t.includes('STUDENT')) return 'Student';
                      if (t.includes('MILITARY')) return 'Military';
                      if (t.includes('VISITOR') || t.includes('DAY PASS')) return 'Visitor Passes';
                      return 'Other';
                    };
                    monthVisits.forEach(v => {
                      const cat = catForType(v.type);
                      if (!monthlyUniqueByCategory[cat]) monthlyUniqueByCategory[cat] = new Set();
                      monthlyUniqueByCategory[cat].add((v.name || '').toLowerCase().trim());
                    });
                    const monthlyCategoryOrder = ['Single', 'Family', 'Senior', 'Senior Family', 'Student', 'Paying Corporate', 'HD6 / HCHF', 'Military', 'Visitor Passes', 'Other'];
                    const monthlyUniqueRows = monthlyCategoryOrder
                      .filter(cat => monthlyUniqueByCategory[cat] && monthlyUniqueByCategory[cat].size > 0)
                      .map(cat => `<tr><td class="stat-label">${cat}</td><td class="stat-value">${monthlyUniqueByCategory[cat].size}</td></tr>`)
                      .join('');
                    const monthlyUniqueTotal = Object.values(monthlyUniqueByCategory).reduce((s, set) => s + set.size, 0);
                    const empVisits = monthVisits.filter(v => (!v.type || !v.type.includes('VISITOR')) && !(v.type && (v.type.includes('CORPORATE') || v.type.includes('HD6'))));
                    
                    // Membership stats
                    const singleCount = scopedMembers.filter(m => m.type === 'SINGLE').length;
                    const familyCount = scopedMembers.filter(m => m.type === 'FAMILY').length;
                    const studentCount = scopedMembers.filter(m => m.type.includes('STUDENT')).length;
                    const seniorCount = scopedMembers.filter(m => m.type === 'SENIOR' || m.type === 'SENIOR CITIZEN').length;
                    const seniorFamCount = scopedMembers.filter(m => m.type === 'SENIOR FAMILY').length;
                    const corpCount = scopedMembers.filter(m => m.type.includes('CORPORATE')).length;
                    const totalClassMembers = scopedMembers.length;
                    
                    // Corporate breakdown
                    const corpMemsSingle = scopedMembers.filter(m => m.type === 'CORPORATE').length;
                    const corpMemsFam = scopedMembers.filter(m => m.type === 'CORPORATE FAMILY').length;
                                        
                    // New members
                    const newMembers = scopedMembers.filter(mem => { if (!mem.startDate) return false; const d = new Date(mem.startDate); return d.getFullYear() === yr && d.getMonth() === mo; });
                    
                    // Day pass visitors this month (walk-ins only)
                    const dayPassVisitors = visitors.filter(v => v.passType === 'Day Pass' && v.purchaseDate && new Date(v.purchaseDate).getFullYear() === yr && new Date(v.purchaseDate).getMonth() === mo).length;
                    // Member day-pass payments this month ($5 amount, member payment record)
                    const memberDayPasses = payments.filter(p => { if (!p.date) return false; const d = new Date(p.date); const amt = parseFloat(p.amount) || 0; return d.getFullYear() === yr && d.getMonth() === mo && amt === 5 && p.memberId !== 'VISITOR'; }).length;
                    const totalDayPasses = dayPassVisitors + memberDayPasses;
                    
                  // Revenue calculations based on actual payments — pulls from Payments table AND Visitor purchase records
                   const monthStandardPayments = payments.filter(p => {
                      if (!p.date || !isInPeriod(p.date)) return false;
                      if (viewingCenter === 'both') return true;
                      const mem = members.find(mm => mm.airtableId === p.memberRecId);
                      if (mem) return mem.center && mem.center.toLowerCase().includes(viewingCenter);
                      const vis = visitors.find(vv => vv.airtableId === p.memberRecId);
                      if (vis) return vis.center && vis.center.toLowerCase().includes(viewingCenter);
                      return false;
                    });
                    const monthVisitorPayments = visitors.filter(v => {
                      if (!v.purchaseDate || !v.amountPaid || v.amountPaid <= 0) return false;
                      if (!isInPeriod(v.purchaseDate)) return false;
                      if (viewingCenter === 'both') return true;
                      return v.center && v.center.toLowerCase().includes(viewingCenter);
                    }).map(v => ({
                      airtableId: 'vis_' + v.airtableId,
                      memberRecId: v.airtableId,
                      memberId: 'VISITOR',
                      amount: v.amountPaid,
                      date: v.purchaseDate,
                      method: v.paymentMethod || 'Unknown',
                      notes: 'Visitor Pass: ' + v.passType,
                      isRefund: false
                    }));
                    const monthPayments = [...monthStandardPayments, ...monthVisitorPayments];
                    const grossCollected = monthPayments.filter(p => !p.isRefund).reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
                    const monthRefunds = monthPayments.filter(p => p.isRefund);
                    const totalRefunds = monthRefunds.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
                    const netCollected = grossCollected - totalRefunds;
                    const byMethod = {};
                    monthPayments.forEach(p => {
                      const methodKey = p.method || 'Unknown';
                      const amt = parseFloat(p.amount) || 0;
                      byMethod[methodKey] = (byMethod[methodKey] || 0) + (p.isRefund ? -amt : amt);
                    });
                    const methodColors = { Cash: '#16a34a', Check: '#f59e0b', Card: '#8b5cf6', ACH: '#1080ad', Unknown: '#64748b', Other: '#94a3b8' };
                    
                    // Build pie chart CSS
                    const pieData = [
                      { label: 'Single', value: singleCount, color: '#1080ad' },
                      { label: 'Family', value: familyCount, color: '#f59e0b' },
                      { label: 'Student', value: studentCount, color: '#8b5cf6' },
                      { label: 'Senior', value: seniorCount, color: '#16a34a' },
                      { label: 'Sr. Family', value: seniorFamCount, color: '#059669' },
                      { label: 'Corporate', value: corpCount, color: '#ef4444' },
                    ].filter(d => d.value > 0);
                    const pieTotal = pieData.reduce((s, d) => s + d.value, 0) || 1;
                    let cumPct = 0;
                    const pieStops = pieData.map(d => {
                      const pct = (d.value / pieTotal) * 100;
                      const stop = `${d.color} ${cumPct}% ${cumPct + pct}%`;
                      cumPct += pct;
                      return stop;
                    }).join(', ');
                    const pieLegend = pieData.map(d => `<div style="display:flex;justify-content:space-between;align-items:center;padding:3px 0;border-bottom:1px solid #f1f5f9"><div style="display:flex;align-items:center;gap:6px"><span style="width:10px;height:10px;border-radius:50%;background:${d.color};display:inline-block"></span><span style="font-size:11px;font-weight:600;color:#334155">${d.label}</span></div><span style="font-size:12px;font-weight:900;color:#003d6b">${d.value}</span></div>`).join('');

                    const html = `<!DOCTYPE html><html><head><title>${centerName} ${monthName} ${yr} Summary</title><style>@page{margin:0.5in}@media print{body{margin:0;padding:0}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0;padding:20px;max-width:850px;margin:0 auto}table{width:100%;border-collapse:collapse;margin-bottom:16px;font-size:11px}th,td{border:1px solid #cbd5e1;padding:5px 10px}th{background:#003d6b;color:white;font-size:9px;text-transform:uppercase;letter-spacing:0.5px;font-weight:700}td{font-weight:600}.hdr{background:#003d6b;padding:14px 28px;display:flex;justify-content:space-between;align-items:center;border-radius:6px 6px 0 0}.hdr img{height:30px}.hdr-text{text-align:right;color:white}.hdr-title{font-size:20px;font-weight:900;margin:0}.hdr-sub{font-size:9px;color:#8bb8d9;letter-spacing:1px;margin-top:2px}.accent{height:3px;background:linear-gradient(to right,#dba51f,#dd6d22);margin-bottom:20px}.section-title{font-size:12px;font-weight:900;color:#003d6b;margin:16px 0 6px 0;padding-bottom:3px;border-bottom:2px solid #003d6b}.stat-label{background:#f8fafc;font-weight:700;color:#334155}.stat-value{text-align:right;font-weight:900;color:#003d6b;font-size:12px}.kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px}.kpi{background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:10px;border-left:4px solid}.kpi-val{font-size:22px;font-weight:900;margin-bottom:1px}.kpi-lbl{font-size:8px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px}.chart-row{display:flex;gap:20px;align-items:flex-start;margin-bottom:16px}.pie-wrap{width:140px;height:140px;border-radius:50%;position:relative;flex-shrink:0}.pie-center{position:absolute;inset:28px;background:white;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center}.pie-center-val{font-size:22px;font-weight:900;color:#003d6b;line-height:1}.pie-center-lbl{font-size:7px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1px}.legend{flex:1}.footer{margin-top:16px;padding-top:8px;border-top:2px solid #003d6b;font-size:9px;color:#94a3b8;display:flex;justify-content:space-between}</style></head><body>
<div class="hdr"><img src="${LOGO_URL}" /><div class="hdr-text"><h1 class="hdr-title">${monthName} ${yr} Summary</h1><div class="hdr-sub">${centerName}</div></div></div><div class="accent"></div>

<div class="kpi-grid">
<div class="kpi" style="border-color:#1080ad"><div class="kpi-val" style="color:#1080ad">${monthVisits.length}</div><div class="kpi-lbl">Total Visits</div></div>
<div class="kpi" style="border-color:#16a34a"><div class="kpi-val" style="color:#16a34a">${avgPerDay}</div><div class="kpi-lbl">Avg / Day*</div></div>
<div class="kpi" style="border-color:#f59e0b"><div class="kpi-val" style="color:#f59e0b">${newMembers.length}</div><div class="kpi-lbl">New Members</div></div>
<div class="kpi" style="border-color:#8b5cf6"><div class="kpi-val" style="color:#8b5cf6">${totalClassMembers}</div><div class="kpi-lbl">Total Members</div></div>
</div>

<div class="chart-row">
<div class="pie-wrap" style="background:conic-gradient(${pieStops || '#e2e8f0 0% 100%'})"><div class="pie-center"><div class="pie-center-val">${pieTotal}</div><div class="pie-center-lbl">Members</div></div></div>
<div class="legend"><div class="section-title" style="margin-top:0">Membership Breakdown</div>${pieLegend}</div>
</div>

<div class="section-title">Monthly Overview</div>
<table><thead><tr><th>Metric</th><th style="text-align:right">Value</th></tr></thead><tbody>
<tr><td class="stat-label">Total Visits</td><td class="stat-value">${monthVisits.length}</td></tr>
<tr><td class="stat-label">Average Visits Per Day*</td><td class="stat-value">${avgPerDay}</td></tr><tr><td class="stat-label" colspan="2" style="font-size:10px;color:#888;font-style:italic">*Based on ${weightedDays} operating days — weekdays count as one day, Saturday and Sunday as half, since the centers run limited hours then. A month in progress counts only the days so far.</td></tr><tr><td class="stat-label">Employee & Family Visits</td><td class="stat-value">${empVisits.length}</td></tr>
<tr><td class="stat-label">Paying Corporate Visits</td><td class="stat-value">${corpVisits.length}</td></tr>
<tr><td class="stat-label">HD6 / HCHF Visits</td><td class="stat-value">${hd6hchfVisits.length}</td></tr></tbody></table>

<div class="section-title">Unique Members by Category</div>
<p style="font-size:9px;color:#94a3b8;margin:0 0 8px 0;font-style:italic">Distinct members per plan type who visited at least once during this period.</p>
<table><thead><tr><th>Category</th><th style="text-align:right">Unique Members</th></tr></thead><tbody>
${monthlyUniqueRows}
<tr style="background:#f0fdf4"><td class="stat-label" style="font-weight:900;color:#003d6b;text-transform:uppercase;letter-spacing:0.5px;font-size:10px">Total Unique Members</td><td class="stat-value" style="color:#16a34a;font-size:14px">${monthlyUniqueTotal}</td></tr>
</tbody></table>

<div class="section-title">Revenue Collected</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
<div>
<table><thead><tr><th>Category</th><th style="text-align:right">Amount</th></tr></thead><tbody>
<tr><td class="stat-label">Gross Collected</td><td class="stat-value" style="color:#16a34a">$${grossCollected.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td></tr>
${totalRefunds > 0 ? `<tr><td class="stat-label" style="color:#991b1b">Refunds Issued (${monthRefunds.length})</td><td class="stat-value" style="color:#ef4444">-$${totalRefunds.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td></tr>` : ''}
<tr style="background:#f0fdf4"><td class="stat-label" style="font-weight:900;color:#003d6b;text-transform:uppercase;letter-spacing:0.5px;font-size:10px">Net Collected</td><td class="stat-value" style="color:#16a34a;font-size:14px">$${netCollected.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td></tr>
</tbody></table>
</div>
<div>
<table><thead><tr><th>Method</th><th style="text-align:right">Net Amount</th></tr></thead><tbody>
${Object.entries(byMethod).sort((a, b) => b[1] - a[1]).map(([m, amt]) => `<tr><td class="stat-label" style="display:flex;align-items:center;gap:6px"><span style="width:8px;height:8px;border-radius:50%;background:${methodColors[m] || '#64748b'};display:inline-block"></span>${m}</td><td class="stat-value" style="color:${amt < 0 ? '#ef4444' : '#003d6b'}">${amt < 0 ? '-' : ''}$${Math.abs(amt).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td></tr>`).join('') || '<tr><td colspan="2" style="padding:12px;text-align:center;color:#94a3b8;font-style:italic">No payments this month</td></tr>'}
</tbody></table>
</div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
<div>
<div class="section-title">Corporate Breakdown</div>
<table><thead><tr><th>Category</th><th style="text-align:right">Count</th></tr></thead><tbody>
<tr><td class="stat-label">Single Memberships</td><td class="stat-value">${corpMemsSingle}</td></tr>
<tr><td class="stat-label">Family Memberships</td><td class="stat-value">${corpMemsFam}</td></tr>
</tbody></table>
</div>
<div>
<div class="section-title">Other Information</div>
<table><thead><tr><th>Metric</th><th style="text-align:right">Value</th></tr></thead><tbody>
<tr><td class="stat-label">New Members</td><td class="stat-value">${newMembers.length}</td></tr>
<tr><td class="stat-label">Day Pass Activity (Total)</td><td class="stat-value">${totalDayPasses}</td></tr>
<tr><td class="stat-label" style="font-size:10px;color:#94a3b8;padding-left:20px;">— Walk-in Visitors</td><td class="stat-value" style="font-size:14px;color:#64748b;">${dayPassVisitors}</td></tr>
<tr><td class="stat-label" style="font-size:10px;color:#94a3b8;padding-left:20px;">— Existing Members ($5)</td><td class="stat-value" style="font-size:14px;color:#64748b;">${memberDayPasses}</td></tr>
</tbody></table>
</div>
</div>

${(function() { var classNames = ['Low-Impact Aerobics', 'Sit & Get Fit', 'Modified Sit & Get Fit', 'Low Impact Aerobics', 'Chair Class', 'Water Aerobics']; var classStats = classNames.map(function(cn) { var cv = monthVisits.filter(function(v) { return v.method === 'Class: ' + cn; }); if (cv.length === 0) return null; var days = {}; cv.forEach(function(v) { days[new Date(v.time).toDateString()] = true; }); var sess = Object.keys(days).length; return { name: cn, total: cv.length, sessions: sess, avg: sess > 0 ? Math.round(cv.length / sess) : 0 }; }).filter(Boolean); if (classStats.length === 0) return ''; var rows = classStats.map(function(c) { return '<tr><td class="stat-label">' + c.name + '</td><td class="stat-value">' + c.total + '</td><td class="stat-value">' + c.sessions + '</td><td class="stat-value">' + c.avg + '</td></tr>'; }).join(''); return '<div class="section-title">Class Attendance</div><table><thead><tr><th>Class Name</th><th style="text-align:right">Attendees</th><th style="text-align:right">Sessions</th><th style="text-align:right">Avg/Session</th></tr></thead><tbody>' + rows + '</tbody></table>'; })()}

<div class="footer"><span>Prepared by Patterson Health Center · Wellness Hub</span><span>${new Date().toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'})}</span></div>
</body></html>`;
                    const w = window.open('', '_blank'); w.document.write(html); w.document.close(); setTimeout(() => w.print(), 500);
                  }} className="px-4 py-2 bg-[#dd6d22] text-white rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-orange-700 transition-colors"><Download size={16}/> Monthly Summary</button>

                  <button onClick={() => {
                    const activePaidMembers = scopedMembers.filter(m => { if (m.status !== 'ACTIVE') return false; if (m.type.includes('HD6') || m.type.includes('HCHF') || m.type.includes('MILITARY') || m.type === 'FIRST DAY FREE') return false; if (m.type.includes('CORPORATE') || m.sponsorName) { const sponsor = corporatePartners.find(cp => cp.sponsorMatch === m.sponsorName); return sponsor && sponsor.paidMonths && sponsor.paidMonths.includes(reportMonth); } return !!m.paymentMethod; });
                    if (activePaidMembers.length === 0) { alert('No completed payments found to report.'); return; }
                    const getPayMethod = (m) => { if (m.type.includes('CORPORATE') || m.sponsorName) { const sponsor = corporatePartners.find(cp => cp.sponsorMatch === m.sponsorName); if (sponsor) { const isMemHarper = m.center && m.center.toLowerCase().includes('harper'); const isMemAnthony = m.center && m.center.toLowerCase().includes('anthony'); const unifiedMatch = sponsor.paidMonths && sponsor.paidMonths.split(',').find(str => str.startsWith(reportMonth)); const harperMatch = sponsor.paidMonthsHarper && sponsor.paidMonthsHarper.split(',').find(str => str.startsWith(reportMonth)); const anthonyMatch = sponsor.paidMonthsAnthony && sponsor.paidMonthsAnthony.split(',').find(str => str.startsWith(reportMonth)); const match = unifiedMatch || (isMemHarper && harperMatch) || (isMemAnthony && anthonyMatch); if (match) return match.includes(':') ? match.split(':')[1] : 'Corp Payment'; } } var pm = m.paymentMethod || 'None Logged'; if (pm === 'Check' && m.checkNumber) pm = 'Check #' + m.checkNumber; return pm; };
                    const csv = ["Category,Member Name,Plan Type,Sponsor,Payment Method,Final Rate", ...activePaidMembers.map(m => { const isCorp = m.type.includes('CORPORATE') || m.sponsorName ? 'Corporate' : 'Standard'; return `"${isCorp}","${m.firstName} ${m.lastName}","${m.type}","${m.sponsorName || 'N/A'}","${getPayMethod(m)}","$${parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || '0'}"`; })].join('\n');
                    const b = new Blob([csv],{type:'text/csv'}); const u = window.URL.createObjectURL(b); const a = document.createElement('a'); a.href=u; a.download=`Financial_Report_${reportMonth}.csv`; a.click(); window.URL.revokeObjectURL(u);
                  }} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50"><Download size={16}/> CSV</button>
                </div>
              </div>

              {/* TOP STAT CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-2">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-blue-500"><p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Visits</p><p className="text-4xl font-black text-slate-800">{currentPeriodVisits.length}</p></div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-green-500"><p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">New Sign-Ups</p><p className="text-4xl font-black text-slate-800">{newMembersThisPeriod.length}</p></div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-amber-500"><p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">24/7 Passes (New)</p><p className="text-4xl font-black text-slate-800">{newMembersThisPeriod.filter(m => m.access247).length}</p></div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-t-4 border-t-purple-500"><p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Orientations</p><p className="text-4xl font-black text-slate-800">{newMembersThisPeriod.filter(m => m.needsOrientation).length}</p></div>
              </div>

                       
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-md font-black text-[#001f3f] mb-6 flex items-center gap-2"><TrendingUp size={18} className="text-[#16a34a]"/> Collected Revenue by Plan Type</h3>
                  {revChartData.length > 0 ? (
                    <div className="space-y-4">
                      <DonutChart data={revChartData} totalLabel="Revenue" />
                    </div>
                  ) : <p className="text-sm text-slate-400 italic">No payments collected this period.</p>}
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-md font-black text-[#001f3f] mb-6 flex items-center gap-2"><Activity size={18} className="text-[#1080ad]" /> Actual Revenue</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <div><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Actual Monthly Revenue</p><p className="text-3xl font-black text-[#16a34a]">${Math.round(totalCollected).toLocaleString()}</p></div>
                        <div className="text-right"><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Goal</p><p className="text-lg font-black text-slate-400">${viewingCenter === 'harper' ? '1,000' : viewingCenter === 'anthony' ? '4,000' : '5,000'}</p></div>
                      </div>
                    </div>
                    <ProgressBar value={Math.round(totalCollected)} max={viewingCenter === 'harper' ? 1000 : viewingCenter === 'anthony' ? 4000 : 5000} color="#16a34a" label="Collected vs Goal" />
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                        <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Members</p>
                        <p className="text-2xl font-black text-[#16a34a]">${Math.round(actualRevenue).toLocaleString()}</p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                        <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-1">Corporate</p>
                        <p className="text-2xl font-black text-[#8b5cf6]">${Math.round(corpCollected).toLocaleString()}</p>
                      </div>
                      <div className="bg-teal-50 p-4 rounded-xl border border-teal-100">
                        <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-1">Visitors</p>
                        <p className="text-2xl font-black text-[#14b8a6]">${Math.round(visitorRevenue).toLocaleString()}</p>
                      </div>
                      <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                        <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Outstanding</p>
                        <p className="text-2xl font-black text-red-500">${Math.round(Math.max(0, (viewingCenter === 'harper' ? 1000 : viewingCenter === 'anthony' ? 4000 : 5000) - totalCollected)).toLocaleString()}</p>
                      </div>
                    </div>

                    {/* who paid, company by company */}
                    <div className="mt-4 bg-purple-50 border border-purple-100 rounded-xl p-4">
                      <div className="flex justify-between items-center mb-3">
                        <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Corporate Payments Received ({displayPeriod})</p>
                        <p className="text-sm font-black text-[#8b5cf6]">${Math.round(corpCollected).toLocaleString()}</p>
                      </div>
                      {corpPaidByCompany.length > 0 ? (
                        <div className="space-y-1">
                          {corpPaidByCompany.map(function(row) { return (
                            <div key={row.name} className="flex justify-between items-center bg-white rounded-lg px-3 py-2 border border-purple-100">
                              <div>
                                <p className="text-sm font-black text-[#001f3f]">{row.name}</p>
                                <p className="text-[11px] font-bold text-slate-600">{row.peopleCount} {row.peopleCount === 1 ? 'employee' : 'employees'}{row.monthCount > 1 ? ' · ' + row.monthCount + ' months' : ''}</p>
                              </div>
                              <p className="text-base font-black text-[#8b5cf6]">${Math.round(row.amount).toLocaleString()}</p>
                            </div>
                          ); })}
                        </div>
                      ) : (
                        <p className="text-sm font-bold text-slate-600">No corporate payments recorded in this period.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* EXISTING: TOP VISITORS + SLIPPING AWAY */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-md font-black text-[#001f3f] mb-4 flex items-center gap-2">🏆 Top Visitors ({displayPeriod})</h3>
                  {topMembers.length > 0 ? topMembers.map(([name, count], index) => (
                    <div key={name} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mb-2">
                      <div className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-amber-400 text-white flex items-center justify-center text-xs font-bold">{index + 1}</span><span className="font-bold text-slate-700">{name}</span></div>
                      <span className="text-sm font-bold text-blue-600">{count} visits</span>
                    </div>
                  )) : <p className="text-sm text-slate-400">No visits recorded yet.</p>}
                </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-md font-black text-[#001f3f] mb-4 flex items-center gap-2">👥 Unique Visitors by Category</h3>
                  <p className="text-[10px] text-slate-400 mb-3">Distinct members per plan type who visited at least once during {displayPeriod}.</p>
                  {(() => {
                    const uniqueNamesByCategory = {};
                    const catForType = (t) => {
                      if (!t) return 'Other';
                      if (t.includes('HD6') || t === 'HCHF') return 'HD6 / HCHF';
                      if (t.includes('CORPORATE')) return 'Paying Corporate';
                      if (t === 'SINGLE') return 'Single';
                      if (t === 'FAMILY') return 'Family';
                      if (t === 'SENIOR' || t === 'SENIOR CITIZEN') return 'Senior';
                      if (t === 'SENIOR FAMILY') return 'Senior Family';
                      if (t.includes('STUDENT')) return 'Student';
                      if (t.includes('MILITARY')) return 'Military';
                      if (t.includes('VISITOR') || t.includes('DAY PASS')) return 'Visitor Passes';
                      return 'Other';
                    };
                    currentPeriodVisits.forEach(v => {
                      const cat = catForType(v.type);
                      if (!uniqueNamesByCategory[cat]) uniqueNamesByCategory[cat] = new Set();
                      uniqueNamesByCategory[cat].add((v.name || '').toLowerCase().trim());
                    });
                    const ordered = ['Single', 'Family', 'Senior', 'Senior Family', 'Student', 'Paying Corporate', 'HD6 / HCHF', 'Military', 'Visitor Passes', 'Other'];
                    const rows = ordered.filter(cat => uniqueNamesByCategory[cat] && uniqueNamesByCategory[cat].size > 0);
                    if (rows.length === 0) return <p className="text-sm text-slate-400">No visits recorded in this period.</p>;
                    const catColors = { 'Single': '#1080ad', 'Family': '#f59e0b', 'Senior': '#16a34a', 'Senior Family': '#16a34a', 'Student': '#8b5cf6', 'Paying Corporate': '#ef4444', 'HD6 / HCHF': '#dba51f', 'Military': '#64748b', 'Visitor Passes': '#14b8a6', 'Other': '#94a3b8' };
                    const total = rows.reduce((s, cat) => s + uniqueNamesByCategory[cat].size, 0);
                    return (<div className="space-y-2">{rows.map(cat => { const count = uniqueNamesByCategory[cat].size; const pct = total > 0 ? Math.round((count / total) * 100) : 0; return (<div key={cat} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50"><div className="flex items-center gap-3 flex-1"><div className="w-2 h-8 rounded" style={{background: catColors[cat] || '#94a3b8'}}></div><span className="font-bold text-slate-700 text-sm">{cat}</span></div><div className="flex items-center gap-3"><span className="text-xs text-slate-400">{pct}%</span><span className="font-black text-slate-800 text-lg w-10 text-right">{count}</span></div></div>); })}<div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center"><span className="text-xs font-black uppercase tracking-widest text-slate-500">Total Unique</span><span className="font-black text-slate-800 text-xl">{total}</span></div></div>);
                  })()}
                </div>
              </div>

              {/* EXISTING: VISITS BY PLAN + DAY OF WEEK */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-md font-black text-[#001f3f] mb-4">Visits by Plan Type</h3>
                  <div className="space-y-3">
                    {[{l: 'Single', k: 'SINGLE'}, {l: 'Family', k: 'FAMILY'}, {l: 'Senior', k: 'SENIOR'}, {l: 'Student', k: 'STUDENT'}, {l: 'Corporate', k: 'CORPORATE'}, {l: 'Military', k: 'ACTIVE MILITARY'}].map(plan => {
                      const count = (visitsByPlan[plan.k] || 0) + (plan.k === 'SENIOR' ? (visitsByPlan['SENIOR CITIZEN'] || 0) + (visitsByPlan['SENIOR FAMILY'] || 0) : 0) + (plan.k === 'CORPORATE' ? (visitsByPlan['CORPORATE FAMILY'] || 0) : 0);
                      return (
                        <div key={plan.k} className="flex justify-between items-center border-b border-slate-50 pb-2">
                          <span className="text-sm font-semibold text-slate-600">{plan.l}</span>
                          <span className="font-black text-slate-800">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-md font-black text-[#001f3f] mb-6">Busiest Days of the Week</h3>
                  <MiniBarChart data={dayChartData} />
                </div>
              </div>

            </div>
          );
        })()}

        {activeTab === 'cardqueue' && (() => {           const cancelledCardRequests = cardQueue.filter(c => c.status === 'Cancelled' && String(c.statusNote || '').indexOf('[cleared]') === -1);           const pendingRequests = cardQueue.filter(c => c.status === 'Pending').sort((a, b) => new Date(b.requestedDate) - new Date(a.requestedDate));           const printedRequests = cardQueue.filter(c => c.status === 'Printed').sort((a, b) => new Date(b.printedDate || b.requestedDate) - new Date(a.printedDate || a.requestedDate)); const issuedRequests = cardQueue.filter(c => c.status === 'Issued').sort((a, b) => new Date(b.issuedDate || b.printedDate || b.requestedDate) - new Date(a.issuedDate || a.printedDate || a.requestedDate));           const handleMarkPrinted = async function(req) {             try {               const res = await logFetch('/api/update-card-request', {                 method: 'POST',                 headers: { 'Content-Type': 'application/json' },                 body: JSON.stringify({ recordId: req.airtableId, status: 'Printed' })               });               const result = await res.json();               if (result.success) {                 setCardQueue(prev => prev.map(c => c.airtableId === req.airtableId ? Object.assign({}, c, { status: 'Printed', printedDate: new Date().toLocaleDateString('en-CA') }) : c));                 showToast('Marked as printed.', 'success', 3000);               } else {                 alert('Error: ' + (result.error || 'Could not update.'));               }             } catch (err) {               alert('Network error.');             }           }; const handleMarkIssued = async function(req) { try { const res = await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, status: 'Issued', issuedDate: new Date().toLocaleDateString('en-CA') }) }); const result = await res.json(); if (result.success) { setCardQueue(prev => prev.map(c => c.airtableId === req.airtableId ? Object.assign({}, c, { status: 'Issued', issuedDate: new Date().toLocaleDateString('en-CA') }) : c)); showToast('Marked as issued.', 'success', 3000); } else { alert('Error: ' + (result.error || 'Could not update.')); } } catch (err) { alert('Network error.'); } };
          const handleRevertToPending = async function(req) { try { const res = await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, status: 'Pending' }) }); const result = await res.json(); if (result.success) { setCardQueue(prev => prev.map(c => c.airtableId === req.airtableId ? Object.assign({}, c, { status: 'Pending', printedDate: '', issuedDate: '' }) : c)); showToast('Reverted to pending.', 'success', 3000); } else { alert('Error: ' + (result.error || 'Could not update.')); } } catch (err) { alert('Network error.'); } };
          const handleSetStatusNote = async function(req) {
            var entered = window.prompt('Add a note the requesting director will see on their dashboard.\n\nFor example: "Waiting on card stock" or "Printing Friday."', req.statusNote || '');
            if (entered === null) return;
            try {
              var res = await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, statusNote: entered.trim() }) });
              var result = await res.json();
              if (result.success) {
                setCardQueue(prev => prev.map(c => c.airtableId === req.airtableId ? Object.assign({}, c, { statusNote: entered.trim() }) : c));
                showToast(entered.trim() ? 'Note saved — the director will see it.' : 'Note cleared.', 'success', 3000);
              } else { alert('Error: ' + (result.error || 'Could not save note.')); }
            } catch (err) { alert('Network error.'); }
          };
          const handleChangePrintType = async function(req, newType) { try { const res = await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, printType: newType }) }); const result = await res.json(); if (result.success) { setCardQueue(prev => prev.map(c => c.airtableId === req.airtableId ? Object.assign({}, c, { printType: newType }) : c)); showToast('Changed to ' + newType + '.', 'success', 3000); } else { alert('Error: ' + (result.error || 'Could not update.')); } } catch (err) { alert('Network error.'); } };           const handlePrintNow = function(req) {             const m = members.find(mem => mem.airtableId === req.memberRecId);             if (!m) { alert('Member not found. Their record may have been deleted.'); return; }             const isHarper = m.center && m.center.toLowerCase().includes('harper');             const bgGradient = isHarper ? 'linear-gradient(135deg, #f59e0b, #dd6d22)' : 'linear-gradient(135deg, #1080ad, #003d6b)';             const qrColor = isHarper ? 'dd6d22' : '003d6b';             const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(m.id) + '&color=' + qrColor + '&bgcolor=ffffff';             const html = '<!DOCTYPE html><html><head><title>VIP Access Card - ' + m.firstName + ' ' + m.lastName + '</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;700;900&display=swap" rel="stylesheet"><style>@page{size:3.375in 2.125in;margin:0}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.card-page{page-break-after:always}}body{font-family:Montserrat,Arial,sans-serif;margin:0;padding:0;background:#fff}.card-page{width:3.375in;height:2.125in;display:flex;flex-direction:row;overflow:hidden;box-sizing:border-box;position:relative}.card-page.front{background:' + bgGradient + ';color:#fff}.qr-section{width:1.4in;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.15in;box-sizing:border-box}.qr-box{background:#fff;padding:0.08in;border-radius:0.08in;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.3)}.qr-img{width:1in;height:1in;display:block}.qr-label{font-size:7px;font-weight:700;color:rgba(255,255,255,0.85);text-transform:uppercase;letter-spacing:1.5px;margin-top:0.08in}.info-section{flex:1;padding:0 0.15in 0 0.1in;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;z-index:10}.center-name{font-size:22px;font-weight:900;text-transform:uppercase;margin-bottom:0;line-height:1;text-shadow:0 2px 4px rgba(0,0,0,0.5);letter-spacing:1px}.center-sub{font-size:11px;font-weight:300;text-transform:uppercase;margin-top:4px;letter-spacing:3px;color:rgba(255,255,255,0.95);margin-bottom:0.12in}.member-id{font-size:9px;font-family:monospace;font-weight:900;background:rgba(0,0,0,0.3);padding:0.04in 0.08in;border-radius:0.04in;border:1px solid rgba(255,255,255,0.15);letter-spacing:1px}.card-page.back{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.2in;text-align:center}.back-header{font-size:11px;font-weight:900;color:#003d6b;text-transform:uppercase;letter-spacing:2px;margin-bottom:0.15in}.addresses{display:flex;gap:0.25in;justify-content:center;width:100%}.back-address{font-size:9px;color:#475569;line-height:1.5;text-align:center}.back-address strong{display:block;color:#003d6b;font-weight:900;font-size:10px;margin-bottom:3px;text-transform:uppercase;letter-spacing:0.5px}.back-footer{font-size:7px;color:#94a3b8;text-align:center;line-height:1.4;margin-top:0.18in;padding:0 0.1in}</style></head><body><div class="card-page front"><div class="qr-section"><div class="qr-box"><img class="qr-img" src="' + qrUrl + '" /></div><div class="qr-label">Scan to Enter</div></div><div class="info-section"><div class="center-name">' + (isHarper ? 'Harper' : 'Anthony') + '</div><div class="center-sub">Wellness Center</div><div class="member-id">ID: ' + m.id + '</div></div></div><div class="card-page back"><div class="back-header">If Found, Please Return</div><div class="addresses"><div class="back-address"><strong>Anthony Wellness</strong>309 W Main St<br/>Anthony, KS 67003<br/>(620) 842-5190</div><div class="back-address"><strong>Harper Wellness</strong>615 W 12th St<br/>Harper, KS 67058<br/>(620) 896-1202</div></div><div class="back-footer">This card is the property of Patterson Health Center. It is non-transferable and intended for the exclusive use of the member named on the reverse side. If found, please return to one of the addresses above. Thank you!</div></div></body></html>';             const w = window.open('', '_blank');             w.document.write(html);             w.document.close();             setTimeout(() => w.print(), 1000);           };           return (             <div className="space-y-6">               <div className="flex justify-between items-center mb-8">                 <div>                   <h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Card Print Queue</h2>                   <p className="text-slate-400 font-medium">Member cards requested by directors</p>                 </div>                 <div className="flex items-center gap-3">
          <button type="button" onClick={async () => {
                    const fobPending = pendingRequests.filter(r => r.printType === 'Fob' || r.printType === 'Both');
                    if (selectedFobs.length === 0) { alert('Check the boxes next to the fobs you want on this card first.'); return; }
                    const batch = pendingRequests.filter(function(r) { return selectedFobs.indexOf(r.airtableId) !== -1; }).slice(0, 3);
                    const memberBatch = batch.map(req => {
                      const m = members.find(mem => mem.airtableId === req.memberRecId);
                      return m ? { req, m } : null;
                    }).filter(Boolean);
                    if (memberBatch.length === 0) { alert('None of the selected fob requests have valid member records.'); return; }
if (memberBatch.length < 3 && !window.confirm('You selected ' + memberBatch.length + '. The other ' + (3 - memberBatch.length) + ' slot(s) will print blank, and that part of the card is wasted.\n\nPrint anyway?')) return;
                    if (!window.confirm('Print 3-up keytag card for ' + memberBatch.length + ' member(s)?\n\n' + memberBatch.map(x => '• ' + x.m.firstName + ' ' + x.m.lastName).join('\n') + '\n\nThis uses 1 blank 3-up keytag CR80 card.')) return;
                    const renderKeytag = (data) => {
                      if (!data) { return '<div class="keytag empty"><div class="empty-msg">Blank</div></div>'; }
                      const m = data.m;
                      const isHarper = m.center && m.center.toLowerCase().includes('harper');
                      const accentColor = isHarper ? '#dba51f' : '#003d6b';
                      const centerLabel = isHarper ? 'Harper' : 'Anthony';
                      const qrColor = '000000';
                      const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(m.id) + '&color=' + qrColor + '&bgcolor=ffffff';
                      const photoHtml = m.photoUrl ? '<img class="photo" src="' + m.photoUrl + '" />' : '<div class="photo initials" style="background:' + accentColor + '">' + (m.firstName[0] || '').toUpperCase() + (m.lastName[0] || '').toUpperCase() + '</div>';
                      var tagName = (m.firstName || '') + (m.lastName ? ' ' + m.lastName.charAt(0).toUpperCase() + '.' : '');
                      var nameSize = tagName.length <= 10 ? 13 : tagName.length <= 13 ? 11.5 : tagName.length <= 16 ? 10 : tagName.length <= 20 ? 8.5 : 7.5;
                      return '<div class="keytag"><div class="accent-bar" style="background:' + accentColor + '"></div><div class="info"><div class="name" style="font-size:' + nameSize + 'px">' + tagName + '</div><div class="id">' + m.id + '</div><div class="center" style="color:' + accentColor + '">' + centerLabel + ' Wellness Center</div></div><img class="qr" src="' + qrUrl + '" /></div>';
                    };
                    const keytags = [0, 1, 2].map(i => renderKeytag(memberBatch[i])).join('');
                    const html = '<!DOCTYPE html><html><head><title>3-Up Keytags Batch</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap" rel="stylesheet"><style>@page{size:2.125in 3.375in;margin:0}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Montserrat,Arial,sans-serif;margin:0;padding:0;background:#fff}.card{width:2.125in;height:3.375in;display:flex;flex-direction:column;box-sizing:border-box}.keytag{flex:1;display:flex;flex-direction:row;align-items:center;padding:0.04in 0.05in 0.04in 0.44in;box-sizing:border-box;position:relative;overflow:hidden}.keytag:last-child{border-bottom:none}.keytag.empty{background:#f8fafc;justify-content:center;align-items:center}.empty-msg{font-size:8px;color:#cbd5e1;text-transform:uppercase;letter-spacing:2px;font-weight:700}.accent-bar{position:absolute;left:0.32in;top:0.05in;bottom:0.05in;width:0.05in;border-radius:2px}.photo{width:0.55in;height:0.55in;object-fit:cover;border-radius:4px;flex-shrink:0;margin-right:0.08in}.photo.initials{display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:16px;letter-spacing:1px}.info{flex:1;display:flex;flex-direction:column;justify-content:center;overflow:hidden;padding-right:0.05in}.name{font-weight:900;color:#001f3f;line-height:1.1;white-space:nowrap;overflow:visible;letter-spacing:-0.3px;margin-bottom:1px}.id{font-family:monospace;font-size:10px;font-weight:700;color:#64748b;letter-spacing:0.5px}.center{font-size:6px;font-weight:900;letter-spacing:0.2px;margin-top:3px;white-space:nowrap}.qr{width:0.62in;height:0.62in;flex-shrink:0;margin-left:0.06in}</style></head><body><div class="card">' + keytags + '</div></body></html>';
                    const w = window.open('', 'phcPrint');
                    if (!w) { alert('Your browser blocked the print window. Please allow pop-ups for this site (look for the pop-up blocked icon in the address bar), then click print again.'); return; }
                    w.document.open();
                    w.document.write(html);
                    w.document.close();
                    w.focus();
                    setTimeout(() => { try { w.print(); } catch (e) {} }, 1000);
                    if (!window.confirm('Mark these ' + memberBatch.length + ' fob request(s) as Printed?')) return;
                    for (const item of memberBatch) {
                      try {
                        await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: item.req.airtableId, status: 'Printed' }) });
                      } catch (err) { console.error('Failed to mark printed:', err); }
                    }
                    setCardQueue(prev => prev.map(c => memberBatch.some(x => x.req.airtableId === c.airtableId) ? Object.assign({}, c, { status: 'Printed', printedDate: new Date().toLocaleDateString('en-CA') }) : c));
                    setSelectedFobs([]);
                    showToast('Marked ' + memberBatch.length + ' as printed.', 'success', 3000);
                  }} className="bg-[#003d6b] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-[#001f3f] transition-colors"><Printer size={14}/> Print 3-Up Keytags{selectedFobs.length ? ' (' + selectedFobs.length + ')' : ''}</button>
                  <button onClick={() => {
              const countStr = window.prompt('How many keytag cards need backs? (each card prints 3 tag backs)', '1');
              if (!countStr) return;
              const count = parseInt(countStr, 10);
              if (!count || count < 1) { alert('Enter a valid number.'); return; }
              const backTag = '<div class="kt-back"><img src="/wellness_corner_2.png" /><div class="biz">Property of Patterson Health Center</div><div class="ret">If found, please call:<br/>Harper Wellness Center 620-896-1202<br/>Anthony Wellness Center 620-842-5190</div></div>';
              let pages = '';
              for (let i = 0; i < count; i++) { pages += '<div class="card">' + backTag + backTag + backTag + '</div>'; }
              const html = '<!DOCTYPE html><html><head><title>Keytag Backs (' + count + ')</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap" rel="stylesheet"><style>@page{size:2.125in 3.375in;margin:0}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.card{page-break-after:always}}body{font-family:Montserrat,Arial,sans-serif;margin:0;padding:0;background:#fff}.card{width:2.125in;height:3.375in;display:flex;flex-direction:column;box-sizing:border-box}.kt-back{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;padding:0.08in;overflow:hidden;transform:rotate(180deg)}.kt-back img{height:0.5in;max-width:88%;object-fit:contain;margin-bottom:0.04in}.biz{font-size:7px;font-weight:900;color:#003d6b;letter-spacing:0.3px;text-align:center;line-height:1.2}.ret{font-size:6px;font-weight:700;color:#64748b;letter-spacing:0.2px;text-align:center;line-height:1.3;margin-top:0.03in}</style></head><body>' + pages + '</body></html>';
              const w = window.open('', 'phcPrint');
              if (!w) { alert('Your browser blocked the print window. Please allow pop-ups for this site, then click print again.'); return; }
              w.document.open(); w.document.write(html); w.document.close(); w.focus();
              setTimeout(() => { try { w.print(); } catch (e) {} }, 1200);
            }} className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-colors"><Printer size={14}/> Print 3-Up Backs</button>
<button onClick={() => { const countStr = window.prompt('How many card backs do you need to print?', '1'); if (!countStr) return; const count = parseInt(countStr, 10); if (!count || count < 1) { alert('Enter a valid number.'); return; } let pages = ''; for (let i = 0; i < count; i++) { pages += '<div class="card-page back"><div class="back-header">If Found, Please Return</div><div class="addresses"><div class="back-address"><strong>Anthony Wellness</strong>309 W Main St<br/>Anthony, KS 67003<br/>(620) 842-5190</div><div class="back-address"><strong>Harper Wellness</strong>615 W 12th St<br/>Harper, KS 67058<br/>(620) 896-1202</div></div><div class="back-footer">This card is the property of Patterson Health Center. It is non-transferable and intended for the exclusive use of the member named on the reverse side. If found, please return to one of the addresses above. Thank you!</div></div>'; } const html = '<!DOCTYPE html><html><head><title>Card Backs Batch (' + count + ')</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;700;900&display=swap" rel="stylesheet"><style>@page{size:3.375in 2.125in;margin:0}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.card-page{page-break-after:always}}body{font-family:Montserrat,Arial,sans-serif;margin:0;padding:0;background:#fff}.card-page{width:3.375in;height:2.125in;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.2in;text-align:center;background:#fff;box-sizing:border-box}.back-header{font-size:11px;font-weight:900;color:#003d6b;text-transform:uppercase;letter-spacing:2px;margin-bottom:0.15in}.addresses{display:flex;gap:0.25in;justify-content:center;width:100%}.back-address{font-size:9px;color:#475569;line-height:1.5;text-align:center}.back-address strong{display:block;color:#003d6b;font-weight:900;font-size:10px;margin-bottom:3px;text-transform:uppercase;letter-spacing:0.5px}.back-footer{font-size:7px;color:#94a3b8;text-align:center;line-height:1.4;margin-top:0.18in;padding:0 0.1in}</style></head><body>' + pages + '</body></html>'; const w = window.open('', 'phcPrint'); if (!w) { alert('Your browser blocked the print window. Please allow pop-ups for this site, then click print again.'); return; } w.document.open(); w.document.write(html); w.document.close(); w.focus(); setTimeout(() => { try { w.print(); } catch (e) {} }, 800);}} className="bg-[#dba51f] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-amber-600 transition-colors"><Printer size={14}/> Print Backs Batch</button><div className="bg-white px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 shadow-sm flex items-center gap-2"><Bell size={14} className="text-[#dba51f]"/> {pendingRequests.length} pending</div></div>               </div>                              {/* PENDING REQUESTS - SPLIT BY TYPE */}
              {(() => {
                const cardRequests = pendingRequests.filter(r => r.printType === 'Card' || r.printType === 'Both');
                const fobRequests = pendingRequests.filter(r => r.printType === 'Fob' || r.printType === 'Both');
                
                const renderRequestRow = (req, context) => {
                  const m = members.find(mem => mem.airtableId === req.memberRecId);
                  if (!m) {
                    return (
                      <div key={req.airtableId + '-' + context} className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-4">
                        <AlertCircle size={32} className="text-red-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-red-700 text-sm">Orphan Request — No member linked</p>
                          <p className="text-[11px] font-bold text-red-500 uppercase tracking-widest">Requested by {req.requestedBy || 'Unknown'} • {req.requestedDate ? new Date(req.requestedDate).toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'}) : 'Unknown date'}</p>
                          {req.note && (<p className="mt-2 text-xs font-medium text-red-800 bg-white border border-red-200 px-3 py-2 rounded-lg"><strong>Note:</strong> {req.note}</p>)}
                        </div>
                        <button onClick={() => handleMarkPrinted(req)} className="bg-red-50 text-red-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors flex items-center gap-2 border border-red-200 shrink-0"><X size={14}/> Dismiss</button>
                      </div>
                    );
                  }
                  const isHarper = m.center && m.center.toLowerCase().includes('harper');
                  const typeColor = req.printType === 'Fob' ? 'bg-purple-100 text-purple-700' : req.printType === 'Both' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700';
                  return (
                    <div key={req.airtableId + '-' + context} className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-4">
                      <MemberPhoto src={m.photoUrl} name={m.firstName} size={48} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="font-bold text-[#001f3f] text-base">{m.firstName} {m.lastName}</p>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-100 text-blue-700 uppercase">{m.id}</span>
                          <span className={"px-2 py-0.5 rounded-full text-[9px] font-black uppercase " + (isHarper ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700")}>{isHarper ? 'Harper' : 'Anthony'}</span>
                          <select value={req.printType || 'Card'} onChange={(e) => handleChangePrintType(req, e.target.value)} className={"px-2 py-0.5 rounded-full text-[9px] font-black uppercase border-0 cursor-pointer outline-none " + typeColor}><option value="Card">Card</option><option value="Fob">Fob</option><option value="Both">Both</option></select>
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Requested by {req.requestedBy} • {req.requestedDate ? new Date(req.requestedDate).toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'}) + ' at ' + new Date(req.requestedDate).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : 'Unknown date'}</p>
                        {req.note && (<p className="mt-2 text-xs font-medium text-amber-800 bg-white border border-amber-200 px-3 py-2 rounded-lg"><strong>Note:</strong> {req.note}</p>)}
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        {context === 'card' && <button onClick={() => handlePrintNow(req)} className="bg-[#1080ad] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm"><QrCode size={14}/> Print Card</button>}
                        <button onClick={() => handleMarkPrinted(req)} className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-100 transition-colors flex items-center gap-2 border border-green-200"><CheckCircle size={14}/> Mark Done</button>
                        <button onClick={() => handleSetStatusNote(req)} className="bg-white text-slate-500 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors flex items-center gap-2 border border-slate-200" title="Leave a note the requesting director can see">{req.statusNote ? '✎ Edit Note' : '+ Add Note'}</button>
                      </div>
                    </div>
                  );
                };
                
                return (
                  <>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-[#001f3f] flex items-center gap-2"><QrCode size={18} className="text-[#1080ad]"/> Pending Cards ({cardRequests.length})</h3>
                      </div>
                      {cardRequests.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 font-medium italic">No pending card requests.</div>
                      ) : (
                        <div className="space-y-3">{cardRequests.map(req => renderRequestRow(req, 'card'))}</div>
                      )}
                    </div>
                    
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-6">
                      <div className="flex items-center justify-between mb-4">
                                               <div className="flex items-center gap-3 flex-wrap"><h3 className="text-lg font-bold text-[#001f3f] flex items-center gap-2"><KeyRound size={18} className="text-[#8b5cf6]"/> Pending Fobs ({fobRequests.length})</h3><span className={"px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest " + (selectedFobs.length === 3 ? "bg-[#8b5cf6] text-white" : "bg-slate-100 text-slate-500")}>{selectedFobs.length} of 3 selected</span>{selectedFobs.length > 0 && (<button onClick={function() { setSelectedFobs([]); }} className="text-[10px] font-bold text-slate-400 hover:text-red-500 underline">Clear</button>)}</div><div className="flex gap-2">{[['all','All'],['anthony','Anthony'],['harper','Harper']].map(function(f) { return (<button key={f[0]} onClick={function() { setFobCenterFilter(f[0]); setSelectedFobs([]); }} className={"px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all " + (fobCenterFilter === f[0] ? "bg-[#8b5cf6] text-white shadow-sm" : "bg-slate-100 text-slate-500 hover:bg-slate-200")}>{f[1]}</button>); })}</div>
                      </div>
                      {cancelledCardRequests.length > 0 && (<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mt-6"><h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Cancelled by a director ({cancelledCardRequests.length}) — do not print</h3><div className="space-y-2">{cancelledCardRequests.map(function(req) { var m = members.find(function(x) { return x.airtableId === req.memberRecId; }); return (<div key={req.airtableId} className="flex justify-between items-center bg-slate-50 border border-slate-200 rounded-xl p-3 opacity-70"><div><p className="font-bold text-slate-600 text-sm line-through">{m ? m.firstName + ' ' + m.lastName : 'Unknown'}</p><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{req.printType || 'Card'} · {req.statusNote || 'cancelled'}</p></div><div className="flex items-center gap-3 shrink-0"><button onClick={function() { handleRevertToPending(req); }} className="text-[11px] font-bold text-slate-400 hover:text-[#1080ad] underline">Restore</button><button onClick={function() { if (!window.confirm('Clear this cancelled request off your queue?\n\nIt stays on the director\'s Card Queue so they still see they cancelled it. Nothing is printed.')) return; var marked = '[cleared] ' + (req.statusNote || 'cancelled by director'); logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, statusNote: marked }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { setCardQueue(function(prev) { return prev.map(function(c) { return c.airtableId === req.airtableId ? Object.assign({}, c, { statusNote: marked }) : c; }); }); showToast('Cleared off your queue.', 'success', 3000); } else { alert('Could not clear it: ' + (result.error || 'unknown error')); } }); }} className="text-[11px] font-black uppercase tracking-widest text-white bg-slate-500 rounded-full px-2.5 py-1 hover:bg-slate-600">Dismiss</button></div></div>); })}</div></div>)}
                      {fobRequests.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 font-medium italic">No pending fob requests.</div>
                      ) : (
                        <div className="space-y-3">{fobRequests.filter(function(r) { if (fobCenterFilter === 'all') return true; var m = members.find(function(x) { return x.airtableId === r.memberRecId; }); var isHarper = m && m.center && m.center.toLowerCase().includes('harper'); return fobCenterFilter === 'harper' ? isHarper : !isHarper; }).map(function(req) { var isSel = selectedFobs.indexOf(req.airtableId) !== -1; return (<div key={req.airtableId + '-fobrow'} className="flex items-start gap-3"><button type="button" onClick={function() { setSelectedFobs(function(prev) { return isSel ? prev.filter(function(id) { return id !== req.airtableId; }) : (prev.length >= 3 ? prev : prev.concat([req.airtableId])); }); }} className={"mt-6 w-7 h-7 shrink-0 rounded-lg border-2 flex items-center justify-center font-black text-sm transition-colors " + (isSel ? "bg-[#8b5cf6] border-[#8b5cf6] text-white" : "bg-white border-slate-300 text-transparent hover:border-[#8b5cf6]")} title={isSel ? "Remove from this card" : "Add to this card"}>✓</button><div className="flex-1 min-w-0">{renderRequestRow(req, 'fob')}</div></div>); })}</div>
                      )}
                    </div>
                  </>
                );
              })()}
                      {/* PRINTED REQUESTS */}               {printedRequests.length > 0 && (                 <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">                   <h3 className="text-lg font-bold text-[#001f3f] mb-4 flex items-center gap-2"><CheckCircle size={18} className="text-[#16a34a]"/> Printed History ({printedRequests.length})</h3>                   <div className="space-y-2">                     {printedRequests.slice(0, 30).map(req => {                       const m = members.find(mem => mem.airtableId === req.memberRecId);                       const memberName = m ? (m.firstName + ' ' + m.lastName) : 'Unknown member';                       return (                         <div key={req.airtableId} className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center gap-4">                           <CheckCircle size={16} className="text-[#16a34a] shrink-0" />                           <div className="flex-1 min-w-0">                             <p className="font-bold text-slate-700 text-sm">{memberName}</p>                             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Requested by {req.requestedBy} • Printed {req.printedDate ? new Date(req.printedDate + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'unknown'}</p>                           </div>                           <button onClick={() => handleMarkIssued(req)} className="shrink-0 bg-[#1080ad] text-white px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-[#0d6d94] transition-colors">Mark Issued</button>
                          <button onClick={() => handleRevertToPending(req)} className="shrink-0 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-amber-100 transition-colors border border-amber-200">Revert to Pending</button>                         </div>                       );                     })}                     {printedRequests.length > 30 && <p className="text-xs text-slate-400 text-center mt-3 font-bold">Showing last 30 printed requests</p>}                   </div>                 </div>               )}               {issuedRequests.length > 0 && (                 <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mt-6">                   <h3 className="text-lg font-bold text-[#001f3f] mb-4 flex items-center gap-2"><CreditCard size={18} className="text-[#1080ad]"/> Issued to Members ({issuedRequests.length})</h3>                   <div className="space-y-2">                     {issuedRequests.slice(0, 30).map(req => {                       const m = members.find(mem => mem.airtableId === req.memberRecId);                       const memberName = m ? (m.firstName + ' ' + m.lastName) : 'Unknown member';                       return (                         <div key={req.airtableId} className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-4">                           <CreditCard size={16} className="text-[#1080ad] shrink-0" />                           <div className="flex-1 min-w-0">                             <p className="font-bold text-slate-700 text-sm">{memberName}</p>                             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Issued {req.issuedDate ? new Date(req.issuedDate + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : ''}</p>                           </div>                           <span className="shrink-0 text-[10px] font-black text-[#1080ad] bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">Issued</span>
                          <button onClick={() => handleRevertToPending(req)} className="shrink-0 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-amber-100 transition-colors border border-amber-200">Revert to Pending</button>                         </div>                       );                     })}                     {issuedRequests.length > 30 && <p className="text-xs text-slate-400 text-center mt-3 font-bold">Showing last 30 issued cards</p>}                   </div>                 </div>               )}             </div>           );         })()}          {activeTab === 'mycards' && (() => {
          var mine = cardQueue.filter(function(c) {
            if (c.requestedBy && user?.name && c.requestedBy === user.name) return true;
            var m = members.find(function(x) { return x.airtableId === c.memberRecId; });
            if (!m || !m.center || !user?.center) return false;
            if (user.center === 'both') return true;
            return m.center.toLowerCase().includes(user.center.toLowerCase());
          }).sort(function(a, b) { return new Date(b.requestedDate || 0) - new Date(a.requestedDate || 0); });
          var groups = [
            { key: 'Pending', title: 'Waiting on Kristen', color: '#dba51f', bg: 'bg-amber-50', border: 'border-amber-200', pill: 'bg-amber-100 text-amber-700', blurb: 'Kristen has these in her print queue.' },
            { key: 'Printed', title: 'Printed — on the way to you', color: '#1080ad', bg: 'bg-blue-50', border: 'border-blue-200', pill: 'bg-blue-100 text-blue-700', blurb: 'Made and headed to your center. Mark issued once you hand it over.' },
                        { key: 'Issued', title: 'Given to member', color: '#16a34a', bg: 'bg-green-50', border: 'border-green-200', pill: 'bg-green-100 text-green-700', blurb: 'Done — nothing left to do on these.' },
            { key: 'Cancelled', title: 'Cancelled', color: '#94a3b8', bg: 'bg-slate-50', border: 'border-slate-200', pill: 'bg-slate-200 text-slate-600', blurb: "You called these off. Kristen won't print them." }
          ];
                    var cancelRequest = async function(req) {
            var m = members.find(function(x) { return x.airtableId === req.memberRecId; });
            var who = m ? m.firstName + ' ' + m.lastName : 'this member';
            if (!window.confirm('Cancel the ' + (req.printType || 'card') + ' request for ' + who + '?\n\nIt will be removed from the print queue and nothing will be printed. You can request it again later if you need to.')) return;
            try {
                            var res = await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, status: 'Cancelled', statusNote: 'Cancelled by ' + (user?.name || 'director') }) });
              var result = await res.json();
              if (result.success) {
                setCardQueue(function(prev) { return prev.map(function(c) { return c.airtableId === req.airtableId ? Object.assign({}, c, { status: 'Cancelled', statusNote: 'Cancelled by ' + (user?.name || 'director') }) : c; }); });
                showToast('Request cancelled — Kristen will see it marked cancelled.', 'success', 4000);
              } else { alert('Could not cancel: ' + (result.error || 'unknown error')); }
            } catch (err) { alert('Network error — the request was not cancelled.'); }
          };
          var markIssued = async function(req) {
            try {
              var res = await logFetch('/api/update-card-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: req.airtableId, status: 'Issued' }) });
              var result = await res.json();
              if (result.success) {
                setCardQueue(prev => prev.map(c => c.airtableId === req.airtableId ? Object.assign({}, c, { status: 'Issued', issuedDate: new Date().toLocaleDateString('en-CA') }) : c));
                showToast('Marked as given to the member.', 'success', 3000);
              } else { alert('Error: ' + (result.error || 'Could not update.')); }
            } catch (err) { alert('Network error.'); }
          };
          return (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Card Queue</h2>
                  <p className="text-slate-400 font-medium">Cards and fobs requested for your center. Kristen prints and delivers them.</p>
                </div>
                <div className="bg-white px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 shadow-sm flex items-center gap-2"><QrCode size={14} className="text-[#dba51f]"/> {mine.length} total</div>
              </div>
              {mine.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-200 text-center">
                  <QrCode size={40} className="text-slate-200 mx-auto mb-4" />
                  <p className="text-lg font-black text-slate-400 mb-1">No card requests yet.</p>
                  <p className="text-sm text-slate-400">Open a member's profile and click <strong>Request Card</strong> to add one here.</p>
                </div>
              ) : groups.map(function(g) {
                var list = mine.filter(function(c) { return c.status === g.key; });
                if (list.length === 0) return null;
                return (
                  <div key={g.key} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-bold text-[#001f3f] flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 rounded-full" style={{background: g.color}}></span> {g.title} ({list.length})</h3>
                    <p className="text-xs text-slate-400 font-medium mb-4">{g.blurb}</p>
                    <div className="space-y-3">
                      {list.map(function(req) {
                        var m = members.find(function(x) { return x.airtableId === req.memberRecId; });
                        var isHarper = m && m.center && m.center.toLowerCase().includes('harper');
                        return (
                          <div key={req.airtableId} className={'rounded-xl p-4 flex items-center gap-4 border ' + g.bg + ' ' + g.border}>
                            {m ? <MemberPhoto src={m.photoUrl} name={m.firstName} size={44} /> : <AlertCircle size={28} className="text-slate-300 shrink-0" />}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <p className="font-bold text-[#001f3f]">{m ? m.firstName + ' ' + m.lastName : 'Member record missing'}</p>
                                {m && <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-slate-100 text-slate-500 uppercase">{m.id}</span>}
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-purple-100 text-purple-700 uppercase">{req.printType || 'Card'}</span>
                                {m && <span className={'px-2 py-0.5 rounded-full text-[9px] font-black uppercase ' + (isHarper ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700')}>{isHarper ? 'Harper' : 'Anthony'}</span>}
                              </div>
                              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Requested by {req.requestedBy || 'Unknown'} · {req.requestedDate ? new Date(req.requestedDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'no date'}{req.printedDate ? ' · printed ' + new Date(req.printedDate + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : ''}{req.issuedDate ? ' · issued ' + new Date(req.issuedDate + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : ''}</p>
                              {req.note && <p className="mt-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-lg"><strong>Your note:</strong> {req.note}</p>}
                              {req.statusNote && <p className="mt-2 text-xs font-bold text-[#dba51f] bg-white border border-amber-200 px-3 py-2 rounded-lg">Kristen: {req.statusNote}</p>}
                            </div>
                            <div className="shrink-0 flex flex-col gap-2 items-end">
                              <span className={'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ' + g.pill}>{g.key === 'Pending' ? 'Waiting' : g.key}</span>
                                                            {g.key === 'Printed' && <button onClick={function() { markIssued(req); }} className="bg-[#16a34a] text-white px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-green-700 transition-colors whitespace-nowrap">Mark Given</button>}
                              {g.key === 'Pending' && <button onClick={function() { cancelRequest(req); }} className="bg-white text-slate-500 border border-slate-300 px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors whitespace-nowrap">Cancel Request</button>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}

        {activeTab === 'changelog' && (() => {
          var users = Array.from(new Set(changeLog.map(function(e) { return e.user; }).filter(Boolean))).sort();
          var types = Array.from(new Set(changeLog.map(function(e) { return e.recordType; }).filter(Boolean))).sort();
          var q = logSearch.trim().toLowerCase();
          var rows = changeLog.filter(function(e) {
            if (logUserFilter !== 'all' && e.user !== logUserFilter) return false;
            if (logTypeFilter !== 'all' && e.recordType !== logTypeFilter) return false;
            if (q && (e.recordName + ' ' + e.action + ' ' + e.fields + ' ' + e.user).toLowerCase().indexOf(q) === -1) return false;
            return true;
          });
          var tone = { 'Member':'bg-blue-100 text-blue-700', 'Payment':'bg-green-100 text-green-700', 'Visitor':'bg-amber-100 text-amber-700', 'Corporate':'bg-purple-100 text-purple-700', 'Card Request':'bg-slate-200 text-slate-600', 'Family':'bg-pink-100 text-pink-700' };
          var groups = [];
          rows.forEach(function(e) {
            var d = e.timestamp ? new Date(e.timestamp) : null;
            var key = d ? d.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' }) : 'No date';
            var g = groups.find(function(x) { return x.key === key; });
            if (!g) { g = { key: key, items: [] }; groups.push(g); }
            g.items.push(e);
          });
          return (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Change Log</h2>
                  <p className="text-slate-400 font-medium">Every edit made to a member, payment, visitor, or corporate record.</p>
                </div>
                <button onClick={loadChangeLog} className="bg-white border border-slate-200 text-[#001f3f] px-5 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50">{logLoading ? 'Loading...' : 'Refresh'}</button>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap gap-3 items-center">
                <input value={logSearch} onChange={function(e) { setLogSearch(e.target.value); }} placeholder="Search a name or a change..." className="flex-1 min-w-[220px] p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                <select value={logUserFilter} onChange={function(e) { setLogUserFilter(e.target.value); }} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none">
                  <option value="all">Everyone</option>
                  {users.map(function(u) { return <option key={u} value={u}>{u}</option>; })}
                </select>
                <select value={logTypeFilter} onChange={function(e) { setLogTypeFilter(e.target.value); }} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none">
                  <option value="all">All records</option>
                  {types.map(function(t) { return <option key={t} value={t}>{t}</option>; })}
                </select>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{rows.length} change{rows.length === 1 ? '' : 's'}</span>
              </div>
              {logLoading && changeLog.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-200 text-center"><p className="text-slate-400 font-bold">Loading the log...</p></div>
              ) : rows.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-200 text-center">
                  <FileText size={40} className="text-slate-200 mx-auto mb-4" />
                  <p className="text-lg font-black text-slate-400 mb-1">Nothing logged yet.</p>
                  <p className="text-sm text-slate-400">Changes made from here on will show up in this list.</p>
                </div>
              ) : groups.map(function(g) {
                return (
                  <div key={g.key} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">{g.key}</h3>
                    <div className="space-y-2">
                      {g.items.map(function(e) {
                        var d = e.timestamp ? new Date(e.timestamp) : null;
                        return (
                          <div key={e.airtableId} className="flex items-start gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3">
                            <span className="text-[11px] font-black text-slate-400 tabular-nums shrink-0 w-[72px] pt-0.5">{d ? d.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' }) : '--'}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={'px-2 py-0.5 rounded-full text-[9px] font-black uppercase ' + (tone[e.recordType] || 'bg-slate-100 text-slate-500')}>{e.recordType}</span>
                                <p className="font-bold text-slate-800 text-sm">{e.action}{e.recordName ? ' - ' + e.recordName : ''}</p>
                              </div>
                              {e.fields && <p className="text-[11px] text-slate-500 font-medium mt-1 break-words">{e.fields}</p>}
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">by {e.user}{e.center ? ' - ' + e.center : ''}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}

        {activeTab === 'notif' && (<div className="space-y-6"><div className="flex justify-between items-center mb-8"><div><h2 className="text-3xl font-bold text-[#001f3f] tracking-tight">Notifications</h2><p className="text-slate-400 font-medium">Payment reminders</p></div><button className="bg-[#dd6d22] text-white px-8 py-3 rounded-xl font-bold shadow-lg flex items-center gap-2"><Bell size={20}/> Send All Due</button></div><ProListCard title="Due for Reminder"><div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-4"><table className="w-full text-left border-collapse"><thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b"><tr><th className="px-8 py-4 w-64">Member</th><th className="px-8 py-4 w-40">Type</th><th className="px-8 py-4 w-32">Status</th><th className="px-8 py-4 w-32">Due</th><th className="px-8 py-4 w-24">Actions</th></tr></thead><tbody className="text-sm">{scopedMembers.filter(m => m.status !== 'ACTIVE').map(m => (<tr key={m.id} className="border-b"><td className="px-8 py-5"><p className="font-bold text-slate-800">{m.firstName} {m.lastName}</p><p className="text-[11px] text-slate-400">{m.email}</p></td><td className="px-8 py-5"><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black">{m.type}</span></td><td className="px-8 py-5"><span className={`px-3 py-1 rounded-full text-[10px] font-black ${m.status==='OVERDUE'?'bg-red-100 text-red-600':'bg-amber-100 text-amber-600'}`}>{m.status}</span></td><td className="px-8 py-5 text-slate-600 font-medium">{m.nextPayment}</td><td className="px-8 py-5 flex gap-2"><button className="p-2 bg-[#1080ad] text-white rounded-lg shadow-md"><Mail size={16}/></button><button className="p-2 bg-[#dd6d22] text-white rounded-lg shadow-md"><Phone size={16}/></button></td></tr>))}</tbody></table></div></ProListCard>{(() => { const uniqueByMember = new Map(); blockedCheckins.filter(b => b.outcome === 'Pending' && b.reason !== 'Cooldown (2-hr)').forEach(b => { const mem = members.find(m => m.airtableId === b.memberRecId); if (viewingCenter !== 'both' && b.center && b.center.toLowerCase() !== viewingCenter.toLowerCase()) return; const key = b.memberRecId || b.memberName; if (!uniqueByMember.has(key) || new Date(b.timestamp) > new Date(uniqueByMember.get(key).timestamp)) { uniqueByMember.set(key, b); } }); const flagged = Array.from(uniqueByMember.values()).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)); const resolved = showResolvedFlags ? blockedCheckins.filter(b => b.outcome && b.outcome !== 'Pending' && b.reason !== 'Cooldown (2-hr)' && (viewingCenter === 'both' || !b.center || b.center.toLowerCase() === viewingCenter.toLowerCase())).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 50) : []; if (flagged.length === 0 && !showResolvedFlags) return null; const dismissRecord = async (recordId, memberRecId) => { try { var allPending = blockedCheckins.filter(b => b.outcome === 'Pending' && (b.memberRecId === memberRecId || b.airtableId === recordId)); var promises = allPending.map(function(b) { return logFetch('/api/update-blocked-checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: b.airtableId, outcome: 'Dismissed by Staff' }) }).then(function(r) { return r.json(); }); }); var results = await Promise.all(promises); setBlockedCheckins(prev => prev.map(b => allPending.some(p => p.airtableId === b.airtableId) ? Object.assign({}, b, { outcome: 'Dismissed by Staff' }) : b)); showToast('Dismissed ' + allPending.length + ' flag' + (allPending.length !== 1 ? 's' : '') + '.', 'success', 3000); } catch (err) { alert('Network error.'); } }; return (<div className="mt-8"><div className="flex items-center justify-between mb-2"><h3 className="text-lg font-bold text-[#001f3f]">Blocked at Kiosk ({flagged.length} active)</h3><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={showResolvedFlags} onChange={(e) => setShowResolvedFlags(e.target.checked)} className="w-4 h-4 accent-[#1080ad]" /><span className="text-sm font-bold text-slate-500">Show resolved</span></label></div>{flagged.length > 0 && (<div className="bg-white rounded-2xl shadow-sm border border-red-200 overflow-hidden"><table className="w-full text-left border-collapse"><thead className="bg-red-50 text-[11px] font-black text-red-500 uppercase tracking-widest border-b border-red-200"><tr><th className="px-8 py-4 w-64">Member</th><th className="px-8 py-4 w-40">Center</th><th className="px-8 py-4">Reason</th><th className="px-8 py-4 w-40">Last Attempt</th><th className="px-8 py-4 w-36">Actions</th></tr></thead><tbody className="text-sm">{flagged.map(b => { const mem = members.find(m => m.airtableId === b.memberRecId); return (<tr key={b.airtableId} className="border-b hover:bg-red-50/40 cursor-pointer" onClick={() => mem && setSelectedMember(mem)}><td className="px-8 py-5"><p className="font-bold text-slate-800">{b.memberName}</p><p className="text-[11px] text-slate-400 font-mono">{b.memberId || '—'}</p></td><td className="px-8 py-5"><span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${b.center === 'Harper' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{b.center}</span></td><td className="px-8 py-5"><span className={'px-2 py-1 rounded text-[10px] font-black uppercase tracking-tight ' + (b.reason === 'Past Due Payment' ? 'bg-red-100 text-red-700' : b.reason === 'Inactive Membership' ? 'bg-slate-200 text-slate-700' : ((b.reason || '').indexOf('No Passes') !== -1 ? 'bg-orange-100 text-orange-700' : 'bg-amber-100 text-amber-700'))}>{b.reason}</span></td><td className="px-8 py-5 text-slate-600 font-medium text-xs">{b.timestamp ? new Date(b.timestamp).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) + ' ' + new Date(b.timestamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : '—'}</td><td className="px-8 py-5 flex gap-2"><button onClick={(e) => { e.stopPropagation(); mem && setSelectedMember(mem); }} className="p-2 bg-[#dba51f] text-white rounded-lg shadow-md" title="Open profile"><CheckCircle size={16}/></button><button onClick={(e) => { e.stopPropagation(); logVisitForBlocked(mem, b.airtableId, b.memberName, b.timestamp); }} className="px-3 py-2 bg-[#1080ad] text-white rounded-lg shadow-md hover:bg-[#0d6d94] text-[11px] font-black uppercase tracking-tight" title="Log a visit - they were let in anyway">Log Visit</button><button onClick={(e) => { e.stopPropagation(); if (window.confirm('Dismiss this flag for ' + b.memberName + '?')) dismissRecord(b.airtableId, b.memberRecId); }} className="p-2 bg-slate-200 text-slate-600 rounded-lg shadow-md hover:bg-slate-300" title="Dismiss"><X size={16}/></button></td></tr>); })}</tbody></table></div>)}{showResolvedFlags && (<div className="mt-4"><h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Resolved ({resolved.length}{resolved.length === 50 ? '+' : ''})</h4>{resolved.length === 0 ? (<p className="text-sm text-slate-400 italic">No resolved flags found.</p>) : (<div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"><table className="w-full text-left border-collapse"><thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b"><tr><th className="px-8 py-3">Member</th><th className="px-8 py-3">Center</th><th className="px-8 py-3">Reason</th><th className="px-8 py-3">When</th><th className="px-8 py-3">Outcome</th></tr></thead><tbody className="text-sm">{resolved.map(b => (<tr key={b.airtableId} className="border-b hover:bg-slate-50/40"><td className="px-8 py-3 font-bold text-slate-500">{b.memberName}</td><td className="px-8 py-3"><span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${b.center === 'Harper' ? 'bg-orange-50 text-orange-500' : 'bg-blue-50 text-blue-500'}`}>{b.center}</span></td><td className="px-8 py-3"><span className="text-[10px] font-bold text-slate-400">{b.reason}</span></td><td className="px-8 py-3 text-slate-400 text-xs">{b.timestamp ? new Date(b.timestamp).toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) + ' ' + new Date(b.timestamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : '—'}</td><td className="px-8 py-3"><span className="px-2 py-1 rounded text-[10px] font-black bg-green-100 text-green-700">{b.outcome}</span></td></tr>))}</tbody></table></div>)}</div>)}</div>); })()}{(() => { const today = new Date().toLocaleDateString('en-CA'); const turned18 = scopedMembers.filter(m => m.isMinor && m.turns18Date && m.turns18Date <= today).sort((a, b) => (b.turns18Date || '').localeCompare(a.turns18Date || '')); if (turned18.length === 0) return null; const clearMinorFlag = async (member) => { try { const res = await logFetch('/api/update-onboarding', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: member.airtableId, fields: { 'Is Minor': false, 'Turns 18 Date': null } }) }); const result = await res.json(); if (result.success) { setMembers(prev => prev.map(m => m.airtableId === member.airtableId ? { ...m, isMinor: false, turns18Date: '' } : m)); showToast(member.firstName + ' marked as adult. Remember to update paperwork.', 'success', 4000); } else { alert('Failed to update: ' + (result.error || 'Unknown error')); } } catch (err) { alert('Network error.'); } }; return (<div className="mt-8"><ProListCard title={`Reached Age 18 — Paperwork Renewal Needed (${turned18.length})`}><div className="bg-white rounded-2xl shadow-sm border border-orange-200 overflow-hidden mt-4"><table className="w-full text-left border-collapse"><thead className="bg-orange-50 text-[11px] font-black text-orange-600 uppercase tracking-widest border-b border-orange-200"><tr><th className="px-8 py-4 w-64">Member</th><th className="px-8 py-4 w-40">Type</th><th className="px-8 py-4">Turned 18</th><th className="px-8 py-4 w-40">Days Ago</th><th className="px-8 py-4 w-36">Actions</th></tr></thead><tbody className="text-sm">{turned18.map(m => { const daysAgo = Math.floor((new Date(today + 'T00:00:00') - new Date(m.turns18Date + 'T00:00:00')) / (1000 * 60 * 60 * 24)); return (<tr key={m.id} className="border-b hover:bg-orange-50/40 cursor-pointer" onClick={() => setSelectedMember(m)}><td className="px-8 py-5"><p className="font-bold text-slate-800">{m.firstName} {m.lastName}</p><p className="text-[11px] text-slate-400 font-mono">{m.id}</p></td><td className="px-8 py-5"><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black">{m.type}</span></td><td className="px-8 py-5 text-slate-600 font-medium text-xs">{new Date(m.turns18Date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}</td><td className="px-8 py-5"><span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${daysAgo > 30 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{daysAgo === 0 ? 'Today' : daysAgo + ' day' + (daysAgo !== 1 ? 's' : '') + ' ago'}</span></td><td className="px-8 py-5 flex gap-2"><button onClick={(e) => { e.stopPropagation(); setSelectedMember(m); }} className="p-2 bg-[#dba51f] text-white rounded-lg shadow-md" title="Open profile"><CheckCircle size={16}/></button><button onClick={(e) => { e.stopPropagation(); if (window.confirm('Mark ' + m.firstName + ' ' + m.lastName + ' as an adult? This will clear the Minor flag. Make sure their new adult paperwork is complete.')) clearMinorFlag(m); }} className="p-2 bg-orange-500 text-white rounded-lg shadow-md hover:bg-orange-600" title="Mark as adult"><X size={16}/></button></td></tr>); })}</tbody></table></div></ProListCard></div>); })()}</div>)}

        {activeTab === 'badge' && (<div className="space-y-6"><div className="mb-8"><h2 className="text-3xl font-bold text-[#001f3f] tracking-tight mb-1">Staff Check-In</h2><p className="text-slate-400 font-medium">Log a check-in manually or via scanner. Use custom date/time for after-hours or backdated entries.</p></div><div className="flex gap-8"><div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-200 flex-1 text-center"><div className="flex items-center justify-center gap-3 mb-6"><label className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 cursor-pointer hover:bg-blue-100 transition-colors"><input type="checkbox" id="customTimeCheck" onChange={function(e) { var dateRow = document.getElementById('customTimeRow'); if (dateRow) dateRow.style.display = e.target.checked ? 'flex' : 'none'; }} className="w-4 h-4 rounded border-slate-300 text-[#1080ad]" /><span className="text-xs font-bold text-[#1080ad] uppercase tracking-widest">Custom Date/Time</span></label></div><div id="customTimeRow" style={{display: 'none'}} className="flex items-center justify-center gap-3 mb-6"><input type="date" id="customDate" defaultValue={new Date().toLocaleDateString('en-CA')} className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" /><input type="time" id="customTime" defaultValue={new Date().toLocaleTimeString('en-US', {hour12: false, hour: '2-digit', minute: '2-digit'})} className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" /></div><p className="text-sm font-bold text-slate-400 mb-4">Enter Name or ID <span className="text-slate-300">(members and visitors)</span>:</p><div className="relative w-full max-w-sm mx-auto mb-10"><div className="flex gap-4"><input className="flex-1 p-4 border rounded-xl outline-none text-xl text-center bg-slate-100 focus:border-[#1080ad] focus:bg-white transition-colors" placeholder="e.g. Smith" value={kioskInput} onChange={(e) => setKioskInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { var useCustom = document.getElementById('customTimeCheck') && document.getElementById('customTimeCheck').checked; if (useCustom) { var cd = document.getElementById('customDate').value; var ct = document.getElementById('customTime').value; var customISO = new Date(cd + 'T' + ct + ':00').toISOString(); var id = kioskInput.toUpperCase().trim(); var m = members.find(function(mem) { return mem.id === id || (mem.firstName + ' ' + mem.lastName).toLowerCase().includes(kioskInput.toLowerCase()); }); if (m) { var scanCenter = viewingCenter === 'both' ? m.center : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1); var dupCheck = visits.some(function(v) { return v.name === (m.firstName + ' ' + m.lastName) && Math.abs(new Date(customISO) - new Date(v.time)) < 30 * 60 * 1000; }); if (dupCheck) { showToast(m.firstName + ' already has a check-in near that time.', 'error', 4000); setKioskInput(''); return; } logFetch('/api/visits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: m.airtableId, center: scanCenter, time: customISO, method: 'Director Override (Backdated)' }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { var backdatedDate = new Date(customISO).toDateString(); var todayDate = new Date().toDateString(); setVisits(function(prev) { var updated = [{ name: m.firstName + ' ' + m.lastName, center: scanCenter, time: customISO, type: m.type, method: 'Director Override (Backdated)' }].concat(prev); updated.sort(function(a, b) { return new Date(b.time) - new Date(a.time); }); return updated; }); setMembers(function(prev) { return prev.map(function(mem) { return mem.id === m.id ? Object.assign({}, mem, { visits: mem.visits + 1 }) : mem; }); }); showToast(m.firstName + ' checked in for ' + new Date(customISO).toLocaleDateString() + ' at ' + new Date(customISO).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}), 'success', 5000); } }); } else { var vq = kioskInput.toLowerCase().trim(); var vv = visitors.find(function(x) { return ((x.firstName || '') + ' ' + (x.lastName || '')).toLowerCase().indexOf(vq) !== -1; }); if (vv) { logVisitorVisitAt(vv, customISO); } else { setKioskMessage({ text: 'Not found', type: 'error', subtext: 'No member or visitor by that name.' }); setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '' }); }, 3000); } } setKioskInput(''); } else { processCheckIn(kioskInput, "Staff Scan/Entry"); setKioskInput(''); } } }} /><button onClick={() => { var useCustom = document.getElementById('customTimeCheck') && document.getElementById('customTimeCheck').checked; if (useCustom) { var cd = document.getElementById('customDate').value; var ct = document.getElementById('customTime').value; var customISO = new Date(cd + 'T' + ct + ':00').toISOString(); var id = kioskInput.toUpperCase().trim(); var m = members.find(function(mem) { return mem.id === id || (mem.firstName + ' ' + mem.lastName).toLowerCase().includes(kioskInput.toLowerCase()); }); if (m) { var scanCenter = viewingCenter === 'both' ? m.center : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1); var dupCheck = visits.some(function(v) { return v.name === (m.firstName + ' ' + m.lastName) && Math.abs(new Date(customISO) - new Date(v.time)) < 30 * 60 * 1000; }); if (dupCheck) { showToast(m.firstName + ' already has a check-in near that time.', 'error', 4000); setKioskInput(''); return; } logFetch('/api/visits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: m.airtableId, center: scanCenter, time: customISO, method: 'Director Override (Backdated)' }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { var backdatedDate = new Date(customISO).toDateString(); var todayDate = new Date().toDateString(); setVisits(function(prev) { var updated = [{ name: m.firstName + ' ' + m.lastName, center: scanCenter, time: customISO, type: m.type, method: 'Director Override (Backdated)' }].concat(prev); updated.sort(function(a, b) { return new Date(b.time) - new Date(a.time); }); return updated; }); setMembers(function(prev) { return prev.map(function(mem) { return mem.id === m.id ? Object.assign({}, mem, { visits: mem.visits + 1 }) : mem; }); }); showToast(m.firstName + ' checked in for ' + new Date(customISO).toLocaleDateString() + ' at ' + new Date(customISO).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}), 'success', 5000); } }); } else { var vq = kioskInput.toLowerCase().trim(); var vv = visitors.find(function(x) { return ((x.firstName || '') + ' ' + (x.lastName || '')).toLowerCase().indexOf(vq) !== -1; }); if (vv) { logVisitorVisitAt(vv, customISO); } else { setKioskMessage({ text: 'Not found', type: 'error', subtext: 'No member or visitor by that name.' }); setTimeout(function() { setKioskMessage({ text: '', type: '', subtext: '' }); }, 3000); } } setKioskInput(''); } else { processCheckIn(kioskInput, "Staff Scan/Entry"); setKioskInput(''); } }} className="bg-[#001f3f] text-white px-8 rounded-xl font-bold hover:bg-blue-900 transition-colors shadow-sm">Check In</button></div>{kioskMatches.length > 0 && (<div className="absolute top-full left-0 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 overflow-hidden text-left">{kioskMatches.map(m => (<button key={m._type + (m.airtableId || m.id)} onClick={function() { var useCustom = document.getElementById('customTimeCheck') && document.getElementById('customTimeCheck').checked; if (useCustom) { var cd = document.getElementById('customDate').value; var ct = document.getElementById('customTime').value; var customISO = new Date(cd + 'T' + ct + ':00').toISOString(); var dupCheck = visits.some(function(v) { return v.name === (m.firstName + ' ' + m.lastName) && Math.abs(new Date(customISO) - new Date(v.time)) < 30 * 60 * 1000; }); if (dupCheck) { showToast(m.firstName + ' already has a check-in near that time.', 'error', 4000); setKioskInput(''); return; } var scanCenter = viewingCenter === 'both' ? m.center : viewingCenter.charAt(0).toUpperCase() + viewingCenter.slice(1); logFetch('/api/visits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: m.airtableId, center: scanCenter, time: customISO, method: 'Director Override (Backdated)' }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { var backdatedDate = new Date(customISO).toDateString(); var todayDate = new Date().toDateString(); setVisits(function(prev) { var updated = [{ name: m.firstName + ' ' + m.lastName, center: scanCenter, time: customISO, type: m.type, method: 'Director Override (Backdated)' }].concat(prev); updated.sort(function(a, b) { return new Date(b.time) - new Date(a.time); }); return updated; }); setMembers(function(prev) { return prev.map(function(mem) { return mem.id === m.id ? Object.assign({}, mem, { visits: mem.visits + 1 }) : mem; }); }); showToast(m.firstName + ' checked in for ' + new Date(customISO).toLocaleDateString() + ' at ' + new Date(customISO).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}), 'success', 5000); } }); setKioskInput(''); } else { setKioskInput(m.firstName + ' ' + m.lastName); } }} className="w-full p-4 border-b border-slate-100 last:border-0 hover:bg-blue-50 transition-colors flex justify-between items-center group"><div><p className="font-bold text-[#001f3f] text-lg">{m.firstName} {m.lastName}</p><p className="text-[10px] text-slate-400 uppercase tracking-widest">{m.phone||'No Phone'}</p></div><div className="bg-[#1080ad] text-white px-3 py-1 rounded-lg text-xs font-bold shadow-sm group-hover:scale-105 transition-transform">Select</div></button>))}</div>)}</div>{kioskMessage.text && (<div className={`mt-8 p-4 rounded-xl text-center font-bold text-lg ${kioskMessage.type==='success'?'bg-green-100 text-green-700':kioskMessage.type==='warning'?'bg-yellow-100 text-yellow-700':'bg-red-100 text-red-700'}`}>{kioskMessage.text}{kioskMessage.subtext && <p className="text-sm mt-1">{kioskMessage.subtext}</p>}{kioskMessage.cooldownBlocked && (<button onClick={() => { if (!window.confirm('Override the 2-hour cooldown and log a second visit for ' + kioskMessage.memberName + '?\n\nThis is for situations where the member legitimately needs to be checked in again (e.g., they had to leave briefly and came back).')) return; processCheckIn(kioskMessage.memberId, 'Director Override (Cooldown Bypass)', true); }} className="mt-4 bg-yellow-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-yellow-700 transition-colors shadow-sm">Override & Check In Anyway</button>)}{kioskMessage.onboardingBlocked && (<button onClick={() => { if (!window.confirm('Override the onboarding block and check in ' + kioskMessage.memberName + ' anyway?\n\nUse this only if the member has actually completed orientation/paperwork but the system was not updated yet.')) return; processCheckIn(kioskMessage.memberId, 'Director Override (Onboarding Bypass)', true); }} className="mt-4 bg-yellow-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-yellow-700 transition-colors shadow-sm">Override & Check In Anyway</button>)}</div>)}</div></div></div>)}

        {/* --- HELP & TRAINING TAB --- */}
        {activeTab === 'help' && (() => {
          const faqs = [
            { category: "Membership Management", icon: <Users size={20} className="text-[#1080ad]" />, items: [
                { id: 'm1', q: "How do I add a new member?", a: "Click 'Add Member' at the top of the Members tab. Fill out their name, contact info, address, plan type, billing method, and home center. Click Save and their auto-generated 4-digit PIN will appear on screen — give this to the member for kiosk check-in and Member Portal access." },
                { id: 'm2', q: "How do I add a family member?", a: "<b>Option 1 (New Family):</b> Click 'Add Member' and select a FAMILY plan (Family, Senior Family, or Corporate Family). After saving the first member, a blue 'Add Family Member' button appears.<br/><br/><b>Option 2 (Existing Family):</b> Open the primary member's profile and click the purple 'Add to Family' button at the bottom.<br/><br/><b>Note:</b> The primary member is automatically set to Month-to-Month billing. Family members are left blank so their Monthly Rate returns $0 (they're covered under the primary)." },
                { id: 'm3', q: "How do I log a member's payment?", a: "Open the member's profile. Click the green 'Log Payment' button at the bottom. Choose the amount (Full Month, $16 Rest of Month, $5 Day Pass, or enter a Custom Amount). Then select the payment method (Cash, Check, Card, or ACH). For <b>Check payments</b>, click Check, type the check number, then click the green Submit button (or press Enter). The check number is saved and will appear on the Financial Report and in the Payments tab." },
                { id: 'm4', q: "What if someone forgets their PIN?", a: "Open their profile card and click the yellow 'Reset PIN' button. The system generates a new random 4-digit code instantly. Give the new PIN to the member — they'll need it for kiosk check-in and Member Portal login." },
                { id: 'm5', q: "How do I manage 24/7 badge access?", a: "Open their profile, click 'Edit Member'. Check the '24/7 Access' box and enter their key fob/badge number in the Badge Number field." },
                { id: 'm6', q: "How do I mark an orientation as complete?", a: "Open their profile and click the 'Mark Complete' button inside the blue warning banner at the top. Until orientation is marked complete, the member will be blocked from checking in at the kiosk." },
                { id: 'm7', q: "How do I print a payment reminder letter?", a: "Open a member's profile card and click the grey 'Print Letter' button. It generates a branded letter formatted for standard windowed envelopes with the Patterson HC header, member details, and amount due." },
                { id: 'm8', q: "What are the billing methods?", a: "<b>Month-to-Month:</b> Standard monthly rate, no commitment.<br/><b>Auto-Draft:</b> Slightly discounted, auto-billed monthly.<br/><b>6-Month Prepay:</b> Pay 6 months upfront at a discount.<br/><b>12-Month Prepay:</b> Pay 12 months upfront at the best rate.<br/><br/>The system auto-calculates the correct Monthly Rate based on plan type + billing method." },
                { id: 'm9', q: "What do the stoplight colors mean on a member?", a: "<b style='color:#16a34a'>Green:</b> Good standing — payment is current.<br/><b style='color:#f59e0b'>Yellow:</b> Payment is 1–14 days overdue. Member can still check in but sees a 'Please see front desk' message.<br/><b style='color:#ef4444'>Red:</b> Payment is 15+ days overdue. Member is blocked from kiosk check-in and must visit the front desk." },
                { id: 'm10', q: "Which members are comped (free)?", a: "HD6, HD6 Family, HCHF, Military, and First Day Free plans are all set to $0 automatically by the pricing engine. These members check in normally at the kiosk." },
                { id: 'm11', q: "How do I edit a member's plan, billing, or personal info?", a: "Open their profile card, click 'Edit Member' at the top. You can change their plan type, billing method, home center, contact info, sponsor, 24/7 access, badge number, discount code, and notes. Click 'Save Changes' when done." },
                { id: 'm12', q: "What happens when I change a member's plan type?", a: "The Monthly Rate auto-recalculates based on the new plan type and their current billing method. For example, switching from Single ($35/mo) to Senior ($22/mo) on Month-to-Month updates the rate immediately." },
                { id: 'm13', q: "How do discount codes work?", a: "In the Add Member or Edit Member form, enter a discount code like '$5' or '$10' in the Discount Code field. The dollar amount is subtracted from the base rate. You can also set a Discount Expiration date after which the full rate resumes." },
                { id: 'm14', q: "How does proration work for new members?", a: "When logging a payment, check the <b>'Prorate First Month'</b> box. The system calculates the amount based on how many days are left in the current month. For example, if a member's rate is $35/month and they join on the 20th with 12 days remaining out of 31, they owe $13.55 for their first month. After that, they pay the full rate. Proration is only for the first month — leave the box unchecked for all future payments." },
                { id: 'm15', q: "How do I print a receipt for a member?", a: "Open the member's profile and click the green 'Print Receipt' button. This prints a branded receipt with the Patterson HC header, member details, payment amount, and method. You can print a receipt anytime — it uses their current monthly rate and last payment method on file." },
                { id: 'm16', q: "How do I mark a member as inactive?", a: "Open their profile and click the <b>'Mark Inactive'</b> button at the bottom (it's next to Reset PIN). Confirm the action. The member will immediately be:<br/><br/>1. <b>Blocked from the kiosk</b> — they won't appear in search results and can't check in.<br/>2. <b>Blocked from the Member Portal</b> — they'll see a message saying their membership is inactive.<br/>3. <b>Flagged in the member list</b> — a red 'INACTIVE' tag appears next to their name and their status column shows INACTIVE.<br/><br/>To reactivate, open their profile and click the green 'Reactivate' button in the red banner at the top, or click the 'Reactivate' button at the bottom." },
                { id: 'm17', q: "What does the INACTIVE status mean?", a: "Inactive is different from Overdue/Locked. <b>Overdue</b> happens automatically when a payment is past due. <b>Inactive</b> is a manual flag set by a director — it completely blocks the member from checking in and from using the Member Portal until a director reactivates them. Use this for members who have canceled, moved away, or need to be temporarily suspended." },
                { id: 'm18', q: "How do I filter the member list?", a: "On the Members tab, below the search bar, you will see a row of filter buttons. Tap any button to show only those members:<br/><br/><b>Paid</b> — members who have paid this month<br/><b>Unpaid</b> — members who have NOT paid this month<br/><b>Overdue</b> — members with locked accounts (red stoplight)<br/><b>24/7 Access</b> — all badge holders<br/><b>Needs Orientation</b> — members awaiting their walkthrough<br/><b>Inactive</b> — manually deactivated members<br/><b>Corporate</b> — all corporate-sponsored members<br/><b>Family Plans</b> — all family plan members<br/><b>Has Notes</b> — anyone with director notes on file<br/><br/>Tap the same button again to go back to All Members. The search bar still works on top of the filter." },
                { id: 'm19', q: "What do the checkmarks and X's mean in the Payment column?", a: "<b style='color:#16a34a'>Green checkmark</b> — member has paid for this month. Hover to see the payment method (Cash, Check, Card, ACH).<br/><b style='color:#8b5cf6'>Purple checkmark</b> — corporate sponsor has paid for this member. Hover to see the company name and method.<br/><b style='color:#ef4444'>Red X</b> — no payment logged for this month yet. Hover to see details.<br/><b style='color:#94a3b8'>Gray checkmark</b> — comped member (HD6, Military, Lifetime, etc.) — no payment required.<br/><br/>Checkmarks reset on the 1st of every month. Everyone starts as an X until their payment is logged for that month." },
                { id: 'm20', q: "How do corporate member payments work?", a: "Corporate members are paid for by their employer, not individually. When you mark a company as 'Paid' on the Corporate tab, all of that company's members will automatically show a purple checkmark in the Payment column. You do NOT need to log individual payments for corporate members — the system handles it based on the company's payment status." },
                { id: 'm21', q: "How do Director Notes work?", a: "Open a member's profile, click 'Edit Member', and type in the Director Notes field at the bottom. When you save, the system automatically adds today's date to the front of your note (like '[Mar 30, 2026] Called about payment'). This way you always know when a note was written. Notes are visible on the member list as a small yellow preview below the member's name, and you can use the 'Has Notes' filter to quickly see all members with notes." },
                { id: 'm22', q: "How do I see who has paid and who hasn't?", a: "Two quick ways:<br/><br/>1. <b>Payment column</b> — scan down the checkmarks and X's on the Members tab. Green check = paid, red X = not paid.<br/>2. <b>Filter buttons</b> — tap 'Paid' to see only members who have paid this month, or tap 'Unpaid' to see everyone who still owes." },                 { id: 'm23', q: "How do I see members who joined recently?", a: "On the Members tab, click the <b>Recent</b> filter button. A blue date picker appears with the label 'Joined since:' — pick any date you want and the list filters to only members who joined on or after that date. Useful for printing welcome letters for new members each month: pick the 1st of last month, click bulk print letters, and only the new joiners will print. The member count next to the date updates live as you change the date." },                 { id: 'm24', q: "Can I edit a payment after it's been logged?", a: "Yes. Go to the <b>Payments tab</b>, find the payment, and click the small <b>edit icon</b> (paper icon) next to the trash icon. A modal opens where you can change the payment date, amount, method, check number, and notes. This is useful for backdating payments to match deposit periods, fixing wrong check numbers, or correcting a method selection. Note: there is no undo — changes save to Airtable immediately." },                 { id: 'm25', q: "How do I match payment dates to PHC's deposit dates?", a: "PHC's business office sets deposit periods that don't always match the calendar month. When you log a payment, the <b>Payment Date</b> field at the top defaults to today, but you can click it and pick any date. Use the date the customer actually paid OR the date PHC's deposit period covers — whichever matches your reporting needs. The Payments tab and Financial Report will both filter by that date, not by when the record was created." }
            ]},
            { category: "Public Kiosk (iPad / Scanner)", icon: <Smartphone size={20} className="text-[#1080ad]" />, items: [
                { id: 'k1', q: "How does the kiosk work?", a: "From the landing page, tap 'Public Kiosk'. Select Harper or Anthony (or it goes straight to the center if only one is configured). Members and visitors can either:<br/><br/>1. <b>Scan QR Badge</b> — tap the camera button and hold their QR code up<br/>2. <b>Search by name</b> — type their name, tap their result, then enter their 4-digit PIN<br/><br/>After successful check-in, a green 'Welcome' message shows for 5 seconds, then the kiosk resets for the next person." },
                { id: 'k2', q: "Can visitors check in at the kiosk?", a: "Yes! Visitors with an active pass (Day Pass, 2-Week, or Month) who have completed orientation will appear in the kiosk search results with a purple 'Visitor' badge. They enter their PIN just like members. Their visit is logged and their Total Visits count is updated automatically." },
                { id: 'k3', q: "Why can't a member check in at the kiosk?", a: "Four possible reasons:<br/><br/>1. <b>Membership Inactive</b> — a director has marked them inactive. They won't even appear in kiosk search results. Reactivate them from their profile if needed.<br/>2. <b>Orientation Required</b> — they haven't been oriented yet. Mark it complete in their profile.<br/>3. <b>Payment Overdue (Red)</b> — they're 3+ days past due. Log a payment or talk to them at the front desk.<br/>4. <b>Wrong PIN</b> — reset their PIN from their profile." },
                { id: 'k4', q: "Why can't a visitor check in at the kiosk?", a: "Two possible reasons:<br/><br/>1. <b>Orientation not complete</b> — mark it complete in the Visitors tab first.<br/>2. <b>Pass expired</b> — their expiration date has passed. You can renew their pass from the Visitors tab." },
                { id: 'k5', q: "How do I exit the kiosk back to the main menu?", a: "Tap the X button in the top-right corner. It will ask for a staff code. Enter <b>2026</b> to return to the landing page. This prevents members from accidentally leaving the kiosk." },
                { id: 'k6', q: "The kiosk is stuck on the Harper/Anthony selection screen.", a: "This is the normal starting state when viewingCenter is set to 'both'. Tap a center to proceed. If you need to switch centers, use the locked exit button (top-left, code 2026) to go back to the dual selection." },
                { id: 'k7', q: "How do I switch the kiosk between centers?", a: "From within a center's check-in screen, tap the 'Exit [center name]' button in the top-left corner and enter code <b>2026</b>. This takes you back to the Harper/Anthony selection screen." },
                { id: 'k8', q: "What does the yellow 'Please see front desk' message mean?", a: "The member's payment is 1–14 days overdue (yellow stoplight). They're still allowed to check in, but the kiosk reminds them to stop by the desk. This gives you a chance to collect payment or discuss their account." },
                { id: 'k9', q: "Can a member check in twice in the same day?", a: "Yes, but not within a 2-hour window. The kiosk blocks duplicate check-ins for the same person within 2 hours and shows 'Already checked in!' This prevents accidental double check-ins after a class. If someone legitimately comes back later in the day (morning workout, then evening class), they can check in again — just outside that 2-hour window." },
                { id: 'k10', q: "How does class attendance work with kiosk check-ins?", a: "Class attendance and kiosk check-ins are now unified. If a member checks in at the kiosk first and you later add them to a class, their existing check-in is just relabeled with the class name — no duplicate visit is created. If they go straight to class without scanning at the kiosk, adding them to the class roster creates their visit for the day. Either way, one person = one visit per day." }
            ]},
            { category: "Member Portal", icon: <UserCircle size={20} className="text-[#16a34a]" />, items: [
                { id: 'mp1', q: "What is the Member Portal?", a: "The Member Portal lets members log in and view their own account info — membership type, account status (green/yellow/red), total visits, next payment due date, QR badge for kiosk scanning, and their recent visit history. It's read-only; they can't edit anything." },
                { id: 'mp2', q: "How do members access the Member Portal?", a: "From the landing page (the main screen with 4 buttons), tap 'Member Portal'. Search for their name, select it, then enter their 4-digit PIN. They'll see their personal dashboard." },
                { id: 'mp3', q: "Can members change their own info through the portal?", a: "No — the Member Portal is view-only. If a member needs to update their email, phone, or other details, they need to ask a director to make the change through the Director Portal." },
                { id: 'mp4', q: "Can members see their QR code in the portal?", a: "Yes — the Member Portal displays their unique QR badge that they can scan at the kiosk. They can hold their phone up to the kiosk camera for a quick check-in without typing their name or PIN." },
                { id: 'mp5', q: "Can I link directly to the Member Portal from our website?", a: "Yes! Use the URL <b>wellness-kiosk-7k6p.vercel.app?view=member_login</b> and members will land directly on the login screen without seeing the Director Portal button." }
            ]},
            { category: "Corporate Partners", icon: <Briefcase size={20} className="text-[#8b5cf6]" />, items: [
                { id: 'corp1', q: "How does corporate billing work?", a: "Corporate members pay $25/month (single) or $45/month (family) and their employer is invoiced. Go to the Corporate tab, select the billing period, and click 'Invoice' to generate a branded invoice showing each employee, their plan type, visit count, and the total amount due." },
                { id: 'corp2', q: "How do I switch a company to usage-based billing?", a: "On the Corporate tab, check the 'Usage-Based Billing' box on that company's card. When checked, only employees who actually visited during the billing period will appear on the invoice." },
                { id: 'corp3', q: "How do I log a corporate payment?", a: "Click the 'Mark as Paid' button on their company card. Select how they paid (Check, ACH, Card, Cash). This status is saved and shows on the Financial Report." },
                { id: 'corp4', q: "How do I update a company's contact info or address?", a: "On the Corporate tab, click the blue 'Edit' button next to the company name. You can change the HR Contact Name, Email, and full mailing address." },
                { id: 'corp5', q: "How do corporate partners log in themselves?", a: "Companies can use the 'Corporate Portal' button on the landing page. They log in with their company username and access PIN (set up in Airtable). They see a read-only roster of their enrolled employees and visit counts." },
                { id: 'corp6', q: "Can I link directly to the Corporate Portal from our website?", a: "Yes! Use the URL <b>wellness-kiosk-7k6p.vercel.app/?view=corp_login</b> and partners will land directly on their login screen." },
                { id: 'corp7', q: "Why does HD6/HCHF show 'No Charge' instead of a dollar amount?", a: "Hospital District No. 6 and Harper County Health Foundation are Patterson Health Center itself — you can't bill yourselves. The system automatically detects HD6 and HCHF and shows their card as <b>'INTERNAL · NO CHARGE'</b> with no Mark as Paid button. The roster and invoice tools still work if you want internal cost tracking, but their members never appear on outstanding-balance reports." }
            ]},
            { category: "Member Cards & Print Queue", icon: <QrCode size={20} className="text-[#dba51f]" />, items: [
                { id: 'card1', q: "How do I request a card to be printed for a member?", a: "Open the member's profile and click the gold <b>Request Card</b> button. Add an optional note (lost original, name change, damaged, etc.) and click Submit. Kristen will be notified by email and the request will appear in the Card Queue tab. She handles the printing and brings the card to your center." },
                { id: 'card2', q: "What if I'm adding a new member and they need a card?", a: "In the Add Member form, scroll down and check the gold <b>Request Card Print</b> checkbox before saving. You can also add an optional note like 'Rush' or 'Hand-deliver.' When you save, the member is created AND the card request is added to the queue automatically. You don't need to do anything else." },
                { id: 'card3', q: "Why don't directors print cards directly?", a: "Cards are printed on a special CR80 card printer that lives with Kristen at PHC Main Campus. The kiosk-printable letters with QR codes (that you can hand to members) are different from the plastic cards. For plastic cards, the request goes to Kristen so she can batch-print and deliver them." },
                { id: 'card4', q: "When will the card actually be printed?", a: "Kristen checks her Card Queue regularly. Most requests are printed within a few business days. If it's urgent (like a 24/7 access badge), add 'RUSH' to the note and she'll prioritize it. If you have not received it within a week, message Kristen directly." },
                { id: 'card5', q: "Can I see what cards I've already requested?", a: "Yes. Click <b>Card Queue</b> in the sidebar. It lists every card and fob requested for your center, grouped by status:<br/><br/><b>Waiting on Kristen</b> — she has it in her queue but hasn't printed it yet<br/><b>Printed — on its way to you</b> — it's made and headed to your center<br/><b>Given to member</b> — you've handed it over and marked it issued<br/><br/>You'll also see the date you asked, the date it was printed, and any note Kristen added (for example, if she's waiting on card stock). If something has sat on 'Waiting' longer than a week, message her directly." },
                { id: 'card6', q: "Does requesting a card cost extra?", a: "No — the plastic cards are included as part of membership. Kristen will print them as needed." }
            ]},
            { category: "Visitors & Passes", icon: <Eye size={20} className="text-[#16a34a]" />, items: [
                { id: 'v1', q: "What are the visitor pass types?", a: "<b>Day Pass:</b> $5, valid for one day.<br/><b>2-Week Courtesy Pass:</b> Free, valid for 14 days. Great for prospective members or referrals.<br/><b>Month Courtesy Pass:</b> Free, valid for 30 days.<br/><br/>All passes require orientation before the visitor can check in at the kiosk." },
                { id: 'v2', q: "How do I add a new visitor?", a: "Go to the 'Visitors' tab and click 'Add Visitor' in the top right. Fill out their name, contact info, pass type, center, and referring provider. The system will generate their PIN and expiration date automatically." },
                { id: 'v3', q: "How do I renew an expired pass?", a: "In the Visitors tab, find their name and click the 'Renew' button on the right side. Select the new pass type. A fresh PIN and expiration date will be generated." },
                { id: 'v4', q: "How do visitors check in?", a: "After their orientation is marked complete, visitors can check in at the kiosk just like members — search their name and enter their PIN. They show up with a purple 'Visitor' badge in the search results." },
                { id: 'v5', q: "Where do I see expired visitors for follow-up?", a: "The Visitors tab has a 'Conversion Leads' section at the bottom showing all expired visitors with contact info — great for outreach to convert them to full members." },
                { id: 'v6', q: "What happens when a visitor's pass expires?", a: "A visitor is considered expired ONLY if BOTH: (1) the expiration date has passed AND (2) they have no prepaid passes remaining. If they still have prepaid passes left (even after the expiration date), they can still check in. Once both conditions are met, they can no longer check in at the kiosk and won't appear in the search results. Their record stays in the Visitors tab so you can see their history and contact them about converting to a full membership." },
                { id: 'v7', q: "Can a visitor become a regular member?", a: "Yes — just add them as a new member through the Members tab. Their visitor record stays for historical tracking, and they'll get a new Member ID and PIN for their membership." }
            ]},
            { category: "Classes & Check-ins", icon: <Calendar size={20} className="text-[#f59e0b]" />, items: [
                { id: 'c1', q: "How do I check someone into a class?", a: "Go to the 'Classes' tab and click 'Manage Roster' on the class you are running. A live scanner window will pop up. You can type the attendee's name or they can scan their digital badge." },
                { id: 'c2', q: "How do I manually check someone in?", a: "Go to the 'Staff Check-In' tab (the QR code icon in the sidebar). Type their name and hit 'Check In'. You can also force a check-in from their profile card." },
                { id: 'c3', q: "Does a class check-in count as a regular visit?", a: "Class check-ins add to the local class roster for that session but do not create a separate visit in Airtable. Members should be checked in at the front desk when they arrive (which logs the visit), and then added to the class separately. Class rosters are saved to Airtable and can be viewed on the Classes tab under 'Saved Class Rosters'." }
            ]},
            { category: "Reporting & Exports", icon: <FileText size={20} className="text-[#dd6d22]" />, items: [
                { id: 'r1', q: "How do I export today's check-in log?", a: "Go to the Dashboard tab. Under 'Quick Export', click 'Export Today's Check-in Log'. This downloads a CSV with every check-in for the day including visitor check-ins." },
                { id: 'r2', q: "How does the Financial Report work?", a: "Go to Reports, select your month/quarter, and click 'Print Financials' or 'CSV'.<br/><br/><b>Important:</b> This report only shows members who have a logged payment for that period. Unpaid members are hidden so the report is clean for the CFO. It splits into Standard Members and Corporate Members automatically." },
                { id: 'r3', q: "What is the Board Report?", a: "The Board Report generates a one-page printable summary with all KPIs: total visits, new sign-ups, retention rate, average visits per member, revenue breakdown, top visitors, and at-risk members. Perfect for monthly Patterson HC board meetings." },
                { id: 'r4', q: "How do I export the full member list?", a: "Go to the Members tab. Click the 'Export CSV' button at the top. This downloads every member with their ID, name, contact info, plan type, center, status, visits, payment date, and sponsor." },
                { id: 'r5', q: "How do I print a corporate invoice?", a: "Go to the Corporate tab, select the billing period, find the company, and click 'Invoice'. A print-ready invoice opens in a new tab with the Patterson HC header, employee breakdown, visit counts, and total amount due." },
                { id: 'r6', q: "What time period does the dashboard show?", a: "The Dashboard always shows today's check-ins in real-time. The heatmap and stat cards reflect all historical data. The Reports tab lets you filter by specific months or quarters." },                 { id: 'r7', q: "What is the Payments tab?", a: "The Payments tab shows a live table of every payment logged for the selected month. It includes the member name, ID, amount, payment method (with check numbers), and date. At the top you will see summary cards showing total collected, number of payments, and a breakdown by method. You can also delete incorrect payments with the trash icon and export everything as a CSV." },                 { id: 'r8', q: "How do I see all check numbers?", a: "Go to the <b>Payments tab</b> in the sidebar. Check payments show as 'Check #1234' in the Method column. You can also see check numbers on the printed Financial Report." },                 { id: 'r9', q: "What is the Class Report?", a: "On the Classes tab, click the gold 'Class Report' button. It prints a detailed monthly report showing each class, total attendees, number of sessions, average per session, and a day-by-day breakdown with attendee names. It uses the same month selected on the Reports tab." },                 { id: 'r10', q: "What is the Monthly Summary report?", a: "On the Reports tab, click the <b>Monthly Summary</b> button. It generates a one-page snapshot of the selected month with total visits, average visits per day, employee/family/day-pass breakdown, corporate breakdown, membership pie chart, class attendance, and key metrics. Great for sharing with the PHC business office or board." }
            ]},
            { category: "System & Administration", icon: <ShieldCheck size={20} className="text-[#f59e0b]" />, items: [
                { id: 's1', q: "Who are the directors?", a: "<b>Patrick Johnson</b> — Harper Wellness Center (620) 896-1202<br/><b>Deanna Smithhisler</b> — Anthony Wellness Center (620) 842-5190<br/><br/>Directors log in through the 'Director Portal' button on the landing page." },
                { id: 's2', q: "How does the session timeout work?", a: "Director and Corporate Portal sessions last 8 hours of inactivity. Any click, keystroke, scroll, or touch resets the timer. After 8 hours of no activity, you'll be logged out automatically." },
                { id: 's3', q: "How do I switch between viewing Harper and Anthony?", a: "In the Director Portal sidebar, under 'Viewing', click Harper, Anthony, or Both Centers. This filters all dashboard data, member lists, visits, and reports to that center." },
                { id: 's4', q: "Can I delete a member?", a: "Only System Admins can delete members. Open the member's profile and click the red 'Delete' button. You'll be asked to confirm. This is permanent." },
                { id: 's5', q: "What is the secret scanner?", a: "There's a hidden button in the bottom-right corner of the landing page (very faint lock icon). This opens a simple QR scanner that works across both centers — useful for quick staff check-ins without entering the full kiosk." },
                { id: 's6', q: "Where is the data stored?", a: "All member, visitor, corporate partner, and visit data is stored in Airtable. The Wellness Hub reads and writes to Airtable through API routes hosted on Vercel. The Drupal website (pattersonhc.org) is separate and hosts FitForge." },
                { id: 's7', q: "What is the Wellness Hub URL?", a: "The app lives at <b>wellness-kiosk-7k6p.vercel.app</b>. It auto-deploys from GitHub whenever code changes are pushed. No server management needed." },
                { id: 's8', q: "What staff code exits the kiosk?", a: "The staff code is <b>2026</b>. This is used to exit the kiosk view and to switch between centers within the kiosk." },
                { id: 's9', q: "How do I contact Kristen for system support?", a: "Kristen manages the Wellness Hub system at Patterson HC. Reach out to her for any technical issues, feature requests, or Airtable questions." }
            ]},
            { category: "Troubleshooting", icon: <AlertCircle size={20} className="text-[#ef4444]" />, items: [
                { id: 't1', q: "A member says their PIN isn't working", a: "Open their profile in the Director Portal and click 'Reset PIN'. Give them the new 4-digit code. If the problem persists, make sure they're entering the PIN correctly — it's exactly 4 digits, no letters." },
                { id: 't2', q: "The kiosk camera isn't scanning QR codes", a: "Make sure the member is holding their QR code steady and well-lit. If the camera still won't scan, tap 'Cancel Scan' and have them use the name search instead. If the camera never activates, check that browser permissions allow camera access." },
                { id: 't3', q: "A member shows as 'OVERDUE' but they paid", a: "Their payment may not have been logged in the system. Open their profile, click 'Log Payment', and select the method they used. This will update their status to Active and push the next payment date forward." },
                { id: 't4', q: "The page is loading slowly or showing errors", a: "The Wellness Hub loads all member data from Airtable on startup. If Airtable is slow or temporarily down, the app may take longer to load. Try refreshing the page. If errors persist, check that the Vercel deployment is healthy." },
                { id: 't5', q: "A visitor completed orientation but still can't check in", a: "Make sure their orientation was marked complete in the Director Portal's Visitors tab — not just verbally confirmed. Click the 'Orient' button next to their name, or open their profile and click 'Mark Orientation Complete'." },
                { id: 't6', q: "I accidentally deleted a member", a: "Deletion is permanent in the Wellness Hub. You would need to re-add them as a new member through the Add Member form. Their visit history linked to the old record cannot be recovered, but their visits are still logged in the Visits table in Airtable." },                 { id: 't7', q: "A member says they can't check in but they're not overdue", a: "They may be marked as Inactive. Look for a red 'INACTIVE' tag in the member list, or open their profile and check for a red banner at the top. If they should be active, click 'Reactivate' to restore their access." },                 { id: 't8', q: "A member can't log into the Member Portal", a: "Two possible reasons:<br/><br/>1. <b>Wrong PIN</b> — reset their PIN from their profile in the Director Portal.<br/>2. <b>Marked Inactive</b> — inactive members are blocked from the Member Portal. They'll see a message saying their membership is inactive. Reactivate them if needed." },                 { id: 't9', q: "A member shows a red X but they paid", a: "The payment checkmark resets on the 1st of every month. If they paid last month, they will show an X until this month's payment is logged. Open their profile, click 'Log Payment', and select the method. The X will turn to a green checkmark." },                 { id: 't10', q: "A corporate member shows a red X", a: "Corporate members' payment status is tied to their sponsor company, not individual payments. Go to the Corporate tab, find their company, and click 'Mark as Paid' for the current billing period. All of that company's members will automatically flip from X to purple checkmark." }
            ]}
          ];
          const helpSearchLower = helpSearch.toLowerCase();
          const filteredFaqs = helpSearch.length === 0 ? faqs : faqs.map(section => ({
            ...section,
            items: section.items.filter(faq => faq.q.toLowerCase().includes(helpSearchLower) || faq.a.toLowerCase().includes(helpSearchLower))
          })).filter(section => section.items.length > 0);
          const totalResults = filteredFaqs.reduce((sum, s) => sum + s.items.length, 0);
          return (
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
              <div className="mb-8 text-center bg-gradient-to-br from-[#001f3f] to-[#1080ad] p-12 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
                 <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                 <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
                 <HelpCircle size={48} className="mx-auto mb-6 text-blue-200" />
                 <h2 className="text-4xl font-black tracking-tight mb-4 relative z-10">Help & Training Center</h2>
                 <p className="text-blue-100 font-medium text-lg max-w-2xl mx-auto relative z-10 mb-8">Your complete guide to managing members, billing, and facility operations.</p>
                 <div className="relative max-w-xl mx-auto z-10">
                   <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40" />
                   <input type="text" placeholder="Search help topics..." value={helpSearch} onChange={(e) => setHelpSearch(e.target.value)} className="w-full pl-14 pr-5 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/40 outline-none focus:bg-white/20 focus:border-white/40 transition-all text-lg font-medium" />
                   {helpSearch && <button onClick={() => setHelpSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"><X size={18} /></button>}
                 </div>
              </div>
              {helpSearch && <p className="text-sm text-slate-400 font-bold text-center">{totalResults} result{totalResults !== 1 ? 's' : ''} for "{helpSearch}"</p>}
              <div className="space-y-6">
                {filteredFaqs.map((section, idx) => (
                  <div key={idx} className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-slate-50 border-b border-slate-100 p-6 flex items-center gap-3"><div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100">{section.icon}</div><h3 className="text-xl font-black text-[#001f3f]">{section.category}</h3></div>
                    <div className="divide-y divide-slate-100">{section.items.map(faq => (
                        <div key={faq.id} className="group">
                          <button onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)} className="w-full text-left p-6 flex justify-between items-center hover:bg-slate-50/50 transition-colors focus:outline-none">
                            <span className={`font-bold text-lg transition-colors pr-8 ${expandedFaq === faq.id ? 'text-[#1080ad]' : 'text-slate-700 group-hover:text-[#1080ad]'}`}>{faq.q}</span>
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${expandedFaq === faq.id ? 'bg-blue-100 text-[#1080ad] rotate-90' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-[#1080ad]'}`}><ChevronRight size={18} /></div>
                          </button>
                          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${(helpSearch && helpSearchLower.length >= 2) || expandedFaq === faq.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="p-6 pt-0 text-slate-600 leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: faq.a }} />
                          </div>
                        </div>
                    ))}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

      </main>

      {/* VISITOR DETAIL MODAL */}
      {selectedVisitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl p-12 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelectedVisitor(null)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all"><X size={24}/></button>
            <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest ${(new Date(selectedVisitor.expirationDate + 'T23:59:59') < new Date() && !(selectedVisitor.passesRemaining > 0)) ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>{(new Date(selectedVisitor.expirationDate + 'T23:59:59') < new Date() && !(selectedVisitor.passesRemaining > 0)) ? 'EXPIRED' : 'ACTIVE PASS'}</span>
            <h2 className="text-5xl font-black text-slate-900 mt-6 mb-10 tracking-tighter leading-none">{selectedVisitor.firstName}<br/>{selectedVisitor.lastName}</h2>
            <div className="grid grid-cols-2 gap-8 gap-x-12">
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pass Type</p><p className="text-lg font-bold text-[#8b5cf6]">{selectedVisitor.passType}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Amount Paid</p><p className="text-lg font-bold text-slate-800">{selectedVisitor.amountPaid > 0 ? `$${selectedVisitor.amountPaid}` : 'Courtesy — Free'}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Contact</p><p className="text-sm font-bold text-slate-800">{selectedVisitor.email || 'No email'}<br/>{selectedVisitor.phone || 'No phone'}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Referring Provider</p><p className="text-lg font-bold text-[#dd6d22]">{selectedVisitor.referringProvider || 'N/A'}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Purchase Date</p><p className="text-lg font-bold text-slate-800">{selectedVisitor.purchaseDate ? new Date(selectedVisitor.purchaseDate + 'T00:00:00').toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'}) : 'N/A'}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Expiration Date</p><p className={`text-lg font-bold ${(new Date(selectedVisitor.expirationDate + 'T23:59:59') < new Date() && !(selectedVisitor.passesRemaining > 0)) ? 'text-red-500' : 'text-slate-800'}`}>{selectedVisitor.expirationDate ? new Date(selectedVisitor.expirationDate + 'T00:00:00').toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'}) : 'N/A'}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Center</p><p className="text-lg font-bold text-slate-800">{selectedVisitor.center}</p></div>
              {(selectedVisitor.address || selectedVisitor.city) && (<div className="col-span-2"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Address</p><p className="text-lg font-bold text-slate-800">{[selectedVisitor.address, selectedVisitor.city, selectedVisitor.state, selectedVisitor.zip].filter(Boolean).join(', ')}</p></div>)}
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Visits</p><p className="text-lg font-bold text-[#1080ad]">{selectedVisitor.totalVisits}</p></div>               {selectedVisitor.passesRemaining !== null && selectedVisitor.passesRemaining !== undefined && (<div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Passes Remaining</p><p className={"text-lg font-bold " + (selectedVisitor.passesRemaining <= 1 ? "text-red-500" : selectedVisitor.passesRemaining <= 3 ? "text-amber-500" : "text-[#16a34a]")}>{selectedVisitor.passesRemaining} of {selectedVisitor.totalVisits + selectedVisitor.passesRemaining}</p></div>)}
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Orientation</p><p className="text-lg font-bold text-slate-800">{selectedVisitor.orientationComplete ? 'Complete' : 'Pending'}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">PIN</p><p className="text-lg font-bold font-mono text-slate-800">{selectedVisitor.pin}</p></div>
              {selectedVisitor.legacyMemberId && (<div className="col-span-2"><p className="text-[10px] font-black text-purple-500 uppercase tracking-widest mb-1">Legacy Member ID</p><p className="text-lg font-bold font-mono text-purple-700">{selectedVisitor.legacyMemberId} <span className="text-xs font-medium text-slate-400">— Their old QR badge still works</span></p></div>)}
            </div>
            {(() => {
              const fullName = ((selectedVisitor.firstName || '') + ' ' + (selectedVisitor.lastName || '')).toLowerCase().trim();
              const key = (x) => ((x.firstName || '') + '|' + (x.lastName || '') + '|' + (x.phone || x.email || '')).toLowerCase().trim();
              const myKey = key(selectedVisitor);
              const allPasses = visitors.filter(x => key(x) === myKey).sort((a, b) => new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0));
              const myVisits = visits.filter(x => String(x.name || '').toLowerCase().replace(' (visitor)', '').trim() === fullName).sort((a, b) => new Date(b.time) - new Date(a.time));
              const paidTotal = allPasses.reduce((s, x) => s + (parseFloat(String(x.amountPaid).replace(/[^0-9.]/g, '')) || 0), 0);
              return (<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Passes Bought ({allPasses.length}) &middot; ${paidTotal.toFixed(2)} total</p>
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {allPasses.map(pp => (<div key={pp.airtableId} className={'flex justify-between items-center p-3 rounded-xl border ' + (pp.airtableId === selectedVisitor.airtableId ? 'bg-purple-50 border-purple-200' : 'bg-slate-50 border-slate-100')}>
                      <div><p className="text-xs font-black text-slate-700">{pp.passType || 'Pass'}</p><p className="text-[10px] text-slate-400 font-bold">{pp.purchaseDate ? new Date(pp.purchaseDate + 'T00:00:00').toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}) : 'No date'}</p></div>
                      <span className="text-sm font-black text-green-700">${(parseFloat(String(pp.amountPaid).replace(/[^0-9.]/g, '')) || 0).toFixed(2)}</span>
                    </div>))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Visit Dates ({myVisits.length})</p>
                  {myVisits.length === 0 ? (<p className="text-xs text-slate-400 italic bg-slate-50 p-4 rounded-xl border border-slate-100">No visits logged yet.</p>) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {myVisits.map((vv, ix) => (<div key={ix} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <p className="text-xs font-black text-slate-700">{new Date(vv.time).toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric', year:'numeric'})}</p>
                      <p className="text-[10px] text-slate-400 font-bold">{new Date(vv.time).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</p>
                    </div>))}
                  </div>)}
                </div>
              </div>);
            })()}
            {selectedVisitor.notes && (<div className="mt-8"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Notes</p><p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">{selectedVisitor.notes}</p></div>)}
           <div className="mt-10 flex gap-4">
              {!selectedVisitor.orientationComplete && (<button onClick={async () => { try { const res = await logFetch('/api/update-visitor-orientation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitorAirtableId: selectedVisitor.airtableId }) }); const result = await res.json(); if (result.success) { setVisitors(prev => prev.map(v => v.airtableId === selectedVisitor.airtableId ? {...v, orientationComplete: true} : v)); setSelectedVisitor({...selectedVisitor, orientationComplete: true}); } else { alert('Error: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-colors text-sm">Mark Orientation Complete</button>)}
              {!selectedVisitor.convertedToMember && (<button onClick={() => { setConvertingVisitor(selectedVisitor); setSelectedVisitor(null); }} className="flex-1 bg-[#8b5cf6] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-purple-700 transition-colors text-sm flex items-center justify-center gap-2"><Users size={16}/> Convert to Member</button>)}
              <button onClick={() => setSelectedVisitor(null)} className="flex-1 bg-slate-100 text-[#001f3f] py-4 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT CORPORATE MODAL */}
      {editingCorp && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
           <div className="bg-white rounded-[2rem] w-full max-w-lg p-10 relative shadow-2xl">
              <button onClick={() => setEditingCorp(null)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all"><X size={24}/></button>
              <h2 className="text-3xl font-black text-[#001f3f] mb-2 tracking-tight">Edit Partner Info</h2>
              <p className="text-slate-500 font-medium mb-8">Update contact and billing details for {editingCorp.name}.</p>
              <form onSubmit={async (e) => { e.preventDefault(); const updates = { recordId: editingCorp.id, contactName: e.target.c_contactName.value, contactEmail: e.target.c_contactEmail.value, address: e.target.c_address.value, city: e.target.c_city.value, state: e.target.c_state.value, zip: e.target.c_zip.value }; try { await logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updates) }); setCorporatePartners(prev => prev.map(c => c.id === editingCorp.id ? { ...c, ...updates } : c)); setEditingCorp(null); } catch(err) { alert('Network error updating partner.'); } }} className="space-y-4">
                <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">HR Contact Name</label><input id="c_contactName" defaultValue={editingCorp.contactName} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Contact Email</label><input id="c_contactEmail" type="email" defaultValue={editingCorp.contactEmail} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                <div className="col-span-2"><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Street Address</label><input id="c_address" defaultValue={editingCorp.address} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1"><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">City</label><input id="c_city" defaultValue={editingCorp.city} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                  <div className="col-span-1"><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">State</label><input id="c_state" defaultValue={editingCorp.state} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                  <div className="col-span-1"><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Zip</label><input id="c_zip" defaultValue={editingCorp.zip} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                </div>
                <div className="flex gap-3 mt-8"><button type="submit" className="flex-1 bg-[#1080ad] text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors">Save Changes</button><button type="button" onClick={() => setEditingCorp(null)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-colors">Cancel</button></div>
              </form>
           </div>
        </div>
      )}


      {/* EDIT VISITOR MODAL */}
      {editingVisitor && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
           <div className="bg-white rounded-[2rem] w-full max-w-xl p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto">
              <button onClick={() => setEditingVisitor(null)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all"><X size={24}/></button>
              <h2 className="text-3xl font-black text-[#001f3f] mb-2 tracking-tight">Edit Visitor</h2>
              <p className="text-slate-500 font-medium mb-8">Update info for {editingVisitor.firstName} {editingVisitor.lastName}.</p>
              <form onSubmit={async (e) => { e.preventDefault(); const updates = { visitorAirtableId: editingVisitor.airtableId, firstName: e.target.ev_fname.value, lastName: e.target.ev_lname.value, email: e.target.ev_email.value, phone: e.target.ev_phone.value, address: e.target.ev_address.value, city: e.target.ev_city.value, state: e.target.ev_state.value, zip: e.target.ev_zip.value, referringProvider: e.target.ev_provider.value, passSource: passSourceFor(e.target.ev_provider.value), notes: e.target.ev_notes.value, passType: e.target.ev_pass.value, center: e.target.ev_center.value }; try { const res = await logFetch('/api/update-visitor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updates) }); const result = await res.json(); if (result.success) { setVisitors(prev => prev.map(v => v.airtableId === editingVisitor.airtableId ? { ...v, firstName: updates.firstName, lastName: updates.lastName, email: updates.email, phone: updates.phone, address: updates.address, city: updates.city, state: updates.state, zip: updates.zip, referringProvider: updates.referringProvider, notes: updates.notes, passType: updates.passType, center: updates.center } : v)); setEditingVisitor(null); if (selectedVisitor && selectedVisitor.airtableId === editingVisitor.airtableId) { setSelectedVisitor(prev => ({ ...prev, firstName: updates.firstName, lastName: updates.lastName, email: updates.email, phone: updates.phone, address: updates.address, city: updates.city, state: updates.state, zip: updates.zip, referringProvider: updates.referringProvider, notes: updates.notes, passType: updates.passType, center: updates.center })); } } else { alert('Error: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">First Name</label><input id="ev_fname" defaultValue={editingVisitor.firstName} required className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Last Name</label><input id="ev_lname" defaultValue={editingVisitor.lastName} required className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div></div>
                <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Email</label><input type="email" id="ev_email" defaultValue={editingVisitor.email} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Phone</label><input id="ev_phone" defaultValue={editingVisitor.phone} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div></div>
                <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Street Address</label><input id="ev_address" defaultValue={editingVisitor.address} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div>
                <div className="grid grid-cols-3 gap-3"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">City</label><input id="ev_city" defaultValue={editingVisitor.city} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">State</label><input id="ev_state" defaultValue={editingVisitor.state || 'KS'} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Zip</label><input id="ev_zip" defaultValue={editingVisitor.zip} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div></div>
                <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Pass Type</label><select id="ev_pass" defaultValue={editingVisitor.passType} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6] font-bold"><option value="Day Pass">Day Pass ($5)</option><option value="2-Week Courtesy">2-Week Courtesy</option><option value="Month Courtesy">Month Courtesy</option></select></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Center</label><select id="ev_center" defaultValue={editingVisitor.center} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6] font-bold"><option value="Anthony Wellness Center">Anthony</option><option value="Harper Wellness Center">Harper</option></select></div></div>
                <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Pass Source</label><PassSourceSelect id="ev_provider" defaultValue={editingVisitor.referringProvider} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6] font-bold text-slate-700" /></div>
                <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Notes</label><input id="ev_notes" defaultValue={editingVisitor.notes} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" /></div>
                <div className="flex gap-3 mt-8"><button type="submit" className="flex-1 bg-[#8b5cf6] text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition-colors">Save Changes</button><button type="button" onClick={() => setEditingVisitor(null)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-colors">Cancel</button></div>
              </form>
           </div>
        </div>
      )}

     {/* ADD VISITOR MODAL */}
      {showAddVisitorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-xl p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowAddVisitorModal(false)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-10"><X size={24}/></button>
            <h3 className="text-3xl font-black text-[#001f3f] mb-2 tracking-tight">Add Visitor</h3>
            <p className="text-slate-500 font-medium mb-8">Register a day pass or courtesy pass visitor.</p>
            <form onSubmit={async (e) => { 
              e.preventDefault(); 
              var passType = e.target.vpass.value; 
              var isPaidPass = passType === 'Prepaid Passes' || passType === 'Day Pass';
              var passesRemaining = isPaidPass ? (parseInt(document.getElementById('vpasses').value) || 1) : null; 
              var paidAmt = isPaidPass ? (parseFloat(document.getElementById('vpaidamt').value) || 0) : null; 
              var payMethod = isPaidPass ? document.getElementById('vpaymethod').value : null; 
              
              const formData = { 
                firstName: e.target.vfname.value, 
                lastName: e.target.vlname.value, 
                email: e.target.vemail.value, 
                phone: e.target.vphone.value, 
                address: e.target.vaddress.value, 
                city: e.target.vcity.value, 
                state: e.target.vstate.value, 
                zip: e.target.vzip.value, 
                passType: passType, 
                purchaseDate: (document.getElementById('vbackdate_check') && document.getElementById('vbackdate_check').checked) ? document.getElementById('vbackdate_date').value : null,
                center: e.target.vcenter.value,
                referringProvider: e.target.vprovider.value, passSource: passSourceFor(e.target.vprovider.value), 
                notes: e.target.vnotes.value, 
                passesRemaining: passesRemaining, 
                amountPaid: paidAmt, 
                paymentMethod: payMethod 
              }; 
              
              try { 
                const res = await logFetch('/api/add-visitor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) }); 
                const result = await res.json(); 
                if (result.success) { 
                  showToast('Visitor added! PIN: ' + result.pin + ' — Expires: ' + new Date(result.expirationDate + 'T00:00:00').toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'}), 'success', 10000); 
                  setShowAddVisitorModal(false); 
                 logFetch('/api/get-visitors').then(r => r.json()).then(data => { 
                    if (data.records) { 
                      setVisitors(data.records.map(r => ({ airtableId: r.id, firstName: r.fields['First Name'] || '', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', passType: r.fields['Pass Type'] || '', amountPaid: r.fields['Amount Paid'] || 0, referringProvider: r.fields['Referring Provider'] || '', purchaseDate: r.fields['Purchase Date'] || '', expirationDate: r.fields['Expiration Date'] || '', center: r.fields['Center'] || '', pin: r.fields['PIN'] || '', orientationComplete: !!r.fields['Orientation Complete'], totalVisits: r.fields['Total Visits'] || 0, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || '', zip: r.fields['Zip'] || '', notes: r.fields['Notes'] || '', passActivated: r.fields['Pass Activated'] !== false && r.fields['Pass Activated'] !== 'false', passesRemaining: r.fields['Passes Remaining'] !== undefined ? Number(r.fields['Passes Remaining']) : null, legacyMemberId: r.fields['Legacy Member ID'] || '', convertedToMember: !!r.fields['Converted to Member'], convertedDate: r.fields['Converted Date'] || '', memberRecordId: r.fields['Member Record ID'] || '' }))); 
                    } 
                  });
                } else { 
                  alert('Error: ' + result.error); 
                } 
              } catch (err) { 
                alert('Network error. Please try again.'); 
              } 
            }} className="space-y-5">
              <div className="grid grid-cols-2 gap-5"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">First Name</label><input id="vfname" required onBlur={() => { const fn = (document.getElementById('vfname') || {}).value || ''; const ln = (document.getElementById('vlname') || {}).value || ''; if (!fn.trim() || !ln.trim()) { setVisitorDupMatch(null); return; } const hit = visitors.filter(x => (x.firstName || '').toLowerCase().trim() === fn.toLowerCase().trim() && (x.lastName || '').toLowerCase().trim() === ln.toLowerCase().trim()); setVisitorDupMatch(hit.length ? hit.sort((a, b) => new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0))[0] : null); }} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Last Name</label><input id="vlname" required onBlur={() => { const fn = (document.getElementById('vfname') || {}).value || ''; const ln = (document.getElementById('vlname') || {}).value || ''; if (!fn.trim() || !ln.trim()) { setVisitorDupMatch(null); return; } const hit = visitors.filter(x => (x.firstName || '').toLowerCase().trim() === fn.toLowerCase().trim() && (x.lastName || '').toLowerCase().trim() === ln.toLowerCase().trim()); setVisitorDupMatch(hit.length ? hit.sort((a, b) => new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0))[0] : null); }} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div></div>
              {visitorDupMatch && (<div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4"><p className="text-sm font-black text-amber-800">{visitorDupMatch.firstName} {visitorDupMatch.lastName} already visits here.</p><p className="text-xs text-amber-700 mt-1 font-medium">{visitorDupMatch.passType || "Pass"}{visitorDupMatch.purchaseDate ? " bought " + new Date(visitorDupMatch.purchaseDate + "T00:00:00").toLocaleDateString("en-US", {month:"short", day:"numeric", year:"numeric"}) : ""} - {visitorDupMatch.totalVisits || 0} visit{(visitorDupMatch.totalVisits || 0) === 1 ? "" : "s"} on record.</p><p className="text-xs text-amber-700 mt-2 font-medium">Adding a new pass is fine - use their existing contact details so both passes stay under the same person in your list.</p><button type="button" onClick={() => { const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; }; set('vemail', visitorDupMatch.email); set('vphone', visitorDupMatch.phone); set('vaddress', visitorDupMatch.address); set('vcity', visitorDupMatch.city); set('vstate', visitorDupMatch.state); set('vzip', visitorDupMatch.zip); showToast('Contact details copied from their existing record.', 'success', 3000); }} className="mt-3 w-full bg-amber-500 text-white py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-amber-600 transition-colors">Use their existing details</button></div>)}
              <div className="grid grid-cols-2 gap-5"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Email</label><input type="email" id="vemail" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Phone</label><input id="vphone" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div></div>
              <div className="grid grid-cols-2 gap-5"><div className="col-span-2"><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Street Address</label><input id="vaddress" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">City</label><input id="vcity" placeholder="Harper" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">State</label><input id="vstate" defaultValue="KS" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Zip</label><input id="vzip" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div></div></div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" id="vbackdate_check" onChange={function(e) { var row = document.getElementById('vbackdate_row'); if (row) row.style.display = e.target.checked ? 'block' : 'none'; }} className="w-4 h-4 rounded border-slate-300 text-[#dba51f]" />
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Backdate Purchase</span>
                </label>
                <div id="vbackdate_row" style={{display: 'none'}} className="mt-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Purchase Date</label>
                  <input type="date" id="vbackdate_date" defaultValue={new Date().toLocaleDateString('en-CA')} max={new Date().toLocaleDateString('en-CA')} className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#dba51f] text-sm font-bold text-[#001f3f]" />
                  <p className="text-[10px] text-amber-700 mt-2 italic">Use this when adding a visitor after their actual visit date.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Pass Type</label>
                  <select id="vpass" onChange={function(e) { 
                    var passesSec = document.getElementById('vpasses_container'); 
                    var paySec = document.getElementById('vpay_container');
                    var amtInput = document.getElementById('vpaidamt');
                    var passInput = document.getElementById('vpasses');
                    
                    if (e.target.value === 'Prepaid Passes') {
                      if (passesSec) passesSec.style.display = 'block';
                      if (paySec) paySec.style.display = 'flex';
                      if (amtInput) amtInput.value = '';
                      if (passInput) passInput.value = '';
                    } else if (e.target.value === 'Day Pass') {
                      if (passesSec) passesSec.style.display = 'block';
                      if (paySec) paySec.style.display = 'flex';
                      if (amtInput) amtInput.value = '5';
                      if (passInput) passInput.value = '1';
                    } else {
                      if (passesSec) passesSec.style.display = 'none';
                      if (paySec) paySec.style.display = 'none';
                      if (amtInput) amtInput.value = '0';
                    }
                  }} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700">
                    <option value="Day Pass">Day Pass ($5)</option>
                    <option value="Prepaid Passes">Prepaid Passes</option>
                    <option value="2-Week Courtesy">2-Week Courtesy (Free)</option>
                    <option value="Month Courtesy">Month Courtesy (Free)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Home Center</label>
                  <select id="vcenter" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700">
                    <option value="Anthony Wellness Center">Anthony</option>
                    <option value="Harper Wellness Center">Harper</option>
                  </select>
                </div>
              </div>
              
              <div id="vpasses_container" style={{display: 'block'}}>
                <label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Number of Passes</label>
                <input type="number" id="vpasses" min="1" defaultValue="1" className="w-full p-4 bg-amber-50 border border-amber-200 rounded-xl outline-none focus:border-amber-500 transition-colors font-bold text-amber-800 text-lg" />
              </div>

              <div id="vpay_container" className="grid grid-cols-2 gap-4 mt-3" style={{display: 'flex'}}>
                <div className="flex-1">
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Amount Paid</label>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-slate-400">$</span>
                    <input type="number" step="0.01" min="0" id="vpaidamt" defaultValue="5" className="flex-1 p-4 bg-amber-50 border border-amber-200 rounded-xl outline-none focus:border-amber-500 transition-colors font-bold text-amber-800" />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Payment Method</label>
                  <select id="vpaymethod" className="w-full p-4 bg-amber-50 border border-amber-200 rounded-xl outline-none focus:border-amber-500 transition-colors font-bold text-amber-800">
                    <option value="Cash">Cash</option>
                    <option value="Check">Check</option>
                    <option value="Card">Card</option>
                    <option value="ACH">ACH</option>
                  </select>
                </div>
              </div>
              
              <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Where did this pass come from?</label><PassSourceSelect id="vprovider" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700" /></div>
              <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Notes</label><input id="vnotes" placeholder="Optional notes" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div>
              <button type="submit" className="w-full bg-[#8b5cf6] text-white p-5 rounded-xl font-bold mt-4 shadow-lg hover:bg-purple-700 transition-colors text-lg flex items-center justify-center gap-2"><Plus size={18}/> Add Visitor</button>
            </form>
          </div>
        </div>
      )}

      {/* ADD MEMBER MODAL */}
     {showAddClassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-2xl p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => { setShowAddClassModal(false); setEditingClass(null); }} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-10"><X size={24}/></button>
            <h3 className="text-2xl font-black text-[#003d6b] mb-2">{editingClass ? 'Edit Class' : 'Add New Class'}</h3>
            <p className="text-slate-500 mb-6 text-sm">{editingClass ? 'Update details or archive to stop the class from appearing.' : 'Create a new recurring class. Cancellations and one-off sessions can be added later.'}</p>
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              if (savingClass) return;
              setSavingClass(true);
              const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              const selectedDays = dayNames.filter(d => e.target['day_' + d] && e.target['day_' + d].checked);
              const fields = {
                'Name': e.target.cls_name.value,
                'Center': e.target.cls_center.value,
                'Days': selectedDays,
                'Start Time': e.target.cls_time.value,
                'Start Date': e.target.cls_start.value || null,
                'End Date': e.target.cls_end.value || null,
                'Instructor': e.target.cls_instructor.value || '',
                'Color Accent': e.target.cls_color.value,
                'Notes': e.target.cls_notes.value || ''
              };
              try {
                const res = await logFetch('/api/save-class', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: editingClass ? editingClass.airtableId : null, fields }) });
                const result = await res.json();
                if (result.success) {
                  const newCls = { airtableId: result.record.id, name: result.record.fields['Name'] || '', center: (result.record.fields['Center'] || 'Anthony').toLowerCase(), days: Array.isArray(result.record.fields['Days']) ? result.record.fields['Days'] : [], time: result.record.fields['Start Time'] || '', startDate: result.record.fields['Start Date'] || '', endDate: result.record.fields['End Date'] || '', instructor: result.record.fields['Instructor'] || '', colorAccent: result.record.fields['Color Accent'] || 'Navy', archived: !!result.record.fields['Archived'], notes: result.record.fields['Notes'] || '' };
                  if (editingClass) {
                    setAirtableClasses(prev => prev.map(c => c.airtableId === editingClass.airtableId ? newCls : c));
                    showToast('Class updated.', 'success', 3000);
                  } else {
                    setAirtableClasses(prev => [...prev, newCls]);
                    showToast('Class added.', 'success', 3000);
                  }
                  setShowAddClassModal(false);
                  setEditingClass(null);
                } else {
                  alert('Save failed: ' + (result.error || 'Unknown error'));
                }
              } catch (err) {
                alert('Network error: ' + err.message);
              }
              setSavingClass(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Class Name</label>
                  <input name="cls_name" required defaultValue={editingClass?.name || ''} placeholder="e.g. Water Aerobics" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Center</label>
                    <select name="cls_center" required defaultValue={editingClass ? (editingClass.center === 'harper' ? 'Harper' : 'Anthony') : 'Anthony'} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]">
                      <option value="Anthony">Anthony</option>
                      <option value="Harper">Harper</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Start Time</label>
                    <input name="cls_time" required defaultValue={editingClass?.time || ''} placeholder="e.g. 12:15 PM" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block tracking-widest">Days</label>
                  <div className="flex flex-wrap gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (<label key={d} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-100"><input type="checkbox" name={'day_' + d} defaultChecked={editingClass?.days?.includes(d)} className="w-4 h-4 rounded" /><span className="text-xs font-bold text-slate-700">{d}</span></label>))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Start Date (optional)</label>
                    <input name="cls_start" type="date" defaultValue={editingClass?.startDate || ''} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">End Date (blank = continuous)</label>
                    <input name="cls_end" type="date" defaultValue={editingClass?.endDate || ''} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Instructor (optional)</label>
                    <input name="cls_instructor" defaultValue={editingClass?.instructor || ''} placeholder="e.g. Loretta" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Color Accent</label>
                    <select name="cls_color" defaultValue={editingClass?.colorAccent || 'Navy'} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]">
                      <option value="Navy">Navy</option>
                      <option value="Gold">Gold</option>
                      <option value="Blue">Blue</option>
                      <option value="Orange">Orange</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Notes (optional)</label>
                  <textarea name="cls_notes" rows="2" defaultValue={editingClass?.notes || ''} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] resize-none"></textarea>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                {editingClass && (<button type="button" onClick={async () => { if (!window.confirm('Archive ' + editingClass.name + '? It will stop appearing on the schedule immediately. Historical attendance stays intact.')) return; try { const res = await logFetch('/api/save-class', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: editingClass.airtableId, fields: { 'Archived': true } }) }); const result = await res.json(); if (result.success) { setAirtableClasses(prev => prev.map(c => c.airtableId === editingClass.airtableId ? { ...c, archived: true } : c)); showToast('Class archived.', 'success', 3000); setShowAddClassModal(false); setEditingClass(null); } else { alert('Archive failed: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="flex-1 bg-red-100 text-red-700 py-3 rounded-xl font-bold text-sm hover:bg-red-200 transition-colors">Archive</button>)}
                <button type="submit" disabled={savingClass} className="flex-1 bg-[#003d6b] text-white py-3 rounded-xl font-bold shadow-lg hover:bg-[#001f3f] transition-colors disabled:opacity-50">{savingClass ? 'Saving...' : editingClass ? 'Save Changes' : 'Add Class'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {cancellingClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => setCancellingClass(null)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500"><X size={24}/></button>
            <h3 className="text-xl font-black text-red-600 mb-2">Cancel Session</h3>
            <p className="text-slate-500 mb-6 text-sm">Cancelling <strong>{cancellingClass.className}</strong> on <strong>{new Date(cancellingClass.date + 'T00:00:00').toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'})}</strong>.</p>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const reason = e.target.cancel_reason.value;
              if (!reason.trim()) { alert('Please provide a reason.'); return; }
              try {
                const res = await logFetch('/api/save-class-override', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ classAirtableId: cancellingClass.classId, overrideDate: cancellingClass.date, overrideType: 'Cancelled', reason }) });
                const result = await res.json();
                if (result.success) {
                  const rec = result.record;
                  setClassOverrides(prev => [...prev, { airtableId: rec.id, classId: cancellingClass.classId, overrideDate: cancellingClass.date, overrideType: 'Cancelled', reason, overrideTime: '' }]);
                  showToast('Session cancelled.', 'success', 3000);
                  setCancellingClass(null);
                } else { alert('Failed to cancel: ' + result.error); }
              } catch (err) { alert('Network error.'); }
            }}>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block tracking-widest">Reason (visible on the class card)</label>
              <textarea name="cancel_reason" required rows="3" placeholder="e.g. Instructor illness, snow day, holiday" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-red-400 resize-none"></textarea>
              <button type="submit" className="w-full mt-4 bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-colors">Cancel This Session</button>
            </form>
          </div>
        </div>
      )}
      
      {oneOffClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => setOneOffClass(null)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500"><X size={24}/></button>
            <h3 className="text-xl font-black text-[#003d6b] mb-2">Add One-Off Session</h3>
            <p className="text-slate-500 mb-6 text-sm">Adds a class on a date it wouldn't normally run — for makeups or special events.</p>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const classId = e.target.oneoff_class.value;
              const date = e.target.oneoff_date.value;
              const time = e.target.oneoff_time.value;
              const reason = e.target.oneoff_reason.value;
              if (!classId) { alert('Please pick a class.'); return; }
              try {
                const res = await logFetch('/api/save-class-override', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ classAirtableId: classId, overrideDate: date, overrideType: 'Added', reason, overrideTime: time }) });
                const result = await res.json();
                if (result.success) {
                  const rec = result.record;
                  setClassOverrides(prev => [...prev, { airtableId: rec.id, classId, overrideDate: date, overrideType: 'Added', reason, overrideTime: time }]);
                  showToast('One-off session added.', 'success', 3000);
                  setOneOffClass(null);
                } else { alert('Failed: ' + result.error); }
              } catch (err) { alert('Network error.'); }
            }}>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Class</label>
                  <select name="oneoff_class" required defaultValue={oneOffClass.classId || ''} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]">
                    <option value="">-- Select a class --</option>
                    {airtableClasses.filter(c => !c.archived).map(c => (<option key={c.airtableId} value={c.airtableId}>{c.name} ({c.center === 'harper' ? 'Harper' : 'Anthony'})</option>))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Date</label>
                  <input name="oneoff_date" type="date" required defaultValue={oneOffClass.date} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Time (optional — overrides regular time)</label>
                  <input name="oneoff_time" placeholder="e.g. 2:00 PM" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block tracking-widest">Reason / Notes (optional)</label>
                  <textarea name="oneoff_reason" rows="2" placeholder="e.g. Makeup for last week's cancellation" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] resize-none"></textarea>
                </div>
              </div>
              <button type="submit" className="w-full mt-4 bg-[#003d6b] text-white py-3 rounded-xl font-bold hover:bg-[#001f3f] transition-colors">Add Session</button>
            </form>
          </div>
        </div>
      )}
      {convertingVisitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-xl p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => setConvertingVisitor(null)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-10"><X size={24}/></button>
            <h3 className="text-2xl font-black text-[#001f3f] mb-2">Convert Visitor to Member</h3>
            <p className="text-slate-500 mb-6 text-sm">Turning <strong>{convertingVisitor.firstName} {convertingVisitor.lastName}</strong> into a full member. Their PIN and contact info will carry over.</p>
            
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 text-xs space-y-1">
              <div><strong className="text-slate-500">Email:</strong> <span className="text-slate-700">{convertingVisitor.email || '—'}</span></div>
              <div><strong className="text-slate-500">Phone:</strong> <span className="text-slate-700">{convertingVisitor.phone || '—'}</span></div>
              <div><strong className="text-slate-500">Address:</strong> <span className="text-slate-700">{convertingVisitor.address ? `${convertingVisitor.address}, ${convertingVisitor.city}, ${convertingVisitor.state} ${convertingVisitor.zip}` : '—'}</span></div>
              <div><strong className="text-slate-500">Center:</strong> <span className="text-slate-700">{convertingVisitor.center}</span></div>
              <div><strong className="text-slate-500">PIN:</strong> <span className="text-slate-700 font-mono">{convertingVisitor.pin}</span></div>
            </div>
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              if (convertingBusy) return;
              setConvertingBusy(true);
              const plan = e.target.cv_plan.value;
              const monthlyRate = e.target.cv_rate.value;
              const sponsor = e.target.cv_sponsor.value;
              const startDate = e.target.cv_start.value;
              const conversionNotes = e.target.cv_notes.value;
              try {
                const addRes = await logFetch('/api/add-member', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    firstName: convertingVisitor.firstName,
                    lastName: convertingVisitor.lastName,
                    email: convertingVisitor.email || '',
                    phone: convertingVisitor.phone || '',
                    plan,
                    center: convertingVisitor.center || 'Anthony',
                    corporateSponsor: sponsor || '',
                    needsOrientation: !convertingVisitor.orientationComplete,
                    address: convertingVisitor.address || '',
                    city: convertingVisitor.city || '',
                    state: convertingVisitor.state || 'KS',
                    zip: convertingVisitor.zip || '',
                    billingMethod: '',
                    access247: false,
                    badgeNumber: '',
                    startDate: startDate || new Date().toLocaleDateString('en-CA'),
                    discountCode: '',
                    discountExpiration: null,
                    monthlyRate: monthlyRate,
                    pin: convertingVisitor.pin
                  })
                });
                const addResult = await addRes.json();
                if (!addResult.success && !addResult.recordId) {
                  alert('Failed to create member: ' + (addResult.error || 'Unknown error'));
                  setConvertingBusy(false);
                  return;
                }
                const newMemberAirtableId = addResult.recordId || addResult.airtableId;
                const convertRes = await logFetch('/api/convert-visitor-to-member', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    visitorAirtableId: convertingVisitor.airtableId,
                    memberAirtableId: newMemberAirtableId,
                    conversionNotes: conversionNotes
                  })
                });
                const convertResult = await convertRes.json();
                if (!convertResult.success) {
                  alert('Member was created but visitor flag failed: ' + (convertResult.error || 'Unknown error'));
                }
                setVisitors(prev => prev.map(v => v.airtableId === convertingVisitor.airtableId ? { ...v, convertedToMember: true, convertedDate: new Date().toLocaleDateString('en-CA'), memberRecordId: newMemberAirtableId } : v));
                showToast(convertingVisitor.firstName + ' converted to member! PIN stays the same.', 'success', 6000);
                setConvertingVisitor(null);
                setTimeout(() => window.location.reload(), 1500);
              } catch (err) {
                alert('Network error during conversion: ' + err.message);
                setConvertingBusy(false);
              }
            }}>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Plan Type</label>
                  <select id="cv_plan" name="cv_plan" required defaultValue="SINGLE" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]">
                    <option value="SINGLE">Single</option>
                    <option value="FAMILY">Family</option>
                    <option value="SENIOR">Senior</option>
                    <option value="SENIOR FAMILY">Senior Family</option>
                    <option value="STUDENT">Student</option>
                    <option value="CORPORATE">Corporate</option>
                    <option value="CORPORATE FAMILY">Corporate Family</option>
                    <option value="HD6">HD6</option>
                    <option value="HD6 FAMILY">HD6 Family</option>
                    <option value="HCHF">HCHF</option>
                    <option value="MILITARY">Military</option>
                    <option value="LIFETIME">Lifetime</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Monthly Rate</label>
                  <input id="cv_rate" name="cv_rate" type="number" step="0.01" placeholder="30.00" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Corporate Sponsor (optional)</label>
                  <input id="cv_sponsor" name="cv_sponsor" placeholder="e.g. Harper Industries" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Start Date</label>
                  <input id="cv_start" name="cv_start" type="date" defaultValue={new Date().toLocaleDateString('en-CA')} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Conversion Notes (optional)</label>
                  <textarea id="cv_notes" name="cv_notes" rows="2" placeholder="Any context about the conversion (referral, promo, etc.)" className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#8b5cf6] resize-none"></textarea>
                </div>
              </div>
              <button type="submit" disabled={convertingBusy} className="w-full mt-6 bg-[#8b5cf6] text-white py-4 rounded-xl font-bold shadow-xl hover:bg-purple-700 transition-colors disabled:opacity-50">{convertingBusy ? 'Converting...' : 'Convert to Member'}</button>
            </form>
          </div>
        </div>
      )}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
           <div className="bg-white rounded-3xl w-full max-w-xl p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto">
              <button onClick={() => { setShowAddModal(false); setNewMemberPin(null); setFamilyFlow(null); setSelectedSponsor(''); setCustomSponsor(''); }} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-10"><X size={24}/></button>
              {newMemberPin ? (
                <div className="flex flex-col items-center justify-center text-center py-4">
                  <CheckCircle size={64} className="text-[#16a34a] mb-6" />
                  <h3 className="text-2xl font-black text-[#001f3f] mb-2">{familyFlow ? (familyFlow.addedMembers.length === 1 ? 'Primary Member Created!' : 'Family Member Added!') : 'Member Created!'}</h3>
                  <p className="text-slate-500 mb-6">Give this PIN to <strong>{newMemberPin.name}</strong></p>
                  <div className="bg-slate-100 px-12 py-6 rounded-2xl mb-6"><p className="text-5xl font-black tracking-[0.3em] text-[#001f3f]">{newMemberPin.pin}</p></div>
                  <p className="text-xs text-slate-400 mb-6">They will use this PIN + their email to log in.</p>
                  {familyFlow && (<div className="w-full bg-slate-50 rounded-xl p-4 mb-6 border border-slate-200"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{familyFlow.familyName} — {familyFlow.addedMembers.length} member{familyFlow.addedMembers.length !== 1 ? 's' : ''}</p>{familyFlow.addedMembers.map((m, i) => (<div key={i} className="flex justify-between items-center py-1"><span className="text-sm font-bold text-slate-700">{m.name} {m.isPrimary ? <span className="text-[9px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded font-black ml-1">PRIMARY</span> : ''}</span><span className="text-sm font-mono text-slate-400">PIN: {m.pin}</span></div>))}</div>)}

                  {/* COLLECT FIRST PAYMENT SECTION */}
                  {!firstPayment.method ? (
                    <div className="w-full mb-6">
                      {!firstPayment.open ? (
                        <button onClick={() => setFirstPayment({ ...firstPayment, open: true })} className="w-full bg-[#16a34a]/10 border-2 border-dashed border-[#16a34a]/30 text-[#16a34a] p-4 rounded-xl font-bold text-sm hover:bg-[#16a34a]/20 transition-all flex items-center justify-center gap-2"><CreditCard size={18}/> Collect First Payment Now</button>
                      ) : (() => {
                        const newMember = members.find(m => m.firstName + ' ' + m.lastName === newMemberPin.name) || {};
                        const fullRate = parseFloat(String(newMember.monthlyRate || '0').replace(/[^0-9.]/g, '')) || 0;
                        const today = new Date();
                        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
                        const daysRemaining = daysInMonth - today.getDate() + 1;
                        const proratedAmount = proratePayment === 16 ? 16 : proratePayment === 5 ? 5 : 0;
                        const displayAmount = firstPayment.prorated ? proratedAmount : fullRate;
                        return (
                          <div className="bg-white border-2 border-[#16a34a] rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-4">
                              <p className="text-sm font-black text-[#001f3f] flex items-center gap-2"><CreditCard size={16} className="text-[#16a34a]"/> First Payment</p>
                              <button onClick={() => setFirstPayment({ open: false, prorated: false, method: null, memberData: null })} className="text-slate-300 hover:text-red-500 text-xs font-bold">Cancel</button>
                            </div>
                            {fullRate > 0 && (
                              <div className="mb-4">
                                <label onClick={() => setFirstPayment({ ...firstPayment, prorated: !firstPayment.prorated })} className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl p-3 cursor-pointer hover:bg-blue-100 transition-colors">
                                  <input type="checkbox" checked={firstPayment.prorated} onChange={() => setFirstPayment({ ...firstPayment, prorated: !firstPayment.prorated })} className="w-5 h-5 rounded border-slate-300 text-[#1080ad] focus:ring-[#1080ad]" />
                                  <div className="flex-1">
                                    <p className="text-sm font-bold text-[#001f3f]">Prorate First Month</p>
                                    <p className="text-[10px] text-blue-500">{daysRemaining} of {daysInMonth} days remaining</p>
                                  </div>
                                </label>
                                <div className="mt-3 text-center">
                                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Amount Due</p>
                                  <p className="text-3xl font-black text-[#16a34a]">${displayAmount.toFixed(2)}</p>
                                  {firstPayment.prorated && <p className="text-[10px] text-slate-400 mt-1">Full rate: ${fullRate.toFixed(2)}/mo</p>}
                                </div>
                              </div>
                            )}
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Payment Method</p>
                            <div className="grid grid-cols-4 gap-2">
                              {['Cash', 'Check', 'Card', 'ACH', 'Other'].map(m => (
                                <button key={m} onClick={async () => {
                                  const member = members.find(mem => mem.firstName + ' ' + mem.lastName === newMemberPin.name);
                                  if (!member) { alert('Member not found yet. Click Done first, then log the payment from their profile.'); return; }
                                  try {
                                    const res = await logFetch('/api/log-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: member.airtableId, memberName: newMemberPin.name, method: m, amount: displayAmount, currentDueDate: member.nextPayment, prorated: firstPayment.prorated, proratedAmount: firstPayment.prorated ? proratedAmount : null }) });
                                    const result = await res.json();
                                    if (result.success) {
                                      setMembers(prev => prev.map(mem => { if (mem.airtableId === member.airtableId) return { ...mem, status: 'ACTIVE', nextPayment: result.nextPaymentDue }; if (result.familyMembersUpdated > 0 && member.familyName && mem.familyName && mem.familyName === member.familyName) return { ...mem, status: 'ACTIVE', nextPayment: result.nextPaymentDue }; return mem; }));
                                      setFirstPayment({ open: true, prorated: firstPayment.prorated, method: m, memberData: { ...member, nextPayment: result.nextPaymentDue } });
                                      showToast('Payment logged! Next due: ' + result.nextPaymentDue, 'success', 5000);
                                    } else { alert('Error: ' + result.error); }
                                  } catch (err) { alert('Network error. Please try again.'); }
                                }} className="bg-slate-50 hover:bg-[#16a34a] hover:text-white text-[#001f3f] font-bold py-3 rounded-xl border border-slate-200 transition-all text-xs">{m}</button>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ) : (
                    <div className="w-full mb-6 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                      <CheckCircle size={24} className="text-[#16a34a] mx-auto mb-2" />
                      <p className="text-sm font-black text-[#16a34a]">Payment Collected ({firstPayment.method})</p>
                      <p className="text-[10px] text-slate-400 mt-1">Next payment due: {firstPayment.memberData?.nextPayment}</p>
                    </div>
                  )}

                  <div className="flex gap-3 w-full">
                    {familyFlow && (<button onClick={() => { setNewMemberPin(null); }} className="flex-1 bg-[#1080ad] text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"><Plus size={16}/> Add Family Member</button>)}
                    <button onClick={() => { setNewMemberPin(null); setShowAddModal(false); setFamilyFlow(null); setSelectedSponsor(''); setCustomSponsor(''); setLoading(true); logFetch('/api/members').then(res => res.json()).then(data => { if (data.records) { const mappedMembers = data.records.filter(r => r.fields['First Name'] && r.fields['First Name'] !== '').map(r => { let planText = r.fields['Plan Name'] ? (Array.isArray(r.fields['Plan Name']) ? r.fields['Plan Name'][0] : r.fields['Plan Name']) : 'UNKNOWN PLAN'; let rawPassword = String(r.fields['Password'] || '').trim(); let finalPassword = (rawPassword === '' || rawPassword.includes('ERROR')) ? '1111' : rawPassword; return { airtableId: r.id, id: r.fields['Member ID'] || r.id, firstName: r.fields['First Name'] || 'Unknown', lastName: r.fields['Last Name'] || '', email: r.fields['Email'] || '', phone: r.fields['Phone'] || '', password: finalPassword, status: (r.fields['Membership Status'] || 'ACTIVE').toUpperCase(), type: String(planText).toUpperCase().trim(), center: r.fields['Home Center'] || 'Anthony', visits: Number(r.fields['Total Visits'] || 0), nextPayment: r.fields['Next Payment Due'] || null, sponsor: !!r.fields['Corporate Sponsor'], sponsorName: r.fields['Corporate Sponsor'] ? String(r.fields['Corporate Sponsor']).trim() : '', needsOrientation: !!r.fields['Needs Orientation'], familyName: r.fields['Family Name'] ? (Array.isArray(r.fields['Family Name']) ? r.fields['Family Name'][0] : r.fields['Family Name']) : '', familyGroupId: r.fields['Family Group'] ? (Array.isArray(r.fields['Family Group']) ? r.fields['Family Group'][0] : r.fields['Family Group']) : '', billingMethod: r.fields['Billing Method'] || '', familyPrimary: !!r.fields['Family Primary'], monthlyRate: r.fields['Monthly Rate'] || '', passesRemaining: parseInt(r.fields['Passes Remaining']) || 0, access247: !!r.fields['24/7 Access'], badgeNumber: r.fields['Badge Number'] || '', startDate: r.fields['Start Date'] || null, notes: r.fields['Notes'] || '', discountCode: r.fields['Discount Code'] || '', discountExpiration: r.fields['Discount Expiration'] || null, address: r.fields['Street Address'] || '', city: r.fields['City'] || '', state: r.fields['State'] || 'KS', zip: r.fields['Zip'] || '', paymentMethod: Array.isArray(r.fields['Payment Method']) ? r.fields['Payment Method'][r.fields['Payment Method'].length - 1] : (r.fields['Payment Method'] || ''), checkNumber: r.fields['Check Number'] || '',inactive: !!r.fields['Inactive'], merged: !!r.fields['Merged'], legacyMemberIds: r.fields['Legacy Member IDs'] || '', isMinor: !!r.fields['Is Minor'], turns18Date: r.fields['Turns 18 Date'] || '', parentPermission: !!r.fields['Parent Permission Form'], parentPermissionDate: r.fields['Parent Permission Form Date'] || '', mayAttendAlone: !!r.fields['May Attend Alone'], achAutoPay: !!r.fields['Auto-Pay ACH'], corpAchPay: !!r.fields['Corporate ACH'], achDraftDay: r.fields['ACH Draft Day'] || '3rd', basicOrientation: !!r.fields['Basic Orientation'], basicOrientationDate: r.fields['Basic Orientation Date'] || '', paperworkCompleted: !!r.fields['Paperwork Completed'], paperworkCompletedDate: r.fields['Paperwork Completed Date'] || '', accessOrientation24: !!r.fields['24/7 Access Orientation'], accessOrientationDate24: r.fields['24/7 Access Orientation Date'] || '', firstDayFree: !!r.fields['First Day Free'], firstDayFreeDate: r.fields['First Day Free Date'] || '', onboardingNotes: r.fields['Onboarding Notes'] || '', photoUrl: r.fields['Photo URL'] || (r.fields['Photo'] && r.fields['Photo'].length > 0 ? r.fields['Photo'][0].url : '') };
        });
        const filteredOut = mappedMembers.filter(m => !m.merged);
        setMembers(filteredOut); } setLoading(false); }); }} className={`${familyFlow ? 'flex-1' : 'w-full'} bg-[#001f3f] text-white px-8 py-4 rounded-xl font-bold`}>Done</button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-black text-[#001f3f] mb-2 tracking-tight">{familyFlow ? `Add to ${familyFlow.familyName}` : 'Manual Registration'}</h3>
                  <p className="text-slate-500 font-medium mb-8">{familyFlow ? `Adding a family member to the ${familyFlow.lastName} household.` : 'Add a new member. A random PIN will be generated automatically.'}</p>
                  {familyFlow && (<div className="mb-8 bg-purple-50 border border-purple-200 rounded-2xl p-5"><p className="text-sm font-black text-purple-700 mb-1">Already a member?</p><p className="text-xs text-purple-500 font-medium mb-3">Search an existing member to add them to this family instead of creating a new profile.</p><input value={existingFamSearch} onChange={(e) => setExistingFamSearch(e.target.value)} placeholder="Search existing members by name..." className="w-full p-3 bg-white border border-purple-200 rounded-xl outline-none focus:border-purple-400 text-sm" />{existingFamSearch.trim().length > 1 && (<div className="mt-2 bg-white border border-purple-100 rounded-xl overflow-hidden max-h-56 overflow-y-auto">{members.filter(mm => !mm.familyGroupId && !mm.inactive && (mm.firstName + ' ' + mm.lastName).toLowerCase().includes(existingFamSearch.trim().toLowerCase())).slice(0, 8).map(mm => (<button key={mm.airtableId} type="button" onClick={async () => { if (!window.confirm('Add ' + mm.firstName + ' ' + mm.lastName + ' to ' + familyFlow.familyName + ' as a covered family member? Their billing becomes $0 (covered under the primary).')) return; try { const res = await logFetch('/api/link-existing-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberAirtableId: mm.airtableId, familyRecordId: familyFlow.familyRecordId, plan: familyFlow.plan }) }); const data = await res.json(); if (data.success) { setMembers(prev => prev.map(x => x.airtableId === mm.airtableId ? Object.assign({}, x, { familyGroupId: familyFlow.familyRecordId, familyName: familyFlow.familyName, type: familyFlow.plan, billingMethod: '', monthlyRate: 0, nextPayment: data.nextPayment || x.nextPayment }) : x)); alert(mm.firstName + ' has been added to ' + familyFlow.familyName + '.'); setExistingFamSearch(''); setShowAddModal(false); setFamilyFlow(null); } else { alert('Could not add: ' + (data.error || 'unknown error')); } } catch (e) { alert('Error: ' + e.message); }}} className="w-full px-4 py-3 text-left hover:bg-purple-50 border-b border-purple-50 last:border-0 flex justify-between items-center transition-colors"><span className="font-bold text-[#001f3f] text-sm">{mm.firstName} {mm.lastName}</span><span className="text-[10px] font-mono text-slate-400">{mm.id}</span></button>))}{members.filter(mm => !mm.familyGroupId && !mm.inactive && (mm.firstName + ' ' + mm.lastName).toLowerCase().includes(existingFamSearch.trim().toLowerCase())).length === 0 && (<p className="px-4 py-3 text-xs text-slate-400 italic">No unlinked members match. (Anyone already in a family is hidden.)</p>)}</div>)}<div className="mt-3 text-[10px] text-purple-400 font-black uppercase tracking-widest text-center">&mdash; or create a new profile below &mdash;</div></div>)}
                  <form onSubmit={handleAddMemberSubmit} className="space-y-5">
                     <div className="grid grid-cols-2 gap-5"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">First Name</label><input id="fname" required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Last Name</label><input id="lname" required defaultValue={familyFlow ? familyFlow.lastName : ''} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div></div>
                     <div className="grid grid-cols-2 gap-5"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Email</label><input type="email" id="email" defaultValue={familyFlow ? familyFlow.email : ''} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Phone</label><input id="phone" defaultValue={familyFlow ? familyFlow.phone : ''} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Start Date</label><input type="date" id="startDate" defaultValue={new Date().toLocaleDateString('en-CA')} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors mb-2" /><label className="text-xs font-bold text-[#dd6d22] uppercase mb-1 ml-2 block tracking-widest">Renewal Date <span className="text-red-500">*</span><span className="normal-case text-slate-400 font-medium ml-1">(not needed for comped plans)</span></label><input type="date" id="newRenewal" defaultValue={(function() { var t = new Date(); if (viewingCenter === 'harper') { var h = new Date(t.getFullYear(), t.getMonth() + 1, t.getDate()); return h.toLocaleDateString('en-CA'); } return new Date(t.getFullYear(), t.getMonth() + 1, 1).toLocaleDateString('en-CA'); })()} className="w-full p-4 bg-orange-50 border-2 border-orange-300 rounded-xl outline-none focus:border-[#dd6d22] transition-colors font-bold text-[#dd6d22] mb-2" /><label className="flex items-center gap-2 ml-2 cursor-pointer group bg-blue-50 border border-blue-100 p-3 rounded-xl hover:bg-blue-100 transition-colors shadow-sm"><input type="checkbox" onChange={(e) => { const dateInput = document.getElementById('startDate'); const d = new Date(); if (e.target.checked) d.setDate(d.getDate() + 1); dateInput.value = d.toLocaleDateString('en-CA'); }} className="w-5 h-5 rounded border-slate-300 text-[#1080ad] focus:ring-[#1080ad] cursor-pointer" /><span className="text-xs font-bold text-[#1080ad] uppercase tracking-widest">First Day Free (Starts Tomorrow)</span></label></div></div>
                     <div className="grid grid-cols-2 gap-5"><div className="col-span-2"><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Street Address</label><input id="address" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">City</label><input id="city" placeholder="Harper" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">State</label><input id="mstate" defaultValue="KS" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Zip</label><input id="mzip" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div></div></div>
                     {!familyFlow && (
                       <>
                         <div className="grid grid-cols-2 gap-5"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Plan Type</label><select id="plan" onChange={e => { const v = e.target.value; if (!v.includes('CORPORATE') && !v.includes('HD6') && !v.includes('HCHF')) { setSelectedSponsor(''); setCustomSponsor(''); } }} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700"><option value="SINGLE">Single</option><option value="FAMILY">Family</option><option value="SENIOR">Senior</option><option value="SENIOR FAMILY">Senior Family</option><option value="STUDENT">Student (14-22)</option><option value="CORPORATE">Corporate</option><option value="CORPORATE FAMILY">Corporate Family</option><option value="CORPORATE STUDENT">Corporate Student</option><option value="MILITARY">Military</option><option value="MILITARY FAMILY">Military Family</option><option value="HD6">Staff (HD6)</option><option value="HD6 FAMILY">Staff Family (HD6)</option><option value="LIFETIME">Lifetime Pass</option><option value="LIFETIME FAMILY">Lifetime Family</option><option value="HERITAGE ESTATES">Heritage Estates</option></select></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Home Center</label><select id="center" defaultValue={viewingCenter === 'harper' ? 'Harper Wellness Center' : 'Anthony Wellness Center'} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700"><option value="Anthony Wellness Center">Anthony</option><option value="Harper Wellness Center">Harper</option></select></div></div>
                         <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Billing Method</label><select id="billing" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700"><option value="Month-to-Month">Month-to-Month</option><option value="Auto-Draft">Auto-Draft</option><option value="6-Month Prepay">6-Month Prepay</option><option value="12-Month Prepay">12-Month Prepay</option></select></div>
                         <div id="sponsor-section"><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">Corporate Sponsor</label><select value={selectedSponsor} onChange={e => { setSelectedSponsor(e.target.value); if (e.target.value !== '__other__') setCustomSponsor(''); }} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors font-bold text-slate-700"><option value="">None</option>{corporatePartners.map(cp => (<option key={cp.name} value={cp.sponsorMatch}>{cp.name}</option>))}<option value="__other__">Other (type below)</option></select>{selectedSponsor === '__other__' && (<input placeholder="Enter company name" value={customSponsor} onChange={e => setCustomSponsor(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors mt-3" />)}</div>
                         <div className="grid grid-cols-2 gap-5 mt-2 mb-2"><div><label className="text-xs font-bold text-green-600 uppercase mb-1 ml-2 block tracking-widest">Discount / Promo</label><input id="discount" placeholder="e.g. Farm Bureau $10" className="w-full p-4 bg-green-50 border border-green-200 rounded-xl outline-none focus:border-green-600 font-bold text-green-800 placeholder:text-green-300 transition-colors" /></div><div><label className="text-xs font-bold text-green-600 uppercase mb-1 ml-2 block tracking-widest">Expiration Date</label><input type="date" id="discount_exp" className="w-full p-4 bg-green-50 border border-green-200 rounded-xl outline-none focus:border-green-600 font-bold text-green-800 transition-colors" /></div></div>
                         <label className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4 cursor-pointer hover:bg-amber-100 transition-colors"><input type="checkbox" id="access247" className="w-5 h-5 rounded border-slate-300 text-[#f59e0b] focus:ring-[#f59e0b]" /><div><p className="text-sm font-bold text-amber-800">24/7 Badge Access</p><p className="text-[10px] text-amber-500">Member has a key fob or badge for after-hours access</p></div></label>
                         <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 ml-2 block tracking-widest">24/7 Badge Number</label><input id="badgenum" placeholder="e.g. 1042" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] transition-colors" /></div>
                     <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3"><p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Onboarding</p><label className="flex items-center gap-3 cursor-pointer hover:bg-emerald-100 rounded-lg p-2 -m-1 transition-colors"><input type="checkbox" id="orientDone" className="w-5 h-5 rounded border-slate-300 text-emerald-600 accent-emerald-600" /><div><p className="text-sm font-bold text-emerald-800">Orientation Complete</p></div></label><label className="flex items-center gap-3 cursor-pointer hover:bg-emerald-100 rounded-lg p-2 -m-1 transition-colors"><input type="checkbox" id="paperwork" className="w-5 h-5 rounded border-slate-300 text-emerald-600 accent-emerald-600" /><div><p className="text-sm font-bold text-emerald-800">Paperwork Completed</p></div></label></div>
                         <label className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4 cursor-pointer hover:bg-amber-100 transition-colors"><input type="checkbox" checked={requestCardOnAdd} onChange={(e) => setRequestCardOnAdd(e.target.checked)} className="w-5 h-5 rounded border-slate-300 text-[#dba51f] focus:ring-[#dba51f]" /><div className="flex-1"><p className="text-sm font-bold text-amber-800">Request Card Print</p><p className="text-[10px] text-amber-600">Adds this member to Kristen's card print queue (she will be emailed)</p>{requestCardOnAdd && (<input type="text" value={requestCardNoteOnAdd} onChange={(e) => setRequestCardNoteOnAdd(e.target.value)} placeholder="Optional note (e.g. Rush, hand-deliver)" className="w-full mt-2 p-2 bg-white border border-amber-200 rounded-lg text-xs outline-none focus:border-[#dba51f]" onClick={(e) => e.stopPropagation()} />)}</div></label>
                       </>
                     )}
                     {familyFlow && (
                       <>
                         <input type="hidden" id="plan" value={familyFlow.plan} />
                         <input type="hidden" id="center" value={familyFlow.center} />
                         <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3"><Users size={18} className="text-blue-600" /><div><p className="text-sm font-bold text-blue-800">{familyFlow.plan} · {familyFlow.center}</p><p className="text-[10px] text-blue-500">Same plan and center as primary member</p></div></div>
                         <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3"><p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Onboarding</p><label className="flex items-center gap-3 cursor-pointer hover:bg-emerald-100 rounded-lg p-2 -m-1 transition-colors"><input type="checkbox" id="orientDone" className="w-5 h-5 rounded border-slate-300 text-emerald-600 accent-emerald-600" /><div><p className="text-sm font-bold text-emerald-800">Orientation Complete</p></div></label><label className="flex items-center gap-3 cursor-pointer hover:bg-emerald-100 rounded-lg p-2 -m-1 transition-colors"><input type="checkbox" id="paperwork" className="w-5 h-5 rounded border-slate-300 text-emerald-600 accent-emerald-600" /><div><p className="text-sm font-bold text-emerald-800">Paperwork Completed</p></div></label></div>
                         <label className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4 cursor-pointer hover:bg-amber-100 transition-colors"><input type="checkbox" checked={requestCardOnAdd} onChange={(e) => setRequestCardOnAdd(e.target.checked)} className="w-5 h-5 rounded border-slate-300 text-[#dba51f] focus:ring-[#dba51f]" /><div className="flex-1"><p className="text-sm font-bold text-amber-800">Request Card Print</p><p className="text-[10px] text-amber-600">Adds this family member to Kristen's card print queue</p>{requestCardOnAdd && (<input type="text" value={requestCardNoteOnAdd} onChange={(e) => setRequestCardNoteOnAdd(e.target.value)} placeholder="Optional note" className="w-full mt-2 p-2 bg-white border border-amber-200 rounded-lg text-xs outline-none focus:border-[#dba51f]" onClick={(e) => e.stopPropagation()} />)}</div></label>
                       </>
                     )}
                     <button type="submit" disabled={isAdding} className="w-full bg-[#1080ad] text-white p-5 rounded-xl font-bold mt-4 shadow-lg hover:bg-blue-800 transition-colors text-lg flex items-center justify-center gap-2">{isAdding ? 'Saving to Airtable...' : familyFlow ? 'Add Family Member' : 'Create Member Profile'}</button>
                  </form>
                </>
              )}
           </div>
        </div>
      )}

      {/* MEMBER DETAIL MODAL WITH EDIT MODE */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
           <div className="bg-white rounded-[2rem] w-full max-w-4xl flex overflow-hidden shadow-2xl relative max-h-[90vh]">
              <button onClick={() => { setSelectedMember(null); setEditMode(false); }} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-20"><X size={24}/></button>
              <div className="w-1/3 bg-slate-50 p-12 flex flex-col items-center justify-center border-r border-slate-100"><div className="mb-6 relative group"><MemberPhoto src={selectedMember.photoUrl} name={selectedMember.firstName} size={140} className="shadow-xl border-4 border-white" /><div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all gap-2"><label className="cursor-pointer p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-white" title="Upload photo"><input type="file" accept="image/*" className="hidden" onChange={function(e) { var file = e.target.files[0]; if (!file) return; var img = new Image(); var reader = new FileReader(); reader.onload = function(ev) { img.onload = function() { var canvas = document.createElement('canvas'); canvas.width = 200; canvas.height = 200; var ctx = canvas.getContext('2d'); var minDim = Math.min(img.width, img.height); var sx = (img.width - minDim) / 2; var sy = (img.height - minDim) / 2; ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, 200, 200); var compressed = canvas.toDataURL('image/jpeg', 0.8); logFetch('/api/upload-photo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, fileData: compressed }) }).then(function(res) { return res.json(); }).then(function(result) { if (result.success && result.photoUrl) { setMembers(function(prev) { return prev.map(function(m) { return m.airtableId === selectedMember.airtableId ? Object.assign({}, m, { photoUrl: result.photoUrl }) : m; }); }); setSelectedMember(Object.assign({}, selectedMember, { photoUrl: result.photoUrl })); } else { alert('Upload failed: ' + (result.error || 'Unknown error')); } }).catch(function() { alert('Network error uploading photo.'); }); }; img.src = ev.target.result; }; reader.readAsDataURL(file); }} /><Camera size={16} className="text-[#001f3f]" /></label><label className="cursor-pointer p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-white" title="Take photo"><input type="file" accept="image/*" capture="environment" className="hidden" onChange={function(e) { var file = e.target.files[0]; if (!file) return; var img = new Image(); var reader = new FileReader(); reader.onload = function(ev) { img.onload = function() { var canvas = document.createElement('canvas'); canvas.width = 200; canvas.height = 200; var ctx = canvas.getContext('2d'); var minDim = Math.min(img.width, img.height); var sx = (img.width - minDim) / 2; var sy = (img.height - minDim) / 2; ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, 200, 200); var compressed = canvas.toDataURL('image/jpeg', 0.8); logFetch('/api/upload-photo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, fileData: compressed }) }).then(function(res) { return res.json(); }).then(function(result) { if (result.success && result.photoUrl) { setMembers(function(prev) { return prev.map(function(m) { return m.airtableId === selectedMember.airtableId ? Object.assign({}, m, { photoUrl: result.photoUrl }) : m; }); }); setSelectedMember(Object.assign({}, selectedMember, { photoUrl: result.photoUrl })); } else { alert('Upload failed: ' + (result.error || 'Unknown error')); } }).catch(function() { alert('Network error uploading photo.'); }); }; img.src = ev.target.result; }; reader.readAsDataURL(file); }} /><UserCircle size={16} className="text-[#001f3f]" /></label></div></div><div className="bg-white p-6 rounded-2xl shadow-xl mb-8 border border-slate-100"><QRCode data={selectedMember.id} size={180} /></div><p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Member Identity</p><p className="text-xl font-bold text-[#001f3f] mb-6">#{selectedMember.id}</p><p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Kiosk PIN</p><p className="text-3xl font-black tracking-[0.2em] text-[#1080ad]">{selectedMember.password}</p><button onClick={() => handleResetPin(selectedMember)} className="mt-3 text-[11px] font-black text-slate-400 hover:text-[#1080ad] uppercase tracking-widest underline transition-colors">Change PIN</button></div>
              <div className="flex-1 p-16 overflow-y-auto">

                  {selectedMember.inactive && (<div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg flex justify-between items-center"><p className="text-red-800 font-bold text-sm">This member is marked INACTIVE. They cannot check in or access the Member Portal.</p><button onClick={async () => { try { await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, inactive: false }) }); setMembers(prev => prev.map(m => m.airtableId === selectedMember.airtableId ? { ...m, inactive: false } : m)); setSelectedMember({ ...selectedMember, inactive: false }); } catch (err) { alert('Could not update.'); } }} className="bg-green-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-green-700 transition-colors whitespace-nowrap ml-4">Reactivate</button></div>)}
                 
                 <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest ${getStoplight(selectedMember)==='green'?'bg-green-100 text-green-600':getStoplight(selectedMember)==='yellow'?'bg-yellow-100 text-yellow-600':'bg-red-100 text-red-600'}`}>{getStoplight(selectedMember)==='green'?'ACTIVE':getStoplight(selectedMember)==='yellow'?'GRACE PERIOD':'ACCOUNT LOCKED'}</span>
                 <h2 className="text-6xl font-black text-slate-900 mt-6 mb-12 tracking-tighter leading-none">{selectedMember.firstName}<br/>{selectedMember.lastName}</h2>
{(() => { var showAnthony = (viewingCenter === 'anthony' || viewingCenter === 'both') && !selectedMember.orientationAnthony; var showHarper = (viewingCenter === 'harper' || viewingCenter === 'both') && !selectedMember.orientationHarper; if (!showAnthony && !showHarper) return null; return (<div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg"><p className="text-blue-800 font-bold text-sm mb-3">Orientation Needed</p><div className="flex gap-3">{showAnthony && (<button onClick={() => handleMarkOrientation('anthony')} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"><CheckCircle size={16}/> Complete Anthony Orientation</button>)}{showHarper && (<button onClick={() => handleMarkOrientation('harper')} className="flex-1 bg-orange-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"><CheckCircle size={16}/> Complete Harper Orientation</button>)}</div></div>); })()}
                 {!editMode ? (<>
                     {(() => {
                   if (!inFamily(selectedMember)) return null;
                   const fam = familyOf(selectedMember);
                   const primaries = fam.filter(x => x.familyPrimary);
                   if (primaries.length === 1 && primaries[0].airtableId === selectedMember.airtableId) {
                     return (<div className="mb-6 bg-green-50 border-2 border-green-200 rounded-2xl p-4"><p className="text-sm font-black text-green-800">This person pays for the family.</p><p className="text-xs text-green-700 font-medium mt-1">Everyone else in {selectedMember.familyName || 'this family'} is covered at $0. Their bill is the only one you collect.</p></div>);
                   }
                   if (primaries.length === 1) {
                     return (<div className="mb-6 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4"><p className="text-sm font-black text-slate-700">Covered by {primaries[0].firstName} {primaries[0].lastName}.</p><p className="text-xs text-slate-500 font-medium mt-1">No charge for this person. Collect from {primaries[0].firstName} instead.</p></div>);
                   }
                   if (primaries.length === 0) {
                     return (<div className="mb-6 bg-amber-50 border-2 border-amber-300 rounded-2xl p-4"><p className="text-sm font-black text-amber-800">Nobody in this family is set as the payer.</p><p className="text-xs text-amber-700 font-medium mt-1">Open whoever pays the bill and click <strong>Make This Person the Payer</strong> down below.</p></div>);
                   }
                   return (<div className="mb-6 bg-red-50 border-2 border-red-300 rounded-2xl p-4"><p className="text-sm font-black text-red-800">Two people are set as the payer: {primaries.map(p => p.firstName).join(' and ')}.</p><p className="text-xs text-red-700 font-medium mt-1">Open the one who actually pays and click <strong>Make This Person the Payer</strong>. That will clear the other.</p></div>);
                 })()}
           {(() => {
                   const compedPlans = ['HD6', 'HD6 FAMILY', 'HCHF', 'MILITARY', 'MILITARY FAMILY', 'FIRST DAY FREE', 'LIFETIME', 'LIFETIME FAMILY', 'HERITAGE ESTATES'];
                   const isCorporate = selectedMember.type.includes('CORPORATE') || selectedMember.sponsorName;
                   const isComped = compedPlans.includes(selectedMember.type);
                   if (isCorporate || isComped) return null;
                   
                   const rate = parseFloat(String(selectedMember.monthlyRate).replace(/[^0-9.]/g, '')) || 0;
                   if (rate === 0) return null;
                   
                   const today = new Date();
                   const currentMonthName = today.toLocaleDateString('en-US', { month: 'long' });
                   const firstOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
                   const paidThisPeriod = isPaidUp(selectedMember);
                   
                   return (
                     <div className="mb-8 pb-6 border-b border-slate-100 flex items-center justify-between">
                       <div>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{currentMonthName} Balance</p>
                         <p className={`text-3xl font-black tracking-tight ${paidThisPeriod ? 'text-slate-300' : 'text-[#001f3f]'}`}>
                           {paidThisPeriod ? 'Paid' : `$${rate.toFixed(2)}`}
                         </p>
                       </div>
                       <div className="text-right">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                         <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${paidThisPeriod ? 'bg-slate-100 text-slate-500' : 'bg-orange-50 text-orange-600'}`}>
                           <span className={`w-1.5 h-1.5 rounded-full ${paidThisPeriod ? 'bg-slate-400' : 'bg-orange-500'}`}></span>
                           {paidThisPeriod ? 'CURRENT' : 'OUTSTANDING'}
                         </span>
                       </div>
                     </div>
                   );
                 })()}
                 <div className="grid grid-cols-2 gap-8 gap-x-12">
                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Membership Type</p><p className="text-lg font-bold text-slate-800">{selectedMember.type}</p></div>
                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Contact Info</p><p className="text-sm font-bold text-slate-800 truncate">{selectedMember.email || 'No Email'}<br/>{selectedMember.phone || 'No Phone'}</p></div>
                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Renewal Date</p><p className={`text-lg font-bold ${getStoplight(selectedMember)!=='green'?'text-red-500':'text-slate-800'}`}>{selectedMember.nextPayment ? new Date(selectedMember.nextPayment + 'T00:00:00').toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'}) : 'N/A'}</p></div>
                    {selectedMember.address && (<div className="col-span-2"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Address</p><p className="text-sm font-bold text-slate-800">{[selectedMember.address, selectedMember.city, selectedMember.state, selectedMember.zip].filter(Boolean).join(', ')}</p></div>)}
                    {selectedMember.sponsorName && (<div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Corporate Sponsor</p><p className="text-lg font-bold text-[#dd6d22]">{selectedMember.sponsorName}</p></div>)}
                    {selectedMember.familyName && (<div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Family Group</p><p className="text-lg font-bold text-[#8b5cf6]">{selectedMember.familyName}</p></div>)}
                    {selectedMember.access247 && (<div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">24/7 Access</p><p className="text-lg font-bold text-[#f59e0b]">Badge #{selectedMember.badgeNumber || 'N/A'}</p></div>)}
                    {selectedMember.discountCode && (<div><p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Active Discount</p><p className="text-lg font-black text-[#16a34a]">🎟️ {selectedMember.discountCode} <span className="text-xs font-medium text-slate-500 block mt-1">Expires: {selectedMember.discountExpiration ? new Date(selectedMember.discountExpiration + 'T00:00:00').toLocaleDateString() : 'Never'}</span></p></div>)}
                 </div>
                     {/* FAMILY MEMBERS */}
                 {(() => {
                   const famMembers = selectedMember.familyName ? members.filter(m => m.familyName === selectedMember.familyName && m.airtableId !== selectedMember.airtableId) : [];
                   if (famMembers.length === 0) return null;
                   return (
                     <div className="mt-6 bg-purple-50 border border-purple-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3"><p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Family Members — {selectedMember.familyName}</p><button onClick={async () => { const current = selectedMember.familyName || ''; const entered = window.prompt('Rename this family group.\n\nThis changes the name for everyone in it.', current); if (entered === null) return; const trimmed = entered.trim(); if (!trimmed) { alert('The family name cannot be blank.'); return; } if (trimmed === current) return; const fam = members.filter(m => (selectedMember.familyGroupId && m.familyGroupId === selectedMember.familyGroupId) || (selectedMember.familyName && m.familyName && m.familyName === selectedMember.familyName)); try { if (selectedMember.familyGroupId) { const gr = await logFetch('/api/rename-family-group', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ familyGroupId: selectedMember.familyGroupId, familyName: trimmed }) }); const gj = await gr.json(); if (!gj.success) { alert('Could not rename the group: ' + (gj.error || 'unknown error')); return; } } for (const fm of fam) { await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: fm.airtableId, familyName: trimmed }) }); } setMembers(prev => prev.map(m => fam.some(f => f.airtableId === m.airtableId) ? Object.assign({}, m, { familyName: trimmed }) : m)); setSelectedMember(Object.assign({}, selectedMember, { familyName: trimmed })); showToast('Family renamed to ' + trimmed + ' for all ' + fam.length + ' members.', 'success', 4000); } catch (e) { alert('Could not rename: ' + e.message); } }} className="text-[10px] font-black text-purple-400 hover:text-purple-700 underline uppercase tracking-widest" title="Rename this family group">Rename</button></div><div className="space-y-2">{famMembers.map(fm => (<div key={fm.airtableId} className="flex justify-between items-center bg-white p-3 rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50 transition-all group"><button onClick={() => setSelectedMember(fm)} className="flex-1 text-left"><p className="font-bold text-[#001f3f] group-hover:text-[#8b5cf6] transition-colors">{fm.firstName} {fm.lastName}{fm.familyPrimary && <span className="ml-2 px-2 py-0.5 rounded-full text-[8px] font-black bg-green-100 text-green-700 uppercase tracking-widest">Pays</span>}</p><p className="text-[9px] text-slate-400 uppercase tracking-widest">{fm.id} • {fm.type}</p></button><div className="flex items-center gap-2"><ChevronRight size={14} className="text-slate-300 group-hover:text-[#8b5cf6] transition-colors" /><button onClick={async (e) => { e.stopPropagation(); if (!window.confirm("Remove " + fm.firstName + " " + fm.lastName + " from this family group? They will keep their individual membership.")) return; try { var res = await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: fm.airtableId, familyGroup: null }) }); if (res.ok) { setMembers(function(prev) { return prev.map(function(m) { return m.airtableId === fm.airtableId ? Object.assign({}, m, { familyName: '' }) : m; }); }); alert(fm.firstName + " has been removed from the family group."); } else { alert("Could not remove from family."); } } catch (err) { alert("Network error."); } }} className="text-slate-300 hover:text-red-500 transition-colors p-1 shrink-0" title="Remove from family"><X size={14}/></button></div></div>))}</div>
                     </div>
                   );
                 })()}
                 {selectedMember.notes && (<div className="col-span-2 mt-6"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Director Notes</p><p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-wrap">{selectedMember.notes}</p></div>)}
                 <div className="col-span-2 mt-6">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Check-in History</p>
                    {(() => { const memberVisits = visits.filter(v => v.name.toLowerCase() === `${selectedMember.firstName} ${selectedMember.lastName}`.toLowerCase()).sort(function(a, b) { return new Date(b.time) - new Date(a.time); }); const displayVisits = showAllMemberVisits ? memberVisits : memberVisits.slice(0, 5); if (memberVisits.length === 0) return <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100 italic">No recent visits on file.</p>; return (<div><div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">{displayVisits.map((v, i) => (<div key={i} className="flex justify-between items-center bg-blue-50 p-3 rounded-xl border border-blue-100"><span className="font-bold text-slate-800 text-sm flex items-center gap-2"><CheckCircle size={14} className="text-[#1080ad]"/> {v.center} <span className="text-xs font-medium text-slate-500 hidden md:inline ml-1">({v.method || 'General Workout'})</span></span><div className="flex items-center gap-2"><span className="font-bold text-[#1080ad] text-xs">{new Date(v.time).toLocaleDateString()} @ {new Date(v.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span><button onClick={function(e) { e.stopPropagation(); setEditVisitModal(v); }} className="text-slate-300 hover:text-[#1080ad] transition-colors p-1 shrink-0" title="Edit check-in time"><Clock size={12}/></button><button onClick={async function(e) { e.stopPropagation(); if (!window.confirm('Delete this check-in from ' + new Date(v.time).toLocaleDateString() + ' at ' + new Date(v.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) + '?')) return; try { await logFetch('/api/delete-visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visitAirtableId: v.airtableId, memberAirtableId: selectedMember.airtableId, visitTime: v.time, visitCenter: v.center }) }); } catch (err) { console.error('Could not delete from Airtable:', err); } setVisits(function(prev) { return prev.filter(function(visit) { return !(visit.name === v.name && visit.time === v.time && visit.center === v.center); }); }); setMembers(function(prev) { return prev.map(function(m) { return m.id === selectedMember.id ? Object.assign({}, m, { visits: Math.max(0, m.visits - 1) }) : m; }); }); setSelectedMember(Object.assign({}, selectedMember, { visits: Math.max(0, selectedMember.visits - 1) })); }} className="text-slate-300 hover:text-red-500 transition-colors p-1 shrink-0" title="Delete this check-in"><X size={12}/></button></div></div>))}</div>{memberVisits.length > 5 && (<button onClick={() => setShowAllMemberVisits(!showAllMemberVisits)} className="w-full py-2 mt-3 text-sm font-bold text-[#1080ad] hover:text-[#001f3f] transition-colors bg-blue-50/50 rounded-lg border border-blue-100 hover:bg-blue-50">{showAllMemberVisits ? 'Show Less ↑' : `See All ${memberVisits.length} Visits →`}</button>)}</div>); })()}
                 </div>
                 <div className="col-span-2 mt-6">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Payment History</p>
                    {(() => { var memberPayments = payments.filter(function(p) { return p.memberRecId === selectedMember.airtableId; }).sort(function(a, b) { return new Date(b.date) - new Date(a.date); }); if (memberPayments.length === 0) return <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100 italic">No payments on file.</p>; return (<div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">{memberPayments.map(function(p, i) { var displayMethod = p.method === 'Check' && p.checkNumber ? 'Check #' + p.checkNumber : p.method; return (<div key={i} className="flex justify-between items-center bg-green-50 p-3 rounded-xl border border-green-100"><div className="flex items-center gap-3"><CreditCard size={14} className="text-[#16a34a]" /><div><p className="font-bold text-slate-800 text-sm">${(parseFloat(p.amount) || 0).toFixed(2)}</p><p className="text-[10px] text-slate-400">{displayMethod}{p.notes && p.notes !== 'Logged by staff via Wellness Hub' ? ' — ' + p.notes.replace('Logged by staff via Wellness Hub', '').replace(' - ', '').trim() : ''}</p></div></div><span className="font-bold text-[#16a34a] text-xs">{p.date ? new Date(p.date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : '—'}</span></div>); })}</div>); })()}
                 </div>
                 </>) : (<>
                 <div className="space-y-4 mb-8">
                    <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">First Name</label><input id="ed_fname" defaultValue={selectedMember.firstName} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Last Name</label><input id="ed_lname" defaultValue={selectedMember.lastName} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div></div>
                    <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Email</label><input id="ed_email" defaultValue={selectedMember.email} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Phone</label><input id="ed_phone" defaultValue={selectedMember.phone} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div></div>
                    <div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Street Address</label><input id="ed_address" defaultValue={selectedMember.address} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div>
                    <div className="grid grid-cols-3 gap-3"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">City</label><input id="ed_city" defaultValue={selectedMember.city} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">State</label><input id="ed_state" defaultValue={selectedMember.state || 'KS'} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Zip</label><input id="ed_zip" defaultValue={selectedMember.zip} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div></div>
                    <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Plan Type</label><select id="ed_plan" defaultValue={selectedMember.type} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] font-bold"><option value="SINGLE">Single</option><option value="FAMILY">Family</option><option value="SENIOR">Senior</option><option value="SENIOR FAMILY">Senior Family</option><option value="STUDENT">Student (14-22)</option><option value="CORPORATE">Corporate</option><option value="CORPORATE FAMILY">Corporate Family</option><option value="CORPORATE STUDENT">Corporate Student</option><option value="MILITARY">Military</option><option value="MILITARY FAMILY">Military Family</option><option value="HD6">Staff (HD6)</option><option value="HD6 FAMILY">Staff Family (HD6)</option><option value="LIFETIME">Lifetime Pass</option><option value="LIFETIME FAMILY">Lifetime Family</option><option value="HERITAGE ESTATES">Heritage Estates</option></select></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Billing Method</label>{!isFamilyPrimary(selectedMember) ? (<><input id="ed_billing" type="hidden" defaultValue="" /><div className="w-full p-3 bg-slate-100 border rounded-xl text-sm font-bold text-slate-400">Covered by the family payer — $0</div></>) : (<select id="ed_billing" defaultValue={selectedMember.billingMethod || 'Month-to-Month'} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] font-bold"><option value="Month-to-Month">Month-to-Month</option><option value="Auto-Draft">Auto-Draft</option><option value="6-Month Prepay">6-Month Prepay</option><option value="12-Month Prepay">12-Month Prepay</option></select>)}</div></div>
                    <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Home Center</label><select id="ed_center" defaultValue={selectedMember.center} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] font-bold"><option value="Anthony Wellness Center">Anthony</option><option value="Harper Wellness Center">Harper</option></select></div><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Corporate Sponsor</label><select id="ed_sponsor" defaultValue={selectedMember.sponsorName} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] font-bold"><option value="">None</option>{corporatePartners.map(cp => (<option key={cp.name} value={cp.sponsorMatch}>{cp.name}</option>))}</select></div></div>
                    <div className="grid grid-cols-2 gap-4"><label className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-xl p-3 cursor-pointer"><input type="checkbox" id="ed_247" defaultChecked={selectedMember.access247} className="w-4 h-4 rounded" /><span className="text-sm font-bold text-amber-800">24/7 Access</span></label><div><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Badge Number</label><input id="ed_badge" defaultValue={selectedMember.badgeNumber} className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad]" /></div></div>
                     <div><label className="text-xs font-bold text-[#dd6d22] uppercase mb-1 block tracking-widest">Next Payment Due <span className="text-red-500">*</span></label><input type="date" id="ed_nextpayment" required defaultValue={selectedMember.nextPayment || ''} className="w-full p-3 bg-orange-50 border-2 border-orange-300 rounded-xl text-sm outline-none focus:border-[#dd6d22] font-bold text-[#dd6d22]" /></div>
                    <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-green-600 uppercase mb-1 block tracking-widest">Discount / Promo</label><input id="ed_discount" defaultValue={selectedMember.discountCode} placeholder="e.g. Farm Bureau $10" className="w-full p-3 bg-green-50 border border-green-200 rounded-xl text-sm outline-none focus:border-green-600 font-bold text-green-800 placeholder:text-green-300" /></div><div><label className="text-xs font-bold text-green-600 uppercase mb-1 block tracking-widest">Expiration Date</label><input type="date" id="ed_discount_exp" defaultValue={selectedMember.discountExpiration || ''} className="w-full p-3 bg-green-50 border border-green-200 rounded-xl text-sm outline-none focus:border-green-600 font-bold text-green-800" /></div></div>
                    <div className="col-span-2 mt-2 mb-4"><label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Director Notes</label><textarea id="ed_notes" defaultValue={selectedMember.notes || ''} placeholder="Add private notes about this member..." className="w-full p-3 bg-slate-50 border rounded-xl text-sm outline-none focus:border-[#1080ad] min-h-[100px]"></textarea></div>
                   <div className="flex gap-3 mt-4">
                      <button onClick={async () => { const renewalEl = document.getElementById('ed_nextpayment'); const edTypeEl = document.getElementById('ed_plan'); const edPlan = edTypeEl ? edTypeEl.value : (selectedMember.type || ''); if ((!renewalEl || !renewalEl.value) && !isCompedType(edPlan)) { alert('A renewal date is required.\n\nThis is the date their next payment is due. Without it they show as N/A and never come up as overdue.'); if (renewalEl) { renewalEl.focus(); renewalEl.style.borderColor = '#dc2626'; } return; } const selectedPlan = document.getElementById('ed_plan').value; const selectedBilling = (selectedPlan === 'CORPORATE' || selectedPlan === 'CORPORATE FAMILY' || selectedPlan === 'CORPORATE STUDENT') ? 'Month-to-Month' : document.getElementById('ed_billing').value; const enteredDiscount = document.getElementById('ed_discount').value; const basePrice = getBaseRate(selectedPlan, selectedBilling); const discountMatch = enteredDiscount.match(/\$(\d+)/); const discountAmount = discountMatch ? parseInt(discountMatch[1], 10) : 0; const finalMonthlyRate = isFamilyPrimary(selectedMember) ? Math.max(0, basePrice - discountAmount) : 0; const updates = { airtableId: selectedMember.airtableId, firstName: document.getElementById('ed_fname').value, lastName: document.getElementById('ed_lname').value, email: document.getElementById('ed_email').value, phone: document.getElementById('ed_phone').value, address: document.getElementById('ed_address').value, city: document.getElementById('ed_city').value, state: document.getElementById('ed_state').value, zip: document.getElementById('ed_zip').value, plan: selectedPlan, billingMethod: selectedBilling, center: document.getElementById('ed_center').value, sponsor: document.getElementById('ed_sponsor').value, access247: document.getElementById('ed_247').checked, badgeNumber: document.getElementById('ed_badge').value, notes: (() => { var newNotes = document.getElementById('ed_notes').value; var oldNotes = selectedMember.notes || ''; if (newNotes === oldNotes || newNotes.trim() === '') return newNotes; if (oldNotes.trim() === '') { var d = new Date(); return '[' + d.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}) + '] ' + newNotes; } if (newNotes.length > oldNotes.length && newNotes.startsWith(oldNotes)) { var addedText = newNotes.substring(oldNotes.length).trim(); if (addedText.length > 0) { var d2 = new Date(); return oldNotes + '\n[' + d2.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}) + '] ' + addedText; } } return newNotes; })(), discountCode: enteredDiscount, discountExpiration: document.getElementById('ed_discount_exp').value, monthlyRate: finalMonthlyRate, nextPayment: document.getElementById('ed_nextpayment').value || null }; try { const res = await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updates) }); const result = await res.json(); if (result.success || res.ok) { const updated = { ...selectedMember, firstName: updates.firstName, lastName: updates.lastName, email: updates.email, phone: updates.phone, address: updates.address, city: updates.city, state: updates.state, zip: updates.zip, type: updates.plan, billingMethod: updates.billingMethod, center: updates.center, sponsorName: updates.sponsor, access247: updates.access247, badgeNumber: updates.badgeNumber, notes: updates.notes, discountCode: updates.discountCode, discountExpiration: updates.discountExpiration, monthlyRate: updates.monthlyRate, nextPayment: updates.nextPayment }; setSelectedMember(updated); setMembers(prev => prev.map(m => m.airtableId === selectedMember.airtableId ? updated : m)); if (updates.plan !== selectedMember.type && selectedMember.familyName) { const famMembers = members.filter(m => m.familyName && m.familyName === selectedMember.familyName && m.airtableId !== selectedMember.airtableId); if (famMembers.length > 0 && window.confirm('Also change the ' + famMembers.length + ' other family member' + (famMembers.length > 1 ? 's' : '') + ' to ' + updates.plan + '?')) { for (const fm of famMembers) { try { await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: fm.airtableId, plan: updates.plan, sponsor: updates.sponsor, nextPayment: updates.nextPayment, monthlyRate: 0, billingMethod: '' }) }); } catch (e) {} } setMembers(prev => prev.map(m => (m.familyName && m.familyName === selectedMember.familyName && m.airtableId !== selectedMember.airtableId) ? Object.assign({}, m, { type: updates.plan, sponsorName: updates.sponsor, nextPayment: updates.nextPayment, monthlyRate: 0, billingMethod: '' }) : m)); alert('Updated ' + famMembers.length + ' family member' + (famMembers.length > 1 ? 's' : '') + ' — same plan, same sponsor, same renewal date, and no charge.'); } } setEditMode(false); } else { alert('Airtable Error: ' + result.error); } } catch (err) { alert('Network error.'); } }} className="flex-1 bg-[#1080ad] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">Save Changes</button>
                      <button onClick={() => setEditMode(false)} className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Cancel</button>
                    </div>
                 </div>
                 </>)}

                 {user?.role !== 'business' && (<div className="mt-14 space-y-6">
                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200"><div className="flex items-center justify-between"><div><h3 className="text-lg font-bold text-[#001f3f] flex items-center gap-2"><Activity size={18} className="text-[#1080ad]"/> Auto-Pay (ACH)</h3><p className="text-xs text-slate-400 font-medium mt-1">Drafts post automatically on the member's chosen day, so this keeps them from reading as unpaid before the draft lands.</p></div><label className="flex items-center gap-2 cursor-pointer shrink-0 ml-4"><input type="checkbox" checked={!!selectedMember.achAutoPay} disabled={savingOnboarding} onChange={(e) => saveOnboardingField(selectedMember, { 'Auto-Pay ACH': e.target.checked })} className="w-5 h-5 accent-[#1080ad]" /><span className="text-sm font-bold text-slate-600">On</span></label></div>{selectedMember.achAutoPay && (<div className="mt-4 flex items-center gap-3"><span className="text-xs font-black uppercase tracking-widest text-slate-400">Draft day</span><select value={selectedMember.achDraftDay || '3rd'} disabled={savingOnboarding} onChange={(e) => saveOnboardingField(selectedMember, { 'ACH Draft Day': e.target.value })} className="text-sm font-bold p-2 rounded-lg border border-slate-200 bg-white text-slate-700 outline-none focus:border-[#1080ad]"><option value="3rd">3rd only</option><option value="18th">18th only</option><option value="Both">Both (3rd & 18th)</option></select></div>)}</div>
                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200"><div className="flex items-center justify-between"><div><h3 className="text-lg font-bold text-[#001f3f] flex items-center gap-2"><Briefcase size={18} className="text-[#8b5cf6]"/> Corporate ACH</h3><p className="text-xs text-slate-400 font-medium mt-1">Check this if the member's corporate sponsor pays via ACH on their behalf. Keeps them green and shows as "Corp ACH" on the Payments tab.</p></div><label className="flex items-center gap-2 cursor-pointer shrink-0 ml-4"><input type="checkbox" checked={!!selectedMember.corpAchPay} disabled={savingOnboarding} onChange={(e) => saveOnboardingField(selectedMember, { 'Corporate ACH': e.target.checked })} className="w-5 h-5 accent-[#8b5cf6]" /><span className="text-sm font-bold text-slate-600">On</span></label></div></div>
                    {(() => {
                      const today = new Date().toLocaleDateString('en-CA');
                      const items = [
                        { key: 'basicOrientation', dateKey: 'basicOrientationDate', label: 'Basic Orientation', apiField: 'Basic Orientation', apiDateField: 'Basic Orientation Date' },
                        { key: 'paperworkCompleted', dateKey: 'paperworkCompletedDate', label: 'Paperwork Completed', apiField: 'Paperwork Completed', apiDateField: 'Paperwork Completed Date' },
                        { key: 'accessOrientation24', dateKey: 'accessOrientationDate24', label: '24/7 Access Orientation', apiField: '24/7 Access Orientation', apiDateField: '24/7 Access Orientation Date' },
                        { key: 'firstDayFree', dateKey: 'firstDayFreeDate', label: 'First Day Free Used', apiField: 'First Day Free', apiDateField: 'First Day Free Date' }
                      ];
                      if (selectedMember.isMinor) items.push({ key: 'parentPermission', dateKey: 'parentPermissionDate', label: 'Parent Permission Form (under 18)', apiField: 'Parent Permission Form', apiDateField: 'Parent Permission Form Date' });
                      const completedCount = items.filter(it => selectedMember[it.key]).length;
                      const requiredMissing = !selectedMember.basicOrientation || !selectedMember.paperworkCompleted || (selectedMember.isMinor && !selectedMember.parentPermission);
                      const datePending = items.filter(it => selectedMember[it.key] && !selectedMember[it.dateKey]).length;
                      return (
                        <div className={`mb-4 rounded-2xl border-2 p-4 ${requiredMissing ? 'bg-amber-50 border-amber-300' : 'bg-emerald-50 border-emerald-200'}`}>
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2" style={{color: requiredMissing ? '#92400e' : '#166534'}}>{requiredMissing ? '⚠' : '✓'} Onboarding <span className="text-slate-400">({completedCount}/4)</span></p>
                          </div>
                          <div className="space-y-2">
                            {items.map(it => {
                              const checked = !!selectedMember[it.key];
                              const dateVal = selectedMember[it.dateKey] || '';
                              return (
                                <div key={it.key} className="flex items-center gap-3 bg-white rounded-xl p-2 border border-slate-100">
                                  <input type="checkbox" checked={checked} disabled={savingOnboarding} onChange={(e) => { const isNowChecked = e.target.checked; const updates = { [it.apiField]: isNowChecked }; if (!isNowChecked) updates[it.apiDateField] = null; saveOnboardingField(selectedMember, updates); }} className="w-4 h-4 rounded border-slate-300 shrink-0 cursor-pointer" />
                                  <span className="text-xs font-bold text-slate-700 flex-1">{it.label}</span>
                                  <input type="text" inputMode="numeric" placeholder="MM/DD/YYYY" title="Type the date as MM/DD/YYYY" key={selectedMember.airtableId + '_' + it.apiDateField} defaultValue={formatMDY(dateVal)} disabled={!checked || savingOnboarding} onBlur={(e) => { const v = e.target.value.trim(); if (!v) { if (dateVal) saveOnboardingField(selectedMember, { [it.apiDateField]: null }); return; } const iso = parseMDY(v); if (iso) { if (iso !== dateVal) saveOnboardingField(selectedMember, { [it.apiDateField]: iso }); } else { alert('Please type the date as MM/DD/YYYY, for example 03/15/2026.'); e.target.value = formatMDY(dateVal); } }} className={`text-xs font-bold p-1.5 rounded-md border shrink-0 outline-none ${checked && !dateVal ? 'bg-amber-50 border-amber-300 text-amber-700 focus:border-amber-500' : checked ? 'bg-white border-slate-200 text-slate-700 focus:border-[#1080ad]' : 'bg-slate-50 border-slate-100 text-slate-300'}`} style={{width: '135px'}} />
                                </div>
                              );
                            })}
                          </div>
                          {datePending > 0 && (<p className="text-[10px] font-bold text-amber-700 mt-2 flex items-center gap-1">⏱ {datePending} item{datePending > 1 ? 's' : ''} marked done — a director can add the date later.</p>)}
                          <div className="mt-3">
                            <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Onboarding Notes</label>
                            <textarea defaultValue={selectedMember.onboardingNotes || ''} disabled={savingOnboarding} onBlur={(e) => { if (e.target.value !== (selectedMember.onboardingNotes || '')) saveOnboardingField(selectedMember, { 'Onboarding Notes': e.target.value }); }} placeholder="Any special notes about onboarding (pending items, exceptions, etc.)" className="w-full text-xs p-2 bg-white border border-slate-200 rounded-md outline-none focus:border-[#1080ad] resize-none" rows="2" />
                          </div>
                        </div>
                      );
                    })()}
                    {(() => {
                      const isMinor = !!selectedMember.isMinor;
                      const turns18 = selectedMember.turns18Date || '';
                      const today = new Date().toLocaleDateString('en-CA');
                      return (
                        <div className={`mb-4 rounded-2xl border-2 p-4 ${isMinor ? 'bg-red-50 border-red-300' : 'bg-slate-50 border-slate-200'}`}>
                          <div className="flex items-center gap-3">
                            <input type="checkbox" checked={isMinor} disabled={savingOnboarding} onChange={(e) => { const nowMinor = e.target.checked; const updates = { 'Is Minor': nowMinor }; if (!nowMinor) updates['Turns 18 Date'] = null; saveOnboardingField(selectedMember, updates); }} className="w-4 h-4 rounded border-slate-300 shrink-0 cursor-pointer" />
                            <span className={`text-xs font-black uppercase tracking-widest ${!isMinor ? 'text-slate-500' : (selectedMember.mayAttendAlone ? 'text-amber-700' : 'text-red-700')}`}>{!isMinor ? 'Under age 18' : (selectedMember.mayAttendAlone ? 'MINOR — May attend without a parent' : '⚠ MINOR — Parent must be present')}</span>
                          </div>
                          {isMinor && (
                            <div className="mt-3">
                              <label className="flex items-center gap-3 cursor-pointer bg-white border-2 rounded-xl px-3 py-2 mb-3 " style={{ borderColor: selectedMember.mayAttendAlone ? '#f59e0b' : '#fecaca' }}><input type="checkbox" checked={!!selectedMember.mayAttendAlone} disabled={savingOnboarding} onChange={(e) => saveOnboardingField(selectedMember, { 'May Attend Alone': e.target.checked })} className="w-4 h-4 rounded border-slate-300 shrink-0 cursor-pointer" /><span className="text-[11px] font-black uppercase tracking-widest text-slate-600">May attend without a parent present</span></label>
                              <div className="flex items-center gap-3"><label className="text-[10px] font-black uppercase tracking-widest text-red-700 shrink-0">Turns 18:</label>
                              <input type="text" inputMode="numeric" placeholder="MM/DD/YYYY" title="Type the date as MM/DD/YYYY" key={selectedMember.airtableId + '_turns18'} defaultValue={formatMDY(turns18)} disabled={savingOnboarding} onBlur={(e) => { const v = e.target.value.trim(); if (!v) { if (turns18) saveOnboardingField(selectedMember, { 'Turns 18 Date': null }); return; } const iso = parseMDY(v); if (iso) { if (iso !== turns18) saveOnboardingField(selectedMember, { 'Turns 18 Date': iso }); } else { alert('Please type the date as MM/DD/YYYY, for example 06/01/2027.'); e.target.value = formatMDY(turns18); } }} className="text-xs font-bold p-2 rounded-md border border-red-200 bg-white text-slate-700 focus:border-red-500 outline-none" />
                              </div>
                              {turns18 && turns18 > today && (<span className="text-[10px] font-bold text-red-600">({Math.ceil((new Date(turns18 + 'T00:00:00') - new Date()) / (1000 * 60 * 60 * 24))} days)</span>)}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                    <button onClick={async () => { await processCheckIn(selectedMember.id, "Director Override (Cooldown Bypass)", true); setSelectedMember(null); }} className="w-full bg-[#001f3f] text-white py-4 rounded-xl font-bold shadow-xl shadow-blue-900/20 active:scale-95 transition-all text-sm flex items-center justify-center gap-2"><CheckCircle size={18} /> Force Manual Check-In</button>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Member Tools</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <button onClick={() => { const goingToEdit = !editMode; setEditMode(goingToEdit); if (goingToEdit) { setTimeout(() => { const el = document.getElementById('ed_fname'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80); } }} className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><FileText size={20} /> Edit Member</button>
                    {selectedMember.type.includes('FAMILY') && (<button onClick={async () => { let famRecordId = selectedMember.familyGroupId; if (!famRecordId) { if (!window.confirm('This member has no family group yet. Create one now and make ' + selectedMember.firstName + ' the primary?')) return; try { const rate = parseFloat(String(selectedMember.monthlyRate).replace(/[^0-9.]/g, '')) || 0; const cfg = await logFetch('/api/create-family-group', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, familyName: selectedMember.familyName || (selectedMember.lastName + ' Family'), plan: selectedMember.type, monthlyRate: rate }) }); const cfgData = await cfg.json(); if (!cfgData.success) { alert('Could not create family group: ' + (cfgData.error || 'unknown error')); return; } famRecordId = cfgData.familyRecordId; const newFamName = cfgData.familyName; setMembers(prev => prev.map(m => m.airtableId === selectedMember.airtableId ? Object.assign({}, m, { familyGroupId: famRecordId, familyName: newFamName }) : m)); } catch (e) { alert('Error creating family group: ' + e.message); return; } } setFamilyFlow({ familyRecordId: famRecordId, familyName: selectedMember.familyName || `${selectedMember.lastName} Family`, lastName: selectedMember.lastName, plan: selectedMember.type, center: selectedMember.center, email: selectedMember.email, phone: selectedMember.phone, corporateSponsor: selectedMember.sponsorName, addedMembers: [] }); setShowAddModal(true); setSelectedMember(null); }} className="bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><Users size={20} /> Add to Family</button>)}{selectedMember.type.includes('FAMILY') && (<button onClick={() => openAddExisting(selectedMember)} className="bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><Users size={20} /> Add Existing Member</button>)}{(selectedMember.familyName || selectedMember.familyGroupId) && !isFamilyPrimary(selectedMember) && (<button onClick={async () => { const fam0 = members.filter(m => (selectedMember.familyGroupId && m.familyGroupId === selectedMember.familyGroupId) || (selectedMember.familyName && m.familyName && m.familyName === selectedMember.familyName)); const oldPrimary = fam0.find(m => m.airtableId !== selectedMember.airtableId && (parseFloat(String(m.monthlyRate).replace(/[^0-9.]/g, '')) || 0) > 0); const rate = oldPrimary ? (parseFloat(String(oldPrimary.monthlyRate).replace(/[^0-9.]/g, '')) || 0) : getBaseRate(selectedMember.type, 'Month-to-Month'); const billing = (oldPrimary && oldPrimary.billingMethod) ? oldPrimary.billingMethod : 'Month-to-Month'; if (!window.confirm('Make ' + selectedMember.firstName + ' ' + selectedMember.lastName + ' the person who pays for this family?\n\nThey will be charged the monthly rate. Everyone else in the family becomes $0 — covered under them.')) return; try { const newRate = await setFamilyPrimary(selectedMember); setSelectedMember(Object.assign({}, selectedMember, { familyPrimary: true, monthlyRate: newRate })); showToast(selectedMember.firstName + ' now pays for the family. Everyone else is $0.', 'success', 5000); } catch (e) { alert('Could not update: ' + e.message); }}} className="bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><ShieldCheck size={20} /> Make This Person the Payer</button>)}
                    {(selectedMember.familyName || selectedMember.familyGroupId) && (<button onClick={async () => { var planMap = { 'FAMILY': 'SINGLE', 'SENIOR FAMILY': 'SENIOR', 'CORPORATE FAMILY': 'CORPORATE', 'MILITARY FAMILY': 'MILITARY', 'HD6 FAMILY': 'HD6', 'LIFETIME FAMILY': 'LIFETIME' }; var newPlan = planMap[selectedMember.type] || selectedMember.type; var newRate = getBaseRate(newPlan, selectedMember.billingMethod || 'Month-to-Month'); if (!window.confirm('Remove ' + selectedMember.firstName + ' ' + selectedMember.lastName + ' from their family group?\n\nPlan will change: ' + selectedMember.type + ' \u2192 ' + newPlan + '\nMonthly rate will become: $' + newRate)) return; try { var res = await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, familyGroup: null, plan: newPlan, monthlyRate: newRate }) }); if (res.ok) { var updated = Object.assign({}, selectedMember, { familyName: '', familyGroupId: '', type: newPlan, monthlyRate: newRate }); setSelectedMember(updated); setMembers(function(prev) { return prev.map(function(m) { return m.airtableId === selectedMember.airtableId ? updated : m; }); }); showToast(selectedMember.firstName + ' removed from family group. Plan set to ' + newPlan + '.', 'success', 5000); } else { alert('Could not remove from family group.'); } } catch (err) { alert('Network error: ' + err.message); } }} className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><X size={20} /> Remove from Family</button>)}
                    <button onClick={() => { setProratePayment(false); setCheckNumber(''); setCustomPayAmount(''); setPaymentModal(selectedMember); }} className="bg-green-50 text-green-600 hover:bg-green-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><CreditCard size={20} /> Log Payment</button><button onClick={async () => {
                      const howMany = window.prompt('How many day passes is ' + selectedMember.firstName + ' buying?', '1');
                      if (howMany === null) return;
                      const qty = parseInt(howMany);
                      if (!qty || qty < 1) { alert('Enter a number of passes.'); return; }
                      const each = window.prompt('Price per pass?', '5');
                      if (each === null) return;
                      const per = parseFloat(each);
                      if (isNaN(per) || per < 0) { alert('Enter a price.'); return; }
                      const total = qty * per;
                      const tender = window.prompt('How did they pay?\n\nCash, Check, Card, or ACH.', 'Cash');
                      if (tender === null) return;
                      if (!tender.trim()) { alert('Enter how they paid.'); return; }
                      const left = (selectedMember.passesRemaining || 0) + qty;
                      try {
                        const dpRes = await logFetch('/api/log-day-pass', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, amount: total, method: tender.trim(), quantity: qty, pricePer: per, passesRemaining: left, paymentCenter: (viewingCenter === 'harper' ? 'Harper Wellness Center' : viewingCenter === 'anthony' ? 'Anthony Wellness Center' : (selectedMember.center || '')) }) });
                        const dpJson = await dpRes.json();
                        if (!dpJson.success) { alert('Could not add passes: ' + (dpJson.error || 'unknown error')); return; }
                        let finalLeft = left;
                        const saleCenter = viewingCenter === 'harper' ? 'Harper Wellness Center' : viewingCenter === 'anthony' ? 'Anthony Wellness Center' : (selectedMember.center || '');
                        const here = window.confirm('Passes added. Is ' + selectedMember.firstName + ' working out right now?\n\nOK checks them in and uses one pass. Cancel leaves all ' + left + ' on the card.');
                        if (here) {
                          const recent = visits.find(v => v.name === (selectedMember.firstName + ' ' + selectedMember.lastName) && (new Date() - new Date(v.time)) < 2 * 60 * 60 * 1000);
                          let proceed = true;
                          if (recent) {
                            proceed = window.confirm(selectedMember.firstName + ' was already checked in at ' + new Date(recent.time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) + ', within the last 2 hours.\n\nCheck in again anyway and use another pass?');
                          }
                          if (proceed) {
                            const visitISO = new Date().toISOString();
                            finalLeft = left - 1;
                            await logFetch('/api/visits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, center: saleCenter, time: visitISO, method: 'Staff Scan/Entry' }) });
                            await logFetch('/api/log-day-pass', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, amount: 0, method: 'Cash', quantity: 0, pricePer: 0, passesRemaining: finalLeft, paymentCenter: saleCenter, visitOnly: true }) });
                            setVisits(prev => [{ name: selectedMember.firstName + ' ' + selectedMember.lastName, center: saleCenter, time: visitISO, type: 'DAY PASS', method: 'Staff Scan/Entry' }, ...prev]);
                          }
                        }
                        setMembers(prev => prev.map(m => m.airtableId === selectedMember.airtableId ? Object.assign({}, m, { passesRemaining: finalLeft }) : m));
                        setSelectedMember(Object.assign({}, selectedMember, { passesRemaining: finalLeft }));
                        showToast(qty + ' day pass' + (qty === 1 ? '' : 'es') + ' added' + (finalLeft !== left ? ', one used now' : '') + ' - ' + finalLeft + ' left. Renewal date unchanged.', 'success', 5000);
                      } catch (e) { alert('Could not add passes: ' + e.message); }
                    }} className="bg-white border border-slate-200 text-[#001f3f] px-6 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 ml-2">Sell Day Pass{selectedMember.passesRemaining ? ' (' + selectedMember.passesRemaining + ' left)' : ''}</button>
                    <button onClick={() => { const isHarper = selectedMember.center && selectedMember.center.toLowerCase().includes('harper'); const centerName = isHarper ? 'Harper Wellness Center' : 'Anthony Wellness Center'; const centerAddr = isHarper ? '615 W 12th St, Harper, KS 67058' : '309 W Main St, Anthony, KS 67003'; const centerPhone = isHarper ? '(620) 896-1202' : '(620) 842-5190'; const centerHours = isHarper ? 'M-F 8am-12pm &amp; 5pm-8pm, Sat 9am-noon' : 'M-F 7am-8pm, Sat 8am-1pm'; const directorName = isHarper ? 'Patrick Johnson' : 'Deanna Smithhisler'; const addressBlock = selectedMember.address ? `${selectedMember.address}<br/>${selectedMember.city}, ${selectedMember.state} ${selectedMember.zip}` : 'Address not on file'; const w = window.open('', '_blank'); w.document.write(`<!DOCTYPE html><html><head><title>Payment Reminder - ${selectedMember.firstName} ${selectedMember.lastName}</title><style>@media print{body{margin:0}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0}.page{max-width:680px;margin:0 auto}.hdr{background:#003d6b;padding:20px 44px;display:flex;justify-content:space-between;align-items:center}.hdr-left{display:flex;align-items:center;gap:16px}.hdr-logo{height:36px;opacity:.95}.hdr-name{font-size:18px;font-weight:700;color:#fff}.hdr-sub{font-size:10px;color:#8bb8d9;letter-spacing:1px;margin-top:2px}.accent{height:3px;background:linear-gradient(to right,#dba51f,#dd6d22)}.body{padding:32px 44px}.top-row{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px}.addr{font-size:14px;line-height:1.6}.date{font-size:12px;color:#94a3b8}.greeting{font-size:13px;margin-bottom:10px}.intro{font-size:13px;color:#475569;line-height:1.8;margin-bottom:20px}.box{border:1.5px solid #003d6b;border-radius:6px;overflow:hidden;margin-bottom:20px}.box-hdr{background:#003d6b;padding:8px 16px;font-size:10px;font-weight:700;color:#fff;letter-spacing:1.5px}.box-body{padding:2px 16px}.row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #e2e8f0}.row:last-child{border-bottom:none}.lbl{font-size:12px;color:#64748b}.val{font-size:12px;font-weight:700;color:#003d6b}.val-due{font-size:12px;font-weight:700;color:#dd6d22}.opts{font-size:12px;color:#475569;line-height:2;margin-bottom:20px;padding-left:10px;border-left:3px solid #dba51f}.opt{padding-left:10px}.opt-b{color:#003d6b;font-weight:700}.disc{font-size:12px;color:#94a3b8;margin-bottom:24px}.sign{font-size:13px;margin-bottom:2px}.sign-name{font-size:13px;font-weight:700;color:#003d6b}.sign-title{font-size:11px;color:#94a3b8}.ftr{border-top:2px solid #003d6b;padding:10px 44px;display:flex;justify-content:space-between;align-items:center;margin-top:24px}.ftr-l{font-size:10px;color:#94a3b8}.ftr-r{font-size:10px;color:#1080ad}</style></head><body><div class="page"><div class="hdr"><div class="hdr-left"><img src="https://pattersonhc.org/sites/default/files/wellness_white.png" class="hdr-logo" /><div><div class="hdr-name">${centerName}</div><div class="hdr-sub">${centerAddr} | ${centerPhone}</div></div></div></div><div class="accent"></div><div class="body"><div class="top-row"><div class="addr"><strong>${selectedMember.firstName} ${selectedMember.lastName}</strong><br/>${addressBlock}</div><div class="date">${new Date().toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'})}</div></div><div class="greeting">Dear ${selectedMember.firstName},</div><div class="intro">Your wellness center membership payment is coming due. Please review the details below and make your payment at your earliest convenience.</div><div class="box"><div class="box-hdr">ACCOUNT DETAILS</div><div class="box-body"><div class="row"><span class="lbl">Member ID</span><span class="val">${selectedMember.id}</span></div><div class="row"><span class="lbl">Membership</span><span class="val">${selectedMember.type}</span></div><div class="row"><span class="lbl">Amount Due</span><span class="val-due">$${selectedMember.monthlyRate || 'See front desk'}</span></div><div class="row"><span class="lbl">Due Date</span><span class="val-due">${selectedMember.nextPayment ? new Date(selectedMember.nextPayment + 'T00:00:00').toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric'}) : 'See front desk'}</span></div></div></div><div class="opts"><div class="opt"><span class="opt-b">In person</span> — Front desk: ${centerHours}</div><div class="opt"><span class="opt-b">By phone</span> — ${centerPhone}</div><div class="opt"><span class="opt-b">By mail</span> — ${centerAddr}</div></div><div class="disc">If you have already made your payment, please disregard this notice.</div><div class="sign">Sincerely,</div><div class="sign-name">${directorName}</div><div class="sign-title">Director, ${centerName}</div></div><div class="ftr"><span class="ftr-l">${centerName} | Harper County, KS</span><span class="ftr-r">pattersonhc.org/wellness-centers</span></div></div></body></html>`); 
                      w.document.close(); 
                      setTimeout(() => w.print(), 500); 
                    }} className="bg-slate-50 text-slate-600 hover:bg-slate-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><Printer size={20} /> Payment Letter</button>
                     <button onClick={() => { const rate = parseFloat(String(selectedMember.monthlyRate).replace(/[^0-9.]/g, '')) || 0; printReceipt(selectedMember, selectedMember.paymentMethod || 'See records', rate.toFixed(2), false, selectedMember.nextPayment); }} className="bg-[#16a34a]/10 text-[#16a34a] hover:bg-[#16a34a] hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><CreditCard size={20} /> Print Receipt</button>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Communication & Cards</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                     <button onClick={() => setLetterLang(letterLang === 'es' ? 'en' : 'es')} className="col-span-2 md:col-span-3 bg-slate-100 text-slate-700 hover:bg-slate-200 py-2 rounded-xl font-bold shadow-sm transition-all flex items-center justify-center gap-2 text-xs">&#127760; Letter language: {letterLang === 'es' ? 'Español' : 'English'} &mdash; tap to switch</button>
                     <button onClick={() => { 
  const isHarper = selectedMember.center && selectedMember.center.toLowerCase().includes('harper'); 
  const centerName = isHarper ? 'Harper Wellness Center' : 'Anthony Wellness Center'; 
  const centerAddr = isHarper ? '615 W 12th St, Harper, KS 67058' : '309 W Main St, Anthony, KS 67003'; 
  const centerPhone = isHarper ? '(620) 896-1202' : '(620) 842-5190'; 
  const centerHours = isHarper ? 'M-F 8am-12pm &amp; 5pm-8pm, Sat 9am-noon' : 'M-F 7am-8pm, Sat 8am-1pm'; 
  const directorName = isHarper ? 'Patrick Johnson' : 'Deanna Smithhisler'; 
  const addressBlock = selectedMember.address ? `${selectedMember.firstName} ${selectedMember.lastName}<br/>${selectedMember.address}<br/>${selectedMember.city}, ${selectedMember.state} ${selectedMember.zip}` : `${selectedMember.firstName} ${selectedMember.lastName}`; 
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(selectedMember.id)}&color=003d6b&bgcolor=ffffff`; 
  const w = window.open('', '_blank'); 
  
  let letterHtml = `<!DOCTYPE html><html><head><title>New Check-In System - ${selectedMember.firstName} ${selectedMember.lastName}</title><style>@page{size:letter portrait;margin:0.4in 0.6in}@media print{html,body{height:auto}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.page{page-break-inside:avoid;break-inside:avoid}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0;padding:0}.page{max-width:7.5in;margin:0 auto;overflow:hidden}.hdr{background:#003d6b;padding:10px 24px;display:flex;align-items:center;gap:12px}.hdr-logo{height:24px;opacity:.95}.hdr-name{font-size:14px;font-weight:700;color:#fff}.hdr-sub{font-size:8px;color:#8bb8d9;letter-spacing:1px;margin-top:1px}.accent{height:3px;background:linear-gradient(to right,#dba51f,#dd6d22)}.window-addr{margin-top:0.9in;margin-left:0.5in;font-size:12px;line-height:1.5;color:#1e293b;font-weight:600;min-height:0.85in}.body{padding-top:0}.date{font-size:9px;color:#94a3b8;text-align:right;margin-bottom:6px}.greeting{font-size:12px;margin-bottom:6px;font-weight:700;color:#003d6b}.intro{font-size:10.5px;color:#475569;line-height:1.4;margin-bottom:8px}.section-title{font-size:9px;font-weight:900;color:#003d6b;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:4px;padding-bottom:2px;border-bottom:2px solid #dba51f;margin-top:10px}.cred-section{display:flex;align-items:center;gap:24px;justify-content:center;margin:6px 0;padding:8px 16px;background:#f8fafc;border-radius:6px;border:1px solid #e2e8f0}.how-to{font-size:10px;color:#475569;line-height:1.4;margin:6px 0;padding:8px 12px;background:#eff6ff;border-radius:5px;border:1px solid #bfdbfe}.how-to strong{color:#003d6b}.portal-box{margin:8px 0;padding:10px;background:#f0fdf4;border-radius:6px;border:1.5px solid #bbf7d0;text-align:center}.box{border:1.5px solid #003d6b;border-radius:5px;overflow:hidden;margin-bottom:8px}.box-hdr{background:#003d6b;padding:4px 12px;font-size:8px;font-weight:700;color:#fff;letter-spacing:1.5px}.box-body{padding:0 12px}.row{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0}.row:last-child{border-bottom:none}.lbl{font-size:10px;color:#64748b}.val{font-size:10px;font-weight:700;color:#003d6b}.sign{font-size:10px;margin-bottom:1px;margin-top:10px}.sign-name{font-size:10px;font-weight:700;color:#003d6b}.sign-title{font-size:9px;color:#94a3b8}</style></head><body><div class="page"><div class="hdr"><img src="https://pattersonhc.org/sites/default/files/wellness_white.png" class="hdr-logo" /><div><div class="hdr-name">${centerName}</div><div class="hdr-sub">${centerAddr} | ${centerPhone}</div></div></div><div class="accent"></div><div class="window-addr">${addressBlock}</div><div class="body"><div class="date">${new Date().toLocaleDateString(letterLang === 'es' ? 'es-US' : 'en-US', {month:'long',day:'numeric',year:'numeric'})}</div><div class="greeting">Dear ${selectedMember.firstName},</div><div class="intro">We are excited to announce a new digital check-in system at ${centerName}! You can now check in quickly at the front desk kiosk using your personal QR code or your name and PIN. You can also view your membership details online through our new Member Portal.</div><div class="section-title">Your Check-In Credentials</div><div class="cred-section"><div style="text-align:center"><p style="font-size:8px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:2px;margin:0 0 4px 0">Your QR Badge</p><img src="${qrUrl}" width="95" height="95" /><p style="font-size:8px;color:#64748b;margin:3px 0 0 0">Hold up to the kiosk camera</p></div><div style="text-align:center;padding-left:20px;border-left:1px solid #e2e8f0"><p style="font-size:8px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;margin:0">Your 4-Digit PIN</p><p style="font-size:24px;font-weight:900;letter-spacing:0.3em;color:#003d6b;margin:2px 0">${selectedMember.password}</p><p style="font-size:8px;color:#94a3b8;margin:0">Use when checking in by name</p><p style="font-size:8px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;margin:8px 0 0 0">Member ID</p><p style="font-size:14px;font-weight:900;color:#003d6b;font-family:monospace;margin:2px 0 0 0">${selectedMember.id}</p></div></div><div class="how-to"><strong>How to Check In at the Kiosk:</strong><br/>1. <strong>Scan</strong> &mdash; Hold this letter (or your phone) up to the kiosk camera to scan the QR code<br/>2. <strong>Search</strong> &mdash; Or type your name, select yourself, and enter your 4-digit PIN<br/>3. A green &ldquo;Welcome&rdquo; message confirms you are checked in!</div><div class="section-title">Your Online Member Portal</div><div class="intro">View your membership status, visit history, and QR code online anytime. No app download required &mdash; just visit the link below from any phone, tablet, or computer.</div><div class="portal-box"><p style="font-size:8px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:2px;margin:0 0 4px 0">Member Portal</p><p style="font-size:14px;font-weight:900;color:#16a34a;margin:0">wellness-kiosk-7k6p.vercel.app</p><p style="font-size:9px;color:#64748b;margin:4px 0 0 0">Tap &ldquo;Member Portal&rdquo; &bull; Search your name &bull; Enter your 4-digit PIN</p></div><div class="box"><div class="box-hdr">YOUR MEMBERSHIP SUMMARY</div><div class="box-body"><div class="row"><span class="lbl">Member ID</span><span class="val">${selectedMember.id}</span></div><div class="row"><span class="lbl">Membership Type</span><span class="val">${selectedMember.type}</span></div><div class="row"><span class="lbl">Home Center</span><span class="val">${selectedMember.center}</span></div><div class="row"><span class="lbl">Hours</span><span class="val">${centerHours.replace(/&amp;/g, '&')}</span></div></div></div><div style="font-size:9.5px;color:#64748b;line-height:1.4;margin-top:10px">Please keep this letter for your records. Your PIN is private &mdash; do not share it with others. If you have any questions about the new system, please ask the front desk staff and we will be happy to help!</div><div class="sign">We look forward to seeing you!</div><div class="sign-name">${directorName}</div><div class="sign-title">Director, ${centerName}</div></div></div></body></html>`; if (letterLang === 'es') { [["New Check-In System","Nuevo Sistema de Registro"],["We are excited to announce a new digital check-in system at ","¡Nos complace anunciar un nuevo sistema digital de registro en "],["! You can now check in quickly at the front desk kiosk using your personal QR code or your name and PIN. You can also view your membership details online through our new Member Portal.","! Ahora puede registrarse rápidamente en el quiosco de recepción usando su código QR personal o su nombre y PIN. También puede ver los detalles de su membresía en línea a través de nuestro nuevo Portal del Miembro."],["Your Check-In Credentials","Sus Credenciales de Registro"],["Your QR Badge","Su Código QR"],["Hold up to the kiosk camera","Muéstrelo a la cámara del quiosco"],["Your 4-Digit PIN","Su PIN de 4 Dígitos"],["Use when checking in by name","Úselo al registrarse por nombre"],["How to Check In at the Kiosk:","Cómo Registrarse en el Quiosco:"],["<strong>Scan</strong> &mdash; Hold this letter (or your phone) up to the kiosk camera to scan the QR code","<strong>Escanear</strong> &mdash; Muestre esta carta (o su teléfono) a la cámara del quiosco para escanear el código QR"],["<strong>Search</strong> &mdash; Or type your name, select yourself, and enter your 4-digit PIN","<strong>Buscar</strong> &mdash; O escriba su nombre, selecciónese y escriba su PIN de 4 dígitos"],["A green &ldquo;Welcome&rdquo; message confirms you are checked in!","¡Un mensaje verde de &laquo;Bienvenido&raquo; confirma que se ha registrado!"],["Your Online Member Portal","Su Portal del Miembro en Línea"],["View your membership status, visit history, and QR code online anytime. No app download required &mdash; just visit the link below from any phone, tablet, or computer.","Vea el estado de su membresía, su historial de visitas y su código QR en línea en cualquier momento. No necesita descargar ninguna aplicación &mdash; solo visite el enlace de abajo desde cualquier teléfono, tableta o computadora."],["Tap &ldquo;Member Portal&rdquo; &bull; Search your name &bull; Enter your 4-digit PIN","Toque &laquo;Portal del Miembro&raquo; &bull; Busque su nombre &bull; Escriba su PIN de 4 dígitos"],["Member Portal","Portal del Miembro"],["YOUR MEMBERSHIP SUMMARY","RESUMEN DE SU MEMBRESÍA"],[">Member ID<",">Número de Miembro<"],[">Membership Type<",">Tipo de Membresía<"],[">Home Center<",">Centro Principal<"],[">Hours<",">Horario<"],["Please keep this letter for your records. Your PIN is private &mdash; do not share it with others. If you have any questions about the new system, please ask the front desk staff and we will be happy to help!","Conserve esta carta para sus registros. Su PIN es privado &mdash; no lo comparta con otras personas. Si tiene alguna pregunta sobre el nuevo sistema, pregunte al personal de recepción y con gusto le ayudaremos."],["We look forward to seeing you!","¡Esperamos verle pronto!"],["Director, ","Director/a, "],["Dear ","Estimado/a "]].forEach(function(p){ letterHtml = letterHtml.split(p[0]).join(p[1]); }); } w.document.write(letterHtml); 
  
  w.document.close(); 
  setTimeout(() => w.print(), 500); 
}} className="bg-[#003d6b]/10 text-[#003d6b] hover:bg-[#003d6b] hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><FileText size={20} /> Launch Letter</button>
                   <button onClick={() => { const isHarper = selectedMember.center && selectedMember.center.toLowerCase().includes('harper'); const centerName = isHarper ? 'Harper Wellness Center' : 'Anthony Wellness Center'; const centerAddr = isHarper ? '615 W 12th St, Harper, KS 67058' : '309 W Main St, Anthony, KS 67003'; const centerPhone = isHarper ? '(620) 896-1202' : '(620) 842-5190'; const centerHours = isHarper ? 'M-F 8am-12pm &amp; 5pm-8pm, Sat 9am-noon' : 'M-F 7am-8pm, Sat 8am-1pm'; const directorName = isHarper ? 'Patrick Johnson' : 'Deanna Smithhisler'; const addressBlock = selectedMember.address ? `${selectedMember.address}<br/>${selectedMember.city}, ${selectedMember.state} ${selectedMember.zip}` : 'Address not on file'; const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(selectedMember.id)}&color=003d6b&bgcolor=ffffff`; const w = window.open('', '_blank'); let letterHtml = `<!DOCTYPE html><html><head><title>Welcome - ${selectedMember.firstName} ${selectedMember.lastName}</title><style>@page{size:letter portrait;margin:0.4in 0.5in}@media print{html,body{height:auto;margin:0}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.page{page-break-inside:avoid;break-inside:avoid}}body{font-family:Arial,sans-serif;color:#1e293b;margin:0}.page{max-width:680px;margin:0 auto;overflow:hidden}.hdr{background:#003d6b;padding:14px 32px;display:flex;justify-content:space-between;align-items:center}.hdr-left{display:flex;align-items:center;gap:14px}.hdr-logo{height:30px;opacity:.95}.hdr-name{font-size:16px;font-weight:700;color:#fff}.hdr-sub{font-size:9px;color:#8bb8d9;letter-spacing:1px;margin-top:2px}.accent{height:3px;background:linear-gradient(to right,#dba51f,#dd6d22)}.body{padding:20px 32px}.top-row{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px}.addr{font-size:13px;line-height:1.5}.date{font-size:11px;color:#94a3b8}.greeting{font-size:14px;margin-bottom:8px;font-weight:700;color:#003d6b}.intro{font-size:12px;color:#475569;line-height:1.7;margin-bottom:14px}.box{border:1.5px solid #003d6b;border-radius:6px;overflow:hidden;margin-bottom:14px}.box-hdr{background:#003d6b;padding:6px 14px;font-size:9px;font-weight:700;color:#fff;letter-spacing:1.5px}.box-body{padding:0 14px}.row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e2e8f0}.row:last-child{border-bottom:none}.lbl{font-size:11px;color:#64748b}.val{font-size:11px;font-weight:700;color:#003d6b}.qr-section{text-align:center;margin:14px 0;padding:14px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;display:flex;align-items:center;gap:24px;justify-content:center}.qr-left{text-align:center}.qr-right{text-align:center;padding-left:24px;border-left:1px solid #e2e8f0}.pin-display{font-size:32px;font-weight:900;letter-spacing:0.3em;color:#003d6b;margin:6px 0}.pin-label{font-size:9px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px}.how-to{font-size:11px;color:#475569;line-height:1.7;margin:12px 0;padding:10px 14px;background:#eff6ff;border-radius:6px;border:1px solid #bfdbfe}.how-to strong{color:#003d6b}.sign{font-size:12px;margin-bottom:2px;margin-top:14px}.sign-name{font-size:12px;font-weight:700;color:#003d6b}.sign-title{font-size:10px;color:#94a3b8}.ftr{border-top:2px solid #003d6b;padding:8px 32px;display:flex;justify-content:space-between;align-items:center;margin-top:14px}.ftr-l{font-size:9px;color:#94a3b8}.ftr-r{font-size:9px;color:#1080ad}</style></head><body><div class="page"><div class="hdr"><div class="hdr-left"><img src="https://pattersonhc.org/sites/default/files/wellness_white.png" class="hdr-logo" /><div><div class="hdr-name">${centerName}</div><div class="hdr-sub">${centerAddr} | ${centerPhone}</div></div></div></div><div class="accent"></div><div class="body"><div class="top-row"><div class="addr"><strong>${selectedMember.firstName} ${selectedMember.lastName}</strong><br/>${addressBlock}</div><div class="date">${new Date().toLocaleDateString(letterLang === 'es' ? 'es-US' : 'en-US', {month:'long',day:'numeric',year:'numeric'})}</div></div><div class="greeting">Welcome to ${centerName}!</div><div class="intro">We are excited to have you as a member! This letter contains your personal check-in credentials. Please keep this information for your records.</div><div class="box"><div class="box-hdr">YOUR MEMBERSHIP DETAILS</div><div class="box-body"><div class="row"><span class="lbl">Member ID</span><span class="val">${selectedMember.id}</span></div><div class="row"><span class="lbl">Membership Type</span><span class="val">${selectedMember.type}</span></div><div class="row"><span class="lbl">Home Center</span><span class="val">${selectedMember.center}</span></div><div class="row"><span class="lbl">Hours</span><span class="val">${centerHours.replace(/&amp;/g, '&')}</span></div></div></div><div class="qr-section"><div class="qr-left"><p style="font-size:9px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px">Your QR Badge</p><img src="${qrUrl}" width="130" height="130" /><p style="font-size:10px;color:#64748b;margin-top:6px">Scan at the kiosk</p></div><div class="qr-right"><p class="pin-label">Your 4-Digit PIN</p><p class="pin-display">${selectedMember.password}</p><p style="font-size:10px;color:#94a3b8">Enter at the kiosk when<br/>checking in by name</p></div></div><div class="how-to"><strong>How to Check In at the Front Desk Kiosk:</strong><br/>1. <strong>Option A:</strong> Hold this QR code up to the kiosk camera<br/>2. <strong>Option B:</strong> Type your name, select yourself, and enter your 4-digit PIN<br/>3. A green "Welcome" message confirms you're checked in!</div><div class="sign">Welcome aboard!</div><div class="sign-name">${directorName}</div><div class="sign-title">Director, ${centerName}</div></div><div class="ftr"><span class="ftr-l">${centerName} | Harper County, KS</span><span class="ftr-r">pattersonhc.org/wellness-centers</span></div></div></body></html>`; if (letterLang === 'es') { [["Welcome - ","Bienvenido/a - "],["Welcome to ","¡Bienvenido/a a "],["We are excited to have you as a member! This letter contains your personal check-in credentials. Please keep this information for your records.","¡Nos alegra tenerle como miembro! Esta carta contiene sus credenciales personales de registro. Conserve esta información para sus registros."],["YOUR MEMBERSHIP DETAILS","DETALLES DE SU MEMBRESÍA"],["Your QR Badge","Su Código QR"],["Scan at the kiosk","Escanéelo en el quiosco"],["Your 4-Digit PIN","Su PIN de 4 Dígitos"],["Enter at the kiosk when<br/>checking in by name","Introdúzcalo en el quiosco al<br/>registrarse por nombre"],["How to Check In at the Front Desk Kiosk:","Cómo Registrarse en el Quiosco de Recepción:"],["<strong>Option A:</strong> Hold this QR code up to the kiosk camera","<strong>Opción A:</strong> Muestre este código QR a la cámara del quiosco"],["<strong>Option B:</strong> Type your name, select yourself, and enter your 4-digit PIN","<strong>Opción B:</strong> Escriba su nombre, selecciónese y escriba su PIN de 4 dígitos"],["A green \"Welcome\" message confirms you're checked in!","¡Un mensaje verde de &laquo;Bienvenido&raquo; confirma que se ha registrado!"],["Welcome aboard!","¡Bienvenido/a a bordo!"],[">Member ID<",">Número de Miembro<"],[">Membership Type<",">Tipo de Membresía<"],[">Home Center<",">Centro Principal<"],[">Hours<",">Horario<"],["Director, ","Director/a, "],["Harper County, KS","Condado de Harper, KS"]].forEach(function(p){ letterHtml = letterHtml.split(p[0]).join(p[1]); }); } w.document.write(letterHtml); w.document.close(); setTimeout(() => w.print(), 500); }} className="bg-[#16a34a]/10 text-[#16a34a] hover:bg-[#16a34a] hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><Mail size={20} /> Welcome Letter</button>
                    
                   <button onClick={() => {
                      const m = selectedMember;
                      const isHarper = m.center && m.center.toLowerCase().includes('harper');
                      const bgGradient = isHarper ? 'linear-gradient(135deg, #f59e0b, #dd6d22)' : 'linear-gradient(135deg, #1080ad, #003d6b)';
                      const qrColor = isHarper ? 'dd6d22' : '003d6b';
                      const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(m.id) + '&color=' + qrColor + '&bgcolor=ffffff';
                      const printChoice = window.confirm('OK = Front only (for printing on pre-printed back)\nCancel = Both sides');
                      const frontPage = '<div class="card-page front"><div class="qr-section"><div class="qr-box"><img class="qr-img" src="' + qrUrl + '" /></div><div class="qr-label">Scan to Enter</div></div><div class="info-section"><div class="center-name">' + (isHarper ? 'Harper' : 'Anthony') + '</div><div class="center-sub">Wellness Center</div><div class="member-id">ID: ' + m.id + '</div></div></div>';
                      const backPage = '<div class="card-page back"><div class="back-header">If Found, Please Return</div><div class="addresses"><div class="back-address"><strong>Anthony Wellness</strong>309 W Main St<br/>Anthony, KS 67003<br/>(620) 842-5190</div><div class="back-address"><strong>Harper Wellness</strong>615 W 12th St<br/>Harper, KS 67058<br/>(620) 896-1202</div></div><div class="back-footer">This card is the property of Patterson Health Center. It is non-transferable and intended for the exclusive use of the member named on the reverse side. If found, please return to one of the addresses above. Thank you!</div></div>';
                      const pages = printChoice ? frontPage : frontPage + backPage;
                      const html = '<!DOCTYPE html><html><head><title>VIP Access Card - ' + m.firstName + ' ' + m.lastName + '</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;700;900&display=swap" rel="stylesheet"><style>@page{size:3.375in 2.125in;margin:0}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.card-page{page-break-after:always}}body{font-family:Montserrat,Arial,sans-serif;margin:0;padding:0;background:#fff}.card-page{width:3.375in;height:2.125in;display:flex;flex-direction:row;overflow:hidden;box-sizing:border-box;position:relative}.card-page.front{background:' + bgGradient + ';color:#fff}.qr-section{width:1.4in;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.15in;box-sizing:border-box}.qr-box{background:#fff;padding:0.08in;border-radius:0.08in;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.3)}.qr-img{width:1in;height:1in;display:block}.qr-label{font-size:7px;font-weight:700;color:rgba(255,255,255,0.85);text-transform:uppercase;letter-spacing:1.5px;margin-top:0.08in}.info-section{flex:1;padding:0 0.15in 0 0.1in;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;z-index:10}.center-name{font-size:22px;font-weight:900;text-transform:uppercase;margin-bottom:0;line-height:1;text-shadow:0 2px 4px rgba(0,0,0,0.5);letter-spacing:1px}.center-sub{font-size:11px;font-weight:300;text-transform:uppercase;margin-top:4px;letter-spacing:3px;color:rgba(255,255,255,0.95);margin-bottom:0.12in}.member-id{font-size:9px;font-family:monospace;font-weight:900;background:rgba(0,0,0,0.3);padding:0.04in 0.08in;border-radius:0.04in;border:1px solid rgba(255,255,255,0.15);letter-spacing:1px}.card-page.back{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.2in;text-align:center}.back-header{font-size:11px;font-weight:900;color:#003d6b;text-transform:uppercase;letter-spacing:2px;margin-bottom:0.15in}.addresses{display:flex;gap:0.25in;justify-content:center;width:100%}.back-address{font-size:9px;color:#475569;line-height:1.5;text-align:center}.back-address strong{display:block;color:#003d6b;font-weight:900;font-size:10px;margin-bottom:3px;text-transform:uppercase;letter-spacing:0.5px}.back-footer{font-size:7px;color:#94a3b8;text-align:center;line-height:1.4;margin-top:0.18in;padding:0 0.1in}</style></head><body>' + pages + '</body></html>';
                      const w = window.open('', '_blank');
                      w.document.write(html);
                      w.document.close();
                      setTimeout(() => w.print(), 1000);
                    }} className="bg-[#1080ad]/10 text-[#1080ad] hover:bg-[#1080ad] hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><QrCode size={20}/> Print Card</button>
                    <button onClick={() => { setCardRequestModal(selectedMember); setCardRequestNote(''); }} className="bg-[#dba51f]/10 text-[#dba51f] hover:bg-[#dba51f] hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><Bell size={20}/> Request Card</button>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Account Status</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">                   {user && user.role !== 'business' && (<button onClick={() => { setRefundModal({ member: selectedMember, originalPayment: null }); setRefundAmount(''); setRefundReason(''); setRefundMethod('Cash'); setRefundCheckNumber(''); setRefundDate(new Date().toLocaleDateString('en-CA')); }} className="bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><RotateCcw size={20}/> Issue Refund</button>)}
                   {!selectedMember.inactive && (<button onClick={() => handleConvertToVisitor(selectedMember)} className="bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs"><Eye size={20}/> Convert to Visitor</button>)}
                     <button onClick={async () => { if (!window.confirm(`Mark ${selectedMember.firstName} ${selectedMember.lastName} as ${selectedMember.inactive ? 'ACTIVE' : 'INACTIVE'}?`)) return; try { await logFetch('/api/update-member', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: selectedMember.airtableId, inactive: !selectedMember.inactive }) }); const updated = { ...selectedMember, inactive: !selectedMember.inactive }; setSelectedMember(updated); setMembers(prev => prev.map(m => m.airtableId === selectedMember.airtableId ? updated : m)); } catch (err) { alert('Could not update.'); } }} className={`${selectedMember.inactive ? 'bg-green-50 text-green-600 hover:bg-green-600' : 'bg-red-50 text-red-600 hover:bg-red-600'} hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs`}><AlertCircle size={20}/> {selectedMember.inactive ? 'Reactivate' : 'Mark Inactive'}</button>
                    {user?.role === 'admin' && (<button onClick={handleDeleteMember} disabled={isDeleting} className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white py-4 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center gap-2 text-xs">{isDeleting ? '...' : <Trash2 size={20}/>} Delete</button>)}
                      </div>
                    </div>
                 </div>)}
              </div>
           </div>
        </div>
      )}

{/* PAYMENT MODAL */}
      {paymentModal && (() => {
        const fullRate = parseFloat(String(paymentModal.monthlyRate).replace(/[^0-9.]/g, '')) || 0;
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const daysRemaining = daysInMonth - today.getDate() + 1;
        const proratedAmount = proratePayment === 16 ? 16 : proratePayment === 5 ? 5 : 0;
        const displayAmount = customPayAmount ? parseFloat(customPayAmount) : (proratePayment ? proratedAmount : fullRate);
        return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-sm p-8 relative shadow-2xl">
            <button onClick={() => setPaymentModal(null)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>
            <div className="text-center mb-6">
              <CreditCard size={40} className="text-[#16a34a] mx-auto mb-3" />
              <h3 className="text-xl font-black text-[#001f3f]">Log Payment</h3>
              <p className="text-sm text-slate-400 mt-1">{paymentModal.firstName} {paymentModal.lastName}</p>
            </div>
            <div className="mb-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Payment Date</p>
              <input type="date" id="paymentDate" min="2015-01-01" max={(new Date().getFullYear() + 2) + '-12-31'} defaultValue={new Date().toLocaleDateString('en-CA')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#16a34a] text-sm font-bold text-[#001f3f]" />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label className="text-xs font-bold text-[#dd6d22] uppercase tracking-widest mb-2 block">Renewal Date <span className="normal-case text-slate-300">(optional)</span></label>
                <input type="date" id="renewalDate" className="w-full p-3 bg-orange-50 border border-orange-200 rounded-xl outline-none focus:border-[#dd6d22] text-sm font-bold text-[#dd6d22] placeholder-orange-300" />
                <p className="text-[9px] text-slate-400 mt-1">Leave blank for auto (1 month). Set for prepays.</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Assign to Center</label>
                <select id="paymentCenter" defaultValue={viewingCenter === 'harper' ? 'Harper' : viewingCenter === 'anthony' ? 'Anthony' : (String(paymentModal.center || '').toLowerCase().includes('harper') ? 'Harper' : 'Anthony')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#16a34a] text-sm font-bold text-[#001f3f]">
                  <option value="Anthony">Anthony</option>
                  <option value="Harper">Harper</option>
                </select>
              </div>
            </div>
         <div className="mb-5">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Payment Amount</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <button type="button" onClick={() => { setProratePayment(false); setCustomPayAmount(''); }} className={"p-3 rounded-xl border-2 text-center transition-all " + (!proratePayment && !customPayAmount ? "border-[#16a34a] bg-green-50" : "border-slate-200 bg-white hover:bg-slate-50")}><p className="text-lg font-black text-[#16a34a]">${fullRate.toFixed(2)}</p><p className="text-[9px] font-bold text-slate-400 uppercase">Full Month</p></button>
                <button type="button" onClick={() => { setProratePayment(16); setCustomPayAmount(''); }} className={"p-3 rounded-xl border-2 text-center transition-all " + (proratePayment === 16 && !customPayAmount ? "border-[#f59e0b] bg-amber-50" : "border-slate-200 bg-white hover:bg-slate-50")}><p className="text-lg font-black text-[#f59e0b]">$16.00</p><p className="text-[9px] font-bold text-slate-400 uppercase">Rest of Month</p></button>
                <button type="button" onClick={() => { setProratePayment(5); setCustomPayAmount(''); }} className={"p-3 rounded-xl border-2 text-center transition-all " + (proratePayment === 5 && !customPayAmount ? "border-[#1080ad] bg-blue-50" : "border-slate-200 bg-white hover:bg-slate-50")}><p className="text-lg font-black text-[#1080ad]">$5.00</p><p className="text-[9px] font-bold text-slate-400 uppercase">Day Pass</p></button>
              </div>
              <div className={"rounded-xl border-2 p-3 transition-all " + (customPayAmount ? "border-[#8b5cf6] bg-purple-50" : "border-slate-200 bg-white")}>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Custom Amount (for prepays, partial payments, etc.)</p>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-slate-400">$</span>
                  <input type="number" step="0.01" min="0" placeholder={fullRate.toFixed(2)} value={customPayAmount} onChange={function(e) { setCustomPayAmount(e.target.value); if (e.target.value) { setProratePayment(false); } }} className="flex-1 p-2 bg-white border border-slate-200 rounded-lg text-lg font-black text-[#001f3f] outline-none focus:border-[#8b5cf6] placeholder-slate-300" />
                </div>
              </div>
            </div>
            <div className="mb-5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Note (Optional)</label>
              <input type="text" value={paymentNote} onChange={(e) => setPaymentNote(e.target.value)} placeholder="e.g. 24/7 card replacement, June prepay, lost card fee" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#16a34a] text-sm text-[#001f3f] placeholder-slate-300" />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Payment Method</p>
            {checkNumber !== '' && (
              <div className="mb-3">
                <div className="flex gap-2">
                  <input value={checkNumber === 'showInput' ? '' : checkNumber} onChange={(e) => setCheckNumber(e.target.value || 'showInput')} onKeyDown={function(e) { if (e.key === 'Enter') { var cn = checkNumber && checkNumber !== 'showInput' ? checkNumber.trim() : ''; if (!cn) return; var payMethod = 'Check #' + cn; var amtLabel = fullRate > 0 ? ' ($' + displayAmount.toFixed(2) + ')' : ''; if (!window.confirm('Log Check payment' + amtLabel + ' for ' + paymentModal.firstName + ' ' + paymentModal.lastName + '?')) return; logFetch('/api/log-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: paymentModal.airtableId, memberName: paymentModal.firstName + ' ' + paymentModal.lastName, method: payMethod, amount: displayAmount, currentDueDate: paymentModal.nextPayment, prorated: proratePayment, proratedAmount: proratePayment ? proratedAmount : null, paymentDate: document.getElementById('paymentDate') ? document.getElementById('paymentDate').value : null, renewalDateOverride: document.getElementById('renewalDate') ? document.getElementById('renewalDate').value : null, paymentCenter: document.getElementById('paymentCenter') ? document.getElementById('paymentCenter').value : null, note: paymentNote }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { setMembers(function(prev) { return prev.map(function(mem) { return mem.airtableId === paymentModal.airtableId ? Object.assign({}, mem, { status: 'ACTIVE', nextPayment: result.nextPaymentDue, paymentMethod: payMethod }) : mem; }); }); if (selectedMember && selectedMember.airtableId === paymentModal.airtableId) { setSelectedMember(Object.assign({}, selectedMember, { status: 'ACTIVE', nextPayment: result.nextPaymentDue, paymentMethod: payMethod })); } setPaymentModal(null); setCheckNumber(''); setCustomPayAmount(''); setPaymentNote(''); showToast('Payment logged! Next due: ' + result.nextPaymentDue, 'success', 5000); } else { alert('Error: ' + result.error); } }).catch(function() { alert('Network error.'); }); } }} placeholder="Enter check number..." className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#16a34a] text-sm font-bold text-[#001f3f] placeholder-slate-300" autoFocus />
                  <button onClick={function() { var cn = checkNumber && checkNumber !== 'showInput' ? checkNumber.trim() : ''; if (!cn) { alert('Please enter a check number.'); return; } var payMethod = 'Check #' + cn; var amtLabel = fullRate > 0 ? ' ($' + displayAmount.toFixed(2) + ')' : ''; if (!window.confirm('Log Check payment' + amtLabel + ' for ' + paymentModal.firstName + ' ' + paymentModal.lastName + '?')) return; logFetch('/api/log-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: paymentModal.airtableId, memberName: paymentModal.firstName + ' ' + paymentModal.lastName, method: payMethod, amount: displayAmount, currentDueDate: paymentModal.nextPayment, prorated: proratePayment, proratedAmount: proratePayment ? proratedAmount : null, paymentDate: document.getElementById('paymentDate') ? document.getElementById('paymentDate').value : null, renewalDateOverride: document.getElementById('renewalDate') ? document.getElementById('renewalDate').value : null, paymentCenter: document.getElementById('paymentCenter') ? document.getElementById('paymentCenter').value : null, note: paymentNote }) }).then(function(r) { return r.json(); }).then(function(result) { if (result.success) { setMembers(function(prev) { return prev.map(function(mem) { return mem.airtableId === paymentModal.airtableId ? Object.assign({}, mem, { status: 'ACTIVE', nextPayment: result.nextPaymentDue, paymentMethod: payMethod }) : mem; }); }); if (selectedMember && selectedMember.airtableId === paymentModal.airtableId) { setSelectedMember(Object.assign({}, selectedMember, { status: 'ACTIVE', nextPayment: result.nextPaymentDue, paymentMethod: payMethod })); } setPaymentModal(null); setCheckNumber(''); setCustomPayAmount(''); setPaymentNote(''); showToast('Payment logged! Next due: ' + result.nextPaymentDue, 'success', 5000); } else { alert('Error: ' + result.error); } }).catch(function() { alert('Network error.'); }); }} className="bg-[#16a34a] text-white px-5 rounded-xl font-bold text-sm hover:bg-green-700 transition-colors shadow-sm">Submit</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {['Cash', 'Check', 'Card', 'ACH', 'Other'].map(m => (
                <button key={m} onClick={async () => {
                  if (m === 'Check' && !checkNumber) { setCheckNumber('showInput'); return; }
                  if (m === 'Other' && (!paymentNote || paymentNote.trim().length < 3)) { alert('Please add a note explaining why this payment is being logged as "Other" (e.g., free week promo, complimentary visit, etc.) before selecting Other.'); return; }
                  var cleanCheckNum = checkNumber && checkNumber !== 'showInput' ? checkNumber.trim() : '';
                  var payMethod = m === 'Check' && cleanCheckNum ? 'Check #' + cleanCheckNum : m;
                  const amtLabel = fullRate > 0 ? ` ($${displayAmount.toFixed(2)}${proratePayment ? ' prorated' : ''})` : '';
                  if (!window.confirm(`Log ${m} payment${amtLabel} for ${paymentModal.firstName} ${paymentModal.lastName}?`)) return;
                  try {
                    const res = await logFetch('/api/log-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ airtableId: paymentModal.airtableId, memberName: `${paymentModal.firstName} ${paymentModal.lastName}`, method: payMethod, amount: displayAmount, currentDueDate: paymentModal.nextPayment, prorated: proratePayment, proratedAmount: proratePayment ? proratedAmount : null, paymentDate: document.getElementById('paymentDate') ? document.getElementById('paymentDate').value : null, renewalDateOverride: document.getElementById('renewalDate') ? document.getElementById('renewalDate').value : null, paymentCenter: document.getElementById('paymentCenter') ? document.getElementById('paymentCenter').value : null, note: paymentNote }) });
                    const result = await res.json();
                    if (result.success) {
                      setMembers(prev => prev.map(mem => { if (mem.airtableId === paymentModal.airtableId) return { ...mem, status: 'ACTIVE', nextPayment: result.nextPaymentDue }; if (result.familyMembersUpdated > 0 && paymentModal.familyName && mem.familyName && mem.familyName === paymentModal.familyName) return { ...mem, status: 'ACTIVE', nextPayment: result.nextPaymentDue }; return mem; }));
                      if (selectedMember && selectedMember.airtableId === paymentModal.airtableId) { setSelectedMember({ ...selectedMember, status: 'ACTIVE', nextPayment: result.nextPaymentDue }); }
              const receiptAmt = customPayAmount ? parseFloat(customPayAmount).toFixed(2) : (proratePayment ? proratedAmount.toFixed(2) : fullRate.toFixed(2));
                     const memberCopy = {...paymentModal};
                      setPaymentModal(null);
                      setCheckNumber('');
                     showToast('Payment logged! Next due: ' + result.nextPaymentDue, 'success', 5000);
                    } else { alert('Error: ' + result.error); }
                  } catch (err) { alert('Network error. Please try again.'); }
                }} className="bg-slate-50 hover:bg-[#16a34a] hover:text-white text-[#001f3f] font-bold py-4 rounded-xl border border-slate-200 transition-all text-sm">{m}</button>
              ))}
            </div>
          <button onClick={() => { setPaymentModal(null); setCheckNumber(''); setCustomPayAmount(''); setPaymentNote(''); }} className="w-full text-slate-400 text-sm font-bold hover:text-slate-600">Cancel</button>
          </div>
        </div>
        );
      })()}
{/* EDIT VISIT TIME MODAL */}
      {editVisitModal && (() => {
        var origDate = new Date(editVisitModal.time);
        var dateStr = origDate.getFullYear() + '-' + String(origDate.getMonth() + 1).padStart(2, '0') + '-' + String(origDate.getDate()).padStart(2, '0');
        var timeStr = String(origDate.getHours()).padStart(2, '0') + ':' + String(origDate.getMinutes()).padStart(2, '0');
        return (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
              <button onClick={function() { setEditVisitModal(null); }} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>
              <div className="text-center mb-6">
                <Clock size={40} className="text-[#1080ad] mx-auto mb-3" />
                <h3 className="text-xl font-black text-[#001f3f]">Edit Check-in Time</h3>
                <p className="text-sm text-slate-400 mt-1">{editVisitModal.name}</p>
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-2">Currently: {origDate.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'})} at {origDate.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</p>
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">New Date</label>
                  <input type="date" id="editVisitDate" defaultValue={dateStr} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">New Time</label>
                  <input type="time" id="editVisitTime" defaultValue={timeStr} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={function() {
                  var nd = document.getElementById('editVisitDate').value;
                  var nt = document.getElementById('editVisitTime').value;
                  if (!nd || !nt) { showToast('Please enter both date and time.', 'error', 3000); return; }
                  var newISO = new Date(nd + 'T' + nt + ':00').toISOString();
                  if (newISO === editVisitModal.time) { setEditVisitModal(null); return; }
                  handleUpdateVisitTime(editVisitModal, newISO);
                }} className="flex-1 bg-[#1080ad] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">Save New Time</button>
                <button onClick={function() { setEditVisitModal(null); }} className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        );
      })()}

{/* ISSUE REFUND MODAL */}
      {refundModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => { setRefundModal(null); }} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>
            <div className="text-center mb-6">
              <RotateCcw size={40} className="text-orange-500 mx-auto mb-3" />
              <h3 className="text-xl font-black text-[#001f3f]">Issue Refund</h3>
              <p className="text-sm text-slate-400 mt-1">{refundModal.member.firstName} {refundModal.member.lastName}</p>
            </div>
            {refundModal.originalPayment && (
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Refunding Payment</p>
                <p className="text-sm font-bold text-[#001f3f]">${parseFloat(refundModal.originalPayment.amount).toFixed(2)} · {refundModal.originalPayment.method} · {refundModal.originalPayment.date ? new Date(refundModal.originalPayment.date + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'Unknown date'}</p>
              </div>
            )}
            {!refundModal.originalPayment && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4 flex items-start gap-2">
                <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-700 font-medium">Standalone refund (not linked to a specific payment). For a refund tied to a specific past payment, go to the Payments tab and click the refund icon on that payment row.</p>
              </div>
            )}
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Refund Date</label>
                <input type="date" value={refundDate} onChange={(e) => setRefundDate(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500 text-sm font-bold text-[#001f3f]" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Refund Amount</label>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-slate-400">$</span>
                  <input type="number" step="0.01" min="0" value={refundAmount} onChange={(e) => setRefundAmount(e.target.value)} placeholder="0.00" className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500 text-sm font-bold text-[#001f3f]" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Refund Method</label>
                <select value={refundMethod} onChange={(e) => setRefundMethod(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500 text-sm font-bold text-[#001f3f]">
                  <option value="Cash">Cash</option>
                  <option value="Check">Check</option>
                  <option value="Card">Card</option>
                  <option value="ACH">ACH</option>
                </select>
              </div>
              {refundMethod === 'Check' && (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Check Number</label>
                  <input type="text" value={refundCheckNumber} onChange={(e) => setRefundCheckNumber(e.target.value)} placeholder="e.g. 1234" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500 text-sm font-bold text-[#001f3f]" />
                </div>
              )}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Reason (Optional)</label>
                <textarea value={refundReason} onChange={(e) => setRefundReason(e.target.value)} placeholder="e.g. Overcharged, Membership canceled, Wrong amount" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500 text-sm min-h-[60px]" />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={async function() {
                var amt = parseFloat(refundAmount) || 0;
                if (amt <= 0) { alert('Refund amount must be greater than zero.'); return; }
                if (!refundDate) { alert('Refund date is required.'); return; }
                var methodLabel = refundMethod === 'Check' && refundCheckNumber.trim() ? 'Check #' + refundCheckNumber.trim() : refundMethod;
                try {
                  var res = await logFetch('/api/log-refund', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      airtableId: refundModal.member.airtableId,
                      memberName: refundModal.member.firstName + ' ' + refundModal.member.lastName,
                      method: methodLabel,
                      amount: amt,
                      refundDate: refundDate,
                      originalPaymentId: refundModal.originalPayment ? refundModal.originalPayment.airtableId : null,
                      reason: refundReason
                    })
                  });
                  var result = await res.json();
                  if (result.success) {
                    setPayments(function(prev) { return prev.concat([{ airtableId: result.recordId, memberRecId: refundModal.member.airtableId, memberId: refundModal.member.id, amount: amt, method: refundMethod, date: refundDate, notes: (refundReason ? refundReason + ' | ' : '') + 'REFUND - Issued by staff via Wellness Hub', checkNumber: refundMethod === 'Check' ? refundCheckNumber : '', isRefund: true, refundOf: refundModal.originalPayment ? refundModal.originalPayment.airtableId : '' }]); });
                    setRefundModal(null);
                    showToast('Refund of $' + amt.toFixed(2) + ' logged.', 'success', 4000);
                  } else {
                    alert('Error: ' + (result.error || 'Could not log refund.'));
                  }
                } catch (err) {
                  alert('Network error.');
                }
              }} className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors">Log Refund</button>
              <button onClick={() => { setRefundModal(null); }} className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT PAYMENT MODAL */}       {editPaymentModal && (() => {         var mem = members.find(function(m) { return m.airtableId === editPaymentModal.memberRecId; });         var memName = mem ? (mem.firstName + ' ' + mem.lastName) : 'Unknown';         return (           <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">             <div className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl">               <button onClick={function() { setEditPaymentModal(null); }} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>               <div className="text-center mb-6">                 <CreditCard size={40} className="text-[#1080ad] mx-auto mb-3" />                 <h3 className="text-xl font-black text-[#001f3f]">Edit Payment</h3>                 <p className="text-sm text-slate-400 mt-1">{editPaymentModal._isVisitor ? (() => { var vis = visitors.find(function(v) { return v.airtableId === editPaymentModal._visitorAirtableId; }); return vis ? vis.firstName + ' ' + vis.lastName + ' (Visitor)' : 'Visitor'; })() : memName}</p>               </div>               <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-5 flex items-start gap-2">                 <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />                 <p className="text-[11px] text-amber-700 font-medium">Use this to correct payment dates, amounts, or methods. Changes update Airtable immediately and there is no undo history.</p>               </div>               <div className="space-y-4 mb-6">                 <div>                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Payment Date</label>                   <input type="date" id="ep_date" min="2015-01-01" max={(new Date().getFullYear() + 2) + '-12-31'} defaultValue={editPaymentModal.date || ''} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" />                 </div>                 <div>                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Amount</label>                   <div className="flex items-center gap-2">                     <span className="text-lg font-black text-slate-400">$</span>                     <input type="number" step="0.01" min="0" id="ep_amount" defaultValue={parseFloat(editPaymentModal.amount) || 0} className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" />                   </div>                 </div>                 <div>                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Payment Method</label>                   <select id="ep_method" defaultValue={editPaymentModal.method || 'Cash'} onChange={function(e) { var row = document.getElementById('ep_checkrow'); if (row) row.style.display = e.target.value === 'Check' ? 'block' : 'none'; }} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]">                     <option value="Cash">Cash</option>                     <option value="Check">Check</option>                     <option value="Card">Card</option>                     <option value="ACH">ACH</option>                     <option value="Other">Other</option>                   </select>                 </div>                 <div id="ep_checkrow" style={{display: editPaymentModal.method === 'Check' ? 'block' : 'none'}}>                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Check Number</label>                   <input type="text" id="ep_checknum" defaultValue={editPaymentModal.checkNumber || ''} placeholder="e.g. 1234" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm font-bold text-[#001f3f]" />                 </div>                 <div>                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Notes (Optional)</label>                   <textarea id="ep_notes" defaultValue={editPaymentModal.notes || ''} placeholder="Optional notes about this payment" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1080ad] text-sm min-h-[60px]" />                 </div>               </div>               <div className="flex gap-3">                 <button onClick={async function() {                   var newDate = document.getElementById('ep_date').value;                   var newAmount = parseFloat(document.getElementById('ep_amount').value) || 0;                   var newMethod = document.getElementById('ep_method').value;                   var newCheckNum = document.getElementById('ep_checknum') ? document.getElementById('ep_checknum').value.trim() : '';                   var newNotes = document.getElementById('ep_notes').value;                   var newYear = parseInt(String(newDate).slice(0, 4), 10);
                  // $0 is a real, meaningful payment here - comped months, veteran promos -
                  // so only a missing date, a negative amount or a typo'd year is an error.
                  if (!newDate) { alert('Please enter a payment date.'); return; }
                  if (isNaN(newYear) || newYear < 2015 || newYear > new Date().getFullYear() + 2) { alert('That payment date looks wrong (year ' + (isNaN(newYear) ? '?' : newYear) + '). Please enter it as month/day/year, for example 11/01/2026.'); return; }
                  if (isNaN(newAmount) || newAmount < 0) { alert('Amount must be $0 or more.'); return; }                   try {                     if (editPaymentModal._isVisitor) {                       var res = await logFetch('/api/update-visitor', {                         method: 'POST',                         headers: { 'Content-Type': 'application/json' },                         body: JSON.stringify({                           visitorAirtableId: editPaymentModal._visitorAirtableId,                           amountPaid: newAmount,                           paymentMethod: newMethod,                           purchaseDate: newDate                         })                       });                       var result = await res.json();                       if (result.success) {                         setVisitors(function(prev) { return prev.map(function(v) { return v.airtableId === editPaymentModal._visitorAirtableId ? Object.assign({}, v, { amountPaid: newAmount, paymentMethod: newMethod, purchaseDate: newDate }) : v; }); });                         setEditPaymentModal(null);                         showToast('Visitor payment updated.', 'success', 3000);                       } else {                         alert('Error: ' + (result.error || 'Could not update visitor payment.'));                       }                     } else {                       var res = await logFetch('/api/update-payment', {                         method: 'POST',                         headers: { 'Content-Type': 'application/json' },                         body: JSON.stringify({                           paymentId: editPaymentModal.airtableId,                           date: newDate,                           amount: newAmount,                           method: newMethod,                           checkNumber: newMethod === 'Check' ? newCheckNum : '',                           notes: newNotes                         })                       });                       var result = await res.json();                       if (result.success) {                         setPayments(function(prev) { return prev.map(function(p) { return p.airtableId === editPaymentModal.airtableId ? Object.assign({}, p, { date: newDate, amount: newAmount, method: newMethod, checkNumber: newMethod === 'Check' ? newCheckNum : '', notes: newNotes }) : p; }); });                         setEditPaymentModal(null);                         showToast('Payment updated.', 'success', 3000);                       } else {                         alert('Error: ' + (result.error || 'Could not update payment.'));                       }                     }                   } catch (err) {                     alert('Network error.');                   }                 }} className="flex-1 bg-[#1080ad] text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">Save Changes</button>                 <button onClick={function() { setEditPaymentModal(null); }} className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Cancel</button>               </div>             </div>           </div>         );       })()}       {/* DUPLICATES MODAL */}
      {showDuplicatesModal && (() => {
        const pairKey = (a, b) => [a.airtableId, b.airtableId].sort().join('::');
        const candidates = [];
        const seen = new Set();
        for (let i = 0; i < members.length; i++) {
          for (let j = i + 1; j < members.length; j++) {
            const a = members[i];
            const b = members[j];
            const key = pairKey(a, b);
            if (seen.has(key) || dismissedDuplicatePairs.includes(key)) continue;
            const nameMatch = (a.firstName + a.lastName).toLowerCase().replace(/\s+/g, '') === (b.firstName + b.lastName).toLowerCase().replace(/\s+/g, '');
            const emailMatch = a.email && b.email && a.email.toLowerCase().trim() === b.email.toLowerCase().trim();
            const phoneMatch = a.phone && b.phone && a.phone.replace(/\D/g, '') === b.phone.replace(/\D/g, '') && a.phone.replace(/\D/g, '').length >= 10;
            if (nameMatch || emailMatch || phoneMatch) {
              const confidence = (nameMatch && (emailMatch || phoneMatch)) ? 'high' : nameMatch ? 'medium' : 'low';
              const aPayments = payments.filter(p => p.memberRecId === a.airtableId).length;
              const bPayments = payments.filter(p => p.memberRecId === b.airtableId).length;
              const aVisits = visits.filter(v => v.name === (a.firstName + ' ' + b.lastName)).length;
              const bVisits = visits.filter(v => v.name === (b.firstName + ' ' + b.lastName)).length;
              candidates.push({ a, b, key, confidence, aPayments, bPayments, aVisits, bVisits, nameMatch, emailMatch, phoneMatch });
              seen.add(key);
            }
          }
        }
        candidates.sort((x, y) => {
          const order = { high: 0, medium: 1, low: 2 };
          return order[x.confidence] - order[y.confidence];
        });

        const handleMerge = async (keeper, duplicate) => {
          if (!window.confirm(`Merge ${duplicate.firstName} ${duplicate.lastName} (${duplicate.id}) INTO ${keeper.firstName} ${keeper.lastName} (${keeper.id})?\n\n• All payments, visits, and card requests will move to ${keeper.id}\n• ${duplicate.id} will be marked inactive and hidden from the system\n• Anyone with ${duplicate.id}'s old QR badge will still be able to check in (it'll log them in as ${keeper.id})\n\nThis action cannot be easily undone. Continue?`)) return;
          setMergingPair({ keeper: keeper.airtableId, duplicate: duplicate.airtableId });
          try {
            const res = await logFetch('/api/merge-members', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                keeperAirtableId: keeper.airtableId,
                duplicateAirtableId: duplicate.airtableId,
                duplicateMemberId: duplicate.id,
                mergedBy: user ? user.name : 'Unknown'
              })
            });
            const result = await res.json();
            if (result.success) {
              setMembers(prev => prev.filter(m => m.airtableId !== duplicate.airtableId).map(m => m.airtableId === keeper.airtableId ? { ...m, legacyMemberIds: (m.legacyMemberIds ? m.legacyMemberIds + ',' : '') + duplicate.id } : m));
              showToast(`Merged. Moved ${result.paymentsRelinked} payment(s), ${result.visitsRelinked} visit(s), and ${result.cardsRelinked} card request(s) to ${keeper.id}.`, 'success', 6000);
            } else {
              alert('Merge failed: ' + (result.error || 'Unknown error'));
            }
          } catch (err) {
            alert('Network error during merge.');
          }
          setMergingPair(null);
        };

        const handleDismiss = (pair) => {
          setDismissedDuplicatePairs(prev => [...prev, pair.key]);
        };

        return (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#001f3f]/90 backdrop-blur-md">
            <div className="bg-white rounded-3xl w-full max-w-5xl p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">
              <button onClick={() => setShowDuplicatesModal(false)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all z-10"><X size={24}/></button>
              <div className="mb-6">
                <h3 className="text-3xl font-black text-[#001f3f] mb-2 tracking-tight">Find Duplicates</h3>
                <p className="text-slate-500 font-medium">Review candidate duplicate pairs. Merging moves all payments, visits, and card requests to the keeper, and the duplicate's old badge keeps working.</p>
              </div>
              {candidates.length === 0 ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
                  <CheckCircle size={48} className="text-[#16a34a] mx-auto mb-4" />
                  <p className="text-lg font-black text-[#16a34a] mb-1">No duplicates found.</p>
                  <p className="text-sm text-slate-500">Every active member has a unique name, email, and phone combination.{dismissedDuplicatePairs.length > 0 && ` (${dismissedDuplicatePairs.length} pair${dismissedDuplicatePairs.length !== 1 ? 's' : ''} previously dismissed as not duplicates.)`}</p>
                  {dismissedDuplicatePairs.length > 0 && (
                    <button onClick={() => { if (window.confirm('Reset all dismissed pairs? They will reappear for review.')) setDismissedDuplicatePairs([]); }} className="mt-4 text-xs font-bold text-slate-400 hover:text-slate-600 underline">Reset dismissed pairs</button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{candidates.length} candidate pair{candidates.length !== 1 ? 's' : ''} found</p>
                  {candidates.map(pair => {
                    const isMerging = mergingPair && (mergingPair.keeper === pair.a.airtableId || mergingPair.keeper === pair.b.airtableId);
                    const confidenceColor = pair.confidence === 'high' ? 'red' : pair.confidence === 'medium' ? 'amber' : 'slate';
                    const confidenceLabel = pair.confidence === 'high' ? 'Very Likely Duplicate' : pair.confidence === 'medium' ? 'Possible Duplicate' : 'Low Confidence';
                    const matchReasons = [];
                    if (pair.nameMatch) matchReasons.push('Same name');
                    if (pair.emailMatch) matchReasons.push('Same email');
                    if (pair.phoneMatch) matchReasons.push('Same phone');
                    return (
                      <div key={pair.key} className={`bg-white border-2 rounded-2xl p-5 ${pair.confidence === 'high' ? 'border-red-200' : pair.confidence === 'medium' ? 'border-amber-200' : 'border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase bg-${confidenceColor}-100 text-${confidenceColor}-700`}>{confidenceLabel}</span>
                            <span className="text-xs font-bold text-slate-400">{matchReasons.join(' · ')}</span>
                          </div>
                          <button onClick={() => handleDismiss(pair)} className="text-xs font-bold text-slate-400 hover:text-slate-600 underline">Not a Duplicate</button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {[pair.a, pair.b].map((mem, idx) => {
                            const otherMem = idx === 0 ? pair.b : pair.a;
                            const memPayments = idx === 0 ? pair.aPayments : pair.bPayments;
                            const memVisits = idx === 0 ? pair.aVisits : pair.bVisits;
                            return (
                              <div key={mem.airtableId} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                                <div className="flex items-start gap-3 mb-3">
                                  <MemberPhoto src={mem.photoUrl} name={mem.firstName} size={40} />
                                  <div className="flex-1 min-w-0">
                                    <p className="font-black text-[#001f3f] truncate">{mem.firstName} {mem.lastName}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{mem.id} · {mem.type}</p>
                                  </div>
                                </div>
                                <div className="space-y-1 text-xs text-slate-600 mb-3">
                                  <p><strong className="text-slate-400 uppercase text-[9px] tracking-widest block">Center</strong>{mem.center || '—'}</p>
                                  <p><strong className="text-slate-400 uppercase text-[9px] tracking-widest block mt-2">Email</strong>{mem.email || '—'}</p>
                                  <p><strong className="text-slate-400 uppercase text-[9px] tracking-widest block mt-2">Phone</strong>{mem.phone || '—'}</p>
                                  <p><strong className="text-slate-400 uppercase text-[9px] tracking-widest block mt-2">Visits / Payments</strong>{mem.visits} visits · {memPayments} payment{memPayments !== 1 ? 's' : ''}</p>
                                  <p><strong className="text-slate-400 uppercase text-[9px] tracking-widest block mt-2">Started</strong>{mem.startDate ? new Date(mem.startDate + 'T00:00:00').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : '—'}</p>
                                  {mem.notes && <p className="mt-2 text-[10px] text-slate-500 italic bg-amber-50 border border-amber-100 px-2 py-1 rounded">{mem.notes.length > 80 ? mem.notes.slice(0, 80) + '…' : mem.notes}</p>}
                                </div>
                                <button onClick={() => handleMerge(mem, otherMem)} disabled={isMerging} className={`w-full py-2 rounded-lg text-xs font-bold transition-colors ${isMerging ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#1080ad] text-white hover:bg-blue-700'}`}>{isMerging ? 'Merging…' : `Keep ${mem.id}, Merge ${otherMem.id} In`}</button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* REQUEST CARD MODAL */}
      {cardRequestModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => { setCardRequestModal(null); setCardRequestNote(''); setCardRequestType('Card'); }} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>
            <div className="text-center mb-6">
              <Bell size={40} className="text-[#dba51f] mx-auto mb-3" />
              <h3 className="text-xl font-black text-[#001f3f]">Request Card Print</h3>
              <p className="text-sm text-slate-400 mt-1">for {cardRequestModal.firstName} {cardRequestModal.lastName}</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-5 flex items-start gap-2">
              <AlertCircle size={14} className="text-blue-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-blue-700 font-medium">This will add the member to Kristen's print queue and send her an email notification. She'll print and deliver the card.</p>
            </div>
            <div className="mb-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Print Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['Card', 'Fob', 'Both'].map(t => (
                  <button key={t} type="button" onClick={() => setCardRequestType(t)} className={"py-3 rounded-xl text-xs font-bold border-2 transition-all " + (cardRequestType === t ? "bg-[#dba51f] text-white border-[#dba51f]" : "bg-slate-50 text-slate-500 border-slate-200 hover:border-[#dba51f]/40")}>{t}</button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-2 italic">Default is Card. Use Fob for members who don't want to carry a full card. Both for members who want one of each.</p>
            </div>
            <div className="mb-6">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Reason or Note (Optional)</label>
              <textarea value={cardRequestNote} onChange={(e) => setCardRequestNote(e.target.value)} placeholder="e.g. Lost original card, Got married — name change, Damaged" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#dba51f] text-sm min-h-[80px]" />
            </div>
            <div className="flex gap-3">
              <button onClick={async () => {
                try {
                  const res = await logFetch('/api/request-card', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        memberAirtableId: cardRequestModal.airtableId,
                        requestedBy: user ? user.name : 'Unknown',
                        note: cardRequestNote,
                        printType: cardRequestType
                      })
                  });
                  const result = await res.json();
                  if (result.success) {
                    setCardRequestModal(null);
                    setCardRequestNote('');
                    showToast('Card request submitted! Kristen will be notified.', 'success', 4000);
                  } else {
                    alert('Error: ' + (result.error || 'Could not submit request.'));
                  }
                } catch (err) {
                  alert('Network error. Please try again.');
                }
              }} className="flex-1 bg-[#dba51f] text-white py-3 rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors">Submit Request</button>
              <button onClick={() => { setCardRequestModal(null); setCardRequestNote(''); setCardRequestType('Card'); }} className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* BRANDED TOAST NOTIFICATION */}      {toast && (
        <div className="fixed top-6 right-6 z-[300] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className={"px-6 py-4 rounded-2xl shadow-2xl border-2 flex items-center gap-4 max-w-md " + (toast.type === 'success' ? "bg-green-50 border-green-300 text-green-800" : toast.type === 'warning' ? "bg-amber-50 border-amber-300 text-amber-800" : toast.type === 'error' ? "bg-red-50 border-red-300 text-red-800" : "bg-blue-50 border-blue-300 text-blue-800")}>
            {toast.type === 'success' ? <CheckCircle size={24} className="text-green-500 shrink-0" /> : toast.type === 'warning' ? <AlertCircle size={24} className="text-amber-500 shrink-0" /> : toast.type === 'error' ? <AlertCircle size={24} className="text-red-500 shrink-0" /> : <CheckCircle size={24} className="text-blue-500 shrink-0" />}
            <p className="font-bold text-sm leading-relaxed">{toast.message}</p>
            <button onClick={() => setToast(null)} className="text-slate-300 hover:text-slate-500 shrink-0"><X size={16}/></button>
          </div>
        </div>
      )}
      {/* CORPORATE PAYMENT MODAL */}
      {corpPaymentModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-sm p-8 relative shadow-2xl">
            <button onClick={() => setCorpPaymentModal(null)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>
            <div className="text-center mb-6">
              <Briefcase size={40} className="text-[#8b5cf6] mx-auto mb-3" />
              <h3 className="text-xl font-black text-[#001f3f]">Log Corporate Payment</h3>
              <p className="text-sm text-slate-400 mt-1">{corpPaymentModal.name} • {corpPaymentModal.displayPeriod}</p>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Payment Method</p>
            {checkNumber !== '' && (
              <div className="mb-3">
                <div className="flex gap-2">
                  <input value={checkNumber === 'showInput' ? '' : checkNumber} onChange={(e) => setCheckNumber(e.target.value || 'showInput')} onKeyDown={function(e) { if (e.key === 'Enter') { var cn = checkNumber && checkNumber !== 'showInput' ? checkNumber.trim() : ''; if (!cn) return; var methodLabel = 'Check #' + cn; var entry = corpPaymentModal.reportMonth + ':' + methodLabel; if (corpPaymentModal.splitCenter) { var fieldKey = corpPaymentModal.splitCenter === 'harper' ? 'paidMonthsHarper' : 'paidMonthsAnthony'; var airtableField = corpPaymentModal.splitCenter === 'harper' ? 'Paid Months Harper' : 'Paid Months Anthony'; var currentValue = corpPaymentModal[fieldKey] || ''; var newValue = currentValue ? currentValue + ',' + entry : entry; setCorporatePartners(function(prev) { return prev.map(function(c) { return c.id === corpPaymentModal.id ? Object.assign({}, c, { [fieldKey]: newValue }) : c; }); }); setCorpPaymentModal(null); setCheckNumber(''); logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corpPaymentModal.id, [airtableField]: newValue }) }).catch(function() { alert('Failed to sync.'); }); } else { var newPaidMonths = corpPaymentModal.paidMonths ? corpPaymentModal.paidMonths + ',' + entry : entry; setCorporatePartners(function(prev) { return prev.map(function(c) { return c.id === corpPaymentModal.id ? Object.assign({}, c, { paidMonths: newPaidMonths }) : c; }); }); setCorpPaymentModal(null); setCheckNumber(''); logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corpPaymentModal.id, paidMonths: newPaidMonths }) }).catch(function() { alert('Failed to sync.'); }); } } }} placeholder="Enter check number..." className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#8b5cf6] text-sm font-bold text-[#001f3f] placeholder-slate-300" autoFocus />
                  <button onClick={function() { var cn = checkNumber && checkNumber !== 'showInput' ? checkNumber.trim() : ''; if (!cn) { alert('Please enter a check number.'); return; } var methodLabel = 'Check #' + cn; var entry = corpPaymentModal.reportMonth + ':' + methodLabel; if (corpPaymentModal.splitCenter) { var fieldKey = corpPaymentModal.splitCenter === 'harper' ? 'paidMonthsHarper' : 'paidMonthsAnthony'; var airtableField = corpPaymentModal.splitCenter === 'harper' ? 'Paid Months Harper' : 'Paid Months Anthony'; var currentValue = corpPaymentModal[fieldKey] || ''; var newValue = currentValue ? currentValue + ',' + entry : entry; setCorporatePartners(function(prev) { return prev.map(function(c) { return c.id === corpPaymentModal.id ? Object.assign({}, c, { [fieldKey]: newValue }) : c; }); }); setCorpPaymentModal(null); setCheckNumber(''); logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corpPaymentModal.id, [airtableField]: newValue }) }).catch(function() { alert('Failed to sync.'); }); } else { var newPaidMonths = corpPaymentModal.paidMonths ? corpPaymentModal.paidMonths + ',' + entry : entry; setCorporatePartners(function(prev) { return prev.map(function(c) { return c.id === corpPaymentModal.id ? Object.assign({}, c, { paidMonths: newPaidMonths }) : c; }); }); setCorpPaymentModal(null); setCheckNumber(''); logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corpPaymentModal.id, paidMonths: newPaidMonths }) }).catch(function() { alert('Failed to sync.'); }); } }} className="bg-[#8b5cf6] text-white px-5 rounded-xl font-bold text-sm hover:bg-purple-700 transition-colors shadow-sm">Submit</button>
                </div>
              </div>
            )}
        {corpPaymentModal.splitCenter && (<div className={"mb-4 px-4 py-2 rounded-lg text-center text-sm font-black tracking-widest uppercase " + (corpPaymentModal.splitCenter === 'harper' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700')}>{corpPaymentModal.splitCenter === 'harper' ? 'Harper Center Payment' : 'Anthony Center Payment'}</div>)}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {['Check', 'ACH', 'Card', 'Cash'].map(m => (
                <button key={m} onClick={async () => {
                  if (m === 'Check' && !checkNumber) { setCheckNumber('showInput'); return; }
                  if (m === 'Other' && (!paymentNote || paymentNote.trim().length < 3)) { alert('Please add a note explaining why this payment is being logged as "Other" (e.g., free week promo, complimentary visit, etc.) before selecting Other.'); return; }
                  var cleanCorpCheck = checkNumber && checkNumber !== 'showInput' ? checkNumber.trim() : ''; var methodLabel = m === 'Check' && cleanCorpCheck ? 'Check #' + cleanCorpCheck : m;
                  const entry = `${corpPaymentModal.reportMonth}:${methodLabel}`;
                  
                  if (corpPaymentModal.splitCenter) {
                    const fieldKey = corpPaymentModal.splitCenter === 'harper' ? 'paidMonthsHarper' : 'paidMonthsAnthony';
                    const airtableField = corpPaymentModal.splitCenter === 'harper' ? 'Paid Months Harper' : 'Paid Months Anthony';
                    const currentValue = corpPaymentModal[fieldKey] || '';
                    const newValue = currentValue ? `${currentValue},${entry}` : entry;
                    setCorporatePartners(prev => prev.map(c => c.id === corpPaymentModal.id ? { ...c, [fieldKey]: newValue } : c));
                    setCorpPaymentModal(null);
                    setCheckNumber('');
                    try {
                      await logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corpPaymentModal.id, [airtableField]: newValue }) });
                    } catch (err) { alert('Failed to sync payment status to Airtable.'); }
                  } else {
                    const newPaidMonths = corpPaymentModal.paidMonths ? `${corpPaymentModal.paidMonths},${entry}` : entry;
                    setCorporatePartners(prev => prev.map(c => c.id === corpPaymentModal.id ? { ...c, paidMonths: newPaidMonths } : c));
                    setCorpPaymentModal(null);
                    setCheckNumber('');
                    try {
                      await logFetch('/api/update-corporate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recordId: corpPaymentModal.id, paidMonths: newPaidMonths }) });
                    } catch (err) { alert('Failed to sync payment status to Airtable.'); }
                  }
                }} className="bg-slate-50 hover:bg-[#8b5cf6] hover:text-white text-[#001f3f] font-bold py-4 rounded-xl border border-slate-200 transition-all text-sm">{m}</button>
              ))}
            </div>
            <button onClick={() => { setCorpPaymentModal(null); setCheckNumber(''); }} className="w-full text-slate-400 text-sm font-bold hover:text-slate-600">Cancel</button>
          </div>
        </div>
      )}
      {addExistingModal && (() => {
        const q = addExistingSearch.trim().toLowerCase();
        const candidates = q.length < 2 ? [] : members.filter(function(m) {
          if (m.airtableId === addExistingModal.hostId) return false;
          if (m.familyGroupId && m.familyGroupId === addExistingModal.familyRecordId) return false;
          const hay = (m.firstName + ' ' + m.lastName + ' ' + (m.id || '')).toLowerCase();
          return hay.indexOf(q) !== -1;
        }).slice(0, 20);
        const already = members.filter(function(m) { return m.familyGroupId && m.familyGroupId === addExistingModal.familyRecordId; });
        return (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-6 bg-[#001f3f]/70 backdrop-blur-sm" onClick={() => setAddExistingModal(null)}>
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-black text-[#001f3f] mb-1">Add an existing member</h2>
            <p className="text-sm font-medium text-slate-600 mb-1">Into the <strong>{addExistingModal.familyName}</strong>.</p>
            <p className="text-xs font-medium text-slate-600 mb-5">Use this when the person already has a file. It moves their record into this family instead of creating a second one.</p>

            <input autoFocus className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-[#1080ad] font-medium text-[#001f3f] placeholder-slate-400" placeholder="Search by name or member ID..." value={addExistingSearch} onChange={e => setAddExistingSearch(e.target.value)} />

            <div className="mt-4 max-h-72 overflow-y-auto space-y-2">
              {q.length < 2 && <p className="text-sm font-medium text-slate-600 italic py-6 text-center">Type at least two letters to search.</p>}
              {q.length >= 2 && candidates.length === 0 && <p className="text-sm font-medium text-slate-600 italic py-6 text-center">No match. Anyone already in this family is left out of the list.</p>}
              {candidates.map(function(m) { return (
                <button key={m.airtableId} onClick={() => addExistingToFamily(m)} className="w-full flex justify-between items-center bg-white border border-slate-200 rounded-xl px-4 py-3 text-left hover:border-[#1080ad] transition-colors">
                  <div>
                    <p className="font-black text-[#001f3f]">{m.firstName} {m.lastName}</p>
                    <p className="text-[11px] font-bold text-slate-600">{m.id || 'no ID'} &middot; {m.type || 'no plan'} &middot; {m.center || 'no center'}{m.familyName ? ' · currently in the ' + m.familyName : ''}</p>
                  </div>
                  <span className="text-[10px] font-black text-[#1080ad] uppercase tracking-widest shrink-0 ml-3">Add</span>
                </button>
              ); })}
            </div>

            {already.length > 0 && (
              <p className="text-[11px] font-bold text-slate-600 mt-4">Already in this family: {already.map(function(m) { return m.firstName + ' ' + m.lastName; }).join(', ')}</p>
            )}

            <button onClick={() => setAddExistingModal(null)} className="mt-6 w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">Close</button>
          </div>
        </div>);
      })()}
    </div>
  );
}
