'use client';

import { PageHeader } from '@/components/PageHeader';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/button';
import { Home, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="Flow - Page Not Found"
        subtitle="The page you're looking for doesn't exist"
      />
      <main className="p-4">
        <EmptyState
          icon={<Search className="h-12 w-12 text-muted-foreground" />}
          title="404 - Page Not Found"
          description="Sorry, we couldn't find the page you were looking for. It might have been moved, deleted, or you entered the wrong URL."
          action={
            <Button onClick={() => router.push('/')} variant="default">
              <Home className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          }
        />
      </main>
    </div>
  );
}