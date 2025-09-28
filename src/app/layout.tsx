import type { Metadata } from 'next';
import './globals.css';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Nav } from '@/components/nav';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'MindBloom',
  description: 'Your AI-powered companion for emotional wellbeing.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#f0eefc" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader className="p-4">
              <a href="/" className="flex items-center gap-2">
                <Icons.logo className="size-8" />
                <span className="font-headline text-xl font-semibold">MindBloom</span>
              </a>
            </SidebarHeader>
            <SidebarContent>
              <Nav />
            </SidebarContent>
            <SidebarFooter className="p-4">
              <p className="text-xs text-muted-foreground">© 2024 MindBloom</p>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <header className="flex h-14 items-center gap-4 border-b bg-card/50 backdrop-blur-sm px-6 sticky top-0 z-10">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-lg font-semibold md:text-xl font-headline">MindBloom</h1>
            </header>
            <main className="flex-1 p-4 md:p-8">{children}</main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
