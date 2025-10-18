'use server';

/**
 * @fileOverview Summarizes news articles related to a given stock ticker.
 *
 * - summarizeStockNews - A function that summarizes news articles for a given stock ticker.
 * - SummarizeStockNewsInput - The input type for the summarizeStockNews function.
 * - SummarizeStockNewsOutput - The return type for the summarizeStockNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeStockNewsInputSchema = z.object({
  ticker: z.string().describe('The stock ticker symbol (e.g., AAPL for Apple).'),
  newsArticles: z.array(z.string()).describe('Array of news article URLs to summarize.'),
});
export type SummarizeStockNewsInput = z.infer<typeof SummarizeStockNewsInputSchema>;

const SummarizeStockNewsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided news articles.'),
});
export type SummarizeStockNewsOutput = z.infer<typeof SummarizeStockNewsOutputSchema>;

export async function summarizeStockNews(input: SummarizeStockNewsInput): Promise<SummarizeStockNewsOutput> {
  return summarizeStockNewsFlow(input);
}

const summarizeStockNewsPrompt = ai.definePrompt({
  name: 'summarizeStockNewsPrompt',
  input: {schema: SummarizeStockNewsInputSchema},
  output: {schema: SummarizeStockNewsOutputSchema},
  prompt: `You are an AI assistant that summarizes news articles related to stocks.

  Instructions:
  - Provide a concise summary of the news articles related to the given stock ticker.
  - Focus on key information that would be relevant to an investor.
  - Do not include any introductory or concluding remarks.

  Stock Ticker: {{{ticker}}}
  News Articles:
  {{#each newsArticles}}- {{{this}}}
  {{/each}}`,
});

const summarizeStockNewsFlow = ai.defineFlow(
  {
    name: 'summarizeStockNewsFlow',
    inputSchema: SummarizeStockNewsInputSchema,
    outputSchema: SummarizeStockNewsOutputSchema,
  },
  async input => {
    const {output} = await summarizeStockNewsPrompt(input);
    return output!;
  }
);
