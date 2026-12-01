/* ==========================================================================
   GramConnect – Digital Complaint Portal for Gram Panchayat
   Complete Frontend + Backend-Ready LocalStorage Persistence Layer
   ========================================================================== */

const KEYS = {
    USERS: 'gc_users_v1',
    COMPLAINTS: 'gc_complaints_v1',
    LOCATIONS: 'gc_locations_v1',
    ANNOUNCEMENTS: 'gc_announcements_v1',
    NOTIFICATIONS: 'gc_notifications_v1',
    SESSION: 'gc_session_v1'
};

const CATEGORIES = [
    { name: 'Drinking Water Problems', icon: '🚰' },
    { name: 'Road and Street Problems', icon: '🛣️' },
    { name: 'Drainage and Sanitation', icon: '🌊' },
    { name: 'Street Lights', icon: '💡' },
    { name: 'Garbage Collection', icon: '🗑️' },
    { name: 'Electricity Issues', icon: '⚡' },
    { name: 'Public Toilets', icon: '🚻' },
    { name: 'Housing and Infrastructure', icon: '🏠' },
    { name: 'Agriculture and Irrigation', icon: '🌾' },
    { name: 'Government Scheme Issues', icon: '📋' },
    { name: 'Public Property Damage', icon: '🏛️' },
    { name: 'Other Issues', icon: '📌' }
];

const TIMELINE_STAGES = [
    'Complaint Submitted',
    'Under Review',
    'Assigned to Official',
    'Work in Progress',
    'Resolved'
];

// Default 5-Level Karnataka Administrative Location Hierarchy
const DEFAULT_LOCATIONS = {
    Karnataka: {
        Belagavi: {
            Chikkodi: {
                Sadalga: ['Sadalga Town Ward 1', 'Borgao', 'Janawad', 'Shamanewadi'],
                Examba: ['Examba Main', 'Kallol', 'Yadur']
            },
            Athani: {
                Kagwad: ['Kagwad Village', 'Ugar Khurd', 'Shiraguppi']
            }
        },
        'Bengaluru Rural': {
            Devanahalli: {
                Vijayapura: ['Vijayapura Ward 2', 'Avathi', 'Bidalur'],
                Kundana: ['Kundana', 'Aradeshahalli']
            },
            Doddaballapura: {
                Tubagere: ['Tubagere', 'Melekote', 'Hadonahalli']
            }
        },
        Mysuru: {
            Nanjangud: {
                Kalale: ['Kalale', 'Hullahalli', 'Devanur']
            }
        }
    }
};

const DEFAULT_USERS = [
    {
        id: 'USR-1',
        name: 'Ramesh Patil',
        mobile: '9876543210',
        email: 'ramesh@village.in',
        password: 'password123',
        role: 'citizen',
        state: 'Karnataka',
        district: 'Belagavi',
        taluk: 'Chikkodi',
        gp: 'Sadalga',
        village: 'Borgao',
        address: 'House 42, Main Temple Road, Borgao'
    },
    {
        id: 'USR-2',
        name: 'Suresh Kulkarni (PDO)',
        mobile: '9000000002',
        email: 'pdo.sadalga@karnataka.gov.in',
        password: 'password123',
        role: 'official',
        state: 'Karnataka',
        district: 'Belagavi',
        taluk: 'Chikkodi',
        gp: 'Sadalga',
        village: 'All Villages',
        address: 'Gram Panchayat Office, Sadalga'
    },
    {
        id: 'USR-3',
        name: 'Dr. Kavitha Rao (State Admin)',
        mobile: '9000000001',
        email: 'admin@gramconnect.gov.in',
        password: 'password123',
        role: 'admin',
        state: 'Karnataka',
        district: 'All',
        taluk: 'All',
        gp: 'All',
        village: 'All',
        address: 'RDPR Secretariat, Bengaluru'
    }
];

const DEFAULT_COMPLAINTS = [
    {
        id: 'GC-2026-1001',
        title: 'Main Drinking Water Pipeline Leakage',
        category: 'Drinking Water Problems',
        description: 'Heavy water leakage near Government Primary School junction causing low pressure in Ward 2.',
        state: 'Karnataka',
        district: 'Belagavi',
        taluk: 'Chikkodi',
        gp: 'Sadalga',
        village: 'Borgao',
        landmark: 'Near Govt Primary School Gate',
        priority: 'Emergency',
        contactMethod: 'Mobile SMS / Call',
        citizenId: 'USR-1',
        citizenName: 'Ramesh Patil',
        citizenMobile: '9876543210',
        anonymous: false,
        status: 'Work in Progress',
        assignedTo: 'Water Supply & Sanitation Engineer',
        expectedDate: '2026-12-05',
        remark: 'Pipeline valve inspected; replacement pipes dispatched to site.',
        createdAt: '2026-11-28',
        image: '',
        docName: '',
        proofImage: '',
        rating: 0,
        feedback: '',
        history: [
            { date: '2026-11-28', status: 'Complaint Submitted', note: 'Registered online by citizen.' },
            { date: '2026-11-29', status: 'Assigned to Official', note: 'Assigned to Water Supply Engineer.' },
            { date: '2026-11-30', status: 'Work in Progress', note: 'Excavation and valve repair started.' }
        ]
    },
    {
        id: 'GC-2026-1002',
        title: 'Non-Functional Solar Street Lights on Market Road',
        category: 'Street Lights',
        description: 'Four LED streetlights have been off for a week creating safety concerns at night.',
        state: 'Karnataka',
        district: 'Belagavi',
        taluk: 'Chikkodi',
        gp: 'Sadalga',
        village: 'Janawad',
        landmark: 'Opposite Gram Panchayat Library',
        priority: 'High',
        contactMethod: 'In-App Portal Notification',
        citizenId: 'USR-1',
        citizenName: 'Ramesh Patil',
        citizenMobile: '9876543210',
        anonymous: false,
        status: 'Resolved',
        assignedTo: 'MESCOM / Electrical Supervisor',
        expectedDate: '2026-11-27',
        remark: 'All 4 LED drivers and battery units replaced and verified.',
        createdAt: '2026-11-22',
        image: '',
        docName: '',
        proofImage: '',
        rating: 5,
        feedback: 'Prompt action by the Panchayat electrical team!',
        history: [
            { date: '2026-11-22', status: 'Complaint Submitted', note: 'Submitted via portal.' },
            { date: '2026-11-26', status: 'Resolved', note: 'Streetlights restored and tested.' }
        ]
    },
    {
        id: 'GC-2026-1003',
        title: 'Clogged Open Drainage Near Bus Stand',
        category: 'Drainage and Sanitation',
        description: 'Silt accumulation causing water stagnation after rain.',
        state: 'Karnataka',
        district: 'Bengaluru Rural',
        taluk: 'Devanahalli',
        gp: 'Vijayapura',
        village: 'Avathi',
        landmark: 'Main Bus Shelter',
        priority: 'Medium',
        contactMethod: 'Mobile SMS / Call',
        citizenId: 'GUEST',
        citizenName: 'Anonymous Citizen',
        citizenMobile: '9123456789',
        anonymous: true,
        status: 'Under Review',
        assignedTo: 'Panchayat Development Officer (PDO)',
        expectedDate: '2026-12-08',
        remark: 'Scheduled for sanitation ward inspection.',
        createdAt: '2026-11-30',
        image: '',
        docName: '',
        proofImage: '',
        rating: 0,
        feedback: '',
        history: [
            { date: '2026-11-30', status: 'Complaint Submitted', note: 'Registered anonymously.' },
            { date: '2026-12-01', status: 'Under Review', note: 'Under PDO verification.' }
        ]
    }
];

