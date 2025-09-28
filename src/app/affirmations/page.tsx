'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateAffirmations } from '@/ai/flows/personalized-affirmations';
import type { PersonalizedAffirmationsOutput } from '@/ai/flows/personalized-affirmations';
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
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { AIHelp } from '@/components/ai-help';

const formSchema = z.object({
  journalEntries: z
    .string()
    .min(20, 'Please provide a bit more context from your journal.'),
});

export default function AffirmationsPage() {
  const [result, setResult] =
    React.useState<PersonalizedAffirmationsOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      journalEntries: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await generateAffirmations(values);
      setResult(response);
    } catch (e) {
      setError('An error occurred. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }
  
  const affirmationsList = result?.affirmations.split('\n').filter(a => a.trim() !== '' && a.startsWith('- '));


  return (
    <div className="space-y-8">
      <PageHeader
        title="Personalized Affirmations"
        description="Harness the power of your own words. Paste entries from your journal, and let our AI craft affirmations tailored to your experience, helping you reframe your thoughts."
      />
      
      <AIHelp featureName="Personalized Affirmations" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Generate Affirmations</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="journalEntries"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Paste your journal entries here</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="I've been feeling anxious about an upcoming presentation..."
                            className="min-h-[200px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    <Wand2 className="mr-2" />
                    Create
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card className="min-h-[400px]">
            <CardHeader>
              <CardTitle className="font-headline">Your Affirmations</CardTitle>
              <CardDescription>
                Words of power, crafted just for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                 <div className="space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-5/6" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-4/6" />
                 </div>
              )}
              {error && <p className="text-destructive">{error}</p>}
              {affirmationsList && affirmationsList.length > 0 && (
                <ul className="space-y-4">
                  {affirmationsList.map((affirmation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Sparkles className="size-5 text-primary mt-1 shrink-0" />
                      <p className="text-lg text-foreground/90 flex-1">
                        {affirmation.replace('- ', '')}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
              {!isLoading && !result && !error && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                  <Sparkles className="size-12 mb-4" />
                  <p>Your positive thoughts will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
