
'use client';

import * as React from 'react';
import { featureGuidance } from '@/ai/flows/feature-guidance';
import { Lightbulb, ChevronDown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from './icons';

type AIHelpProps = {
  featureName: string;
};

export function AIHelp({ featureName }: AIHelpProps) {
  const [guidance, setGuidance] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isOpen, setIsOpen] = React.useState(true);

  const botAvatar = PlaceHolderImages.find(
    (img) => img.id === 'chatbot-avatar'
  );

  React.useEffect(() => {
    async function getGuidance() {
      setIsLoading(true);
      try {
        const response = await featureGuidance({ featureName });
        setGuidance(response.guidance);
      } catch (error) {
        console.error('Failed to get AI guidance:', error);
        setGuidance('Your AI assistant is currently unavailable.');
      } finally {
        setIsLoading(false);
      }
    }
    getGuidance();
  }, [featureName]);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="rounded-lg border bg-accent/30 p-4"
    >
      <CollapsibleTrigger
        className="flex w-full items-center justify-between"
        suppressHydrationWarning
      >
        <div className="flex items-center gap-3">
          <Lightbulb className="size-5 text-primary" />
          <span className="font-headline text-primary/90">Your AI Guide</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {isOpen ? 'Collapse' : 'Expand'}
          </span>
          <ChevronDown
            className={`h-5 w-5 text-muted-foreground transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4">
        <div className="flex items-start gap-3">
          <Avatar className="border">
            {botAvatar && <AvatarImage src={botAvatar.imageUrl} />}
            <AvatarFallback>
              <Icons.logo className="size-5" />
            </AvatarFallback>
          </Avatar>
          <div className="mt-1 rounded-lg rounded-tl-none bg-background/50 p-3">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            ) : (
              <p className="text-foreground/80">{guidance}</p>
            )}
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
