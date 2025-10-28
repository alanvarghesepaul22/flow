import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Exercise } from '@/types';

interface ExercisesState {
  exercises: Exercise[];
  addExercise: (exercise: Omit<Exercise, 'id'>) => void;
  updateExercise: (id: string, exercise: Partial<Exercise>) => void;
  deleteExercise: (id: string) => void;
  reorderExercises: (fromIndex: number, toIndex: number) => void;
}

export const useExercisesStore = create<ExercisesState>()(
  persist(
    (set) => ({
      exercises: [],
      addExercise: (exercise) =>
        set((state) => ({
          exercises: [
            ...state.exercises,
            { ...exercise, id: Date.now().toString() },
          ],
        })),
      updateExercise: (id, updatedExercise) =>
        set((state) => ({
          exercises: state.exercises.map((ex) =>
            ex.id === id ? { ...ex, ...updatedExercise } : ex
          ),
        })),
      deleteExercise: (id) =>
        set((state) => ({
          exercises: state.exercises.filter((ex) => ex.id !== id),
        })),
      reorderExercises: (fromIndex, toIndex) =>
        set((state) => {
          const exercises = [...state.exercises];
          const [removed] = exercises.splice(fromIndex, 1);
          exercises.splice(toIndex, 0, removed);
          return { exercises };
        }),
    }),
    {
      name: 'exercises-storage',
    }
  )
);