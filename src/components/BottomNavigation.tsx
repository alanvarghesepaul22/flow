'use client';

import { Home, Play, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Routines', icon: Home },
  { href: '/workout', label: 'Flow', icon: Play },
  { href: '/history', label: 'History', icon: History },
];

export function BottomNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Button
              key={item.href}
              variant={isActive ? 'default' : 'ghost'}
              size="sm"
              onClick={() => router.push(item.href)}
              className="flex flex-col items-center gap-1 h-auto py-2"
            >
              <Icon className="h-4 w-4" />
              <span className="text-xs">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}