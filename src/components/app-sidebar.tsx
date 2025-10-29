'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { SIDEBAR_LINKS } from '@/lib/constants';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Award, LogOut, TrendingUp } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';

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
    <Sidebar>
      <SidebarHeader className="flex flex-col items-stretch justify-start p-2 gap-2">
        <div className="md:hidden flex justify-end">
            <SidebarTrigger />
        </div>
        <div className="hidden md:flex flex-row gap-2 group-data-[collapsible=icon]:hidden">
             <Button variant="outline" asChild className="justify-start flex-1">
                <Link href="#"><TrendingUp className="w-4 h-4 mr-2"/>Trending</Link>
            </Button>
            <Button variant="outline" asChild className="justify-start flex-1">
                <Link href="#"><Award className="w-4 h-4 mr-2"/>Win Big</Link>
            </Button>
        </div>
        <div className="hidden md:flex flex-col gap-2 group-data-[collapsible=icon]:flex">
             <SidebarMenuButton tooltip="Trending" asChild>
                <Link href="#"><TrendingUp className="w-5 h-5"/></Link>
            </SidebarMenuButton>
            <SidebarMenuButton tooltip="Win Big" asChild>
                <Link href="#"><Award className="w-5 h-5"/></Link>
            </SidebarMenuButton>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {SIDEBAR_LINKS.map((link) => (
            <SidebarMenuItem key={link.name}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(link.href)}
                  tooltip={link.name}
                >
                  <Link href={link.href}>
                    <link.icon className="w-5 h-5" />
                    <span className='group-data-[collapsible=icon]:hidden'>{link.name}</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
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
