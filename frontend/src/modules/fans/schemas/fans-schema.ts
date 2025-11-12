import { cpfSchema, emailSchema, phoneSchema } from '@schemas';
import { z } from 'zod';

export const fansSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  role: z.string().min(2, 'Cargo deve ter no mínimo 2 caracteres'),
  cpf: cpfSchema,
  email: emailSchema,
  phone: phoneSchema,
});

export type FansSchema = z.infer<typeof fansSchema>;
