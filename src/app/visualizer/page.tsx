'use client';

import * as React from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { emotionalVisualization } from '@/ai/flows/emotional-visualization';
import type { EmotionalVisualizationOutput } from '@/ai/flows/emotional-visualization';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { AIHelp } from '@/components/ai-help';

const formSchema = z.object({
  moodData: z
    .string()
    .min(10, 'Please describe your mood or feelings in a bit more detail.'),
  visualizationType: z.enum([
    'color-coded graphs',
    'emotional weather maps',
    'abstract art',
  ]),
});

export default function VisualizerPage() {
  const [result, setResult] =
    React.useState<EmotionalVisualizationOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      moodData: '',
      visualizationType: 'abstract art',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await emotionalVisualization(values);
      setResult(response);
    } catch (e) {
      setError('An error occurred while generating the visualization. The AI service may be temporarily unavailable. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Emotional Visualization"
        description="Transform your feelings into a unique piece of art. Describe your current emotional state and let our AI create a visual masterpiece that reflects your inner world."
      />
      <AIHelp featureName="Emotional Visualization" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Create Your Art</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="moodData"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Describe your mood</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Feeling calm and content after a long walk..."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="visualizationType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Art Style</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a style" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="abstract art">
                              Abstract Art
                            </SelectItem>
                            <SelectItem value="emotional weather maps">
                              Emotional Weather Map
                            </SelectItem>
                            <SelectItem value="color-coded graphs">
                              Color-Coded Graph
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    <Wand2 className="mr-2" />
                    Generate
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card className="min-h-[480px]">
            <CardHeader>
              <CardTitle className="font-headline">Your Inner Canvas</CardTitle>
              <CardDescription>
                Your generated emotional art will appear here.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              {isLoading && (
                <Skeleton className="aspect-video w-full max-w-lg rounded-lg" />
              )}
              {error && <p className="text-destructive">{error}</p>}
              {result && result.visualRepresentation && (
                <div className="relative aspect-video w-full max-w-lg overflow-hidden rounded-lg border shadow-lg">
                  <Image
                    src={result.visualRepresentation}
                    alt="AI generated emotional visualization"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
               {!isLoading && !result && !error && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                  <Wand2 className="size-12 mb-4" />
                  <p>Your art awaits...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
