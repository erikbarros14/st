'use client';

import { useState } from 'react';
import SignalCard from '@/components/SignalCard';
import FilterControls from '@/components/FilterControls';
import { signals as allSignals } from '@/lib/placeholder-data';

export default function Home() {
  const [filter, setFilter] = useState<'all' | 'place' | 'service' | 'course'>('all');

  const filteredSignals = allSignals
    .filter(signal => filter === 'all' || signal.category === filter)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Sinais Reais do Mundo Físico
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            Verifique, contextualize e decida melhor. Sem reviews falsos, só contexto humano.
          </p>
        </div>

        <FilterControls currentFilter={filter} setFilter={setFilter} />

        <div className="grid gap-6">
          {filteredSignals.length > 0 ? (
            filteredSignals.map((signal) => <SignalCard key={signal.id} signal={signal} />)
          ) : (
            <div className="text-center text-muted-foreground py-10">
              <p>Nenhum sinal encontrado para esta categoria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
