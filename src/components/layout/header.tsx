import { Logo } from '@/components/logo';
import { AddStockForm } from '@/components/stocks/add-stock-form';

type HeaderProps = {
  onAddStock: (ticker: string) => void;
};

export function Header({ onAddStock }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo />
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
            MarketWatch
          </h1>
        </div>
        <AddStockForm onAddStock={onAddStock} />
      </div>
    </header>
  );
}
