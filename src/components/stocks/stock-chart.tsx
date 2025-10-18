'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

interface StockChartProps {
  data: { date: string; price: number }[];
  isPositive: boolean;
}

const chartConfig = {
  price: {
    label: 'Price',
  },
} satisfies ChartConfig;

export function StockChart({ data, isPositive }: StockChartProps) {
  const accentColor = isPositive ? 'hsl(var(--accent))' : 'hsl(var(--destructive))';
  const uniqueId = `gradient_${Math.random().toString(36).substring(7)}`;

  return (
    <ChartContainer config={chartConfig} className="h-40 w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 5, left: 5, bottom: 0 }}>
          <defs>
            <linearGradient id={uniqueId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={accentColor} stopOpacity={0.4} />
              <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            cursor={{ stroke: 'hsl(var(--muted-foreground))', strokeDasharray: '4 4' }}
            content={
              <ChartTooltipContent
                indicator="dot"
                labelFormatter={(_, payload) => payload[0]?.payload.date}
                formatter={(value) => `$${Number(value).toFixed(2)}`}
              />
            }
          />
          <Area
            dataKey="price"
            type="natural"
            fill={`url(#${uniqueId})`}
            stroke={accentColor}
            strokeWidth={2}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
