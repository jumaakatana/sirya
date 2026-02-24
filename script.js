// ===== APP STATE =====
const AppState = {
    currentUser: null,
    isAuthenticated: false,
    printers: [],
    printJobs: [],
    users: [],
    activities: [],
    notifications: []
};

// ===== INITIAL DATA =====
const initialData = {
    printers: [
        { id: 1, name: 'Office Printer 01', model: 'HP LaserJet 400', status: 'online', jobsInQueue: 2 },
        { id: 2, name: 'Lobby Printer', model: 'Canon MF274C', status: 'online', jobsInQueue: 1 },
        { id: 3, name: 'Main Floor Printer', model: 'Brother MFC-LT8300CDW', status: 'online', jobsInQueue: 3 },
        { id: 4, name: 'Warehouse Printer', model: 'Epson ET-44150', status: 'error', jobsInQueue: 0 }
    ],
    printJobs: [
        { id: 1, document: 'Monthly Report', printer: 'Office Printer 01', user: 'jdee', status: 'complete', pages: 5, totalPages: 5 },
        { id: 2, document: 'Invoice #12345', printer: 'Lobby Printer', user: 'klam', status: 'complete', pages: 2, totalPages: 2 },
        { id: 3, document: 'Marketing Plan', printer: 'Main Floor Printer', user: 'maiylor', status: 'complete', pages: 8, totalPages: 8 },
        { id: 4, document: 'Project Proposal', printer: 'Office Printer 01', user: 's.smith', status: 'printing', pages: 2, totalPages: 16 },
        { id: 5, document: 'Budget Report', printer: 'Lobby Printer', user: 'jdee', status: 'pending', pages: 12, totalPages: 12 }
    ],
    users: [
        { name: 'jdee', role: 'admin', pagesPrinted: 47 },
        { name: 'klam', role: 'user', pagesPrinted: 23 },
        { name: 'maiylor', role: 'user', pagesPrinted: 31 },
        { name: 's.smith', role: 'user', pagesPrinted: 16 },
        { name: 'r.johnson', role: 'user', pagesPrinted: 8 }
    ],
    activities: [
        { id: 1, text: 'Monthly Report printed on Office Printer 01', time: '2 min ago', icon: 'file-pdf' },
        { id: 2, text: 'New job queued: floorplan.png', time: '15 min ago', icon: 'image' },
        { id: 3, text: 'Invoice #12345 completed', time: '32 min ago', icon: 'file-invoice' },
        { id: 4, text: 'Paper jam cleared on Warehouse Printer', time: '1 hour ago', icon: 'wrench' }
    ]
};

// ===== DOM ELEMENTS =====
const DOM = {
    welcomePage: document.getElementById('welcome-page'),
    dashboardPage: document.getElementById('dashboard-page'),
    loginForm: document.getElementById('login-form'),
    loginBtn: document.getElementById('login-btn'),
    logoutBtn: document.getElementById('logout-btn'),
    username: document.getElementById('username'),
    password: document.getElementById('password'),
    rememberMe: document.getElementById('remember-me'),
    displayUsername