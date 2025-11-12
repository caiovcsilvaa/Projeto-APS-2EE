'use client';

import { IcViewCards } from '@/components/icons/ic_ViewCards';
import { UserCard } from '@/components/user-card';
import { BackgroundWrapper } from '@/components/wrappers/background-wrapper';
import { UserType } from '@/types/user';
import { Divider, Icon, IconName, Typography } from '@uigovpe/components';
import Image from 'next/image';
import Link from 'next/link';

export default function ServicePage() {
  const userType = UserType.REPRESENTATIVE as any;
  const isRepresentative = userType === UserType.REPRESENTATIVE;

  const items: { title: string; href: string; icon: IconName }[] = [
    {
      title: 'Meus Dados',
      href: '/meus-dados',
      icon: 'person',
    },
    {
      title: 'Minha Torcida',
      href: '/minha-torcida',
      icon: 'id_card',
    },
    {
      title: 'Requerimentos',
      href: '#',
      icon: 'inbox',
    },
    {
      title: 'Afastamentos',
      href: '#',
      icon: 'remove',
    },
  ];

  const userData = {
    name: 'André José Luiz Andrade',
    nickname: 'Andrezinho',
    profile: isRepresentative ? 'Representante' : 'Torcedor',
    cpf: '000.000.000-000',
    rg: '00.000.000-0',
  };

  const handleLogout = () => {
    console.log('log out');
  };

  return (
    <BackgroundWrapper>
      <div className=" flex justify-between">
        <div className="flex gap-x-4 items-center">
          <Image src="/logos/logo-torcedor-arretado.png" alt="Logo" width={73} height={52} />
          <div className="flex flex-col gap-y-1">
            <Typography className="!text-text-default" size="md" fontWeight="bold">
              Torcedor Arretado
            </Typography>
            <Typography className="!text-surface-primary-default" size="ultrasmall">
              Secretarias de Defesa Social e Esportes
            </Typography>
          </div>
        </div>

        <button onClick={handleLogout} type="button" className="flex-shrink-0 cursor-pointer">
          <Icon icon="logout" className="text-text-primary !text-2xl" />
        </button>
      </div>

      <div>
        <Typography>{userData.name}</Typography>
        <Typography className="!text-surface-primary-default" size="ultrasmall">
          {userData.profile}
        </Typography>
      </div>

      <Divider />

      <UserCard
        name={userData.name}
        nickname={userData.nickname}
        cpf={userData.cpf}
        rg={userData.rg}
        className="!mx-auto !my-12"
      />

      <div className="flex gap-2 items-center">
        <IcViewCards />
        <Typography variant="p" size="default" className="text-surface-secondary-strong">
          Serviços
        </Typography>
      </div>

      <div className="flex gap-4 flex-wrap">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="bg-background-default rounded-xl h-[134px] w-[182px] flex flex-col gap-y-4 justify-center !px-4 shadow-lg"
          >
            <div className="bg-surface-primary-softest w-[42px] h-[42px] rounded-full flex items-center justify-center">
              <Icon icon={item.icon || 'hexagon'} outline className="text-text-link" />
            </div>
            <Typography variant="p" size="default" className="text-surface-secondary-strong">
              {item.title}
            </Typography>
          </Link>
        ))}
      </div>
    </BackgroundWrapper>
  );
}
