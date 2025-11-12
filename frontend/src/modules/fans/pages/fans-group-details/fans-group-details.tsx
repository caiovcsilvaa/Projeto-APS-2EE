'use client';

import { Tabs } from '@/components/tabs';
import { BackgroundWrapper } from '@/components/wrappers/background-wrapper';
import { BreadCrumb } from '@uigovpe/components';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { FansGroupAlliesList } from './components/fans-group-allies-list';
import { FansGroupBasicInfo } from './components/fans-group-basic-info';
import { FansGroupFansList } from './components/fans-group-fans-list';

export const FansGroupDetails = () => {
  const router = useRouter();
  const breadcrumb = [
    { label: 'Serviços', url: '/servicos' },
    { label: 'Minha Torcida', url: '/minha-torcida' },
    { label: 'Melhor Time de Pernambuco', url: '/minha-torcida' },
  ];
  const tabs = [
    { label: 'Torcedores', value: 'fans', content: <FansGroupFansList /> },
    { label: 'Aliadas', value: 'allies', content: <FansGroupAlliesList /> },
  ];

  return (
    <BackgroundWrapper>
      <BreadCrumb model={breadcrumb} className="!text-xs whitespace-nowrap" />
      <button type="button" onClick={() => router.back()} className="cursor-pointer">
        <ArrowLeft className="text-text-link" />
      </button>

      <FansGroupBasicInfo />

      <Tabs tabs={tabs} />
    </BackgroundWrapper>
  );
};
