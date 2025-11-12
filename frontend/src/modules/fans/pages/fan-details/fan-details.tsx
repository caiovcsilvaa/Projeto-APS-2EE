'use client';

import { FansGroupCard, StatusType } from '@/components/fans-group-card';
import { PolygonIcon } from '@/components/icons/polygon';
import { BackgroundWrapper } from '@/components/wrappers/background-wrapper';
import { BreadcrumbWrapper } from '@/components/wrappers/breadcrumb-wrapper';
import { cn } from '@/lib/cn';
import { DataItem } from '@/modules/my-data/components/data-item';
import { Avatar, BreadcrumbProps, Button, Typography } from '@uigovpe/components';
import { ArrowLeft, Pencil } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export interface FanDetailsPageProps {
  hasEdit?: boolean;
  isAdminView?: boolean;
}

export default function FanDetailsPage({
  hasEdit = false,
  isAdminView = false,
}: FanDetailsPageProps) {
  const router = useRouter();

  const hasFanGroup = false;

  const userData = {
    name: 'André José Luiz Andrade',
    nickname: 'Andrezinho',
    profile: 'Torcedor',
    contact: '+55 81 9 8765-4321',
    cpf: '000.000.000-000',
    rg: '000.000-00',
    uf: 'PE',
    email: 'nome@email.com.br',
    filiation: 'Maria José de Andrade',
    birthDate: 'DD/MM/AAAA',
    maritalStatus: 'Casado',
    profession: 'Auxiliar Administrativo',
    address: 'Rua da Curva do Cajú, nº 243 B, Prazeres, Jaboatão dos Guararapes/PE',
    education: 'Ensino Médio Completo',
  };

  const fansGroupData = {
    name: 'Melhor Torcida de Pernambuco',
    abbreviation: 'MTPE',
    cnpj: '00.000.001/0001-00',
    contact: '81 9 8765-4321',
    status: StatusType.INACTIVE,
    refusingReason: '"Imagem do torcedor não bate com foto do documento de identificação enviado"',
    onViewDetails: () => console.log('Ver detalhes'),
  };

  const breadcrumb: BreadcrumbProps = {
    items: [
      { label: 'Torcedores', url: '/torcedores' },
      { label: userData.name, url: '#' },
    ],
  };

  const content = (
    <>
      <button type="button" onClick={() => router.back()} className="cursor-pointer">
        <ArrowLeft className="text-text-link" />
      </button>

      <div className={cn('!space-y-6', isAdminView && 'flex !items-start !gap-x-10 !pl-6 !pt-8')}>
        <div className="flex items-center justify-center flex-col gap-4 !pb-6">
          <div className="relative">
            <Avatar
              label={userData.name}
              className="!w-[200px] !rounded-full !h-[200px] !border-4 !border-surface-primary-softer"
            />
            <div className="absolute top-2 right-2 rounded-lg !w-12 !h-12 flex items-center justify-center bg-surface-primary-strong shadow-md">
              <PolygonIcon className="w-8 h-8" />
            </div>
          </div>

          <div className="text-center">
            <Typography
              variant="h3"
              size="default"
              fontWeight="bold"
              className="!text-surface-primary-strong"
            >
              {userData.name}
            </Typography>
            <Typography variant="p" size="default" className="!text-text-secondary !italic">
              {userData.nickname}
            </Typography>
          </div>
        </div>

        <div className="!space-y-6">
          <div className="!space-y-4">
            <DataItem label="Contato" value={userData.contact} />

            <div className="flex gap-6">
              <DataItem label="CPF" value={userData.cpf} className="col-span-2" />
              <DataItem label="RG" value={userData.rg} />
              <DataItem label="UF" value={userData.uf} />
            </div>

            <DataItem label="E-mail" value={userData.email} />

            <DataItem label="Filiação" value={userData.filiation} />

            <DataItem label="Nascimento" value={userData.birthDate} />

            <DataItem label="Estado Civil" value={userData.maritalStatus} />

            <DataItem label="Profissão" value={userData.profession} />

            <DataItem label="Endereço" value={userData.address} />

            <DataItem label="Escolaridade" value={userData.education} />
          </div>

          <div className="relative w-full h-[10px]">
            <Image src="/colored-divider.png" alt="Colored Divider" fill className="object-cover" />
          </div>

          <div className="!space-y-3">
            <Typography variant="p" size="small" className="!text-surface-secondary-default">
              Torcida Associada
            </Typography>
            {hasFanGroup ? (
              <FansGroupCard {...fansGroupData} />
            ) : (
              <div className="w-full !px-6 text-center items-center justify-center flex h-[280px]">
                <Typography variant="p" size="small" className="!text-text-placeholder">
                  Nenhuma torcida associada
                </Typography>
              </div>
            )}
          </div>

          {hasEdit && (
            <Button
              icon={<Pencil className="w-4 h-4" />}
              className="!w-full"
              label="Editar"
              onClick={() => router.push('/meus-dados/editar')}
            />
          )}
        </div>
      </div>
    </>
  );

  if (isAdminView) {
    return (
      <BreadcrumbWrapper
        breadcrumb={breadcrumb}
        containerClassName="!space-y-6 bg-background-default"
      >
        {content}
      </BreadcrumbWrapper>
    );
  }

  return <BackgroundWrapper>{content}</BackgroundWrapper>;
}
