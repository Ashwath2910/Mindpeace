
'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookText,
  BarChart3,
  Bot,
  Sparkles,
  LineChart,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { AIHelp } from '@/components/ai-help';

const features = [
  {
    icon: <BookText className="size-8 text-primary" />,
    title: 'Daily Journal',
    description: 'Record your thoughts and feelings. Let AI find the patterns.',
    href: '/journal',
  },
  {
    icon: <BarChart3 className="size-8 text-primary" />,
    title: 'Emotional Visualization',
    description: 'See your mood data transformed into beautiful, abstract art.',
    href: '/visualizer',
  },
  {
    icon: <Bot className="size-8 text-primary" />,
    title: 'Inner Guide',
    description: 'Chat with your personal AI guide for support and insight.',
    href: '/guide',
  },
  {
    icon: <Sparkles className="size-8 text-primary" />,
    title: 'Personalized Affirmations',
    description: 'Get custom affirmations based on your unique journey.',
    href: '/affirmations',
  },
  {
    icon: <LineChart className="size-8 text-primary" />,
    title: 'Progress Tracking',
    description: 'Visualize your emotional growth and well-being over time.',
    href: '/progress',
  },
];

export default function DashboardPage() {
  const imageOne = PlaceHolderImages.find(img => img.id === 'dashboard-1');

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Welcome to your Inner World"
        description="Your journey to self-discovery and emotional well-being starts here. What would you like to explore today?"
      />
      <AIHelp featureName="Dashboard" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="flex flex-col transition-all hover:shadow-lg hover:-translate-y-1"
          >
            <CardHeader className="flex flex-row items-center gap-4">
              {feature.icon}
              <div className="flex-1">
                <CardTitle className="font-headline">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-1" />
            <Link href={feature.href} className="mt-auto block p-4">
              <Button variant="ghost" className="w-full justify-start">
                Explore <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
          </Card>
        ))}
      </div>

       {imageOne && (
        <Card className="overflow-hidden">
          <div className="relative h-64 w-full">
            <Image
              src={imageOne.imageUrl}
              alt={imageOne.description}
              fill
              className="object-cover"
              data-ai-hint={imageOne.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
             <div className="absolute bottom-0 left-0 p-6">
                <h2 className="text-3xl font-headline font-bold text-white">Find Your Calm</h2>
                <p className="text-lg text-white/80 max-w-lg mt-2">Let MindBloom guide you to a more peaceful and centered state of being.</p>
             </div>
          </div>
        </Card>
      )}
    </div>
  );
}
