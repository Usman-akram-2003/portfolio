export type Platform = 'Windows' | 'Android' | 'Flutter' | 'Dual-App Suite';

export interface AppScreenshot {
  label: string;
  src?: string;
  alt: string;
  frame: 'desktop' | 'phone';
  mediaType?: 'image' | 'video';
  poster?: string;
  darkBg?: boolean;
  appPart?: string;
  pendingMeta?: {
    title: string;
    subtitle: string;
    features: string[];
    downloadUrl?: string;
    downloadLabel?: string;
  };
}

export interface SuiteAppPart {
  name: string;
  platform: string;
  description: string;
}

export interface DownloadLink {
  label: string;
  sublabel?: string;
  url: string;
  kind: 'windows' | 'android';
}

export interface AppProject {
  id: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  platforms: Platform[];
  primaryPlatform: string;
  previewMode: 'desktop' | 'phone' | 'dual' | 'pending';
  featured?: boolean;
  logoSrc?: string;
  suiteApps?: SuiteAppPart[];
  screenshots: AppScreenshot[];
  accentColor: string;
  surfaceTint: string;
  statPrimary: string;
  statSecondary: string;
  badge?: string;
  summary: string;
  role: string;
  timeline: string;
  techStack: string[];
  challenge: string;
  approach: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  downloads?: DownloadLink[];
  demoDuration?: string;
  links: {
    github?: string;
    githubLabel?: string;
    secondaryRepo?: { label: string; url: string };
    website?: string;
    statusBadge?: string;
  };
}

export const PROFILE = {
  name: 'M Usman Akram',
  shortName: 'M Usman Akram',
  initials: 'UA',
  avatarSrc: '/profile.jpg',
  role: 'App Developer',
  education: 'BS CS · COMSATS University Islamabad',
  location: 'Islamabad, Pakistan',
  availability: 'Open to internships & app projects',
  email: 'usmanakrammu@gmail.com',
  heroHeadlineStart: 'Building Windows & Android apps that feel',
  heroHeadlineItalic: 'effortless.',
  heroSubtitle:
    'I’m M Usman Akram, an App Developer pursuing a BS in Computer Science at COMSATS University Islamabad. I design and engineer complete Windows desktop and Android mobile ecosystems—from multi-connection download suites to algorithmic university schedulers and cloud-synced apps.',
  metrics: [
    { value: '07 Apps', label: 'Across 5 Products' },
    { value: 'Win · Android', label: 'Desktop & Mobile Ecosystems' },
    { value: 'Flutter · Kotlin', label: 'Core Engineering Stack' },
    { value: 'BS CS', label: 'COMSATS University Islamabad' },
  ],
  aboutLead:
    'Great software solves real everyday friction across every screen you use—connecting Windows desktop power with fast, dependable Android companions.',
  aboutParagraphs: [
    'As a BS Computer Science student at COMSATS University Islamabad, I combine strong CS fundamentals—like Genetic Algorithms, Constraint Satisfaction, and multi-threaded networking—with clean, human-centered UI design.',
    'I have built two full Windows + Android dual-app suites (FastDL and EduSync Scheduler), a server monitor for Windows and Android (OpsPulse), and two standalone mobile apps (Habit Tracker and Street Light Manager), owning architecture, engines, cloud synchronization, installers, and releases end to end.',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Usman-akram-2003' },
    { label: 'FastDL Site', href: 'https://usman-akram-2003.github.io/FastDL/' },
    { label: 'Email', href: 'mailto:usmanakrammu@gmail.com' },
  ],
};

