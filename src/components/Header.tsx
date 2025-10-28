'use client';

import { Plus, Filter, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useExercisesStore } from '@/stores/useExercisesStore';

interface HeaderProps {
  title: string;
  onAdd?: () => void;
  onFilter?: () => void;
}

export function Header({ title, onAdd, onFilter }: HeaderProps) {
  const exercises = useExercisesStore((state) => state.exercises);

  return (
    <header className="flex items-center justify-between p-4 border-b border-border">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
          <Timer className="h-5 w-5 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold">{title}</h1>
      </div>
      <div className="flex gap-2">
        {onFilter && (
          <Button variant="ghost" size="icon" onClick={onFilter}>
            <Filter className="h-4 w-4" />
          </Button>
        )}
        {onAdd && (
          <Button
            variant="default"
            size="icon"
            onClick={onAdd}
            disabled={exercises.length === 0 && title === 'Workout'}
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>
    </header>
  );
}