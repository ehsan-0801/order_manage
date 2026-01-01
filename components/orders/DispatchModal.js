'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useCourierStore } from '@/stores/courierStore';
import { useOrderStore } from '@/stores/orderStore';
import { COURIER_SERVICE_LABELS } from '@/lib/constants';
import { Truck } from 'lucide-react';

export default function DispatchModal({ open, onOpenChange, order }) {
  const { getActiveAccounts } = useCourierStore();
  const { dispatchOrder } = useOrderStore();
  const activeAccounts = getActiveAccounts();

  const [selectedAccount, setSelectedAccount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDispatch = async () => {
    if (!selectedAccount) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const account = activeAccounts.find((a) => a.id === selectedAccount);
    
    dispatchOrder(order.id, {
      courier: account.courier,
      trackingId: `TRK-${Math.floor(Math.random() * 1000000)}`, // Mock tracking ID
    });

    setIsSubmitting(false);
    onOpenChange(false);
    setSelectedAccount('');
  };

  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Dispatch Order #{order.id}</DialogTitle>
          <DialogDescription>
            Select a courier service to dispatch this order.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Order Summary</h4>
            <div className="text-sm text-muted-foreground">
              <p>Customer: {order.customerName}</p>
              <p>Amount: ৳{order.codAmount}</p>
              <p>Address: {order.address}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="courier-account">Select Courier Account</Label>
            <Select
              value={selectedAccount}
              onValueChange={setSelectedAccount}
            >
              <SelectTrigger id="courier-account">
                <SelectValue placeholder="Select a courier..." />
              </SelectTrigger>
              <SelectContent>
                {activeAccounts.length === 0 ? (
                  <SelectItem value="none" disabled>
                    No active courier accounts found
                  </SelectItem>
                ) : (
                  activeAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4" />
                        <span>{COURIER_SERVICE_LABELS[account.courier]}</span>
                        <span className="text-muted-foreground text-xs">
                          ({account.accountLabel})
                        </span>
                      </div>
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {activeAccounts.length === 0 && (
              <p className="text-xs text-red-500">
                Please add an active courier account in the Couriers page first.
              </p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleDispatch} 
            disabled={!selectedAccount || isSubmitting}
          >
            {isSubmitting ? 'Dispatching...' : 'Dispatch Order'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
