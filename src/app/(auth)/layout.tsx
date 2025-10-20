import Logo from "@/components/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-background to-blue-900">
       <div 
        className="absolute inset-0 h-full w-full bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"
        data-ai-hint="abstract background"
        ></div>
      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-8 text-center">
            <Logo className="text-white" />
        </div>
        {children}
      </div>
    </div>
  );
}
