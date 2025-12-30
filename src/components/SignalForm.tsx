'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { createSignal } from '@/lib/actions';
import { SignalSchema } from '@/lib/schemas';
import React from 'react';

export function SignalForm() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof SignalSchema>>({
    resolver: zodResolver(SignalSchema),
    defaultValues: {
      location: '',
      text: '',
      relevance: '',
    },
  });

  async function onSubmit(values: z.infer<typeof SignalSchema>) {
    const result = await createSignal(values);
    
    if (result.error) {
       toast({
        title: 'Erro ao criar sinal',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Sinal criado com sucesso!',
        description: 'Obrigado por contribuir com a comunidade.',
      });
      router.push('/');
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Qual o tipo de sinal?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col gap-2 sm:flex-row sm:gap-4"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 sm:flex-1">
                    <FormControl><RadioGroupItem value="positive" /></FormControl>
                    <FormLabel className="font-normal">✅ Positivo</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 sm:flex-1">
                    <FormControl><RadioGroupItem value="negative" /></FormControl>
                    <FormLabel className="font-normal">⚠️ Alerta</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 sm:flex-1">
                    <FormControl><RadioGroupItem value="neutral" /></FormControl>
                    <FormLabel className="font-normal">ℹ️ Neutro</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Categoria</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a categoria do sinal" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="place">Lugar</SelectItem>
                  <SelectItem value="service">Serviço</SelectItem>
                  <SelectItem value="course">Curso</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Localização</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Bairro Liberdade, São Paulo ou Dr. João (Cardiologista)" {...field} />
              </FormControl>
              <FormDescription>Seja específico, mas sem expor dados privados.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>O Sinal</FormLabel>
              <FormControl>
                <Textarea placeholder="Descreva o sinal de forma clara e objetiva (máx. 240 caracteres)." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="relevance"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Para quem isso é relevante?</FormLabel>
              <FormControl>
                <Textarea placeholder="Ex: Para quem busca rapidez, ou para quem tem orçamento limitado." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={form.formState.isSubmitting} className="w-full sm:w-auto">
          {form.formState.isSubmitting ? 'Enviando...' : 'Publicar Sinal'}
        </Button>
      </form>
    </Form>
  );
}
