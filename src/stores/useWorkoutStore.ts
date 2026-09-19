import { create } from 'zustand';
import { WorkoutState, WorkoutPhase, Exercise } from '@/types';

interface WorkoutStore extends WorkoutState {
  startWorkout: (exercises: Exercise[]) => void;
  nextPhase: (exercises: Exercise[]) => void;
  decrementTime: () => void;
  endWorkout: () => void;
  reset: () => void;
}

const initialState: WorkoutState = {
  isActive: false,
  currentExerciseIndex: 0,
  currentSet: 1,
  phase: 'prep',
  timeRemaining: 5, // 5 seconds prep
  totalTime: 5,
};

export const useWorkoutStore = create<WorkoutStore>((set, get) => ({
  ...initialState,
  startWorkout: (exercises) => {
    const firstExercise = exercises[0];
    if (!firstExercise) return;
    set({
      isActive: true,
      phase: 'prep',
      timeRemaining: 5,
      totalTime: 5,
      currentExerciseIndex: 0,
      currentSet: 1,
    });
  },
  nextPhase: (exercises) => {
    const state = get();
    const currentExercise = exercises[state.currentExerciseIndex];
    if (!currentExercise) return;

    let newPhase: WorkoutPhase = state.phase;
    let newTimeRemaining = 0;
    let newTotalTime = 0;
    let newSet = state.currentSet;
    let newExerciseIndex = state.currentExerciseIndex;

    if (state.phase === 'prep') {
      newPhase = 'work';
      newTimeRemaining = currentExercise.workDuration;
      newTotalTime = currentExercise.workDuration;
    } else if (state.phase === 'work') {
      if (state.currentSet < currentExercise.sets) {
        newPhase = 'rest';
        newTimeRemaining = currentExercise.restDuration;
        newTotalTime = currentExercise.restDuration;
        newSet = state.currentSet + 1;
      } else {
        // Exercise completed
        if (state.currentExerciseIndex < exercises.length - 1) {
          newPhase = 'prep';
          newTimeRemaining = 5;
          newTotalTime = 5;
          newExerciseIndex = state.currentExerciseIndex + 1;
          newSet = 1;
        } else {
          newPhase = 'completed';
        }
      }
    } else if (state.phase === 'rest') {
      newPhase = 'work';
      newTimeRemaining = currentExercise.workDuration;
      newTotalTime = currentExercise.workDuration;
    }

    set({
      phase: newPhase,
      timeRemaining: newTimeRemaining,
      totalTime: newTotalTime,
      currentSet: newSet,
      currentExerciseIndex: newExerciseIndex,
    });
  },
  decrementTime: () => set((state) => ({ timeRemaining: Math.max(0, state.timeRemaining - 1) })),
  endWorkout: () => set({ ...initialState }),
  reset: () => set({ ...initialState }),
}));
