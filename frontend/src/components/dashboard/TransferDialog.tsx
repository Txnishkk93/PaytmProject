import { useState } from 'react';
import { api } from '@/services/api';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TransferDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  currentBalance: number;
}

export function TransferDialog({
  isOpen,
  onClose,
  onSuccess,
  currentBalance,
}: TransferDialogProps) {
  const [recipientId, setRecipientId] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const formatBalance = (balance: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(balance);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const recipientIdNum = parseInt(recipientId);
    const amountNum = parseFloat(amount);

    if (!recipientId || isNaN(recipientIdNum)) {
      toast({
        title: 'Error',
        description: 'Please enter a valid recipient ID',
        variant: 'destructive',
      });
      return;
    }

    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      toast({
        title: 'Error',
        description: 'Please enter a valid amount',
        variant: 'destructive',
      });
      return;
    }

    if (amountNum > currentBalance) {
      toast({
        title: 'Insufficient Balance',
        description: 'You do not have enough balance for this transfer',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      await api.transfer(recipientIdNum, amountNum);
      setIsSuccess(true);
      toast({
        title: 'Transfer Successful!',
        description: `${formatBalance(amountNum)} sent to User #${recipientIdNum}`,
      });
      setTimeout(() => {
        setIsSuccess(false);
        setRecipientId('');
        setAmount('');
        onSuccess();
      }, 1500);
    } catch (error) {
      toast({
        title: 'Transfer Failed',
        description: error instanceof Error ? error.message : 'Failed to complete transfer',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setRecipientId('');
      setAmount('');
      setIsSuccess(false);
      onClose();
    }
  };

  const quickAmounts = [100, 500, 1000, 2000];

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Send Money
          </DialogTitle>
          <DialogDescription>
            Transfer money instantly to any user
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-8 flex flex-col items-center gap-4 animate-scale-in">
            <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-lg">Transfer Complete!</p>
              <p className="text-sm text-muted-foreground">
                {formatBalance(parseFloat(amount))} sent successfully
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Available Balance */}
            <div className="p-4 rounded-xl bg-secondary/50 border border-border/50">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-2xl font-bold">{formatBalance(currentBalance)}</p>
            </div>

            {/* Recipient ID */}
            <div className="space-y-2">
              <Label htmlFor="recipientId">Recipient User ID</Label>
              <Input
                id="recipientId"
                type="number"
                placeholder="Enter user ID (e.g., 2)"
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="h-12"
                disabled={isLoading}
              />
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Enter the numeric ID of the recipient
              </p>
            </div>

            {/* Amount */}
            <div className="space-y-3">
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-14 text-2xl font-semibold text-center"
                disabled={isLoading}
                min="1"
                step="0.01"
              />
              
              {/* Quick Amount Buttons */}
              <div className="flex gap-2">
                {quickAmounts.map((quickAmount) => (
                  <Button
                    key={quickAmount}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setAmount(quickAmount.toString())}
                    disabled={isLoading || quickAmount > currentBalance}
                  >
                    ₹{quickAmount}
                  </Button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12"
              disabled={isLoading || !recipientId || !amount}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send {amount ? formatBalance(parseFloat(amount) || 0) : 'Money'}
                </>
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
