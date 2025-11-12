'use client';

import { cn } from '@/lib/cn';
import {
  AdminUserBar,
  AppLayout,
  BreadCrumb,
  BreadcrumbProps,
  Icon,
  MenuAction,
} from '@uigovpe/components';

type BreadcrumbWrapperProps = {
  children: React.ReactNode;
  breadcrumb?: BreadcrumbProps;
  containerClassName?: string;
};

export default function BreadcrumbWrapper({
  children,
  breadcrumb,
  containerClassName,
}: BreadcrumbWrapperProps) {
  const userMenuActions: MenuAction = [
    {
      label: 'Perfil',
      icon: <Icon icon="account_circle" />,
      command: () => {
        alert('acessar página de perfil!');
      },
    },
    {
      label: 'Sair',
      icon: <Icon icon="logout" />,
      command: () => {
        alert('Deslogar usuário!');
      },
    },
  ];

  const user = {
    name: 'Nome do Usuário',
    profile: 'Liderança',
  };

  return (
    <AppLayout.ContentSection>
      <AdminUserBar user={user} menuActions={userMenuActions} breadcrumb={breadcrumb} />
      <AppLayout.MainContent>
        {breadcrumb && (
          <AppLayout.BreadCrumbSection>
            <BreadCrumb model={breadcrumb?.items} home={breadcrumb?.home} />
          </AppLayout.BreadCrumbSection>
        )}

        <AppLayout.PageContent className={cn('w-full h-full', containerClassName)}>
          {children}
        </AppLayout.PageContent>
      </AppLayout.MainContent>
    </AppLayout.ContentSection>
  );
}