const DEFAULT_ANNOUNCEMENTS = [
    {
        id: 'ANN-1',
        title: 'Special Gram Sabha Meeting on Drinking Water & Sanitation',
        gp: 'Sadalga Gram Panchayat',
        date: '2026-12-05',
        body: 'All villagers are invited to participate in the monthly Gram Sabha at 11:00 AM at Panchayat Bhavan.'
    },
    {
        id: 'ANN-2',
        title: 'Property Tax & Water Cess Online Payment Drive',
        gp: 'All Gram Panchayats',
        date: '2026-12-01',
        body: 'Pay your annual Gram Panchayat tax before December 31 to avail 5% early rebate.'
    }
];

const DEFAULT_NOTIFICATIONS = [
    { id: 'N-1', text: 'Complaint GC-2026-1001 updated to Work in Progress.', time: '2 hours ago', unread: true },
    { id: 'N-2', text: 'Complaint GC-2026-1002 marked Resolved. Please share feedback.', time: '1 day ago', unread: false }
];

// Multilingual Dictionary (English & Kannada)
const I18N = {
    en: {
        govBanner: 'Rural Development & Panchayat Raj • Transparent Village Governance',
        brandSub: 'Digital Complaint Portal for Gram Panchayat',
        navHome: 'Home',
        navAbout: 'About',
        navServices: 'Services',
        navRegister: 'Register Complaint',
        navTrack: 'Track Complaint',
        navContact: 'Contact Us',
        btnLogin: 'Login',
        btnRegister: 'Register',
        heroHeadline: 'Your Voice, Your Village, Our Responsibility.',
        heroSub: 'Report village-level civic issues online, attach photo evidence, and track transparent Gram Panchayat resolution in real time without visiting multiple offices.',
        ctaSubmit: 'Submit a Complaint',
        ctaTrack: 'Track Complaint'
    },
    kn: {
        govBanner: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ • ಪಾರದರ್ಶಕ ಗ್ರಾಮ ಆಡಳಿತ',
        brandSub: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಡಿಜಿಟಲ್ ದೂರು ಪೋರ್ಟಲ್',
        navHome: 'ಮುಖಪುಟ',
        navAbout: 'ನಮ್ಮ ಬಗ್ಗೆ',
        navServices: 'ಸೇವೆಗಳು',
        navRegister: 'ದೂರು ದಾಖಲಿಸಿ',
        navTrack: 'ದೂರು ಪರಿಶೀಲಿಸಿ',
        navContact: 'ಸಂಪರ್ಕಿಸಿ',
        btnLogin: 'ಲಾಗಿನ್',
        btnRegister: 'ನೋಂದಣಿ',
        heroHeadline: 'ನಿಮ್ಮ ಧ್ವನಿ, ನಿಮ್ಮ ಗ್ರಾಮ, ನಮ್ಮ ಜವಾಬ್ದಾರಿ.',
        heroSub: 'ಗ್ರಾಮ ಮಟ್ಟದ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ದಾಖಲಿಸಿ ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ ಪರಿಹಾರವನ್ನು ನೇರವಾಗಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',
        ctaSubmit: 'ದೂರು ಸಲ್ಲಿಸಿ',
        ctaTrack: 'ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ'
    }
};

let currentLang = 'en';
let uploadedComplaintImg = '';
let lastSubmittedComplaint = null;

// Storage Helpers
const readStore = (key, fallback) => {
    const raw = localStorage.getItem(key);
    if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
};
const writeStore = (key, data) => localStorage.setItem(key, JSON.stringify(data));

