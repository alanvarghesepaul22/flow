'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, Dumbbell, Gauge, Home, ListChecks, Settings, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';
import { useDevDailyStore } from '@/stores/useDevDailyStore';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/planner', label: 'Planner', icon: CalendarDays },
  { href: '/habits', label: 'Habits', icon: ListChecks },
  { href: '/focus', label: 'Focus', icon: Timer },
  { href: '/fitness', label: 'Fitness', icon: Dumbbell },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const migrateLegacyData = useDevDailyStore((state) => state.migrateLegacyData);

  useEffect(() => migrateLegacyData(), [migrateLegacyData]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-border bg-sidebar p-5 lg:block">
        <Link href="/" className="mb-10 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <Gauge className="h-5 w-5" />
          </span>
          <span><span className="block text-lg font-bold">DevDaily</span><span className="text-xs text-muted-foreground">Plan. Focus. Move.</span></span>
        </Link>
        <nav className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return <Link key={href} href={href} className={cn('flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors', active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground')}><Icon className="h-4 w-4" />{label}</Link>;
          })}
        </nav>
      </aside>
      <main className="relative pb-20 lg:pl-64 lg:pb-0"><Link href="/settings" className="fixed right-4 top-4 z-50 flex rounded-md bg-background/80 p-2 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground sm:right-6 sm:top-5" aria-label="Open settings" title="Settings"><Settings className="h-5 w-5" /></Link>{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-sidebar/95 p-2 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
          {navItems.slice(0, 5).map(({ href, label, icon: Icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return <Link key={href} href={href} className={cn('flex flex-col items-center gap-1 rounded-md px-1 py-2 text-[10px]', active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}><Icon className="h-4 w-4" />{label}</Link>;
          })}
        </div>
      </nav>
    </div>
  );
}
