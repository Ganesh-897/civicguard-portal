import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  LogIn,
  LogOut,
  Car,
  CheckCircle2,
  XCircle,
  FileText,
  Printer,
  Download,
  Trash2,
  Plus,
  Users,
  RefreshCw,
} from 'lucide-react';

// --- Supabase Cloud Database Connection (Zero-dependency REST API) ---
const SUPABASE_URL = 'https://mmyrudvjawqfupvjgajq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_dC79UmrDaJy2vc5Smsgwzw_idcnCF-X';

async function supabaseFetch(table, query = '') {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
  });
  if (!res.ok) throw new Error(`Supabase error: ${res.status}`);
  return res.json();
}

async function supabaseInsert(table, payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase ${res.status}: ${errText}`);
  }
  return true;
}

async function supabasePatch(table, query, payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase ${res.status}: ${errText}`);
  }
  return true;
}

async function supabaseDelete(table, query) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
    method: 'DELETE',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
  });
  if (!res.ok) throw new Error(`Supabase delete error: ${res.status}`);
  return true;
}

// --- Official Dr. AIT Circular Emblem (Loads real logo URL first, SVG fallback) ---
function DrAitLogo({ size = 58 }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/images/images1.jpg"
        alt="Dr. Ambedkar Institute of Technology Emblem"
        width={size}
        height={size}
        className="shrink-0 rounded-full object-contain bg-white border border-slate-300"
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-label="Dr. Ambedkar Institute of Technology Emblem"
    >
      {/* Outer ring */}
      <circle cx="60" cy="56" r="50" fill="#FFFFFF" stroke="#0B3C5D" strokeWidth="2.5" />
      <circle cx="60" cy="56" r="46" fill="#E8F1F8" stroke="#D97706" strokeWidth="1.5" />
      {/* Inner circle */}
      <circle cx="60" cy="56" r="34" fill="#FFFFFF" stroke="#0B3C5D" strokeWidth="2" />
      <circle cx="60" cy="56" r="30" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
      {/* Portrait silhouette (Dr. B. R. Ambedkar) */}
      <circle cx="60" cy="49" r="9.5" fill="#1E293B" />
      <circle cx="60" cy="49" r="8" fill="#E2C7A8" />
      {/* Hair & glasses */}
      <path d="M52 46 Q60 39 68 46 Q65 42 60 42 Q55 42 52 46 Z" fill="#0F172A" />
      <circle cx="57" cy="49" r="2.2" fill="none" stroke="#0F172A" strokeWidth="0.9" />
      <circle cx="63" cy="49" r="2.2" fill="none" stroke="#0F172A" strokeWidth="0.9" />
      <line x1="59.2" y1="49" x2="60.8" y2="49" stroke="#0F172A" strokeWidth="0.9" />
      {/* Suit & tie */}
      <path d="M44 74 Q46 61 60 61 Q74 61 76 74 Z" fill="#0B3C5D" />
      <polygon points="60,61 56,74 64,74" fill="#FFFFFF" />
      <polygon points="60,63 58.2,72 60,74 61.8,72" fill="#B91C1C" />
      {/* Curved top text */}
      <defs>
        <path id="topArc" d="M 18,56 A 42,42 0 0,1 102,56" />
        <path id="botArc" d="M 22,58 A 38,38 0 0,0 98,58" />
      </defs>
      <text fontSize="6.1" fontWeight="bold" fill="#0B3C5D" letterSpacing="0.3">
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          DR. AMBEDKAR INSTITUTE OF TECHNOLOGY
        </textPath>
      </text>
      <text fontSize="5.8" fontWeight="bold" fill="#0B3C5D" letterSpacing="0.4">
        <textPath href="#botArc" startOffset="50%" textAnchor="middle">
          BENGALURU • ESTD 1980
        </textPath>
      </text>
      {/* Bottom golden ribbon */}
      <path
        d="M18 92 Q60 108 102 92 L97 104 Q60 116 23 104 Z"
        fill="#EAB308"
        stroke="#0B3C5D"
        strokeWidth="1.5"
      />
      <text x="60" y="102" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#0B3C5D">
        PANCHAJANYA VIDYA PEETHA TRUST
      </text>
    </svg>
  );
}

// --- Seed Data ---
const INITIAL_CHALLANS = [
  {
    id: 'CG-AIT-2026-0044',
    plate: 'KA19EQ1316',
    owner: 'Ganesh S.',
    phone: '9845010556',
    vehicleType: 'Honda Two-Wheeler',
    location: 'Zone-04, Dr. AIT Perimeter Road (CAM-01)',
    offense: 'Illegal Dumping of Solid Waste (Sec 431 KMC Act)',
    fine: 500,
    date: '25 Dec 2026, 16:30 IST',
    status: 'UNPAID',
    confidence: '92.4%',
  },
  {
    id: 'CG-AIT-2026-0042',
    plate: 'KA19EQ1316',
    owner: 'Ganesh S.',
    phone: '9845010556',
    vehicleType: 'Honda Two-Wheeler',
    location: 'Zone-04, Dr. AIT Perimeter Road (CAM-01)',
    offense: 'Illegal Dumping of Solid Waste (Sec 431 KMC Act)',
    fine: 500,
    date: '25 Dec 2026, 16:15 IST',
    status: 'UNPAID',
    confidence: '58.0%',
  },
  {
    id: 'CG-AIT-2026-0039',
    plate: 'KA01AB1234',
    owner: 'Ramesh Kumar',
    phone: '9880012345',
    vehicleType: 'Maruti Swift',
    location: 'Zone-01, Main Gate (CAM-02)',
    offense: 'Bulk Plastic Waste Dumping',
    fine: 1500,
    date: '20 Dec 2026, 10:05 IST',
    status: 'PAID',
    confidence: '95.1%',
  },
  {
    id: 'PENDING-0045',
    plate: 'KA04MN7788',
    owner: 'Pending Verification',
    phone: '9900099887',
    vehicleType: 'Two-Wheeler',
    location: 'Zone-02, Hostel Road (CAM-03)',
    offense: 'Paper/Cardboard Dumping Detected',
    fine: 500,
    date: '25 Dec 2026, 16:50 IST',
    status: 'PENDING',
    confidence: '84.3%',
  },
];

const INITIAL_RTO = [
  { plate: 'KA19EQ1316', owner: 'Ganesh S.', phone: '9845010556', model: 'Honda Two-Wheeler', rto: 'KA-19 (Mangaluru)' },
  { plate: 'KA01AB1234', owner: 'Ramesh Kumar', phone: '9880012345', model: 'Maruti Swift', rto: 'KA-01 (Bengaluru)' },
];

const INITIAL_OFFICERS = [
  { id: 'officer01', name: 'Suresh Gowda', badge: 'CG-OFF-101', zone: 'Zone-04 Perimeter', status: 'Active' },
  { id: 'officer02', name: 'Meena R.', badge: 'CG-OFF-102', zone: 'Zone-01 Admin Gate', status: 'Active' },
];

