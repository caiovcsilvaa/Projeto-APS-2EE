import { isValidPhone } from '@/utils/functions/isValidPhone';
import { z } from 'zod';

export const phoneSchema = z
  .string()
  .regex(/^\(\d{2}\) \d{5}-\d{4}$/, 'Telefone deve estar no formato (DD) XXXXX-XXXX')
  .refine(isValidPhone, 'Telefone inválido');
