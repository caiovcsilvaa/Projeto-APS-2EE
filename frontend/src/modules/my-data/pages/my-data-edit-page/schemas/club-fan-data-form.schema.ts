import { z } from 'zod';

export const clubFanDataFormSchema = z.object({
  club: z.string().min(1, 'Selecione um clube'),
  organizedFan: z.string().optional(),
  nickname: z.string().optional(),
});

export type ClubFanDataFormData = z.infer<typeof clubFanDataFormSchema>;