const getUsers = () => readStore(KEYS.USERS, DEFAULT_USERS);
const getComplaints = () => readStore(KEYS.COMPLAINTS, DEFAULT_COMPLAINTS);
const getLocations = () => readStore(KEYS.LOCATIONS, DEFAULT_LOCATIONS);
const getAnnouncements = () => readStore(KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
const getNotifications = () => readStore(KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS);
const getSession = () => JSON.parse(localStorage.getItem(KEYS.SESSION) || 'null');

function addNotification(text) {
    const list = getNotifications();
    list.unshift({ id: 'N-' + Date.now(), text, time: 'Just now', unread: true });
    writeStore(KEYS.NOTIFICATIONS, list);
    renderNotifications();
}

// Image Compression Helper (Prevents localStorage quota overflow)
function compressImage(file) {
    return new Promise((resolve) => {
        if (!file) return resolve('');
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const scale = Math.min(1, 520 / img.width);
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', 0.72));
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// ==================== 5-LEVEL DEPENDENT LOCATION ENGINE ====================
function bindLocationSelectors(prefix) {
    const sEl = document.getElementById(`${prefix}-state`);
    const dEl = document.getElementById(`${prefix}-district`);
    const tEl = document.getElementById(`${prefix}-taluk`);
    const gEl = document.getElementById(`${prefix}-gp`);
    const vEl = document.getElementById(`${prefix}-village`);
    if (!sEl) return;

    const locs = getLocations();
    sEl.innerHTML = Object.keys(locs).map(s => `<option value="${s}">${s}</option>`).join('');

    function populateDistricts() {
        const districts = Object.keys(locs[sEl.value] || {});
        dEl.innerHTML = districts.map(d => `<option value="${d}">${d}</option>`).join('');
        populateTaluks();
    }
    function populateTaluks() {
        const taluks = Object.keys((locs[sEl.value] || {})[dEl.value] || {});
        tEl.innerHTML = taluks.map(t => `<option value="${t}">${t}</option>`).join('');
        populateGPs();
    }
    function populateGPs() {
        const gps = Object.keys(((locs[sEl.value] || {})[dEl.value] || {})[tEl.value] || {});
        gEl.innerHTML = gps.map(g => `<option value="${g}">${g}</option>`).join('');
        populateVillages();
    }
    function populateVillages() {
        const villages = (((locs[sEl.value] || {})[dEl.value] || {})[tEl.value] || {})[gEl.value] || [];
        vEl.innerHTML = villages.map(v => `<option value="${v}">${v}</option>`).join('');
    }

    sEl.onchange = populateDistricts;
    dEl.onchange = populateTaluks;
    tEl.onchange = populateGPs;
    gEl.onchange = populateVillages;
    populateDistricts();
}

function setLocationValues(prefix, user) {
    if (!user || !user.district || user.district === 'All') return;
    const sEl = document.getElementById(`${prefix}-state`);
    const dEl = document.getElementById(`${prefix}-district`);
    const tEl = document.getElementById(`${prefix}-taluk`);
    const gEl = document.getElementById(`${prefix}-gp`);
    const vEl = document.getElementById(`${prefix}-village`);
    if (sEl && user.state) { sEl.value = user.state; sEl.onchange(); }
    if (dEl && user.district) { dEl.value = user.district; dEl.onchange(); }
    if (tEl && user.taluk) { tEl.value = user.taluk; tEl.onchange(); }
    if (gEl && user.gp) { gEl.value = user.gp; gEl.onchange(); }
    if (vEl && user.village) { vEl.value = user.village; }
}

// ==================== NAVIGATION & VIEW ROUTER ====================
function navigateTo(viewName) {
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));

    const session = getSession();
    let targetId = `view-${viewName}`;
    if (viewName === 'dashboard') {
        if (!session) {
            openModal('auth-modal');
            return;
        }
        targetId = session.role === 'citizen' ? 'view-citizen-dashboard' : 'view-admin-dashboard';
    }

    const targetSec = document.getElementById(targetId);
    if (targetSec) targetSec.classList.add('active');

    const navBtn = document.querySelector(`.nav-link[data-nav="${viewName}"]`);
    if (navBtn) navBtn.classList.add('active');

    document.getElementById('main-nav').classList.remove('open');

    if (viewName === 'home') renderHomeStatsAndLists();
    if (viewName === 'track') renderRecentPublicTickets();
    if (viewName === 'dashboard') {
        if (session.role === 'citizen') renderCitizenDashboard();
        else renderAdminDashboard();
    }
}

document.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('[data-nav]');
    if (navTrigger) {
        e.preventDefault();
        navigateTo(navTrigger.dataset.nav);
    }
    const closeTrigger = e.target.closest('[data-close]');
    if (closeTrigger) {
        document.getElementById(closeTrigger.dataset.close).classList.add('hidden');
    }
});

function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

// ==================== AUTHENTICATION & ROLES ====================
function updateHeaderAuth() {
    const session = getSession();
    const guestBox = document.getElementById('auth-actions-guest');
    const userBox = document.getElementById('auth-actions-user');
    const dashNav = document.getElementById('nav-dashboard-btn');
    const submitIndicator = document.getElementById('submit-user-indicator');

    if (session) {
        guestBox.classList.add('hidden');
        userBox.classList.remove('hidden');
        dashNav.classList.remove('hidden');
        document.getElementById('header-user-name').textContent = session.name;
        document.getElementById('header-user-role').textContent = session.role.toUpperCase();
        submitIndicator.textContent = `Logged in as: ${session.name} (${session.role})`;
        document.getElementById('c-citizen-mobile').value = session.mobile || '';
        setLocationValues('c', session);
    } else {
        guestBox.classList.remove('hidden');
        userBox.classList.add('hidden');
        dashNav.classList.add('hidden');
        submitIndicator.textContent = 'Submitting as Citizen / Guest';
    }
}

window.quickDemoLogin = function(roleKey) {
    const users = getUsers();
    const user = users.find(u => u.role === roleKey);
    if (user) {
        localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
        document.getElementById('auth-modal').classList.add('hidden');
        updateHeaderAuth();
        navigateTo('dashboard');
    }
};

document.getElementById('open-login-btn').onclick = () => {
    document.getElementById('tab-show-login').click();
    openModal('auth-modal');
};
document.getElementById('open-register-btn').onclick = () => {
    document.getElementById('tab-show-register').click();
    openModal('auth-modal');
};

document.getElementById('tab-show-login').onclick = () => {
    document.getElementById('tab-show-login').classList.add('active');
    document.getElementById('tab-show-register').classList.remove('active');
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
};

document.getElementById('tab-show-register').onclick = () => {
    document.getElementById('tab-show-register').classList.add('active');
    document.getElementById('tab-show-login').classList.remove('active');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-form').classList.add('hidden');
};

document.getElementById('toggle-otp-btn').onclick = () => {
    document.getElementById('otp-box').classList.toggle('hidden');
};

document.getElementById('forgot-pass-btn').onclick = () => {
    alert('Password reset OTP (4589) sent to your registered mobile number.');
};

