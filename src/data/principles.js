export const PRINCIPLES = [
  {
    letter: 'S',
    number: '01',
    id: 'srp',
    name: 'Single Responsibility Principle',
    shortName: 'Single Responsibility',
    tagline: 'One class, one job',
    shortDescription: 'A class should focus on a single task and have only one reason to change.',
    definition: 'A class should have only one responsibility or one reason to change.',
    explanation: 'One class should focus on doing one particular job.',
    teachingNote:
      'When data storage, calculations, and printing live in separate classes, changing how you display a student never risks breaking how grades are calculated.',
    realWorldExample: {
      title: 'Restaurant Kitchen & Staff',
      scenario:
        'In a well-run restaurant, the chef cooks the meal, the cashier handles billing, and the waiter serves tables.',
      lesson:
        'If one person tries to cook, take orders, and process payments at once, changing the payment system disrupts the kitchen.',
    },
    fileName: 'StudentDemo.java',
    javaCode: `class Student {
    String name;
    int marks;
}

class ResultCalculator {
    void calculateResult(Student s) {
        System.out.println("Calculating result");
    }
}

class StudentPrinter {
    void printStudent(Student s) {
        System.out.println(s.name);
    }
}`,
    consoleLines: [
      { label: 'ResultCalculator.calculateResult(student)', output: 'Calculating result' },
      { label: 'StudentPrinter.printStudent(student)', output: 'Aarav' },
    ],
    takeaway: 'Keep each class focused on one responsibility.',
    comparisonIdea: 'One class, one responsibility',
    accent: {
      hex: '#10B981',
      gradient: 'from-emerald-500 to-teal-500',
      badgeBg: 'bg-emerald-500/12 dark:bg-emerald-500/20',
      badgeText: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-500/30 dark:border-emerald-400/30',
      hoverBorder: 'hover:border-emerald-500/70 dark:hover:border-emerald-400/70',
      ring: 'ring-emerald-500/25',
      solidBg: 'bg-emerald-500',
      softCard: 'bg-emerald-50/80 dark:bg-emerald-950/25',
      leftAccent: 'border-l-emerald-500',
      glow: 'shadow-emerald-500/15',
    },
  },
  {
    letter: 'O',
    number: '02',
    id: 'ocp',
    name: 'Open/Closed Principle',
    shortName: 'Open / Closed',
    tagline: 'Extend, do not rewrite',
    shortDescription: 'Add new features by extending abstractions rather than editing tested code.',
    definition: 'Software entities should be open for extension but closed for modification.',
    explanation:
      'We should be able to add new functionality without continuously modifying existing working code.',
    teachingNote:
      'Because every payment method implements the Payment interface, adding UPI or Wallet payments later requires a new class—not editing CashPayment or CardPayment.',
    realWorldExample: {
      title: 'Standard USB Port',
      scenario:
        'Your laptop has a USB port. You can plug in a mouse, keyboard, or flash drive without opening the laptop and rewiring its motherboard.',
      lesson:
        'The laptop is closed for hardware modification, yet open for new extensions through a standard interface.',
    },
    fileName: 'PaymentDemo.java',
    javaCode: `interface Payment {
    void pay();
}

class CashPayment implements Payment {
    public void pay() {
        System.out.println("Cash payment");
    }
}

class CardPayment implements Payment {
    public void pay() {
        System.out.println("Card payment");
    }
}

class OnlinePayment implements Payment {
    public void pay() {
        System.out.println("Online payment");
    }
}`,
    consoleLines: [
      { label: 'new CashPayment().pay()', output: 'Cash payment' },
      { label: 'new CardPayment().pay()', output: 'Card payment' },
      { label: 'new OnlinePayment().pay()', output: 'Online payment' },
    ],
    takeaway:
      'Add new functionality through extension rather than repeatedly modifying existing implementations.',
    comparisonIdea: 'Extend without modifying existing code',
    accent: {
      hex: '#3B82F6',
      gradient: 'from-blue-500 to-indigo-500',
      badgeBg: 'bg-blue-500/12 dark:bg-blue-500/20',
      badgeText: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-500/30 dark:border-blue-400/30',
      hoverBorder: 'hover:border-blue-500/70 dark:hover:border-blue-400/70',
      ring: 'ring-blue-500/25',
      solidBg: 'bg-blue-500',
      softCard: 'bg-blue-50/80 dark:bg-blue-950/25',
      leftAccent: 'border-l-blue-500',
      glow: 'shadow-blue-500/15',
    },
  },
  {
    letter: 'L',
    number: '03',
    id: 'lsp',
    name: 'Liskov Substitution Principle',
    shortName: 'Liskov Substitution',
    tagline: 'Honest inheritance',
    shortDescription: 'Subclasses must honor the behavior and contracts promised by their parent class.',
    definition:
      'Objects of a parent class should be replaceable with objects of its child classes without breaking the correctness of the program.',
    explanation: 'A child class should behave consistently with what its parent class promises.',
    teachingNote:
      'If Bird had a fly() method, a Penguin subclass would fail or throw an exception. Moving fly() to Flyable keeps every Bird safely substitutable.',
    realWorldExample: {
      title: 'Car Rental Fleet',
      scenario:
        'If you reserve a car, any sedan or hatchback handed to you should accelerate, steer, and brake reliably when you use the pedals.',
      lesson:
        'Replacing the expected car type with a boat that lacks road wheels breaks the contract of driving on a highway.',
    },
    fileName: 'BirdDemo.java',
    javaCode: `class Bird {
    void eat() {
        System.out.println("Bird is eating");
    }
}

interface Flyable {
    void fly();
}

class Sparrow extends Bird implements Flyable {
    public void fly() {
        System.out.println("Sparrow is flying");
    }
}

class Penguin extends Bird {
    void swim() {
        System.out.println("Penguin is swimming");
    }
}`,
    consoleLines: [
      { label: 'sparrow.eat() & sparrow.fly()', output: 'Bird is eating -> Sparrow is flying' },
      { label: 'penguin.eat() & penguin.swim()', output: 'Bird is eating -> Penguin is swimming' },
    ],
    takeaway: 'Do not force child classes to support behaviours they cannot correctly perform.',
    comparisonIdea: 'Child classes should be substitutable',
    accent: {
      hex: '#F59E0B',
      gradient: 'from-amber-500 to-orange-500',
      badgeBg: 'bg-amber-500/15 dark:bg-amber-500/20',
      badgeText: 'text-amber-800 dark:text-amber-300',
      border: 'border-amber-500/35 dark:border-amber-400/30',
      hoverBorder: 'hover:border-amber-500/75 dark:hover:border-amber-400/70',
      ring: 'ring-amber-500/25',
      solidBg: 'bg-amber-500',
      softCard: 'bg-amber-50/80 dark:bg-amber-950/25',
      leftAccent: 'border-l-amber-500',
      glow: 'shadow-amber-500/15',
    },
  },
  {
    letter: 'I',
    number: '04',
    id: 'isp',
    name: 'Interface Segregation Principle',
    shortName: 'Interface Segregation',
    tagline: 'Small, focused contracts',
    shortDescription: 'Split bulky interfaces into role-specific ones so classes implement only what they use.',
    definition: 'A class should not be forced to implement methods it does not need.',
    explanation:
      'Instead of creating one large interface, create smaller and specific interfaces.',
    teachingNote:
      'OldPrinter only implements Printable, so it never has to leave an empty or broken scan() method around.',
    realWorldExample: {
      title: 'Specialized TV Remote vs Universal Control Panel',
      scenario:
        'A basic hotel room remote only has volume and channel buttons, whereas a smart home hub adds streaming and lighting controls.',
      lesson:
        'Giving guests only the controls relevant to their device avoids confusing, non-working buttons.',
    },
    fileName: 'PrinterDemo.java',
    javaCode: `interface Printable {
    void print();
}

interface Scannable {
    void scan();
}

class OldPrinter implements Printable {
    public void print() {
        System.out.println("Printing...");
    }
}

class ModernPrinter implements Printable, Scannable {
    public void print() {
        System.out.println("Printing...");
    }

    public void scan() {
        System.out.println("Scanning...");
    }
}`,
    consoleLines: [
      { label: 'oldPrinter.print()', output: 'Printing...' },
      { label: 'modernPrinter.print() & modernPrinter.scan()', output: 'Printing... | Scanning...' },
    ],
    takeaway:
      'Create focused interfaces so classes only implement the functionality they require.',
    comparisonIdea: 'Small, focused interfaces',
    accent: {
      hex: '#8B5CF6',
      gradient: 'from-violet-500 to-purple-500',
      badgeBg: 'bg-violet-500/12 dark:bg-violet-500/20',
      badgeText: 'text-violet-700 dark:text-violet-300',
      border: 'border-violet-500/30 dark:border-violet-400/30',
      hoverBorder: 'hover:border-violet-500/70 dark:hover:border-violet-400/70',
      ring: 'ring-violet-500/25',
      solidBg: 'bg-violet-500',
      softCard: 'bg-violet-50/80 dark:bg-violet-950/25',
      leftAccent: 'border-l-violet-500',
      glow: 'shadow-violet-500/15',
    },
  },
  {
    letter: 'D',
    number: '05',
    id: 'dip',
    name: 'Dependency Inversion Principle',
    shortName: 'Dependency Inversion',
    tagline: 'Depend on abstractions',
    shortDescription: 'Connect high-level logic and low-level hardware through shared interfaces.',
    definition:
      'High-level classes should not depend directly on low-level classes. Both should depend on abstractions.',
    explanation:
      'Instead of depending directly on a specific implementation, depend on an interface.',
    teachingNote:
      'Computer accepts any InputDevice in its constructor rather than creating new Keyboard() inside itself—making testing and swapping devices effortless.',
    realWorldExample: {
      title: 'Electrical Wall Outlet',
      scenario:
        'A desk lamp plugs into a standardized wall socket rather than being soldered directly into the house wiring.',
      lesson:
        'Whether power comes from solar panels or the city grid, the lamp works because both rely on the same socket standard.',
    },
    fileName: 'Main.java',
    javaCode: `interface InputDevice {
    void type();
}

class Keyboard implements InputDevice {
    public void type() {
        System.out.println("Keyboard typing...");
    }
}

class Computer {
    InputDevice device;

    Computer(InputDevice device) {
        this.device = device;
    }

    void start() {
        device.type();
    }
}

public class Main {
    public static void main(String[] args) {
        InputDevice keyboard = new Keyboard();
        Computer computer = new Computer(keyboard);
        computer.start();
    }
}`,
    consoleLines: [
      { label: 'java Main', output: 'Keyboard typing...' },
    ],
    takeaway: 'Depend on abstractions rather than specific implementations.',
    comparisonIdea: 'Depend on abstractions',
    accent: {
      hex: '#F43F5E',
      gradient: 'from-rose-500 to-pink-500',
      badgeBg: 'bg-rose-500/12 dark:bg-rose-500/20',
      badgeText: 'text-rose-700 dark:text-rose-300',
      border: 'border-rose-500/30 dark:border-rose-400/30',
      hoverBorder: 'hover:border-rose-500/70 dark:hover:border-rose-400/70',
      ring: 'ring-rose-500/25',
      solidBg: 'bg-rose-500',
      softCard: 'bg-rose-50/80 dark:bg-rose-950/25',
      leftAccent: 'border-l-rose-500',
      glow: 'shadow-rose-500/15',
    },
  },
];
