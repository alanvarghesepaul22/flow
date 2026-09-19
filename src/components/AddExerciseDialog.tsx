'use client';

import { useState } from 'react';
import { useExercisesStore } from '@/stores/useExercisesStore';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Exercise } from '@/types';

interface AddExerciseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exercise?: Exercise;
}

export function AddExerciseDialog({ open, onOpenChange, exercise }: AddExerciseDialogProps) {
  const [name, setName] = useState(exercise?.name || '');
  const [workDuration, setWorkDuration] = useState(exercise?.workDuration?.toString() || '30');
  const [restDuration, setRestDuration] = useState(exercise?.restDuration?.toString() || '15');
  const [sets, setSets] = useState(exercise?.sets?.toString() || '3');

  const addExercise = useExercisesStore((state) => state.addExercise);
  const updateExercise = useExercisesStore((state) => state.updateExercise);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const exerciseData = {
      name: name.trim(),
      workDuration: parseInt(workDuration) || 30,
      restDuration: parseInt(restDuration) || 15,
      sets: parseInt(sets) || 3,
    };

    if (exercise) {
      updateExercise(exercise.id, exerciseData);
    } else {
      addExercise(exerciseData);
    }

    // Reset form
    setName('');
    setWorkDuration('30');
    setRestDuration('15');
    setSets('3');
    onOpenChange(false);
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset form when closing
      setName(exercise?.name || '');
      setWorkDuration(exercise?.workDuration?.toString() || '30');
      setRestDuration(exercise?.restDuration?.toString() || '15');
      setSets(exercise?.sets?.toString() || '3');
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{exercise ? 'Edit Exercise' : 'Add Exercise to Flow'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Exercise Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Push-ups, Squats, Burpees"
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="work">Work (sec)</Label>
              <Input
                id="work"
                type="number"
                min="1"
                value={workDuration}
                onChange={(e) => setWorkDuration(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rest">Rest (sec)</Label>
              <Input
                id="rest"
                type="number"
                min="0"
                value={restDuration}
                onChange={(e) => setRestDuration(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sets">Sets</Label>
              <Input
                id="sets"
                type="number"
                min="1"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {exercise ? 'Update' : 'Add'} Exercise
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
