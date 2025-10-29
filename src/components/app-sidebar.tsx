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
import { NAV_LINKS } from '@/lib/constants';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const pathname = usePathname();

  // Hide sidebar on the marketing/auth pages
  const hideSidebar = pathname === "/" || pathname.startsWith("/signup") || pathname.startsWith("/onboarding");
  if (hideSidebar) return null;


  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-between">
        <Logo />
        <div className="hidden md:block">
            <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {NAV_LINKS.map((link) => (
            <SidebarMenuItem key={link.name}>
              <Link href={link.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname.startsWith(link.href)}
                  as="a"
                  tooltip={link.name}
                >
                  <link.icon className="w-5 h-5" />
                  <span className='group-data-[collapsible=icon]:hidden'>{link.name}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
