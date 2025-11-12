import { z } from 'zod';

/**
 * Validation schema for email
 */
export const emailSchema = z.email('Email inválido').toLowerCase();

/**
 * Validation schema for optional email
 */
export const emailOptionalSchema = z
  .string()
  .optional()
  .refine((value) => {
    if (!value || value.trim() === '') return true;
    return z.string().email().safeParse(value).success;
  }, 'Email inválido');
