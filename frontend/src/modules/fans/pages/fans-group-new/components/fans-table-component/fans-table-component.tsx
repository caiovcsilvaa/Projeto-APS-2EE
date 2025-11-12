import { FansGroupFormData } from '@fans/schemas/fans-group.schema';
import { FansSchema } from '@fans/schemas/fans-schema';
import { Button, Search } from '@uigovpe/components';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { AssociateFanDialog } from '../../../../components/associate-fan-dialog';
import { FansTable } from '../fans-table';
import { GroupFormWrapper } from '../group-form-wrapper';

export const FansTableComponent = () => {
  const form = useFormContext<FansGroupFormData>();

  const [search, setSearch] = useState('');

  const onConfirm = (fans: FansSchema[]) => {
    form.setValue('fans', [...form.getValues('fans'), ...fans]);
  };

  return (
    <GroupFormWrapper title="Torcedores">
      <div className="flex justify-between w-full">
        <Search
          emptyMessage="Nenhuma opção encontrada."
          label="Busque por nome"
          placeholder="Procurar..."
          showAutocomplete={false}
          showEmptyMessage={false}
          value={search}
          onChange={(e) => {
            setSearch(e.value);
          }}
        />
        <AssociateFanDialog
          trigger={(onOpen) => (
            <Button label="Associar torcedor" icon={<Plus />} type="button" onClick={onOpen} />
          )}
          onConfirm={onConfirm}
        />
      </div>

      <FansTable search={search} />
    </GroupFormWrapper>
  );
};
