
'use client';

import * as React from 'react';
import { featureGuidance } from '@/ai/flows/feature-guidance';
import { Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type AIHelpProps = {
  featureName: string;
};

export function AIHelp({ featureName }: AIHelpProps) {
  const [guidance, setGuidance] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function getGuidance() {
      setIsLoading(true);
      try {
        const response = await featureGuidance({ featureName });
        setGuidance(response.guidance);
      } catch (error) {
        console.error('Failed to get AI guidance:', error);
        // Set a default message on error
        setGuidance('Your AI assistant is currently unavailable.');
      } finally {
        setIsLoading(false);
      }
    }
    getGuidance();
  }, [featureName]);

  return (
    <Alert className="bg-accent/50 border-accent">
      <Lightbulb className="size-5 text-primary" />
      <AlertTitle className="font-headline text-primary/90">
        Your AI Guide
      </AlertTitle>
      <AlertDescription className="text-foreground/80">
        {isLoading ? (
          <Skeleton className="h-5 w-2/3" />
        ) : (
          guidance
        )}
      </AlertDescription>
    </Alert>
  );
}
