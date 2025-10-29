
'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { SIDEBAR_LINKS } from '@/lib/constants';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Globe, LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';

export function LanguageSwitcher() {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const onSelectChange = (nextLocale: string) => {
    // URL without the locale
    const newPath = pathname.startsWith(`/${locale}`) ? pathname.substring(`/${locale}`.length) : pathname;
    startTransition(() => {
      router.replace(`/${nextLocale}${newPath || '/'}`);
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton
          tooltip="Language"
          isActive={false} // You might want to adjust this based on your app's logic
        >
          <Globe className="w-5 h-5" />
          <span className='group-data-[collapsible=icon]:hidden'>Language</span>
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" side="right">
        <DropdownMenuRadioGroup value={locale} onValueChange={onSelectChange}>
          <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="hi">Hindi</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    if (auth) {
      signOut(auth).then(() => {
        router.push('/');
      });
    }
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-2 mt-4">
        <div className="flex items-center justify-center gap-2">
            <Button variant="outline" asChild className="justify-center w-full">
                <Link href="/battles">Trending</Link>
            </Button>
            <Button variant="outline" asChild className="justify-center w-full">
                <Link href="/battles">Win Big</Link>
            </Button>
        </div>

      </SidebarHeader>
      <SidebarContent className="mt-8">
        <SidebarMenu>
          {SIDEBAR_LINKS.map((link) => (
            <SidebarMenuItem key={link.name}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.includes(link.href)}
                  tooltip={link.name}
                >
                  <Link href={link.href}>
                    <link.icon className="w-5 h-5" />
                    <span className='group-data-[collapsible=icon]:hidden'>{link.name}</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
             <LanguageSwitcher />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      { user && (
        <SidebarContent className="!flex-initial mt-auto">
            <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Logout" onClick={handleLogout}>
                        <LogOut className="w-5 h-5" />
                        <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                    </SidebarMenuButton>
                 </SidebarMenuItem>
            </SidebarMenu>
        </SidebarContent>
      )}
    </Sidebar>
  );
}
