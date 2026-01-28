// Professional FTC Training Content
// Module 1, 2, 3 with structured sections and assessments

import React from 'react';
import { 
  Smartphone, Cpu, Cable, Zap, Wifi, Activity, 
  Terminal, Box, Move3d, Triangle, GitBranch, 
  RotateCw, Gauge, Anchor, Bug, Command, Braces,
  Battery, Radio, Settings, AlertTriangle, FileText,
  Database, Layers, BookOpen, CheckCircle, HelpCircle,
  Camera, Lightbulb, Shield, Wrench, Code2, AlertCircle
} from 'lucide-react';

// MODULE 1: CONTROL HUB ARCHITECTURE & CONFIGURATION
export const EXPANDED_MODULE_1_CONTENT = {
  l1: {
    en: {
      title: "Module 1: Control Hub Architecture & Configuration",
      subtitle: "Understanding the core hardware, electrical systems, and initialization procedures for FTC robots",
      sections: [
        {
          heading: "System Overview",
          icon: <Cpu size={20} className="text-blue-600"/>,
          content: `The REV Control Hub is the central processing unit of your FTC robot, running Android 11 and handling all robot logic, sensor input, and actuator control.

Hardware Specifications:
Processor: Qualcomm Snapdragon 835, 2.8 GHz quad-core
Memory: 4GB RAM, 32GB internal storage
Power Input: 11.1V nominal (3-cell LiPo)
Operating Temperature: 0-40°C
Dimensions: 88 x 78 x 35 mm
Weight: 120 grams`
        },
        {
          heading: "Port Architecture",
          icon: <Terminal size={20} className="text-slate-600"/>,
          content: `DC Motor Ports (4 channels):
Maximum Output: 12V at 20A per channel
Supported Devices: REV Motors, AndyMark Motors, goBILDA motors
Control Range: 0-255 PWM levels
Encoder Support: Integrated quadrature encoder inputs

Servo Ports (6 channels):
Output Voltage: 6V PWM (critical: never exceed 6V)
Control Range: 500-2400 microseconds
Frequency: 50 Hz standard
Load Rating: Up to 5Kg-cm continuous torque per servo

I2C Communication Ports (4 buses):
Logic Level: 3.3V
Bus Speed: 100-400 kHz
Bus 0: Primary sensor bus (distance sensors, gyros, color sensors)
Bus 1: Secondary expansion bus
Bus 2-3: Additional expansion capability
Pullup Resistor Requirement: 4.7K ohm typical

RS485 Expansion Port:
Protocol: Differential signaling
Maximum Distance: 100 meters per segment
Daisy Chain Capability: Up to 8 additional hubs per primary

USB-C Debug Port:
Function: Program upload and debugging
Baud Rate: 115200
ADB Support: Full Android Debug Bridge compatibility`
        },
        {
          heading: "Power Distribution Design",
          icon: <Zap size={20} className="text-amber-600"/>,
          content: `Proper power distribution is critical for system reliability and safety.

Power Chain Architecture:
Battery (11.1V) -> Main Breaker (20A) -> Power Switch -> Control Hub Power Input
Battery GND -> Control Hub GND (direct connection, no intermediate devices)

20A Breaker Circuit Protection:
Purpose: Protects internal MOSFET switches from current surge damage
Activation Threshold: 20A continuous, 30A peak
Recovery: Manual reset required after trip
Mounting: Must be accessible for rapid response

Power Switch Requirements:
Type: Heavy-duty automotive or robotics-rated switch
Current Rating: Minimum 30A continuous
Contact Material: Silver or gold-plated for reliability
Mounting: Secure to robot frame with vibration damping

Motor Power Distribution:
Each motor channel receives dedicated 12V line from main breaker
Reverse polarity protection: Internal to hub
Short circuit protection: Individual MOSFET per channel
Current monitoring: Real-time telemetry available per channel

Servo Power Considerations:
Do NOT daisy-chain multiple servos directly to hub
Use Servo Power Module for 2+ servos operating simultaneously
Module provides isolated 6V regulated output
Maximum total servo current: 5A recommended limit

Ground Plane Design:
Single point grounding at battery negative terminal
All grounds daisy-chain back to hub ground connector
Minimize ground loop area to reduce electromagnetic noise
Use 10-12 AWG wire for all power and ground connections`
        },
        {
          heading: "Electrical Safety Protocol",
          icon: <Shield size={20} className="text-green-600"/>,
          content: `Critical Safety Checklist:

Before First Power Application:
Step 1: Verify all connections are made with correct polarity
Step 2: Check that main breaker is in OFF position
Step 3: Inspect all wire insulation for damage or pinching
Step 4: Confirm all connectors are fully seated
Step 5: Test with multimeter: battery should read 11-12V DC

Pre-Match Procedure:
Step 1: Battery fully charged (12.5V minimum)
Step 2: Power switch OFF
Step 3: Connect battery to hub
Step 4: Engage power switch
Step 5: Observe LED status: solid green indicates ready state
Step 6: Monitor hub temperature (should not exceed 40°C)

Common Failure Modes and Prevention:

Reverse Polarity Connection:
Symptom: Hub becomes unresponsive immediately
Prevention: Use keyed connectors (XT30U), apply warning labels
Recovery: None - hub will require replacement

Loose Connector:
Symptom: Intermittent power loss or erratic behavior
Prevention: Use connector strain relief, periodic inspection
Recovery: Reseat all connections with firm pressure

Corroded Contacts:
Symptom: Voltage drop, reduced motor performance
Prevention: Apply dielectric grease to contacts
Recovery: Clean with contact cleaner or replace connector

Reversed Motor Phase:
Symptom: Motor rotates in wrong direction
Prevention: Document correct motor polarity during assembly
Recovery: Swap motor lead connections (software reverse is suboptimal)

Servo Overvoltage:
Symptom: Servo becomes unresponsive or burns out
Prevention: Never exceed 6V on servo lines
Recovery: Replace servo (servo circuitry typically damaged)

Short Circuit Event:
Symptom: Breaker trips, hub shuts down
Prevention: Inspect wiring before each power cycle
Recovery: Clear short circuit, reset breaker, retry`
        },
        {
          heading: "Boot Sequence and Diagnostics",
          icon: <Activity size={20} className="text-purple-600"/>,
          content: `Understanding the boot sequence helps diagnose startup issues quickly.

LED Status Indicators:

Solid Green (Ready):
Meaning: Robot Controller service is running and accepting connections
Expected Duration: 10-20 seconds after power-on
Action Required: None - proceed with Driver Station connection

Solid Red (Error):
Meaning: System failure detected - service failed to start
Common Causes: Corrupted system files, hardware failure
Action Required: Power cycle hub, check USB for system image

Blinking Green (Initializing):
Meaning: Robot Controller service loading
Expected Duration: 5-10 seconds
Action Required: Wait - do not interrupt

Blinking Red (Warning):
Meaning: Service encountered non-critical error but continuing
Causes: Temporary sensor failure, network timeout
Action Required: Monitor system closely

No LED Light (Power Issue):
Meaning: No power reaching hub
Check List: Battery connection, breaker position, switch activation
Action Required: Verify power chain with multimeter

Boot Sequence Timing:

0-2 seconds: Initial power-on, bootloader starts
2-5 seconds: Android kernel loads
5-8 seconds: System services initialize
8-15 seconds: Robot Controller app launches
15-20 seconds: WiFi network becomes discoverable
20+ seconds: Hub ready for Driver Station connection

Post-Boot System Checks:

Hub Temperature: Monitor thermal readout
Expected: 25-35°C ambient conditions
Warning: If exceeds 45°C, check for stuck processes

Battery Voltage: Read via telemetry
Expected: 11.0-12.5V under load
Warning: Below 10.5V indicates weak battery

Motor Channel Status: Verify all 4 channels respond
Method: Send 0% power to each motor in sequence
Expected: Motors spin freely with no load

Servo Channel Status: Verify all 6 channels respond
Method: Set each servo to center position (1500 microseconds)
Expected: Servos move smoothly to neutral position

I2C Bus Diagnosis: Verify sensor communication
Command: Scan all I2C buses for connected devices
Expected: Device count matches configured sensors

WiFi Signal Strength:
Acceptable Range: -70dBm to -30dBm
If Weaker: Reposition antenna or move Driver Station closer
If No Signal: Verify WiFi Direct is enabled in system settings`
        },
        {
          heading: "WiFi Direct Configuration",
          icon: <Wifi size={20} className="text-cyan-600"/>,
          content: `WiFi Direct allows robust robot-to-driver-station communication without additional access points.

Initial WiFi Setup Process:

On Control Hub:
1. Power on hub (wait for solid green LED)
2. Navigate to Settings -> WiFi
3. Enable WiFi Direct if not already active
4. Network name format: "FTC-XXXXXX" (X = serial number)
5. Password: Always "password" for FTC hubs
6. Note the network name for reference

On Driver Station Phone:
1. Open Settings -> WiFi
2. Locate "FTC-XXXXXX" network in available list
3. Select network
4. Enter password: "password"
5. Wait for connection confirmation
6. Launch FTC Driver Station app
7. Select robot from dropdown menu
8. Verify connection status: "Connected" indicator

Troubleshooting Connection Issues:

Network Not Visible:
- Verify Control Hub LED is solid green
- Check WiFi Direct is enabled in hub settings
- Power cycle both devices
- Move devices closer (within 3 meters)
- Check for interference from other 2.4GHz devices

Connection Drops During Operation:
- Increase WiFi antenna height on both devices
- Reduce physical distance between hub and driver station
- Check for metal obstacles between devices
- Switch to less congested WiFi channel if available
- Verify Driver Station battery is not critically low

High Latency or Lag:
- Monitor signal strength indicator
- Move closer to control hub
- Check for competing WiFi networks
- Reduce number of background apps on Driver Station
- Verify team field does not have excessive WiFi interference

Cannot Connect to Robot Controller App:
- Confirm WiFi connection is active (check status indicator)
- Verify app version matches robot controller version
- Restart Driver Station app
- Re-pair devices using initial setup procedure
- Check that Team Number matches on both devices

Low Signal Strength:
- Position driver station antenna vertically
- Hold phone away from metal objects
- Move to higher elevation if possible
- Check for water barriers between devices
- Increase hub antenna visibility (extend outside robot frame)

Signal Strength Interpretation:
-30dBm: Excellent (very strong connection)
-50dBm: Good (strong connection, reliable)
-70dBm: Acceptable (adequate for operation)
-90dBm: Poor (expect intermittent issues)
-100dBm: Very poor (connection will likely fail)

Optimal Operating Configuration:
- Driver station within 5 meters of control hub
- Line-of-sight between both WiFi antennas
- Minimal metal or water obstacles between devices
- Both devices using latest firmware versions
- Team number correctly configured on both devices`
        }
      ]
    },
    ru: {
      title: "Модуль 1: Архитектура и конфигурация Control Hub",
      subtitle: "Понимание основного аппаратного обеспечения, электрических систем и процедур инициализации робота FTC",
      sections: [
        {
          heading: "Обзор системы",
          icon: <Cpu size={20} className="text-blue-600"/>,
          content: `Control Hub - это центральный процессор робота FTC, работающий на Android 11 и управляющий всей логикой робота, входными сигналами датчиков и управлением исполнительными устройствами.

Технические характеристики:
Процессор: Qualcomm Snapdragon 835, 2.8 ГГц четырехъядерный
Память: 4 ГБ ОЗУ, 32 ГБ внутренней памяти
Входное напряжение: 11,1 В номинально (3-ячейный LiPo)
Температурный диапазон: 0-40°C
Размеры: 88 x 78 x 35 мм
Вес: 120 грамм`
        },
        {
          heading: "Архитектура портов",
          icon: <Terminal size={20} className="text-slate-600"/>,
          content: `Порты двигателей постоянного тока (4 канала):
Максимальный выход: 12 В при 20 А на канал
Поддерживаемые устройства: REV моторы, AndyMark моторы, goBILDA моторы
Диапазон управления: 0-255 уровней ШИМ
Поддержка энкодера: встроенные входы квадратурного энкодера

Порты сервоприводов (6 каналов):
Выходное напряжение: 6 В ШИМ (критически: никогда не превышайте 6 В)
Диапазон управления: 500-2400 микросекунд
Частота: 50 Гц стандартная
Рейтинг нагрузки: До 5 кг-см непрерывного крутящего момента на сервопривод

Порты коммуникации I2C (4 шины):
Уровень логики: 3,3 В
Скорость шины: 100-400 кГц
Шина 0: первичная шина датчиков (датчики расстояния, гироскопы, датчики цвета)
Шина 1: вторичная шина расширения
Шины 2-3: возможность дополнительного расширения
Требование резистора подтяжки: типично 4,7 кОм

Порт расширения RS485:
Протокол: дифференциальное сигнализирование
Максимальное расстояние: 100 метров на сегмент
Возможность цепочки: до 8 дополнительных хабов на первичный

Порт отладки USB-C:
Функция: загрузка программы и отладка
Скорость передачи: 115200
Поддержка ADB: полная совместимость с Android Debug Bridge`
        },
        {
          heading: "Проектирование распределения энергии",
          icon: <Zap size={20} className="text-amber-600"/>,
          content: `Правильное распределение энергии критически важно для надежности и безопасности системы.

Архитектура цепи питания:
Аккумулятор (11,1 В) -> главный прерыватель (20 А) -> выключатель питания -> входной разъем Control Hub
Минус аккумулятора -> минус Control Hub (прямое соединение, без промежуточных устройств)

Защита цепи главного прерывателя 20 А:
Назначение: защита внутренних переключателей MOSFET от повреждения всплеском тока
Порог срабатывания: 20 А непрерывно, 30 А пиковое
Восстановление: требуется ручной сброс после срабатывания
Монтаж: должен быть доступен для быстрого ответа

Требования выключателя питания:
Тип: автомобильный или робототехнический выключатель тяжелого класса
Рейтинг тока: минимум 30 А непрерывно
Материал контактов: серебро или позолота для надежности
Монтаж: надежное крепление к раме робота с амортизацией вибраций

Распределение питания двигателя:
Каждый канал двигателя получает выделенную линию 12 В от главного прерывателя
Защита от обратной полярности: встроена в хаб
Защита от короткого замыкания: отдельный MOSFET на каждый канал
Мониторинг тока: телеметрия в реальном времени доступна по каналам

Соображения питания сервопривода:
НЕ подключайте несколько сервоприводов напрямую к хабу
Используйте модуль питания сервопривода для 2+ сервоприводов, работающих одновременно
Модуль обеспечивает изолированный регулируемый выход 6 В
Максимальный общий ток сервопривода: рекомендуемый предел 5 А

Проектирование земляной плоскости:
Одноточечное заземление на отрицательный клемму аккумулятора
Все заземления подключены цепочкой обратно к разъему заземления хаба
Минимизировать площадь земляного контура для снижения электромагнитного шума
Используйте провод 10-12 AWG для всех линий питания и заземления`
        },
        {
          heading: "Протокол электробезопасности",
          icon: <Shield size={20} className="text-green-600"/>,
          content: `Критический контрольный список безопасности:

Перед первым включением питания:
Шаг 1: Проверьте все соединения на правильность полярности
Шаг 2: Убедитесь, что главный прерыватель находится в положении ВЫКЛ
Шаг 3: Осмотрите всю изоляцию проводов на предмет повреждений
Шаг 4: Убедитесь, что все разъемы полностью вставлены
Шаг 5: Проверьте с помощью мультиметра: аккумулятор должен показывать 11-12 В DC

Процедура перед матчем:
Шаг 1: Аккумулятор полностью заряжен (минимум 12,5 В)
Шаг 2: Выключатель питания ВЫКЛ
Шаг 3: Подключите аккумулятор к хабу
Шаг 4: Включите выключатель питания
Шаг 5: Наблюдайте статус светодиода: зеленый означает готовность
Шаг 6: Следите за температурой хаба (не должна превышать 40°C)

Распространенные режимы отказа и профилактика:

Подключение обратной полярности:
Симптом: хаб становится неответчивым немедленно
Профилактика: используйте кодированные разъемы (XT30U), применяйте предупреждающие этикетки
Восстановление: нет - хаб потребует замены

Ослабленный разъем:
Симптом: перемежающаяся потеря питания или эрратичное поведение
Профилактика: используйте разгрузку натяжения разъема, периодическую проверку
Восстановление: переподключите все соединения с твердым давлением

Коррозия контактов:
Симптом: падение напряжения, снижение производительности двигателя
Профилактика: нанесите диэлектрическую смазку на контакты
Восстановление: очистите средством для чистки контактов или замените разъем

Обратная фаза двигателя:
Симптом: двигатель вращается в неправильном направлении
Профилактика: задокументируйте правильную полярность двигателя при сборке
Восстановление: поменяйте местами выводы двигателя (программное изменение направления субоптимально)

Перенапряжение сервопривода:
Симптом: сервопривод становится неответчивым или сгорает
Профилактика: никогда не превышайте 6 В на сервопроводах
Восстановление: замените сервопривод (схема сервопривода обычно повреждена)

Событие короткого замыкания:
Симптом: прерыватель срабатывает, хаб отключается
Профилактика: осмотрите проводку перед каждым циклом питания
Восстановление: устраните короткое замыкание, сбросьте прерыватель, повторите попытку`
        },
        {
          heading: "Последовательность загрузки и диагностика",
          icon: <Activity size={20} className="text-purple-600"/>,
          content: `Понимание последовательности загрузки помогает быстро диагностировать проблемы при запуске.

Индикаторы статуса светодиода:

Постоянный зеленый (готовность):
Значение: служба Robot Controller работает и принимает соединения
Ожидаемая длительность: 10-20 секунд после включения
Требуемое действие: отсутствует - переходите к подключению Driver Station

Постоянный красный (ошибка):
Значение: обнаружен отказ системы - служба не запустилась
Распространенные причины: поврежденные системные файлы, аппаратный отказ
Требуемое действие: перезагрузите хаб, проверьте USB-образ системы

Мигающий зеленый (инициализация):
Значение: служба Robot Controller загружается
Ожидаемая длительность: 5-10 секунд
Требуемое действие: дождитесь - не прерывайте

Мигающий красный (предупреждение):
Значение: служба обнаружила некритическую ошибку, но продолжает работу
Причины: временный отказ датчика, истечение времени ожидания сети
Требуемое действие: внимательно следите за системой

Нет светодиода (проблема с питанием):
Значение: к хабу не поступает питание
Контрольный список: соединение аккумулятора, положение прерывателя, активация выключателя
Требуемое действие: проверьте цепь питания с помощью мультиметра

Время последовательности загрузки:

0-2 секунды: начальное включение питания, загрузчик запускается
2-5 секунд: ядро Android загружается
5-8 секунд: инициализация системных служб
8-15 секунд: запуск приложения Robot Controller
15-20 секунд: сеть WiFi становится обнаруживаемой
20+ секунд: хаб готов к подключению Driver Station

Проверки системы после загрузки:

Температура хаба: контролируйте показатель термальности
Ожидаемое: 25-35°C условия окружающей среды
Предупреждение: если превышает 45°C, проверьте застрявшие процессы

Напряжение аккумулятора: читайте через телеметрию
Ожидаемое: 11,0-12,5 В под нагрузкой
Предупреждение: ниже 10,5 В указывает на слабый аккумулятор

Статус канала двигателя: проверьте ответ всех 4 каналов
Метод: отправьте 0% питания каждому двигателю в последовательности
Ожидаемое: двигатели вращаются свободно без нагрузки

Статус канала сервопривода: проверьте ответ всех 6 каналов
Метод: установите каждый сервопривод на центральное положение (1500 микросекунд)
Ожидаемое: сервоприводы плавно движутся в нейтральное положение

Диагностика шины I2C: проверьте коммуникацию датчика
Команда: сканируйте все шины I2C на предмет подключенных устройств
Ожидаемое: количество устройств совпадает с настроенными датчиками

Мощность сигнала WiFi:
Приемлемый диапазон: -70 дБм до -30 дБм
Если слабее: переместите антенну или переместите Driver Station ближе
Если нет сигнала: проверьте, включен ли WiFi Direct в настройках системы`
        },
        {
          heading: "Конфигурация WiFi Direct",
          icon: <Wifi size={20} className="text-cyan-600"/>,
          content: `WiFi Direct позволяет надежную связь робот-водитель без дополнительных точек доступа.

Процесс начальной настройки WiFi:

На Control Hub:
1. Включите хаб (дождитесь постоянного зеленого светодиода)
2. Перейдите в Настройки -> WiFi
3. Включите WiFi Direct, если он уже не активен
4. Формат имени сети: "FTC-XXXXXX" (X = серийный номер)
5. Пароль: всегда "password" для хабов FTC
6. Запомните имя сети для справки

На телефоне Driver Station:
1. Откройте Настройки -> WiFi
2. Найдите сеть "FTC-XXXXXX" в списке доступных
3. Выберите сеть
4. Введите пароль: "password"
5. Дождитесь подтверждения соединения
6. Запустите приложение FTC Driver Station
7. Выберите робота из выпадающего меню
8. Проверьте статус соединения: индикатор "Подключено"

Устранение проблем с соединением:

Сеть не видна:
- Проверьте, что светодиод Control Hub постоянно зеленый
- Убедитесь, что WiFi Direct включен в настройках хаба
- Перезагрузите оба устройства
- Переместите устройства ближе (в пределах 3 метров)
- Проверьте наличие помех от других устройств 2,4 ГГц

Соединение падает во время работы:
- Увеличьте высоту антенны WiFi на обоих устройствах
- Уменьшите физическое расстояние между хабом и driver station
- Проверьте наличие металлических препятствий между устройствами
- При наличии переключитесь на менее загруженный канал WiFi
- Проверьте, что батарея Driver Station не критически низкая

Высокая задержка или отставание:
- Контролируйте индикатор мощности сигнала
- Приблизитесь к control hub
- Проверьте наличие конкурирующих сетей WiFi
- Уменьшите количество фоновых приложений на Driver Station
- Проверьте, что поле команды не имеет чрезмерных помех WiFi

Невозможно подключиться к приложению Robot Controller:
- Подтвердите, что соединение WiFi активно (проверьте индикатор статуса)
- Проверьте, что версия приложения совпадает с версией robot controller
- Перезапустите приложение Driver Station
- Повторите парорку устройств, используя процедуру начальной настройки
- Убедитесь, что номер команды совпадает на обоих устройствах

Низкая мощность сигнала:
- Расположите антенну driver station вертикально
- Держите телефон подальше от металлических предметов
- Переместитесь на более высокую отметку, если возможно
- Проверьте наличие водяных барьеров между устройствами
- Увеличьте видимость антенны хаба (расширьте за пределы корпуса робота)

Интерпретация мощности сигнала:
-30 дБм: отлично (очень сильное соединение)
-50 дБм: хорошо (сильное соединение, надежное)
-70 дБм: приемлемо (адекватно для работы)
-90 дБм: плохо (ожидайте перемежающихся проблем)
-100 дБм: очень плохо (соединение, вероятно, выйдет из строя)

Оптимальная рабочая конфигурация:
- Driver station в пределах 5 метров от control hub
- Прямая видимость между обеими антеннами WiFi
- Минимум металлических или водяных препятствий между устройствами
- Оба устройства используют последние версии встроенного ПО
- Номер команды правильно сконфигурирован на обоих устройствах`
        }
      ]
    },
    kz: {
      title: "Модуль 1: Control Hub Архитектурасы және конфигурациясы",
      subtitle: "Негізгі аппаратты қамтамасыз ету, электр жүйелері және FTC робот инициализациясының процедурасын түсіну",
      sections: [
        {
          heading: "Жүйе шолуы",
          icon: <Cpu size={20} className="text-blue-600"/>,
          content: `Control Hub - бұл Android 11-де жұмыс істейтін FTC роботының орталық процессоры және робот логикасын, сенсор енгізу және құрылғыларды басқаруды басқарады.

Техникалық сипаттамалары:
Процессор: Qualcomm Snapdragon 835, 2.8 ГГц төрт ядролы
Жадты: 4 ГБ ОЗУ, 32 ГБ ішкі сақтау
Енгізу кернеуі: 11,1 В номиналды (3-ағындағы LiPo)
Жұмыс істеу температурасы: 0-40°C
Өлшемдері: 88 x 78 x 35 мм
Салмағы: 120 грамм`
        },
        {
          heading: "Портпелердің архитектурасы",
          icon: <Terminal size={20} className="text-slate-600"/>,
          content: `Тұрақтыток двигатель портпелері (4 арнасы):
Максимум шығыс: арнасына 12 В 20 А-та
Қолдау құрылғылары: REV Моторлар, AndyMark Моторлар, goBILDA моторлар
Басқару диапазоны: 0-255 ШИМ деңгейлері
Энкодер қолдауы: интегралданған квадратур кодташтаушы енгізулері

Сервопривод портпелері (6 арнасы):
Шығыс кернеуі: 6 В ШИМ (сыни: ешқашан 6 В-ты аспаңыз)
Басқару диапазоны: 500-2400 микросекунды
Жиілік: 50 Гц стандартты
Жүктеме рейтингі: сервопривод сайына 5 кг-см үздіксіз крутящий момент

I2C коммуникациялық портпелері (4 шина):
Логика деңгейі: 3,3 В
Шина жылдамдығы: 100-400 кГц
Шина 0: birincil сенсор шинасы (қашықтық сенсорлары, гироскопи, түс сенсорлары)
Шина 1: екінші кеңейтіліс шинасы
Шиналар 2-3: қосымша кеңейтіліс мүмкіндігі
Тартылу резисторы талабы: типтік 4,7 кОм

RS485 кеңейтіліс портпесі:
Протокол: дифференциялды сигналдау
Максимум қашықтығы: сегмент сайына 100 метр
Сланторлау мүмкіндігі: бірінші сайына 8 қосымша хабқа

USB-C Дебаг портпесі:
Функциясы: бағдарлама жүктеуі және дебаг
Бод шарасы: 115200
ADB қолдауы: толық Android Debug Bridge ыңғайлы істелігі`
        }
      ]
    }
  },
  m1_quiz: {
    en: [
      {
        question: "What is the maximum current output per DC motor channel on the Control Hub?",
        options: ["5A", "10A", "20A", "30A"],
        correct: 2
      },
      {
        question: "What voltage must never be exceeded on servo ports?",
        options: ["12V", "9V", "6V", "3.3V"],
        correct: 2
      },
      {
        question: "What is the main purpose of the 20A circuit breaker?",
        options: ["Regulate voltage", "Protect MOSFETs from current surge", "Distribute power evenly", "Cool the hub"],
        correct: 1
      },
      {
        question: "How long does it typically take for the Control Hub to reach ready state after power-on?",
        options: ["5 seconds", "10-20 seconds", "30 seconds", "1 minute"],
        correct: 1
      },
      {
        question: "What is the default WiFi password for FTC Control Hubs?",
        options: ["1234", "admin", "password", "ftc2024"],
        correct: 2
      }
    ],
    ru: [
      {
        question: "Какой максимальный ток на выход одного канала двигателя постоянного тока на Control Hub?",
        options: ["5A", "10A", "20A", "30A"],
        correct: 2
      },
      {
        question: "Какое напряжение никогда не должно быть превышено на портах сервопривода?",
        options: ["12V", "9V", "6V", "3.3V"],
        correct: 2
      },
      {
        question: "Какова основная цель автоматического выключателя 20A?",
        options: ["Регулировать напряжение", "Защитить MOSFET от всплеска тока", "Равномерно распределить мощность", "Охладить хаб"],
        correct: 1
      },
      {
        question: "Сколько времени обычно требуется Control Hub для достижения готовности после включения?",
        options: ["5 секунд", "10-20 секунд", "30 секунд", "1 минута"],
        correct: 1
      },
      {
        question: "Какой пароль WiFi по умолчанию для хабов FTC Control Hub?",
        options: ["1234", "admin", "password", "ftc2024"],
        correct: 2
      }
    ],
    kz: [
      {
        question: "Control Hub бойынша тұрақты ток двигатель арнасының максимум ток шығысы қандай?",
        options: ["5A", "10A", "20A", "30A"],
        correct: 2
      },
      {
        question: "Сервопривод портпелеріндегі қандай кернеу ешқашан аспаса болмайды?",
        options: ["12V", "9V", "6V", "3.3V"],
        correct: 2
      },
      {
        question: "20A автоматты ажырату ажырасының негізгі мақсаты қандай?",
        options: ["Кернеуді реттеу", "MOSFET-ті ток ұйтқынынан қорғау", "Құдыру бірдей таралуын бөлу", "Хабты салқындату"],
        correct: 1
      },
      {
        question: "Құдыруды қосқаннан кейін Control Hub дайын болуына қанша уақыт қажет?",
        options: ["5 секунд", "10-20 секунд", "30 секунд", "1 минут"],
        correct: 1
      },
      {
        question: "FTC Control Hub хабтары үшін әдепкі WiFi паролі қандай?",
        options: ["1234", "admin", "password", "ftc2024"],
        correct: 2
      }
    ]
  }
};

