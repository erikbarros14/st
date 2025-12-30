import { z } from 'zod';

export const SignalSchema = z.object({
  type: z.enum(['positive', 'negative', 'neutral'], { required_error: 'Selecione o tipo de sinal.' }),
  category: z.enum(['place', 'service', 'course'], { required_error: 'Selecione a categoria.' }),
  location: z.string().min(3, 'Localização deve ter no mínimo 3 caracteres.').max(100),
  text: z.string().min(10, 'O sinal deve ter no mínimo 10 caracteres.').max(240, 'O sinal deve ter no máximo 240 caracteres.'),
  relevance: z.string().min(10, 'A relevância deve ter no mínimo 10 caracteres.').max(240),
});

export const LoginSchema = z.object({
  email: z.string().email('Email inválido.'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres.'),
});

export const SignupSchema = z.object({
  name: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres.'),
  email: z.string().email('Email inválido.'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres.'),
});
