'use client';

import { UserCard } from '@/components/user-card';
import { Button, Dropdown, InputText } from '@uigovpe/components';
import { Controller } from 'react-hook-form';
import { useClubFanDataForm } from '../../hooks';
import { clubsOptions, organizedFansOptions } from '../../mocks/clubs';
import { TermsDialog } from '../terms-dialog';

export const ClubFanDataForm = () => {
  const {
    register,
    control,
    errors,
    selectedClub,
    personalData,
    imagePreview,
    showTermsDialog,
    onSubmit,
    handleCancel,
    handleAgreeTerms,
    handleCancelTerms,
  } = useClubFanDataForm();

  const organizedFanOptions = selectedClub ? organizedFansOptions[selectedClub] || [] : [];

  return (
    <>
      <TermsDialog
        visible={showTermsDialog}
        onHide={handleCancelTerms}
        onAgree={handleAgreeTerms}
      />

      <form className="flex flex-col gap-6" id="club-fan-data-form" onSubmit={onSubmit}>
        {personalData.fullName && (
          <UserCard
            name={personalData.fullName}
            nickname={personalData.socialName || ''}
            cpf={personalData.cpf || ''}
            rg={personalData.rg || ''}
            image={imagePreview}
            className="!mx-auto !my-4"
          />
        )}

        <Controller
          name="club"
          control={control}
          render={({ field }) => (
            <Dropdown
              label="Clube"
              placeholder="Selecione um clube..."
              suportText={errors.club?.message || '*Obrigatório'}
              options={clubsOptions}
              value={field.value}
              onChange={(e) => field.onChange(e.value)}
              invalid={!!errors.club}
            />
          )}
        />

        <Controller
          name="organizedFan"
          control={control}
          render={({ field }) => (
            <Dropdown
              label="Torcida Organizada"
              placeholder="Selecione uma torcida..."
              suportText={errors.organizedFan?.message}
              options={organizedFanOptions}
              value={field.value}
              onChange={(e) => field.onChange(e.value)}
              invalid={!!errors.organizedFan}
              disabled={!selectedClub || organizedFanOptions.length === 0}
            />
          )}
        />

        <InputText
          label="Apelido"
          placeholder="Insira como é conhecido na torcida selecionada..."
          suportText={errors.nickname?.message}
          invalid={!!errors.nickname}
          {...register('nickname')}
        />

        <div className="flex flex-col gap-2">
          <Button form="club-fan-data-form" label="Concluir" type="submit" />
          <Button label="Cancelar" outlined type="button" onClick={handleCancel} />
        </div>
      </form>
    </>
  );
};