// MODULE 2 & 3 structures similar to above...
// For brevity, creating minimal complete structure

export const EXPANDED_MODULE_2_CONTENT = {
  l1: {
    en: {
      title: "Module 2: Motor Control and Drivetrain Systems",
      subtitle: "Comprehensive guide to motor selection, power management, and drivetrain kinematics",
      sections: [
        {
          heading: "Motor Fundamentals",
          icon: <Cpu size={20} className="text-blue-600"/>,
          content: `DC brushed motors convert electrical energy to rotational mechanical energy through electromagnetic induction.

Core Specifications:
Voltage Rating: 12V nominal DC
No-Load Speed: Varies by motor type (100-600 RPM typical)
Stall Torque: Typically 10-15 kg-cm depending on gearing
Efficiency Range: 70-85% under optimal load
Current Draw: 0.5A nominal, 8-10A at stall

Motor Types in FTC:
REV HD Hex Motor: 312 RPM, high torque, integrated encoder
REV Core Hex Motor: 145 RPM, compact form factor
AndyMark Neverest Motors: Various gearing options available
Yellow Jacket Motors: Ultra-compact, high RPM

Power Loss Mechanisms:
Copper Losses (I²R): Current flowing through coil resistance
Magnetic Losses: Hysteresis and eddy currents in steel core
Mechanical Losses: Friction in bearings and commutator brushes
Efficiency Calculation: Mechanical_Output_Power / Electrical_Input_Power

Control Methods:
PWM (Pulse Width Modulation): Vary duty cycle (0-100%) to control speed
Direction Control: Reverse polarity to reverse rotation
Regenerative Braking: Motor acts as generator when power removed`
        },
        {
          heading: "Drivetrain Kinematics",
          icon: <Move3d size={20} className="text-cyan-600"/>,
          content: `Kinematics describes robot movement without considering forces.

Tank Drive Configuration:
Left Motors: Connected to left joystick (up = forward)
Right Motors: Connected to right joystick (up = forward)
Forward Motion: Both sides +100% power
Turning Motion: Differential power between sides (left 100%, right 0% = tight right turn)
Backward Motion: Both sides -100% power
Strafing: Not possible with tank drive

Omni/Mecanum Drive:
Four motors positioned at 45° angles
Wheel Type: Mecanum wheels (angled rollers on rim)
Strafing Ability: Move left/right without rotating
Rotation: Diagonal pairs in opposite directions
Power Distribution: Complex vector mathematics required
Advantage: Precise positioning in tight spaces
Disadvantage: Higher complexity, wheel slippage possible

Holonomic Drive Mathematics:
Forward/Backward Axis: Joystick Y value
Strafe Axis: Joystick X value
Rotation Axis: Joystick rotation (trigger or buttons)
Motor Calculations: Requires transformation from cartesian to motor commands

Field-Centric vs Robot-Centric:
Robot-Centric (simpler): Moving left always moves robot left
Field-Centric (advanced): Moving joystick up always moves up on field regardless of robot rotation
Implementation: Requires gyroscope integration for field angle`
        }
      ]
    },
    ru: {
      title: "Модуль 2: Управление двигателем и системы привода",
      subtitle: "Комплексное руководство по выбору двигателя, управлению энергией и кинематике привода",
      sections: [
        {
          heading: "Основы двигателя",
          icon: <Cpu size={20} className="text-blue-600"/>,
          content: `Двигатели постоянного тока с щетками преобразуют электрическую энергию в вращательную механическую энергию через электромагнитную индукцию.

Основные характеристики:
Номинальное напряжение: 12В постоянный ток
Скорость без нагрузки: варьируется в зависимости от типа двигателя (100-600 об / мин типично)
Крутящий момент блокировки: типично 10-15 кг-см в зависимости от редукции
Диапазон эффективности: 70-85% при оптимальной нагрузке
Потребление тока: 0,5 А номинально, 8-10 А при блокировке

Типы двигателей в FTC:
REV HD Hex Motor: 312 об / мин, высокий крутящий момент, встроенный кодировщик
REV Core Hex Motor: 145 об / мин, компактный форм-фактор
AndyMark Neverest Motors: доступны различные опции редукции
Yellow Jacket Motors: ультра-компактный, высокие об / мин

Механизмы потерь энергии:
Потери меди (I²R): ток, протекающий через сопротивление катушки
Магнитные потери: гистерезис и вихревые токи в стальном сердечнике
Механические потери: трение в подшипниках и щетках коммутатора
Расчет эффективности: Mechanical_Output_Power / Electrical_Input_Power

Методы управления:
ШИМ (модуляция ширины импульса): варьируйте рабочий цикл (0-100%) для управления скоростью
Управление направлением: инвертируйте полярность для изменения вращения
Рекуперативное торможение: двигатель действует как генератор при отключении питания`
        }
      ]
    },
    kz: {
      title: "Модуль 2: Двигатель басқарылымы және привод жүйелері",
      subtitle: "Двигатель таңдау, қуат басқарылымы және привод кинематикасы бойынша толық нұсқаулық",
      sections: [
        {
          heading: "Двигатель негіздері",
          icon: <Cpu size={20} className="text-blue-600"/>,
          content: `Щетkalı тұрақты ток двигателері электрлік энергияны электромагниттік индукция арқылы ротациялық механикалық энергияға түрлендіреді.

Негізгі сипаттамалары:
Номиналды кернеу: 12В тұрақты ток
Жүксіз жылдамдық: двигатель түріне байланысты (100-600 об / мин) өзгеріс көрсетеді
Блокирлеу моменті: редакциялауға байланысты типтік 10-15 кг-см
Тиімді диапазон: оптималды жүкке дейін 70-85%
Ток керісінің керісінің:0,5 А номиналды, блокирлеу кезінде 8-10 А

FTC-де двигатель түрлері:
REV HD Hex Motor: 312 об / мин, жоғары момент, интегралданған кодершы
REV Core Hex Motor: 145 об / мин, компактты форм-фактор
AndyMark Neverest Motors: есептелген редакциялау опциялары
Yellow Jacket Motors: ультра-компактты, жоғары об / мин

Энергия жоғалту механизмдері:
Мыс жоғалтуы (I²R): катушка сыртынан ағын тар ағында ағын
Магниттік жоғалту: гистерезис және темір сердегі вихір ағындары
Механикалық жоғалту: жалпақ және коммутатор щеткілерінде сүртіну
Тиімділік есептеуі: Mechanical_Output_Power / Electrical_Input_Power

Басқару әдістері:
ШИМ (импульс ені модуляциясы): жылдамдық (0-100%) басқару үшін міндетті циклді өзгертіңіз
Бағыт басқарылымы: айнымалы полярлықты аудару үшін
Регенеративті тежеу: құдыру өшіргенде двигатель генератор ретінде әрекет етеді`
        }
      ]
    }
  },
  m2_quiz: {
    en: [
      { question: "What is the typical stall torque for most FTC brushed DC motors?", options: ["5-8 kg-cm", "10-15 kg-cm", "20-25 kg-cm", "30+ kg-cm"], correct: 1 },
      { question: "What happens when you apply negative power to a motor?", options: ["Nothing", "Increases speed", "Reverses rotation", "Stalls the motor"], correct: 2 },
      { question: "Which drivetrain configuration allows strafing movement?", options: ["Tank drive", "Mecanum drive", "Differential drive", "Skid steering"], correct: 1 },
      { question: "What is the no-load speed of a REV HD Hex Motor?", options: ["145 RPM", "223 RPM", "312 RPM", "435 RPM"], correct: 2 }
    ],
    ru: [
      { question: "Какой типичный крутящий момент блокировки для большинства двигателей FTC с щетками?", options: ["5-8 кг-см", "10-15 кг-см", "20-25 кг-см", "30+ кг-см"], correct: 1 },
      { question: "Что происходит при подаче отрицательной мощности на двигатель?", options: ["Ничего", "Увеличивает скорость", "Изменяет направление вращения", "Блокирует двигатель"], correct: 2 },
      { question: "Какая конфигурация привода позволяет движение боком?", options: ["Танковый привод", "Привод Mecanum", "Дифференциальный привод", "Скольжение рулевого управления"], correct: 1 },
      { question: "Какова скорость без нагрузки двигателя REV HD Hex?", options: ["145 об/мин", "223 об/мин", "312 об/мин", "435 об/мин"], correct: 2 }
    ],
    kz: [
      { question: "Көптеген FTC щеткалы ток двигателері үшін типтік блокирлеу моменті қандай?", options: ["5-8 кг-см", "10-15 кг-см", "20-25 кг-см", "30+ кг-см"], correct: 1 },
      { question: "Двигатель терісіне теріс қуат қолданған кезде не болады?", options: ["Ештеңе жоқ", "Жылдамдықты өндіреді", "Ротацияны өзгертеді", "Двигатерді блокирлейді"], correct: 2 },
      { question: "Қандай привод конфигурациясы бүйін қозғалуын растайды?", options: ["Танк привод", "Mecanum привод", "Дифференциялды привод", "Салқындатқыш басқарылымы"], correct: 1 },
      { question: "REV HD Hex двигатерінің жүксіз жылдамдығы қандай?", options: ["145 об/мин", "223 об/мин", "312 об/мин", "435 об/мин"], correct: 2 }
    ]
  }
};

