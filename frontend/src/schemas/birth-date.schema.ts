import { isValidDate } from '@/utils/functions/isValidBirthDate';
import { z } from 'zod';

/**
 * Validation schema for birth date
 * Format: DD/MM/YYYY
 */
export const birthDateSchema = z
  .string()
  .min(1, 'Data de nascimento é obrigatória')
  .regex(/^\d{2}\/\d{2}\/\d{4}$/, 'Data deve estar no formato DD/MM/AAAA')
  .refine(isValidDate, 'Data inválida');

/**
 * Validation schema for optional birth date
 */
export const birthDateOptionalSchema = z
  .string()
  .optional()
  .refine((value) => {
    if (!value || value.trim() === '') return true;
    return isValidDate(value);
  }, 'Data inválida');
