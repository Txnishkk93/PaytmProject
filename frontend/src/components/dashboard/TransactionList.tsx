import { Transaction } from '@/services/api';
import { ArrowDownLeft, ArrowUpRight, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface TransactionListProps {
  transactions: Transaction[];
  isLoading: boolean;
  currentUserId: number;
}

export function TransactionList({ transactions, isLoading, currentUserId }: TransactionListProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div id="transactions" className="space-y-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-5 w-20" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="transactions" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <span className="text-sm text-muted-foreground">
          {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 rounded-xl bg-card border border-border/50">
          <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
            <ArrowUpRight className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-center">
            No transactions yet
          </p>
          <p className="text-sm text-muted-foreground/70 text-center mt-1">
            Send money to see your transactions here
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {transactions.map((transaction, index) => {
            const isCredit = transaction.type === 'credit';
            return (
              <div
                key={`${transaction.date}-${transaction.amount}-${index}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-border transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                    isCredit ? 'bg-success/10' : 'bg-destructive/10'
                  }`}
                >
                  {isCredit ? (
                    <ArrowDownLeft className="h-5 w-5 text-success" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5 text-destructive" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {isCredit
                      ? `From User #${transaction.from}`
                      : `To User #${transaction.to}`}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(transaction.date)}
                  </p>
                </div>

                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      isCredit ? 'text-success' : 'text-foreground'
                    }`}
                  >
                    {isCredit ? '+' : '-'}{formatAmount(transaction.amount)}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {transaction.type}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
