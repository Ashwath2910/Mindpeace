'use client';

import * as React from 'react';
import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { PageHeader } from '@/components/page-header';
import { endOfMonth, startOfMonth, eachDayOfInterval, format } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { AIHelp } from '@/components/ai-help';

const generateChartData = () => {
  const today = new Date();
  const start = startOfMonth(today);
  const end = endOfMonth(today);
  const days = eachDayOfInterval({ start, end });

  return days.map(day => ({
    date: format(day, 'MMM d'),
    moodScore: Math.floor(Math.random() * (9 - 3 + 1)) + 3,
  }));
};

const chartConfig = {
  moodScore: {
    label: 'Mood Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function ProgressPage() {
  const [chartData, setChartData] = React.useState<any[] | null>(null);

  React.useEffect(() => {
    // Generate data on the client side to avoid hydration mismatch
    setChartData(generateChartData());
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Your Progress"
        description="Observe the beautiful patterns of your emotional journey. This chart visualizes your mood trends over the current month, helping you recognize growth and cycles."
      />
      <AIHelp featureName="Progress Tracking" />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Monthly Mood Trend</CardTitle>
          <CardDescription>
            Showing your daily mood score for {format(new Date(), 'MMMM yyyy')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {chartData ? (
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <LineChart
                data={chartData}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  tickFormatter={(value, index) => {
                      if (chartData.length > 14 && index % 2 !== 0) return "";
                      return value;
                  }}
                />
                <YAxis
                  domain={[0, 10]}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Line
                  dataKey="moodScore"
                  type="natural"
                  stroke="var(--color-moodScore)"
                  strokeWidth={3}
                  dot={{
                    fill: 'var(--color-moodScore)',
                    r: 4,
                  }}
                  activeDot={{
                    r: 6,
                  }}
                />
              </LineChart>
            </ChartContainer>
          ) : (
            <Skeleton className="h-[400px] w-full" />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
