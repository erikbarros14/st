import { SignalForm } from '@/components/SignalForm';

export default function NewSignalPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="flex flex-col space-y-4">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold font-headline">Criar um novo Sinal</h1>
          <p className="text-muted-foreground">
            Compartilhe uma experiência real para ajudar a comunidade a tomar decisões melhores.
          </p>
        </div>
        <SignalForm />
      </div>
    </div>
  );
}
