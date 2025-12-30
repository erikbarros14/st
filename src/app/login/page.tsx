import { UserAuthForm } from '@/components/UserAuthForm';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="container flex min-h-[calc(100vh-5rem)] items-center justify-center py-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight font-headline">Bem-vindo de volta</h1>
          <p className="text-sm text-muted-foreground">
            Entre com seu email e senha para continuar.
          </p>
        </div>
        <UserAuthForm mode="login" />
        <p className="px-8 text-center text-sm text-muted-foreground">
          Não tem uma conta?{' '}
          <Link
            href="/signup"
            className="underline underline-offset-4 hover:text-primary"
          >
            Cadastre-se
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
