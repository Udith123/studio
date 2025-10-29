
import type { Metadata } from 'next';
import '../globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase';
import Header from '@/components/header';
import Footer from '@/components/footer';
import MobileNav from '@/components/mobile-nav';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';


export const metadata: Metadata = {
  title: 'SKILLER - India\'s Skill Battle Arena',
  description: 'Show your talent. Win real rewards. Earn respect.',
};

export default async function RootLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" style={{colorScheme: "dark"}}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased'
        )}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <FirebaseClientProvider>
            <SidebarProvider>
              <div className="relative flex min-h-screen">
                <AppSidebar />
                <SidebarInset>
                  <Header />
                  <main className="flex-1">{children}</main>
                  <Footer />
                </SidebarInset>
              </div>
              <MobileNav />
              <Toaster />
            </SidebarProvider>
          </FirebaseClientProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

    