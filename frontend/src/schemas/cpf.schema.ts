import { isValidCpf } from '@/utils/functions/isValidCpf';
import { z } from 'zod';

/**
 * Validation schema for formatted CPF
 * Format: XXX.XXX.XXX-XX
 */
export const cpfSchema = z
  .string()
  .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'CPF deve estar no formato XXX.XXX.XXX-XX')
  .refine(isValidCpf, 'CPF inválido');

/**
 * Validation schema for optional CPF
 */
export const cpfOptionalSchema = z
  .string()
  .optional()
  .refine((value) => {
    if (!value || value.trim() === '') return true;
    return isValidCpf(value);
  }, 'CPF inválido');
