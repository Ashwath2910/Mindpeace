import * as React from 'react';

type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground/90 bg-gradient-to-br from-primary via-primary/80 to-secondary/80 bg-clip-text text-transparent">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