document.getElementById('login-form').onsubmit = (e) => {
    e.preventDefault();
    const idVal = document.getElementById('login-id').value.trim();
    const passVal = document.getElementById('login-pass').value;
    const otpVisible = !document.getElementById('otp-box').classList.contains('hidden');
    const otpVal = document.getElementById('otp-input').value.trim();

    if (otpVisible && otpVal !== '4589') {
        alert('Invalid OTP. Enter 4589 for demo verification.');
        return;
    }

    const user = getUsers().find(u => (u.mobile === idVal || u.email === idVal) && u.password === passVal);
    if (!user) {
        alert('Invalid credentials. Use Demo buttons above or register a new Citizen account.');
        return;
    }

    localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
    document.getElementById('auth-modal').classList.add('hidden');
    updateHeaderAuth();
    navigateTo('dashboard');
};

document.getElementById('register-form').onsubmit = (e) => {
    e.preventDefault();
    const users = getUsers();
    const mobile = document.getElementById('reg-mobile').value.trim();
    if (users.some(u => u.mobile === mobile)) {
        alert('Mobile number already registered. Please log in.');
        return;
    }

    const newUser = {
        id: 'USR-' + (users.length + 1),
        name: document.getElementById('reg-name').value.trim(),
        mobile,
        email: document.getElementById('reg-email').value.trim(),
        password: document.getElementById('reg-pass').value,
        role: 'citizen',
        state: document.getElementById('reg-state').value,
        district: document.getElementById('reg-district').value,
        taluk: document.getElementById('reg-taluk').value,
        gp: document.getElementById('reg-gp').value,
        village: document.getElementById('reg-village').value,
        address: document.getElementById('reg-address').value.trim()
    };

    users.push(newUser);
    writeStore(KEYS.USERS, users);
    localStorage.setItem(KEYS.SESSION, JSON.stringify(newUser));
    document.getElementById('auth-modal').classList.add('hidden');
    updateHeaderAuth();
    addNotification(`Welcome ${newUser.name}! Your GramConnect citizen profile is active.`);
    navigateTo('dashboard');
};

document.getElementById('logout-btn').onclick = () => {
    localStorage.removeItem(KEYS.SESSION);
    updateHeaderAuth();
    navigateTo('home');
};

// ==================== HOMEPAGE RENDERING ====================
function renderHomeStatsAndLists() {
    const complaints = getComplaints();
    const users = getUsers().filter(u => u.role === 'citizen');
    const resolved = complaints.filter(c => c.status === 'Resolved').length;
    const pending = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Rejected').length;

    document.getElementById('home-stat-total').textContent = complaints.length;
    document.getElementById('home-stat-resolved').textContent = resolved;
    document.getElementById('home-stat-pending').textContent = pending;
    document.getElementById('home-stat-citizens').textContent = users.length + 142;

    // 12 Categories Grid
    const catGrid = document.getElementById('home-categories-grid');
    catGrid.innerHTML = CATEGORIES.map(cat => `
        <div class="cat-card" onclick="selectCategoryAndGo('${cat.name}')">
            <span class="cat-icon">${cat.icon}</span>
            <span>${cat.name}</span>
        </div>
    `).join('');

    // Announcements
    const annList = document.getElementById('home-announcements-list');
    annList.innerHTML = getAnnouncements().map(a => `
        <div class="ann-card">
            <small>${a.gp} &bull; ${a.date}</small>
            <h4>${a.title}</h4>
            <p class="small-text">${a.body}</p>
        </div>
    `).join('');
}

window.selectCategoryAndGo = function(catName) {
    navigateTo('submit');
    document.getElementById('c-category').value = catName;
};

// FAQ Accordion
document.querySelectorAll('.faq-q').forEach(btn => {
    btn.onclick = () => btn.parentElement.classList.toggle('open');
});

