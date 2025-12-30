import { UserAuthForm } from '@/components/UserAuthForm';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="container flex min-h-[calc(100vh-5rem)] items-center justify-center py-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight font-headline">Crie sua conta</h1>
          <p className="text-sm text-muted-foreground">
            Junte-se à comunidade SINAL e ajude a construir um mundo com mais contexto.
          </p>
        </div>
        <UserAuthForm mode="signup" />
        <p className="px-8 text-center text-sm text-muted-foreground">
          Já possui uma conta?{' '}
          <Link
            href="/login"
            className="underline underline-offset-4 hover:text-primary"
          >
            Faça login
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
