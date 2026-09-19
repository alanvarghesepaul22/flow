'use client';

import { useState } from 'react';
import { Award, BookOpen, Flame, Save, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { habitStreak, todayString, useDevDailyStore } from '@/stores/useDevDailyStore';

export default function InsightsPage() {
  const { habits, logs, focusSessions, reflections, saveReflection } = useDevDailyStore();
  const today = reflections[todayString()];
  const [form, setForm] = useState({ qWentWell: today?.qWentWell ?? '', qDistractions: today?.qDistractions ?? '', qAchievement: today?.qAchievement ?? '', qPriority: today?.qPriority ?? '' });
  const [saved, setSaved] = useState(false);
  const weeklyMinutes = focusSessions.filter((session) => session.date >= todayString(-6)).reduce((sum, session) => sum + session.durationMinutes, 0);
  const bestHabit = habits.length ? [...habits].sort((a, b) => habitStreak(b, logs) - habitStreak(a, logs))[0] : null;
  const save = (event: React.FormEvent) => { event.preventDefault(); saveReflection(form); setSaved(true); window.setTimeout(() => setSaved(false), 2500); };
  return <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6"><header><h1 className="text-3xl font-bold">Insights & reflection</h1><p className="mt-1 text-muted-foreground">Review the week, learn from it, and choose tomorrow&apos;s priority.</p></header><div className="grid gap-4 sm:grid-cols-3"><Stat icon={<TrendingUp />} label="Deep work this week" value={`${(weeklyMinutes / 60).toFixed(1)}h`} /><Stat icon={<Flame />} label="Strongest current streak" value={bestHabit ? `${habitStreak(bestHabit, logs)} days` : '—'} /><Stat icon={<BookOpen />} label="Journal entries" value={String(Object.keys(reflections).length)} /></div><div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]"><Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><BookOpen className="h-4 w-4 text-primary" />Today&apos;s reflection</CardTitle></CardHeader><CardContent><form onSubmit={save} className="space-y-4">{([['qWentWell', 'What went well today?'], ['qDistractions', 'What distracted you?'], ['qAchievement', 'Biggest achievement?'], ['qPriority', 'Tomorrow&apos;s top priority?']] as const).map(([key, label]) => <label key={key} className="block space-y-2 text-sm"><span className="font-medium" dangerouslySetInnerHTML={{ __html: label }} /><Textarea rows={2} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>)}<div className="flex items-center justify-between"><span className="text-sm text-primary">{saved ? 'Saved successfully.' : ''}</span><Button type="submit"><Save className="mr-2 h-4 w-4" />Save reflection</Button></div></form></CardContent></Card><Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Award className="h-4 w-4 text-primary" />Habit consistency</CardTitle></CardHeader><CardContent className="space-y-3">{habits.map((habit) => { const streak = habitStreak(habit, logs); return <div key={habit.id} className="flex items-center justify-between rounded-md border p-3"><span className="text-sm">{habit.name}</span><span className="font-mono text-sm text-primary">{streak}d streak</span></div>; })}{!habits.length && <p className="py-8 text-center text-sm text-muted-foreground">Complete some habits to see consistency insights.</p>}</CardContent></Card></div></div>;
}
function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) { return <Card><CardContent className="p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><span className="text-primary">{icon}</span>{label}</div><p className="mt-3 text-2xl font-bold">{value}</p></CardContent></Card>; }
