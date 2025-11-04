'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useExercisesStore } from '@/stores/useExercisesStore';
import { useWorkoutStore } from '@/stores/useWorkoutStore';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { X } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';
import { formatTimeRemaining } from '@/lib/formatters';

export default function WorkoutPage() {
  const router = useRouter();
  const exercises = useExercisesStore((state) => state.exercises);
  const workout = useWorkoutStore();
  const addSession = useHistoryStore((state) => state.addSession);
  const { playBeep, playBell, playChime } = useAudio();

  const startTimeRef = useRef<Date | null>(null);

  const completeWorkout = useCallback(() => {
    const currentStartTime = startTimeRef.current;
    if (!currentStartTime) return;

    const endTime = new Date();
    const totalDuration = Math.floor((endTime.getTime() - currentStartTime.getTime()) / 1000);

    const session = {
      id: Date.now().toString(),
      date: new Date(),
      totalDuration,
      exercises: [...exercises],
    };

    addSession(session);
    workout.endWorkout();
    router.push('/history');
  }, [exercises, addSession, workout, router]);

  const handlePhaseComplete = useCallback(() => {
    workout.nextPhase(exercises);
  }, [workout, exercises]);

  useEffect(() => {
    if (exercises.length === 0) {
      router.push('/');
      return;
    }

    if (!workout.isActive) {
      workout.startWorkout(exercises);
      startTimeRef.current = new Date();
    }
  }, [exercises, workout, router]);

  useEffect(() => {
    if (!workout.isActive) return;

    const timer = setInterval(() => {
      if (workout.timeRemaining > 0) {
        workout.decrementTime();
      } else {
        // Phase completed, move to next
        handlePhaseComplete();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [workout, handlePhaseComplete]);

  useEffect(() => {
    if (workout.phase === 'completed') {
      completeWorkout();
    }
  }, [workout.phase, completeWorkout]);

  useEffect(() => {
    if (workout.phase === 'work') {
      playBeep();
    } else if (workout.phase === 'prep') {
      playChime();
    } else if (workout.phase === 'rest' || workout.phase === 'completed') {
      playBell();
    }
  }, [workout.phase, playBeep, playBell, playChime]);

  const handleEndWorkout = () => {
    workout.endWorkout();
    router.push('/');
  };

  if (exercises.length === 0) {
    return null;
  }

  const currentExercise = exercises[workout.currentExerciseIndex];
  const progress = ((workout.totalTime - workout.timeRemaining) / workout.totalTime) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            {workout.phase === 'prep' && 'Get Ready!'}
            {workout.phase === 'work' && currentExercise?.name}
            {workout.phase === 'rest' && 'Rest'}
            {workout.phase === 'completed' && 'Flow Complete!'}
          </h1>
          {workout.phase !== 'completed' && (
            <p className="text-xl text-muted-foreground">
              {workout.phase === 'prep' && 'Prepare for your workout'}
              {workout.phase === 'work' && `Set ${workout.currentSet} of ${currentExercise?.sets}`}
              {workout.phase === 'rest' && 'Take a break'}
            </p>
          )}
        </div>

        {workout.phase !== 'completed' && (
          <>
            <div className="text-8xl font-mono font-bold mb-8">
              {formatTimeRemaining(workout.timeRemaining)}
            </div>

            <Progress value={progress} className="w-full max-w-md mb-8" />

            <Button
              variant="outline"
              size="lg"
              onClick={handleEndWorkout}
              className="absolute top-4 right-4"
            >
              <X className="h-4 w-4 mr-2" />
              End Workout
            </Button>
          </>
        )}

        {workout.phase === 'completed' && (
          <div className="text-center">
            <p className="text-lg mb-4">Great job! Your Flow session is complete.</p>
            <Button onClick={() => router.push('/history')}>
              View History
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}