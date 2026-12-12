// Hard-coded demo data. There is no backend: the case says "hard-coded data, no backend".

export type Skill = 'feeding' | 'cleaning' | 'medication' | 'driving';

export const SKILL_LABEL: Record<Skill, string> = {
  feeding: 'Feeding',
  cleaning: 'Cleaning',
  medication: 'Medication',
  driving: 'Vet driving',
};

export type PersonRole = 'coordinator' | 'volunteer' | 'driver';

export interface Person {
  id: string;
  name: string;
  role: PersonRole;
  /** Tasks the person has been trained for. */
  skills: Skill[];
  /** Short description shown in the "Viewing as" switcher. */
  blurb: string;
  phone: string;
}

export type NoteKind = 'warning' | 'medicine' | 'info';

export interface CatNote {
  kind: NoteKind;
  text: string;
  /** For medicine notes: when it must be given, e.g. "18:00". */
  time?: string;
}

export interface Cat {
  id: string;
  name: string;
  room: string;
  notes: CatNote[];
}

export interface VetTrip {
  catId: string;
  clinic: string;
  address: string;
  phone: string;
  appointment: string;
  carrier: string;
}

export interface Shift {
  id: string;
  day: string; // e.g. "Mon 14 Dec"
  start: string;
  end: string;
  title: string;
  task: Skill;
  capacity: number;
  volunteerIds: string[];
  catIds: string[];
  vetTrip?: VetTrip;
}

export interface SwapOffer {
  id: string;
  shiftId: string;
  fromId: string;
  reason: string;
}

export const PEOPLE: Person[] = [
  {
    id: 'sanna',
    name: 'Sanna',
    role: 'coordinator',
    skills: ['feeding', 'cleaning', 'medication', 'driving'],
    blurb: 'Coordinator',
    phone: '+358401000001',
  },
  {
    id: 'aino',
    name: 'Aino',
    role: 'volunteer',
    skills: ['feeding', 'cleaning'],
    blurb: 'New volunteer',
    phone: '+358401000002',
  },
  {
    id: 'mikko',
    name: 'Mikko',
    role: 'volunteer',
    skills: ['feeding', 'cleaning', 'medication'],
    blurb: 'Experienced volunteer',
    phone: '+358401000003',
  },
  {
    id: 'leena',
    name: 'Leena',
    role: 'volunteer',
    skills: ['feeding', 'cleaning', 'medication'],
    blurb: 'Experienced volunteer',
    phone: '+358401000004',
  },
  {
    id: 'jari',
    name: 'Jari',
    role: 'driver',
    skills: ['driving'],
    blurb: 'Driver',
    phone: '+358401000005',
  },
];

export const CATS: Cat[] = [
  {
    id: 'miro',
    name: 'Miro',
    room: 'Room 2',
    notes: [
      { kind: 'warning', text: 'Bites when picked up. Use a towel and lift from behind.' },
    ],
  },
  {
    id: 'patka',
    name: 'Pätkä',
    room: 'Room 1',
    notes: [
      { kind: 'medicine', time: '18:00', text: 'Thyroid medicine: ½ tablet hidden in wet food.' },
      { kind: 'info', text: 'Eats slowly. Keep the other cats away from the bowl.' },
    ],
  },
  {
    id: 'luna',
    name: 'Luna',
    room: 'Room 3',
    notes: [{ kind: 'info', text: 'Shy new arrival. Sit down and let her come to you.' }],
  },
  {
    id: 'sisu',
    name: 'Sisu',
    room: 'Room 3',
    notes: [{ kind: 'warning', text: 'FIV positive. Use his own bowls (marked red).' }],
  },
];

const CLINIC = {
  clinic: 'Kallavesi Animal Clinic',
  address: 'Kauppakatu 40, 70100 Kuopio',
  phone: '+358171000100',
};

