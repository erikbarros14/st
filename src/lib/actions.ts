'use server';

import { z } from 'zod';
import { SignalSchema, LoginSchema, SignupSchema } from './schemas';

export async function createSignal(values: z.infer<typeof SignalSchema>) {
  const validatedFields = SignalSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Campos inválidos.' };
  }

  // TODO: Add logic to save to database
  console.log('Creating signal:', validatedFields.data);
  
  // In a real app, you would revalidate the path:
  // revalidatePath('/');
  return { success: 'Sinal criado com sucesso!' };
}

export async function login(values: z.infer<typeof LoginSchema>) {
    const validatedFields = LoginSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: 'Campos inválidos.' };
    }

    // TODO: Add auth logic with NextAuth or similar
    console.log('Logging in with:', validatedFields.data);
    return { success: 'Login bem-sucedido!' };
}

export async function signup(values: z.infer<typeof SignupSchema>) {
    const validatedFields = SignupSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: 'Campos inválidos.' };
    }

    // TODO: Add user creation logic
    console.log('Signing up with:', validatedFields.data);
    return { success: 'Conta criada com sucesso!' };
}
