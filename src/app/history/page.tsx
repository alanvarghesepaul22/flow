'use client';

import { useHistoryStore } from '@/stores/useHistoryStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState } from '@/components/EmptyState';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { History, Trash2 } from 'lucide-react';
import { formatDate, formatDuration } from '@/lib/formatters';

export default function HistoryPage() {
  const sessions = useHistoryStore((state) => state.sessions);
  const clearHistory = useHistoryStore((state) => state.clearHistory);

  const handleClearHistory = () => {
    clearHistory();
  };

  if (sessions.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <PageHeader title="Workout History" subtitle="Track your fitness progress and achievements" />
        <main className="p-4">
          <EmptyState
            title="No workout sessions yet"
            description="Complete your first Flow session to see your progress and achievements here."
            icon={<History className="h-12 w-12 text-muted-foreground" />}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="Workout History"
        actions={
          <ConfirmDialog
            trigger={
              <Button variant="destructive" size="sm">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear History
              </Button>
            }
            title="Clear Flow History"
            description="Are you sure you want to clear all your Flow session history? This action cannot be undone."
            confirmText="Clear History"
            onConfirm={handleClearHistory}
          />
        }
      />
      <main className="p-4">
        <div className="space-y-4">
          {sessions.map((session) => (
            <Card key={session.id}>
              <CardHeader>
                <CardTitle className="text-lg">
                  {formatDate(session.date)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Duration: {formatDuration(session.totalDuration)}
                  </p>
                  <div>
                    <p className="text-sm font-medium mb-1">Exercises:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {session.exercises.map((exercise, index) => (
                        <li key={index}>
                          {exercise.name} - {exercise.sets} sets
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}