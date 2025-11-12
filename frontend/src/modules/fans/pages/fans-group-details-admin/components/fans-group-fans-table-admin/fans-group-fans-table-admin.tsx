'use client';

import { AssociateFanDialog } from '@/modules/fans/components/associate-fan-dialog';
import { fansMock } from '@/modules/fans/mocks/fans.mock';
import { FansSchema } from '@/modules/fans/schemas/fans-schema';
import { FanEntity } from '@/types/fans';
import { Button, Column, Icon, Search, Table } from '@uigovpe/components';
import { useMemo, useState } from 'react';

export const FansGroupFansTableAdmin = () => {
  const [search, setSearch] = useState('');
  const [fans, setFans] = useState<FanEntity[]>(fansMock);

  const filteredFans = useMemo(() => {
    if (!search || search.trim() === '') {
      return fans;
    }

    const searchLower = search.toLowerCase().trim();

    return fans.filter((fan) => {
      const nameMatch = fan.name.toLowerCase().includes(searchLower);

      return nameMatch;
    });
  }, [search, fans]);

  const handleAssociateFans = (newFans: FansSchema[]) => {
    const mappedFans: FanEntity[] = newFans.map((fan) => ({
      name: fan.name,
      role: fan.role,
      cpf: fan.cpf,
      email: fan.email,
      phone: fan.phone,
    }));

    setFans((prev) => [...prev, ...mappedFans]);
  };

  const actionBodyTemplate = (rowData: FanEntity) => {
    const handleDelete = () => {
      setFans((prev) => prev.filter((fan) => fan.cpf !== rowData.cpf));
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

  const roleBodyTemplate = (rowData: FanEntity) => {
    const roleLabels: Record<string, string> = {
      representative: 'Liderança',
      fan: 'Torcedor',
    };

    return roleLabels[rowData.role] || rowData.role;
  };

  return (
    <div className="bg-white !border !p-8 !border-outline-default !rounded-xl w-full !space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Search
          label="Buscar por nome"
          value={search}
          onChange={(data) => setSearch(data.value)}
          className="flex-1"
        />
        <AssociateFanDialog
          trigger={(onOpen) => (
            <Button label="Associar torcedor" icon={<Icon icon="add" />} onClick={onOpen} />
          )}
          onConfirm={handleAssociateFans}
        />
      </div>

      <Table value={filteredFans} paginator rows={10} totalRecords={filteredFans.length}>
        <Column field="name" header="Nome" />
        <Column field="role" header="Função" body={roleBodyTemplate} />
        <Column field="cpf" header="CPF" />
        <Column field="email" header="Email" />
        <Column field="phone" header="Celular" />
        <Column field="action" header="Ação" body={actionBodyTemplate} align="center" />
      </Table>
    </div>
  );
};
