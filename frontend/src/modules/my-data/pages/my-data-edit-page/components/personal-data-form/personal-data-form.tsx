'use client';

import { InputFile } from '@/components/input-file';
import { FileProfileInput } from '@/components/input-file-profile';
import { brazilianStatesOptions } from '@/constants/brazilian-states';
import { educationStatusOptions } from '@/constants/education-status';
import { maritalStatusOptions } from '@/constants/marital-status';
import { Button, Dropdown, InputMask, InputText } from '@uigovpe/components';
import { Controller } from 'react-hook-form';
import { usePersonalDataForm } from '../../hooks';

export interface PersonalDataFormProps {
  mustConclude?: boolean;
}

export const PersonalDataForm = ({ mustConclude = false }: PersonalDataFormProps) => {
  const { register, control, errors, onSubmit } = usePersonalDataForm(mustConclude);

  return (
    <form className="flex flex-col gap-6" id="personal-data-form" onSubmit={onSubmit}>
      <Controller
        name="profileImage"
        control={control}
        render={({ field }) => (
          <FileProfileInput
            value={field.value}
            onChange={(file) => field.onChange(file)}
            invalid={!!errors.profileImage}
          />
        )}
      />

      <InputText
        label="Nome Completo"
        suportText={errors.fullName?.message || 'Dados do Gov.BR'}
        placeholder="José João Andrade Silveira"
        invalid={!!errors.fullName}
        {...register('fullName')}
      />

      <InputText
        label="Nome Social"
        placeholder="Insira o nome que você utiliza..."
        invalid={!!errors.socialName}
        {...register('socialName')}
      />

      <InputText
        label="Nome da Mãe"
        suportText={errors.motherName?.message || '*Obrigatório'}
        placeholder="Insira o nome completo da mãe..."
        invalid={!!errors.motherName}
        {...register('motherName')}
      />

      <InputText
        label="Nome do Pai"
        suportText={errors.fatherName?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
        placeholder="Insira o nome completo do pai..."
        invalid={!!errors.fatherName}
        {...register('fatherName')}
      />

      <Controller
        name="birthDate"
        control={control}
        render={({ field }) => (
          <InputMask
            mask="99/99/9999"
            label="Nascimento"
            suportText={errors.birthDate?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
            placeholder="dd/mm/aaaa"
            value={field.value}
            onChange={field.onChange}
            invalid={!!errors.birthDate}
          />
        )}
      />

      <Controller
        name="cpf"
        control={control}
        render={({ field }) => (
          <InputMask
            mask="999.999.999-99"
            label="CPF"
            suportText={errors.cpf?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
            placeholder="123.456.789-10"
            value={field.value}
            onChange={field.onChange}
            invalid={!!errors.cpf}
          />
        )}
      />

      <div className="grid grid-cols-3 gap-2">
        <Controller
          name="state"
          control={control}
          render={({ field }) => (
            <Dropdown
              label="UF"
              placeholder="Ex: PE"
              suportText={errors.state?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
              options={brazilianStatesOptions}
              value={field.value}
              onChange={(e) => field.onChange(e.value)}
              invalid={!!errors.state}
            />
          )}
        />

        <div className="col-span-2">
          <InputText
            label="RG"
            suportText={errors.rg?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
            placeholder="00.000.000-0"
            invalid={!!errors.rg}
            {...register('rg')}
          />
        </div>
      </div>

      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <InputMask
            mask="(99) 99999-9999"
            label="Telefone"
            suportText={errors.phone?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
            placeholder="+55 (00)"
            value={field.value}
            onChange={field.onChange}
            invalid={!!errors.phone}
          />
        )}
      />

      <InputText
        label="E-mail"
        type="email"
        suportText={errors.email?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
        placeholder="Ex: contato@email.com"
        invalid={!!errors.email}
        {...register('email')}
      />

      <InputText
        label="Endereço"
        suportText={errors.address?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
        placeholder="Insira nome da rua, bairro e complemento..."
        invalid={!!errors.address}
        {...register('address')}
      />

      <Controller
        name="maritalStatus"
        control={control}
        render={({ field }) => (
          <Dropdown
            label="Estado Civil"
            placeholder="Selecione uma opção..."
            suportText={
              errors.maritalStatus?.message || (mustConclude ? 'Opcional' : '*Obrigatório')
            }
            options={maritalStatusOptions}
            value={field.value}
            onChange={(e) => field.onChange(e.value)}
            invalid={!!errors.maritalStatus}
          />
        )}
      />

      <InputText
        label="Profissão"
        suportText={errors.profession?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
        placeholder="Ex: Gerente Administrativo"
        invalid={!!errors.profession}
        {...register('profession')}
      />

      <Controller
        name="education"
        control={control}
        render={({ field }) => (
          <Dropdown
            label="Escolaridade"
            placeholder="Selecione uma opção..."
            suportText={errors.education?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
            options={educationStatusOptions}
            value={field.value}
            onChange={(e) => field.onChange(e.value)}
            invalid={!!errors.education}
          />
        )}
      />

      <Controller
        name="documents"
        control={control}
        render={({ field }) => (
          <InputFile
            label="Documento de Identificação"
            suportText={errors.documents?.message || (mustConclude ? 'Opcional' : '*Obrigatório')}
            value={field.value}
            onChange={(files) => field.onChange(files)}
            invalid={!!errors.documents}
          />
        )}
      />

      <Button form="personal-data-form" label="Avançar" />
    </form>
  );
};
