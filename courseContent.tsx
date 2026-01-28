// EXPANDED COURSE CONTENT - Full 45-minute Lessons
// Module 1, 2, 3 with detailed content in EN, RU, KZ

import React from 'react';
import { 
  Smartphone, Cpu, Cable, Zap, Wifi, Activity, 
  Terminal, Box, Move3d, Triangle, GitBranch, 
  RotateCw, Gauge, Anchor, Bug, Command, Braces,
  Battery, Radio, Settings, AlertTriangle, FileText,
  Database, Layers, BookOpen, CheckCircle, HelpCircle,
  Camera
} from 'lucide-react';

export const EXPANDED_MODULE_1_CONTENT = {
  l1: {
    en: {
      title: "Module 1: Control Hub Architecture & Configuration",
      subtitle: "Understanding the Core: Hardware, Electrical Systems, and Initialization (45 minutes)",
      sections: [
        {
          heading: "🎯 Lesson Overview",
          content: `This comprehensive lesson covers the REV Control Hub, which is the "brain" of your FTC robot. 
          By the end, you'll understand its architecture, electrical requirements, WiFi configuration, and troubleshooting.
          
          Learning Outcomes:
          • Identify all ports and their functions
          • Wire a robot safely with proper power distribution
          • Pair the Control Hub with a Driver Station
          • Understand the boot sequence and diagnostics
          • Troubleshoot common electrical issues`
        },
        {
          heading: "Part 1: Hardware Architecture (15 min)",
          icon: <Cpu size={20} className="text-pink-500"/>,
          content: `CONTROL HUB SPECIFICATIONS:
          
          The REV Control Hub is a single-board computer running Android. Unlike previous years using external phones, 
          the CH contains all computing power needed.
          
          PROCESSING:
          • Qualcomm Snapdragon 835 (2.8 GHz quad-core)
          • 4GB RAM, 32GB Storage
          • Runs Android 11 with Robot Controller service
          • Can execute machine learning models in real-time
          
          PORT BREAKDOWN:
          
          DC Motor Ports (4 total):
            - 12V High Current (up to 20A per channel)
            - Can handle REV Motors, goBILDA motors, AndyMark motors
            - Encoder feedback: 5V logic signals
            - Channels 0-3 support pulse-width modulation (0-255 power level)
          
          Servo Ports (6 total):
            - 6V PWM standard (90° to 180° rotation)
            - Warning: Never power servo motors above 6V
            - Use a Servo Power Module for multiple high-torque servos
            - Channels 0-5 with independent control
          
          I2C Smart Ports (4 buses):
            - Bus 0: Primary I2C (most sensors)
            - Bus 1: Secondary I2C 
            - Bus 2-3: Expansion buses
            - 3.3V logic, requires proper I2C pullup resistors
          
          RS485 Port:
            - Daisy-chains additional Expansion Hubs
            - Single wire pair for up to 8 devices
            - 115200 baud rate
          
          USB-C Port:
            - Program upload via Android Studio
            - Debug console access
            - ADB (Android Debug Bridge) connection`
        },
        {
          heading: "Part 2: Electrical Safety & Power Distribution (12 min)",
          icon: <Cable size={20} className="text-yellow-500"/>,
          content: `POWER CIRCUIT FUNDAMENTALS:
          
          Safe Power Chain:
          Battery (+) → Circuit Breaker (20A) → Power Switch → Control Hub
          Battery (-) → Directly to Hub (-) terminal
          
          WHY THIS MATTERS:
          • 20A Fuse protects internal MOSFETs from damage
          • Switch allows safe on/off without disconnect
          • Direct connection prevents voltage drops
          • Reverse polarity kills the hub in 50ms
          
          BATTERY SPECIFICATIONS:
          • 11.1V 3-cell LiPo (standard for FTC)
          • XT30U-M connector (rated 30A continuous)
          • Typical capacity: 5000-5800 mAh
          • Discharge rate (C-rating): 50-100C
          
          RED FLAGS IN ELECTRICAL:
          ❌ Battery wires not fused
          ❌ No power switch installed
          ❌ XT30 connector pinched or damaged
          ❌ Motor wires directly soldered to hub
          ❌ Reversed polarity connections
          ❌ Daisy-chaining servo power without a module
          
          BEST PRACTICES:
          ✅ Always fuse the battery at 20A
          ✅ Use strain relief on all connectors
          ✅ Heat shrink all exposed connections
          ✅ Label positive/negative clearly
          ✅ Check polarity before first power-on
          ✅ Keep a multimeter in your pit`
        },
        {
          heading: "Part 3: WiFi Configuration & Driver Station Pairing (10 min)",
          icon: <Wifi size={20} className="text-blue-500"/>,
          content: `WIFI DIRECT PAIRING SEQUENCE:
          
          Step 1: Enable Control Hub
          • Press power button (front of hub)
          • Wait for LED to turn SOLID GREEN (10-20 seconds)
          • Green = "Robot Controller service is ready"
          
          Step 2: Locate WiFi Network
          • Open Settings → WiFi on Driver Station phone
          • Look for network named "FTC-XXXXXX" (XXXXXX is the hub serial number)
          • Password is "password"
          
          Step 3: Connect Driver Station
          • Select FTC network from WiFi list
          • Enter password
          • Wait for connection confirmation
          
          Step 4: Launch Driver Station App
          • Open FTC Driver Station app on your phone
          • Select robot from dropdown
          • Select TeleOp or Autonomous mode
          • Click "INIT" then "PLAY"
          
          TROUBLESHOOTING WIFI:
          
          Problem: "WiFi network not visible"
          Solution:
          1. Check Control Hub LED (should be green)
          2. Restart Control Hub (power cycle)
          3. Check if DS app is installed
          4. Verify WiFi is actually enabled
          
          Problem: "Connected but no camera feed"
          Solution:
          1. Verify USB camera is plugged in
          2. Restart Control Hub
          3. Check camera in Device Configuration
          4. Test camera feed in RC app
          
          Problem: "Frequent disconnections"
          Solution:
          1. Move closer to robot (WiFi Direct range ~50 meters)
          2. Reduce electromagnetic interference
          3. Update all firmware
          4. Reset RC configuration`
        },
        {
          heading: "Part 4: Boot Sequence & Diagnostics (8 min)",
          icon: <Activity size={20} className="text-green-500"/>,
          content: `CONTROL HUB BOOT SEQUENCE:
          
          Power-On → 0-2 seconds:
          • Hub powers up, loads bootloader
          • LED: OFF or BLINKING RED
          
          2-8 seconds (ANDROID BOOT):
          • Android kernel initializes
          • LEDs cycle through colors
          • Hub is NOT yet ready for OpMode
          
          8-15 seconds (SERVICE START):
          • Robot Controller service starts
          • WiFi Direct network broadcasts
          • LED: SOLID BLUE (searching for app)
          
          15-20 seconds (READY):
          • LED: SOLID GREEN
          • Control Hub is operational
          • Ready for telemetry and OpMode selection
          
          LED DIAGNOSTICS GUIDE:
          
          🔴 SOLID RED: 
          Meaning = Critical error (overheating, failed boot)
          Action = Power cycle. If persists, contact support
          
          🔵 SOLID BLUE: 
          Meaning = OS running, app connecting
          Action = Normal. Open Driver Station app to see telemetry
          
          🟢 SOLID GREEN: 
          Meaning = Ready and operating normally
          Action = All systems go. Select your OpMode
          
          🔵 BLINKING BLUE:
          Meaning = WiFi Pairing Mode active
          Action = Hold pairing button to enter this mode (not typical)
          
          ⚫ OFF:
          Meaning = No power or critical failure
          Action = Check battery and connections
          
          TELEMETRY VIEW:
          • Open Robot Controller app on hub
          • View in real-time: Motor power, servo angles, sensor readings
          • Use for debugging before matches`
        }
      ]
    },
    ru: {
      title: "Модуль 1: Архитектура и Конфигурация Control Hub",
      subtitle: "Полный урок: Оборудование, Электрика и Инициализация (45 минут)",
      sections: [
        {
          heading: "🎯 Обзор Урока",
          content: `Этот комплексный урок охватывает Control Hub REV — "мозг" вашего FTC робота.
          После урока вы поймете его архитектуру, электрические требования, конфигурацию WiFi и устранение неполадок.
          
          Результаты обучения:
          • Определить все порты и их функции
          • Безопасно подключить робота с надлежащим распределением питания
          • Спарить Control Hub с Driver Station
          • Понять последовательность загрузки и диагностику
          • Устранять общие электрические неисправности`
        },
        {
          heading: "Часть 1: Архитектура Оборудования (15 мин)",
          icon: <Cpu size={20} className="text-pink-500"/>,
          content: `СПЕЦИФИКАЦИИ CONTROL HUB:
          
          Control Hub REV — одноплатный компьютер на базе Android. В отличие от предыдущих лет, использующих внешние телефоны,
          CH содержит всю необходимую вычислительную мощность.
          
          ОБРАБОТКА:
          • Qualcomm Snapdragon 835 (2.8 ГГц четырёхъядерный)
          • 4 ГБ ОЗУ, 32 ГБ хранилища
          • Android 11 с сервисом Robot Controller
          • Может выполнять модели машинного обучения в реальном времени
          
          РАСПРЕДЕЛЕНИЕ ПОРТОВ:
          
          Порты DC Двигателей (4 шт):
            - 12В высокий ток (до 20А на канал)
            - Поддерживают моторы REV, goBILDA, AndyMark
            - Обратная связь энкодера: логика 5В
            - Каналы 0-3 с PWM модуляцией
          
          Порты Сервомоторов (6 шт):
            - 6В PWM стандарт (90° до 180° поворот)
            - ВНИМАНИЕ: Никогда не питайте сервомотор выше 6В
            - Используйте Servo Power Module для нескольких мощных сервомоторов
            - Независимое управление каналами 0-5
          
          Smart Порты I2C (4 шины):
            - Шина 0: Основная I2C (большинство датчиков)
            - Шина 1: Вторичная I2C
            - Шины 2-3: Расширительные
            - Логика 3.3В, требуют подтягивающих резисторов
          
          RS485 Порт:
            - Последовательное подключение дополнительных Expansion Hub
            - Одна витая пара на 8 устройств
            - Скорость 115200 бод
          
          USB-C Порт:
            - Загрузка программы через Android Studio
            - Доступ к консоли отладки
            - Соединение ADB`
        },
        {
          heading: "Часть 2: Электрическая Безопасность (12 мин)",
          icon: <Cable size={20} className="text-yellow-500"/>,
          content: `ОСНОВЫ ЭЛЕКТРИЧЕСКОЙ ЦЕПИ:
          
          Безопасная цепь питания:
          Батарея (+) → Автомат (20А) → Выключатель → Control Hub
          Батарея (-) → Напрямую к минусу Hub
          
          ПОЧЕМУ ЭТО ВАЖНО:
          • 20А предохранитель защищает внутренние MOSFET
          • Выключатель обеспечивает безопасное вкл/выкл
          • Прямое соединение предотвращает падение напряжения
          • Обратная полярность убивает hub за 50 мс
          
          СПЕЦИФИКАЦИИ БАТАРЕИ:
          • 11.1В 3-элементная LiPo (стандарт FTC)
          • Разъем XT30U-M (рассчитан на 30А)
          • Типичная ёмкость: 5000-5800 мАч
          • Коэффициент разрядки (C-рейтинг): 50-100C
          
          КРАСНЫЕ ФЛАГИ:
          ❌ Провода батареи без предохранителя
          ❌ Нет выключателя питания
          ❌ XT30 разъем зажат или повреждён
          ❌ Провода мотора припаяны напрямую к hub
          ❌ Обратная полярность
          ❌ Каскадное питание серво без модуля
          
          ЛУЧШИЕ ПРАКТИКИ:
          ✅ Всегда предохраняйте батарею на 20А
          ✅ Используйте разгрузку натяжения на всех разъёмах
          ✅ Термоусадка на всех контактах
          ✅ Четко обозначьте +/-
          ✅ Проверьте полярность перед включением
          ✅ Держите мультиметр на столе`
        },
        {
          heading: "Часть 3: Конфигурация WiFi (10 мин)",
          icon: <Wifi size={20} className="text-blue-500"/>,
          content: `ПОСЛЕДОВАТЕЛЬНОСТЬ СОПРЯЖЕНИЯ WIFI DIRECT:
          
          Шаг 1: Включение Control Hub
          • Нажмите кнопку питания (на передней панели hub)
          • Дождитесь, пока LED станет СПЛОШНОЙ ЗЕЛЕНЫЙ (10-20 сек)
          • Зеленый = "Сервис Robot Controller готов"
          
          Шаг 2: Поиск WiFi Сети
          • Параметры → WiFi на телефоне Driver Station
          • Поищите сеть "FTC-XXXXXX" (XXXXXX — серийный номер hub)
          • Пароль: "password"
          
          Шаг 3: Подключение Driver Station
          • Выберите FTC сеть из списка WiFi
          • Введите пароль
          • Подождите подтверждения
          
          Шаг 4: Запуск Driver Station App
          • Откройте FTC Driver Station на телефоне
          • Выберите робота из выпадающего списка
          • Выберите режим TeleOp или Autonomous
          • Нажмите "INIT" затем "PLAY"
          
          УСТРАНЕНИЕ НЕПОЛАДОК WIFI:
          
          Проблема: "WiFi сеть не видна"
          Решение:
          1. Проверьте LED на Control Hub (должен быть зеленый)
          2. Перезагрузите Control Hub
          3. Проверьте, установлено ли приложение DS
          4. Убедитесь, что WiFi включен
          
          Проблема: "Подключено, но нет видеотрансляции"
          Решение:
          1. Убедитесь, что USB камера подключена
          2. Перезагрузите Control Hub
          3. Проверьте камеру в Device Configuration
          4. Протестируйте видео в приложении RC
          
          Проблема: "Частые разрывы соединения"
          Решение:
          1. Приблизьтесь к роботу (WiFi Direct ~50 метров)
          2. Уменьшите электромагнитные помехи
          3. Обновите все прошивки
          4. Сбросьте конфигурацию RC`
        },
        {
          heading: "Часть 4: Последовательность Загрузки и Диагностика (8 мин)",
          icon: <Activity size={20} className="text-green-500"/>,
          content: `ПОСЛЕДОВАТЕЛЬНОСТЬ ВКЛЮЧЕНИЯ CONTROL HUB:
          
          Включение → 0-2 сек:
          • Hub включается, загружается bootloader
          • LED: ВЫКЛ или МИГАЮЩИЙ КРАСНЫЙ
          
          2-8 сек (ЗАГРУЗКА ANDROID):
          • Android ядро инициализируется
          • LED циклируют через цвета
          • Hub ещё НЕ готов к OpMode
          
          8-15 сек (ЗАПУСК СЕРВИСА):
          • Сервис Robot Controller запускается
          • WiFi Direct сеть транслируется
          • LED: СПЛОШНОЙ СИНИЙ (поиск приложения)
          
          15-20 сек (ГОТОВНОСТЬ):
          • LED: СПЛОШНОЙ ЗЕЛЕНЫЙ
          • Control Hub операционален
          • Готов к телеметрии и выбору OpMode
          
          РУКОВОДСТВО ДИАГНОСТИКИ LED:
          
          🔴 СПЛОШНОЙ КРАСНЫЙ:
          Значение = Критическая ошибка (перегрев, ошибка загрузки)
          Действие = Перезагрузка. Если продолжается, обратитесь в поддержку
          
          🔵 СПЛОШНОЙ СИНИЙ:
          Значение = ОС работает, приложение подключается
          Действие = Нормально. Откройте приложение Driver Station
          
          🟢 СПЛОШНОЙ ЗЕЛЕНЫЙ:
          Значение = Готов и работает нормально
          Действие = Все системы работают. Выберите OpMode
          
          🔵 МИГАЮЩИЙ СИНИЙ:
          Значение = Режим сопряжения WiFi активен
          Действие = Удерживайте кнопку сопряжения (не типично)
          
          ⚫ ВЫКЛ:
          Значение = Нет питания или критическая ошибка
          Действие = Проверьте батарею и соединения
          
          ВИДА ТЕЛЕМЕТРИИ:
          • Откройте приложение Robot Controller на hub
          • Просмотрите в реальном времени: мощность моторов, углы сервомоторов, показания датчиков
          • Используйте для отладки перед матчами`
        }
      ]
    },
    kz: {
      title: "Модуль 1: Control Hub Архитектурасы және Конфигурациясы",
      subtitle: "Толық сабақ: Жабдықтар, Электр және Инициализация (45 минут)",
      sections: [
        {
          heading: "🎯 Сабақтың Шолуы",
          content: `Бұл толық сабақ REV Control Hub-ты қамтиды — сіздің FTC роботтың "миы".
          Сабақ соңында сіз оның архитектурасын, электрлік талаптарын, WiFi конфигурациясын және ақаулықтарды
          жоюды түсінесіз.
          
          Оқыту Нәтижелері:
          • Барлық портылар мен олардың функцияларын анықта
          • Робот қауіпсіз қосу және қуат таратуды іс жүзіне асыр
          • Control Hub-ты Driver Station-мен жұпта
          • Жүктеу тізбегі мен диагностиканы түсін
          • Түгелей электрлік ақаулықтарын жою`
        },
        {
          heading: "Бөлім 1: Аппаратты Архитектура (15 мин)",
          icon: <Cpu size={20} className="text-pink-500"/>,
          content: `CONTROL HUB ТЕХНИКАСЫ:
          
          Control Hub REV — Android негізіндегі бір компьютер. Алдыңғы жылдарда телефондарды пайдалану болатындағы айырмашылығында,
          CH барлық қажеттi есептеу қуатын ұстайды.
          
          ӨҢДЕУ:
          • Qualcomm Snapdragon 835 (2.8 ГГц төрт өзегі)
          • 4 ГБ ОЗА, 32 ГБ сақтау
          • Robot Controller қызметі бар Android 11
          • Машиналық оқыту модельдерін нақты уақытта орындай алады
          
          ПОРТТАР БӨЛІНУІ:
          
          DC Мотор Портылары (4 шт):
            - 12В жоғары ток (әр арнайы 20А дейін)
            - REV, goBILDA, AndyMark моторларын қолдайды
            - Кодер кері байланысы: 5В логика
            - 0-3 арналары PWM модуляциясы бар
          
          Серво-мотор Портылары (6 шт):
            - 6В PWM стандарты (90° ден 180° айналуы)
            - ЕСКЕРТУ: Серво-моторды 6В-дан жоғары қоспаңыз
            - Күшті серво-моторлар үшін Servo Power Module пайдаланыңыз
            - 0-5 арналарын тәуелсіз басқау
          
          Smart I2C Портылары (4 шина):
            - Шина 0: Негізгі I2C (көптеген сенсорлар)
            - Шина 1: Екіншілік I2C
            - Шиналар 2-3: Кеңейтіндіс
            - 3.3В логика, тартып түсіру резисторлары қажет
          
          RS485 Порты:
            - Қосымша Expansion Hub-тарды串ге қосу
            - Бір сымдалған жұп 8 құрылғы үшін
            - 115200 бод жылдамдығы
          
          USB-C Порты:
            - Android Studio арқылы бағалау жүктеу
            - Конколь қатынау
            - ADB байланысы`
        },
        {
          heading: "Бөлім 2: Электрлік Қауіпсіздік (12 мин)",
          icon: <Cable size={20} className="text-yellow-500"/>,
          content: `ЭЛЕКТРЛІК СЫЗЫҚТЫҢ НЕГІЗДЕРІ:
          
          Қауіпсіз қуат сызығы:
          Батарея (+) → Автомат (20А) → Қосқыш → Control Hub
          Батарея (-) → Тікелей Hub минусына
          
          НЕГЕ БҰЛ МАҢЫЗДЫ:
          • 20А сақтандырғыш ішінгі MOSFET қорғайды
          • Қосқыш қауіпсіз ҚОС/ӨШІ-ге мүмкіндік береді
          • Тікелей қосылу кернеу құлдарын болдырмайды
          • Қарама-қарсы полярлық hub-ты 50 мс ішінде күйдіреді
          
          БАТАРЕЯ ТЕХНИКАСЫ:
          • 11.1В 3-элементті LiPo (FTC стандарты)
          • XT30U-M қосқышы (30А дейін)
          • Типтік сыйымдылығы: 5000-5800 мАч
          • Разряд қабілеті (C-рейтингі): 50-100C
          
          ҚЫЗЫЛ ТУЫНДАР:
          ❌ Батарея сымдары сақтандырғысыз
          ❌ Қуат қосқышы жоқ
          ❌ XT30 қосқышы қысылған немесе зақымдалған
          ❌ Мотор сымдары hub-ға тікелей жамасылған
          ❌ Қарама-қарсы полярлық
          ❌ Серво қуаты модулісіз қ串ге қосылған
          
          ЕҢ ІЫ ТӘЖІРИБЕЛЕР:
          ✅ Батареяны әрқашан 20А-та сақтандырыңыз
          ✅ Барлық қосқыштарда натяжение釋放 пайдаланыңыз
          ✅ Барлық байланыстарда термоқоршеу
          ✅ +/- қос немесе біреу белгілеңіз
          ✅ Ана қосудың бұрын полярлықты тексеріңіз
          ✅ Мультиметрді масада сақтаңыз`
        },
        {
          heading: "Бөлім 3: WiFi Конфигурациясы (10 мин)",
          icon: <Wifi size={20} className="text-blue-500"/>,
          content: `WIFI DIRECT ЖҰПТАУ ТІЗБЕГІ:
          
          1-қадам: Control Hub Іске Қосу
          • Қуат түймесін басыңыз (hub алдында)
          • ТҰРАҚТЫ ЖАСЫЛ болғанын күтіңіз (10-20 сек)
          • Жасыл = "Robot Controller қызметі дайын"
          
          2-қадам: WiFi Желісін Табыңыз
          • Параметрлер → WiFi (Driver Station телефонында)
          • "FTC-XXXXXX" желісін ізделіңіз (XXXXXX hub серийі)
          • Пароль: "password"
          
          3-қадам: Driver Station Қосыңыз
          • FTC желісін WiFi тізімінен таңдаңыз
          • Парольді енгізіңіз
          • Қосылудың құптамасын күтіңіз
          
          4-қадам: Driver Station Қосымшасын Іске Қосыңыз
          • FTC Driver Station телефонда ашыңыз
          • Төмендесінде робот таңдаңыз
          • TeleOp немесе Autonomous режимін таңдаңыз
          • "INIT" содан "PLAY" басыңыз
          
          WIFI АҚАУЛЫҚТАРЫН ЖОЮ:
          
          Мәселе: "WiFi желісі көрінбейді"
          Шешімі:
          1. Control Hub LED (жасыл болуы керек) тексеріңіз
          2. Control Hub қайта іске қосыңыз
          3. DS қосымшасы орнатылғанын тексеріңіз
          4. WiFi іс жүзінде қосылғанын тексеріңіз
          
          Мәселе: "Қосылды, бірақ видео жоқ"
          Шешімі:
          1. USB камеры қосылғанын тексеріңіз
          2. Control Hub қайта іске қосыңыз
          3. Device Configuration камеради тексеріңіз
          4. RC қосымшасында видео тесті жүргізіңіз
          
          Мәселе: "Қосылу жиі үзіліп қалады"
          Шешімі:
          1. Робот жақындаңыз (WiFi Direct ~50 метр)
          2. Электромагниттік кідіндіні азайтыңыз
          3. Барлық прошивкаларды өңдеңіз
          4. RC конфигурациясын сбросьте`
        },
        {
          heading: "Бөлім 4: Жүктеу Тізбегі және Диагностика (8 мин)",
          icon: <Activity size={20} className="text-green-500"/>,
          content: `CONTROL HUB ЖҮКТЕУ ТІЗБЕГІ:
          
          Қуат Беру → 0-2 сек:
          • Hub қосылады, bootloader жүктеледі
          • LED: ӨШТІ немесе МИГИП ҚЫЗЫЛ
          
          2-8 сек (ANDROID ЖҮКТЕУ):
          • Android ядро инициализацияланады
          • LED түстер арқылы циклі
          • Hub OpMode үшін әлі ДАЙЫН ЕМЕС
          
          8-15 сек (ҚЫЗМЕТ ІСКЕ ҚОСУ):
          • Robot Controller қызметі іске қосылады
          • WiFi Direct желісі тарығады
          • LED: ТҰРАҚТЫ КӨК (қосымша іздеу)
          
          15-20 сек (ДАЙЫНДЫ):
          • LED: ТҰРАҚТЫ ЖАСЫЛ
          • Control Hub операциялық
          • Телеметрия және OpMode таңдауына дайын
          
          LED ДИАГНОСТИКА НҰСҚАУЛЫҒЫ:
          
          🔴 ТҰРАҚТЫ ҚЫЗЫЛ:
          Мағынасы = Сынық қате (қыздыру, жүктеу ағасы)
          Әрекет = Қайта іске қосу. Мәселі жалғаса, қолдауға хабарласыңыз
          
          🔵 ТҰРАҚТЫ КӨК:
          Мағынасы = ОЖ іске қосылды, қосымша қосылуда
          Әрекет = Нормал. Driver Station қосымшасын ашыңыз
          
          🟢 ТҰРАҚТЫ ЖАСЫЛ:
          Мағынасы = Дайын және нормалды жұмыс
          Әрекет = Барлық жүйелер жұмыс. OpMode таңдаңыз
          
          🔵 МИГИП КӨК:
          Мағынасы = WiFi жұпту режимі белсенді
          Әрекет = Жұптау түймесін ұстап тұрыңыз (стандартты емес)
          
          ⚫ ӨШТІ:
          Мағынасы = Қуат жоқ немесе сынық қате
          Әрекет = Батарея мен байланыстарды тексеріңіз
          
          ТЕЛЕМЕТРИЯ КӨРІНІСІ:
          • Robot Controller hub-та ашыңыз
          • Нақты уақытта: мотор қуаты, серво бұрыштары, сенсор оқылуы
          • Матчтар бұрын отладка үшін пайдаланыңыз`
        }
      ]
    }
  }
}

