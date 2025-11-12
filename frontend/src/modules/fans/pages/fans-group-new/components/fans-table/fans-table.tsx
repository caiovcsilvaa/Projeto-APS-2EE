'use client';

import { FanEntity } from '@/types/fans';
import { FansGroupFormData } from '@fans/schemas/fans-group.schema';
import { Button, Column, Icon, Table } from '@uigovpe/components';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

type FansTableProps = {
  search?: string;
};

export const FansTable = ({ search }: FansTableProps) => {
  const form = useFormContext<FansGroupFormData>();

  const fansData = form.watch('fans');

  const filteredFansData = useMemo(() => {
    return fansData.filter((fan) =>
      fan.name
        .trim()
        .toLowerCase()
        .includes(search?.trim().toLowerCase() ?? '')
    );
  }, [fansData, search]);

  const actionBodyTemplate = (rowData: FanEntity) => {
    const handleDelete = () => {
      const newFansData = fansData.filter((fan) => fan.cpf !== rowData.cpf);
      form.setValue('fans', newFansData);
    };

    return (
      <Button
        icon={<Icon icon="delete" className="text-surface-primary-default" />}
        tooltip="Remover torcedor"
        plain
        link
        onClick={handleDelete}
        type="button"
      />
    );
  };

  return (
    <div className="w-full">
      <Table value={filteredFansData} paginator rows={10} totalRecords={filteredFansData.length}>
        <Column field="name" header="Nome" />
        <Column field="role" header="Função" />
        <Column field="cpf" header="CPF" />
        <Column field="email" header="Email" />
        <Column field="phone" header="Celular" />
        <Column field="action" header="Ação" body={actionBodyTemplate} align="center" />
      </Table>
    </div>
  );
};
