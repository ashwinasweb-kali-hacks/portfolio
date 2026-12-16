import type { TechKey } from '../components/TechLogos';

export type ProjectDomain = 'all' | 'systems' | 'android' | 'ai' | 'hardware';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  domain: Exclude<ProjectDomain, 'all'>;
  image: string;
  imageAlt: string;
  techIcons: TechKey[];
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  hours?: string;
  badge?: string;
}

export interface DisciplineItem {
  id: Exclude<ProjectDomain, 'all'>;
  number: string;
  title: string;
  summary: string;
  logos: TechKey[];
  stack: string[];
}

export const STACK_LOGOS: Array<{ key: TechKey; label: string }> = [
  { key: 'typescript', label: 'TypeScript' },
  { key: 'react', label: 'React' },
  { key: 'threejs', label: 'Three.js' },
  { key: 'kotlin', label: 'Kotlin' },
  { key: 'android', label: 'Android' },
  { key: 'python', label: 'Python' },
  { key: 'nodejs', label: 'Node.js' },
  { key: 'sqlite', label: 'SQLite' },
  { key: 'linux', label: 'Kali / Linux' },
  { key: 'raspberrypi', label: 'RPi 5' },
  { key: 'arduino', label: 'Arduino / ESP' },
  { key: 'ollama', label: 'Ollama' },
  { key: 'powershell', label: 'PowerShell' },
  { key: 'hackclub', label: 'Hack Club' },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'systems',
    number: '01',
    title: 'Full-Stack & Backend Systems',
    summary:
      'End-to-end engineering from relational schemas, REST/WebSocket APIs, and local storage architecture to Vite/Node builds and deployment pipelines.',
    logos: ['typescript', 'react', 'nodejs', 'sqlite'],
    stack: ['TypeScript', 'React', 'Node.js', 'SQLite / Postgres'],
  },
  {
    id: 'android',
    number: '02',
    title: 'Android, Native SDK & Security',
    summary:
      'Custom WebView bridges, Bluetooth Classic HID / RFCOMM protocols, ADB system tooling, custom Kali Linux builds, and device-level security.',
    logos: ['kotlin', 'android', 'linux', 'powershell'],
    stack: ['Kotlin', 'Jetpack Compose', 'Bluetooth HID', 'Kali Linux'],
  },
  {
    id: 'ai',
    number: '03',
    title: 'Local AI & Vibe Engineering',
    summary:
      'Running offline Ollama / Whisper / LLaVA pipelines alongside AI-assisted development — moving fast while keeping control over code quality and performance.',
    logos: ['python', 'ollama', 'threejs', 'react'],
    stack: ['Python', 'Ollama / GGUF', 'Three.js', 'WebXR'],
  },
  {
    id: 'hardware',
    number: '04',
    title: 'IoT & Embedded Hardware',
    summary:
      'Connecting software to real hardware — RK3576 4K60 smart glasses, Raspberry Pi 5 cyberdecks, ESP32/Arduino sensors, and custom 3D-printed enclosures.',
    logos: ['raspberrypi', 'arduino', 'linux', 'hackclub'],
    stack: ['Raspberry Pi 5', 'RK3576', 'ESP32 / Arduino', 'CAD & PCB'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tasky',
    title: 'Tasky',
    tagline: 'Calm to-do app over an illustrated landscape',
    description:
      'Full-bleed landscape to-do app with Smart Lists, subtasks, repeats, tags, drag and drop, a command palette, JSON import/export and four illustrated scenes. Runs in the browser on localStorage. Live at tasks.inky-healer.workers.dev.',
    domain: 'systems',
    image: './media/tasky.png',
    imageAlt: 'Tasky Inbox screen with the Dusk landscape background',
    techIcons: ['typescript', 'react'],
    tags: ['TypeScript', 'React', 'Cloudflare Worker', 'localStorage'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/tasky',
    liveUrl: 'https://tasks.inky-healer.workers.dev',
    hours: '14h 41m',
  },
  {
    id: 'axton',
    title: 'AXTON',
    tagline: 'Pure black console portal and Android WebView shell',
    description:
      'Controller-first gaming shell (ai.axton.app) with real-time Bluetooth gamepad telemetry, runtime microphone audio visualization, 10-slot .axtonsave ZIP storage, and adaptive quality caps.',
    domain: 'android',
    image: 'https://raw.githubusercontent.com/ashwinasweb-kali-hacks/portfolio/main/public/media/axton.png',
    imageAlt: 'AXTON console UI running on Android tablet',
    techIcons: ['react', 'typescript', 'android'],
    tags: ['React', 'TypeScript', 'Android WebView', 'Gamepad API'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/AXTON',
    badge: 'Android APK',
  },
  {
    id: 'bharat-maps',
    title: 'Bharat-Maps',
    tagline: 'Offline-first navigation Android app for India',
    description:
      'Zero-telemetry navigation combining Kotlin, Jetpack Compose, MapLibre Native, SQLite FTS5 offline place search, and GNSS foreground navigation without mandatory cloud APIs.',
    domain: 'android',
    image: 'https://raw.githubusercontent.com/ashwinasweb-kali-hacks/portfolio/main/public/media/bharat-maps.png',
    imageAlt: 'Bharat-Maps turn-by-turn dark mode navigation screen',
    techIcons: ['kotlin', 'android', 'sqlite'],
    tags: ['Kotlin', 'Compose', 'MapLibre', 'SQLite FTS5'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/Bharat-Maps',
  },
  {
    id: 'cliper-x-os',
    title: 'CLIPER-X-OS',
    tagline: 'Custom Kali Linux cyberdeck on Raspberry Pi 5',
    description:
      'Portable offensive-security laptop built around Raspberry Pi 5 (16 GB), NVMe SSD, 10,000 mAh UPS battery, Alfa high-gain Wi-Fi, and a custom 3D-printed PETG chassis.',
    domain: 'hardware',
    image: 'https://raw.githubusercontent.com/ashwinasweb-kali-hacks/portfolio/main/public/media/cliper-x.jpg',
    imageAlt: 'CLIPER-X cyberdeck custom 3D hardware render',
    techIcons: ['linux', 'raspberrypi', 'hackclub'],
    tags: ['Kali Linux', 'Raspberry Pi 5', 'Hardware', 'Hack Club Grant'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/CLIPER-X-OS',
    hours: '2h 42m',
    badge: 'Hack Club Grant',
  },
  {
    id: 'aether-remote',
    title: 'Aether-Remote',
    tagline: 'Zero-Wi-Fi Bluetooth Classic HID & RFCOMM TV remote',
    description:
      'Android TV remote with zero INTERNET permissions — transmitting low-latency Bluetooth HID reports plus RFCOMM app launching, hardware-verified on Xiaomi Mi TV 4A.',
    domain: 'android',
    image: './media/aether-remote.svg',
    imageAlt: 'Aether-Remote Bluetooth Classic HID architecture diagram',
    techIcons: ['kotlin', 'android'],
    tags: ['Kotlin', 'Bluetooth HID', 'RFCOMM', 'Android TV'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/Aether-Remote',
  },
  {
    id: 'jarvis',
    title: 'JARVIS-OS',
    tagline: 'Local voice assistant & WebXR HUD for 4K60 smart glasses',
    description:
      'Voice-first assistant pairing a 42-part RK3576 6 TOPS NPU smart-glasses frame with a Three.js workshop scene, Whisper STT, Ollama offline brain, and desktop automation.',
    domain: 'ai',
    image: './media/jarvis.svg',
    imageAlt: 'JARVIS-OS smart glasses architecture schematic',
    techIcons: ['python', 'threejs', 'ollama'],
    tags: ['Python', 'Three.js', 'WebXR', 'RK3576'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/Jarvis',
    hours: '7h 39m',
  },
  {
    id: 'shiro',
    title: 'SHIRO',
    tagline: 'Privacy-first offline multimodal AI assistant',
    description:
      'Bridges local Ollama inference (Llama + LLaVA vision for private chat and image analysis) with optional cloud reasoning inside a single unified workspace.',
    domain: 'ai',
    image: './media/shiro.svg',
    imageAlt: 'SHIRO local multimodal daemon diagram',
    techIcons: ['python', 'nodejs', 'ollama'],
    tags: ['Python', 'Node.js', 'Ollama', 'LLaVA'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/SHIRO',
  },
  {
    id: 'redmipad-debloat',
    title: 'RedmiPad-Debloat',
    tagline: 'Reversible non-root HyperOS / Android 14 ADB cleanup',
    description:
      'PowerShell ADB toolkit with OS-safety allowlists, dry-run validation, and deterministic state-file rollback via cmd package install-existing.',
    domain: 'systems',
    image: './media/debloat.svg',
    imageAlt: 'RedmiPad-Debloat CLI guard and rollback preview',
    techIcons: ['powershell', 'android'],
    tags: ['PowerShell', 'ADB', 'Android 14'],
    repoUrl: 'https://github.com/ashwinasweb-kali-hacks/RedmiPad-Debloat',
  },
];

export interface ProjectDuration {
  name: string;
  time: string;
}

/** Hackatime project durations, as shown on the Hackatime dashboard. */
export const PROJECT_DURATIONS: ProjectDuration[] = [
  { name: 'FreeLLMAPI', time: '33h 51m' },
  { name: 'Tasky', time: '14h 41m' },
  { name: 'jarvis-444-main', time: '7h 53m' },
  { name: 'jarvis', time: '7h 39m' },
  { name: 'neon-vector-blaster', time: '5h 33m' },
  { name: 'mobileassistant', time: '3h 37m' },
  { name: 'cleanyourtv', time: '2h 42m' },
  { name: 'Documents', time: '1h 56m' },
  { name: 'Default Project', time: '1h 53m' },
  { name: 'scratch', time: '1h 36m' },
];