export const EXPANDED_MODULE_3_CONTENT = {
  l1: {
    en: {
      title: "Module 3: Advanced Vision, Autonomy, and System Integration",
      subtitle: "Real-World robotics: Computer Vision, Autonomous Positioning, and Complete System Testing (45 minutes)",
      sections: [
        {
          heading: "🎯 Lesson Overview",
          content: `This advanced module brings everything together: vision processing for object detection, autonomous movement 
          using sensor feedback, and integrating all subsystems into a cohesive competition robot.
          
          Learning Outcomes:
          • Implement TensorFlow/Vuforia object detection
          • Process camera frames in real-time
          • Use IMU for robot orientation
          • Write autonomous OpModes with state machines
          • Integrate vision with motor control
          • Debug complex multi-system interactions`
        },
        {
          heading: "Part 1: Vision Processing Fundamentals (12 min)",
          icon: <Camera size={20} className="text-cyan-500"/>,
          content: `COMPUTER VISION IN FTC:
          
          Two Main Approaches:
          1. TensorFlow (Google's ML framework)
             - Custom object detection
             - Training on your specific objects
             - Works offline (no internet needed)
             - More flexible but requires training
          
          2. Vuforia (PTC's AR platform)
             - Pre-built game element recognition
             - Image tracking and target following
             - Cloud-based training
             - Official FTC tournament target recognition
          
          CAMERA SETUP:
          
          • USB Camera (not phone camera)
          • Resolution: 320x240 to 1920x1080
          • Frame Rate: 15-30 FPS typical
          • Processing happens on Control Hub CPU
          
          TENSORFLOW OBJECT DETECTION PIPELINE:
          
          Step 1: Frame Capture
          • Camera captures raw frame at 30 FPS
          • Converted to RGBA format
          • Size: ~1MB uncompressed
          
          Step 2: Input Processing
          • Image resized to model input (e.g., 300x300)
          • Pixel values normalized (0-1 range)
          • Passed to neural network
          
          Step 3: Neural Network Inference
          • Model runs on CPU or GPU
          • Outputs: Detection boxes, confidence scores, class labels
          • Processing time: 50-200ms per frame
          
          Step 4: Post-Processing
          • Filter detections by confidence threshold (e.g., >80%)
          • Remove duplicate detections (NMS - Non-Maximum Suppression)
          • Convert pixel coordinates to world coordinates
          
          TENSORFLOW SETUP CODE:
          
          Initialize TensorFlow:
          TFObjectDetector tfod = ClassFactory.getInstance()
              .createTFObjectDetector(tfodMonitorViewIdProvider, params);
          tfod.loadModelFromAsset(TFOD_MODEL_ASSET);
          
          Get Detections in OpMode:
          List<Recognition> updatedRecognitions = tfod.getRecognitions();
          
          for (Recognition recognition : updatedRecognitions) {
              double confidence = recognition.getConfidence();
              String label = recognition.getLabel();
              
              if (confidence > 0.80) { // 80% threshold
                  double x = (recognition.getLeft() + recognition.getRight()) / 2;
                  double y = (recognition.getTop() + recognition.getBottom()) / 2;
                  telemetry.addData(label, "x=%.0f y=%.0f conf=%.1f", x, y, confidence*100);
              }
          }
          telemetry.update();
          
          TRAINING A CUSTOM MODEL:
          
          Step 1: Collect Images
          • Capture 200-500 images of each object
          • Vary lighting, angles, distances
          • Split 80% training, 20% validation
          
          Step 2: Label Images
          • Use LabelImg tool to draw bounding boxes
          • Create PASCAL VOC XML format
          • Ensure consistent labeling
          
          Step 3: Train Model
          • Use Google Colab with TensorFlow
          • Training time: 2-4 hours for 500 images
          • Monitor loss curves to detect overfitting
          
          Step 4: Export & Deploy
          • Export as TensorFlow Lite model (.tflite)
          • Size: 10-50 MB typical
          • Copy to Control Hub storage via ADB`
        },
        {
          heading: "Part 2: IMU and Robot Orientation (11 min)",
          icon: <Triangle size={20} className="text-blue-500"/>,
          content: `INERTIAL MEASUREMENT UNIT (IMU):
          
          What is an IMU?
          • Sensor package with accelerometer, gyroscope, magnetometer
          • Measures rotation, acceleration, magnetic field
          • Provides 6-axis (or 9-axis with magnetometer) data
          
          REV Expansion Hub IMU:
          • Built-in BNO055 (9-axis sensor)
          • I2C interface (I2C port 0)
          • Provides quaternions, Euler angles, acceleration
          
          GYROSCOPE (Rotation Sensing):
          
          Measures angular velocity (degrees/second):
          • Roll: Rotation around front-back axis
          • Pitch: Rotation around left-right axis
          • Yaw: Rotation around vertical axis (most important for FTC)
          
          Gyro Integration:
          Angle = ∫ Angular_Velocity dt
          
          Example: Robot turns left at 90°/sec for 2 seconds
          Final Angle = 90 × 2 = 180°
          
          IMU CODE FOR AUTONOMOUS:
          
          Initialize IMU:
          BNO055IMUDevice imu = hardwareMap.get(BNO055IMUDevice.class, "imu");
          BNO055IMU.Parameters parameters = new BNO055IMU.Parameters();
          parameters.angleUnit = BNO055IMU.AngleUnit.DEGREES;
          parameters.accelUnit = BNO055IMU.AccelUnit.METERS_PERSEC_PERSEC;
          imu.initialize(parameters);
          
          Get Current Heading (Yaw):
          Orientation angles = imu.getAngularOrientation(AxesReference.INTRINSIC, AxesOrder.ZYX, AngleUnit.DEGREES);
          double heading = angles.firstAngle; // Yaw angle
          
          Turn to Specific Angle (PID Control):
          double targetAngle = 90.0; // Turn to face 90 degrees
          double tolerance = 2.0; // ±2 degrees
          
          while (Math.abs(angles.firstAngle - targetAngle) > tolerance) {
              angles = imu.getAngularOrientation(...);
              double error = targetAngle - angles.firstAngle;
              double power = 0.05 * error; // P controller
              
              leftMotor.setPower(power);
              rightMotor.setPower(-power);
              
              telemetry.addData("Current Angle", angles.firstAngle);
              telemetry.addData("Error", error);
              telemetry.update();
          }
          
          ACCELEROMETER (Linear Acceleration):
          
          Detects speeding up/slowing down:
          • X-axis: Left-right acceleration
          • Y-axis: Forward-backward acceleration
          • Z-axis: Up-down acceleration
          
          Usecase: Detect collision impact
          
          double xAccel = imu.getLinearAcceleration().x;
          double yAccel = imu.getLinearAcceleration().y;
          double zAccel = imu.getLinearAcceleration().z;
          
          double magnitude = Math.sqrt(x*x + y*y + z*z);
          
          if (magnitude > 30.0) { // >3G impact
              telemetry.addLine("COLLISION DETECTED!");
          }
          
          HEADING-BASED NAVIGATION:
          
          Field-Centric Movement:
          • Robot always knows its compass heading
          • Can steer toward absolute field coordinates
          • Ignores robot rotation
          
          Example: Drive northeast (45°) while turning
          double heading = imu.getAngularOrientation(...).firstAngle;
          double targetFieldHeading = 45.0;
          
          // Calculate relative stick input adjusted for robot rotation
          double adjustedX = x * Math.cos(Math.toRadians(heading)) 
                           - y * Math.sin(Math.toRadians(heading));
          double adjustedY = x * Math.sin(Math.toRadians(heading))
                           + y * Math.cos(Math.toRadians(heading));
          
          frontLeftMotor.setPower((adjustedY + adjustedX - rx));
          // ... apply to other motors`
        },
        {
          heading: "Part 3: Autonomous State Machines (12 min)",
          icon: <Layers size={20} className="text-purple-500"/>,
          content: `STATE MACHINE ARCHITECTURE:
          
          What is a State Machine?
          • Finite set of states (IDLE, MOVING, DETECTING, PLACING, etc.)
          • Transitions between states based on conditions
          • Cleaner than massive if-else chains
          • Easy to debug and understand
          
          EXAMPLE: 3-OBJECT DELIVERY AUTONOMOUS
          
          States:
          1. START: Initialize sensors, wait for start
          2. DRIVE_TO_STACK: Move to object stack location
          3. SCAN_STACK: Use vision to find highest object
          4. PICK_UP: Lower arm and grab object
          5. DRIVE_TO_GOAL: Move to goal location
          6. PLACE_OBJECT: Lift arm and release
          7. REPEAT (Go to DRIVE_TO_STACK)
          8. PARK: Final position for points
          
          ENUM-BASED STATE MACHINE:
          
          public enum State {
              START, DRIVE_TO_STACK, SCAN_STACK, 
              PICK_UP, DRIVE_TO_GOAL, PLACE_OBJECT, PARK, END
          }
          
          State currentState = State.START;
          
          @Override
          public void runOpMode() throws InterruptedException {
              // Initialize
              
              waitForStart();
              
              while (opModeIsActive()) {
                  switch(currentState) {
                      case START:
                          telemetry.addLine("Ready");
                          currentState = State.DRIVE_TO_STACK;
                          break;
                      
                      case DRIVE_TO_STACK:
                          driveToPosition(36, 48); // 36 inches forward, 48 inches right
                          if (atTargetPosition()) {
                              currentState = State.SCAN_STACK;
                          }
                          break;
                      
                      case SCAN_STACK:
                          List<Recognition> objects = detectObjects();
                          if (objects.size() > 0) {
                              targetObject = objects.get(0); // Grab first
                              currentState = State.PICK_UP;
                          }
                          break;
                      
                      case PICK_UP:
                          armMotor.setPower(-1.0); // Lower arm
                          sleep(500);
                          grabberServo.setPosition(0.2); // Close gripper
                          sleep(300);
                          armMotor.setPower(1.0); // Raise arm
                          
                          if (armEncoder.getCurrentPosition() > 2000) {
                              currentState = State.DRIVE_TO_GOAL;
                          }
                          break;
                      
                      case DRIVE_TO_GOAL:
                          driveToPosition(36, -48); // Back to goal
                          if (atTargetPosition()) {
                              currentState = State.PLACE_OBJECT;
                          }
                          break;
                      
                      case PLACE_OBJECT:
                          armMotor.setPower(-0.5); // Lower slightly
                          sleep(200);
                          grabberServo.setPosition(0.8); // Open gripper
                          sleep(200);
                          armMotor.setPower(0);
                          
                          currentState = State.PARK;
                          break;
                      
                      case PARK:
                          // Move to parking zone
                          break;
                      
                      case END:
                          break;
                  }
                  
                  telemetry.addData("State", currentState);
                  telemetry.update();
              }
          }
          
          POSITION TRACKING WITH DEAD RECKONING:
          
          Track robot position using encoders:
          
          class PositionTracker {
              private double x = 0, y = 0, heading = 0;
              
              void updateFromEncoders(double leftTicks, double rightTicks, 
                                    double currentHeading) {
                  // Wheelbase = distance between left/right wheels
                  double wheelbaseInches = 15.0;
                  double wheelDiameter = 4.0;
                  double ticksPerRev = 1440.0;
                  
                  double ticksToInches = (Math.PI * wheelDiameter) / ticksPerRev;
                  
                  double leftInches = leftTicks * ticksToInches;
                  double rightInches = rightTicks * ticksToInches;
                  double avgInches = (leftInches + rightInches) / 2.0;
                  
                  heading = currentHeading; // From IMU
                  
                  x += avgInches * Math.cos(Math.toRadians(heading));
                  y += avgInches * Math.sin(Math.toRadians(heading));
              }
              
              public void logPosition() {
                  telemetry.addData("Robot X", x);
                  telemetry.addData("Robot Y", y);
                  telemetry.addData("Heading", heading);
              }
          }
          
          TIMER-BASED STATE TRANSITIONS:
          
          ElapsedTime timer = new ElapsedTime();
          
          case GRAB_OBJECT:
              if (timer.milliseconds() < 500) {
                  grabberServo.setPosition(0.2);
              } else if (timer.milliseconds() < 1000) {
                  armMotor.setPower(1.0);
              } else {
                  currentState = State.NEXT_STATE;
                  timer.reset();
              }
              break;`
        },
        {
          heading: "Part 4: System Integration and Testing (10 min)",
          icon: <Bug size={20} className="text-yellow-500"/>,
          content: `FULL SYSTEM TEST CHECKLIST:
          
          Hardware Verification:
          ☑ All motors spin in correct direction
          ☑ Servos move through full range (0-180°)
          ☑ Encoders report position changes
          ☑ IMU heading updates as robot rotates
          ☑ Camera feed displays in Driver Station
          ☑ Battery voltage 11.0V+ on startup
          
          Software Verification:
          ☑ OpMode compiles without errors
          ☑ Telemetry displays all key values
          ☑ Gamepad input responsive (no lag)
          ☑ Motor power updates smooth (not jerky)
          ☑ Autonomous state machine flows correctly
          
          DEBUGGING TIPS:
          
          1. Telemetry is your best friend:
          telemetry.addData("Motor Power", motor.getPower());
          telemetry.addData("Encoder Position", encoder.getCurrentPosition());
          telemetry.addData("Vision Detections", recognitions.size());
          telemetry.update();
          
          2. Use breakpoints in Android Studio:
          • Set breakpoint on line of code
          • Program pauses at breakpoint
          • Inspect variable values
          • Step through code line-by-line
          
          3. Log to file for offline analysis:
          FileWriter fw = new FileWriter("/sdcard/ftc_debug.txt");
          fw.write("Motor1: " + motor1.getCurrentPosition() + "\n");
          fw.close();
          
          4. Simulate environmental conditions:
          • Low battery voltage (10V): Motors sluggish
          • High ambient temp: Performance degradation
          • Electromagnetic interference: Sensor noise
          
          COMPETITION DAY PREPARATION:
          
          1 Week Before:
          • Run each OpMode 5+ times
          • Test all autonomous paths
          • Record max/min cycle times
          
          1 Day Before:
          • Fully charge battery
          • Replace worn tires/wheels
          • Verify firmware updates
          • Backup code to USB drive
          
          30 Minutes Before Match:
          • Power on Control Hub
          • Test WiFi pairing with backup Driver Station
          • Verify robot moves in all directions
          • Check arm/gripper full range
          • Confirm autonomous dummy run completes
          
          FINAL CHECKLIST BEFORE SUBMISSION:
          ☑ Code compiles with zero errors/warnings
          ☑ All team members understand each subsystem
          ☑ Autonomous completes in <30 seconds
          ☑ TeleOp responsive to all inputs
          ☑ Comments explain complex logic
          ☑ Code follows FTC naming conventions
          ☑ Team documentation updated
          ☑ Robot passes safety inspection`
        }
      ]
    }
  }
}