// ==================== COMPLAINT REGISTRATION ====================
function initComplaintForm() {
    const catSel = document.getElementById('c-category');
    catSel.innerHTML = CATEGORIES.map(c => `<option value="${c.name}">${c.name}</option>`).join('');

    // Duplicate Complaint Detection on Village/Category change
    const checkDuplicate = () => {
        const village = document.getElementById('c-village').value;
        const cat = document.getElementById('c-category').value;
        const match = getComplaints().find(c =>
            c.village === village && c.category === cat && c.status !== 'Resolved' && c.status !== 'Rejected'
        );
        const warnBox = document.getElementById('duplicate-warning');
        if (match) {
            warnBox.classList.remove('hidden');
            document.getElementById('duplicate-warning-text').textContent =
                `An active complaint (${match.id}: "${match.title}") already exists in ${village} under ${cat}. You can track it or still submit if yours is at a different spot.`;
        } else {
            warnBox.classList.add('hidden');
        }
    };

    document.getElementById('c-village').addEventListener('change', checkDuplicate);
    document.getElementById('c-category').addEventListener('change', checkDuplicate);

    // Photo preview & compression
    document.getElementById('c-image').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        uploadedComplaintImg = await compressImage(file);
        const box = document.getElementById('c-image-preview');
        if (uploadedComplaintImg) {
            box.classList.remove('hidden');
            box.innerHTML = `<img src="${uploadedComplaintImg}" alt="Complaint evidence preview">`;
        } else {
            box.classList.add('hidden');
        }
    });

    document.getElementById('c-doc').addEventListener('change', (e) => {
        const file = e.target.files[0];
        document.getElementById('c-doc-name').textContent = file ? `Attached: ${file.name}` : 'Optional: Petition copy, bill, or notice';
    });

    document.getElementById('complaint-form').onsubmit = (e) => {
        e.preventDefault();
        const complaints = getComplaints();
        const session = getSession();
        const isAnon = document.getElementById('c-anonymous').checked;
        const docFile = document.getElementById('c-doc').files[0];
        const today = new Date().toISOString().split('T')[0];

        const newId = `GC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const record = {
            id: newId,
            title: document.getElementById('c-title').value.trim(),
            category: document.getElementById('c-category').value,
            description: document.getElementById('c-description').value.trim(),
            state: document.getElementById('c-state').value,
            district: document.getElementById('c-district').value,
            taluk: document.getElementById('c-taluk').value,
            gp: document.getElementById('c-gp').value,
            village: document.getElementById('c-village').value,
            landmark: document.getElementById('c-landmark').value.trim(),
            priority: document.getElementById('c-priority').value,
            contactMethod: document.getElementById('c-contact-method').value,
            citizenId: session ? session.id : 'GUEST',
            citizenName: isAnon ? 'Anonymous Citizen' : (session ? session.name : 'Village Citizen'),
            citizenMobile: document.getElementById('c-citizen-mobile').value.trim(),
            anonymous: isAnon,
            status: 'Complaint Submitted',
            assignedTo: 'Panchayat Development Officer (PDO)',
            expectedDate: 'Pending Review',
            remark: 'Complaint registered successfully. Awaiting Gram Panchayat review.',
            createdAt: today,
            image: uploadedComplaintImg,
            docName: docFile ? docFile.name : '',
            proofImage: '',
            rating: 0,
            feedback: '',
            history: [{ date: today, status: 'Complaint Submitted', note: 'Complaint filed online via GramConnect.' }]
        };

        complaints.unshift(record);
        writeStore(KEYS.COMPLAINTS, complaints);
        lastSubmittedComplaint = record;

        document.getElementById('new-complaint-id').textContent = record.id;
        document.getElementById('new-complaint-date').textContent = record.createdAt;
        document.getElementById('new-complaint-summary').textContent = `${record.category} • ${record.village}, ${record.gp} GP`;
        document.getElementById('submit-success-box').classList.remove('hidden');

        addNotification(`New complaint ${record.id} registered in ${record.village} (${record.priority} Priority).`);
        e.target.reset();
        uploadedComplaintImg = '';
        document.getElementById('c-image-preview').classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
}

document.getElementById('track-new-btn').onclick = () => {
    if (!lastSubmittedComplaint) return;
    navigateTo('track');
    document.getElementById('track-search-input').value = lastSubmittedComplaint.id;
    renderTrackedComplaint(lastSubmittedComplaint.id);
};

document.getElementById('download-ack-btn').onclick = () => {
    if (!lastSubmittedComplaint) return;
    openReceiptModal(lastSubmittedComplaint);
};

function openReceiptModal(c) {
    document.getElementById('receipt-modal-title').textContent = 'Gram Panchayat Acknowledgement Receipt';
    document.getElementById('receipt-modal-body').innerHTML = `
        <div style="border:2px solid #14532d; padding:1rem; border-radius:8px;">
            <h4 style="color:#14532d; margin-bottom:0.4rem;">e-GramConnect Official Acknowledgement</h4>
            <p><strong>Complaint ID:</strong> ${c.id}</p>
            <p><strong>Date of Submission:</strong> ${c.createdAt}</p>
            <p><strong>Applicant:</strong> ${c.citizenName} (${c.citizenMobile})</p>
            <p><strong>Location:</strong> ${c.village}, ${c.gp} GP, ${c.taluk}, ${c.district}</p>
            <p><strong>Category:</strong> ${c.category} (${c.priority} Priority)</p>
            <p><strong>Subject:</strong> ${c.title}</p>
            <p><strong>Current Status:</strong> ${c.status}</p>
        </div>
    `;
    openModal('receipt-modal');
}

// ==================== COMPLAINT TRACKING & TIMELINE ====================
function getStatusBadgeClass(status) {
    if (status === 'Complaint Submitted') return 'st-submitted';
    if (status === 'Under Review') return 'st-review';
    if (status === 'Assigned to Official') return 'st-assigned';
    if (status === 'Work in Progress') return 'st-progress';
    if (status === 'Resolved') return 'st-resolved';
    return 'st-rejected';
}

function renderTrackedComplaint(idQuery) {
    const container = document.getElementById('track-details-container');
    const c = getComplaints().find(item => item.id.toLowerCase() === idQuery.trim().toLowerCase());
    container.classList.remove('hidden');

    if (!c) {
        container.innerHTML = `<div class="alert-box alert-amber">No complaint found with ID <strong>${idQuery}</strong>.</div>`;
        return;
    }

    const currentIdx = TIMELINE_STAGES.indexOf(c.status);
    const timelineHtml = c.status === 'Rejected'
        ? `<div class="alert-box alert-amber"><strong>❌ Complaint Rejected / Closed:</strong> ${c.remark}</div>`
        : `<div class="timeline-track">
            ${TIMELINE_STAGES.map((stage, idx) => {
                const cls = idx < currentIdx ? 'done' : (idx === currentIdx ? 'current' : '');
                return `<div class="t-step ${cls}"><div class="t-dot">${idx + 1}</div><span>${stage}</span></div>`;
            }).join('')}
           </div>`;

    const feedbackSection = c.status === 'Resolved' ? `
        <div class="info-tile mt-1">
            <h4>Citizen Resolution Verification &amp; Feedback</h4>
            ${c.rating > 0
                ? `<p><strong>Your Rating:</strong> ${'⭐'.repeat(c.rating)} (${c.rating}/5) &mdash; "${c.feedback}"</p>`
                : `<div class="star-picker" id="star-picker">
                    ${[1,2,3,4,5].map(n => `<button type="button" class="star-btn" data-star="${n}">★</button>`).join('')}
                   </div>
                   <input type="text" id="fb-text" placeholder="Share your feedback on resolution quality...">
                   <div class="btn-group mt-half">
                       <button type="button" class="btn btn-green btn-sm" onclick="submitFeedback('${c.id}')">Submit Rating</button>
                       <button type="button" class="btn btn-outline-red btn-sm" onclick="reopenComplaint('${c.id}')">Not Resolved? Reopen Complaint</button>
                   </div>`
            }
        </div>
    ` : '';

    container.innerHTML = `
        <div class="info-tile">
            <div class="card-header-flex">
                <div>
                    <span class="code-pill">${c.id}</span>
                    <span class="badge prio-${c.priority}">${c.priority}</span>
                    <h3 class="mt-half">${c.title}</h3>
                </div>
                <span class="badge ${getStatusBadgeClass(c.status)}">${c.status}</span>
            </div>
            <p><strong>Category:</strong> ${c.category} &bull; <strong>Submitted:</strong> ${c.createdAt}</p>
            <p><strong>Location:</strong> ${c.village}, ${c.gp} GP, ${c.taluk} Taluk, ${c.district} (${c.landmark})</p>
            <p><strong>Assigned Department / Official:</strong> ${c.assignedTo} &bull; <strong>Expected Resolution:</strong> ${c.expectedDate}</p>
            <p class="mt-half">${c.description}</p>
            <div class="ann-card mt-half">
                <small>Latest Panchayat Official Remark</small>
                <p>${c.remark}</p>
            </div>
            ${c.image ? `<div class="mt-half"><strong>Citizen Uploaded Photo:</strong><br><img src="${c.image}" style="max-height:140px;border-radius:8px;margin-top:4px;"></div>` : ''}
            ${c.proofImage ? `<div class="mt-half"><strong>Official Resolution Proof Photo:</strong><br><img src="${c.proofImage}" style="max-height:140px;border-radius:8px;margin-top:4px;"></div>` : ''}
            ${timelineHtml}
            ${feedbackSection}
        </div>
    `;

    // Bind interactive stars
    let selectedStar = 5;
    document.querySelectorAll('.star-btn').forEach(btn => {
        btn.onclick = () => {
            selectedStar = Number(btn.dataset.star);
            document.querySelectorAll('.star-btn').forEach(b =>
                b.classList.toggle('active', Number(b.dataset.star) <= selectedStar)
            );
            btn.parentElement.dataset.selected = selectedStar;
        };
    });
}

window.submitFeedback = function(id) {
    const picker = document.getElementById('star-picker');
    const rating = Number(picker?.dataset.selected || 5);
    const feedback = document.getElementById('fb-text').value.trim() || 'Satisfied with resolution.';
    const list = getComplaints();
    const item = list.find(c => c.id === id);
    if (item) {
        item.rating = rating;
        item.feedback = feedback;
        writeStore(KEYS.COMPLAINTS, list);
        renderTrackedComplaint(id);
    }
};

window.reopenComplaint = function(id) {
    const list = getComplaints();
    const item = list.find(c => c.id === id);
    if (item) {
        item.status = 'Under Review';
        item.rating = 0;
        item.remark = 'Reopened by citizen: Issue reported as not completely resolved.';
        item.history.push({ date: new Date().toISOString().split('T')[0], status: 'Reopened', note: 'Citizen requested re-inspection.' });
        writeStore(KEYS.COMPLAINTS, list);
        addNotification(`Complaint ${id} was reopened by the citizen for re-inspection.`);
        renderTrackedComplaint(id);
    }
};

document.getElementById('track-search-btn').onclick = () => {
    const q = document.getElementById('track-search-input').value;
    if (q.trim()) renderTrackedComplaint(q);
};

function renderRecentPublicTickets() {
    const list = getComplaints().slice(0, 6);
    document.getElementById('track-recent-list').innerHTML = list.map(c => `
        <div class="mini-ticket" onclick="inspectFromList('${c.id}')">
            <div class="flex-between">
                <strong>${c.id}</strong>
                <span class="badge ${getStatusBadgeClass(c.status)}">${c.status}</span>
            </div>
            <p class="small-text mt-half"><strong>${c.title}</strong></p>
            <small class="muted">${c.village}, ${c.gp} GP</small>
        </div>
    `).join('');
}

window.inspectFromList = function(id) {
    navigateTo('track');
    document.getElementById('track-search-input').value = id;
    renderTrackedComplaint(id);
};

// ==================== CITIZEN DASHBOARD ====================
function renderCitizenDashboard() {
    const session = getSession();
    if (!session) return;

    document.getElementById('cit-welcome').textContent = `Welcome, ${session.name}`;
    document.getElementById('cit-location-sub').textContent =
        `${session.village}, ${session.gp} Gram Panchayat, ${session.taluk} Taluk, ${session.district}`;

    const myComplaints = getComplaints().filter(c => c.citizenId === session.id || c.citizenMobile === session.mobile);
    document.getElementById('cit-stat-total').textContent = myComplaints.length;
    document.getElementById('cit-stat-review').textContent = myComplaints.filter(c => c.status === 'Under Review' || c.status === 'Complaint Submitted').length;
    document.getElementById('cit-stat-progress').textContent = myComplaints.filter(c => c.status === 'Work in Progress' || c.status === 'Assigned to Official').length;
    document.getElementById('cit-stat-resolved').textContent = myComplaints.filter(c => c.status === 'Resolved').length;
    document.getElementById('cit-stat-rejected').textContent = myComplaints.filter(c => c.status === 'Rejected').length;

    const query = (document.getElementById('cit-history-search').value || '').toLowerCase();
    const filtered = myComplaints.filter(c => c.id.toLowerCase().includes(query) || c.title.toLowerCase().includes(query));

    document.getElementById('cit-history-tbody').innerHTML = filtered.length
        ? filtered.map(c => `
            <tr>
                <td><strong>${c.id}</strong><br><small>${c.createdAt}</small></td>
                <td>${c.title}<br><small class="muted">${c.category}</small></td>
                <td>${c.village}</td>
                <td><span class="badge prio-${c.priority}">${c.priority}</span></td>
                <td><span class="badge ${getStatusBadgeClass(c.status)}">${c.status}</span></td>
                <td><button type="button" class="btn btn-sm btn-navy" onclick="inspectFromList('${c.id}')">Track / Rate</button></td>
            </tr>
        `).join('')
        : `<tr><td colspan="6">No complaints found. Click "+ Submit New Complaint" to file one.</td></tr>`;
}

document.getElementById('cit-history-search').oninput = renderCitizenDashboard;

// ==================== ADMIN & OFFICIAL DASHBOARD ====================
function renderAdminDashboard() {
    const session = getSession();
    if (!session) return;

    const isSuper = session.role === 'admin';
    document.getElementById('admin-welcome-title').textContent = isSuper
        ? 'Super Administrator Control Center'
        : `Gram Panchayat Official Desk (${session.gp} GP)`;
    document.getElementById('admin-role-subtitle').textContent = `Logged in as: ${session.name} • Role: ${session.role.toUpperCase()}`;

    // Role-based UI visibility
    document.querySelectorAll('.super-only').forEach(el => el.classList.toggle('hidden', !isSuper));

    const all = getComplaints();
    const scoped = isSuper ? all : all.filter(c => c.gp === session.gp);

    document.getElementById('adm-stat-total').textContent = scoped.length;
    document.getElementById('adm-stat-new').textContent = scoped.filter(c => c.status === 'Complaint Submitted').length;
    document.getElementById('adm-stat-pending').textContent = scoped.filter(c => c.status === 'Under Review' || c.status === 'Assigned to Official').length;
    document.getElementById('adm-stat-progress').textContent = scoped.filter(c => c.status === 'Work in Progress').length;
    document.getElementById('adm-stat-resolved').textContent = scoped.filter(c => c.status === 'Resolved').length;
    document.getElementById('adm-stat-rejected').textContent = scoped.filter(c => c.status === 'Rejected').length;

    // Populate filter dropdowns
    const districts = [...new Set(scoped.map(c => c.district))];
    const gps = [...new Set(scoped.map(c => c.gp))];
    const dSel = document.getElementById('adm-filter-district');
    const gSel = document.getElementById('adm-filter-gp');
    const cSel = document.getElementById('adm-filter-category');

    if (dSel.options.length <= 1) dSel.innerHTML = '<option value="All">All Districts</option>' + districts.map(d => `<option value="${d}">${d}</option>`).join('');
    if (gSel.options.length <= 1) gSel.innerHTML = '<option value="All">All Gram Panchayats</option>' + gps.map(g => `<option value="${g}">${g}</option>`).join('');
    if (cSel.options.length <= 1) cSel.innerHTML = '<option value="All">All Categories</option>' + CATEGORIES.map(c => `<option value="${c.name}">${c.name}</option>`).join('');

    filterAndRenderAdminTable(scoped);
    renderAnalyticsCharts(scoped);
    if (isSuper) {
        renderSuperAdminLists();
    }
}

function filterAndRenderAdminTable(baseList) {
    const q = document.getElementById('adm-search-id').value.toLowerCase();
    const fDist = document.getElementById('adm-filter-district').value;
    const fGp = document.getElementById('adm-filter-gp').value;
    const fCat = document.getElementById('adm-filter-category').value;
    const fPrio = document.getElementById('adm-filter-priority').value;
    const fStat = document.getElementById('adm-filter-status').value;

    const filtered = baseList.filter(c =>
        (c.id.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) &&
        (fDist === 'All' || c.district === fDist) &&
        (fGp === 'All' || c.gp === fGp) &&
        (fCat === 'All' || c.category === fCat) &&
        (fPrio === 'All' || c.priority === fPrio) &&
        (fStat === 'All' || c.status === fStat)
    );

    document.getElementById('adm-complaints-tbody').innerHTML = filtered.map(c => `
        <tr class="${c.priority === 'Emergency' ? 'row-emergency' : ''}">
            <td><strong>${c.id}</strong><br><small>${c.createdAt}</small></td>
            <td><strong>${c.village}</strong><br><small>${c.gp} GP, ${c.district}</small></td>
            <td><strong>${c.title}</strong><br><small class="muted">${c.category}</small></td>
            <td><span class="badge prio-${c.priority}">${c.priority}</span></td>
            <td><small>${c.assignedTo}</small></td>
            <td><span class="badge ${getStatusBadgeClass(c.status)}">${c.status}</span></td>
            <td><button type="button" class="btn btn-sm btn-navy" onclick="openManageModal('${c.id}')">Manage</button></td>
        </tr>
    `).join('') || `<tr><td colspan="7">No matching complaints found.</td></tr>`;
}

['adm-search-id', 'adm-filter-district', 'adm-filter-gp', 'adm-filter-category', 'adm-filter-priority', 'adm-filter-status']
    .forEach(id => document.getElementById(id).addEventListener('input', renderAdminDashboard));

// Admin Sub-Tab Switcher
document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.onclick = () => {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.admin-tab-panel').forEach(p => p.classList.add('hidden'));
        tab.classList.add('active');
        document.getElementById(`admtab-${tab.dataset.admtab}`).classList.remove('hidden');
    };
});

// Manage Complaint Modal
window.openManageModal = function(id) {
    const c = getComplaints().find(item => item.id === id);
    if (!c) return;

    document.getElementById('m-id').value = c.id;
    document.getElementById('manage-modal-title').textContent = `Manage Complaint ${c.id}`;
    document.getElementById('m-status').value = c.status;
    document.getElementById('m-assigned').value = c.assignedTo;
    document.getElementById('m-expected-date').value = c.expectedDate !== 'Pending Review' ? c.expectedDate : '';
    document.getElementById('m-remark').value = c.remark;

    document.getElementById('manage-complaint-details').innerHTML = `
        <p><strong>Citizen:</strong> ${c.citizenName} (${c.citizenMobile}) &bull; <strong>Location:</strong> ${c.village}, ${c.gp} GP (${c.landmark})</p>
        <p class="mt-half"><strong>Issue:</strong> ${c.description}</p>
        ${c.docName ? `<p class="small-text mt-half">📎 Document Attached: <strong>${c.docName}</strong></p>` : ''}
        ${c.image ? `<img src="${c.image}" style="max-height:110px;border-radius:6px;margin-top:6px;">` : ''}
    `;
    openModal('manage-modal');
};

document.getElementById('manage-complaint-form').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('m-id').value;
    const list = getComplaints();
    const c = list.find(item => item.id === id);
    if (!c) return;

    const proofFile = document.getElementById('m-proof-img').files[0];
    if (proofFile) {
        c.proofImage = await compressImage(proofFile);
    }

    c.status = document.getElementById('m-status').value;
    c.assignedTo = document.getElementById('m-assigned').value;
    c.expectedDate = document.getElementById('m-expected-date').value || c.expectedDate;
    c.remark = document.getElementById('m-remark').value.trim();
    c.history.push({
        date: new Date().toISOString().split('T')[0],
        status: c.status,
        note: `${c.remark} (Assigned: ${c.assignedTo})`
    });

    writeStore(KEYS.COMPLAINTS, list);
    addNotification(`Complaint ${c.id} updated to "${c.status}" by Panchayat official.`);
    document.getElementById('manage-modal').classList.add('hidden');
    renderAdminDashboard();
};

// Analytics Bar Charts
function renderAnalyticsCharts(list) {
    const maxCount = Math.max(1, list.length);
    const catBox = document.getElementById('chart-category-bars');
    catBox.innerHTML = CATEGORIES.slice(0, 7).map(cat => {
        const count = list.filter(c => c.category === cat.name).length;
        const pct = Math.round((count / maxCount) * 100);
        return `<div class="bar-row"><span>${cat.name}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><strong>${count}</strong></div>`;
    }).join('');

    const villages = [...new Set(list.map(c => c.village))];
    const vilBox = document.getElementById('chart-village-bars');
    vilBox.innerHTML = villages.map(v => {
        const count = list.filter(c => c.village === v).length;
        const pct = Math.round((count / maxCount) * 100);
        return `<div class="bar-row"><span>${v}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:#1e3a8a"></div></div><strong>${count}</strong></div>`;
    }).join('');
}

