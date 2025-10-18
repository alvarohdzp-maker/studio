'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AddStockFormProps = {
  onAddStock: (ticker: string) => void;
};

export function AddStockForm({ onAddStock }: AddStockFormProps) {
  const [ticker, setTicker] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticker.trim()) {
      onAddStock(ticker.trim().toUpperCase());
      setTicker('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm items-center space-x-2">
      <Input
        type="text"
        placeholder="Add ticker (e.g. TSLA)"
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        className="max-w-[120px] sm:max-w-xs"
        aria-label="Add stock by ticker"
      />
      <Button type="submit" size="sm">
        <Plus className="h-4 w-4 sm:mr-2" />
        <span className='hidden sm:inline'>Add</span>
      </Button>
    </form>
  );
}
