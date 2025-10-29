
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Twitter, Instagram, Mail, HelpCircle, Phone } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const socialLinks = [
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "Email", href: "mailto:support@skiller.com", icon: Mail },
    { name: "Phone", href: "tel:+919876543210", icon: Phone },
  ];
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Contact Us</h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
          Have a question, feedback, or a partnership inquiry? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>Fill out the form and our team will get back to you shortly.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" />
                <Input type="email" placeholder="Your Email" />
              </div>
              <Input placeholder="Subject" />
              <Textarea placeholder="Your message..." rows={6} />
              <Button size="lg" className="w-full">Send Message</Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
             <CardHeader>
                <CardTitle className="text-xl font-bold font-headline text-center lg:text-left">Connect with us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {socialLinks.map((link) => (
                <Button key={link.name} variant="outline" className="w-full justify-start" asChild>
                    <Link href={link.href}>
                    <link.icon className="mr-4"/>
                    {link.name === 'Phone' ? '+91 98765 43210' : link.name}
                    </Link>
                </Button>
                ))}
            </CardContent>
          </Card>
          
           <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-bold font-headline">
                    <HelpCircle />
                    Helpdesk & FAQ
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">
                    Looking for answers? Check out our FAQ for common questions.
                </p>
                <Button asChild className="w-full" variant="secondary">
                    <Link href="/docs">Go to Helpdesk</Link>
                </Button>
            </CardContent>
          </Card>

           <div className="text-sm text-muted-foreground text-center lg:text-left">
             <h4 className="font-semibold text-foreground">Business Hours</h4>
             <p>Monday - Friday</p>
             <p>10:00 AM - 6:00 PM (IST)</p>
           </div>
        </div>
      </div>
    </div>
  );
}