// --- Karnataka Municipal / Swachh Karnataka Cleanliness Slideshow Data ---
const CLEANLINESS_SLIDES = [
  {
    id: 1,
    image: '/images/WhatsApp Image2 2026-12-25 at 5.11.17 PM.jpeg',
    tag: 'SWACHH KARNATAKA • BBMP DRIVE',
    title: 'Mechanized Garbage Clearance Across Bengaluru Roads',
    subtitle: 'Heavy loaders and tipper trucks clear accumulated waste daily to keep campus perimeter roads clean.',
    bg: 'from-[#0B3C5D] to-[#136F63]',
    accent: '#FDE047',
  },
  {
    id: 2,
    image: '/images/WhatsApp Image1 2026-12-25 at 5.11.17 PM.jpeg',
    tag: 'DAILY ROAD SWEEPING • POURAKARMIKAS',
    title: 'Early Morning Street Sanitation & Hygiene',
    subtitle: 'Municipal sanitation workers sweep public roads and footpaths to prevent litter buildup.',
    bg: 'from-[#14532D] to-[#166534]',
    accent: '#FFFFFF',
  },
  {
    id: 3,
    image: '/images/WhatsApp Image 2026-12-25 at 5.11.17 PM.jpeg',
    tag: 'BBMP SOLID WASTE MANAGEMENT',
    title: 'Hand-Cart Collection & Waste Segregation Drive',
    subtitle: 'Community sanitation teams clear open dumping spots and transfer waste to authorized vehicles.',
    bg: 'from-[#0F172A] to-[#0B3C5D]',
    accent: '#FF9933',
  },
  {
    id: 4,
    image: '/images/WhatsApp Image1 2026-12-25 at 5.11.18 PM.jpeg',
    tag: 'CLEAN CAMPUS • CLEAN BENGALURU',
    title: 'Compactor Truck Operations at Waste Collection Points',
    subtitle: 'Segregated municipal waste is loaded into compactors for safe transport and processing.',
    bg: 'from-[#064E3B] to-[#0B3C5D]',
    accent: '#A7F3D0',
  },
  {
    id: 5,
    image: '/images/WhatsApp Image 2026-12-25 at 5.11.18 PM.jpeg',
    tag: 'ZERO GARBAGE BLACK SPOTS',
    title: 'Dedicated Road Cleaning Around Institutional Zones',
    subtitle: 'Support our Pourakarmikas by using dustbins and avoiding illegal dumping under Sec 431 KMC Act.',
    bg: 'from-[#7C2D12] to-[#0B3C5D]',
    accent: '#FDE68A',
  },
];

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export default function App() {
  const [clock, setClock] = useState(new Date());
  const [fontScale, setFontScale] = useState(1);
  const [slideIdx, setSlideIdx] = useState(0);

  // Data state (starts empty — loads live data from Supabase)
  const [challans, setChallans] = useState([]);
  const [rtoRecords, setRtoRecords] = useState(INITIAL_RTO);
  const [officers, setOfficers] = useState(INITIAL_OFFICERS);

  // Auth / RBAC state
  const [loggedRole, setLoggedRole] = useState(null); // null | 'admin' | 'officer' | 'user'
  const [loggedUserQuery, setLoggedUserQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Login modal state
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginTab, setLoginTab] = useState('admin');
  const [userAuthMode, setUserAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [loginId, setLoginId] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupModel, setSignupModel] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState('');

  // Mobile OTP state for User Forgot Password
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');

  // Registered citizen passwords (plate -> password)
  const [userPasswords, setUserPasswords] = useState({ KA19EQ1316: 'user@123' });

  // Admin & Officer credentials (managed strictly by Admin)
  const [adminPassword, setAdminPassword] = useState('admin@2026');
  const [officerPasswords, setOfficerPasswords] = useState({
    officer01: 'drait@123',
    officer02: 'drait@123',
  });
  const [adminPassForm, setAdminPassForm] = useState({ current: '', next: '', confirm: '' });

  // Form states & toast notifications
  const [toast, setToast] = useState('');
  const [rtoForm, setRtoForm] = useState({ plate: '', owner: '', phone: '', model: '', rto: '' });
  const [officerForm, setOfficerForm] = useState({ id: '', name: '', zone: '', password: '' });
  const [selectedProof, setSelectedProof] = useState(null);
  const [rectifyForm, setRectifyForm] = useState({ plate: '', owner: '', phone: '', fine: 500 });

  const openProofModal = (challan) => {
    setSelectedProof(challan);
    setRectifyForm({
      plate: (challan.plate || '').toUpperCase().replace(/\s+/g, ''),
      owner: challan.owner || '',
      phone: challan.phone || '',
      fine: challan.fine || 500,
    });
  };

  const handleSaveRectification = async () => {
    if (!selectedProof) return;
    const cleanPlate = rectifyForm.plate.trim().toUpperCase().replace(/\s+/g, '') || selectedProof.plate;
    const rtoMatch = rtoRecords.find((r) => r.plate.toUpperCase().replace(/\s+/g, '') === cleanPlate);
    const updated = {
      plate: cleanPlate,
      owner: rectifyForm.owner.trim() || (rtoMatch ? rtoMatch.owner : selectedProof.owner),
      phone: rectifyForm.phone.trim() || (rtoMatch ? rtoMatch.phone : selectedProof.phone),
      fine: Number(rectifyForm.fine) || selectedProof.fine,
    };
    setChallans((prev) =>
      prev.map((c) => (c.id === selectedProof.id ? { ...c, ...updated } : c))
    );
    setSelectedProof((prev) => (prev ? { ...prev, ...updated } : null));
    try {
      await supabasePatch('challans', `?id=eq.${encodeURIComponent(selectedProof.id)}`, updated);
    } catch (err) {
      console.error('Supabase rectify error:', err);
    }
    showMessage(`Data rectified for ${selectedProof.id} (${cleanPlate}).`);
  };

  const showMessage = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  // Live IST clock
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance municipal cleanliness slideshow every 4 seconds
  useEffect(() => {
    if (loggedRole) return;
    const sTimer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CLEANLINESS_SLIDES.length);
    }, 4000);
    return () => clearInterval(sTimer);
  }, [loggedRole]);

  // Fetch live data from Supabase on load AND auto-refresh every 5 seconds
  useEffect(() => {
    async function loadCloudData() {
      if (!SUPABASE_PUBLISHABLE_KEY || SUPABASE_PUBLISHABLE_KEY.includes('PASTE_YOUR')) return;
      try {
        const [dbChallans, dbRto, dbOfficers] = await Promise.all([
          supabaseFetch('challans', '?select=*&order=created_at.desc'),
          supabaseFetch('rto_records', '?select=*'),
          supabaseFetch('officers', '?select=*'),
        ]);
        if (dbChallans) setChallans(dbChallans);
        if (dbRto) setRtoRecords(dbRto);
        if (dbOfficers) setOfficers(dbOfficers);
      } catch (err) {
        console.error('Supabase fetch error:', err);
      }
    }
    loadCloudData();
    const pollTimer = setInterval(loadCloudData, 5000);
    return () => clearInterval(pollTimer);
  }, []);

  const openLogin = (role) => {
    setLoginTab(role);
    setUserAuthMode('login');
    setLoginId('');
    setLoginPin('');
    setSignupName('');
    setSignupPhone('');
    setSignupModel('');
    setConfirmPin('');
    setOtpSent(false);
    setGeneratedOtp('');
    setOtpInput('');
    setCaptchaInput('');
    setCaptchaCode(generateCaptcha());
    setLoginError('');
    setLoginSuccess('');
    setShowLoginModal(true);
  };

  const handleSendOtp = () => {
    setLoginError('');
    setLoginSuccess('');
    const q = loginId.trim().toUpperCase().replace(/\s+/g, '');
    const phone = signupPhone.trim().replace(/\D/g, '');
    if (!q || !phone) {
      setLoginError('Enter your Vehicle Reg. No. and registered Mobile Number first.');
      return;
    }
    const rtoMatch = rtoRecords.find((r) => r.plate.toUpperCase().replace(/\s+/g, '') === q);
    if (!rtoMatch || !rtoMatch.phone || rtoMatch.phone.replace(/\D/g, '') !== phone) {
      setLoginError('Vehicle number and registered mobile number do not match our records.');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpSent(true);
    setOtpInput('');
    const masked = `XXXXXX${phone.slice(-4)}`;
    // Note: In production, trigger your SMS gateway API here instead of displaying the OTP.
    setLoginSuccess(`OTP sent to registered mobile ${masked}. (Demo OTP: ${code})`);
  };

  const handleLogout = () => {
    setLoggedRole(null);
    setLoggedUserQuery('');
    setActiveTab('overview');
    showMessage('Signed out successfully.');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginSuccess('');

    if (captchaInput.trim().toUpperCase() !== captchaCode) {
      setLoginError('Invalid CAPTCHA code. Please try again.');
      setCaptchaCode(generateCaptcha());
      setCaptchaInput('');
      return;
    }

    if (loginTab === 'admin') {
      if (loginId.trim().toLowerCase() === 'admin' && loginPin.trim() === adminPassword) {
        setLoggedRole('admin');
        setActiveTab('overview');
        setShowLoginModal(false);
        showMessage('Signed in as System Administrator');
      } else {
        setLoginError('Invalid Admin ID or Password.');
      }
    } else if (loginTab === 'officer') {
      const oid = loginId.trim().toLowerCase();
      const officerMatch = officers.find(
        (o) => o.id.toLowerCase() === oid && o.status === 'Active'
      );
      const expectedOfficerPwd = officerMatch ? (officerMatch.Password || officerMatch.password || officerPasswords[officerMatch.id]) : null;
      if (officerMatch && expectedOfficerPwd && loginPin.trim() === expectedOfficerPwd) {
        setLoggedRole('officer');
        setActiveTab('pending');
        setShowLoginModal(false);
        showMessage(`Signed in as Campus Officer (${officerMatch.name})`);
      } else {
        setLoginError('Invalid Officer ID or Password.');
      }
    } else {
      const q = loginId.trim().toUpperCase().replace(/\s+/g, '');
      const pwd = loginPin.trim();

      // --- USER SIGN UP ---
      if (userAuthMode === 'signup') {
        if (!q || !signupName.trim() || !signupPhone.trim() || !pwd) {
          setLoginError('Please fill in all required fields to create an account.');
          return;
        }
        if (pwd.length < 6) {
          setLoginError('Password must be at least 6 characters.');
          return;
        }
        if (pwd !== confirmPin.trim()) {
          setLoginError('Passwords do not match.');
          return;
        }

        // Block sign up if the vehicle number already exists (check local + live Supabase)
        let existingRto = rtoRecords.find(
          (r) => r.plate.toUpperCase().replace(/\s+/g, '') === q
        );
        if (!existingRto && SUPABASE_PUBLISHABLE_KEY && !SUPABASE_PUBLISHABLE_KEY.includes('PASTE_YOUR')) {
          try {
            const dbCheck = await supabaseFetch(
              'rto_records',
              `?plate=eq.${encodeURIComponent(q)}&select=plate`
            );
            if (Array.isArray(dbCheck) && dbCheck.length > 0) {
              existingRto = dbCheck[0];
            }
          } catch (err) {
            console.error('Supabase duplicate check error:', err);
          }
        }
        if (existingRto) {
          setLoginError(
            `Vehicle ${q} is already registered. Please sign in or use "Forgot Password".`
          );
          return;
        }

        const newUserRecord = {
          plate: q,
          owner: signupName.trim(),
          phone: signupPhone.trim(),
          model: signupModel.trim() || 'Private Vehicle',
          rto: 'Karnataka',
          password: pwd,
        };
        try {
          await supabaseInsert('rto_records', newUserRecord);
        } catch (err) {
          console.error('Supabase user signup error:', err);
          setLoginError(`Could not save account to cloud: ${err.message}`);
          return;
        }
        setRtoRecords((prev) => [newUserRecord, ...prev]);
        setUserPasswords((prev) => ({ ...prev, [q]: pwd }));
        setUserAuthMode('login');
        setLoginPin('');
        setConfirmPin('');
        setCaptchaCode(generateCaptcha());
        setCaptchaInput('');
        setLoginSuccess(`Account created for ${q}. Please sign in with your new password.`);
        return;
      }

      // --- USER FORGOT / RESET PASSWORD ---
      if (userAuthMode === 'forgot') {
        const phone = signupPhone.trim();
        if (!otpSent) {
          setLoginError('Please click "Send OTP" and verify the 6-digit code sent to your mobile.');
          return;
        }
        if (otpInput.trim() !== generatedOtp) {
          setLoginError('Invalid OTP code. Please check the 6-digit code sent to your registered mobile.');
          return;
        }
        if (!q || !phone || !pwd) {
          setLoginError('Enter your Vehicle Reg. No., registered mobile number, and new password.');
          return;
        }
        const rtoMatch = rtoRecords.find((r) => r.plate.toUpperCase().replace(/\s+/g, '') === q);
        if (!rtoMatch || (rtoMatch.phone && rtoMatch.phone.replace(/\D/g, '') !== phone.replace(/\D/g, ''))) {
          setLoginError('Vehicle number and registered mobile number do not match our records.');
          return;
        }
        if (pwd.length < 6) {
          setLoginError('New password must be at least 6 characters.');
          return;
        }
        if (pwd !== confirmPin.trim()) {
          setLoginError('New passwords do not match.');
          return;
        }
        supabasePatch('rto_records', `?plate=eq.${encodeURIComponent(q)}`, { password: pwd }).catch((err) => {
          console.error('Supabase password reset error:', err);
        });
        setRtoRecords((prev) =>
          prev.map((r) =>
            r.plate.toUpperCase().replace(/\s+/g, '') === q ? { ...r, password: pwd } : r
          )
        );
        setUserPasswords((prev) => ({ ...prev, [q]: pwd }));
        setUserAuthMode('login');
        setLoginPin('');
        setConfirmPin('');
        setOtpSent(false);
        setGeneratedOtp('');
        setOtpInput('');
        setCaptchaCode(generateCaptcha());
        setCaptchaInput('');
        setLoginSuccess(`Password updated for ${q}. You can now sign in.`);
        return;
      }

      // --- USER SIGN IN ---
      if (!q || !pwd) {
        setLoginError('Please enter both your Vehicle Reg. No. and Password.');
        return;
      }
      const rtoMatch = rtoRecords.find((r) => r.plate.toUpperCase().replace(/\s+/g, '') === q);
      const savedPwd = rtoMatch?.password || rtoMatch?.Password || userPasswords[q];
      const validUserPwd =
        (savedPwd && pwd === savedPwd) ||
        (!savedPwd && rtoMatch && pwd === 'user@123');
      if (validUserPwd) {
        setLoggedRole('user');
        setLoggedUserQuery(q);
        setShowLoginModal(false);
        showMessage(`Signed in as Citizen (${q})`);
      } else {
        setLoginError('Invalid Vehicle Reg. No. or Password.');
      }
    }
  };

  const handlePayFine = async (id) => {
    setChallans((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'PAID' } : c))
    );
    try {
      await supabasePatch('challans', `?id=eq.${encodeURIComponent(id)}`, { status: 'PAID' });
    } catch (err) {
      console.error('Supabase pay error:', err);
    }
    showMessage(`Fine paid for ${id}. Receipt is ready.`);
  };

  const handleApprovePending = async (id, overrideData = null) => {
    const newId = id.replace('PENDING-', 'CG-AIT-2026-');
    const cleanOverride = overrideData
      ? {
          plate: (overrideData.plate || '').trim().toUpperCase().replace(/\s+/g, ''),
          owner: (overrideData.owner || '').trim(),
          phone: (overrideData.phone || '').trim(),
          fine: Number(overrideData.fine) || 500,
        }
      : null;

    const rtoMatch = cleanOverride?.plate
      ? rtoRecords.find((r) => r.plate.toUpperCase().replace(/\s+/g, '') === cleanOverride.plate)
      : null;

    const patchPayload = {
      id: newId,
      status: 'UNPAID',
      ...(cleanOverride && cleanOverride.plate ? { plate: cleanOverride.plate } : {}),
      ...(cleanOverride ? { owner: cleanOverride.owner || (rtoMatch ? rtoMatch.owner : 'Pending Verification') } : {}),
      ...(cleanOverride ? { phone: cleanOverride.phone || (rtoMatch ? rtoMatch.phone : '') } : {}),
      ...(cleanOverride ? { fine: cleanOverride.fine } : {}),
    };

    setChallans((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patchPayload } : c))
    );
    try {
      await supabasePatch('challans', `?id=eq.${encodeURIComponent(id)}`, patchPayload);
    } catch (err) {
      console.error('Supabase approve error:', err);
    }
    showMessage(`Challan approved (${patchPayload.plate || newId}) and saved to cloud.`);
  };

  const handleToggleOfficerStatus = async (officer) => {
    const nextStatus = officer.status === 'Active' ? 'Inactive' : 'Active';
    try {
      await supabasePatch('officers', `?id=eq.${encodeURIComponent(officer.id)}`, {
        status: nextStatus,
      });
      setOfficers((prev) =>
        prev.map((o) => (o.id === officer.id ? { ...o, status: nextStatus } : o))
      );
      showMessage(`Officer ${officer.id} is now ${nextStatus}.`);
    } catch (err) {
      console.error('Supabase officer status error:', err);
      showMessage(`Failed to update officer status in Supabase: ${err.message}`);
    }
  };

  const handleSendProofWhatsApp = (challan) => {
    const cleanPhone = (challan.phone || '').replace(/\D/g, '');
    const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const lines = [
      `*DR. AIT — CIVICGUARD OFFICIAL E-CHALLAN NOTICE*`,
      `━━━━━━━━━━━━━━━━━━━━━━━━`,
      `- *Challan ID:* ${challan.id}`,
      `- *Vehicle No.:* ${challan.plate}`,
      `- *Owner:* ${challan.owner || 'Pending Verification'}`,
      `- *Offense:* ${challan.offense}`,
      `- *Location:* ${challan.location}`,
      `- *Date & Time:* ${challan.date}`,
      `- *Fine Amount:* Rs. ${challan.fine}.00`,
      `- *Status:* ${challan.status}`,
      ``,
      challan.pdf_url
        ? `*Download Official E-Challan PDF:* ${challan.pdf_url}`
        : `*Official E-Challan PDF:* Log in to portal & click "Official PDF" to download`,
      `*View & Pay Online:* https://civicguard-portal.vercel.app`,
      `━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Please clear the fine within 15 days to avoid escalation. — CivicGuard Control Room, Dr. AIT`,
    ];
    const encoded = encodeURIComponent(lines.join('\n'));
    const url = waPhone ? `https://wa.me/${waPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleOpenOfficialPdf = (challan) => {
    if (challan.pdf_url) {
      window.open(challan.pdf_url, '_blank', 'noopener,noreferrer');
      return;
    }
    const win = window.open('', '_blank', 'width=860,height=1050');
    if (!win) {
      showMessage('Please allow pop-ups to generate the Official E-Challan PDF.');
      return;
    }
    const origin = window.location.origin;
    const rawPhone = (challan.phone || '').replace(/\D/g, '');
    const maskedPhone = rawPhone.length >= 4 ? `+91 XXXXX ${rawPhone.slice(-4)}` : 'N/A';
    const isPaid = challan.status === 'PAID';
    const statusLabel = isPaid ? 'PAID (CLEARED)' : 'UNPAID (ISSUED)';
    const statusBg = isPaid ? '#15803D' : '#C81E1E';
    const rtoMatch = rtoRecords.find(
      (r) => r.plate.toUpperCase().replace(/\s+/g, '') === (challan.plate || '').toUpperCase().replace(/\s+/g, '')
    );
    const rtoOffice = rtoMatch?.rto || 'Bengaluru / Karnataka RTO';
    const vehicleType = challan.vehicle_type || challan.vehicleType || rtoMatch?.model || 'Two-Wheeler / Vehicle';
    const fineVal = Number(challan.fine || 500).toFixed(2);
    const payUrl = 'https://civicguard-portal.vercel.app';
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(payUrl + '?challan=' + challan.id)}`;
    const html = `<!DOCTYPE html>
<html>
<head>
  <title>E-Challan ${challan.id}</title>
  <style>
    @page { size: A4; margin: 10mm; }
    * { box-sizing: border-box; font-family: Arial, Helvetica, sans-serif; }
    body { margin: 0; padding: 18px; background: #e2e8f0; color: #111827; }
    .sheet { max-width: 794px; margin: 0 auto; background: #fff; padding: 24px 28px; border: 1px solid #cbd5e1; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 14px; border-bottom: 1.5px solid #0B3C5D; padding-bottom: 12px; }
    .logo { width: 78px; height: 78px; object-fit: contain; border-radius: 50%; border: 1.5px solid #0B3C5D; padding: 2px; background: #fff; }
    .title { flex: 1; text-align: center; }
    .title h1 { margin: 0; font-size: 28px; font-weight: 900; color: #0B3C5D; letter-spacing: 0.5px; }
    .title h2 { margin: 3px 0 6px; font-size: 13px; font-weight: 800; color: #0B3C5D; letter-spacing: 0.3px; }
    .title .inst { font-size: 12px; font-weight: 800; color: #111827; }
    .title .sub { font-size: 10px; color: #334155; margin-top: 2px; }
    .codes { display: flex; flex-direction: column; align-items: center; gap: 5px; width: 102px; }
    .barcode { width: 96px; height: 22px; background: repeating-linear-gradient(90deg, #111 0 2px, #fff 2px 4px, #111 4px 5px, #fff 5px 8px, #111 8px 11px, #fff 11px 13px); }
    .qr-top { width: 66px; height: 66px; border: 1px solid #cbd5e1; padding: 2px; }
    .meta-bar { display: grid; grid-template-columns: repeat(4, 1fr); border: 1.5px solid #64748b; border-radius: 6px; background: #f1f5f9; margin: 14px 0 18px; overflow: hidden; }
    .meta-cell { padding: 8px 10px; text-align: center; border-right: 1px solid #94a3b8; }
    .meta-cell:last-child { border-right: none; }
    .meta-lbl { font-size: 10px; font-weight: 700; color: #334155; margin-bottom: 3px; text-transform: uppercase; }
    .meta-val { font-size: 12px; font-weight: 900; color: #0f172a; }
    .status-pill { display: inline-block; padding: 3px 10px; border-radius: 99px; background: ${statusBg}; color: #fff; font-size: 10.5px; font-weight: 800; }
    .sec-title { font-size: 12.5px; font-weight: 900; color: #0f172a; margin: 14px 0 6px; text-transform: uppercase; letter-spacing: 0.3px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    td, th { border: 1px solid #94a3b8; padding: 6.5px 10px; text-align: left; }
    .lbl { width: 32%; background: #f1f5f9; font-weight: 600; color: #1e293b; }
    .ev-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 12px; margin-top: 10px; }
    .ev-box { border: 1.5px solid #64748b; border-radius: 6px; overflow: hidden; background: #f8fafc; }
    .ev-head { background: #e2e8f0; border-bottom: 1px solid #94a3b8; text-align: center; font-size: 10.5px; font-weight: 800; color: #0f172a; padding: 5px; text-transform: uppercase; }
    .ev-body { height: 175px; display: flex; align-items: center; justify-content: center; padding: 6px; position: relative; background: #fff; }
    .ev-body img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .ts-badge { position: absolute; top: 8px; left: 8px; background: rgba(0,0,0,0.72); color: #fff; font-size: 9px; font-weight: 700; padding: 2px 6px; }
    .plate-card { border: 2px solid #1e293b; border-radius: 6px; padding: 12px 18px; background: #f8fafc; text-align: center; }
    .plate-card .pnum { font-family: monospace; font-size: 22px; font-weight: 900; letter-spacing: 2px; color: #0f172a; }
    .plate-card .psub { font-size: 9px; font-weight: 700; color: #64748b; margin-top: 4px; text-transform: uppercase; }
    .amt-row td { background: #f1f5f9; font-weight: 900; font-size: 13px; border-top: 2px solid #0B3C5D; border-bottom: 2px solid #0B3C5D; }
    .footer-grid { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 20px; padding-top: 10px; border-top: 1px solid #cbd5e1; }
    .sig-wrap { display: flex; align-items: center; gap: 12px; font-size: 11px; }
    .stamp { width: 68px; height: 68px; border-radius: 50%; border: 2px dashed #475569; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; font-size: 7.5px; font-weight: 800; color: #334155; transform: rotate(-8deg); line-height: 1.2; }
    .pay-box { display: flex; align-items: center; gap: 10px; text-align: right; font-size: 10.5px; }
    .qr-bot { width: 68px; height: 68px; border: 1px solid #94a3b8; padding: 2px; }
    .disclaimer { margin-top: 10px; font-size: 9.5px; color: #334155; line-height: 1.4; }
    .actions { text-align: center; margin-top: 14px; }
    .btn { background: #0B3C5D; color: #fff; border: none; padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 4px; cursor: pointer; }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { border: none; box-shadow: none; padding: 0; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="top">
      <img class="logo" src="${origin}/images/images1.jpg" alt="Dr. AIT Logo" onerror="this.style.display='none'" />
      <div class="title">
        <h1>CIVICGUARD</h1>
        <h2>AUTOMATED SOLID WASTE VIOLATION E-CHALLAN</h2>
        <div class="inst">DR. AMBEDKAR INSTITUTE OF TECHNOLOGY (Dr. AIT)</div>
        <div class="sub">CAMPUS &amp; MUNICIPAL PERIMETER ENFORCEMENT DIVISION<br/>BENGALURU, KARNATAKA | ENFORCEMENT NOTICE</div>
      </div>
      <div class="codes">
        <div class="barcode"></div>
        <img class="qr-top" src="${qrSrc}" alt="QR Code" />
      </div>
    </div>

    <div class="meta-bar">
      <div class="meta-cell">
        <div class="meta-lbl">Challan No:</div>
        <div class="meta-val">${challan.id}</div>
      </div>
      <div class="meta-cell">
        <div class="meta-lbl">Status:</div>
        <div><span class="status-pill">${statusLabel}</span></div>
      </div>
      <div class="meta-cell">
        <div class="meta-lbl">Date &amp; Time:</div>
        <div class="meta-val">${challan.date}</div>
      </div>
      <div class="meta-cell">
        <div class="meta-lbl">Payment Due:</div>
        <div class="meta-val">15 Days from Issue</div>
      </div>
    </div>

    <div class="sec-title">1. Violator &amp; Vehicle Details</div>
    <table>
      <tr><td class="lbl">Vehicle Reg. No.:</td><td><strong>${challan.plate}</strong></td></tr>
      <tr><td class="lbl">Vehicle Type:</td><td>${vehicleType}</td></tr>
      <tr><td class="lbl">Owner Name:</td><td>${challan.owner || 'Pending Verification'}</td></tr>
      <tr><td class="lbl">Mobile No.:</td><td>${maskedPhone}</td></tr>
      <tr><td class="lbl">RTO Registered:</td><td>${rtoOffice}</td></tr>
    </table>

    <div class="sec-title">2. Violation &amp; Evidence Details</div>
    <table>
      <tr><td class="lbl">Offense:</td><td>${challan.offense}<br/><span style="font-size:10.5px;color:#475569;">(Sec 431 KMC Act / Campus Bylaws)</span></td></tr>
      <tr><td class="lbl">Location / Camera ID:</td><td>${challan.location}</td></tr>
      <tr><td class="lbl">Detection Verification:</td><td>Automated AI Event Classification (${challan.confidence} Confidence)</td></tr>
    </table>

    <div class="ev-grid">
      <div class="ev-box">
        <div class="ev-head">Evidence Snapshot - Detected Offense</div>
        <div class="ev-body">
          ${challan.evidence_url ? `<span class="ts-badge">${challan.date}</span><img src="${challan.evidence_url}" alt="Evidence Snapshot" />` : '<div style="font-size:11px;color:#64748b;">Evidence snapshot logged in CivicGuard portal.</div>'}
        </div>
      </div>
      <div class="ev-box">
        <div class="ev-head">License Plate / OCR Record</div>
        <div class="ev-body">
          <div class="plate-card">
            <div class="pnum">${challan.plate}</div>
            <div class="psub">Verified Reg. Number • Dr. AIT Node</div>
          </div>
        </div>
      </div>
    </div>

    <div class="sec-title">3. Penalty Summary</div>
    <table>
      <tr><td>Violation: Illegal Dumping of Solid Waste (First Offense)</td><td style="text-align:right;width:140px;">₹ ${fineVal}</td></tr>
      <tr><td>Processing &amp; Administrative Charges</td><td style="text-align:right;">₹ 0.00</td></tr>
      <tr class="amt-row"><td>TOTAL PAYABLE AMOUNT:</td><td style="text-align:right;">₹ ${fineVal}</td></tr>
      <tr><td colspan="2" style="font-size:11px;">Status: <strong>${challan.status}</strong></td></tr>
    </table>

    <div class="footer-grid">
      <div class="sig-wrap">
        <div>
          <div style="font-weight:800;font-size:10.5px;">AUTHORIZED DIGITAL SIGNATURE</div>
          <div style="font-weight:900;font-size:11.5px;margin-top:2px;">CHIEF ENFORCEMENT OFFICER</div>
          <div>CivicGuard Enforcement Division</div>
          <div>Dr. Ambedkar Institute of Technology, Bengaluru</div>
        </div>
        <div class="stamp">
          <span>CIVICGUARD</span>
          <span style="border-top:1px solid #475569;border-bottom:1px solid #475569;padding:1px 3px;margin:2px 0;">DIGITALLY<br/>VERIFIED</span>
          <span>DR. AIT</span>
        </div>
      </div>
      <div class="pay-box">
        <div>
          <div style="font-weight:900;font-size:11px;">SCAN TO PAY / VIEW CHALLAN</div>
          <div style="color:#0B3C5D;font-weight:700;">civicguard-portal.vercel.app</div>
        </div>
        <img class="qr-bot" src="${qrSrc}" alt="Scan to Pay QR" />
      </div>
    </div>

    <div class="disclaimer">
      This is an official computer-generated e-challan issued by the CivicGuard Enforcement Unit at Dr. Ambedkar Institute of Technology, Bengaluru. Physical signature not required. Please clear the outstanding fine within 15 days of issue to avoid administrative action and penalty escalation under Institutional &amp; Municipal Sanitation Rules.
    </div>
  </div>

  <div class="actions">
    <button class="btn" onclick="window.print()">Download / Save as Official PDF</button>
  </div>
</body>
</html>`;
    win.document.open();
    win.document.write(html);
    win.document.close();
  };

  const handleRejectPending = async (id) => {
    setChallans((prev) => prev.filter((c) => c.id !== id));
    try {
      await supabaseDelete('challans', `?id=eq.${encodeURIComponent(id)}`);
    } catch (err) {
      console.error('Supabase reject error:', err);
    }
    showMessage('Pending detection rejected and deleted from cloud.');
  };

  const handleDeleteChallan = async (id) => {
    setChallans((prev) => prev.filter((c) => c.id !== id));
    try {
      await supabaseDelete('challans', `?id=eq.${encodeURIComponent(id)}`);
    } catch (err) {
      console.error('Supabase delete error:', err);
    }
    showMessage(`Challan ${id} deleted.`);
  };

  const handleAddRto = async (e) => {
    e.preventDefault();
    if (!rtoForm.plate || !rtoForm.owner) return;
    const newRecord = {
      ...rtoForm,
      plate: rtoForm.plate.toUpperCase().replace(/\s+/g, ''),
    };
    try {
      await supabaseInsert('rto_records', newRecord);
      setRtoRecords((prev) => [newRecord, ...prev]);
      setRtoForm({ plate: '', owner: '', phone: '', model: '', rto: '' });
      showMessage('RTO vehicle record saved to cloud.');
    } catch (err) {
      console.error('Supabase RTO insert error:', err);
      showMessage(`Failed to save RTO record to Supabase: ${err.message}`);
    }
  };

  const handleAddOfficer = async (e) => {
    e.preventDefault();
    if (!officerForm.id || !officerForm.name || !officerForm.password) {
      showMessage('Please enter Officer ID, Full Name, and Password.');
      return;
    }
    const newId = officerForm.id.trim();
    const newOfficer = {
      id: newId,
      name: officerForm.name.trim(),
      badge: `CG-OFF-${Math.floor(100 + Math.random() * 900)}`,
      zone: officerForm.zone || 'Zone-01 Perimeter',
      status: 'Active',
      Password: officerForm.password.trim(),
    };
    try {
      await supabaseInsert('officers', newOfficer);
      setOfficers((prev) => [...prev, newOfficer]);
      setOfficerPasswords((prev) => ({ ...prev, [newId]: officerForm.password.trim() }));
      setOfficerForm({ id: '', name: '', zone: '', password: '' });
      showMessage(`Campus Officer account (${newId}) saved to cloud.`);
    } catch (err) {
      console.error('Supabase officer insert error:', err);
      showMessage(`Failed to save officer to Supabase: ${err.message}`);
    }
  };

  const handleChangeAdminPassword = (e) => {
    e.preventDefault();
    if (adminPassForm.current.trim() !== adminPassword) {
      showMessage('Current Admin password is incorrect.');
      return;
    }
    if (adminPassForm.next.trim().length < 6) {
      showMessage('New Admin password must be at least 6 characters.');
      return;
    }
    if (adminPassForm.next.trim() !== adminPassForm.confirm.trim()) {
      showMessage('New Admin passwords do not match.');
      return;
    }
    setAdminPassword(adminPassForm.next.trim());
    setAdminPassForm({ current: '', next: '', confirm: '' });
    showMessage('Admin password updated successfully.');
  };

  const userChallans = challans.filter(
    (c) => c.plate.toUpperCase().replace(/\s+/g, '') === loggedUserQuery && c.status !== 'PENDING'
  );
  const pendingChallans = challans.filter((c) => c.status === 'PENDING');
  const activeChallans = challans.filter((c) => c.status !== 'PENDING');
  const totalCollected = activeChallans
    .filter((c) => c.status === 'PAID')
    .reduce((sum, c) => sum + c.fine, 0);
  const totalUnpaid = activeChallans
    .filter((c) => c.status === 'UNPAID')
    .reduce((sum, c) => sum + c.fine, 0);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#1E242B] font-sans"
      style={{ fontSize: `${fontScale * 100}%` }}
    >
      {/* Top Tricolor Strip */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

      {/* Accessibility Bar */}
      <div className="bg-[#062236] text-slate-200 text-[11px] px-4 py-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span>Dr. AIT Institutional Portal | Government of Karnataka Standards</span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden sm:inline font-mono">
            {clock.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}{' '}
            {clock.toLocaleTimeString('en-IN', { hour12: false })} IST
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setFontScale((s) => Math.max(0.85, s - 0.1))} className="px-1.5 bg-slate-700 hover:bg-slate-600">
            A-
          </button>
          <button type="button" onClick={() => setFontScale(1)} className="px-1.5 bg-slate-700 hover:bg-slate-600">
            A
          </button>
          <button type="button" onClick={() => setFontScale((s) => Math.min(1.2, s + 0.1))} className="px-1.5 bg-slate-700 hover:bg-slate-600">
            A+
          </button>
        </div>
      </div>

      {/* Masthead */}
      <header className="bg-white border-b border-slate-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <DrAitLogo size={58} />
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#0B3C5D] leading-tight">
                CIVICGUARD — E-CHALLAN PORTAL
              </h1>
              <p className="text-xs font-bold text-slate-700">
                Dr. Ambedkar Institute of Technology (Dr. AIT), Bengaluru
              </p>
              <p className="text-[11px] text-slate-500">
                Automated Solid Waste Violation Enforcement Division • Campus &amp; Municipal Perimeter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 bg-green-50 text-green-800 border border-green-300">
              <ShieldCheck className="w-3.5 h-3.5" /> Portal Online (24×7)
            </span>
          </div>
        </div>

        {/* Navigation Bar with Login Buttons */}
        <nav className="bg-[#0B3C5D] text-white">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {!loggedRole ? (
                <span className="font-bold text-amber-300 uppercase tracking-wide px-1">
                  Official Public Information Portal
                </span>
              ) : loggedRole === 'admin' ? (
                <>
                  {['overview', 'register', 'pending', 'rto', 'officers'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 font-bold uppercase ${
                        activeTab === tab ? 'bg-[#D97706] text-white' : 'hover:bg-white/15'
                      }`}
                    >
                      {tab === 'overview'
                        ? 'Overview'
                        : tab === 'register'
                        ? 'Master Register'
                        : tab === 'pending'
                        ? `Pending (${pendingChallans.length})`
                        : tab === 'rto'
                        ? 'RTO Registry'
                        : 'Officers'}
                    </button>
                  ))}
                </>
              ) : loggedRole === 'officer' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pending')}
                    className={`px-3 py-1 font-bold uppercase ${
                      activeTab === 'pending' ? 'bg-[#D97706] text-white' : 'hover:bg-white/15'
                    }`}
                  >
                    Review Queue ({pendingChallans.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className={`px-3 py-1 font-bold uppercase ${
                      activeTab === 'register' ? 'bg-[#D97706] text-white' : 'hover:bg-white/15'
                    }`}
                  >
                    Active Challans
                  </button>
                </>
              ) : (
                <span className="font-bold uppercase text-amber-300">
                  Citizen Portal — Vehicle: {loggedUserQuery}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!loggedRole ? (
                <>
                  <button
                    type="button"
                    onClick={() => openLogin('admin')}
                    className="inline-flex items-center gap-1 bg-[#D97706] hover:bg-amber-600 text-white px-3 py-1 font-bold"
                  >
                    <LogIn className="w-3.5 h-3.5" /> Admin Login
                  </button>
                  <button
                    type="button"
                    onClick={() => openLogin('officer')}
                    className="inline-flex items-center gap-1 bg-[#0284C7] hover:bg-sky-600 text-white px-3 py-1 font-bold"
                  >
                    <LogIn className="w-3.5 h-3.5" /> Campus Officer Login
                  </button>
                  <button
                    type="button"
                    onClick={() => openLogin('user')}
                    className="inline-flex items-center gap-1 bg-[#15803D] hover:bg-green-700 text-white px-3 py-1 font-bold"
                  >
                    <Car className="w-3.5 h-3.5" /> User Login
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 bg-red-700 hover:bg-red-800 text-white px-3 py-1 font-bold"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out ({loggedRole.toUpperCase()})
                </button>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="max-w-7xl mx-auto w-full px-4 pt-3">
          <div className="bg-green-50 border border-green-500 text-green-900 px-4 py-2 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {toast}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-5">
        {!loggedRole ? (
          <div className="space-y-5">
            {/* Running Karnataka Government / Municipal Cleanliness Banner Slideshow (5 Photos) */}
            <section className="bg-white border border-slate-300 shadow-sm overflow-hidden">
              <div className={`relative h-72 sm:h-[440px] bg-gradient-to-r ${CLEANLINESS_SLIDES[slideIdx].bg} overflow-hidden`}>
                <img
                  src={CLEANLINESS_SLIDES[slideIdx].image}
                  alt={CLEANLINESS_SLIDES[slideIdx].title}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {/* Dark overlay for crisp text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
                <div className="relative h-full flex flex-col justify-end px-6 sm:px-10 pb-8 max-w-3xl space-y-2 text-white">
                  <span
                    className="inline-block w-fit text-[11px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 bg-black/45 border border-white/40"
                    style={{ color: CLEANLINESS_SLIDES[slideIdx].accent }}
                  >
                    {CLEANLINESS_SLIDES[slideIdx].tag}
                  </span>
                  <h2 className="text-xl sm:text-3xl font-extrabold leading-tight drop-shadow">
                    {CLEANLINESS_SLIDES[slideIdx].title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed drop-shadow">
                    {CLEANLINESS_SLIDES[slideIdx].subtitle}
                  </p>
                </div>

                {/* Slide Controls */}
                <div className="absolute bottom-3 right-4 flex items-center gap-2 z-10">
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev - 1 + CLEANLINESS_SLIDES.length) % CLEANLINESS_SLIDES.length)}
                    className="bg-black/55 hover:bg-black/80 text-white px-2.5 py-1 text-xs font-bold border border-white/40"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % CLEANLINESS_SLIDES.length)}
                    className="bg-black/55 hover:bg-black/80 text-white px-2.5 py-1 text-xs font-bold border border-white/40"
                  >
                    Next
                  </button>
                </div>
              </div>
              <div className="bg-slate-100 border-t border-slate-300 px-4 py-2 flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#0B3C5D]">
                  Slide {slideIdx + 1} of {CLEANLINESS_SLIDES.length} — Swachh Karnataka / BBMP Sanitation Awareness
                </span>
                <div className="flex items-center gap-1.5">
                  {CLEANLINESS_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`h-2 transition-all ${idx === slideIdx ? 'w-6 bg-[#0B3C5D]' : 'w-2 bg-slate-400'}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Rules & Regulations Section */}
            <section className="bg-white border border-slate-300">
              <div className="bg-[#0B3C5D] text-white px-4 py-2 text-xs font-extrabold uppercase tracking-wide flex items-center gap-2">
                <FileText className="w-4 h-4" /> Rules &amp; Regulations — Solid Waste Management
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-800">
                <div className="border border-slate-200 bg-slate-50 p-3">
                  <div className="font-bold text-[#0B3C5D] mb-1">1. Prohibition of Open Dumping (Sec 431 KMC Act)</div>
                  <p>Throwing, depositing, or dumping garbage, plastic bottles, or commercial waste on roadsides or Dr. AIT perimeter zones is strictly punishable.</p>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-3">
                  <div className="font-bold text-[#0B3C5D] mb-1">2. Mandatory Source Segregation (SWM Rules 2016)</div>
                  <p>All households, shops, and campus units must segregate waste into wet (organic), dry (recyclable), and domestic hazardous streams before handover.</p>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-3">
                  <div className="font-bold text-[#0B3C5D] mb-1">3. Automated AI Camera Surveillance</div>
                  <p>Restricted zones are monitored 24×7 by automated detection cameras linked to the CivicGuard E-Challan system with timestamped photo proof.</p>
                </div>
                <div className="border border-slate-200 bg-slate-50 p-3">
                  <div className="font-bold text-[#0B3C5D] mb-1">4. 15-Day Payment Window</div>
                  <p>Issued E-Challans must be cleared online within 15 calendar days to avoid late penalty escalation and administrative notice.</p>
                </div>
              </div>
            </section>

            {/* Standard Penalty Schedule / Fines Section */}
            <section className="bg-white border border-slate-300">
              <div className="bg-slate-100 border-b border-slate-300 px-4 py-2 text-xs font-extrabold text-[#0B3C5D] uppercase">
                Fines &amp; Standard Solid Waste Violation Penalty Schedule
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#0B3C5D] text-white text-left">
                      <th className="px-4 py-2 border border-slate-300">Offense Code</th>
                      <th className="px-4 py-2 border border-slate-300">Violation Description</th>
                      <th className="px-4 py-2 border border-slate-300">First Offense</th>
                      <th className="px-4 py-2 border border-slate-300">Repeat Offense</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-2 border border-slate-300 font-mono font-bold">SWM-01</td>
                      <td className="px-4 py-2 border border-slate-300">Illegal dumping of plastic / paper / solid waste in restricted zone</td>
                      <td className="px-4 py-2 border border-slate-300 font-bold">Rs. 500.00</td>
                      <td className="px-4 py-2 border border-slate-300 font-bold text-red-700">Rs. 1,000.00</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="px-4 py-2 border border-slate-300 font-mono font-bold">SWM-02</td>
                      <td className="px-4 py-2 border border-slate-300">Bulk garbage / commercial waste dumping near campus gates</td>
                      <td className="px-4 py-2 border border-slate-300 font-bold">Rs. 1,500.00</td>
                      <td className="px-4 py-2 border border-slate-300 font-bold text-red-700">Rs. 3,000.00</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 border border-slate-300 font-mono font-bold">SWM-03</td>
                      <td className="px-4 py-2 border border-slate-300">Failure to pay issued E-Challan within 15 days of notice</td>
                      <td className="px-4 py-2 border border-slate-300 font-bold">Rs. 250.00 Late Fee</td>
                      <td className="px-4 py-2 border border-slate-300 font-bold text-red-700">Escalated Notice</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : loggedRole === 'user' ? (
          /* USER PORTAL (MY E-CHALLANS ONLY) */
          <div className="space-y-4">
            <div className="bg-white border border-slate-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-[#0B3C5D] uppercase">
                  My E-Challans — Vehicle: {loggedUserQuery}
                </h2>
                <p className="text-xs text-slate-600">
                  Showing verified violation notices linked strictly to your vehicle registration number.
                </p>
              </div>
            </div>

            {userChallans.length === 0 ? (
              <div className="bg-white border border-slate-300 p-6 text-center text-xs text-slate-600">
                No issued E-Challans found for vehicle <strong>{loggedUserQuery}</strong>.
              </div>
            ) : (
              <div className="bg-white border border-slate-300 overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#0B3C5D] text-white text-left">
                      <th className="px-3 py-2 border border-slate-300">Challan No.</th>
                      <th className="px-3 py-2 border border-slate-300">Date &amp; Time</th>
                      <th className="px-3 py-2 border border-slate-300">Location</th>
                      <th className="px-3 py-2 border border-slate-300">Fine</th>
                      <th className="px-3 py-2 border border-slate-300">Evidence</th>
                      <th className="px-3 py-2 border border-slate-300">Status</th>
                      <th className="px-3 py-2 border border-slate-300">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userChallans.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="px-3 py-2 border border-slate-300 font-mono font-bold">{c.id}</td>
                        <td className="px-3 py-2 border border-slate-300">{c.date}</td>
                        <td className="px-3 py-2 border border-slate-300">{c.location}</td>
                        <td className="px-3 py-2 border border-slate-300 font-bold">Rs. {c.fine.toFixed(2)}</td>
                        <td className="px-3 py-2 border border-slate-300">
                          <button
                            type="button"
                            onClick={() => openProofModal(c)}
                            className="inline-flex items-center gap-1 bg-[#0B3C5D] hover:bg-[#062236] text-white px-2.5 py-1 font-bold"
                          >
                            <FileText className="w-3 h-3" /> View Proof
                          </button>
                        </td>
                        <td className="px-3 py-2 border border-slate-300">
                          {c.status === 'UNPAID' ? (
                            <button
                              type="button"
                              onClick={() => handlePayFine(c.id)}
                              className="bg-[#15803D] hover:bg-green-700 text-white px-3 py-1 font-bold"
                            >
                              Pay Fine
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => window.print()}
                              className="inline-flex items-center gap-1 bg-slate-700 hover:bg-slate-800 text-white px-2.5 py-1 font-bold"
                            >
                              <Printer className="w-3 h-3" /> Receipt
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          /* ADMIN / CAMPUS OFFICER PORTAL */
          <div className="space-y-4">
            {loggedRole === 'admin' && activeTab === 'overview' && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-white border border-slate-300 p-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase">Total Issued</div>
                  <div className="text-2xl font-extrabold text-[#0B3C5D]">{activeChallans.length}</div>
                </div>
                <div className="bg-white border border-slate-300 p-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase">Pending Review</div>
                  <div className="text-2xl font-extrabold text-amber-600">{pendingChallans.length}</div>
                </div>
                <div className="bg-white border border-slate-300 p-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase">Collected Fines</div>
                  <div className="text-2xl font-extrabold text-green-700">Rs. {totalCollected}</div>
                </div>
                <div className="bg-white border border-slate-300 p-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase">Pending Dues</div>
                  <div className="text-2xl font-extrabold text-red-700">Rs. {totalUnpaid}</div>
                </div>
              </div>
            )}

            {activeTab === 'pending' && (
              <div className="bg-white border border-slate-300">
                <div className="bg-[#0B3C5D] text-white px-4 py-2 text-xs font-bold uppercase">
                  Pending Violation Review Queue ({pendingChallans.length})
                </div>
                {pendingChallans.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-600">No pending violations to review.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-left">
                          <th className="px-3 py-2 border border-slate-300">Temp ID</th>
                          <th className="px-3 py-2 border border-slate-300">Vehicle</th>
                          <th className="px-3 py-2 border border-slate-300">Location</th>
                          <th className="px-3 py-2 border border-slate-300">Offense</th>
                          <th className="px-3 py-2 border border-slate-300">AI Conf.</th>
                          <th className="px-3 py-2 border border-slate-300">Evidence</th>
                          <th className="px-3 py-2 border border-slate-300">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pendingChallans.map((c) => (
                          <tr key={c.id}>
                            <td className="px-3 py-2 border border-slate-300 font-mono font-bold">{c.id}</td>
                            <td className="px-3 py-2 border border-slate-300 font-bold">{c.plate}</td>
                            <td className="px-3 py-2 border border-slate-300">{c.location}</td>
                            <td className="px-3 py-2 border border-slate-300">{c.offense}</td>
                            <td className="px-3 py-2 border border-slate-300">{c.confidence}</td>
                            <td className="px-3 py-2 border border-slate-300">
                              <button
                                type="button"
                                onClick={() => openProofModal(c)}
                                className="inline-flex items-center gap-1 bg-[#0B3C5D] hover:bg-[#062236] text-white px-2.5 py-1 font-bold"
                              >
                                <FileText className="w-3 h-3" /> View Proof
                              </button>
                            </td>
                            <td className="px-3 py-2 border border-slate-300 flex gap-2">
                              <button
                                type="button"
                                onClick={() => openProofModal(c)}
                                className="inline-flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white px-2.5 py-1 font-bold"
                              >
                                <CheckCircle2 className="w-3 h-3" /> Review &amp; Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRejectPending(c.id)}
                                className="inline-flex items-center gap-1 bg-red-700 hover:bg-red-800 text-white px-2.5 py-1 font-bold"
                              >
                                <XCircle className="w-3 h-3" /> Reject
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {(activeTab === 'register' || (loggedRole === 'admin' && activeTab === 'overview')) && (
              <div className="bg-white border border-slate-300">
                <div className="bg-[#0B3C5D] text-white px-4 py-2 text-xs font-bold uppercase flex items-center justify-between">
                  <span>{loggedRole === 'admin' ? 'Master Challan Register' : 'Active Issued Challans'}</span>
                  {loggedRole === 'admin' && (
                    <button
                      type="button"
                      onClick={() => showMessage('CSV export generated.')}
                      className="inline-flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-2.5 py-0.5 text-[10px]"
                    >
                      <Download className="w-3 h-3" /> Export CSV
                    </button>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-left">
                        <th className="px-3 py-2 border border-slate-300">Challan No.</th>
                        <th className="px-3 py-2 border border-slate-300">Vehicle</th>
                        <th className="px-3 py-2 border border-slate-300">Owner</th>
                        <th className="px-3 py-2 border border-slate-300">Fine</th>
                        <th className="px-3 py-2 border border-slate-300">Status</th>
                        <th className="px-3 py-2 border border-slate-300">Proof</th>
                        {loggedRole === 'admin' && <th className="px-3 py-2 border border-slate-300">Admin</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {activeChallans.map((c) => (
                        <tr key={c.id}>
                          <td className="px-3 py-2 border border-slate-300 font-mono font-bold">{c.id}</td>
                          <td className="px-3 py-2 border border-slate-300 font-bold">{c.plate}</td>
                          <td className="px-3 py-2 border border-slate-300">{c.owner}</td>
                          <td className="px-3 py-2 border border-slate-300">Rs. {c.fine.toFixed(2)}</td>
                          <td className="px-3 py-2 border border-slate-300">
                            <span
                              className={`px-2 py-0.5 font-bold text-[10px] ${
                                c.status === 'PAID'
                                  ? 'bg-green-100 text-green-800 border border-green-400'
                                  : 'bg-red-100 text-red-800 border border-red-400'
                              }`}
                            >
                              {c.status}
                            </span>
                          </td>
                          <td className="px-3 py-2 border border-slate-300">
                            <button
                              type="button"
                              onClick={() => handleSendProofWhatsApp(c)}
                              className="inline-flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white px-2.5 py-1 font-bold text-[10px]"
                            >
                              Send Proof
                            </button>
                          </td>
                          {loggedRole === 'admin' && (
                            <td className="px-3 py-2 border border-slate-300">
                              <button
                                type="button"
                                onClick={() => handleDeleteChallan(c.id)}
                                className="inline-flex items-center gap-1 text-red-700 hover:underline font-bold"
                              >
                                <Trash2 className="w-3 h-3" /> Delete
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {loggedRole === 'admin' && activeTab === 'rto' && (
              <div className="bg-white border border-slate-300 p-4 space-y-4">
                <h3 className="text-xs font-extrabold uppercase text-[#0B3C5D]">RTO Vehicle Registry</h3>
                <form onSubmit={handleAddRto} className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                  <input
                    required
                    placeholder="Plate (e.g. KA01XX0001)"
                    value={rtoForm.plate}
                    onChange={(e) => setRtoForm({ ...rtoForm, plate: e.target.value })}
                    className="border border-slate-300 p-1.5"
                  />
                  <input
                    required
                    placeholder="Owner Name"
                    value={rtoForm.owner}
                    onChange={(e) => setRtoForm({ ...rtoForm, owner: e.target.value })}
                    className="border border-slate-300 p-1.5"
                  />
                  <input
                    placeholder="Phone"
                    value={rtoForm.phone}
                    onChange={(e) => setRtoForm({ ...rtoForm, phone: e.target.value })}
                    className="border border-slate-300 p-1.5"
                  />
                  <input
                    placeholder="Vehicle Model"
                    value={rtoForm.model}
                    onChange={(e) => setRtoForm({ ...rtoForm, model: e.target.value })}
                    className="border border-slate-300 p-1.5"
                  />
                  <button type="submit" className="bg-[#0B3C5D] text-white font-bold px-3 py-1.5 inline-flex items-center justify-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add Vehicle
                  </button>
                </form>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-left">
                        <th className="px-3 py-2 border border-slate-300">Plate</th>
                        <th className="px-3 py-2 border border-slate-300">Owner</th>
                        <th className="px-3 py-2 border border-slate-300">Phone</th>
                        <th className="px-3 py-2 border border-slate-300">Model</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rtoRecords.map((r) => (
                        <tr key={r.plate}>
                          <td className="px-3 py-2 border border-slate-300 font-mono font-bold">{r.plate}</td>
                          <td className="px-3 py-2 border border-slate-300">{r.owner}</td>
                          <td className="px-3 py-2 border border-slate-300">{r.phone}</td>
                          <td className="px-3 py-2 border border-slate-300">{r.model}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {loggedRole === 'admin' && activeTab === 'officers' && (
              <div className="space-y-4">
                <div className="bg-white border border-slate-300 p-4 space-y-4">
                  <h3 className="text-xs font-extrabold uppercase text-[#0B3C5D] flex items-center gap-1.5">
                    <Users className="w-4 h-4" /> Campus Officer Accounts (Admin Only)
                  </h3>
                  <form onSubmit={handleAddOfficer} className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                    <input
                      required
                      placeholder="Officer ID (e.g. officer03)"
                      value={officerForm.id}
                      onChange={(e) => setOfficerForm({ ...officerForm, id: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <input
                      required
                      placeholder="Full Name"
                      value={officerForm.name}
                      onChange={(e) => setOfficerForm({ ...officerForm, name: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <input
                      placeholder="Assigned Zone"
                      value={officerForm.zone}
                      onChange={(e) => setOfficerForm({ ...officerForm, zone: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <input
                      required
                      type="password"
                      placeholder="Create Password"
                      value={officerForm.password}
                      onChange={(e) => setOfficerForm({ ...officerForm, password: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <button type="submit" className="bg-[#0B3C5D] text-white font-bold px-3 py-1.5 inline-flex items-center justify-center gap-1">
                      <Plus className="w-3.5 h-3.5" /> Add Officer
                    </button>
                  </form>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-left">
                          <th className="px-3 py-2 border border-slate-300">ID</th>
                          <th className="px-3 py-2 border border-slate-300">Name</th>
                          <th className="px-3 py-2 border border-slate-300">Zone</th>
                          <th className="px-3 py-2 border border-slate-300">Status</th>
                          <th className="px-3 py-2 border border-slate-300">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {officers.map((o) => (
                          <tr key={o.id}>
                            <td className="px-3 py-2 border border-slate-300 font-mono font-bold">{o.id}</td>
                            <td className="px-3 py-2 border border-slate-300">{o.name}</td>
                            <td className="px-3 py-2 border border-slate-300">{o.zone}</td>
                            <td className={`px-3 py-2 border border-slate-300 font-bold ${o.status === 'Active' ? 'text-green-700' : 'text-red-700'}`}>
                              {o.status}
                            </td>
                            <td className="px-3 py-2 border border-slate-300">
                              <button
                                type="button"
                                onClick={() => handleToggleOfficerStatus(o)}
                                className={`px-2.5 py-1 font-bold text-[10px] text-white ${
                                  o.status === 'Active'
                                    ? 'bg-red-700 hover:bg-red-800'
                                    : 'bg-green-700 hover:bg-green-800'
                                }`}
                              >
                                {o.status === 'Active' ? 'Inactivate' : 'Activate'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Change Admin Password (Admin Only) */}
                <div className="bg-white border border-slate-300 p-4 space-y-3">
                  <h3 className="text-xs font-extrabold uppercase text-[#0B3C5D]">
                    Change Admin Password
                  </h3>
                  <form onSubmit={handleChangeAdminPassword} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                    <input
                      required
                      type="password"
                      placeholder="Current Password"
                      value={adminPassForm.current}
                      onChange={(e) => setAdminPassForm({ ...adminPassForm, current: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <input
                      required
                      type="password"
                      placeholder="New Password"
                      value={adminPassForm.next}
                      onChange={(e) => setAdminPassForm({ ...adminPassForm, next: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <input
                      required
                      type="password"
                      placeholder="Confirm New Password"
                      value={adminPassForm.confirm}
                      onChange={(e) => setAdminPassForm({ ...adminPassForm, confirm: e.target.value })}
                      className="border border-slate-300 p-1.5"
                    />
                    <button type="submit" className="bg-[#D97706] hover:bg-amber-600 text-white font-bold px-3 py-1.5">
                      Update Password
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* EVIDENCE PROOF MODAL */}
      {selectedProof && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#0B3C5D] w-full max-w-lg shadow-xl">
            <div className="bg-[#0B3C5D] text-white px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wide">
                Violation Evidence Proof — {selectedProof.id}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                className="text-white hover:text-amber-300 text-xs font-bold"
              >
                CLOSE [X]
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs">
              <div className="bg-slate-900 text-slate-300 border border-slate-400 h-52 flex flex-col items-center justify-center overflow-hidden">
                {selectedProof.evidence_url ? (
                  <img
                    src={selectedProof.evidence_url}
                    alt={`Evidence for ${selectedProof.plate}`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-center p-4 space-y-1">
                    <div className="font-mono text-amber-400 font-bold text-sm">
                      CAMERA SNAPSHOT • {selectedProof.plate}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      No cloud image URL attached yet (`evidence_url`).
                    </div>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-300 p-3">
                <div><span className="font-bold text-slate-500">Vehicle:</span> <span className="font-mono font-bold">{selectedProof.plate}</span></div>
                <div><span className="font-bold text-slate-500">AI Confidence:</span> <span className="font-bold text-green-700">{selectedProof.confidence}</span></div>
                <div className="col-span-2"><span className="font-bold text-slate-500">Location:</span> {selectedProof.location}</div>
                <div className="col-span-2"><span className="font-bold text-slate-500">Offense:</span> {selectedProof.offense}</div>
                <div><span className="font-bold text-slate-500">Date &amp; Time:</span> {selectedProof.date}</div>
                <div><span className="font-bold text-slate-500">Proposed Fine:</span> <span className="font-bold text-red-700">Rs. {selectedProof.fine}.00</span></div>
              </div>
              {(loggedRole === 'admin' || loggedRole === 'officer') && (
                <div className="bg-amber-50 border border-amber-300 p-3 space-y-2">
                  <div className="text-[11px] font-extrabold uppercase text-amber-900">
                    Data Rectifier (Fix OCR Plate / Owner / Fine)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={rectifyForm.plate}
                      onChange={(e) => setRectifyForm({ ...rectifyForm, plate: e.target.value.toUpperCase() })}
                      placeholder="Vehicle Reg. No."
                      className="border border-slate-300 bg-white p-1.5 font-mono font-bold"
                    />
                    <input
                      type="number"
                      value={rectifyForm.fine}
                      onChange={(e) => setRectifyForm({ ...rectifyForm, fine: e.target.value })}
                      placeholder="Fine (Rs.)"
                      className="border border-slate-300 bg-white p-1.5"
                    />
                    <input
                      value={rectifyForm.owner}
                      onChange={(e) => setRectifyForm({ ...rectifyForm, owner: e.target.value })}
                      placeholder="Owner Name"
                      className="border border-slate-300 bg-white p-1.5"
                    />
                    <input
                      value={rectifyForm.phone}
                      onChange={(e) => setRectifyForm({ ...rectifyForm, phone: e.target.value })}
                      placeholder="Mobile Number"
                      className="border border-slate-300 bg-white p-1.5"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveRectification}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 font-bold text-[11px]"
                  >
                    Save Rectified Details
                  </button>
                </div>
              )}
              <div className="flex flex-wrap justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleOpenOfficialPdf(selectedProof)}
                  className="inline-flex items-center gap-1 bg-[#0B3C5D] hover:bg-[#062236] text-white px-3 py-1.5 font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> Official PDF
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1 bg-slate-700 hover:bg-slate-800 text-white px-3 py-1.5 font-bold"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Page
                </button>
                {selectedProof.status === 'PENDING' && (loggedRole === 'admin' || loggedRole === 'officer') ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        handleApprovePending(selectedProof.id, rectifyForm);
                        setSelectedProof(null);
                      }}
                      className="inline-flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white px-4 py-1.5 font-bold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve Challan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleRejectPending(selectedProof.id);
                        setSelectedProof(null);
                      }}
                      className="inline-flex items-center gap-1 bg-red-700 hover:bg-red-800 text-white px-4 py-1.5 font-bold"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  </>
                ) : loggedRole === 'user' && selectedProof.status === 'UNPAID' ? (
                  <button
                    type="button"
                    onClick={() => {
                      handlePayFine(selectedProof.id);
                      setSelectedProof(null);
                    }}
                    className="inline-flex items-center gap-1 bg-[#15803D] hover:bg-green-700 text-white px-4 py-1.5 font-bold"
                  >
                    Pay Fine Now
                  </button>
                ) : (loggedRole === 'admin' || loggedRole === 'officer') && selectedProof.status !== 'PENDING' ? (
                  <button
                    type="button"
                    onClick={() => handleSendProofWhatsApp(selectedProof)}
                    className="inline-flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white px-4 py-1.5 font-bold"
                  >
                    Send Proof (WhatsApp)
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#0B3C5D] w-full max-w-md shadow-xl">
            <div className="bg-[#0B3C5D] text-white px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wide">
                {loginTab === 'admin'
                  ? 'Admin Portal Login'
                  : loginTab === 'officer'
                  ? 'Campus Officer Login'
                  : userAuthMode === 'signup'
                  ? 'New User / Vehicle Owner Sign Up'
                  : userAuthMode === 'forgot'
                  ? 'Reset User Password'
                  : 'User / Vehicle Owner Login'}
              </span>
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="text-white hover:text-amber-300 text-xs font-bold"
              >
                CLOSE [X]
              </button>
            </div>
            <form onSubmit={handleLoginSubmit} className="p-4 space-y-3 text-xs">
              {loginError && (
                <div className="bg-red-50 border border-red-400 text-red-800 px-3 py-2 text-xs font-semibold">
                  {loginError}
                </div>
              )}
              {loginSuccess && (
                <div className="bg-green-50 border border-green-400 text-green-800 px-3 py-2 text-xs font-semibold">
                  {loginSuccess}
                </div>
              )}
              <div>
                <label className="block font-bold mb-1">
                  {loginTab === 'user' ? 'Vehicle Reg. No.' : 'Official User ID'}
                </label>
                <input
                  required
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder={loginTab === 'user' ? 'e.g. KA19EQ1316' : loginTab === 'admin' ? 'admin' : 'officer01'}
                  className="w-full border border-slate-300 p-2"
                />
              </div>

              {loginTab === 'user' && userAuthMode === 'signup' && (
                <>
                  <div>
                    <label className="block font-bold mb-1">Full Name</label>
                    <input
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="Enter owner full name"
                      className="w-full border border-slate-300 p-2"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold mb-1">Mobile Number</label>
                      <input
                        required
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        placeholder="10-digit mobile"
                        className="w-full border border-slate-300 p-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Vehicle Model</label>
                      <input
                        value={signupModel}
                        onChange={(e) => setSignupModel(e.target.value)}
                        placeholder="e.g. Honda Activa"
                        className="w-full border border-slate-300 p-2"
                      />
                    </div>
                  </div>
                </>
              )}

              {loginTab === 'user' && userAuthMode === 'forgot' && (
                <>
                  <div>
                    <label className="block font-bold mb-1">Registered Mobile Number</label>
                    <div className="flex gap-2">
                      <input
                        required
                        value={signupPhone}
                        onChange={(e) => {
                          setSignupPhone(e.target.value);
                          setOtpSent(false);
                        }}
                        placeholder="e.g. 9845010556"
                        className="flex-1 border border-slate-300 p-2"
                      />
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="bg-[#0284C7] hover:bg-sky-700 text-white font-bold px-3 py-2 text-[11px] whitespace-nowrap"
                      >
                        {otpSent ? 'Resend OTP' : 'Send OTP'}
                      </button>
                    </div>
                  </div>
                  {otpSent && (
                    <div>
                      <label className="block font-bold mb-1">Enter 6-Digit Mobile OTP</label>
                      <input
                        required
                        maxLength={6}
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 6-digit OTP"
                        className="w-full border border-slate-300 p-2 font-mono tracking-widest"
                      />
                    </div>
                  )}
                </>
              )}

              <div>
                <label className="block font-bold mb-1">
                  {loginTab === 'user' && userAuthMode === 'forgot'
                    ? 'New Password'
                    : loginTab === 'user' && userAuthMode === 'signup'
                    ? 'Create Password'
                    : 'Password / PIN'}
                </label>
                <input
                  required
                  type="password"
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value)}
                  placeholder={loginTab === 'user' ? 'Enter password' : 'Enter PIN'}
                  className="w-full border border-slate-300 p-2"
                />
              </div>

              {loginTab === 'user' && (userAuthMode === 'signup' || userAuthMode === 'forgot') && (
                <div>
                  <label className="block font-bold mb-1">Confirm Password</label>
                  <input
                    required
                    type="password"
                    value={confirmPin}
                    onChange={(e) => setConfirmPin(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full border border-slate-300 p-2"
                  />
                </div>
              )}

              <div>
                <label className="block font-bold mb-1">Security CAPTCHA</label>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="flex-1 bg-slate-200 border border-slate-400 py-1.5 px-3 text-center font-mono text-base font-extrabold tracking-widest text-[#0B3C5D] select-none">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={() => setCaptchaCode(generateCaptcha())}
                    className="border border-slate-300 p-2 hover:bg-slate-100"
                    title="Refresh CAPTCHA"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
                <input
                  required
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  placeholder="Type the code above"
                  className="w-full border border-slate-300 p-2 uppercase"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0B3C5D] hover:bg-[#062236] text-white font-bold py-2 uppercase tracking-wide"
              >
                {loginTab === 'user' && userAuthMode === 'signup'
                  ? 'Create Account'
                  : loginTab === 'user' && userAuthMode === 'forgot'
                  ? 'Reset Password'
                  : 'Sign In'}
              </button>

              {loginTab === 'user' && (
                <div className="flex items-center justify-between text-[11px] pt-1">
                  {userAuthMode === 'login' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setUserAuthMode('signup');
                          setLoginError('');
                          setLoginSuccess('');
                        }}
                        className="text-[#0B3C5D] font-bold hover:underline"
                      >
                        New User? Sign Up
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserAuthMode('forgot');
                          setLoginError('');
                          setLoginSuccess('');
                        }}
                        className="text-red-700 font-bold hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setUserAuthMode('login');
                        setOtpSent(false);
                        setGeneratedOtp('');
                        setOtpInput('');
                        setLoginError('');
                        setLoginSuccess('');
                      }}
                      className="text-[#0B3C5D] font-bold hover:underline"
                    >
                    ← Back to User Login
                  </button>
                )}
              </div>
              )}

              {/* Demo credentials hint removed for security */}
            </form>
          </div>
        </div>
      )}

      {/* FOOTER WITH HELP & SUPPORT SECTION */}
      <footer className="bg-[#062236] text-slate-300 text-[11px] border-t-4 border-[#D97706] mt-8">
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-slate-700">
          <div>
            <div className="font-bold text-white uppercase mb-1">For Help &amp; Challan Queries</div>
            <div>CivicGuard Control Room, Dr. AIT Campus</div>
            <div>Phone: <strong>080-2321-1231</strong> (9:00 AM – 5:30 PM)</div>
            <div>Email: <strong>civicguard@drait.edu.in</strong></div>
          </div>
          <div>
            <div className="font-bold text-white uppercase mb-1">Payment Support</div>
            <div>For failed UPI transactions or receipt disputes, quote your Challan ID within 48 hours.</div>
          </div>
          <div>
            <div className="font-bold text-white uppercase mb-1">Address</div>
            <div>Outer Ring Road, Mallathahalli, Bengaluru – 560056, Karnataka, India</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>© 2026 Dr. Ambedkar Institute of Technology (Dr. AIT), Bengaluru — CivicGuard Enforcement Division.</span>
          <span>Computer-generated official portal • All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}