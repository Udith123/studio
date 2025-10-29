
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
import { LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

  const tournamentImage = PlaceHolderImages.find(p => p.id === 'tournament-image');
  const challengesImage = PlaceHolderImages.find(p => p.id === 'challenges-image');

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-0">
        {/* Container for images, hidden when sidebar is collapsed */}
        <div className="flex flex-col items-center gap-2 p-2 group-data-[collapsible=icon]:hidden">
          {tournamentImage && (
            <Link href="/battles" className="w-full block relative rounded-md overflow-hidden group/image">
                <Image
                    src={tournamentImage.imageUrl}
                    alt={tournamentImage.description}
                    width={200}
                    height={100}
                    className="w-full object-cover transition-transform duration-300 group-hover/image:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h3 className="font-bold text-white text-lg">Tournaments</h3>
                </div>
            </Link>
          )}
          {challengesImage && (
            <Link href="/battles" className="w-full block relative rounded-md overflow-hidden group/image">
                <Image
                    src={challengesImage.imageUrl}
                    alt={challengesImage.description}
                    width={200}
                    height={100}
                    className="w-full object-cover transition-transform duration-300 group-hover/image:scale-105"
                />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h3 className="font-bold text-white text-lg">Challenges</h3>
                </div>
            </Link>
          )}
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
