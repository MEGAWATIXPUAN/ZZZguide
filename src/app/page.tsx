import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GoogleIcon } from '@/components/google-icon';
import { Logo } from '@/components/logo';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
      <div className="z-10 flex flex-col items-center text-center">
        <div className="flex items-center gap-4 mb-4">
          <Logo className="h-20 w-20 text-primary neon-orange" />
          <div>
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
              ZZZero Nexus
            </h1>
            <p className="text-muted-foreground mt-1">Your ultimate guide and build planner.</p>
          </div>
        </div>

        <p className="max-w-md my-8 text-neutral-300">
          Access detailed character guides, create and save custom builds, and view equipment recommendations for Zenless Zone Zero.
        </p>

        <Button asChild size="lg" className="bg-white/90 text-black hover:bg-white shadow-lg transition-transform transform hover:scale-105">
          <Link href="/dashboard">
            <GoogleIcon className="mr-2 h-5 w-5" />
            Sign in with Google
          </Link>
        </Button>
      </div>
       <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </main>
  );
}
