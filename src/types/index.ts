export interface Exercise {
  id: string;
  name: string;
  workDuration: number; // in seconds
  restDuration: number; // in seconds
  sets: number;
}

export interface WorkoutSession {
  id: string;
  date: Date;
  totalDuration: number; // in seconds
  exercises: Exercise[];
}

export type WorkoutPhase = 'prep' | 'work' | 'rest' | 'completed';

export interface WorkoutState {
  isActive: boolean;
  currentExerciseIndex: number;
  currentSet: number;
  phase: WorkoutPhase;
  timeRemaining: number;
  totalTime: number;
}