export const PROJECTS: AppProject[] = [
  {
    id: 'fastdl',
    name: 'FastDL Suite',
    tagline:
      'Two connected apps—FastDL for Windows and FastDL for Android—delivering multi-connection downloads, media extraction, torrents, and live cross-device remote control.',
    category: 'Utilities & Networking · 2 Apps',
    year: '2026',
    platforms: ['Windows', 'Android', 'Dual-App Suite'],
    primaryPlatform: 'Windows + Android',
    previewMode: 'dual',
    featured: true,
    logoSrc: '/apps/fastdl/logo.png',
    suiteApps: [
      {
        name: 'FastDL for Windows',
        platform: 'Windows 10/11',
        description:
          'Desktop workbench with up to 32 parallel HTTP streams, browser video button, Site Grabber, FFmpeg converter/trimmer, and installer.',
      },
      {
        name: 'FastDL for Android',
        platform: 'Kotlin · Jetpack Compose',
        description:
          'Native Android companion with up to 16 parallel connections, Share-to-FastDL, built-in media-sniffing browser, torrents, and Send-to-PC control.',
      },
    ],
    screenshots: [
      {
        label: 'Dark UI',
        src: '/apps/fastdl/main-dark.png',
        alt: 'FastDL for Windows dark mode download workbench',
        frame: 'desktop',
        darkBg: true,
        appPart: 'Windows App',
      },
      {
        label: 'Light UI',
        src: '/apps/fastdl/main-light.png',
        alt: 'FastDL for Windows light mode download workbench',
        frame: 'desktop',
        appPart: 'Windows App',
      },
      {
        label: 'Site Grabber',
        src: '/apps/fastdl/grabber-light.png',
        alt: 'FastDL site grabber file selector',
        frame: 'desktop',
        appPart: 'Windows App',
      },
      {
        label: 'Browser Capture',
        src: '/apps/fastdl/shot-video-button.png',
        alt: 'FastDL browser extension video capture overlay',
        frame: 'desktop',
        appPart: 'Windows App',
      },
      {
        label: 'My Devices',
        src: '/apps/fastdl/android-devices.png',
        alt: 'FastDL for Android My Devices cross-device remote control connected to Windows PC',
        frame: 'phone',
        appPart: 'Android App',
      },
      {
        label: 'Social Apps',
        src: '/apps/fastdl/android-apps.png',
        alt: 'FastDL for Android Download from Apps sheet for Instagram, Facebook, YouTube, and TikTok',
        frame: 'phone',
        appPart: 'Android App',
      },
      {
        label: 'Add & Send to PC',
        src: '/apps/fastdl/android-add.png',
        alt: 'FastDL for Android Add a download sheet with This phone and Send to PC destination toggle',
        frame: 'phone',
        appPart: 'Android App',
      },
      {
        label: 'Home',
        src: '/apps/fastdl/android-home.png',
        alt: 'FastDL for Android home screen with top action bar and Add link button',
        frame: 'phone',
        appPart: 'Android App',
      },
    ],
    accentColor: '#2563EB',
    surfaceTint: '#F2F6FF',
    statPrimary: '2 Apps',
    statSecondary: 'Windows + Android',
    badge: '2-App Suite · Free Download',
    summary:
      'A complete cross-device download ecosystem offering direct downloads for both Windows (.exe installer / Scoop) and Android (APK). Sign in once to sync history and send or control active downloads between your phone and PC.',
    role: 'Creator & Lead Developer (Windows + Android)',
    timeline: 'Windows Live · Android v0.6.1 Live',
    techStack: [
      'Kotlin & Compose',
      'Python / Windows Engine',
      'yt-dlp & FFmpeg',
      'aria2c Torrents',
      'Browser Extension',
      'Supabase Cloud Sync',
    ],
    challenge:
      'Desktop and mobile download managers rarely work together—users end up stuck with single-threaded browser downloads, broken resumes, and manual link transfers between phone and PC.',
    approach:
      'Built two native-grade apps sharing a dynamic work-stealing HTTP segment architecture (32 connections on Windows, 16 on Android) connected through Supabase Cloud Sync and a "My Devices" remote control queue.',
    highlights: [
      'FastDL for Windows: 32-thread engine, Site Grabber, browser extension video button, 1-click FFmpeg MP3/Trim, and Windows installer.',
      'FastDL for Android: Native Kotlin + Material 3 Jetpack Compose app with yt-dlp, FFmpeg, aria2c torrents, Share-to-FastDL, and built-in media browser.',
      'Cross-device "My Devices" bridge: send links from Android to Windows (or vice versa) and remotely Pause, Resume, or Cancel live transfers.',
    ],
    metrics: [
      { label: 'Suite Size', value: '2 Apps' },
      { label: 'Max Streams', value: '16–32x' },
      { label: 'Media Sites', value: '1,800+' },
    ],
    downloads: [
      {
        label: 'Download for Windows',
        sublabel: 'FastDL-Setup.exe',
        url: 'https://github.com/Usman-akram-2003/FastDL/releases/latest/download/FastDL-Setup.exe',
        kind: 'windows',
      },
      {
        label: 'Download for Android',
        sublabel: 'Latest APK (Android 10+)',
        url: 'https://usman-akram-2003.github.io/FastDL/android.html',
        kind: 'android',
      },
    ],
    links: {
      website: 'https://usman-akram-2003.github.io/FastDL/',
      github: 'https://github.com/Usman-akram-2003/FastDL',
      githubLabel: 'Windows Repo',
      secondaryRepo: {
        label: 'Android Repo',
        url: 'https://github.com/Usman-akram-2003/FastDL-Android',
      },
    },
  },
  {
    id: 'edusync',
    name: 'EduSync Scheduler Suite',
    tagline:
      'Two synchronized Flutter apps—a Windows Admin app for data entry, allocation & Genetic Algorithm scheduling, plus an Android Viewer app for students and faculty.',
    category: 'Education & Algorithms · 2 Apps',
    year: '2026',
    platforms: ['Windows', 'Android', 'Flutter', 'Dual-App Suite'],
    primaryPlatform: 'Windows Admin + Android Viewer',
    previewMode: 'dual',
    featured: true,
    logoSrc: '/apps/edusync/logo.png',
    suiteApps: [
      {
        name: 'EduSync Admin (Timetable Maker)',
        platform: 'Windows Desktop · Flutter',
        description:
          'Complete admin workstation for Data Entry (teachers, courses, classes, rooms), Assignments & Room Allocation, AI Genetic Algorithm + CSP scheduling engine, Matrix editing, Workload analytics, and Datesheet publishing.',
      },
      {
        name: 'EduSync Viewer (Student & Faculty)',
        platform: 'Android Mobile · Flutter',
        description:
          'Real-time companion mobile app synced via Firebase for Classwise, Teacherwise, and Roomwise schedules, exam datesheets, notifications, and Urdu/English script support.',
      },
    ],
    screenshots: [
      {
        label: 'Full Walkthrough (3:06)',
        src: '/apps/edusync/edusync-demo.mp4',
        poster: '/apps/edusync/admin-matrix.png',
        alt: 'EduSync Scheduler full product walkthrough demo video',
        frame: 'desktop',
        mediaType: 'video',
        darkBg: true,
        appPart: 'Demo Video',
      },
      {
        label: 'Schedule Matrix',
        src: '/apps/edusync/admin-matrix.png',
        alt: 'EduSync Admin clash-free Schedule Matrix v2.4',
        frame: 'desktop',
        appPart: 'Admin (Windows)',
      },
      {
        label: 'Smart Allocator & Engine',
        src: '/apps/edusync/admin-allocator.png',
        alt: 'EduSync Admin Smart Allocator with Elective Groups, Room Allocation, and AI Genetic Algorithm Engine',
        frame: 'desktop',
        appPart: 'Admin (Windows)',
      },
      {
        label: 'Manage Data',
        src: '/apps/edusync/admin-data-entry.png',
        alt: 'EduSync Admin Data Entry for departments, teachers, courses, classes, and rooms',
        frame: 'desktop',
        appPart: 'Admin (Windows)',
      },
      {
        label: 'Workload Analytics',
        src: '/apps/edusync/admin-workload.png',
        alt: 'EduSync Admin teacher workload analytics dashboard',
        frame: 'desktop',
        appPart: 'Admin (Windows)',
      },
      {
        label: 'Exam Datesheets',
        src: '/apps/edusync/admin-datesheet.png',
        alt: 'EduSync Admin exam datesheet import and class mapping',
        frame: 'desktop',
        appPart: 'Admin (Windows)',
      },
      {
        label: 'Mobile Dashboard',
        src: '/apps/edusync/dashboard-classic.png',
        alt: 'EduSync Viewer Android mobile classic dashboard',
        frame: 'phone',
        appPart: 'Viewer (Android)',
      },
      {
        label: 'Mobile Datesheet',
        src: '/apps/edusync/datesheet-classic.png',
        alt: 'EduSync Viewer Android mobile exam datesheet screen',
        frame: 'phone',
        appPart: 'Viewer (Android)',
      },
      {
        label: 'Midnight Theme',
        src: '/apps/edusync/dashboard-midnight.png',
        alt: 'EduSync Viewer Android mobile midnight dark theme',
        frame: 'phone',
        darkBg: true,
        appPart: 'Viewer (Android)',
      },
    ],
    accentColor: '#0D9488',
    surfaceTint: '#F0FDFA',
    statPrimary: '2 Apps',
    statSecondary: 'Admin + Viewer',
    badge: '2-App Suite · GA + CSP Engine',
    summary:
      'Built to replace manual university scheduling: the Windows Admin app handles Excel/manual data entry, teacher-course assignments, room allocation, and on-device Genetic Algorithm + CSP clash elimination before publishing straight to the Android Viewer app.',
    role: 'Full-Stack Flutter Developer (Desktop + Mobile)',
    timeline: 'Admin Desktop + Android Viewer Live',
    techStack: [
      'Flutter (Win + Android)',
      'GA + CSP Engine',
      'Firebase Firestore',
      'Provider MVVM',
      'Syncfusion XLSX/PDF',
      'Noto Nastaliq Urdu',
    ],
    challenge:
      'Academic administrators spend weeks manually resolving teacher, room, and section clashes across morning/evening shifts and electives—and then struggle to distribute updates cleanly to students.',
    approach:
      'Separated the workflow into two purpose-built apps: a Windows Admin workstation for structured data entry, smart allocations, on-device GA + CSP scheduling, and workload auditing, synced via Cloud Firestore to an instant Android Viewer app.',
    highlights: [
      'EduSync Admin (Windows): Manage Data (Excel import + CRUD), Smart Allocator (electives, room allocation, AI Genetic Algorithm + CSP engine), Clash-Free Schedule Matrix, and Workload Analytics.',
      'EduSync Viewer (Android): Classwise, Teacherwise, and Roomwise views, interactive Exam Datesheets, Classic & Midnight themes, and home-screen shortcuts.',
      'Export & bilingual pipeline: branded Syncfusion Excel/PDF exports, OCR datesheet parsing, and bundled Noto Nastaliq Urdu rendering.',
    ],
    metrics: [
      { label: 'Suite Size', value: '2 Apps' },
      { label: 'Engine', value: 'GA + CSP' },
      { label: 'Conflict Check', value: '0 Clashes' },
    ],
    demoDuration: '3:06',
    links: {
      github: 'https://github.com/Usman-akram-2003/Timetable_maker_app',
      githubLabel: 'Admin App Repo',
      secondaryRepo: {
        label: 'Viewer App Repo',
        url: 'https://github.com/Usman-akram-2003/Timetable_viewer_app',
      },
    },
  },
  {
    id: 'opspulse',
    name: 'OpsPulse',
    tagline:
      'Server and Docker monitor for Windows and Android that alerts you when an app crashes, explains why in plain words, and fixes common causes safely.',
    category: 'Developer Tools & DevOps',
    year: '2026',
    platforms: ['Windows', 'Android', 'Flutter'],
    primaryPlatform: 'Windows + Android',
    previewMode: 'dual',
    featured: true,
    logoSrc: '/apps/opspulse/logo.png',
    screenshots: [
      {
        label: 'Server',
        src: '/apps/opspulse/windows-server.png',
        alt: 'OpsPulse for Windows showing live server charts and Docker containers',
        frame: 'desktop',
        darkBg: true,
        appPart: 'Windows App',
      },
      {
        label: 'Fix History',
        src: '/apps/opspulse/windows-fix-history.png',
        alt: 'OpsPulse for Windows fix history listing two crashed apps that Auto-fix brought back',
        frame: 'desktop',
        darkBg: true,
        appPart: 'Windows App',
      },
      {
        label: 'Logs',
        src: '/apps/opspulse/windows-logs.png',
        alt: 'OpsPulse for Windows container logs with errors highlighted and an Explain with AI button',
        frame: 'desktop',
        darkBg: true,
        appPart: 'Windows App',
      },
      {
        label: 'Home',
        src: '/apps/opspulse/android-home.png',
        alt: 'OpsPulse for Android home screen with server health and container counts',
        frame: 'phone',
        darkBg: true,
        appPart: 'Android App',
      },
      {
        label: 'Server',
        src: '/apps/opspulse/android-server.png',
        alt: 'OpsPulse for Android live server charts and Docker containers',
        frame: 'phone',
        darkBg: true,
        appPart: 'Android App',
      },
      {
        label: 'Auto-fix',
        src: '/apps/opspulse/android-auto-fix.png',
        alt: 'OpsPulse for Android Auto-fix switch, fix history, and Telegram alerts',
        frame: 'phone',
        darkBg: true,
        appPart: 'Android App',
      },
    ],
    accentColor: '#0284C7',
    surfaceTint: '#F0F9FF',
    statPrimary: 'Auto-fix',
    statSecondary: 'SSH + Docker',
    badge: 'New · In Testing',
    summary:
      'OpsPulse connects straight to Linux servers over SSH, so monitoring needs no account, cloud service, or agent on the server. It watches containers, CPU, memory, disk, websites, and certificates, and sends alerts to Windows, to Android even while the app is closed, or to Telegram.',
    role: 'Creator & Developer (Windows + Android)',
    timeline: 'In testing · Not released yet',
    techStack: [
      'Flutter (Win + Android)',
      'SSH & Docker',
      'Kotlin WorkManager',
      'Gemini & OpenAI APIs',
      'Win32 Tray App',
      'Telegram Bot API',
    ],
    challenge:
      'When a container crashes, developers without a server expert have to log in, read raw logs, and guess at commands on a live system, often long after users have noticed the problem.',
    approach:
      'Kept AI and actions apart: AI or the built-in rules explain the crash, but every fix is a command written in the app that checks first, stops if it is unsafe, and verifies the result. Auto-fix is off by default and tries at most three times in a row.',
    highlights: [
      'One-tap fixes: give a full Redis or an out-of-memory container more room, start a stopped database, or clean up a full disk, always after asking.',
      'Auto-fix with history: brings crashed apps back by itself, leaves apps that were stopped by hand alone, and records whether each fix lasted.',
      'Alerts while closed: Android WorkManager runs a background check about every 15 minutes, and an optional server script sends Telegram alerts by itself.',
      'Privacy by design: passwords and keys stay in secure storage on the device, and server identities are checked on every connection.',
    ],
    metrics: [
      { label: 'Automated Tests', value: '70' },
      { label: 'Guided Fixes', value: '4' },
      { label: 'Accounts Needed', value: '0' },
    ],
    links: {
      statusBadge: 'In Testing · Windows + Android',
    },
  },
  {
    id: 'habit',
    name: 'Habit Tracker',
    tagline:
      'Gamified RPG habit tracker ("Level Up") that turns daily routines and focus sessions into playable quests.',
    category: 'Lifestyle & Gamification',
    year: '2025',
    platforms: ['Flutter', 'Android'],
    primaryPlatform: 'Flutter · Android',
    previewMode: 'phone',
    logoSrc: '/apps/habit/logo.png',
    screenshots: [
      {
        label: 'Quest Board',
        src: '/apps/habit/dashboard.png',
        alt: 'Habit Tracker Level Up Quest Board real Flutter UI',
        frame: 'phone',
        darkBg: true,
      },
      {
        label: 'Focus Mode',
        src: '/apps/habit/focus.png',
        alt: 'Habit Tracker Deep Focus Mode timer real Flutter UI',
        frame: 'phone',
        darkBg: true,
      },
      {
        label: 'Hero Profile',
        src: '/apps/habit/hero.png',
        alt: 'Habit Tracker Hero Profile and Inventory real Flutter UI',
        frame: 'phone',
        darkBg: true,
      },
    ],
    accentColor: '#059669',
    surfaceTint: '#ECFDF5',
    statPrimary: 'RPG XP',
    statSecondary: 'Quests & Focus',
    badge: 'Flutter + Firebase',
    summary:
      'Built in Flutter with Provider MVVM and Firebase Auth/Firestore, Habit Tracker transforms everyday goals into quests with Hero XP, leveling, Gold rewards, Deep Focus timers, avatars, and an in-app item shop.',
    role: 'Flutter Developer & UI Designer',
    timeline: 'v1.0 · Cloud Synced',
    techStack: [
      'Flutter',
      'Dart',
      'Provider',
      'Firebase Auth',
      'Cloud Firestore',
      'SharedPreferences',
    ],
    challenge:
      'Standard checkbox habit apps quickly lose user motivation after the first week because completing routine tasks feels flat and unrewarding.',
    approach:
      'Reframed daily habits as an RPG progression loop—complete quests or timed focus blocks to earn XP and Gold, level up your customizable Hero, unlock achievements, and track consistency through built-in analytics.',
    highlights: [
      'Full RPG progression system: Hero profile, customizable avatars, XP level-up screens, Gold economy, Inventory, and Shop.',
      'Built-in Deep Focus Mode timer and Quest Board synced securely across sessions via Firebase Authentication and Cloud Firestore.',
      'High-contrast dark gaming aesthetic (#121212 surface, #00E676 XP accents, #FFD700 Gold) styled with Russo One & Roboto.',
    ],
    metrics: [
      { label: 'Architecture', value: 'Provider MVVM' },
      { label: 'Core Views', value: '18+ Screens' },
      { label: 'Cloud Backend', value: 'Firebase' },
    ],
    links: {
      statusBadge: 'Local Flutter Build',
    },
  },
  {
    id: 'streetlight',
    name: 'Street Light Manager',
    tagline:
      'Dual-role municipal street light platform for Metropolitan Corporation—combining a Google Maps Admin command side with a GPS-enabled Field Employee app.',
    category: 'Civic Tech · Admin + Employee',
    year: '2025',
    platforms: ['Flutter', 'Android'],
    primaryPlatform: 'Admin + Employee · Android',
    previewMode: 'dual',
    logoSrc: '/apps/streetlight/logo.png',
    suiteApps: [
      {
        name: 'Admin Side (Command & Oversight)',
        platform: 'Role · System Administrator',
        description:
          'Interactive Google Maps plotting color-coded street lights city-wide, City Reports with photos & wattage, Manage Field Staff directory, and 1-tap CSV Data Backup & Export.',
      },
      {
        name: 'Employee Side (Field Operations)',
        platform: 'Role · Field Officer',
        description:
          'Live status KPIs (Working, Faulty, Missing) & Sodium/LED type breakdown, Add New Light with auto-GPS + speed-optimized camera capture, and editable My Reports history.',
      },
    ],
    screenshots: [
      {
        label: 'Live Map',
        src: '/apps/streetlight/admin-map.png',
        alt: 'Street Light Manager Admin Dashboard with live Google Maps color-coded street light pins and Export',
        frame: 'phone',
        appPart: 'Admin Side',
      },
      {
        label: 'City Reports',
        src: '/apps/streetlight/admin-reports.png',
        alt: 'Street Light Manager Admin City Reports with field photos, wattage, status, and CSV Export',
        frame: 'phone',
        appPart: 'Admin Side',
      },
      {
        label: 'Field Staff',
        src: '/apps/streetlight/admin-employees.png',
        alt: 'Street Light Manager Admin Manage Field Staff screen',
        frame: 'phone',
        appPart: 'Admin Side',
      },
      {
        label: 'CSV Backup',
        src: '/apps/streetlight/admin-settings.png',
        alt: 'Street Light Manager Admin Settings with Download CSV of all reports backup',
        frame: 'phone',
        appPart: 'Admin Side',
      },
      {
        label: 'Dashboard',
        src: '/apps/streetlight/dashboard.png',
        alt: 'Street Light Manager Employee Dashboard showing Total, Working, Faulty, Missing counts and fixture types',
        frame: 'phone',
        appPart: 'Employee Side',
      },
      {
        label: 'Live Map',
        src: '/apps/streetlight/employee-map.png',
        alt: 'Street Light Manager Employee full-screen Google Map with color-coded street light markers and Add Light action',
        frame: 'phone',
        appPart: 'Employee Side',
      },
      {
        label: 'Add Light',
        src: '/apps/streetlight/add-light.png',
        alt: 'Street Light Manager Employee Add New Light form with GPS location detection and photo capture',
        frame: 'phone',
        appPart: 'Employee Side',
      },
      {
        label: 'My Profile',
        src: '/apps/streetlight/employee-profile.png',
        alt: 'Street Light Manager Employee Profile showing reports count, active status, and contact info',
        frame: 'phone',
        appPart: 'Employee Side',
      },
      {
        label: 'Role Login',
        src: '/apps/streetlight/login.png',
        alt: 'Street Light Manager dual-role Employee and Admin Login screen',
        frame: 'phone',
        appPart: 'Employee Side',
      },
    ],
    accentColor: '#7C3AED',
    surfaceTint: '#F5F3FF',
    statPrimary: 'Admin + Staff',
    statSecondary: 'Google Maps + GPS',
    badge: 'Metropolitan Corporation',
    summary:
      'A role-based Flutter & Android civic operations app built for Metropolitan Corporation. Administrators monitor city-wide lights on an interactive Google Map, manage field staff, review photo-verified City Reports, and export CSV backups—while Field Employees log and update street lights on-site with auto-GPS and camera capture.',
    role: 'Mobile App Developer',
    timeline: 'Deployed on Android Device',
    techStack: [
      'Flutter',
      'Android',
      'Google Maps SDK',
      'Role-Based Auth',
      'GPS & Camera',
      'CSV Export & Backup',
    ],
    challenge:
      'Municipal street light audits conducted on paper split administrators from field officers—making it slow to see city-wide outages on a map, verify field work with photos, or export clean audit reports.',
    approach:
      'Engineered a dual-role mobile architecture separating Admin oversight (Google Maps live markers, City Reports, Field Staff management, CSV exports) from Employee field workflows (KPI dashboard, auto-GPS Add Light form, speed-optimized photo capture, My Reports).',
    highlights: [
      'Admin Side: Live Google Maps with color-coded street light markers, City Reports with photo/wattage verification, Manage Field Staff CRUD, and 1-tap CSV Data Backup & Export.',
      'Employee Side: Real-time Working/Faulty/Missing KPIs, Sodium/LED breakdown, Add New Light with auto-detected GPS + fast photo capture, and editable My Reports history.',
      'Unified role-based login seamlessly routing System Administrators and Field Officers to tailored workflows and themes.',
    ],
    metrics: [
      { label: 'App Roles', value: 'Admin + Staff' },
      { label: 'Geo Engine', value: 'Google Maps' },
      { label: 'Reporting', value: 'Photo + CSV' },
    ],
    links: {
      statusBadge: 'Deployed on Android',
    },
  },
];