export const INITIAL_SHIFTS: Shift[] = [
  { id: 's1', day: 'Mon 14 Dec', start: '08:00', end: '10:00', title: 'Morning feeding', task: 'feeding', capacity: 2, volunteerIds: ['aino'], catIds: ['miro', 'luna', 'sisu'] },
  { id: 's2', day: 'Mon 14 Dec', start: '17:30', end: '19:00', title: 'Evening medication', task: 'medication', capacity: 1, volunteerIds: ['mikko'], catIds: ['patka'] },
  { id: 's3', day: 'Tue 15 Dec', start: '08:00', end: '10:00', title: 'Morning feeding', task: 'feeding', capacity: 2, volunteerIds: [], catIds: ['miro', 'luna', 'sisu'] },
  { id: 's4', day: 'Tue 15 Dec', start: '13:00', end: '15:00', title: 'Litter boxes & cleaning', task: 'cleaning', capacity: 2, volunteerIds: ['aino', 'leena'], catIds: ['sisu'] },
  { id: 's5', day: 'Tue 15 Dec', start: '17:30', end: '19:00', title: 'Evening medication', task: 'medication', capacity: 1, volunteerIds: [], catIds: ['patka'] },
  { id: 's6', day: 'Wed 16 Dec', start: '08:00', end: '10:00', title: 'Morning feeding', task: 'feeding', capacity: 2, volunteerIds: ['leena', 'mikko'], catIds: ['miro', 'luna', 'sisu'] },
  {
    id: 's7', day: 'Wed 16 Dec', start: '10:30', end: '12:30', title: 'Vet trip: Miro', task: 'driving', capacity: 1, volunteerIds: ['jari'], catIds: ['miro'],
    vetTrip: { ...CLINIC, catId: 'miro', appointment: '11:15', carrier: 'Large blue carrier, shelf B. Put a towel inside.' },
  },
  { id: 's8', day: 'Wed 16 Dec', start: '17:30', end: '19:00', title: 'Evening medication', task: 'medication', capacity: 1, volunteerIds: ['leena'], catIds: ['patka'] },
  { id: 's9', day: 'Thu 17 Dec', start: '08:00', end: '10:00', title: 'Morning feeding', task: 'feeding', capacity: 2, volunteerIds: ['aino'], catIds: ['miro', 'luna', 'sisu'] },
  { id: 's10', day: 'Thu 17 Dec', start: '17:30', end: '19:00', title: 'Evening medication', task: 'medication', capacity: 1, volunteerIds: [], catIds: ['patka'] },
  { id: 's11', day: 'Fri 18 Dec', start: '08:00', end: '10:00', title: 'Morning feeding', task: 'feeding', capacity: 2, volunteerIds: [], catIds: ['miro', 'luna', 'sisu'] },
  {
    id: 's12', day: 'Fri 18 Dec', start: '13:00', end: '15:00', title: 'Vet trip: Pätkä', task: 'driving', capacity: 1, volunteerIds: [], catIds: ['patka'],
    vetTrip: { ...CLINIC, catId: 'patka', appointment: '14:00', carrier: 'Small grey carrier, shelf A.' },
  },
  { id: 's13', day: 'Fri 18 Dec', start: '17:30', end: '19:00', title: 'Evening medication', task: 'medication', capacity: 1, volunteerIds: ['mikko'], catIds: ['patka'] },
];

export const INITIAL_SWAPS: SwapOffer[] = [
  { id: 'w1', shiftId: 's13', fromId: 'mikko', reason: 'Family dinner on Friday' },
  { id: 'w2', shiftId: 's6', fromId: 'leena', reason: 'Exam that morning' },
];

// ---- Pure helpers (easy to test against EARS requirements) ----

export type Staffing = 'empty' | 'short' | 'full';

export function staffing(shift: Shift): Staffing {
  if (shift.volunteerIds.length === 0) return 'empty';
  if (shift.volunteerIds.length < shift.capacity) return 'short';
  return 'full';
}

export function isTrainedFor(person: Person, shift: Shift): boolean {
  return person.skills.includes(shift.task);
}

export function personById(id: string): Person | undefined {
  return PEOPLE.find((p) => p.id === id);
}

export function catById(id: string): Cat | undefined {
  return CATS.find((c) => c.id === id);
}
