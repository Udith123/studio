
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
            <path d="M10 2c1 .5 2 2 2 5" />
        </svg>
    )
}

function PlayStoreIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
             <path d="M3 7l10-6 10 6-10 6z"/>
            <path d="M3 7v10l10 6 10-6V7"/>
            <path d="M13 13l10-6"/>
            <path d="m3 7 10 6"/>
            <path d="M13 1v12"/>
        </svg>
    )
}


export default function DownloadPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Get the Skiller App</h1>
      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
        Take the battles with you. The Skiller app provides the best experience for mobile.
      </p>
      
      <Card className="mt-12 p-8 bg-card/80 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row gap-6">
          <Button size="lg" className="h-14 text-lg">
            <AppleIcon className="mr-3 h-7 w-7" />
            Download for iOS
          </Button>
          <Button size="lg" className="h-14 text-lg">
            <PlayStoreIcon className="mr-3 h-7 w-7" />
            Get it on Android
          </Button>
        </div>
         <p className="text-muted-foreground text-xs mt-6">Coming soon to the App Store and Google Play.</p>
      </Card>
    </div>
  );
}