export const CAPABILITIES = [
  {
    number: '01',
    title: 'Android & Windows App Engineering',
    description:
      'Building complete dual-platform suites in native Kotlin / Jetpack Compose, cross-platform Flutter (Windows + Android), and Python desktop tooling.',
    items: ['Kotlin & Jetpack Compose', 'Flutter (Android + Windows)', 'Material 3 Design', 'Installers & APK Releases'],
  },
  {
    number: '02',
    title: 'Cloud Sync & Multi-App Ecosystems',
    description:
      'Connecting Windows admin workstations and desktop utilities to real-time Android companion apps so schedules, queues, and data stay effortlessly in sync.',
    items: ['Firebase Auth & Firestore', 'Supabase Realtime & Sync', 'Android ↔ Windows Remote Control', 'Offline-First Persistence'],
  },
  {
    number: '03',
    title: 'Algorithms & Systems Craft',
    description:
      'Applying Computer Science fundamentals directly inside user-facing products—from multi-connection HTTP engines to clash-free timetable solvers.',
    items: ['Multi-Threaded Networking', 'AI Genetic Algorithm & CSP', 'FFmpeg / yt-dlp Integration', 'Syncfusion PDF & Excel Exports'],
  },
];

export const EXPERIENCE = [
  {
    period: 'BS Computer Science',
    role: 'Undergraduate CS Student',
    org: 'COMSATS University Islamabad',
    summary:
      'Studying software engineering, algorithms, mobile application development, and systems design while shipping production-grade Windows and Android apps.',
  },
  {
    period: '2025 — 2026',
    role: 'Creator & Lead App Developer',
    org: 'FastDL Suite & EduSync Scheduler Suite',
    summary:
      'Built two complete Windows + Android dual-app ecosystems: FastDL (32-stream desktop + Kotlin Compose mobile companion) and EduSync (Windows GA+CSP admin maker + Android viewer).',
  },
  {
    period: '2024 — 2025',
    role: 'Independent Flutter & Android Builder',
    org: 'Habit Tracker & Street Light Manager',
    summary:
      'Developed gamified RPG habit tracking with Firebase cloud sync and on-device smart street light monitoring tools.',
  },
];
