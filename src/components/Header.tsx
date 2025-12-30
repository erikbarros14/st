import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';
import { PlusCircle } from 'lucide-react';

export default function Header() {
  const user = null; // Placeholder for auth state

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
            <span className="font-bold sm:inline-block">SINAL</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild>
            <Link href="/sinal/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Criar Sinal
            </Link>
          </Button>
          {user ? (
            <p>User profile</p> // Placeholder for user dropdown
          ) : (
            <nav className="flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/signup">Cadastre-se</Link>
              </Button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
