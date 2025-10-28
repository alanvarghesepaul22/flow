import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WorkoutSession } from '@/types';

interface HistoryState {
  sessions: WorkoutSession[];
  addSession: (session: WorkoutSession) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      sessions: [],
      addSession: (session) =>
        set((state) => ({
          sessions: [session, ...state.sessions],
        })),
      clearHistory: () => set({ sessions: [] }),
    }),
    {
      name: 'history-storage',
    }
  )
);