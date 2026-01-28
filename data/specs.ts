// Engineering specifications for Vault component
import { Language } from '../types';

export interface EngineeringSpec {
  id: string;
  title: Record<Language, string>;
  category: 'motors' | 'sensors' | 'power';
  specs: Record<Language, Record<string, string>>;
}

export const engineeringSpecs: EngineeringSpec[] = [
  {
    id: 'motor-specs',
    title: { 
      en: 'Standard Motor Specs', 
      ru: 'Спецификации стандартного двигателя', 
      kz: 'Стандартты двигатель спецификациялары' 
    },
    category: 'motors',
    specs: {
      en: {
        'Model': 'REV Robotics Core Hex Motor',
        'Voltage': '12V DC',
        'Max Power': '5.2W',
        'Max Torque': '0.3 Nm',
        'No-Load Speed': '6000 RPM',
        'Gearbox Options': '30:1, 60:1, 120:1, Bare'
      },
      ru: {
        'Модель': 'REV Robotics Core Hex Motor',
        'Напряжение': '12В постоянного тока',
        'Макс. мощность': '5,2 Вт',
        'Макс. крутящий момент': '0,3 Нм',
        'Скорость без нагрузки': '6000 об/мин',
        'Опции редуктора': '30:1, 60:1, 120:1, Bare'
      },
      kz: {
        'Модель': 'REV Robotics Core Hex Motor',
        'Кернеу': '12В ТҚ',
        'Макс. қуат': '5,2 Вт',
        'Макс. момент': '0,3 Нм',
        'Жүкісіз жылдамдық': '6000 об/мин',
        'Редуктор опциялары': '30:1, 60:1, 120:1, Bare'
      }
    }
  },
  {
    id: 'servo-specs',
    title: { 
      en: 'Standard Servo Specs', 
      ru: 'Спецификации стандартного сервопривода', 
      kz: 'Стандартты серво спецификациялары' 
    },
    category: 'motors',
    specs: {
      en: {
        'Model': 'REV Standard Servo',
        'Voltage': '5V - 6V',
        'Torque': '4.2 kg-cm',
        'Speed': '0.18 sec/60°',
        'Weight': '42g',
        'Connector': 'JSTCompatible'
      },
      ru: {
        'Модель': 'REV Standard Servo',
        'Напряжение': '5-6 В',
        'Крутящий момент': '4,2 кг-см',
        'Скорость': '0,18 сек/60°',
        'Вес': '42г',
        'Разъем': 'JST совместимый'
      },
      kz: {
        'Модель': 'REV Standard Servo',
        'Кернеу': '5-6 В',
        'Момент': '4,2 кг-см',
        'Жылдамдық': '0,18 сек/60°',
        'Салмасы': '42г',
        'Қосылғышы': 'JST сәйкес'
      }
    }
  }
];
