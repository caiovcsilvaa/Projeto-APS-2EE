import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryState } from 'nuqs';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { createPersonalDataFormSchema, PersonalDataFormData } from '../schemas';
import { useMyDataStore } from '../store';
import { FormSteps } from '../types';

export const usePersonalDataForm = (mustConclude: boolean = false) => {
  const { personalData, setPersonalData } = useMyDataStore();

  const [, setStep] = useQueryState('step', {
    defaultValue: FormSteps.PERSONAL_DATA,
    parse: (value) =>
      Object.values(FormSteps).includes(value as FormSteps)
        ? (value as FormSteps)
        : FormSteps.PERSONAL_DATA,
  });

  const {
    handleSubmit,
    register,
    control,
    reset,
    formState: { errors },
  } = useForm<PersonalDataFormData>({
    mode: 'onChange',
    resolver: zodResolver(createPersonalDataFormSchema(mustConclude)),
    defaultValues: {
      profileImage: undefined,
      fullName: '',
      socialName: '',
      motherName: '',
      fatherName: '',
      birthDate: '',
      cpf: '',
      state: '',
      rg: '',
      phone: '',
      email: '',
      address: '',
      maritalStatus: '',
      profession: '',
      education: '',
      documents: [],
    },
  });

  useEffect(() => {
    if (Object.keys(personalData).length > 0) {
      reset(personalData as PersonalDataFormData);
    }
  }, [personalData, reset]);

  const onSubmit = (data: PersonalDataFormData) => {
    console.log('Save this data:', data);
    setPersonalData(data);
    setStep(FormSteps.CLUB_FAN_DATA);
  };

  return {
    register,
    control,
    errors,
    onSubmit: handleSubmit(onSubmit),
  };
};
