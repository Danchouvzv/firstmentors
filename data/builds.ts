// Build components data for Vault
import { Language } from '../types';

export interface BuildComponent {
  id: string;
  name: Record<Language, string>;
  category: 'drivetrain' | 'arm' | 'mechanism';
  type: Record<Language, string>;
  components: Record<Language, string[]>;
  assemblyNotes: Record<Language, string>;
}

export const buildComponents: BuildComponent[] = [
  {
    id: 'mecanum',
    name: { 
      en: 'Mecanum Drivetrain', 
      ru: 'Привод Mecanum', 
      kz: 'Mecanum орағы' 
    },
    category: 'drivetrain',
    type: { 
      en: 'Omnidirectional 4-wheel drive', 
      ru: 'Всенаправленный полный привод', 
      kz: 'Барлық бағытты төрт дөңгелектік' 
    },
    components: {
      en: [
        '4x Mecanum Wheels (99mm)',
        '4x REV Core Hex Motors with 30:1 gearbox',
        '2x 60mm aluminum extrusion (length)',
        '2x 60mm aluminum extrusion (width)',
        'Motor mounts and wheel adapters',
        'M3 and M4 fasteners'
      ],
      ru: [
        '4x колеса Mecanum (99мм)',
        '4x мотора REV Core Hex с редуктором 30:1',
        '2x 60мм алюминиевого профиля (длина)',
        '2x 60мм алюминиевого профиля (ширина)',
        'Кронштейны двигателя и адаптеры колес',
        'Крепежи M3 и M4'
      ],
      kz: [
        '4x Mecanum дөңгелегі (99мм)',
        '4x REV Core Hex двигателі 30:1 редуктормен',
        '2x 60мм алюминий профилі (ұзындығы)',
        '2x 60мм алюминий профилі (ені)',
        'Двигатель тіліктері және дөңгелек адаптерлері',
        'M3 және M4 болттары'
      ]
    },
    assemblyNotes: {
      en: 'Mount wheels with correct roller orientation. Mecanum wheels require specific roller alignment for proper omni movement. Orient each motor correctly for field-centric control.',
      ru: 'Установите колеса с правильной ориентацией роликов. Колеса Mecanum требуют специфической ориентации роликов. Ориентируйте каждый мотор правильно.',
      kz: 'Дөңгелектерді рульке орындығы бойынша орнатыңыз. Mecanum дөңгелегі өмні-ортасынан қозғалуы үшін арнайы рульке орындығын талап етеді.'
    }
  },
  {
    id: 'linear-slide',
    name: { 
      en: 'Linear Slide Mechanism', 
      ru: 'Механизм линейного скольжения', 
      kz: 'Сызықтық сырғыту механизмі' 
    },
    category: 'mechanism',
    type: { 
      en: 'Vertical extension system', 
      ru: 'Система вертикального расширения', 
      kz: 'Тік кеңеюі жүйесі' 
    },
    components: {
      en: [
        '4x Linear Slides (15mm)',
        '2x REV Core Hex Motors with 60:1 gearbox',
        'Lead screw and nut assembly',
        'Linear bearings and rails',
        'Aluminum slide carriers',
        'M2.5 and M3 fasteners'
      ],
      ru: [
        '4x Линейные слайды (15мм)',
        '2x мотора REV Core Hex с редуктором 60:1',
        'Ходовой винт и гайка',
        'Линейные подшипники и рельсы',
        'Алюминиевые каретки слайдов',
        'Крепежи M2.5 и M3'
      ],
      kz: [
        '4x Сызықтық слайдтар (15мм)',
        '2x REV Core Hex двигателі 60:1 редуктормен',
        'Ход винты және гайкасы',
        'Сызықтық подшипниктері және рельстері',
        'Алюминий слайд ташымалары',
        'M2.5 және M3 болттары'
      ]
    },
    assemblyNotes: {
      en: 'Ensure proper alignment of lead screws. Keep slides well-lubricated. Test range of motion before attaching end effector.',
      ru: 'Убедитесь в правильной ориентации ходовых винтов. Держите слайды хорошо смазанными. Проверьте диапазон движения перед креплением захватного устройства.',
      kz: 'Ход винттарының дұрыс теңселгеніне көз жеткізіңіз. Слайдтарды жақсы майландырыңыз. Соңғы эффекторды орнатпас бұрын қозғалыс диапазонын тексеріңіз.'
    }
  },
  {
    id: 'claw-mechanism',
    name: { 
      en: 'Intake Claw', 
      ru: 'Механизм захвата', 
      kz: 'Қоршeau механизмі' 
    },
    category: 'mechanism',
    type: { 
      en: 'Servo-driven intake', 
      ru: 'Сервопривод для захвата', 
      kz: 'Серво орағы захвачу' 
    },
    components: {
      en: [
        '2x REV Standard Servo',
        'Polyurethane intake pads',
        '3D-printed claw fingers (optional)',
        'Aluminum servo mounts',
        'M2 fasteners and servo horns'
      ],
      ru: [
        '2x стандартные серво REV',
        'Полиуретановые прокладки захвата',
        '3D-печатные пальцы захвата (опционально)',
        'Алюминиевые сервокронштейны',
        'Крепежи M2 и рога сервоприводов'
      ],
      kz: [
        '2x стандартты REV серво',
        'Полиуретан қоршау бөлшектері',
        '3D-басталатын захват саусақтары (опционалды)',
        'Алюминий серво тіліктері',
        'M2 болттары және серво мүйістері'
      ]
    },
    assemblyNotes: {
      en: 'Mount servos parallel to avoid binding. Use polyurethane pads for better grip. Calibrate servo center positions for smooth operation.',
      ru: 'Установите сервоприводы параллельно, чтобы избежать заклинивания. Используйте полиуретановые прокладки для лучшего захвата. Откалибруйте центральные положения сервоприводов.',
      kz: 'Серволарды параллель орнатыңыз байланыстығын болдырмау үшін. Жақсы қыру үшін полиуретан бөлшектерін пайдаланыңыз. Серво орталық орнын калибрлеңіз.'
    }
  }
];
