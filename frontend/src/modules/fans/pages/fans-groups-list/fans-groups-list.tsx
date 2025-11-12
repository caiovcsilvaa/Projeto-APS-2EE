'use client';

import { BreadcrumbWrapper } from '@/components/wrappers/breadcrumb-wrapper';
import { BreadcrumbProps, Button, Search, Typography } from '@uigovpe/components';
import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { OrganizedFansGroupTable } from './components/organized-fans-group-table';

export default function FansGroupsListPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const breadcrumb: BreadcrumbProps = {
    items: [{ label: 'Torcidas', url: '/torcidas' }],
  };

  const handleNewCheering = () => {
    router.push('/torcidas/nova');
  };

  return (
    <BreadcrumbWrapper
      breadcrumb={breadcrumb}
      containerClassName="!space-y-6 bg-background-default"
    >
      <div className="space-y-1">
        <Typography variant="h1" size="default" fontWeight="bold">
          Torcidas Organizadas
        </Typography>
        <Typography variant="p" size="default">
          Gerencie, edite ou cadastre novas torcidas organizadas no sistema
        </Typography>
      </div>

      <div className="bg-white !border !border-outline-default rounded-xl !p-8 !space-y-6">
        <div className="flex justify-between w-full">
          <Search
            label="Buscar"
            placeholder="Busque por nome ou CNPJ..."
            value={search}
            onChange={(data) => {
              setSearch(data.value);
            }}
            className="!w-[362px]"
          />
          <Button label="Nova torcida" icon={<Plus />} onClick={handleNewCheering} />
        </div>

        <OrganizedFansGroupTable search={search} />
      </div>
    </BreadcrumbWrapper>
  );
}