// Super Admin: Locations, Announcements & Users
function renderSuperAdminLists() {
    const locs = getLocations();
    let html = '<div class="about-grid">';
    for (const [state, dists] of Object.entries(locs)) {
        for (const [dist, taluks] of Object.entries(dists)) {
            for (const [taluk, gps] of Object.entries(taluks)) {
                for (const [gp, villages] of Object.entries(gps)) {
                    html += `<div class="info-tile"><strong>${gp} GP</strong> (${taluk}, ${dist})<br><small>${villages.join(', ')}</small></div>`;
                }
            }
        }
    }
    html += '</div>';
    document.getElementById('location-tree-display').innerHTML = html;

    document.getElementById('admin-announcements-list').innerHTML = getAnnouncements().map(a => `
        <div class="ann-card"><small>${a.gp} &bull; ${a.date}</small><h4>${a.title}</h4><p class="small-text">${a.body}</p></div>
    `).join('');

    document.getElementById('adm-users-tbody').innerHTML = getUsers().map(u => `
        <tr><td>${u.name}</td><td>${u.mobile}</td><td><span class="badge st-assigned">${u.role}</span></td><td>${u.village}, ${u.gp}</td></tr>
    `).join('');
}

document.getElementById('add-location-form').onsubmit = (e) => {
    e.preventDefault();
    const locs = getLocations();
    const d = document.getElementById('loc-district').value.trim();
    const t = document.getElementById('loc-taluk').value.trim();
    const g = document.getElementById('loc-gp').value.trim();
    const v = document.getElementById('loc-village').value.trim();

    locs.Karnataka[d] = locs.Karnataka[d] || {};
    locs.Karnataka[d][t] = locs.Karnataka[d][t] || {};
    locs.Karnataka[d][t][g] = locs.Karnataka[d][t][g] || [];
    if (!locs.Karnataka[d][t][g].includes(v)) locs.Karnataka[d][t][g].push(v);

    writeStore(KEYS.LOCATIONS, locs);
    bindLocationSelectors('c');
    bindLocationSelectors('reg');
    renderSuperAdminLists();
    e.target.reset();
    alert(`Village "${v}" added under ${g} Gram Panchayat!`);
};

