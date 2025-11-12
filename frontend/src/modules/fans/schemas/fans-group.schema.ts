import { cnpjOptionalSchema, phoneSchema } from '@schemas';
import { z } from 'zod';
import { fansSchema } from './fans-schema';

export const fansGroupSchema = z.object({
  image: z.instanceof(File).optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  acronym: z.string().min(2, 'Sigla deve ter no mínimo 2 caracteres'),
  contact: phoneSchema,
  cnpj: cnpjOptionalSchema,
  address: z.string().min(5, 'Endereço deve ter no mínimo 5 caracteres'),
  representative: fansSchema
    .optional()
    .refine((rep) => !!rep, { message: 'Representante é obrigatório' }),
  documents: z
    .array(z.instanceof(File), { error: 'Documentação é obrigatória' })
    .min(1, 'Documentação é obrigatória'),
  fans: z.array(fansSchema),
});

export type FansGroupFormData = z.infer<typeof fansGroupSchema>;
