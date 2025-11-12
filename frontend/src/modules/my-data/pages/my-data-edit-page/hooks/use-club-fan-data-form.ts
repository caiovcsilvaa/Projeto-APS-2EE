import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ClubFanDataFormData, clubFanDataFormSchema } from '../schemas';
import { useMyDataStore } from '../store';
import { FormSteps } from '../types';

export const useClubFanDataForm = () => {
  const router = useRouter();
  const { personalData, reset } = useMyDataStore();
  const [, setStep] = useQueryState('step');
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  const [pendingData, setPendingData] = useState<ClubFanDataFormData | null>(null);

  const {
    handleSubmit,
    register,
    control,
    watch,
    formState: { errors },
  } = useForm<ClubFanDataFormData>({
    mode: 'onChange',
    resolver: zodResolver(clubFanDataFormSchema),
    defaultValues: {
      club: '',
      organizedFan: '',
      nickname: '',
    },
  });

  useEffect(() => {
    if (personalData.profileImage instanceof File) {
      const url = URL.createObjectURL(personalData.profileImage);
      setImagePreview(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [personalData.profileImage]);

  const selectedClub = watch('club');

  const onSubmit = (data: ClubFanDataFormData) => {
    console.log('Opening terms dialog with data:', data);
    setPendingData(data);
    setShowTermsDialog(true);
  };

  const handleAgreeTerms = () => {
    if (pendingData) {
      console.log('Saving all data:', { personalData, clubFanData: pendingData });
      // Aqui você pode fazer a chamada à API para salvar os dados
      // Limpa o store após salvar
      setShowTermsDialog(false);
      router.push('/meus-dados');
      reset();
    }
  };

  const handleCancelTerms = () => {
    setShowTermsDialog(false);
    setPendingData(null);
  };

  const handleCancel = () => {
    setStep(FormSteps.PERSONAL_DATA);
  };

  return {
    register,
    control,
    errors,
    selectedClub,
    personalData,
    imagePreview,
    showTermsDialog,
    onSubmit: handleSubmit(onSubmit),
    handleCancel,
    handleAgreeTerms,
    handleCancelTerms,
  };
};
