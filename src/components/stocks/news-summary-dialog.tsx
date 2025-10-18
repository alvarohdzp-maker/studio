'use client';

import { useState } from 'react';
import { Newspaper, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { getNewsSummary } from '@/app/actions';

type NewsSummaryDialogProps = {
  ticker: string;
  articles: string[];
};

export function NewsSummaryDialog({ ticker, articles }: NewsSummaryDialogProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    // If summary is already generated, just open the dialog
    if (summary) {
      setIsOpen(true);
      return;
    }

    setIsLoading(true);
    setIsOpen(true); // Open dialog to show loading state

    try {
      const result = await getNewsSummary({ ticker, newsArticles: articles });
      if (result.success && result.summary) {
        setSummary(result.summary);
      } else {
        throw new Error(result.error || 'Failed to generate summary.');
      }
    } catch (error) {
      console.error(error);
      setIsOpen(false); // Close dialog on error
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate news summary. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <Button variant="outline" size="sm" onClick={handleGenerateSummary} disabled={isLoading}>
        {isLoading && !summary ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Newspaper className="mr-2 h-4 w-4" />
        )}
        AI Summary
      </Button>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI News Summary for {ticker}</DialogTitle>
          <DialogDescription>An AI-generated summary of recent news articles.</DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto pr-4 text-sm text-muted-foreground">
          {isLoading && !summary ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>Generating summary...</p>
            </div>
          ) : (
            <p className="leading-relaxed">{summary}</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
