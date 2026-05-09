import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreditCard, Phone, Smartphone, ShieldCheck } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="text-blue-600" /> App Subscription
          </DialogTitle>
          <DialogDescription>
            To continue using K-SOPE, a small maintenance fee is required.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
            <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Amount Due</p>
            <div className="flex items-baseline justify-center gap-2 mt-1">
              <span className="text-3xl font-bold text-slate-900">$1.00</span>
              <span className="text-slate-400">or</span>
              <span className="text-3xl font-bold text-blue-600">100 KES</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-2 rounded-lg"><Smartphone className="text-emerald-600" /></div>
              <div>
                <p className="font-bold text-sm">M-PESA Payment</p>
                <p className="text-sm text-slate-600">Send to: <span className="font-mono font-bold text-slate-900">0745538734</span></p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-2 rounded-lg"><ShieldCheck className="text-blue-600" /></div>
              <div>
                <p className="font-bold text-sm">Official Account</p>
                <p className="text-sm text-slate-600">Payment goes directly to the developer for app maintenance.</p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="w-full">Later</Button>
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Confirm Payment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};