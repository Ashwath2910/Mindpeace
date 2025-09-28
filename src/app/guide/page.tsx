'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import { innerGuideChatbot } from '@/ai/flows/inner-guide-chatbot';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Icons } from '@/components/icons';
import { AIHelp } from '@/components/ai-help';

const formSchema = z.object({
  userInput: z.string().min(1, 'Message cannot be empty.'),
});

type Message = {
  role: 'user' | 'bot';
  content: string;
};

export default function GuidePage() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  const botAvatar = PlaceHolderImages.find((img) => img.id === 'chatbot-avatar');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userInput: '',
    },
  });

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.userInput };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    form.reset();

    try {
      const response = await innerGuideChatbot({
        userInput: values.userInput,
        chatHistory: messages,
      });
      const botMessage: Message = {
        role: 'bot',
        content: response.chatbotResponse,
      };
      setMessages([...newMessages, botMessage]);
    } catch (e) {
      const errorMessage: Message = {
        role: 'bot',
        content:
          'I seem to be having trouble connecting. Please try again in a moment.',
      };
      setMessages([...newMessages, errorMessage]);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
      <PageHeader
        title="Your Inner Guide"
        description="A safe space to explore your thoughts. Your AI companion is here to listen and offer gentle guidance."
      />
      <AIHelp featureName="Inner Guide" />
      <Card className="flex-1 flex flex-col mt-8">
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
            <div className="space-y-6">
              {messages.length === 0 && (
                <div className="flex items-start gap-4">
                  <Avatar className="border">
                    {botAvatar && <AvatarImage src={botAvatar.imageUrl} />}
                    <AvatarFallback>
                      <Icons.logo className="size-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-4 rounded-lg rounded-tl-none max-w-xl">
                    <p>
                      Hello, I'm here to listen. What's on your mind today?
                    </p>
                  </div>
                </div>
              )}
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-4',
                    message.role === 'user' && 'flex-row-reverse'
                  )}
                >
                  <Avatar className="border">
                    {message.role === 'bot' && botAvatar && (
                      <AvatarImage src={botAvatar.imageUrl} />
                    )}
                    <AvatarFallback>
                      {message.role === 'bot' ? (
                        <Icons.logo className="size-5" />
                      ) : (
                        'You'
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={cn(
                      'p-4 rounded-lg max-w-xl',
                      message.role === 'bot'
                        ? 'bg-muted rounded-tl-none'
                        : 'bg-primary text-primary-foreground rounded-tr-none'
                    )}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-4">
                  <Avatar className="border">
                    {botAvatar && <AvatarImage src={botAvatar.imageUrl} />}
                    <AvatarFallback><Icons.logo className="size-5" /></AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-4 rounded-lg rounded-tl-none">
                     <Loader2 className="animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="p-4 border-t bg-background">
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
                          placeholder="Type your message..."
                          autoComplete="off"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="icon" disabled={isLoading}>
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </Form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
