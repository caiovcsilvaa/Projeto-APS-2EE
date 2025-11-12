'use client';

import { BackgroundWrapper } from '@/components/wrappers/background-wrapper';
import { Divider, Typography } from '@uigovpe/components';
import { ArrowLeft } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { ClubFanDataForm } from './components/club-fan-data-form';
import { PersonalDataForm } from './components/personal-data-form';
import { StepTracker } from './components/step-tracker';
import { FormSteps } from './types';

export default function MyDataEditPage() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const mustConclude = searchParams.get('mustConclude') === 'true';

  const [step] = useQueryState('step', {
    defaultValue: FormSteps.PERSONAL_DATA,
    parse: (value) =>
      Object.values(FormSteps).includes(value as FormSteps)
        ? (value as FormSteps)
        : FormSteps.PERSONAL_DATA,
  });

  return (
    <BackgroundWrapper>
      <button type="button" onClick={() => router.back()} className="cursor-pointer">
        <ArrowLeft className="text-text-link " />
      </button>

      <Typography variant="h3" fontWeight="bold" className="text-text-default">
        {mustConclude ? 'Conclua seu cadastro' : 'Edite seus dados'}
      </Typography>

      <StepTracker step={step} steps={Object.values(FormSteps)} />

      <Divider />

      {step === FormSteps.PERSONAL_DATA && <PersonalDataForm mustConclude={mustConclude} />}
      {step === FormSteps.CLUB_FAN_DATA && <ClubFanDataForm />}
    </BackgroundWrapper>
  );
}
