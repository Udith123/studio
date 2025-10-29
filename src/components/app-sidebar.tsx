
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
import { LogOut } from 'lucide-react';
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
      <SidebarHeader className="flex items-center p-2 gap-2">
        {/* Mobile trigger - shown only on mobile */}
        <SidebarTrigger className="md:hidden" />
        
        <div className="flex-1 items-center gap-2 hidden md:flex group-data-[collapsible=icon]:justify-center">
            {/* Desktop toggle button */}
            <SidebarTrigger className="hidden md:flex" />

            {/* Container for Trending/Win Big, hidden when sidebar is collapsed */}
            <div className="flex-1 flex items-center gap-2 group-data-[collapsible=icon]:hidden">
                <Button variant="outline" asChild className="justify-center flex-1">
                    <Link href="#">Trending</Link>
                </Button>
                <Button variant="outline" asChild className="justify-center flex-1">
                    <Link href="#">Win Big</Link>
                </Button>
            </div>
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
