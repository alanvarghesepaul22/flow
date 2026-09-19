'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, Plus } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ExerciseList } from '@/components/ExerciseList';
import { AddExerciseDialog } from '@/components/AddExerciseDialog';
import { Button } from '@/components/ui/button';
import { Exercise } from '@/types';
import { useExercisesStore } from '@/stores/useExercisesStore';

export default function FitnessRoutinesPage() {
  const [open, setOpen] = useState(false); const [editing, setEditing] = useState<Exercise | null>(null);
  const exerciseCount = useExercisesStore((state) => state.exercises.length);
  return <div className="min-h-screen bg-background"><PageHeader title="Fitness routines" subtitle="Build interval workouts and train with intention" actions={<div className="flex gap-2"><Button onClick={() => { setEditing(null); setOpen(true); }} size="sm" aria-label="Add exercise" title="Add exercise"><Plus className="h-4 w-4" /><span className="hidden sm:inline">Add exercise</span></Button>{exerciseCount > 0 && <Button asChild size="sm"><Link href="/workout"><Play className="h-4 w-4" /><span className="hidden sm:inline">Start workout</span></Link></Button>}</div>} /><main className="mx-auto max-w-5xl p-3 sm:p-4"><ExerciseList onEditExercise={(exercise) => { setEditing(exercise); setOpen(true); }} /></main><AddExerciseDialog open={open} onOpenChange={(value) => { setOpen(value); if (!value) setEditing(null); }} exercise={editing ?? undefined} /></div>;
}
