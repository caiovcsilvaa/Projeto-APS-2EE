'use client';

import { BreadcrumbWrapper } from '@/components/wrappers/breadcrumb-wrapper';
import { BreadcrumbProps, Search, Typography } from '@uigovpe/components';
import { useState } from 'react';
import { FansTable } from './components/fans-table';

export default function FansListPage() {
  const [search, setSearch] = useState('');

  const breadcrumb: BreadcrumbProps = {
    items: [{ label: 'Torcedores', url: '/torcedores' }],
  };

  return (
    <BreadcrumbWrapper
      breadcrumb={breadcrumb}
      containerClassName="!space-y-6 bg-background-default"
    >
      <div className="space-y-1">
        <Typography variant="h1" size="default" fontWeight="bold">
          Torcedores
        </Typography>
        <Typography variant="p" size="default">
          Gerenciamento de torcedores cadastrados
        </Typography>
      </div>

      <div className="bg-white !border !border-outline-default rounded-xl !p-8 !space-y-6">
        <div className="!w-[362px]">
          <Search
            label="Buscar"
            placeholder="Busque por nome ou CPF..."
            value={search}
            onChange={(data) => {
              setSearch(data.value);
            }}
          />
        </div>

        <FansTable search={search} />
      </div>
    </BreadcrumbWrapper>
  );
}
