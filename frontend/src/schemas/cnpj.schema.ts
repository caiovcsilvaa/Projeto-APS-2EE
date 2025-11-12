import { isValidCnpj } from '@/utils/functions/isValidCnpj';
import { z } from 'zod';

/**
 * Validation schema for formatted CNPJ
 * Format: XX.XXX.XXX/XXXX-XX
 */
export const cnpjSchema = z
  .string()
  .regex(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, 'CNPJ deve estar no formato XX.XXX.XXX/XXXX-XX')
  .refine(isValidCnpj, 'CNPJ inválido');

/**
 * Validation schema for optional CNPJ
 */
export const cnpjOptionalSchema = z
  .string()
  .optional()
  .refine((value) => {
    if (!value || value.trim() === '') return true;
    return isValidCnpj(value);
  }, 'CNPJ inválido');
