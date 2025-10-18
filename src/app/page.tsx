'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/layout/header';
import { StockCard } from '@/components/stocks/stock-card';
import { allStocks, type Stock } from '@/lib/data';
import { Terminal } from 'lucide-react';

export default function Home() {
  const [watchlist, setWatchlist] = useState<Stock[]>(allStocks.slice(0, 3));
  const { toast } = useToast();

  const addStockToWatchlist = (ticker: string) => {
    if (watchlist.some((s) => s.ticker === ticker)) {
      toast({
        variant: 'default',
        title: 'Already in Watchlist',
        description: `${ticker} is already in your watchlist.`,
      });
      return;
    }

    const stockToAdd = allStocks.find((s) => s.ticker === ticker);
    if (stockToAdd) {
      setWatchlist([stockToAdd, ...watchlist]);
      toast({
        title: 'Stock Added',
        description: `${stockToAdd.name} (${ticker}) has been added to your watchlist.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Stock Not Found',
        description: `Could not find data for ticker ${ticker}.`,
      });
    }
  };

  const removeStockFromWatchlist = (ticker: string) => {
    setWatchlist(watchlist.filter((stock) => stock.ticker !== ticker));
    toast({
      title: 'Stock Removed',
      description: `${ticker} has been removed from your watchlist.`,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Header onAddStock={addStockToWatchlist} />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {watchlist.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {watchlist.map((stock) => (
              <StockCard key={stock.ticker} stock={stock} onRemove={removeStockFromWatchlist} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center h-[calc(100vh-12rem)]">
            <Terminal className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Your Watchlist is Empty</h3>
            <p className="mt-2 text-sm text-muted-foreground">Add stocks using the search bar above to start tracking.</p>
          </div>
        )}
      </main>
    </div>
  );
}
