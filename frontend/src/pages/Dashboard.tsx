import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { api, Transaction } from '@/services/api';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { TransferDialog } from '@/components/dashboard/TransferDialog';
import { Button } from '@/components/ui/button';
import { Wallet, LogOut, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { user, logout, isAuthenticated, isLoading, refreshUser } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/signin');
    }
  }, [isAuthenticated, isLoading, navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchTransactions();
    }
  }, [isAuthenticated]);

  const fetchTransactions = async () => {
    setIsLoadingData(true);
    try {
      const data = await api.getTransactions();
      setTransactions(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch transactions',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleTransferSuccess = async () => {
    await refreshUser();
    await fetchTransactions();
    setIsTransferOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/signin');
    toast({
      title: 'Signed out',
      description: 'You have been successfully signed out.',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse-slow">
          <Wallet className="h-12 w-12 text-muted-foreground" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="container max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-foreground flex items-center justify-center">
              <Wallet className="h-4 w-4 text-background" />
            </div>
            <span className="font-semibold text-lg">PayFlow</span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{user?.username}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="h-9 w-9 rounded-full text-muted-foreground hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="space-y-1">
          <p className="text-muted-foreground">Welcome back,</p>
          <h1 className="text-3xl font-bold">{user?.username}</h1>
        </div>

        {/* Balance Card */}
        <BalanceCard balance={user?.balance || 0} />

        {/* Quick Actions */}
        <QuickActions onTransferClick={() => setIsTransferOpen(true)} />

        {/* Transactions */}
        <TransactionList 
          transactions={transactions} 
          isLoading={isLoadingData} 
          currentUserId={user?.id || 0}
        />
      </main>

      {/* Transfer Dialog */}
      <TransferDialog
        isOpen={isTransferOpen}
        onClose={() => setIsTransferOpen(false)}
        onSuccess={handleTransferSuccess}
        currentBalance={user?.balance || 0}
      />
    </div>
  );
}
