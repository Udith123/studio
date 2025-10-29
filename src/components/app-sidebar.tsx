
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
import { LogOut, TrendingUp, Award } from 'lucide-react';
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
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex flex-col items-stretch justify-start p-2 gap-2">
        <div className="flex flex-row justify-between items-center">
            {/* Mobile trigger - hidden on desktop */}
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1 flex justify-end group-data-[collapsible=icon]:hidden">
                <div className="flex flex-row gap-2">
                    <Button variant="outline" asChild className="justify-center flex-1">
                        <Link href="#">Trending</Link>
                    </Button>
                    <Button variant="outline" asChild className="justify-center flex-1">
                        <Link href="#">Win Big</Link>
                    </Button>
                </div>
            </div>
            <div className="w-7"/>
        </div>
         <div className="flex justify-end group-data-[collapsible=expanded]:-mt-9">
            <SidebarTrigger className="hidden md:flex" />
        </div>
      </SidebarHeader>
      <SidebarContent className="mt-8">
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
