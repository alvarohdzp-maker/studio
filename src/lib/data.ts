import { PlaceHolderImages } from '@/lib/placeholder-images';

type HistoricalDataPoint = {
  date: string;
  price: number;
};

export type Stock = {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  logoUrl: string;
  historicalData: HistoricalDataPoint[];
  newsArticles: string[];
};

const generateHistoricalData = (basePrice: number, days: number): HistoricalDataPoint[] => {
  const data: HistoricalDataPoint[] = [];
  let currentDate = new Date();
  let currentPrice = basePrice;

  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.48) * (basePrice / 20);
    currentPrice += change;
    currentPrice = Math.max(currentPrice, basePrice / 2); // Prevent price from going too low

    data.unshift({
      date: currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: parseFloat(currentPrice.toFixed(2)),
    });
    currentDate.setDate(currentDate.getDate() - 1);
  }
  return data;
};

const getLogoUrl = (ticker: string) => {
  const placeholder = PlaceHolderImages.find(p => p.id === `company-logo-${ticker.toLowerCase()}`);
  return placeholder ? placeholder.imageUrl : 'https://picsum.photos/seed/default/64/64';
}

export const allStocks: Stock[] = [
  {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    price: 172.25,
    change: 2.5,
    changePercent: 1.47,
    logoUrl: getLogoUrl('aapl'),
    historicalData: generateHistoricalData(170, 30),
    newsArticles: [
      'https://example.com/news/aapl-q2-earnings-beat-expectations',
      'https://example.com/news/apple-unveils-new-iphone-with-ai-features',
      'https://example.com/news/analysts-upgrade-aapl-stock-rating',
    ],
  },
  {
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 155.72,
    change: -1.4,
    changePercent: -0.89,
    logoUrl: getLogoUrl('googl'),
    historicalData: generateHistoricalData(157, 30),
    newsArticles: [
      'https://example.com/news/google-launches-new-ai-model-gemini-2',
      'https://example.com/news/alphabet-faces-antitrust-scrutiny-in-europe',
      'https://example.com/news/googl-invests-in-renewable-energy-projects',
    ],
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft Corp.',
    price: 410.63,
    change: 5.1,
    changePercent: 1.26,
    logoUrl: getLogoUrl('msft'),
    historicalData: generateHistoricalData(405, 30),
    newsArticles: [
      'https://example.com/news/microsoft-azure-growth-continues-to-impress',
      'https://example.com/news/msft-announces-major-gaming-acquisition',
      'https://example.com/news/microsoft-partners-with-openai-on-new-initiatives',
    ],
  },
  {
    ticker: 'TSLA',
    name: 'Tesla, Inc.',
    price: 184.88,
    change: -3.2,
    changePercent: -1.7,
    logoUrl: getLogoUrl('tsla'),
    historicalData: generateHistoricalData(188, 30),
    newsArticles: [
        'https://example.com/news/tesla-cybertruck-production-ramps-up',
        'https://example.com/news/tsla-stock-volatile-amid-market-concerns',
        'https://example.com/news/elon-musk-reveals-new-master-plan-part-4',
    ],
  },
  {
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    price: 183.66,
    change: 1.5,
    changePercent: 0.82,
    logoUrl: getLogoUrl('amzn'),
    historicalData: generateHistoricalData(182, 30),
    newsArticles: [
        'https://example.com/news/amazon-aws-announces-new-ai-services',
        'https://example.com/news/amzn-prime-day-sales-break-records',
        'https://example.com/news/amazon-expands-into-healthcare-sector',
    ],
  },
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 942.89,
    change: 25.1,
    changePercent: 2.73,
    logoUrl: getLogoUrl('nvda'),
    historicalData: generateHistoricalData(917, 30),
    newsArticles: [
        'https://example.com/news/nvidia-launches-next-gen-gpu-architecture',
        'https://example.com/news/nvda-stock-surges-on-strong-data-center-demand',
        'https://example.com/news/analysts-see-more-upside-for-nvidia-stock',
    ],
  }
];
