import { Button } from "@/components/ui/button";
import Link from "next/link";
import Logo from "@/components/logo";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function WelcomePage() {
  const coverImage = PlaceHolderImages.find(p => p.id === 'battle-design-1');

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={coverImage?.imageUrl || "https://picsum.photos/seed/welcome/1920/1080"}
          alt="Welcome background"
          fill
          className="object-cover"
          data-ai-hint={coverImage?.imageHint}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center p-8 rounded-lg max-w-2xl">
        <div className="mb-8">
            <Logo className="text-5xl text-white" />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-headline text-white text-balance">
          Welcome to India&apos;s Skill Battle Arena
        </h1>
        <p className="mt-4 text-lg md:text-xl text-white/80 max-w-lg">
          Compete, get recognized, and win rewards for your creative and technical skills.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full max-w-xs">
          <Button asChild size="lg" className="w-full font-bold">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full font-bold">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
