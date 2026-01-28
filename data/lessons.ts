// Data export for Vault component lessons
import { Language } from '../types';

export type LessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LessonSection {
  heading: Record<Language, string>;
  content: Record<Language, string>;
  code?: string;
}

export interface LessonQuiz {
  id: string;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

export interface Lesson {
  id: string;
  title: Record<Language, string>;
  category: 'motor' | 'servo' | 'pid' | 'drivetrain' | 'autonomous';
  level?: LessonLevel;
  estimatedMinutes?: number;
  tags?: string[];
  sections: LessonSection[];
  quiz?: LessonQuiz[];
}

export const lessons: Lesson[] = [
  {
    id: 'motor-control-1',
    title: { 
      en: 'Basic Motor Control (FTC Java)', 
      ru: 'Базовое управление моторами (FTC Java)', 
      kz: 'Негізгі мотор басқарылымы (FTC Java)' 
    },
    category: 'motor',
    level: 'Beginner',
    estimatedMinutes: 45,
    tags: ['hardwareMap', 'DcMotor', 'TeleOp', 'Tank', 'Arcade'],
    sections: [
      {
        heading: { 
          en: 'Goal + Safety (read this first)', 
          ru: 'Цель + безопасность (прочитай первым)', 
          kz: 'Мақсат + қауіпсіздік' 
        },
        content: { 
          en: `In this lesson you will:
• Map DC motors from the Robot Configuration (hardwareMap)
• Set motor direction + braking behavior
• Apply safe power rules (wheels off the ground for first tests)
• Drive a robot using gamepad sticks (tank + arcade)

SAFETY RULES (non-negotiable):
1) First test: put robot on a stand (wheels not touching the floor)
2) Never plug/unplug motors while robot power is ON
3) If motor gets hot or smells: STOP, power OFF, check wiring
4) Use a real battery (not USB power). Low voltage = weird bugs

Prerequisites:
• Robot Configuration has motor names: leftDrive, rightDrive
• Driver Station + Controller App are working
• You can connect a gamepad`,
          ru: `В этом уроке ты научишься:
• Подключать моторы через Robot Configuration (hardwareMap)
• Задавать направление вращения и режим торможения
• Безопасно тестировать (колёса в воздухе на первом запуске)
• Управлять роботом с геймпада (tank + arcade)

ПРАВИЛА БЕЗОПАСНОСТИ (неумолимо):
1) Первый тест делай на подставке (колёса не касаются пола)
2) Никогда не втыкай/вытаскивай моторы при включённом питании
3) Если мотор греется/пахнет: СТОП, питание OFF, проверяй проводку
4) Используй батарею робота (USB питание не подходит)

Перед стартом:
• В Robot Configuration есть имена: leftDrive, rightDrive
• Driver Station работает, геймпад подключен`,
          kz: `Осы сабақта сіз үйренесіз:
• Robot Configuration-дан моторларды қосу (hardwareMap)
• Мотор бағытын және тежеу мінез-құлығын орнату
• Қауіпсіз сынау (дөңгелектер ұшпа-ұшқын салынған кезде)
• Геймпаддан робот басқару (tank + arcade)

ҚАУІПСІЗДІК ЕРЕЖЕЛЕРІ:
1) Бірінші сынау: робот тұндыра жағуға (дөңгелектер үстелден көтерілген)
2) Питаны қосарда/ажыратқанда моторларға қол тиме
3) Мотор қызса/иістесе: СТОП, питание АҚ, сымдарды тексер
4) Батареяны пайдал (USB емес)`
        }
      },

      {
        heading: { 
          en: 'Core Concepts (hardwareMap, power, direction, modes)', 
          ru: 'База (hardwareMap, power, direction, режимы)', 
          kz: 'Негіз (hardwareMap, power, direction, режимдер)' 
        },
        content: { 
          en: `KEY IDEA: code controls hardware by NAME.
If your config says the motor is called "leftDrive", your code must use exactly "leftDrive".

Important motor concepts:
• Power: -1.0 .. +1.0
  +1.0 = full forward, -1.0 = full reverse, 0 = stop
• Direction:
  Motors mounted on opposite sides usually need one side reversed
• ZeroPowerBehavior:
  BRAKE = stops quickly, FLOAT = coasts
• RunMode:
  RUN_WITHOUT_ENCODER = simplest (manual control)
  RUN_USING_ENCODER = stable speed control (later)
  STOP_AND_RESET_ENCODER = zero encoder count (encoder lessons)

Recommended default for beginner TeleOp:
• RUN_WITHOUT_ENCODER
• ZeroPowerBehavior.BRAKE`,
          ru: `Главная идея: код управляет железом по ИМЕНИ.
Если в конфиге мотор называется "leftDrive", то в коде имя должно быть ТАКИМ ЖЕ.

Основы моторов:
• Power: -1.0 .. +1.0
  +1.0 = полный вперёд, -1.0 = полный назад, 0 = стоп
• Direction:
  Обычно один борт надо развернуть (REVERSE), иначе робот будет крутиться
• ZeroPowerBehavior:
  BRAKE = резкая остановка, FLOAT = катится по инерции
• RunMode:
  RUN_WITHOUT_ENCODER = самый простой режим (ручное управление)
  RUN_USING_ENCODER = стабилизация скорости (позже)
  STOP_AND_RESET_ENCODER = сброс энкодеров (урок про энкодеры)

Рекомендованный старт для TeleOp:
• RUN_WITHOUT_ENCODER
• ZeroPowerBehavior.BRAKE`,
          kz: `Ішінді ойлау: код железоны АТТАРЫМЕН басқарады.
Конфигте мотор "leftDrive" деп аталса, кодта да "leftDrive" болуы тиіс.

Мотор ұғымдары:
• Power: -1.0 .. +1.0
  +1.0 = толық алға, -1.0 = толық артқа, 0 = тоқтау
• Direction:
  Әдетте бір борт REVERSE ету керек, әйтпесе робот айналады
• ZeroPowerBehavior:
  BRAKE = жылдам тоқтау, FLOAT = инерция бойынша жүрісі
• RunMode:
  RUN_WITHOUT_ENCODER = ең қарапайым режим (қолмен басқару)
  RUN_USING_ENCODER = жылдамдық тұрақтаушысы (кейін)
  STOP_AND_RESET_ENCODER = энкодер сброс (энкодер сабағы)

Басында ұсынылатын параметрлер:
• RUN_WITHOUT_ENCODER
• ZeroPowerBehavior.BRAKE`
        }
      },

      {
        heading: { 
          en: 'Step 1: Single Motor Test (quick sanity check)', 
          ru: 'Шаг 1: Тест одного мотора (быстрая проверка)', 
          kz: '1-қадам: Бір мотордың тесті' 
        },
        content: { 
          en: `Before building full drivetrain, test ONE motor.
This catches 80% of issues: wrong wiring, wrong port, wrong config name.

Robot Configuration:
• Motor Port 0 -> name: testMotor

What you will do:
• Press A = motor forward (30%)
• Press B = motor reverse (30%)
• Release = stop

If nothing moves:
• Check motor name in config
• Check motor plugged into correct port
• Check battery voltage and hub LEDs`,
          ru: `Перед тем как делать полный привод, проверь ОДИН мотор.
Это ловит 80% проблем: неправильный порт, неправильное имя, плохая проводка.

Robot Configuration:
• Motor Port 0 -> имя: testMotor

Что делаем:
• A = мотор вперёд (30%)
• B = мотор назад (30%)
• Отпустил = стоп

Если мотор не крутится:
• Проверь имя в конфиге
• Проверь, что мотор воткнут в нужный порт
• Проверь батарею и индикаторы Control Hub`,
          kz: `Толық приводты құрастырмас бұрын БІР моторды сынап көр.
Бұл 80% мәселелерді табады: қателі сым, қателі порт, қателі ат.

Robot Configuration:
• Motor Port 0 -> ат: testMotor

Не істейміз:
• A = мотор алға (30%)
• B = мотор артқа (30%)
• Ажырат = тоқтау

Егер мотор айналмаса:
• Конфигте аты тексер
• Портқа дұрыс қосылды ма тексер
• Батареяны және индикаторларды тексер`
        },
        code: `package org.firstinspires.ftc.teamcode.lessons;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;

@TeleOp(name = "Lesson: Single Motor Test", group = "USTEM")
public class SingleMotorTest extends LinearOpMode {

    private DcMotor testMotor;

    @Override
    public void runOpMode() {
        // Must match Robot Configuration name EXACTLY
        testMotor = hardwareMap.get(DcMotor.class, "testMotor");

        // Safe defaults for beginner tests
        testMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        testMotor.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);

        telemetry.addLine("Ready. Put robot on a stand (wheels off ground).");
        telemetry.addLine("A = forward 0.30 | B = reverse 0.30");
        telemetry.update();

        waitForStart();

        while (opModeIsActive()) {
            double power = 0.0;

            if (gamepad1.a) power = 0.30;
            if (gamepad1.b) power = -0.30;

            testMotor.setPower(power);

            telemetry.addData("Power", power);
            telemetry.update();
        }
    }
}`
      },

      {
        heading: { 
          en: 'Step 2: Two-Motor Drive (Tank + Deadzone)', 
          ru: 'Шаг 2: Два мотора (Tank + deadzone)', 
          kz: '2-қадам: Екі мотор (Tank + deadzone)' 
        },
        content: { 
          en: `Now we move to a minimal drivetrain (2 motors).
Robot Configuration names:
• leftDrive
• rightDrive

Tank drive mapping:
• Left stick Y controls left motor
• Right stick Y controls right motor

Why do we use a deadzone:
Gamepads often have small noise around 0.00.
Deadzone prevents slow creeping when sticks are released.

IMPORTANT: Y axis is usually negative when pushing forward.
So we use (-gamepad1.left_stick_y).`,
          ru: `Теперь делаем минимальный привод (2 мотора).
Имена в Robot Configuration:
• leftDrive
• rightDrive

Tank управление:
• Левый стик Y -> левый мотор
• Правый стик Y -> правый мотор

Зачем deadzone:
У геймпада есть шум около 0.00, робот может "ползти".
Deadzone обнуляет маленькие значения.

ВАЖНО: ось Y обычно отрицательная при движении вперёд.
Поэтому используем (-gamepad1.left_stick_y).`,
          kz: `Енді 2 моторлы ең қарапайым приводты құрастырамыз.
Robot Configuration-дағы аттары:
• leftDrive
• rightDrive

Tank басқарылымы:
• Сол стик Y -> сол мотор
• Оң стик Y -> оң мотор

Неге deadzone керек:
Геймпадта 0.00 айналасында шуы болады.
Deadzone аз мәндерді нөлге айналдырады.

МАҢЫЗДЫ: Y осі әдетте алға итсең теріс болады.
Сондықтан (-gamepad1.left_stick_y) пайдаланамыз.`
        },
        code: `package org.firstinspires.ftc.teamcode.lessons;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.DcMotorSimple;

@TeleOp(name = "Lesson: Basic Tank Drive", group = "USTEM")
public class BasicTankDrive extends LinearOpMode {

    private DcMotor leftDrive, rightDrive;

    private static double deadzone(double v, double dz) {
        return Math.abs(v) < dz ? 0.0 : v;
    }

    @Override
    public void runOpMode() {
        leftDrive  = hardwareMap.get(DcMotor.class, "leftDrive");
        rightDrive = hardwareMap.get(DcMotor.class, "rightDrive");

        rightDrive.setDirection(DcMotorSimple.Direction.REVERSE);

        leftDrive.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        rightDrive.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        leftDrive.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        rightDrive.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);

        telemetry.addLine("Tank drive ready.");
        telemetry.update();

        waitForStart();

        while (opModeIsActive()) {
            double left = -gamepad1.left_stick_y;
            double right = -gamepad1.right_stick_y;

            left = deadzone(left, 0.05);
            right = deadzone(right, 0.05);

            leftDrive.setPower(left * 0.85);
            rightDrive.setPower(right * 0.85);

            telemetry.addData("L", left);
            telemetry.addData("R", right);
            telemetry.update();
        }
    }
}`
      },

      {
        heading: { 
          en: 'Step 3: Arcade Drive (one stick) + Turning', 
          ru: 'Шаг 3: Arcade (один стик) + поворот', 
          kz: '3-қадам: Arcade (бір стик) + бұру' 
        },
        content: { 
          en: `Arcade drive uses:
• forward = left stick Y
• turn = left stick X

Motor mixing:
leftPower  = forward + turn
rightPower = forward - turn

Then clamp to [-1, 1].

Why mentors like this:
• Easier for beginners to control
• Less confusion than tank for rookies`,
          ru: `Arcade управление:
• forward = левый стик Y
• turn = левый стик X

Смешивание:
leftPower  = forward + turn
rightPower = forward - turn

Потом ограничиваем [-1, 1].

Почему ментора это нравится:
• Новичкам легче управлять одним стиком
• Меньше путаницы, чем tank`,
          kz: `Arcade басқарылымы:
• алға = сол стик Y
• бұру = сол стик X

Мотор араластыру:
leftPower  = forward + turn
rightPower = forward - turn

Содан [-1, 1] ішінде ақымдау.

Ментора айтарлықтай сыйлайтын себебі:
• Басталғындарға 1 стик басқару
• Tank-қа қарағанда аз төрөлік`
        },
        code: `package org.firstinspires.ftc.teamcode.lessons;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.DcMotorSimple;

@TeleOp(name = "Lesson: Arcade Drive", group = "USTEM")
public class ArcadeDrive extends LinearOpMode {

    private DcMotor leftDrive, rightDrive;

    private static double deadzone(double v, double dz) {
        return Math.abs(v) < dz ? 0.0 : v;
    }

    private static double clamp(double v) {
        return Math.max(-1.0, Math.min(1.0, v));
    }

    @Override
    public void runOpMode() {
        leftDrive  = hardwareMap.get(DcMotor.class, "leftDrive");
        rightDrive = hardwareMap.get(DcMotor.class, "rightDrive");

        rightDrive.setDirection(DcMotorSimple.Direction.REVERSE);

        leftDrive.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        rightDrive.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        leftDrive.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        rightDrive.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);

        telemetry.addLine("Arcade drive ready.");
        telemetry.update();

        waitForStart();

        while (opModeIsActive()) {
            double forward = -gamepad1.left_stick_y;
            double turn = gamepad1.left_stick_x;

            forward = deadzone(forward, 0.05);
            turn = deadzone(turn, 0.05);

            double leftPower = clamp(forward + turn) * 0.85;
            double rightPower = clamp(forward - turn) * 0.85;

            leftDrive.setPower(leftPower);
            rightDrive.setPower(rightPower);

            telemetry.addData("F", forward);
            telemetry.addData("T", turn);
            telemetry.update();
        }
    }
}`
      },

      {
        heading: { 
          en: 'Troubleshooting (what mentors check first)', 
          ru: 'Траблшутинг (что ментор проверяет первым)', 
          kz: 'Мәселе шешу (ментор бірінші не тексеріңіз)' 
        },
        content: { 
          en: `If motor does NOT move:
• Wrong config name (most common)
• Motor cable not seated or wrong port
• Battery low / hub brownout
• Motor setPower is never called (logic bug)

If robot drives backward:
• Reverse motor direction or swap sign on joystick

If robot spins in place:
• One side direction wrong (reverse the other side)

If motors stutter:
• Low battery
• Loose power connection
• Heavy load + training speed too low may look weak

Mentor best practice:
• Test with wheels lifted first
• Start at 0.30 power for safety
• Add telemetry to see joystick values`,
          ru: `Если мотор НЕ крутится:
• Неправильное имя в конфиге (самая частая причина)
• Моторный провод плохо вставлен или не тот порт
• Слабая батарея / просадка питания (brownout)
• setPower не вызывается (ошибка логики)

Если едет назад:
• Поменяй Direction или знак у стика

Если крутится на месте:
• Неверно выставлен Direction у одного борта

Если дёргается:
• Слабая батарея
• Плохой контакт питания
• Большая нагрузка

Практика ментора:
• Тест на подставке
• Начинай с 0.30 мощности
• Используй telemetry для проверки значений`,
          kz: `Егер мотор айналмаса:
• Конфигте қателі ат (ең частая)
• Провод плохо вставлена немесе қателі порт
• Слабая батарея
• setPower шақырылмады (логика қателігі)

Егер артқа жүрсе:
• Direction-ды өзгерт немесе стик таңбасын

Егер орналығында айналса:
• Бір борттың Direction қателі

Егер дрожит:
• Слабая батарея
• Плохой контакт
• Өндіктің салмасы аса

Ментор тәжірибесі:
• Тоңдыра-тоңдыра сынау
• 0.30 мощностисінен басла
• Telemetry-мен өзгерместер тексер`
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: { 
          en: 'In FTC Java, how do we access a motor defined in Robot Configuration?', 
          ru: 'Как в FTC Java получить мотор из Robot Configuration?', 
          kz: 'FTC Java-да Robot Configuration-дағы моторды қалай алабыз?' 
        },
        options: { 
          en: ['new DcMotor()', 'hardwareMap.get(DcMotor.class, "motorName")', 'motor.connect()'],
          ru: ['new DcMotor()', 'hardwareMap.get(DcMotor.class, "motorName")', 'motor.connect()'],
          kz: ['new DcMotor()', 'hardwareMap.get(DcMotor.class, "motorName")', 'motor.connect()']
        },
        correctIndex: 1,
        explanation: { 
          en: 'FTC uses hardwareMap to bind code to configuration names.',
          ru: 'FTC использует hardwareMap для связи кода с конфигурацией.',
          kz: 'FTC hardwareMap пайдалана түндетуді конфигпен байланыстырады.'
        }
      },
      {
        id: 'q2',
        question: { 
          en: 'What motor power range is valid?', 
          ru: 'Какой диапазон мощности мотора корректный?', 
          kz: 'Мотор қуатының қандай диапазон дұрыс?' 
        },
        options: { 
          en: ['0..100', '-1.0..+1.0', '-10..+10'],
          ru: ['0..100', '-1.0..+1.0', '-10..+10'],
          kz: ['0..100', '-1.0..+1.0', '-10..+10']
        },
        correctIndex: 1,
        explanation: { 
          en: 'DcMotor power is normalized between -1 and +1.',
          ru: 'Мощность DcMotor нормирована от -1 до +1.',
          kz: 'DcMotor қуаты -1 және +1 аралығында нормализацияланған.'
        }
      },
      {
        id: 'q3',
        question: { 
          en: 'Why do we use a deadzone on joysticks?', 
          ru: 'Зачем нужен deadzone для стиков?', 
          kz: 'Стиктерге deadzone неге керек?' 
        },
        options: { 
          en: ['To make robot faster', 'To remove stick noise near zero', 'To reverse direction'],
          ru: ['Чтобы робот стал быстрее', 'Чтобы убрать шум стика около нуля', 'Чтобы развернуть направление'],
          kz: ['Робот тез болуы үшін', 'Стик шумын нөл төңіресінде шығару', 'Бағытты төңіртеу']
        },
        correctIndex: 1,
        explanation: { 
          en: 'Deadzone prevents creeping when the stick is released.',
          ru: 'Deadzone не даёт роботу "ползти", когда стик отпущен.',
          kz: 'Deadzone стик ажыратқанда "ползту" болдырмайды.'
        }
      }
    ]
  },

  {
    id: 'pid-control-1',
    title: {
      en: 'PID Control (From Theory to a Tuning TeleOp)',
      ru: 'PID‑регулятор (от теории до TeleOp‑настройки)',
      kz: 'PID реттегіші (теориядан TeleOp баптауға дейін)'
    },
    category: 'pid',
    level: 'Intermediate',
    estimatedMinutes: 90,
    tags: ['PID', 'Tuning', 'Encoder', 'Control', 'Stability'],
    sections: [
      {
        heading: {
          en: 'Goal + where PID is actually needed',
          ru: 'Цель + где PID реально нужен',
          kz: 'Мақсат + PID қай кезде керек'
        },
        content: {
          en: `In this lesson you will build a real PID loop you can tune on your robot.

You will learn to:
• Understand P, I, D and why each term exists
• Implement a safe PID controller (dt, clamping, anti-windup)
• Hold a mechanism position using an encoder (example: linear slide)
• Tune PID using a repeatable TeleOp workflow

Where PID is worth your time:
• Slides / arms that must HOLD a position against gravity
• Turning to a heading (with IMU) — later
• Velocity control (shooters / flywheels) — later

Where PID is NOT necessary:
• Simple tank drive power mapping in beginner TeleOp
• "Just make it move" tests

Safety first:
1) Tune with the robot on a stand when possible
2) Start with low max power (0.3–0.5)
3) Keep a STOP button (gamepad B) that sets power = 0
4) Watch motor temperature during tuning`,
          ru: `В этом уроке ты соберёшь реальный PID‑контур, который можно настраивать прямо на роботе.

Ты научишься:
• Понимать P, I, D и зачем вообще нужны эти части
• Писать безопасный PID (dt, ограничение, anti‑windup)
• Удерживать позицию механизма по энкодеру (пример: лифт/слайд)
• Настраивать PID по нормальному TeleOp‑процессу

Где PID реально окупается:
• Лифт/рука, которые должны ДЕРЖАТЬ позицию против тяжести
• Поворот по углу (IMU) — позже
• Контроль скорости (шутер) — позже

Где PID обычно не нужен:
• Простое управление приводом в TeleOp новичка
• Тесты "лишь бы крутилось"

Безопасность:
1) Настраивай на подставке (если возможно)
2) Начинай с низкой мощности (0.3–0.5)
3) Держи аварийную кнопку (B) которая делает power = 0
4) Следи за температурой мотора во время настройки`,
          kz: `Бұл сабақта роботтың үстінде баптауға болатын нақты PID контурын жасаймыз.

Сен үйренесің:
• P, I, D мәнін және не үшін керегін түсіну
• Қауіпсіз PID жазу (dt, шектеу, anti‑windup)
• Энкодер арқылы механизм позициясын ұстау (мысал: лифт/слайд)
• PID‑ті дұрыс TeleOp процесімен баптау

PID қай кезде пайдалы:
• Лифт/қол ауырлыққа қарсы позицияны ұстағанда
• IMU арқылы бұрылу — кейін
• Жылдамдықты тұрақтандыру (шутер) — кейін

PID көп жағдайда қажет емес:
• Beginner TeleOp‑тағы қарапайым drivetrain басқару
• "Тек қозғалып тұрса болды" тесттері

Қауіпсіздік:
1) Мүмкін болса, роботты тірекке қойып бапта
2) Бастапқыда қуатты төмен ұста (0.3–0.5)
3) Авариялық STOP жаса (B басса power = 0)
4) Баптау кезінде мотордың қызуын бақыла`
        }
      },

      {
        heading: {
          en: 'PID terms in one picture (error → output)',
          ru: 'PID одним взглядом (ошибка → управление)',
          kz: 'PID қысқа түсінік (қате → басқару)'
        },
        content: {
          en: `The control loop repeats many times per second.

Definitions:
• target = where you WANT to be (ticks)
• current = where you ARE now (ticks)
• error = target - current

PID output:
• P term: kP * error
  Big error → strong push
• I term: kI * integral(error)
  Fixes slow bias (gravity/friction) so you don't "hang" below target
• D term: kD * derivative(error)
  Damps overshoot (reduces oscillation)

Most common tuning order:
1) kP first
2) kD second
3) kI last (small)

Important: PID must use dt (time between loops).
Without dt, your controller changes behavior when FPS changes.`,
          ru: `Контур управления повторяется много раз в секунду.

Определения:
• target = куда ХОТИМ прийти (тиков)
• current = где МЫ сейчас (тиков)
• error = target - current

Выход PID:
• P часть: kP * error
  Большая ошибка → сильнее толкаем
• I часть: kI * integral(error)
  Убирает постоянный "сдвиг" (тяжесть/трение), чтобы не висеть ниже цели
• D часть: kD * derivative(error)
  Гасит перерегулирование (меньше раскачка)

Порядок настройки чаще всего:
1) сначала kP
2) затем kD
3) в конце kI (очень маленький)

Важно: PID должен использовать dt — время между итерациями.
Без dt поведение меняется от FPS/нагрузки.`,
          kz: `Басқару циклі секундына бірнеше рет қайталанады.

Анықтамалар:
• target = барғымыз келетін нүкте (ticks)
• current = қазіргі позиция (ticks)
• error = target - current

PID шығуы:
• P бөлігі: kP * error
  Қате үлкен болса → қаттырақ итереміз
• I бөлігі: kI * integral(error)
  Тұрақты "ығысу" мәселесін шешеді (ауырлық/үйкеліс) — мақсатқа дәл ұстатады
• D бөлігі: kD * derivative(error)
  Артық кетуді басады (тербелісті азайтады)

Көбіне баптау реті:
1) алдымен kP
2) кейін kD
3) соңында kI (өте аз)

Маңызды: dt (цикл уақыты) міндетті.
dt болмаса, FPS өзгергенде PID мінезі де өзгереді.`
        }
      },

      {
        heading: {
          en: 'Part 1: Minimal PID controller (safe version)',
          ru: 'Часть 1: Минимальный PID (безопасная версия)',
          kz: '1-бөлім: Минималды PID (қауіпсіз нұсқа)'
        },
        content: {
          en: `We will implement a PID controller that:
• Uses dt
• Clamps output to [-maxOut, +maxOut]
• Prevents integral windup (integral clamping)

Anti-windup idea:
If output is already saturated, a huge integral will make the robot "stick" and overshoot.
So we keep the integral within reasonable limits.

Note: This is not the FTC built-in PIDF, it's our own learning version.`,
          ru: `Сделаем PID, который:
• Учитывает dt
• Ограничивает выход [-maxOut, +maxOut]
• Защищается от integral windup (ограничение интеграла)

Идея anti‑windup:
Если выход уже упёрся в лимит, а интеграл продолжает расти — потом будет сильный перелёт и "залипание".
Поэтому интеграл держим в разумных пределах.

Важно: это не встроенный PIDF из SDK, а учебная реализация.`,
          kz: `Біз PID жасаймыз, ол:
• dt қолданады
• Шығуды [-maxOut, +maxOut] аралығында шектейді
• Integral windup‑тан қорғайды (integral шектеу)

Anti‑windup идеясы:
Егер шығу лимитке тірелсе де integral өссе, кейін механизм "жабысып" қалып артық кетеді.
Сол үшін integral‑ды шектейміз.

Ескерту: бұл SDK‑дағы дайын PIDF емес, оқу үшін өзіміздің нұсқа.`
        },
        code: `package org.firstinspires.ftc.teamcode.lessons.pid;

public class SimplePID {

    public double kP;
    public double kI;
    public double kD;

    private double integral;
    private double prevError;

    // Tuneable safety limits
    public double maxOutput = 0.6;          // clamp motor power
    public double integralLimit = 5000.0;   // clamp integral term

    public SimplePID(double kP, double kI, double kD) {
        this.kP = kP;
        this.kI = kI;
        this.kD = kD;
    }

    public void reset() {
        integral = 0.0;
        prevError = 0.0;
    }

    private static double clamp(double v, double min, double max) {
        return Math.max(min, Math.min(max, v));
    }

    public double update(double target, double current, double dtSeconds) {
        if (dtSeconds <= 0.0) dtSeconds = 1e-3;

        double error = target - current;

        // Integral with anti-windup clamp
        integral += error * dtSeconds;
        integral = clamp(integral, -integralLimit, integralLimit);

        // Derivative of error
        double derivative = (error - prevError) / dtSeconds;
        prevError = error;

        double out = (kP * error) + (kI * integral) + (kD * derivative);
        return clamp(out, -maxOutput, maxOutput);
    }
}`
      },

      {
        heading: {
          en: 'Part 2: TeleOp tuner for a slide (encoder holding)',
          ru: 'Часть 2: TeleOp‑настройка для лифта (удержание по энкодеру)',
          kz: '2-бөлім: Лифт үшін TeleOp баптау (энкодермен ұстап тұру)'
        },
        content: {
          en: `Idea:
We have a slide motor with an encoder. We choose a target position.
PID constantly computes motor power so the slide moves to target and holds there.

Gamepad controls:
• D-pad up/down: change target in steps
• X: set target = current ("hold here")
• B: EMERGENCY STOP (power = 0 and PID reset)

Workflow:
1) Start with kI=0, kD=0
2) Increase kP until it starts to respond strongly
3) If it oscillates/overshoots, add a bit of kD
4) Only if it stays below target (gravity), add tiny kI

Important:
For learning we use RUN_WITHOUT_ENCODER and read encoder manually.
We control power ourselves, not RUN_TO_POSITION.`,
          ru: `Идея:
Есть мотор лифта с энкодером. Мы задаём целевую позицию.
PID постоянно считает power, чтобы доехать до цели и удержать.

Управление:
• D-pad вверх/вниз: менять цель шагами
• X: сделать цель = текущей позиции ("держи здесь")
• B: АВАРИЙНЫЙ СТОП (power=0 и reset PID)

Процесс настройки:
1) Начни с kI=0, kD=0
2) Поднимай kP пока не станет уверенно реагировать
3) Если перерегулирование/качка — добавь kD
4) Если висит ниже цели из‑за тяжести — добавь маленький kI

Важно:
Для обучения используем RUN_WITHOUT_ENCODER и читаем энкодер сами.
Мы сами управляем мощностью, без RUN_TO_POSITION.`,
          kz: `Идея:
Лифт моторында энкодер бар. Біз мақсат позицияны қоямыз.
PID әр циклде power есептеп, мақсатқа жеткізеді және сол жерде ұстайды.

Gamepad басқаруы:
• D-pad жоғары/төмен: мақсатты қадаммен өзгерту
• X: мақсат = ағымдағы позиция ("осында ұста")
• B: АВАРИЯЛЫҚ STOP (power=0 және PID reset)

Баптау процесі:
1) kI=0, kD=0 бастап
2) kP көтер — жауап айқын болғанша
3) Егер тербелсе/артық кетсе — аздап kD қос
4) Егер ауырлықтан төменде "ілініп" қалса — өте аз kI қос

Маңызды:
Оқу үшін RUN_WITHOUT_ENCODER қолданамыз, энкодерді өзіміз оқимыз.
RUN_TO_POSITION емес, power‑ды өзіміз басқарамыз.`
        },
        code: `package org.firstinspires.ftc.teamcode.lessons.pid;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;

@TeleOp(name = "Lesson: PID Slide Tuner", group = "USTEM")
public class PidSlideTuner extends LinearOpMode {

    private DcMotor slide;

    private final SimplePID pid = new SimplePID(
            0.008,   // kP (start here)
            0.0,     // kI (add later if needed)
            0.0008   // kD (damp oscillations)
    );

    private int targetTicks = 0;

    @Override
    public void runOpMode() {
        slide = hardwareMap.get(DcMotor.class, "slide");

        slide.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        slide.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        slide.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        pid.maxOutput = 0.5;        // safety clamp
        pid.integralLimit = 2000.0; // anti-windup

        targetTicks = 0;

        telemetry.addLine("PID slide tuner ready.");
        telemetry.addLine("Dpad Up/Down = move target | X = hold here | B = STOP");
        telemetry.update();

        waitForStart();

        long prevNanos = System.nanoTime();

        while (opModeIsActive()) {
            long now = System.nanoTime();
            double dt = (now - prevNanos) / 1e9;
            prevNanos = now;

            int current = slide.getCurrentPosition();

            // Target changes
            if (gamepad1.dpad_up) targetTicks += 25;
            if (gamepad1.dpad_down) targetTicks -= 25;
            if (gamepad1.x) targetTicks = current;

            // Emergency stop
            if (gamepad1.b) {
                slide.setPower(0.0);
                pid.reset();
                targetTicks = current;
            }

            double power = pid.update(targetTicks, current, dt);
            slide.setPower(power);

            telemetry.addData("target", targetTicks);
            telemetry.addData("pos", current);
            telemetry.addData("err", targetTicks - current);
            telemetry.addData("pwr", power);
            telemetry.addData("kP", pid.kP);
            telemetry.addData("kI", pid.kI);
            telemetry.addData("kD", pid.kD);
            telemetry.update();

            // Small delay to keep loop stable
            sleep(20);
        }
    }
}`
      },

      {
        heading: {
          en: 'Part 3: How to tune (mentor-grade checklist)',
          ru: 'Часть 3: Как настраивать (чеклист ментора)',
          kz: '3-бөлім: Қалай баптаймыз (ментор чеклисті)'
        },
        content: {
          en: `Use this checklist. It makes tuning fast and safe.

Step A — prep:
• Set maxOutput to 0.3–0.5
• Set kI=0
• Set kD=0

Step B — tune kP:
1) Increase kP until it reaches target quickly
2) If it overshoots a lot or oscillates, kP is too high (or you need kD)

Step C — tune kD:
1) Add small kD (start tiny)
2) Goal: reduce oscillation, reduce overshoot, smoother stop

Step D — tune kI (only if necessary):
1) If slide stops BELOW target (gravity) — add a very small kI
2) Too much kI causes slow oscillations and "sticking"

Typical symptoms:
• Fast oscillation: kP too high, add kD
• Slow wave / drift: kI too high
• Never reaches target: kP too low OR maxOutput too small OR friction

Pro tip:
Tune with multiple target steps (0 → 300 → 800 → 200). A good PID works everywhere.`,
          ru: `Пользуйся этим чеклистом — он ускоряет настройку и спасает моторы.

Шаг A — подготовка:
• maxOutput = 0.3–0.5
• kI=0
• kD=0

Шаг B — настрой kP:
1) Поднимай kP пока лифт быстро приходит к цели
2) Если сильный перелёт или качка — kP слишком большой (или нужен kD)

Шаг C — настрой kD:
1) Добавь маленький kD (начинай с очень малого)
2) Цель: меньше качка, меньше перелёт, мягкая остановка

Шаг D — настрой kI (только если надо):
1) Если лифт висит НИЖЕ цели из‑за тяжести — добавь чуть‑чуть kI
2) Слишком большой kI даёт медленную раскачку и "залипание"

Симптомы:
• Быстрая качка: kP слишком высокий, добавь kD
• Медленная волна: kI слишком высокий
• Не доезжает: kP мало ИЛИ maxOutput мал ИЛИ большое трение

Про‑совет:
Настраивай на разных целях (0 → 300 → 800 → 200). Хороший PID работает везде.`,
          kz: `Осы чеклистті қолдан — баптау жылдам әрі қауіпсіз болады.

A қадам — дайындық:
• maxOutput = 0.3–0.5
• kI=0
• kD=0

B қадам — kP баптау:
1) kP өсір — мақсатқа тез жеткенше
2) Егер қатты артық кетсе/дірілдесе — kP тым жоғары (немесе kD керек)

C қадам — kD баптау:
1) Кішкентай kD қос (өте аздан баста)
2) Мақсат: тербелісті азайту, артық кетуді азайту, жұмсақ тоқтау

D қадам — kI (тек қажет болса):
1) Егер ауырлықтан мақсаттан төмен "қалып" қойса — өте аз kI қос
2) kI көп болса, баяу тербеліс және "жабысып қалу" болады

Белгілер:
• Жылдам тербеліс: kP көп, kD қос
• Баяу толқын: kI көп
• Жетпейді: kP аз НЕМЕСЕ maxOutput аз НЕМЕСЕ үйкеліс үлкен

Кеңес:
Әртүрлі мақсатта тексер (0 → 300 → 800 → 200). Жақсы PID бәрінде тұрақты.`
        }
      },

      {
        heading: {
          en: 'Part 4: Common mistakes (and quick fixes)',
          ru: 'Часть 4: Частые ошибки (и быстрые фиксы)',
          kz: '4-бөлім: Жиі қателер (жылдам шешімдер)'
        },
        content: {
          en: `Mistake 1: No dt in PID
• Symptom: "works" on one robot, breaks on another
• Fix: always compute dtSeconds

Mistake 2: Integral windup
• Symptom: big overshoot after staying far from target
• Fix: clamp integral and clamp output

Mistake 3: Tuning with full power
• Symptom: violent motion, hot motor, broken parts
• Fix: cap maxOutput to 0.3–0.5 during tuning

Mistake 4: Using I too early
• Symptom: slow oscillation that never settles
• Fix: set kI=0 until P+D is stable

Mistake 5: Encoder sign confusion
• Symptom: error grows when moving
• Fix: check encoder direction, reverse motor if needed

Mentor tip:
Log telemetry: target, pos, error, power. If you can't see numbers, you can't tune.`,
          ru: `Ошибка 1: PID без dt
• Симптом: на одном роботе "работает", на другом разваливается
• Решение: всегда считай dtSeconds

Ошибка 2: integral windup
• Симптом: сильный перелёт после того, как долго был далеко от цели
• Решение: ограничь integral и ограничь выход

Ошибка 3: Настройка на полной мощности
• Симптом: резкие движения, перегрев, ломаются детали
• Решение: ставь maxOutput 0.3–0.5 при настройке

Ошибка 4: Добавлять I слишком рано
• Симптом: медленная раскачка, которая не затухает
• Решение: держи kI=0 пока P+D не стабилизируют

Ошибка 5: Перепутан знак энкодера
• Симптом: ошибка растёт при движении
• Решение: проверь направление энкодера, при необходимости REVERSE мотор

Совет:
Пиши telemetry: target, pos, error, power. Без цифр PID не настроить.`,
          kz: `Қате 1: dt жоқ PID
• Белгі: бір роботта "жұмыс істейді", басқасында бұзылады
• Шешім: dtSeconds міндетті түрде есепте

Қате 2: integral windup
• Белгі: ұзақ уақыт мақсаттан алыс болса, кейін қатты артық кетеді
• Шешім: integral және output‑ты шекте

Қате 3: Толық қуатпен баптау
• Белгі: қауіпті қозғалыс, мотор қызып кетеді, бөлшек сынады
• Шешім: баптау кезінде maxOutput 0.3–0.5 қыл

Қате 4: I‑ды ерте қосу
• Белгі: баяу тербеліс тоқтамайды
• Шешім: P+D тұрақтанғанша kI=0 ұста

Қате 5: Энкодер таңбасын шатастыру
• Белгі: механизм қозғалса да error өседі
• Шешім: энкодер бағытын тексер, керек болса моторды REVERSE жаса

Кеңес:
Telemetry жаз: target, pos, error, power. Сан көрінбесе — баптау да болмайды.`
        }
      }
    ],
    quiz: [
      {
        id: 'pid1',
        question: {
          en: 'Why is dt (time step) important in a PID loop?',
          ru: 'Почему dt (шаг времени) важен в PID?',
          kz: 'PID‑те dt (уақыт қадамы) неге маңызды?'
        },
        options: {
          en: ['It makes motors faster', 'It keeps behavior consistent when loop rate changes', 'It removes the need for encoders'],
          ru: ['Чтобы моторы стали быстрее', 'Чтобы поведение не зависело от частоты цикла', 'Чтобы не нужны были энкодеры'],
          kz: ['Моторды тездету үшін', 'Цикл жиілігі өзгерсе де мінезі тұрақты болу үшін', 'Энкодер қажет болмау үшін']
        },
        correctIndex: 1,
        explanation: {
          en: 'Without dt, integral/derivative are scaled by frame rate and PID becomes inconsistent.',
          ru: 'Без dt интеграл/производная зависят от FPS и PID становится нестабильным.',
          kz: 'dt болмаса, integral/derivative цикл жиілігіне тәуелді болып, PID тұрақсыз болады.'
        }
      },
      {
        id: 'pid2',
        question: {
          en: 'What is the usual tuning order for a basic PID?',
          ru: 'Обычный порядок настройки PID?',
          kz: 'PID баптаудың әдеттегі реті қандай?'
        },
        options: {
          en: ['I → D → P', 'P → D → I', 'D → I → P'],
          ru: ['I → D → P', 'P → D → I', 'D → I → P'],
          kz: ['I → D → P', 'P → D → I', 'D → I → P']
        },
        correctIndex: 1,
        explanation: {
          en: 'Start with P to get response, add D to damp, and only then add a small I if needed.',
          ru: 'Сначала P, потом D для демпфирования, и только потом маленький I если нужно.',
          kz: 'Алдымен P, кейін D тербелісті басу үшін, соңында қажет болса өте аз I қосылады.'
        }
      },
      {
        id: 'pid3',
        question: {
          en: 'What does integral windup cause?',
          ru: 'К чему приводит integral windup?',
          kz: 'Integral windup неге әкеледі?'
        },
        options: {
          en: ['Less overshoot', 'Big overshoot and "sticking" after saturation', 'No effect'],
          ru: ['Меньше перелёт', 'Сильный перелёт и "залипание" после упора в лимит', 'Не влияет'],
          kz: ['Артық кету азаяды', 'Лимитке тірелгеннен кейін қатты артық кету және "жабысып қалу"', 'Әсері жоқ']
        },
        correctIndex: 1,
        explanation: {
          en: 'When output saturates, integral can keep growing and later pushes too hard.',
          ru: 'При насыщении выхода интеграл растёт и потом сильно толкает.',
          kz: 'Output лимитке тірелсе де integral өсіп, кейін шамадан тыс итереді.'
        }
      },
      {
        id: 'pid4',
        question: {
          en: 'If your mechanism oscillates quickly around the target, what is the first fix?',
          ru: 'Если механизм быстро раскачивается около цели, что делать первым?',
          kz: 'Егер механизм мақсат маңында тез тербелсе, бірінші не істейміз?'
        },
        options: {
          en: ['Increase kI a lot', 'Reduce kP or add a bit of kD', 'Remove encoder'],
          ru: ['Сильно увеличить kI', 'Уменьшить kP или добавить немного kD', 'Убрать энкодер'],
          kz: ['kI‑ды қатты өсіру', 'kP азайту немесе аздап kD қосу', 'Энкодерді алып тастау']
        },
        correctIndex: 1,
        explanation: {
          en: 'Fast oscillation usually means kP is too aggressive; D helps damp it.',
          ru: 'Быстрая качка — обычно kP слишком агрессивный; D помогает загасить.',
          kz: 'Жылдам тербеліс көбіне kP тым агрессивті деген сөз; D оны басады.'
        }
      }
    ]
  },

  {
    id: 'encoder-control-1',
    title: { 
      en: 'Encoder-Based Control (Precise Movement)', 
      ru: 'Управление энкодерами (точное движение)', 
      kz: 'Энкодерлі басқарылым (өңіктік қозғалу)' 
    },
    category: 'autonomous',
    level: 'Intermediate',
    estimatedMinutes: 40,
    tags: ['Encoder', 'RUN_TO_POSITION', 'Autonomous', 'Precision'],
    sections: [
      {
        heading: { 
          en: 'What are Encoders?', 
          ru: 'Что такое энкодеры?', 
          kz: 'Энкодерлер дегеніміз не?' 
        },
        content: { 
          en: `Encoders are sensors that COUNT motor rotations.
They tell you: "Motor has turned X ticks."

Why encoders matter:
• TeleOp: no practical use (human controls directly)
• Autonomous: CRITICAL - you need to move EXACTLY 30 cm forward

REV HD Hex Motor specs:
• CPR (Counts Per Revolution) = 537.6
• 1 full rotation = 537.6 encoder ticks
• Wheel diameter (96mm) -> ~42.7 ticks per cm

When to use encoders:
• Autonomous movement (drive to a position)
• Consistent speed control (RUN_USING_ENCODER)
• Detecting stalled motors (not moving but power applied)`,
          ru: `Энкодеры - это датчики СЧЁТА оборотов мотора.
Они говорят: "Мотор повернулся на X тактов."

Почему это важно:
• TeleOp: не нужны (геймер управляет)
• Autonomous: КРИТИЧНО - нужно ехать РОВНО 30 см

Данные REV HD Hex Motor:
• CPR (Counts Per Revolution) = 537.6
• 1 полный оборот = 537.6 импульсов
• Колесо 96mm -> ~42.7 импульсов на см

Когда использовать энкодеры:
• Автономное движение (объезжание маршрута)
• Стабилизация скорости (RUN_USING_ENCODER)
• Обнаружение заклинивания (мотор не крутится, но питание есть)`,
          kz: `Энкодерлер - моторның айналуын ЕСЕПТЕЙТІН сенсорлар.
Олар: "Мотор X référence айналды" дейді.

Неге маңызды:
• TeleOp: қажет емес (ойыншы байқаулайды)
• Autonomous: ӨТЕ МАҢЫЗДЫ - ДӘЛІНЕН 30 см жүру керек

REV HD Hex мотор ақпараты:
• CPR = 537.6
• 1 толық айналу = 537.6 импульс
• Дөңгелек 96mm -> ~42.7 импульс/см

Энкодерді қолдану:
• Автономды қозғалу
• Жылдамдық тұрақтаушысы
• Мотор төзбеу анықтау`
        }
      },

      {
        heading: { 
          en: 'Initialize + Calculate Target Ticks', 
          ru: 'Инициализация + расчёт целевых тактов', 
          kz: 'Инициализациялау + мақсаттық тактарды есептеу' 
        },
        content: { 
          en: `Step 1: Reset encoders to ZERO

motor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);

Step 2: Set control mode

motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);

Step 3: Calculate target distance

distance_cm = 30;
TICKS_PER_CM = 42.7; // adjust for your robot
targetTicks = (int)(distance_cm * TICKS_PER_CM);

Step 4: Set target and apply power

motor.setTargetPosition(targetTicks);
motor.setPower(0.5);

Step 5: Wait until motor reaches target

while (motor.isBusy()) {
    telemetry.addData("position", motor.getCurrentPosition());
    telemetry.update();
}

motor.setPower(0); // stop
`,
          ru: `Шаг 1: Сброс энкодеров на НОЛЬ

motor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);

Шаг 2: Установи режим контроля

motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);

Шаг 3: Вычисли целевое расстояние

distance_cm = 30;
TICKS_PER_CM = 42.7; // подстрой под свой робот
targetTicks = (int)(distance_cm * TICKS_PER_CM);

Шаг 4: Установи цель и мощность

motor.setTargetPosition(targetTicks);
motor.setPower(0.5);

Шаг 5: Жди, пока мотор достигнет цели

while (motor.isBusy()) {
    telemetry.addData("position", motor.getCurrentPosition());
    telemetry.update();
}

motor.setPower(0); // стоп
`,
          kz: `1-қадам: Энкодерді НӨЛГЕ сброс

motor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);

2-қадам: Басқару режимін орнат

motor.setMode(DcMotor.RunMode.RUN_TO_POSITION);

3-қадам: Мақсаттық қашықтықты есептеу

distance_cm = 30;
TICKS_PER_CM = 42.7; // өзгерт
targetTicks = (int)(distance_cm * TICKS_PER_CM);

4-қадам: Мақсатты орнат

motor.setTargetPosition(targetTicks);
motor.setPower(0.5);

5-қадам: Мотор мақсатқа жеткенге дейін күт

while (motor.isBusy()) {
    telemetry.addData("position", motor.getCurrentPosition());
    telemetry.update();
}

motor.setPower(0); // тоқтату
`
        }
      },

      {
        heading: { 
          en: 'Common Mistakes + Fixes', 
          ru: 'Частые ошибки + решения', 
          kz: 'Обыкновенные қателіктер + шешімдер' 
        },
        content: { 
          en: `MISTAKE 1: Forgot to reset encoder
→ FIX: Always call STOP_AND_RESET_ENCODER first

MISTAKE 2: Wrong direction (moves backward)
→ FIX: motor.setDirection(DcMotor.Direction.REVERSE)

MISTAKE 3: Motor never reaches target (stalls)
→ FIX: increase power (try 0.7), check weight, check battery

MISTAKE 4: Motor overshoots target
→ FIX: reduce power to 0.3-0.4, add P control (PID later)

MISTAKE 5: "isBusy()" always true (logic hang)
→ FIX: make sure RunMode is actually RUN_TO_POSITION

PRO TIP:
Always test encoder values BEFORE autonomous:
• Spin wheel by hand 1 rotation
• Read telemetry (should be ~537.6 ticks)
• Adjust TICKS_PER_CM if needed`,
          ru: `ОШИБКА 1: Забыл сбросить энкодер
→ РЕШЕНИЕ: Всегда вызови STOP_AND_RESET_ENCODER первым

ОШИБКА 2: Неправильное направление (едет назад)
→ РЕШЕНИЕ: motor.setDirection(DcMotor.Direction.REVERSE)

ОШИБКА 3: Мотор не достигает цели (заклинивает)
→ РЕШЕНИЕ: увели мощность до 0.7, проверь вес, батарею

ОШИБКА 4: Мотор проехал мимо цели
→ РЕШЕНИЕ: уменьши мощность до 0.3-0.4

ОШИБКА 5: "isBusy()" всегда true (зависла программа)
→ РЕШЕНИЕ: убедись, что RunMode = RUN_TO_POSITION

ПРО-ТИП:
Всегда калибруй энкодеры ПЕРЕД автономией:
• Крути колесо рукой 1 оборот
• Читай telemetry (~537.6 тактов)
• Подстрой TICKS_PER_CM если нужно`,
          kz: `ҚАТЕЛІҢІЗ 1: Энкодерді сбросты ұмыттым
→ ШЕШІМІ: STOP_AND_RESET_ENCODER бірінші шақыр

ҚАТЕЛІҢІЗ 2: Қателі бағыт (артқа жүрсе)
→ ШЕШІМІ: motor.setDirection(DcMotor.Direction.REVERSE)

ҚАТЕЛІҢІЗ 3: Мотор мақсатқа жеткен жоқ (төзбесе)
→ ШЕШІМІ: құдіреті артыққа (0.7 сынап көр), салмасын тексер

ҚАТЕЛІҢІЗ 4: Мотор мақсатты аттап өтсе
→ ШЕШІМІ: 0.3-0.4 азайт

ҚАТЕЛІҢІЗ 5: "isBusy()" әрқашан ақын (ілінген программа)
→ ШЕШІМІ: RunMode = RUN_TO_POSITION екенін тексер

ЫНАМДЫ КЕҢЕС:
Әрқашан автономдық алдында энкодерді тексер:
• Дөңгелекті қолмен 1 айналдыр
• Telemetry оқы (~537.6 импульс)
• Қажет болса TICKS_PER_CM ретушь`
        }
      }
    ],
    quiz: [
      {
        id: 'e1',
        question: { 
          en: 'What does CPR stand for?', 
          ru: 'Что означает CPR?', 
          kz: 'CPR нені білдіреді?' 
        },
        options: { 
          en: ['Counts Per Revolution', 'Current Power Rating', 'Control Per Rotation'],
          ru: ['Counts Per Revolution (импульсы на оборот)', 'Current Power Rating', 'Control Per Rotation'],
          kz: ['Counts Per Revolution (айналуына есептер)', 'Current Power Rating', 'Control Per Rotation']
        },
        correctIndex: 0,
        explanation: { 
          en: 'CPR = Counts Per Revolution (ticks per full motor rotation).',
          ru: 'CPR = импульсы за один полный оборот мотора.',
          kz: 'CPR = толық айналуына есептер (бір айналуда).'
        }
      },
      {
        id: 'e2',
        question: { 
          en: 'REV HD Hex has CPR=537.6. Wheel dia=96mm. Ticks per cm?', 
          ru: 'REV HD CPR=537.6. Диаметр=96мм. Импульсов на см?', 
          kz: 'REV HD CPR=537.6. Диаметр=96мм. Импульсов на см?' 
        },
        options: { 
          en: ['~42.7 ticks/cm', '~5.6 ticks/cm', '~537.6 ticks/cm'],
          ru: ['~42.7 импульсов/см', '~5.6 импульсов/см', '~537.6 импульсов/см'],
          kz: ['~42.7 есептер/см', '~5.6 есептер/см', '~537.6 есептер/см']
        },
        correctIndex: 0,
        explanation: { 
          en: 'TICKS_PER_CM = CPR / (diameter * π) ≈ 42.7',
          ru: 'TICKS_PER_CM = CPR / (диаметр * π) ≈ 42.7',
          kz: 'TICKS_PER_CM = CPR / (диаметр * π) ≈ 42.7'
        }
      },
      {
        id: 'e3',
        question: { 
          en: 'What RunMode enables automatic motor control to position?', 
          ru: 'Какой RunMode включает автоматический приезд на позицию?', 
          kz: 'Позицияға автоматты қозғалу қандай RunMode?' 
        },
        options: { 
          en: ['RUN_WITHOUT_ENCODER', 'RUN_TO_POSITION', 'STOP_AND_RESET_ENCODER'],
          ru: ['RUN_WITHOUT_ENCODER', 'RUN_TO_POSITION', 'STOP_AND_RESET_ENCODER'],
          kz: ['RUN_WITHOUT_ENCODER', 'RUN_TO_POSITION', 'STOP_AND_RESET_ENCODER']
        },
        correctIndex: 1,
        explanation: { 
          en: 'RUN_TO_POSITION: motor auto-stops when target reached.',
          ru: 'RUN_TO_POSITION: мотор сам останавливается на цели.',
          kz: 'RUN_TO_POSITION: мотор мақсатқа жеткенде өздігінен тоқтайды.'
        }
      }
    ]
  }
];
