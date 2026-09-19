import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TaskCategory = 'work' | 'deep-work' | 'learning' | 'health' | 'personal';
export type HabitType = 'boolean' | 'numeric';

export interface DailyTask {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  category: TaskCategory;
  completed: boolean;
  notes: string;
  recurring: boolean;
}

export interface Habit {
  id: string;
  name: string;
  type: HabitType;
  target: number;
}

export interface FocusSession {
  id: string;
  date: string;
  durationMinutes: number;
  taskId: string | null;
}

export interface Reflection {
  date: string;
  qWentWell: string;
  qDistractions: string;
  qAchievement: string;
  qPriority: string;
}

export interface DevDailyData {
  tasks: DailyTask[];
  habits: Habit[];
  logs: Record<string, { score?: number; habits?: Record<string, boolean | number> }>;
  reflections: Record<string, Reflection>;
  focusSessions: FocusSession[];
}

interface DevDailyState extends DevDailyData {
  addTask: (task: Omit<DailyTask, 'id' | 'completed'>) => void;
  updateTask: (id: string, fields: Partial<DailyTask>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  addHabit: (habit: Omit<Habit, 'id'>) => void;
  deleteHabit: (id: string) => void;
  setHabitProgress: (id: string, value: boolean | number) => void;
  addFocusSession: (minutes: number, taskId?: string | null) => void;
  saveReflection: (reflection: Omit<Reflection, 'date'>) => void;
  replaceData: (data: DevDailyData) => void;
  migrateLegacyData: () => void;
}

export function todayString(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

function readLegacy<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const useDevDailyStore = create<DevDailyState>()(
  persist(
    (set, get) => ({
      tasks: [],
      habits: [],
      logs: {},
      reflections: {},
      focusSessions: [],
      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, { ...task, id: `task-${Date.now()}`, completed: false }]
          .sort((a, b) => a.startTime.localeCompare(b.startTime)),
      })),
      updateTask: (id, fields) => set((state) => ({
        tasks: state.tasks.map((task) => task.id === id ? { ...task, ...fields } : task)
          .sort((a, b) => a.startTime.localeCompare(b.startTime)),
      })),
      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task),
      })),
      addHabit: (habit) => set((state) => ({
        habits: [...state.habits, { ...habit, id: `habit-${Date.now()}` }],
      })),
      deleteHabit: (id) => set((state) => ({
        habits: state.habits.filter((habit) => habit.id !== id),
        logs: Object.fromEntries(Object.entries(state.logs).map(([date, log]) => {
          const habits = { ...(log.habits ?? {}) };
          delete habits[id];
          return [date, { ...log, habits }];
        })),
      })),
      setHabitProgress: (id, value) => set((state) => ({
        logs: {
          ...state.logs,
          [todayString()]: {
            ...state.logs[todayString()],
            habits: { ...(state.logs[todayString()]?.habits ?? {}), [id]: value },
          },
        },
      })),
      addFocusSession: (minutes, taskId = null) => set((state) => ({
        focusSessions: [...state.focusSessions, { id: `focus-${Date.now()}`, date: todayString(), durationMinutes: minutes, taskId }],
      })),
      saveReflection: (reflection) => set((state) => ({
        reflections: { ...state.reflections, [todayString()]: { ...reflection, date: todayString() } },
      })),
      replaceData: (data) => set({ ...data }),
      migrateLegacyData: () => {
        const state = get();
        if (state.tasks.length || state.habits.length || state.focusSessions.length) return;
        const tasks = readLegacy<DailyTask[]>('engineer_tasks', []);
        const habits = readLegacy<Habit[]>('engineer_habits', []);
        const logs = readLegacy<DevDailyState['logs']>('engineer_logs', {});
        const reflections = readLegacy<DevDailyState['reflections']>('engineer_reflections', {});
        const focusSessions = readLegacy<FocusSession[]>('engineer_focus_sessions', []);
        if (tasks.length || habits.length || Object.keys(logs).length || focusSessions.length) {
          set({ tasks, habits, logs, reflections, focusSessions });
        }
      },
    }),
    { name: 'devdaily-store', version: 1 }
  )
);

export function isHabitComplete(habit: Habit, value: boolean | number | undefined) {
  return habit.type === 'boolean' ? value === true : Number(value ?? 0) >= habit.target;
}

export function habitStreak(habit: Habit, logs: DevDailyState['logs']) {
  let streak = 0;
  for (let offset = 0; offset < 365; offset += 1) {
    const complete = isHabitComplete(habit, logs[todayString(-offset)]?.habits?.[habit.id]);
    if (!complete && offset > 0) break;
    if (complete) streak += 1;
  }
  return streak;
}