export const EXPANDED_MODULE_2_CONTENT = {
  l1: {
    en: {
      title: "Module 2: Motor Control, Drivetrain, and Servo Systems",
      subtitle: "Comprehensive Guide: Mechanics, Power, and Precision (45 minutes)",
      sections: [
        {
          heading: "🎯 Lesson Overview & Objectives",
          content: `Module 2 focuses on the mechanical and electrical actuators that bring your robot to life.
          You will learn motor fundamentals, drivetrain configurations, servo control, and power management strategies.
          
          Learning Outcomes:
          • Understand motor types and their FTC applications
          • Design efficient drivetrain systems
          • Configure servo feedback control
          • Calculate gear ratios and torque
          • Implement smooth acceleration curves
          • Troubleshoot mechanical jams and slipping`
        },
        {
          heading: "Part 1: Motor Fundamentals (12 min)",
          icon: <GitBranch size={20} className="text-orange-500"/>,
          content: `DC BRUSH MOTOR PRINCIPLES:
          
          How a DC Motor Works:
          • Permanent magnets create a magnetic field
          • Current flows through copper windings (commutator switches polarity)
          • Magnetic force pushes the coil, rotating the shaft
          • Back EMF (electromotive force) opposes applied voltage
          
          Key Specifications:
          • Voltage: Nominal operating voltage (12V FTC standard)
          • Current Draw: Amps at no-load and full-load
          • RPM: Revolutions per minute at no-load
          • Torque: Measured in Newton-meters (N·m)
          • Power Output: Watts = Voltage × Current
          
          FTC APPROVED MOTORS:
          
          REV Robotics HD Hex Motor:
          • 12V, 160 RPM (no-load)
          • 10.7 N·m continuous torque
          • Integrated encoder (1440 counts per rev)
          • Best for: Heavy drivetrain, arm lifts
          
          AndyMark NeveRest 40 (AM-3104):
          • 12V, 160 RPM
          • Higher efficiency than older models
          • NO integrated encoder (add separately if needed)
          • Best for: Compact spaces, turret rotations
          
          REV Robotics Core Hex Motor:
          • 12V, 300 RPM
          • 5.2 N·m continuous torque
          • Half the torque, double the speed
          • Best for: Medium-speed mechanisms, flywheels
          
          REV Robotics 312 RPM Motor:
          • 12V, 312 RPM
          • Light-duty, reliable
          • Best for: Quick actuators, minor movements
          
          MOTOR OPERATING REGIONS:
          
          No-Load Region (0% torque):
          • Motor spins fastest
          • Minimal current draw
          • Example: Free-spinning wheel before contact
          
          Linear Operating Region (50% torque):
          • Balanced speed and torque
          • Predictable behavior
          • Use for: Precise position control
          
          Stall Region (100% torque):
          • Motor cannot turn, maximum current draw
          • Generates maximum heat
          • If held for >10 seconds, risk motor damage
          • Use only for sudden shocks or calibration
          
          BACK EMF AND EFFICIENCY:
          
          Back EMF = k × ω (where ω is angular velocity)
          • As motor speeds up, back EMF increases
          • Applied voltage - back EMF = current × resistance
          • Higher back EMF = greater efficiency
          • At no-load, back EMF ≈ applied voltage`
        },
        {
          heading: "Part 2: Drivetrain Configurations (11 min)",
          icon: <Move3d size={20} className="text-green-500"/>,
          content: `TANK DRIVE (Most Common):
          
          Configuration:
          • Left and right motor channels
          • Forward: Both motors spin forward
          • Turn: Left and right motors spin opposite
          • Backward: Both motors spin backward
          
          Advantages:
          ✅ Simple code implementation
          ✅ Strong turning torque
          ✅ Familiar from games like Minecraft
          ✅ Easy weight distribution
          
          Disadvantages:
          ❌ Cannot strafe (move sideways)
          ❌ Wide turning radius
          ❌ Takes space on the field
          
          HOLONOMIC DRIVE (Omni/Mecanum):
          
          Configuration:
          • 4 motors with special wheels (omni or mecanum)
          • Can move in ANY direction without rotating body
          • X, Y, and rotation controlled independently
          • Requires matrix math for wheel power calculation
          
          Advantages:
          ✅ Precision positioning
          ✅ Can strafe into tight spaces
          ✅ Excellent for alliance assist
          ✅ Impressive on social media
          
          Disadvantages:
          ❌ Requires complex motor calculations
          ❌ Wheel friction is unpredictable
          ❌ Less torque than tank (distributed 4 ways)
          ❌ Wheel alignment is critical
          
          CODE COMPARISON:
          
          Tank Drive Code:
          leftMotor.setPower(leftStick.y);
          rightMotor.setPower(rightStick.y);
          
          Holonomic Drive Code (Simplified):
          double y = -gamepad1.left_stick_y;
          double x = gamepad1.left_stick_x;
          double rx = gamepad1.right_stick_x;
          
          double denominator = Math.max(Math.abs(y) + Math.abs(x) + Math.abs(rx), 1);
          frontLeftMotor.setPower((y + x + rx) / denominator);
          backLeftMotor.setPower((y - x + rx) / denominator);
          frontRightMotor.setPower((y - x - rx) / denominator);
          backRightMotor.setPower((y + x - rx) / denominator);
          
          GEAR RATIOS:
          
          Concept: Output Speed = Input Speed / Gear Ratio
          
          50:1 Ratio (Heavy Reduction):
          • Input: 160 RPM → Output: 3.2 RPM
          • Input: 100 N·m → Output: 5000 N·m
          • Use for: Heavy lifting, pushing obstacles
          
          10:1 Ratio (Moderate Reduction):
          • Input: 160 RPM → Output: 16 RPM
          • Input: 100 N·m → Output: 1000 N·m
          • Use for: Most drivetrains, medium arms
          
          3:1 Ratio (Light Reduction):
          • Input: 160 RPM → Output: 48 RPM
          • Input: 100 N·m → Output: 300 N·m
          • Use for: Fast mechanisms, flywheels
          
          Selecting Ratio:
          • Heavy robot? Use 50:1 for pushing power
          • Need speed? Use smaller ratio (10:1, 3:1)
          • Game has frequent stopping? Higher ratio (more control)`
        },
        {
          heading: "Part 3: Servo Systems and Control (12 min)",
          icon: <Gauge size={20} className="text-purple-500"/>,
          content: `SERVO MOTOR OVERVIEW:
          
          What is a Servo Motor?
          • Motor + feedback (potentiometer or encoder)
          • Closed-loop control system
          • Automatically adjusts to maintain position
          • Does NOT rotate continuously (unless special modification)
          
          How Servos Work:
          
          1. User sets desired angle (0-180 degrees)
          2. Servo's internal potentiometer measures current angle
          3. Error = Desired Angle - Current Angle
          4. Controller applies power to reduce error
          5. Once at target, servo holds position against external force
          
          FTC APPROVED SERVOS:
          
          REV Power Servo (Advanced):
          • High torque (208 oz·in @ 6V)
          • Fast response (60 ms to 60 degrees)
          • More expensive but very reliable
          • Best for: Critical mechanisms that must move fast
          
          Standard Servo (VEX VexPro):
          • Standard 6V
          • 100 oz·in torque
          • Good reliability
          • Most common in FTC
          
          Continuous Rotation Servo:
          • Modified to rotate 360 degrees
          • No position feedback
          • Control speed by pulse width
          • Best for: Spinning wheels, continuous rotation arms
          
          SERVO POWER AND ELECTRICAL:
          
          ⚠️ CRITICAL: Never power servo from Control Hub alone!
          • Servo peaks at 2A during movement
          • Control Hub can source ~0.5A per servo port
          • Multiple servos = brown-out = system crash
          
          Solution: Servo Power Module (SPM)
          • Dedicated 6V supply for up to 6 servos
          • Shares ground with Control Hub
          • Fused at 20A
          • Always recommended setup
          
          SERVO CODE (FTC SDK):
          
          Initialize Servo:
          Servo myServo = hardwareMap.get(Servo.class, "myServo");
          
          Set Position (0.0 = 0°, 1.0 = 180°):
          myServo.setPosition(0.5); // 90 degrees
          
          Get Current Position:
          double currentPos = myServo.getPosition();
          
          Move to Multiple Positions:
          for (double pos = 0.0; pos <= 1.0; pos += 0.05) {
              myServo.setPosition(pos);
              sleep(50);
          }
          
          COMMON SERVO ISSUES:
          
          Issue: Servo "jitters" or shakes
          Cause: Power supply not stable
          Fix: Add Servo Power Module, check wiring
          
          Issue: Servo only moves partway
          Cause: PWM signals outside servo range
          Fix: Calibrate servo in hardware map (min/max pulse width)
          
          Issue: Servo won't hold position
          Cause: Servo powered off or PWM disconnected
          Fix: Check power and signal wires
          
          Issue: Multiple servos cause reset
          Cause: Power draw too high, brown-out condition
          Fix: Use Servo Power Module with 20A fuse`
        },
        {
          heading: "Part 4: Advanced Motor Control (10 min)",
          icon: <Command size={20} className="text-red-500"/>,
          content: `ACCELERATION RAMPING:
          
          Why Ramping Matters:
          • Sudden full power = jerky movement
          • Can stall motors or flip robot
          • Smooth acceleration = better control
          
          Simple Ramp Code:
          // Gradually increase power over 1 second
          for (double power = 0; power <= 1.0; power += 0.1) {
              motor.setPower(power);
              sleep(100); // 100ms × 10 steps = 1 second
          }
          
          PID Control (Proportional-Integral-Derivative):
          
          P (Proportional):
          • Proportional to error
          • Error = Target - Current
          • Power = P_gain × Error
          
          I (Integral):
          • Accumulates small errors over time
          • Helps overcome friction
          • Can cause overshoot if too aggressive
          
          D (Derivative):
          • Measures rate of change
          • Slows down as approaching target
          • Prevents overshoot
          
          Basic PID Implementation:
          double target = 1000; // target encoder ticks
          double P_gain = 0.01; // tuning parameter
          double I_gain = 0.0001;
          double D_gain = 0.1;
          
          double previousError = 0;
          double integral = 0;
          
          while (error > 10) { // tolerance of 10 ticks
              double position = motor.getCurrentPosition();
              double error = target - position;
              integral += error;
              double derivative = error - previousError;
              
              double power = P_gain * error +
                            I_gain * integral +
                            D_gain * derivative;
              
              motor.setPower(power);
              previousError = error;
              sleep(10);
          }
          
          ENCODER FEEDBACK:
          
          What is an Encoder?
          • Sensor that counts motor shaft rotations
          • Returns count of pulses
          • 1440 pulses = 1 full rotation (HD Hex Motor)
          • Used for position tracking and odometry
          
          Using Encoders:
          motor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
          motor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
          
          // Run motor and print position
          motor.setPower(0.5);
          telemetry.addData("Position", motor.getCurrentPosition());
          telemetry.update();
          
          DEAD RECKONING NAVIGATION:
          
          Using Encoders for Position:
          • Track movement distance via encoder counts
          • Divide by CPR (counts per revolution)
          • Multiply by wheel circumference
          
          Distance = (Encoder Counts / CPR) × π × Wheel Diameter
          
          Example: 4-inch wheel, 1440 CPR
          Distance = (1440 / 1440) × π × 4 = 4π inches ≈ 12.6 inches
          
          STALL DETECTION:
          
          When motor cannot move (stuck or pushing wall):
          if (motor.getPower() > 0.8 && 
              Math.abs(motor.getVelocity()) < 10) {
              // Motor is stalled
              motor.setPower(0); // Stop to avoid damage
              telemetry.addLine("Motor stalled!");
          }
          
          TIME-BASED VS ENCODER-BASED MOVEMENT:
          
          Time-Based (Not Recommended):
          motor.setPower(0.5);
          sleep(2000); // Assume 2 seconds moves 2 feet
          motor.setPower(0);
          Problem: Doesn't account for battery voltage, friction, wear
          
          Encoder-Based (Recommended):
          // Move exactly 12 inches
          double targetTicks = (12.0 / (Math.PI * 4.0)) * 1440;
          motor.setTargetPosition((int)targetTicks);
          motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
          motor.setPower(1.0);
          while (motor.isBusy()) {
              telemetry.addData("Position", motor.getCurrentPosition());
          }
          Advantage: Precise, repeatable movement`
        }
      ]
    },
    ru: {
      title: "Модуль 2: Управление Двигателями, Трансмиссия и Сервосистемы",
      subtitle: "Комплексное Руководство: Механика, Мощность и Точность (45 минут)",
      sections: [
        {
          heading: "🎯 Обзор Урока и Цели",
          content: `Модуль 2 фокусируется на механических и электрических привода, которые оживляют вашего робота.
          Вы изучите основы двигателей, конфигурации трансмиссии, управление сервомоторами и стратегии управления мощностью.
          
          Результаты Обучения:
          • Понять типы двигателей и их применение в FTC
          • Разработать эффективные системы трансмиссии
          • Настроить обратную связь сервомотора
          • Рассчитать передаточные отношения и крутящий момент
          • Внедрить гладкие кривые ускорения
          • Устранить механические заедания и проскальзывание`
        },
        {
          heading: "Часть 1: Основы Двигателя (12 мин)",
          icon: <GitBranch size={20} className="text-orange-500"/>,
          content: `ПРИНЦИПЫ DC ЩЕТОЧНОГО ДВИГАТЕЛЯ:
          
          Как работает DC двигатель:
          • Постоянные магниты создают магнитное поле
          • Ток течет через медные обмотки (коммутатор переключает полярность)
          • Магнитная сила толкает катушку, вращая вал
          • Обратное ЭДС (электродвижущая сила) противодействует приложенному напряжению
          
          Ключевые Характеристики:
          • Напряжение: Номинальное рабочее напряжение (12В стандарт FTC)
          • Ток Потребления: Амперы без нагрузки и с полной нагрузкой
          • RPM: Обороты в минуту без нагрузки
          • Крутящий Момент: Измеряется в Ньютон-метрах (Н·м)
          • Мощность: Ватты = Напряжение × Ток
          
          ОДОБРЕННЫЕ В FTC ДВИГАТЕЛИ:
          
          REV Robotics HD Hex Motor:
          • 12В, 160 об/мин (без нагрузки)
          • 10.7 Н·м непрерывный крутящий момент
          • Интегрированный энкодер (1440 отсчетов на оборот)
          • Лучше всего для: Тяжелая трансмиссия, подъем рук
          
          AndyMark NeveRest 40 (AM-3104):
          • 12В, 160 об/мин
          • Выше КПД, чем старые модели
          • БЕЗ интегрированного энкодера (добавьте отдельно если нужен)
          • Лучше всего для: Компактные пространства, ротация башни
          
          REV Robotics Core Hex Motor:
          • 12В, 300 об/мин
          • 5.2 Н·м непрерывный крутящий момент
          • Половина крутящего момента, двойная скорость
          • Лучше всего для: Среднескоростные механизмы, маховики
          
          REV Robotics 312 RPM Motor:
          • 12В, 312 об/мин
          • Легкая, надежная
          • Лучше всего для: Быстрые исполнители, мелкие движения
          
          РАБОЧИЕ ОБЛАСТИ ДВИГАТЕЛЯ:
          
          Область Без Нагрузки (0% крутящий момент):
          • Двигатель вращается быстрее
          • Минимальное потребление тока
          • Пример: Свободно вращающееся колесо перед контактом
          
          Линейная Рабочая Область (50% крутящий момент):
          • Сбалансированные скорость и крутящий момент
          • Предсказуемое поведение
          • Использование для: Точное управление положением
          
          Область Заклинивания (100% крутящий момент):
          • Двигатель не может повернуться, максимальное потребление тока
          • Генерирует максимальное тепло
          • Если удерживается >10 сек, риск повреждения двигателя
          • Используйте только для внезапных толчков или калибровки
          
          ОБРАТНОЕ ЭДС И КПД:
          
          Обратное ЭДС = k × ω (где ω угловая скорость)
          • По мере разгона двигателя, обратное ЭДС увеличивается
          • Приложенное напряжение - обратное ЭДС = ток × сопротивление
          • Выше обратное ЭДС = больший КПД
          • Без нагрузки, обратное ЭДС ≈ приложенное напряжение`
        },
        {
          heading: "Часть 2: Конфигурации Трансмиссии (11 мин)",
          icon: <Move3d size={20} className="text-green-500"/>,
          content: `ТАНКОВАЯ ТРАНСМИССИЯ (Самая Распространенная):
          
          Конфигурация:
          • Левый и правый каналы двигателя
          • Вперед: Оба двигателя вращаются вперед
          • Поворот: Левый и правый двигатели вращаются противоположно
          • Назад: Оба двигателя вращаются назад
          
          Преимущества:
          ✅ Простая реализация кода
          ✅ Сильный крутящий момент при поворотах
          ✅ Знаком как в игре Майнкрафт
          ✅ Легкое распределение веса
          
          Недостатки:
          ❌ Не может двигаться боком (стрейф)
          ❌ Большой радиус поворота
          ❌ Занимает место на поле
          
          ГОЛОНОМНАЯ ТРАНСМИССИЯ (Omni/Mecanum):
          
          Конфигурация:
          • 4 двигателя со специальными колесами (omni или mecanum)
          • Может двигаться в ЛЮБОМ направлении без поворота корпуса
          • X, Y и поворот управляются независимо
          • Требует матричной математики для расчета мощности колес
          
          Преимущества:
          ✅ Точное позиционирование
          ✅ Может двигаться в узкие пространства
          ✅ Отлично подходит для помощи союзнику
          ✅ Впечатляет в социальных сетях
          
          Недостатки:
          ❌ Требует сложных расчетов двигателя
          ❌ Трение колеса непредсказуемо
          ❌ Меньше крутящего момента (распределено 4 способами)
          ❌ Выравнивание колес критично
          
          СРАВНЕНИЕ КОДА:
          
          Код Танковой Трансмиссии:
          leftMotor.setPower(leftStick.y);
          rightMotor.setPower(rightStick.y);
          
          Код Голономной Трансмиссии (Упрощено):
          double y = -gamepad1.left_stick_y;
          double x = gamepad1.left_stick_x;
          double rx = gamepad1.right_stick_x;
          
          double denominator = Math.max(Math.abs(y) + Math.abs(x) + Math.abs(rx), 1);
          frontLeftMotor.setPower((y + x + rx) / denominator);
          backLeftMotor.setPower((y - x + rx) / denominator);
          frontRightMotor.setPower((y - x - rx) / denominator);
          backRightMotor.setPower((y + x - rx) / denominator);
          
          ПЕРЕДАТОЧНЫЕ ОТНОШЕНИЯ:
          
          Концепция: Выходная Скорость = Входная Скорость / Передаточное Отношение
          
          50:1 Отношение (Сильное Снижение):
          • Вход: 160 об/мин → Выход: 3.2 об/мин
          • Вход: 100 Н·м → Выход: 5000 Н·м
          • Использование для: Тяжелые подъемы, толкание препятствий
          
          10:1 Отношение (Среднее Снижение):
          • Вход: 160 об/мин → Выход: 16 об/мин
          • Вход: 100 Н·м → Выход: 1000 Н·м
          • Использование для: Большинство трансмиссий, средние рычаги
          
          3:1 Отношение (Легкое Снижение):
          • Вход: 160 об/мин → Выход: 48 об/мин
          • Вход: 100 Н·м → Выход: 300 Н·м
          • Использование для: Быстрые механизмы, маховики
          
          Выбор Отношения:
          • Тяжелый робот? Используйте 50:1 для толкающей мощи
          • Нужна скорость? Используйте меньшее отношение (10:1, 3:1)
          • Часто останавливаетесь? Большее отношение (больше контроля)`
        },
        {
          heading: "Часть 3: Сервосистемы и Управление (12 мин)",
          icon: <Gauge size={20} className="text-purple-500"/>,
          content: `ОБЗОР СЕРВОМОТОРА:
          
          Что такое Сервомотор?
          • Двигатель + обратная связь (потенциометр или энкодер)
          • Система управления с замкнутым контуром
          • Автоматически регулируется для поддержания положения
          • НЕ вращается непрерывно (если не модифицирован)
          
          Как Работают Сервомоторы:
          
          1. Пользователь устанавливает желаемый угол (0-180 градусов)
          2. Потенциометр сервомотора измеряет текущий угол
          3. Ошибка = Желаемый Угол - Текущий Угол
          4. Контроллер применяет мощность для снижения ошибки
          5. Когда достигнут целевой угол, сервомотор удерживает положение
          
          ОДОБРЕННЫЕ В FTC СЕРВОМОТОРЫ:
          
          REV Power Servo (Продвинутый):
          • Высокий крутящий момент (208 oz·in @ 6В)
          • Быстрая реакция (60 мс на 60 градусов)
          • Дороже, но очень надежен
          • Лучше всего для: Критические механизмы, быстрые движения
          
          Стандартный Сервомотор (VEX VexPro):
          • Стандартный 6В
          • 100 oz·in крутящий момент
          • Хорошая надежность
          • Наиболее распространен в FTC
          
          Сервомотор Непрерывного Вращения:
          • Модифицирован для поворота на 360 градусов
          • Без обратной связи положения
          • Контроль скорости шириной импульса
          • Лучше всего для: Вращающиеся колеса, руки непрерывного вращения
          
          ПИТАНИЕ СЕРВОМОТОРА И ЭЛЕКТРИКА:
          
          ⚠️ КРИТИЧНО: Никогда не питайте сервомотор только от Control Hub!
          • Сервомотор потребляет пик 2А при движении
          • Control Hub может выдать ~0.5А на порт сервомотора
          • Несколько сервомоторов = срыв = крах системы
          
          Решение: Servo Power Module (SPM)
          • Выделенный источник 6В для до 6 сервомоторов
          • Делит землю с Control Hub
          • Защищен на 20А
          • Всегда рекомендуется
          
          КОД СЕРВОМОТОРА (FTC SDK):
          
          Инициализация Сервомотора:
          Servo myServo = hardwareMap.get(Servo.class, "myServo");
          
          Установка Положения (0.0 = 0°, 1.0 = 180°):
          myServo.setPosition(0.5); // 90 градусов
          
          Получение Текущего Положения:
          double currentPos = myServo.getPosition();
          
          Движение в Несколько Положений:
          for (double pos = 0.0; pos <= 1.0; pos += 0.05) {
              myServo.setPosition(pos);
              sleep(50);
          }
          
          ОБЩИЕ ПРОБЛЕМЫ СЕРВОМОТОРА:
          
          Проблема: Сервомотор "дрожит" или вибрирует
          Причина: Нестабильный источник питания
          Решение: Добавьте Servo Power Module, проверьте проводку
          
          Проблема: Сервомотор движется только частично
          Причина: Сигналы PWM вне диапазона сервомотора
          Решение: Калибруйте сервомотор в карте оборудования
          
          Проблема: Сервомотор не удерживает положение
          Причина: Сервомотор отключен или PWM отключен
          Решение: Проверьте питание и сигнальные провода
          
          Проблема: Несколько сервомоторов вызывают сброс
          Причина: Потребление мощности слишком высоко
          Решение: Используйте Servo Power Module с предохранителем 20А`
        },
        {
          heading: "Часть 4: Продвинутое Управление Двигателем (10 мин)",
          icon: <Command size={20} className="text-red-500"/>,
          content: `УСКОРЕНИЕ РАМПИНГ:
          
          Почему Рампинг Важен:
          • Внезапная полная мощность = рывки
          • Может заблокировать двигатели или перевернуть робота
          • Плавное ускорение = лучше контроль
          
          Простой Рамп Код:
          // Постепенно увеличьте мощность более 1 секунды
          for (double power = 0; power <= 1.0; power += 0.1) {
              motor.setPower(power);
              sleep(100); // 100мс × 10 шагов = 1 секунда
          }
          
          PID Управление (Proportional-Integral-Derivative):
          
          P (Пропорциональный):
          • Пропорционален ошибке
          • Ошибка = Цель - Текущий
          • Мощность = P_gain × Ошибка
          
          I (Интегральный):
          • Накапливает малые ошибки со временем
          • Помогает преодолеть трение
          • Может вызвать перекоррекцию при избыточном значении
          
          D (Производный):
          • Измеряет скорость изменения
          • Замедляет приближение к цели
          • Предотвращает перекоррекцию
          
          Базовая Реализация PID:
          double target = 1000; // целевые тики энкодера
          double P_gain = 0.01; // параметр настройки
          double I_gain = 0.0001;
          double D_gain = 0.1;
          
          double previousError = 0;
          double integral = 0;
          
          while (error > 10) { // допуск 10 тиков
              double position = motor.getCurrentPosition();
              double error = target - position;
              integral += error;
              double derivative = error - previousError;
              
              double power = P_gain * error +
                            I_gain * integral +
                            D_gain * derivative;
              
              motor.setPower(power);
              previousError = error;
              sleep(10);
          }
          
          ОБРАТНАЯ СВЯЗЬ ЭНКОДЕРА:
          
          Что такое Энкодер?
          • Датчик, который считает обороты вала двигателя
          • Возвращает количество импульсов
          • 1440 импульсов = 1 полный оборот (HD Hex Motor)
          • Используется для отслеживания положения и одометрии
          
          Использование Энкодеров:
          motor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
          motor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
          
          // Запустить двигатель и напечатать положение
          motor.setPower(0.5);
          telemetry.addData("Position", motor.getCurrentPosition());
          telemetry.update();
          
          МЕРТВАЯ РЕККОНИРОВКА НАВИГАЦИЯ:
          
          Использование Энкодеров для Позиции:
          • Отслеживать расстояние перемещения через тики энкодера
          • Разделить на CPR (отсчеты на оборот)
          • Умножить на окружность колеса
          
          Расстояние = (Тики Энкодера / CPR) × π × Диаметр Колеса
          
          Пример: 4-дюймовое колесо, 1440 CPR
          Расстояние = (1440 / 1440) × π × 4 = 4π дюймов ≈ 12.6 дюймов
          
          ОБНАРУЖЕНИЕ ЗАКЛИНИВАНИЯ:
          
          Когда двигатель не может двигаться (застрял или толкает стену):
          if (motor.getPower() > 0.8 &&
              Math.abs(motor.getVelocity()) < 10) {
              // Двигатель заклинил
              motor.setPower(0); // Стоп, чтобы избежать повреждения
              telemetry.addLine("Motor stalled!");
          }
          
          ДВИЖЕНИЕ НА ОСНОВЕ ВРЕМЕНИ VS ЭНКОДЕРА:
          
          На Основе Времени (Не Рекомендуется):
          motor.setPower(0.5);
          sleep(2000); // Предположим, 2 секунды = 2 фута
          motor.setPower(0);
          Проблема: Не учитывает напряжение батареи, трение, износ
          
          На Основе Энкодера (Рекомендуется):
          // Переместить ровно 12 дюймов
          double targetTicks = (12.0 / (Math.PI * 4.0)) * 1440;
          motor.setTargetPosition((int)targetTicks);
          motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
          motor.setPower(1.0);
          while (motor.isBusy()) {
              telemetry.addData("Position", motor.getCurrentPosition());
          }
          Преимущество: Точное, повторяемое движение`
        }
      ]
    },
    kz: {
      title: "Модуль 2: Электр Двигательдерін Басқау, Трансмиссия және Сервосистемалар",
      subtitle: "Толық Нұсқаулық: Механика, Қуат және Дәлдік (45 минут)",
      sections: [
        {
          heading: "🎯 Сабақтың Шолуы және Мақсаттары",
          content: `Модуль 2 сіздің робот ынамдарын әріп жүзінде өндіретін механикалық және электрлік құрылғыларға назар аудартады.
          Электр двигательдердің негіздерін, трансмиссия конфигурациялары, сервомотор басқау және қуат менеджменті стратегияларын табыңыз.
          
          Оқыту Нәтижелері:
          • Электр двигательдердің түрлері және олардың FTC қолданулуын түсін
          • Тиімді трансмиссия жүйелерін жобалау
          • Сервомотор кері байланысын конфигурею
          • Редуктор қатынастарын және крутящий момент есептеу
          • Тегіс ынамдау қисықтарын іс жүзіне асыру
          • Механикалық құлпулау және ағдау аколмектеу`
        }
      ]
    }
  }
}
