'use client';

import { AdminSideBar, AppLayout, GovBar } from '@uigovpe/components';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const footerSidebarLogo = {
    src: '/logos/logo-governo-footer.png',
    alt: 'Logo Torcedor Arretado',
    width: 179,
    height: 48,
  };

  const sidebarLogo = {
    src: '/logos/logo-torcedor-arretado.png',
    alt: 'Logo GovPE',
    width: 220,
    height: 110,
  };

  const sections = [
    {
      id: 'a',
      title: 'Torcidas',
      link: 'torcidas',
    },
    {
      id: 'b',
      title: 'Torcedores',
      link: 'torcedores',
    },
    {
      id: 'c',
      title: 'Afastamentos',
      link: 'afastamentos',
    },
    {
      id: 'd',
      title: 'Solicitações',
      link: 'solicitacoes',
    },
  ];

  return (
    <AppLayout>
      <GovBar />
      <AppLayout.MainLayout>
        <AdminSideBar
          theme="primary"
          sections={sections}
          version="1.0.0"
          title="Torcedor Arretado"
          footerSidebarLogo={footerSidebarLogo}
          logo={sidebarLogo}
        />
        {children}
      </AppLayout.MainLayout>
    </AppLayout>
  );
}
