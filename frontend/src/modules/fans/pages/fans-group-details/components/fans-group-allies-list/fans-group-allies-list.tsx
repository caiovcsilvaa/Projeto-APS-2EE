'use client';

import { FansGroupCard } from '@/components/fans-group-card';
import { fansGroupsMock } from '@/modules/fans/mocks/fans-groups.mock';
import { Search, Typography } from '@uigovpe/components';
import { useMemo, useState } from 'react';

export const FansGroupAlliesList = () => {
  const [search, setSearch] = useState('');

  const filteredAllies = useMemo(() => {
    if (!search || search.trim() === '') {
      return fansGroupsMock;
    }

    const searchLower = search.toLowerCase().trim();
    const searchNumbers = search.replace(/\D/g, '');

    return fansGroupsMock.filter((ally) => {
      const nameMatch = ally.name.toLowerCase().includes(searchLower);
      const cnpjNumbers = ally.cnpj.replace(/\D/g, '');
      const cnpjMatch = searchNumbers && cnpjNumbers.includes(searchNumbers);

      return nameMatch || cnpjMatch;
    });
  }, [search]);

  const handleViewDetails = (id: string) => {
    console.log('Ver detalhes da torcida:', id);
  };

  return (
    <div className="bg-white rounded-2xl !border !border-outline-default !p-4 !space-y-4">
      <Search
        label="Busca"
        placeholder="Buscar por nome ou CNPJ..."
        value={search}
        onChange={(data) => setSearch(data.value)}
      />

      <div className="!space-y-4">
        {filteredAllies.length > 0 ? (
          filteredAllies.map((ally) => (
            <FansGroupCard
              key={ally.id}
              name={ally.name}
              abbreviation={ally.acronym}
              cnpj={ally.cnpj}
              contact={ally.contact}
              onViewDetails={() => handleViewDetails(ally.id)}
            />
          ))
        ) : (
          <div className="h-[400px] flex items-center justify-center">
            <Typography variant="p" className="text-text-secondary text-center py-4">
              Nenhuma torcida aliada encontrada
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
};
