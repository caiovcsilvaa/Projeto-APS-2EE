import { InputFile } from '@/components/input-file';
import { FileImageInput } from '@/components/input-file-image';
import { AssociateFanSearch } from '@/modules/fans/components/associate-fan-search';
import { FansGroupFormData } from '@fans/schemas/fans-group.schema';
import { InputMask, InputText } from '@uigovpe/components';
import { Controller, useFormContext } from 'react-hook-form';
import { GroupFormWrapper } from '../group-form-wrapper';

export const FansGroupGeneralInfo = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<FansGroupFormData>();

  return (
    <GroupFormWrapper title="Informações Gerais">
      <div className="flex gap-x-6">
        <Controller
          name="image"
          control={control}
          render={({ field }) => (
            <FileImageInput
              label="Escudo da Torcida"
              onChange={(file) => field.onChange(file)}
              invalid={!!errors.image}
            />
          )}
        />
        <div className="grid grid-cols-2 gap-6 w-full">
          <InputText
            label="Nome da Torcida"
            suportText={errors.name?.message || '*Obrigatório'}
            placeholder="Ex: Melhor torcida do estado"
            invalid={!!errors.name}
            {...register('name')}
          />
          <InputText
            label="Sigla"
            suportText={errors.acronym?.message || '*Obrigatório'}
            placeholder="Ex: MTE"
            invalid={!!errors.acronym}
            {...register('acronym')}
          />
          <Controller
            name="contact"
            control={control}
            render={({ field }) => (
              <InputMask
                mask="(99) 99999-9999"
                label="Contato"
                suportText={errors.contact?.message || '*Obrigatório'}
                placeholder="+55"
                value={field.value}
                onChange={field.onChange}
                invalid={!!errors.contact}
              />
            )}
          />
          <Controller
            name="cnpj"
            control={control}
            render={({ field }) => (
              <InputMask
                mask="99.999.999/9999-99"
                label="CNPJ"
                suportText={errors.cnpj?.message || 'Opcional'}
                placeholder="00.000.000/0000-00"
                value={field.value}
                onChange={field.onChange}
                invalid={!!errors.cnpj}
              />
            )}
          />
        </div>
      </div>

      <InputText
        label="Endereço Sede e Loja"
        placeholder="Ex: Rua das Flores, 123, Centro"
        invalid={!!errors.address}
        suportText={errors.address?.message || '*Obrigatório'}
        {...register('address')}
      />

      <Controller
        name="representative"
        control={control}
        render={({ field }) => (
          <AssociateFanSearch
            selectedItems={field.value ? [field.value] : []}
            onSearch={(value) => field.onChange(value)}
            onRemove={() => field.onChange(undefined)}
            label="Representante da Torcida"
            field="name"
            invalid={!!errors.representative}
            suportText={errors.representative?.message || '*Obrigatório'}
          />
        )}
      />

      <Controller
        name="documents"
        control={control}
        render={({ field }) => (
          <InputFile
            label="Documentação"
            suportText={errors.documents?.message || '*Obrigatório'}
            value={field.value}
            onChange={(files) => field.onChange(files)}
            invalid={!!errors.documents}
          />
        )}
      />
    </GroupFormWrapper>
  );
};
