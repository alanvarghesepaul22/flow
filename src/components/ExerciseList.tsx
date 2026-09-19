'use client';

import { useExercisesStore } from '@/stores/useExercisesStore';
import { Exercise } from '@/types';
import { ExerciseCard } from '@/components/ExerciseCard';
import { EmptyState } from '@/components/EmptyState';
import { Dumbbell } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableExerciseCardProps {
  exercise: Exercise;
  onEdit: () => void;
  onDelete: () => void;
}

function SortableExerciseCard({ exercise, onEdit, onDelete }: SortableExerciseCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: exercise.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <ExerciseCard
        exercise={exercise}
        onEdit={onEdit}
        onDelete={onDelete}
        showDragHandle={true}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}

interface ExerciseListProps {
  onEditExercise: (exercise: Exercise) => void;
}

export function ExerciseList({ onEditExercise }: ExerciseListProps) {
  const exercises = useExercisesStore((state) => state.exercises);
  const deleteExercise = useExercisesStore((state) => state.deleteExercise);
  const reorderExercises = useExercisesStore((state) => state.reorderExercises);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleEdit = (exercise: Exercise) => {
    onEditExercise(exercise);
  };

  const handleDelete = (id: string) => {
    deleteExercise(id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = exercises.findIndex((exercise) => exercise.id === active.id);
      const newIndex = exercises.findIndex((exercise) => exercise.id === over.id);

      reorderExercises(oldIndex, newIndex);
    }
  };

  if (exercises.length === 0) {
    return (
      <EmptyState
        title="No exercises yet"
        description="Start building your Flow by adding your first exercise routine."
        icon={<Dumbbell className="h-12 w-12 text-muted-foreground" />}
      />
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={exercises.map(ex => ex.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {exercises.map((exercise) => (
            <SortableExerciseCard
              key={exercise.id}
              exercise={exercise}
              onEdit={() => handleEdit(exercise)}
              onDelete={() => handleDelete(exercise.id)}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
