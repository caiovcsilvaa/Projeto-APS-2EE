'use client';

import { Tabs } from '@/components/tabs';
import { BreadcrumbWrapper } from '@/components/wrappers/breadcrumb-wrapper';
import { BreadcrumbProps, Divider } from '@uigovpe/components';
import { FansGroupAlliesTableAdmin } from './components/fans-group-allies-table-admin';
import { FansGroupBasicInfoAdmin } from './components/fans-group-basic-info-admin';
import { FansGroupFansTableAdmin } from './components/fans-group-fans-table-admin';

export const FansGroupDetailsAdmin = () => {
  const tabs = [
    { label: 'Torcedores', value: 'fans', content: <FansGroupFansTableAdmin /> },
    { label: 'Aliadas', value: 'allies', content: <FansGroupAlliesTableAdmin /> },
  ];

  const breadcrumb: BreadcrumbProps = {
    items: [
      { label: 'Torcidas', url: '/torcidas' },
      { label: 'Melhor Time de Pernambuco', url: '/torcidas/id-melhor-time-de-pernambuco' },
    ],
  };

  return (
    <BreadcrumbWrapper
      breadcrumb={breadcrumb}
      containerClassName="!space-y-6 bg-background-default"
    >
      <FansGroupBasicInfoAdmin />
      <Divider />
      <Tabs tabs={tabs} />
    </BreadcrumbWrapper>
  );
};
