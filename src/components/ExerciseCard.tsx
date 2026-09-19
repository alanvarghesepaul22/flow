import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Edit, Trash2, GripVertical } from 'lucide-react';
import { Exercise } from '@/types';
import { formatDuration } from '@/lib/formatters';

interface DragHandleProps {
  [key: string]: unknown;
}

interface ExerciseCardProps {
  exercise: Exercise;
  onEdit: () => void;
  onDelete: () => void;
  showDragHandle?: boolean;
  dragHandleProps?: DragHandleProps;
}

export function ExerciseCard({
  exercise,
  onEdit,
  onDelete,
  showDragHandle = false,
  dragHandleProps
}: ExerciseCardProps) {
  return (
    <Card className="mb-2">
      <CardContent className="p-2.5 sm:p-3">
        <div className="flex items-center justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {showDragHandle && (
              <div
                {...dragHandleProps}
                className="touch-none flex min-h-8 min-w-8 cursor-grab select-none items-center justify-center rounded p-1 hover:bg-slate-700/20 active:cursor-grabbing active:bg-slate-700/30"
              >
                <GripVertical className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1">
              <h3 className="truncate text-base font-semibold">{exercise.name}</h3>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Work: {formatDuration(exercise.workDuration)} | Rest: {formatDuration(exercise.restDuration)} | Sets: {exercise.sets}
              </div>
            </div>
          </div>
          <div className="flex shrink-0 gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={onEdit}
              className="hover:bg-slate-700/20 hover:backdrop-blur-sm transition-all duration-200"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive hover:bg-slate-700/20 hover:backdrop-blur-sm transition-all duration-200"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Exercise</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to remove &quot;{exercise.name}&quot; from your Flow routine? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
