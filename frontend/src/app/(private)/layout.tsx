'use client';

import { AppLayout, GovBar } from '@uigovpe/components';

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppLayout>
      <GovBar />
      <AppLayout.MainLayout className="!pl-0">{children}</AppLayout.MainLayout>
    </AppLayout>
  );
}
