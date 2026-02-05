import { Send, History, RefreshCw, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuickActionsProps {
  onTransferClick: () => void;
}

export function QuickActions({ onTransferClick }: QuickActionsProps) {
  const actions = [
    {
      icon: Send,
      label: 'Send Money',
      description: 'Transfer to user',
      onClick: onTransferClick,
      primary: true,
    },
    {
      icon: Plus,
      label: 'Add Money',
      description: 'Coming soon',
      onClick: () => {},
      disabled: true,
    },
    {
      icon: RefreshCw,
      label: 'Request',
      description: 'Coming soon',
      onClick: () => {},
      disabled: true,
    },
    {
      icon: History,
      label: 'History',
      description: 'View all',
      onClick: () => document.getElementById('transactions')?.scrollIntoView({ behavior: 'smooth' }),
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant={action.primary ? 'default' : 'outline'}
            className={`h-auto flex-col gap-2 p-4 rounded-xl transition-all ${
              action.primary
                ? 'shadow-card hover:shadow-elevated'
                : 'bg-card hover:bg-accent'
            } ${action.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={action.onClick}
            disabled={action.disabled}
          >
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                action.primary
                  ? 'bg-primary-foreground/20'
                  : 'bg-secondary'
              }`}
            >
              <action.icon
                className={`h-5 w-5 ${
                  action.primary ? 'text-primary-foreground' : 'text-foreground'
                }`}
              />
            </div>
            <div className="text-center">
              <p className={`text-sm font-medium ${
                action.primary ? 'text-primary-foreground' : ''
              }`}>
                {action.label}
              </p>
              <p className={`text-xs ${
                action.primary ? 'text-primary-foreground/60' : 'text-muted-foreground'
              }`}>
                {action.description}
              </p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
