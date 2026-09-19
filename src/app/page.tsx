'use client';

import Link from 'next/link';
import { ArrowRight, ListChecks, Timer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useDevDailyStore } from '@/stores/useDevDailyStore';

export default function DashboardPage() {
  const { tasks } = useDevDailyStore();
  const now = new Date().toTimeString().slice(0, 5);
  const currentTask = tasks.find((task) => !task.completed && task.startTime <= now && task.endTime >= now);

  return <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-muted-foreground">{new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).format(new Date())}</p><h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Your day, intentionally.</h1><p className="mt-2 text-muted-foreground">Plan the work, protect the focus.</p></div><div className="flex gap-2"><Button asChild><Link href="/focus">Start Focus</Link></Button><Button variant="outline" asChild><Link href="/planner">Plan Day</Link></Button></div></header>
    <section className="grid gap-4">
      <Card><CardHeader className="flex-row items-center justify-between"><CardTitle className="flex items-center gap-2 text-base"><Timer className="h-4 w-4 text-primary" />Active time block</CardTitle><Button variant="ghost" size="sm" asChild><Link href="/planner">View planner <ArrowRight className="ml-1 h-3 w-3" /></Link></Button></CardHeader><CardContent>{currentTask ? <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 sm:p-4"><div className="mb-2 flex items-center justify-between text-xs text-muted-foreground"><span className="rounded bg-primary/15 px-2 py-1 text-primary">{currentTask.category}</span><span>{currentTask.startTime} – {currentTask.endTime}</span></div><h2 className="text-base font-semibold sm:text-lg">{currentTask.title}</h2>{currentTask.notes && <p className="mt-1 text-sm text-muted-foreground">{currentTask.notes}</p>}</div> : <Empty message="No active block right now." action="Schedule a block" href="/planner" />}</CardContent></Card>
      <Card><CardHeader className="flex-row items-center justify-between"><CardTitle className="flex items-center gap-2 text-base"><ListChecks className="h-4 w-4 text-primary" />Today&apos;s checklist</CardTitle><Button variant="outline" size="sm" asChild><Link href="/planner">Manage</Link></Button></CardHeader><CardContent className="space-y-2">{tasks.slice(0, 5).map((task) => <div key={task.id} className="flex items-center gap-2 rounded-md border p-2 text-sm sm:gap-3 sm:p-3"><span className={task.completed ? 'text-primary' : 'text-muted-foreground'}>{task.completed ? '●' : '○'}</span><span className={task.completed ? 'flex-1 text-muted-foreground line-through' : 'flex-1'}>{task.title}</span><span className="text-xs text-muted-foreground">{task.startTime}</span></div>)}{!tasks.length && <Empty message="No tasks planned yet." action="Add your first task" href="/planner" />}</CardContent></Card>
    </section>
  </div>;
}

function Empty({ message, action, href }: { message: string; action: string; href: string }) { return <div className="py-6 text-center"><p className="text-sm text-muted-foreground">{message}</p><Button variant="link" size="sm" asChild><Link href={href}>{action} <ArrowRight className="ml-1 h-3 w-3" /></Link></Button></div>; }