document.getElementById('add-announcement-form').onsubmit = (e) => {
    e.preventDefault();
    const list = getAnnouncements();
    list.unshift({
        id: 'ANN-' + Date.now(),
        title: document.getElementById('ann-title').value.trim(),
        gp: document.getElementById('ann-gp').value.trim(),
        date: new Date().toISOString().split('T')[0],
        body: document.getElementById('ann-body').value.trim()
    });
    writeStore(KEYS.ANNOUNCEMENTS, list);
    addNotification(`New Gram Panchayat Notice: ${list[0].title}`);
    renderSuperAdminLists();
    e.target.reset();
};

// Export Admin CSV Report
document.getElementById('export-csv-btn').onclick = () => {
    const rows = [['Complaint ID', 'Date', 'District', 'Taluk', 'Gram Panchayat', 'Village', 'Category', 'Priority', 'Status', 'Assigned Official']];
    getComplaints().forEach(c => {
        rows.push([c.id, c.createdAt, c.district, c.taluk, c.gp, c.village, c.category, c.priority, c.status, c.assignedTo]);
    });
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `GramConnect_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
};

document.getElementById('print-report-btn').onclick = () => window.print();

// ==================== NOTIFICATIONS, LANGUAGE & ACCESSIBILITY ====================
function renderNotifications() {
    const list = getNotifications();
    const unreadCount = list.filter(n => n.unread).length;
    document.getElementById('notif-badge').textContent = unreadCount;
    document.getElementById('notification-list').innerHTML = list.map(n => `
        <div class="notif-item ${n.unread ? 'unread' : ''}">
            <p>${n.text}</p>
            <small class="muted">${n.time}</small>
        </div>
    `).join('');
}

document.getElementById('notif-bell-btn').onclick = () => {
    document.getElementById('notification-drawer').classList.toggle('hidden');
};
document.getElementById('close-notif-btn').onclick = () => {
    document.getElementById('notification-drawer').classList.add('hidden');
};
document.getElementById('mark-all-read-btn').onclick = () => {
    const list = getNotifications().map(n => ({ ...n, unread: false }));
    writeStore(KEYS.NOTIFICATIONS, list);
    renderNotifications();
};

document.getElementById('font-toggle-btn').onclick = () => {
    document.body.classList.toggle('large-text');
};

document.getElementById('lang-toggle-btn').onclick = () => {
    currentLang = currentLang === 'en' ? 'kn' : 'en';
    document.getElementById('lang-toggle-btn').textContent = currentLang === 'en' ? 'ಕನ್ನಡ' : 'English';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
};

document.getElementById('mobile-menu-btn').onclick = () => {
    document.getElementById('main-nav').classList.toggle('open');
};

document.getElementById('open-privacy-btn').onclick = () => {
    document.getElementById('receipt-modal-title').textContent = 'Privacy Policy & Terms of Service';
    document.getElementById('receipt-modal-body').innerHTML = `
        <p class="small-text"><strong>Data Protection:</strong> Citizen mobile numbers and addresses are protected under Gram Panchayat e-Governance norms and used solely for grievance resolution updates.</p>
        <p class="small-text mt-half"><strong>Anonymous Reporting:</strong> Identity fields are masked on public trackers when anonymous reporting is selected.</p>
    `;
    openModal('receipt-modal');
};

// ==================== INITIALIZE APPLICATION ====================
bindLocationSelectors('c');
bindLocationSelectors('reg');
initComplaintForm();
updateHeaderAuth();
renderHomeStatsAndLists();
renderNotifications();