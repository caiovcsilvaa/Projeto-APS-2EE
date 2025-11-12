import { cn } from '@/lib/cn';
import { Avatar, Typography } from '@uigovpe/components';
import { HTMLAttributes } from 'react';

export interface PrimaryCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  image?: string;
  cpf?: string;
  email?: string;
  cnpj?: string;
  phone: string;
  hasButtonEffect?: boolean;
}

const infoMapper = [
  {
    key: 'cnpj',
    label: 'CNPJ',
    getValue: (props: PrimaryCardProps) => props.cnpj,
  },
  {
    key: 'cpf',
    label: 'CPF',
    getValue: (props: PrimaryCardProps) => props.cpf,
  },
  {
    key: 'email',
    label: 'E-mail',
    getValue: (props: PrimaryCardProps) => props.email,
  },
  {
    key: 'phone',
    label: 'Telefone',
    getValue: (props: PrimaryCardProps) => props.phone,
  },
];

export const PrimaryCard = ({
  name,
  image,
  cpf,
  email,
  phone,
  cnpj,
  hasButtonEffect = false,
  ...props
}: PrimaryCardProps) => {
  const values = { name, image, cpf, email, phone, cnpj, hasButtonEffect, ...props };

  return (
    <div
      {...props}
      className={cn(
        'bg-white !border !border-outline-default !rounded-2xl !p-4 flex gap-x-4',
        hasButtonEffect && 'cursor-pointer hover:opacity-80 transition-opacity',
        props.className
      )}
    >
      <Avatar label={name} image={image} style={{ width: 68, height: 68, borderRadius: '1rem' }} />
      <div className="space-y-2">
        <Typography variant="p" size="default" fontWeight="bold">
          {name}
        </Typography>
        <div>
          {infoMapper.map(({ key, label, getValue }) => {
            const value = getValue(values as PrimaryCardProps);
            if (!value) return null;
            return (
              <Typography key={key} variant="p" size="small" className="text-text-secondary">
                {label}: {value}
              </Typography>
            );
          })}
        </div>
      </div>
    </div>
  );
};
