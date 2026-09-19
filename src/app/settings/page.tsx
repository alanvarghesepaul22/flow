'use client';

import { Download, Moon, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDevDailyStore } from '@/stores/useDevDailyStore';

export default function SettingsPage() {
  const state = useDevDailyStore();
  const exportData = () => { const blob = new Blob([JSON.stringify({ tasks: state.tasks, habits: state.habits, logs: state.logs, reflections: state.reflections, focusSessions: state.focusSessions }, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `devdaily-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(url); };
  const clearData = () => { if (window.confirm('Clear all DevDaily planner, habit, focus, and reflection data?')) { window.localStorage.removeItem('devdaily-store'); window.location.reload(); } };
  return <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6"><header><h1 className="text-3xl font-bold">Settings</h1><p className="mt-1 text-muted-foreground">DevDaily is local-only. Your data stays in this browser.</p></header><Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Moon className="h-4 w-4 text-primary" />Appearance</CardTitle></CardHeader><CardContent><p className="text-sm text-muted-foreground">DevDaily currently uses the shared dark-first workspace theme.</p></CardContent></Card><Card><CardHeader><CardTitle className="text-base">Your data</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-3"><Button variant="outline" onClick={exportData}><Download className="mr-2 h-4 w-4" />Export JSON</Button><Button variant="destructive" onClick={clearData}><Trash2 className="mr-2 h-4 w-4" />Clear local data</Button></CardContent></Card></div>;
}
