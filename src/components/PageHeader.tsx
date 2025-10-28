import { ReactNode } from 'react';
import { Timer } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  showLogo?: boolean;
}

export function PageHeader({ title, subtitle, actions, showLogo = true }: PageHeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 border-b border-border">
      <div className="flex items-center gap-3">
        {showLogo && (
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Timer className="h-5 w-5 text-primary-foreground" />
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}