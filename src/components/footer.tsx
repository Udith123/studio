import Link from "next/link";
import Logo from "./logo";
import { Button } from "./ui/button";
import { Github, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  const footerLinks = [
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
  ];

  const socialLinks = [
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "GitHub", href: "#", icon: Github },
  ];

  return (
    <footer className="bg-muted/50 border-t mt-16 pb-16 md:pb-0">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <Logo />
            <p className="text-muted-foreground max-w-xs">
              India’s first skill battle arena where creativity and talent are rewarded.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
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
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Skiller. All rights reserved.
          </p>
           <ul className="flex gap-4">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
        </div>
      </div>
    </footer>
  );
}
