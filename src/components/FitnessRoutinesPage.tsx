'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ExerciseList } from '@/components/ExerciseList';
import { AddExerciseDialog } from '@/components/AddExerciseDialog';
import { Button } from '@/components/ui/button';
import { Exercise } from '@/types';

export default function FitnessRoutinesPage() {
  const [open, setOpen] = useState(false); const [editing, setEditing] = useState<Exercise | null>(null);
  return <div className="min-h-screen bg-background"><PageHeader title="Fitness routines" subtitle="Build interval workouts and train with intention" actions={<Button onClick={() => { setEditing(null); setOpen(true); }} size="sm"><Plus className="mr-2 h-4 w-4" />Add exercise</Button>} /><main className="mx-auto max-w-5xl p-4"><ExerciseList onEditExercise={(exercise) => { setEditing(exercise); setOpen(true); }} /></main><AddExerciseDialog open={open} onOpenChange={(value) => { setOpen(value); if (!value) setEditing(null); }} exercise={editing ?? undefined} /></div>;
}
