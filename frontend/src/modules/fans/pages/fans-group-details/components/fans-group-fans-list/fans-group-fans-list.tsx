'use client';

import { fansMock } from '@/modules/fans/mocks/fans.mock';
import { Search, Typography } from '@uigovpe/components';
import { useMemo, useState } from 'react';

export const FansGroupFansList = () => {
  const [search, setSearch] = useState('');

  const filteredFans = useMemo(() => {
    if (!search || search.trim() === '') {
      return fansMock;
    }

    const searchLower = search.toLowerCase().trim();
    const searchNumbers = search.replace(/\D/g, '');

    return fansMock.filter((fan) => {
      const nameMatch = fan.name.toLowerCase().includes(searchLower);
      const cpfNumbers = fan.cpf.replace(/\D/g, '');
      const cpfMatch = searchNumbers && cpfNumbers.includes(searchNumbers);

      return nameMatch || cpfMatch;
    });
  }, [search]);

  return (
    <div className="bg-white rounded-2xl !border !border-outline-default !p-4 !space-y-4">
      <Search
        label="Busca"
        placeholder="Buscar por nome ou CPF..."
        value={search}
        onChange={(data) => setSearch(data.value)}
      />

      <div className="space-y-4">
        {filteredFans.length > 0 ? (
          filteredFans.map((fan, index) => (
            <div
              key={index}
              className="!border-b !border-outline-default !px-4 !py-3 last:border-b-0"
            >
              <Typography
                variant="p"
                fontWeight="bold"
                size="default"
                className="text-text-default"
              >
                {fan.name}
              </Typography>
              <Typography variant="p" size="small" className="text-text-secondary">
                {fan.cpf}
              </Typography>
              <div className="flex justify-between !mt-1 ">
                <Typography variant="p" size="small" className="text-text-secondary">
                  {fan.email}
                </Typography>
                <Typography variant="p" size="small" className="text-text-secondary">
                  {fan.phone}
                </Typography>
              </div>
            </div>
          ))
        ) : (
          <div className="h-[400px] flex items-center justify-center">
            <Typography variant="p" className="text-text-secondary text-center py-4">
              Nenhum torcedor encontrado
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
};
