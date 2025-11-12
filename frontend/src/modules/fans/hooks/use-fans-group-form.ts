import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm, UseFormReturn } from 'react-hook-form';
import { FansGroupFormData, fansGroupSchema } from '../schemas/fans-group.schema';

interface UseFansGroupFormReturn {
  form: UseFormReturn<FansGroupFormData>;
  isSubmitting: boolean;
  handleSubmit: () => void;
  handleDiscard: () => void;
}

export function useFansGroupForm(): UseFansGroupFormReturn {
  const router = useRouter();

  const form = useForm<FansGroupFormData>({
    resolver: zodResolver(fansGroupSchema),
    defaultValues: {
      name: '',
      acronym: '',
      contact: '',
      cnpj: '',
      address: '',
      representative: undefined,
      documents: [],
      fans: [],
    },
  });

  const onSubmit = async (data: FansGroupFormData) => {
    try {
      console.log('Dados do formulário:', data);

      // TODO: Implementar chamada para API
      // await createFansGroup(data);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      router.push('/torcidas');
    } catch (error) {
      console.error('Erro ao criar torcida:', error);
      // TODO: Adicionar toast de erro
    }
  };

  const handleSubmit = () => {
    form.handleSubmit(onSubmit)();
  };

  const handleDiscard = () => {
    form.reset();
    router.push('/torcidas');
  };

  const isSubmitting = form.formState.isSubmitting;

  return {
    form,
    isSubmitting,
    handleSubmit,
    handleDiscard,
  };
}
