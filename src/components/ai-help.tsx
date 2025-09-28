
'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { featureGuidance } from '@/ai/flows/feature-guidance';
import { Lightbulb, ChevronDown, Send, Loader2, RefreshCw } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from './icons';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Form, FormControl, FormField, FormItem } from './ui/form';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

type AIHelpProps = {
  featureName: string;
};

type Message = {
  role: 'user' | 'bot';
  content: string;
};

const formSchema = z.object({
  userInput: z.string().min(1, 'Message cannot be empty.'),
});

export function AIHelp({ featureName }: AIHelpProps) {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isChatLoading, setIsChatLoading] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(true);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  const botAvatar = PlaceHolderImages.find(
    (img) => img.id === 'chatbot-avatar'
  );

  const getInitialGuidance = React.useCallback(async () => {
    setIsLoading(true);
    setMessages([]);
    try {
      const response = await featureGuidance({ featureName, chatHistory: [] });
      setMessages([{ role: 'bot', content: response.guidance }]);
    } catch (error) {
      console.error('Failed to get AI guidance:', error);
      setMessages([
        {
          role: 'bot',
          content: 'Your AI assistant is currently unavailable.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [featureName]);

  React.useEffect(() => {
    getInitialGuidance();
  }, [getInitialGuidance]);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { userInput: '' },
  });

  async function handleNewChat(e: React.MouseEvent) {
    e.stopPropagation();
    await getInitialGuidance();
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const userMessage: Message = { role: 'user', content: values.userInput };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    form.reset();
    setIsChatLoading(true);

    try {
      const response = await featureGuidance({
        featureName,
        chatHistory: newMessages,
      });
      const botMessage: Message = { role: 'bot', content: response.guidance };
      setMessages((prev) => [...prev, botMessage]);
    } catch (e) {
      const errorMessage: Message = {
        role: 'bot',
        content:
          'I seem to be having trouble connecting. Please try again in a moment.',
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error(e);
    } finally {
      setIsChatLoading(false);
    }
  }

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="rounded-lg border bg-accent/30"
    >
      <div className="flex w-full items-center justify-between p-4">
        <CollapsibleTrigger asChild>
           <button className="flex items-center gap-3" suppressHydrationWarning>
            <Lightbulb className="size-5 text-primary" />
            <span className="font-headline text-primary/90">Your AI Guide</span>
          </button>
        </CollapsibleTrigger>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7"
                  onClick={handleNewChat}
                  disabled={isLoading}
                >
                  <RefreshCw
                    className={cn('size-4', isLoading && 'animate-spin')}
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent>New Chat</TooltipContent>
            </Tooltip>
          </TooltipProvider>
           <CollapsibleTrigger asChild>
            <button className="flex items-center gap-2" suppressHydrationWarning>
              <span className="text-sm text-muted-foreground">
                {isOpen ? 'Collapse' : 'Expand'}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-muted-foreground transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </CollapsibleTrigger>
        </div>
      </div>
      <CollapsibleContent>
        <div
          className="max-h-72 overflow-y-auto p-4 pt-0 space-y-4"
          ref={scrollAreaRef}
        >
          {isLoading && messages.length === 0 ? (
            <div className="flex items-start gap-3">
              <Avatar className="border">
                {botAvatar && <AvatarImage src={botAvatar.imageUrl} />}
                <AvatarFallback>
                  <Icons.logo className="size-5" />
                </AvatarFallback>
              </Avatar>
              <div className="p-3 rounded-lg max-w-md bg-background/50 rounded-tl-none">
                <Loader2 className="animate-spin text-primary size-5" />
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-3',
                  message.role === 'user' && 'justify-end'
                )}
              >
                {message.role === 'bot' && (
                  <Avatar className="border">
                    {botAvatar && <AvatarImage src={botAvatar.imageUrl} />}
                    <AvatarFallback>
                      <Icons.logo className="size-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'p-3 rounded-lg max-w-md',
                    message.role === 'bot'
                      ? 'bg-background/50 rounded-tl-none'
                      : 'bg-primary/10 rounded-tr-none'
                  )}
                >
                  <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
              </div>
            ))
          )}
          {isChatLoading && (
            <div className="flex items-start gap-3">
              <Avatar className="border">
                {botAvatar && <AvatarImage src={botAvatar.imageUrl} />}
                <AvatarFallback>
                  <Icons.logo className="size-5" />
                </AvatarFallback>
              </Avatar>
              <div className="p-3 rounded-lg max-w-md bg-background/50 rounded-tl-none">
                <Loader2 className="animate-spin text-primary size-5" />
              </div>
            </div>
          )}
        </div>
        <div className="p-4 border-t bg-accent/50">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex items-center gap-2"
            >
              <FormField
                control={form.control}
                name="userInput"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        placeholder="Ask a question..."
                        autoComplete="off"
                        {...field}
                        disabled={isLoading || isChatLoading}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                size="icon"
                disabled={isLoading || isChatLoading}
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </Form>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
