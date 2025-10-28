'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { ExerciseList } from '@/components/ExerciseList';
import { AddExerciseDialog } from '@/components/AddExerciseDialog';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Exercise } from '@/types';

export default function RoutinesPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);

  const handleAddExercise = () => {
    setEditingExercise(null);
    setIsAddDialogOpen(true);
  };

  const handleEditExercise = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setIsAddDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setIsAddDialogOpen(open);
    if (!open) {
      setEditingExercise(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="Flow - Workouts"
        subtitle="Create and manage your exercise routines"
        actions={
          <Button onClick={handleAddExercise} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Exercise
          </Button>
        }
      />
      <main className="p-4">
        <ExerciseList onEditExercise={handleEditExercise} />
      </main>
      <AddExerciseDialog
        open={isAddDialogOpen}
        onOpenChange={handleDialogClose}
        exercise={editingExercise || undefined}
      />
    </div>
  );
}
