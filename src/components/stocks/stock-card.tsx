import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StockChart } from '@/components/stocks/stock-chart';
import { NewsSummaryDialog } from '@/components/stocks/news-summary-dialog';
import { TrendingUp, TrendingDown, XCircle } from 'lucide-react';
import type { Stock } from '@/lib/data';

type StockCardProps = {
  stock: Stock;
  onRemove: (ticker: string) => void;
};

export function StockCard({ stock, onRemove }: StockCardProps) {
  const isPositive = stock.change >= 0;

  return (
    <Card className="flex flex-col transition-all hover:shadow-lg">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Image
            src={stock.logoUrl}
            alt={`${stock.name} logo`}
            width={48}
            height={48}
            className="rounded-full border"
            data-ai-hint="company logo"
          />
          <div>
            <CardTitle>{stock.ticker}</CardTitle>
            <CardDescription className="w-24 truncate sm:w-auto">{stock.name}</CardDescription>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-2xl font-bold">${stock.price.toFixed(2)}</p>
          <div
            className={`flex items-center justify-end gap-1 text-sm font-medium ${
              isPositive ? 'text-accent' : 'text-destructive'
            }`}
          >
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>
              {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <StockChart data={stock.historicalData} isPositive={isPositive} />
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-4">
        <NewsSummaryDialog ticker={stock.ticker} articles={stock.newsArticles} />
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground/60 hover:bg-destructive/10 hover:text-destructive rounded-full"
          onClick={() => onRemove(stock.ticker)}
          aria-label={`Remove ${stock.ticker} from watchlist`}
        >
          <XCircle size={18} />
        </Button>
      </CardFooter>
    </Card>
  );
}
