import { createContext, use, useState, type ReactNode } from 'react';

import {
  INITIAL_SHIFTS,
  INITIAL_SWAPS,
  PEOPLE,
  isTrainedFor,
  type Person,
  type Shift,
  type SwapOffer,
} from '@/data/shelter';

export type SignUpResult = 'ok' | 'full' | 'not-trained' | 'already' | 'coordinator';

interface ShelterState {
  me: Person;
  setMe: (id: string) => void;
  shifts: Shift[];
  swaps: SwapOffer[];
  getShift: (id: string) => Shift | undefined;
  /** Why the current user can or cannot join a shift. */
  checkSignUp: (shift: Shift) => SignUpResult;
  signUp: (shiftId: string) => SignUpResult;
  offerSwap: (shiftId: string, reason: string) => void;
  withdrawSwap: (swapId: string) => void;
  takeSwap: (swapId: string) => void;
}

const ShelterContext = createContext<ShelterState | null>(null);

export function ShelterProvider({ children }: { children: ReactNode }) {
  const [meId, setMeId] = useState('aino');
  const [shifts, setShifts] = useState(INITIAL_SHIFTS);
  const [swaps, setSwaps] = useState(INITIAL_SWAPS);

  const me = PEOPLE.find((p) => p.id === meId) ?? PEOPLE[0];
  const getShift = (id: string) => shifts.find((s) => s.id === id);

  const checkSignUp = (shift: Shift): SignUpResult => {
    if (me.role === 'coordinator') return 'coordinator';
    if (shift.volunteerIds.includes(me.id)) return 'already';
    if (!isTrainedFor(me, shift)) return 'not-trained';
    if (shift.volunteerIds.length >= shift.capacity) return 'full';
    return 'ok';
  };

  const signUp = (shiftId: string): SignUpResult => {
    const shift = getShift(shiftId);
    if (!shift) return 'full';
    const result = checkSignUp(shift);
    if (result === 'ok') {
      setShifts((all) =>
        all.map((s) => (s.id === shiftId ? { ...s, volunteerIds: [...s.volunteerIds, me.id] } : s)),
      );
    }
    return result;
  };

  const offerSwap = (shiftId: string, reason: string) => {
    setSwaps((all) => [
      ...all,
      { id: `w${Date.now()}`, shiftId, fromId: me.id, reason: reason || 'No reason given' },
    ]);
  };

  const withdrawSwap = (swapId: string) => {
    setSwaps((all) => all.filter((w) => w.id !== swapId));
  };

  // The person offering the swap stays on the shift until someone takes it,
  // so a swap can never leave a shift empty.
  const takeSwap = (swapId: string) => {
    const swap = swaps.find((w) => w.id === swapId);
    if (!swap) return;
    setShifts((all) =>
      all.map((s) =>
        s.id === swap.shiftId
          ? { ...s, volunteerIds: s.volunteerIds.map((v) => (v === swap.fromId ? me.id : v)) }
          : s,
      ),
    );
    setSwaps((all) => all.filter((w) => w.id !== swapId));
  };

  return (
    <ShelterContext
      value={{
        me,
        setMe: setMeId,
        shifts,
        swaps,
        getShift,
        checkSignUp,
        signUp,
        offerSwap,
        withdrawSwap,
        takeSwap,
      }}>
      {children}
    </ShelterContext>
  );
}

export function useShelter(): ShelterState {
  const ctx = use(ShelterContext);
  if (!ctx) throw new Error('useShelter must be used inside <ShelterProvider>');
  return ctx;
}
