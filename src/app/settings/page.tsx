'use client';

import { ChangeEvent, useRef, useState } from 'react';
import { Download, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DevDailyData, useDevDailyStore } from '@/stores/useDevDailyStore';

type BackupFile = { app: 'DevDaily'; formatVersion: number; exportedAt: string; data: DevDailyData };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isBackupData(value: unknown): value is DevDailyData {
  if (!isRecord(value) || !Array.isArray(value.tasks) || !Array.isArray(value.habits) || !Array.isArray(value.focusSessions) || !isRecord(value.logs) || !isRecord(value.reflections)) return false;
  return value.tasks.every((task) => isRecord(task) && typeof task.id === 'string' && typeof task.title === 'string')
    && value.habits.every((habit) => isRecord(habit) && typeof habit.id === 'string' && typeof habit.name === 'string' && (habit.type === 'boolean' || habit.type === 'numeric') && typeof habit.target === 'number')
    && value.focusSessions.every((session) => isRecord(session) && typeof session.id === 'string' && typeof session.date === 'string' && typeof session.durationMinutes === 'number')
    && Object.values(value.reflections).every((reflection) => isRecord(reflection) && typeof reflection.date === 'string');
}

function readBackup(value: unknown): DevDailyData | null {
  if (!isRecord(value)) return null;
  if ('data' in value) {
    if (value.app !== 'DevDaily' || typeof value.formatVersion !== 'number' || !isBackupData(value.data)) return null;
    return value.data;
  }
  return isBackupData(value) ? value : null;
}

export default function SettingsPage() {
  const state = useDevDailyStore();
  const replaceData = useDevDailyStore((store) => store.replaceData);
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const exportData = () => {
    const data: DevDailyData = { tasks: state.tasks, habits: state.habits, logs: state.logs, reflections: state.reflections, focusSessions: state.focusSessions };
    const backup: BackupFile = { app: 'DevDaily', formatVersion: 1, exportedAt: new Date().toISOString(), data };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `devdaily-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setError('');
    setMessage('Backup downloaded successfully.');
  };

  const importData = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setMessage('');
    setError('');
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const data = readBackup(parsed);
      if (!data) throw new Error('This is not a valid DevDaily backup file.');
      const confirmed = window.confirm('Importing this backup will replace all current DevDaily data. Continue?');
      if (!confirmed) return;
      replaceData(data);
      setMessage(`Backup imported: ${data.tasks.length} tasks, ${data.habits.length} habits, and ${data.focusSessions.length} focus sessions.`);
    } catch (importError) {
      setError(importError instanceof Error ? importError.message : 'Unable to import this backup file.');
    }
  };

  const clearData = () => { if (window.confirm('Clear all DevDaily planner, habit, focus, and reflection data?')) { window.localStorage.removeItem('devdaily-store'); window.location.reload(); } };

  return <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6"><header><h1 className="text-3xl font-bold">Settings</h1><p className="mt-1 text-muted-foreground">DevDaily is local-only. Your data stays in this browser.</p></header><Card><CardHeader><CardTitle className="text-base">Backup and restore</CardTitle></CardHeader><CardContent className="space-y-3"><p className="text-sm text-muted-foreground">Download a backup file to keep your local data safe, or restore a previous DevDaily backup.</p><div className="flex flex-wrap gap-3"><Button variant="outline" onClick={exportData}><Download className="mr-2 h-4 w-4" />Export backup</Button><Button variant="outline" onClick={() => inputRef.current?.click()}><Upload className="mr-2 h-4 w-4" />Import backup</Button><input ref={inputRef} type="file" accept="application/json,.json" className="hidden" onChange={importData} /></div>{message && <p className="text-sm text-primary">{message}</p>}{error && <p className="text-sm text-destructive">{error}</p>}</CardContent></Card><Card><CardHeader><CardTitle className="text-base">Your data</CardTitle></CardHeader><CardContent><Button variant="destructive" onClick={clearData}><Trash2 className="mr-2 h-4 w-4" />Clear local data</Button></CardContent></Card></div>;
}
