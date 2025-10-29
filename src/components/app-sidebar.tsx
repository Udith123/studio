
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
import Logo from '@/components/logo';
import { SIDEBAR_LINKS } from '@/lib/constants';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { LogOut, TrendingUp, Award } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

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
  }
  
  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-between">
         <Logo />
        <div className="md:hidden">
            <SidebarTrigger />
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

      <SidebarContent className="!flex-initial mt-auto">
        <div className="flex flex-col gap-2 p-2">
            <Link href="#" className={cn(
                "flex items-center justify-center h-24 w-full rounded-md text-white font-bold text-lg",
                "bg-muted hover:bg-primary transition-colors group-data-[collapsible=icon]:h-12 group-data-[collapsible=icon]:text-xs"
            )}>
                 <div className="flex flex-col items-center gap-1 group-data-[collapsible=icon]:flex-row">
                    <TrendingUp className="w-6 h-6 group-data-[collapsible=icon]:w-4 group-data-[collapsible=icon]:h-4"/>
                    <span className="group-data-[collapsible=icon]:hidden">Trending</span>
                </div>
            </Link>
             <Link href="#" className={cn(
                "flex items-center justify-center h-24 w-full rounded-md text-white font-bold text-lg",
                "bg-muted hover:bg-primary transition-colors group-data-[collapsible=icon]:h-12 group-data-[collapsible=icon]:text-xs"
            )}>
                 <div className="flex flex-col items-center gap-1 group-data-[collapsible=icon]:flex-row">
                    <Award className="w-6 h-6 group-data-[collapsible=icon]:w-4 group-data-[collapsible=icon]:h-4"/>
                    <span className="group-data-[collapsible=icon]:hidden">Win Big</span>
                </div>
            </Link>
        </div>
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