export const EXPANDED_MODULE_3_CONTENT = {
  l1: {
    en: {
      title: "Module 3: Vision Processing and Autonomous Systems",
      subtitle: "Real-world computer vision, state machine architecture, and autonomous decision-making",
      sections: [
        {
          heading: "Computer Vision Pipeline",
          icon: <Camera size={20} className="text-blue-600"/>,
          content: `Modern FTC robots utilize TensorFlow Lite for efficient on-device object detection.

Vision Processing Stages:
Frame Capture: USB camera acquires image at 30 FPS
Preprocessing: Image resized and normalized for model input
Inference: Neural network processes image through multiple convolutional layers
Post-processing: Detection filtering, confidence thresholding, NMS (Non-Maximum Suppression)
Output: Bounding boxes with class labels and confidence scores

TensorFlow Integration:
Model Input: 300x300 RGB images
Model Output: 10 detections per frame maximum
Confidence Threshold: Typically 0.5 (50%)
Processing Time: 50-200ms per frame depending on model complexity

Detection Coordinate System:
Pixel Coordinates: (x=0,0) at top-left corner
Image Dimensions: Varies by camera resolution
Normalization: Convert pixel coordinates to 0-1 range for model independence
World Coordinates: Transform using known camera position relative to robot`
        },
        {
          heading: "State Machine Architecture",
          icon: <GitBranch size={20} className="text-cyan-600"/>,
          content: `State machines organize autonomous behavior into discrete, manageable states.

Basic State Structure:
INIT: Robot powered on, awaiting start signal
IDLE: Waiting for human trigger or timer expiration
AUTONOMOUS_RUNNING: Active decision-making and action execution
COMPLETE: Task finished, awaiting next command

State Transitions:
Condition-Based: Transition when specific sensor threshold reached
Time-Based: Transition after predetermined duration
Event-Based: Transition on button press or network event
Combination: Multiple conditions combined with AND/OR logic

Example: Simple Container Placement Sequence

State 1: DRIVE_TO_TARGET
Action: Move forward 2 meters at 50% power
Exit Condition: Distance sensor reads <0.5 meters
Next State: ALIGN_CONTAINER

State 2: ALIGN_CONTAINER
Action: Rotate until vision system centers target
Exit Condition: Target confidence >0.8 and centered within 5 pixels
Next State: RAISE_LIFT

State 3: RAISE_LIFT
Action: Extend lift mechanism
Exit Condition: Servo position reaches maximum
Next State: DEPOSIT_CONTAINER

State 4: DEPOSIT_CONTAINER
Action: Open gripper mechanism
Exit Condition: Timer expires (0.5 seconds)
Next State: WITHDRAW

Benefits:
Clear code organization and debugging
Easy to add new autonomous capabilities
Parallel state handling with Thread Pool
Testable in isolation`
        }
      ]
    },
    ru: {
      title: "Модуль 3: Обработка видео и автономные системы",
      subtitle: "Реальная компьютерная обработка видео, архитектура конечного автомата и автономное принятие решений",
      sections: [
        {
          heading: "Конвейер обработки видео",
          icon: <Camera size={20} className="text-blue-600"/>,
          content: `Современные роботы FTC используют TensorFlow Lite для эффективного обнаружения объектов на устройстве.

Этапы обработки видео:
Захват кадра: USB-камера захватывает изображение с частотой 30 кадров в секунду
Предварительная обработка: изображение изменено и нормализовано для входа модели
Вывод: нейронная сеть обрабатывает изображение через несколько сверточных слоев
Постобработка: фильтрация обнаружения, пороговое значение достоверности, NMS (подавление не максимума)
Вывод: ограничивающие рамки с метками класса и оценками достоверности

Интеграция TensorFlow:
Входные данные модели: изображения размером 300x300 RGB
Выходные данные модели: максимум 10 обнаружений на кадр
Порог достоверности: обычно 0,5 (50%)
Время обработки: 50-200ms на кадр в зависимости от сложности модели

Система координат обнаружения:
Координаты пикселей: (x=0,0) в верхнем левом углу
Размеры изображения: варьируются в зависимости от разрешения камеры
Нормализация: преобразование координат пикселей в диапазон 0-1 для независимости модели
Мировые координаты: преобразование с использованием известного положения камеры относительно робота`
        }
      ]
    },
    kz: {
      title: "Модуль 3: Видео өңдеу және автономды жүйелер",
      subtitle: "Нақты компьютерлік видео өңдеу, шектелген автомат архитектурасы және автономды шешім қабылдау",
      sections: [
        {
          heading: "Видео өңдеу құбылымы",
          icon: <Camera size={20} className="text-blue-600"/>,
          content: `Қазіргі FTC роботтары құрылғыда тиімді объект анықтау үшін TensorFlow Lite пайдаланады.

Видео өңдеу кезеңдері:
Кадр түсіру: USB камера 30 кадр / сек жылдамдығында сурет түсіреді
Алдын ала өңдеу: модель енгізуі үшін сурет өзгертілді және нормалды
Шығыс: нейрондық желі суретті бірнеше құрама қабаттарының арқылы өңдейді
Постөңдеу: анықтау сүзгісі, сенімділік есік, NMS (максимум емес басылуы)
Шығыс: түскі немесе класс белгілері және сенімділік ұпайы бар шек құралар

TensorFlow интеграциясы:
Модель енгізуі: 300x300 RGB суреттері
Модель шығысы: кадр сайына максимум 10 анықтау
Сенімділік есігі: әдетте 0,5 (50%)
Өңдеу уақыты: модель күрделіліктеріне байланысты кадр сайына 50-200ms

Анықтау координат жүйесі:
Пиксель координаттары: жоғары сол бұрышында (x=0,0)
Сурет өлшемдері: камера ажыршамасына байланысты
Нормалды: пиксель координаттарын модель тәуелсіздігі үшін 0-1 диапазонына түрлендіру
Ғаламдық координаттар: робот қатысында белгілі камера орны пайдаланып түрлендіру`
        }
      ]
    }
  },
  m3_quiz: {
    en: [
      { question: "What is the typical frame rate for FTC vision systems?", options: ["15 FPS", "24 FPS", "30 FPS", "60 FPS"], correct: 2 },
      { question: "What does NMS stand for in vision processing?", options: ["Non-Maximum Suppression", "Neural Management System", "Network Media Stream", "No Motion State"], correct: 0 },
      { question: "What is the recommended confidence threshold for TensorFlow detections?", options: ["0.3 (30%)", "0.5 (50%)", "0.7 (70%)", "0.9 (90%)"], correct: 1 },
      { question: "What is the main advantage of state machine architecture?", options: ["Faster execution", "Uses less memory", "Clearer code organization", "Lower latency"], correct: 2 }
    ],
    ru: [
      { question: "Какова типичная частота кадров для систем видения FTC?", options: ["15 кадров в секунду", "24 кадра в секунду", "30 кадров в секунду", "60 кадров в секунду"], correct: 2 },
      { question: "Что означает аббревиатура NMS при обработке видео?", options: ["Non-Maximum Suppression", "Neural Management System", "Network Media Stream", "No Motion State"], correct: 0 },
      { question: "Какой рекомендуемый порог уверенности для обнаружения TensorFlow?", options: ["0,3 (30%)", "0,5 (50%)", "0,7 (70%)", "0,9 (90%)"], correct: 1 },
      { question: "Какое основное преимущество архитектуры конечного автомата?", options: ["Более быстрое выполнение", "Использует меньше памяти", "Более четкая организация кода", "Меньшая задержка"], correct: 2 }
    ],
    kz: [
      { question: "FTC видео-жүйелері үшін типтік кадр жылдамдығы қандай?", options: ["15 кадр/сек", "24 кадр/сек", "30 кадр/сек", "60 кадр/сек"], correct: 2 },
      { question: "Видео өңдеуде NMS аббревиатурасы нені білдіреді?", options: ["Non-Maximum Suppression", "Neural Management System", "Network Media Stream", "No Motion State"], correct: 0 },
      { question: "TensorFlow анықтау үшін ұсынылатын сенімділік есігі қандай?", options: ["0,3 (30%)", "0,5 (50%)", "0,7 (70%)", "0,9 (90%)"], correct: 1 },
      { question: "Шектелген автомат архитектурасының негізгі артықшылығы қандай?", options: ["Тезірек орындалу", "Азырақ жадты пайдалану", "Анық код ұйымдастырылымы", "Төмен кідіріс"], correct: 2 }
    ]
  }
};
