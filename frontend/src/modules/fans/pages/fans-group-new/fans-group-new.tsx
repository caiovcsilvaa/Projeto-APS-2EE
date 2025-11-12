'use client';

import { BreadcrumbWrapper } from '@/components/wrappers/breadcrumb-wrapper';
import { useFansGroupForm } from '@fans/hooks/use-fans-group-form';
import { BreadcrumbProps, Button, Divider, Typography } from '@uigovpe/components';
import { FormProvider } from 'react-hook-form';
import { FansGroupGeneralInfo } from './components/fans-group-general-info';
import { FansTableComponent } from './components/fans-table-component';

export default function FansGroupNewPage() {
  const { form, isSubmitting, handleSubmit, handleDiscard } = useFansGroupForm();

  const breadcrumb: BreadcrumbProps = {
    items: [
      { label: 'Torcidas', url: '/torcidas' },
      { label: 'Nova torcida', url: '/torcidas/nova' },
    ],
  };

  return (
    <BreadcrumbWrapper
      breadcrumb={breadcrumb}
      containerClassName="!space-y-6 bg-background-default"
    >
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="space-y-1">
            <Typography variant="h1" size="default" fontWeight="bold">
              Nova torcida
            </Typography>
            <Typography variant="p" size="default">
              Insira as informações solicitadas para cadastrar uma nova torcida{' '}
            </Typography>
          </div>

          <Divider />

          <div className="!space-y-12">
            <FansGroupGeneralInfo />
            <FansTableComponent />
          </div>

          <Divider />
          <div className="flex gap-2 w-full justify-end">
            <Button label="Descartar" outlined onClick={handleDiscard} type="button" />
            <Button label="Salvar" type="submit" loading={isSubmitting} />
          </div>
        </form>
      </FormProvider>
    </BreadcrumbWrapper>
  );
}
