import { cn } from '@/lib/cn';
import { Typography } from '@uigovpe/components';
import { FormSteps } from '../../types';

type StepTrackerProps = {
  step: FormSteps;
  steps: FormSteps[];
};

export const StepTracker = ({ step, steps }: StepTrackerProps) => {
  const renderAuxiliaryText = (step: FormSteps) => {
    if (step === FormSteps.PERSONAL_DATA) {
      return 'Insira seus dados pessoais';
    }
    if (step === FormSteps.CLUB_FAN_DATA) {
      return 'Insira os dados sobre seu clube e torcida';
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-1">
      <Typography size="small" className="text-text-default self-end">
        Etapa {steps.indexOf(step) + 1} de {steps.length}
      </Typography>
      <div className="w-full flex gap-1">
        {steps.map((s, idx) => (
          <div
            key={s}
            className={cn(
              'flex-1 h-1.5 transition-all duration-300 ease-in-out',
              idx <= steps.indexOf(step) ? 'bg-feedback-success-soft' : 'bg-surface-secondary-soft',
              idx === steps.length - 1 ? 'rounded-r-full' : '',
              idx === 0 ? 'rounded-l-full' : ''
            )}
          />
        ))}
      </div>
      <Typography className="!mt-2" fontWeight="medium">
        {renderAuxiliaryText(step)}
      </Typography>
    </div>
  );
};
