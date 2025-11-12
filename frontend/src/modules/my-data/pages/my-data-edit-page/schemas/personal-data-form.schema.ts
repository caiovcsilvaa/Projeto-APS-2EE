import { brazilianStatesOptions } from '@/constants/brazilian-states';
import { educationStatusOptions } from '@/constants/education-status';
import { maritalStatusOptions } from '@/constants/marital-status';
import { birthDateSchema, cpfSchema, emailSchema, phoneSchema } from '@schemas';
import { z } from 'zod';

export const createPersonalDataFormSchema = (mustConclude: boolean = false) => {
  if (mustConclude) {
    // Apenas Nome completo, Foto e Nome da mãe são obrigatórios
    return z.object({
      profileImage: z.instanceof(File),
      fullName: z.string().min(3, 'Nome completo deve ter no mínimo 3 caracteres'),
      socialName: z.string().optional(),
      motherName: z.string().min(3, 'Nome da mãe deve ter no mínimo 3 caracteres'),
      fatherName: z.string().optional(),
      birthDate: z.string().optional(),
      state: z.string().optional(),
      cpf: z.string().optional(),
      rg: z.string().optional(),
      phone: z.string().optional(),
      email: z.string().optional(),
      address: z.string().optional(),
      maritalStatus: z.string().optional(),
      profession: z.string().optional(),
      education: z.string().optional(),
      documents: z.array(z.instanceof(File)).optional(),
    });
  }

  // Schema completo com todos os campos obrigatórios
  return z.object({
    profileImage: z.instanceof(File),
    fullName: z.string().min(3, 'Nome completo deve ter no mínimo 3 caracteres'),
    socialName: z.string().optional(),
    motherName: z.string().min(3, 'Nome da mãe deve ter no mínimo 3 caracteres'),
    fatherName: z.string().min(3, 'Nome do pai deve ter no mínimo 3 caracteres'),
    birthDate: birthDateSchema,
    state: z.enum(brazilianStatesOptions.map((state) => state.value) as [string, ...string[]], {
      message: 'Selecione um estado válido',
    }),
    cpf: cpfSchema,
    rg: z.string().min(7, 'RG deve ter no mínimo 7 caracteres'),
    phone: phoneSchema,
    email: emailSchema,
    address: z.string().min(5, 'Endereço deve ter no mínimo 5 caracteres'),
    maritalStatus: z.enum(
      maritalStatusOptions.map((status) => status.value) as [string, ...string[]],
      {
        message: 'Selecione um estado civil válido',
      }
    ),
    profession: z.string().min(2, 'Profissão deve ter no mínimo 2 caracteres'),
    education: z.enum(
      educationStatusOptions.map((status) => status.value) as [string, ...string[]],
      {
        message: 'Selecione uma escolaridade válida',
      }
    ),
    documents: z
      .array(z.instanceof(File), { error: 'Documentação é obrigatória' })
      .min(1, 'Documentação é obrigatória'),
  });
};

export const personalDataFormSchema = createPersonalDataFormSchema();

export type PersonalDataFormData = z.infer<typeof personalDataFormSchema>;
