
'use server';

import {
  summarizeStockNews,
  type SummarizeStockNewsInput,
} from '@/ai/flows/summarize-stock-news';

export async function getNewsSummary(input: SummarizeStockNewsInput) {
  try {
    const result = await summarizeStockNews(input);
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error generating news summary:', error);
    // In a real app, you might want to log this error to a monitoring service.
    // For now, we'll return a generic error message.
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}
