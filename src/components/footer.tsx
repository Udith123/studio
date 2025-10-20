import Link from "next/link";
import Logo from "./logo";
import { Button } from "./ui/button";
import { Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const footerLinks = [
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Contact Us", href: "#" },
    { name: "About Us", href: "#" },
  ];

  const socialLinks = [
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "GitHub", href: "#", icon: Github },
    { name: "LinkedIn", href: "#", icon: Linkedin },
  ];

  return (
    <footer className="bg-muted/50 border-t mt-16 pb-16 md:pb-0">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground max-w-xs">
              India’s first skill battle arena where creativity and talent are rewarded.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-2">
            <div className="space-y-4">
              <h4 className="font-semibold font-headline text-foreground">Quick Links</h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold font-headline text-foreground">Community</h4>
               <ul className="space-y-2">
                <li><Link href="/battles" className="text-muted-foreground hover:text-primary transition-colors">Explore Battles</Link></li>
                <li><Link href="/leaderboard" className="text-muted-foreground hover:text-primary transition-colors">Leaderboard</Link></li>
              </ul>
            </div>
             <div className="space-y-4">
              <h4 className="font-semibold font-headline text-foreground">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((link) => (
                    <Button key={link.name} variant="ghost" size="icon" asChild>
                      <Link href={link.href} aria-label={link.name}>
                        <link.icon className="h-5 w-5 text-muted-foreground" />
                      </Link>
                    </Button>
                  ))}
                </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} SkillVerse. Built for creators.
          </p>
        </div>
      </div>
    </footer>
  );
}
