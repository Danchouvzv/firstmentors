import { Course, Resource, Ticket, Language } from './types';

export const TRANSLATIONS = {
  sidebar: {
    dashboard: { en: 'Command Center', ru: 'Центр Управления', kz: 'Басқару Орталығы' },
    courses: { en: 'Academy Modules', ru: 'Модули Академии', kz: 'Академия Модульдері' },
    resources: { en: 'The Vault', ru: 'Хранилище', kz: 'Қойма' },
    support: { en: 'Comms Uplink', ru: 'Связь', kz: 'Байланыс' },
    logout: { en: 'Disconnect', ru: 'Отключиться', kz: 'Шығу' },
    interface: { en: 'Interface', ru: 'Интерфейс', kz: 'Интерфейс' },
    settings: { en: 'System Settings', ru: 'Настройки', kz: 'Баптаулар' }
  },
  dashboard: {
    system_operational: { en: 'System Operational', ru: 'Система Активна', kz: 'Жүйе Белсенді' },
    current_phase: { en: 'Current Phase', ru: 'Текущий Этап', kz: 'Ағымдағы Кезең' },
    priority_objective: { en: 'Priority Objective', ru: 'Приоритетная Цель', kz: 'Басым Мақсат' },
    resume_module: { en: 'Resume Module', ru: 'Продолжить', kz: 'Жалғастыру' },
    progress: { en: 'Progress', ru: 'Прогресс', kz: 'Прогресс' },
    next_up: { en: 'Next Up', ru: 'Далее', kz: 'Келесі' },
    upcoming_deadline: { en: 'Upcoming Deadline', ru: 'Дедлайн', kz: 'Дедлайн' },
    days_remaining: { en: 'Days Remaining', ru: 'Дней Осталось', kz: 'Күн Қалды' },
    engineering_tools: { en: 'Engineering Tools', ru: 'Инструменты', kz: 'Құралдар' },
    regional_rank: { en: 'Regional Rank', ru: 'Рейтинг Региона', kz: 'Аймақтық Рейтинг' },
    season_trajectory: { en: 'Season Trajectory', ru: 'Траектория Сезона', kz: 'Маусым Траекториясы' },
    telemetry: { en: 'Telemetry', ru: 'Телеметрия', kz: 'Телеметрия' }
  },
  courses: {
    header_title: { en: 'Academy Modules', ru: 'Модули Академии', kz: 'Академия Модульдері' },
    header_desc: { en: 'Structured engineering path.', ru: 'Структурированный путь.', kz: 'Құрылымдалған инженерлік жол.' },
    current_obj: { en: 'Current Objective', ru: 'Текущая Цель', kz: 'Ағымдағы Мақсат' },
    continue: { en: 'Continue Module', ru: 'Продолжить', kz: 'Жалғастыру' },
    full_curriculum: { en: 'Full Curriculum', ru: 'Все Курсы', kz: 'Барлық Курстар' },
    total_time: { en: 'Total Time', ru: 'Время', kz: 'Уақыт' },
    modules: { en: 'Modules', ru: 'Модули', kz: 'Модульдер' }
  },
  resources: {
    header_title: { en: 'The Vault', ru: 'Хранилище', kz: 'Қойма' },
    header_desc: { en: 'Secure access to verified assets.', ru: 'Доступ к проверенным ресурсам.', kz: 'Тексерілген ресурстарға қол жеткізу.' },
    search_placeholder: { en: 'Search by keywords...', ru: 'Поиск по ключевым словам...', kz: 'Кілт сөздер бойынша іздеу...' },
    no_assets: { en: 'No assets found', ru: 'Ресурсы не найдены', kz: 'Ресурстар табылмады' },
    contribute: { en: 'Contribute Asset', ru: 'Добавить Ресурс', kz: 'Ресурс Қосу' }
  },
  support: {
    header_title: { en: 'USTEM_COMMS', ru: 'СВЯЗЬ_USTEM', kz: 'USTEM_БАЙЛАНЫС' },
    new_trans: { en: 'New Transmission', ru: 'Новое Сообщение', kz: 'Жаңа Хабарлама' },
    send: { en: 'Transmit Data', ru: 'Отправить', kz: 'Жіберу' },
    payload: { en: 'Payload', ru: 'Сообщение', kz: 'Хабарлама' },
    active_logs: { en: 'Active Logs', ru: 'Активные Логи', kz: 'Белсенді Логтар' },
    archive: { en: 'Archive (FAQ)', ru: 'Архив (FAQ)', kz: 'Мұрағат (FAQ)' }
  },
  profile: {
    biometric: { en: 'Biometric Scan', ru: 'Биометрия', kz: 'Биометрия' },
    bio: { en: 'Operative Bio', ru: 'Биография', kz: 'Өмірбаян' },
    loadout: { en: 'Equipped Loadout', ru: 'Стек Технологий', kz: 'Технологиялар' },
    performance: { en: 'Performance Matrix', ru: 'Матрица Эффективности', kz: 'Тиімділік Матрицасы' },
    activity: { en: 'System Activity', ru: 'Активность', kz: 'Белсенділік' },
    commendations: { en: 'Commendations', ru: 'Награды', kz: 'Марапаттар' }
  }
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Module 1: The First 60 Minutes',
    description: 'Unboxing the USTEM kit, battery safety, and basic Control Hub configuration.',
    duration: '45 min',
    level: 'Beginner',
    thumbnail: 'https://picsum.photos/seed/course1/400/225',
    progress: 100,
    lessonsCount: 4,
  },
  {
    id: 'c2',
    title: 'Module 2: Mechanics & Drivetrain',
    description: 'Building a reliable chassis. Understanding Mecanum wheels and gear ratios.',
    duration: '1h 20m',
    level: 'Beginner',
    thumbnail: 'https://picsum.photos/seed/course2/400/225',
    progress: 30,
    lessonsCount: 6,
  },
  {
    id: 'c3',
    title: 'Module 3: Java for TeleOp',
    description: 'Transitioning from Blocks to Java. Gamepad mapping and motor control.',
    duration: '2h',
    level: 'Intermediate',
    thumbnail: 'https://picsum.photos/seed/course3/400/225',
    progress: 0,
    lessonsCount: 8,
  },
  {
    id: 'c4',
    title: 'Advanced: Velocity Compensation',
    description: 'Using PID controllers to maintain consistent speed regardless of battery voltage.',
    duration: '1h 30m',
    level: 'Advanced',
    thumbnail: 'https://picsum.photos/seed/course4/400/225',
    progress: 0,
    lessonsCount: 3,
  },
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'Basic TeleOp Template',
    category: 'Code',
    description: 'Standard tank drive and arcade drive implementation.',
    downloadUrl: '#',
    language: 'Java',
  },
  {
    id: 'r2',
    title: 'Engineering Portfolio Template',
    category: 'Docs',
    description: 'A Google Docs template structured for the Inspire Award judges.',
    downloadUrl: '#',
  },
  {
    id: 'r3',
    title: 'Auto-Aiming Algorithm',
    category: 'Code',
    description: 'Computer vision snippet using TensorFlow Lite for identifying game elements.',
    downloadUrl: '#',
    language: 'Java',
  },
  {
    id: 'r4',
    title: 'Expansion Hub Mount',
    category: '3D Models',
    description: 'STL file for securely mounting the Expansion Hub to GoBilda channels.',
    downloadUrl: '#',
  },
];

export const MOCK_TICKETS: Ticket[] = [
  { id: 't1', subject: 'Control Hub LED flashing blue', status: 'Resolved', date: '2023-10-24' },
  { id: 't2', subject: 'How to update Driver Station app?', status: 'In Progress', date: '2023-10-26' },
];

export const IMPACT_DATA = [
  { name: 'Almaty', mentors: 45 },
  { name: 'Astana', mentors: 30 },
  { name: 'Shymkent', mentors: 20 },
  { name: 'Regions', mentors: 55 },
];