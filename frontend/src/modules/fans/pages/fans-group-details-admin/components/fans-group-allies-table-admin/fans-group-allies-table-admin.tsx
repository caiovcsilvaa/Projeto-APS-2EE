'use client';

import { FansGroupCard } from '@/components/fans-group-card';
import { IcJoin } from '@/components/icons/ic_Join';
import { AssociateFansGroupDialog } from '@/modules/fans/components/associate-fans-group-dialog';
import { fansGroupsMock } from '@/modules/fans/mocks/fans-groups.mock';
import { FanGroupEntity } from '@/types/fans-group';
import { Button, Icon, Search } from '@uigovpe/components';
import { useMemo, useState } from 'react';

export const FansGroupAlliesTableAdmin = () => {
  const [search, setSearch] = useState('');
  const [allies, setAllies] = useState<FanGroupEntity[]>(fansGroupsMock);

  const filteredAllies = useMemo(() => {
    if (!search || search.trim() === '') {
      return allies;
    }

    const searchLower = search.toLowerCase().trim();

    return allies.filter((ally) => {
      const nameMatch = ally.name.toLowerCase().includes(searchLower);
      return nameMatch;
    });
  }, [search, allies]);

  const handleAssociateAllies = (newAllies: FanGroupEntity[]) => {
    setAllies((prev) => [...prev, ...newAllies]);
  };

  const handleViewDetails = (id: string) => {
    console.log('Ver detalhes da torcida:', id);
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
        <AssociateFansGroupDialog
          trigger={(onOpen) => (
            <Button label="Aliar-se" icon={<Icon icon="add" />} onClick={onOpen} />
          )}
          onConfirm={handleAssociateAllies}
          dialogProps={{
            icon: <IcJoin />,
            header: 'Aliar Torcida',
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAllies.map((ally) => (
          <FansGroupCard
            key={ally.id}
            name={ally.name}
            abbreviation={ally.acronym}
            cnpj={ally.cnpj}
            contact={ally.contact}
            onViewDetails={() => handleViewDetails(ally.id)}
          />
        ))}
      </div>
    </div>
  );
};
