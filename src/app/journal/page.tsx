'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { dailyMoodJournaling } from '@/ai/flows/daily-mood-journaling';
import type { DailyMoodJournalingOutput } from '@/ai/flows/daily-mood-journaling';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Smile, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { AIHelp } from '@/components/ai-help';

const formSchema = z.object({
  entry: z.string().min(10, 'Please share a little more about your day.'),
});

export default function JournalPage() {
  const [result, setResult] = React.useState<DailyMoodJournalingOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      entry: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await dailyMoodJournaling({ entry: values.entry });
      setResult(response);
    } catch (e) {
      setError('An error occurred. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Daily Journal"
        description="Write down your thoughts and feelings. Our AI will help you understand your mood and offer a moment of reflection."
      />
      <AIHelp featureName="Daily Journal" />

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">New Journal Entry</CardTitle>
          <CardDescription>
            How are you feeling today? Let it all out.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="entry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your thoughts</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Today was..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Analyze my Entry
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && <LoadingResult />}
      {error && <p className="text-destructive">{error}</p>}
      {result && <JournalResult result={result} />}
    </div>
  );
}

function LoadingResult() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader className="flex-row items-center gap-4 space-y-0">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-6 w-1/3" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3 mt-2" />
        </CardContent>
      </Card>
      <Card>
         <CardHeader className="flex-row items-center gap-4 space-y-0">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-6 w-1/3" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full mt-2" />
          <Skeleton className="h-5 w-4/5 mt-2" />
        </CardContent>
      </Card>
    </div>
  );
}

function JournalResult({ result }: { result: DailyMoodJournalingOutput }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="bg-secondary/50">
        <CardHeader className="flex-row items-center gap-4 space-y-0">
          <div className="p-3 rounded-full bg-background">
            <Smile className="size-6 text-primary" />
          </div>
          <CardTitle className="font-headline capitalize">{result.mood}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Based on your entry, this seems to be the dominant emotion.
          </p>
        </CardContent>
      </Card>
      <Card className="bg-secondary/50">
        <CardHeader className="flex-row items-center gap-4 space-y-0">
           <div className="p-3 rounded-full bg-background">
            <Sparkles className="size-6 text-primary" />
          </div>
          <CardTitle className="font-headline">A Moment of Reflection</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/80 leading-relaxed">{result.reflection}</p>
        </CardContent>
      </Card>
    </div>
  );
}
