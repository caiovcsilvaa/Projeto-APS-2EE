import { cn } from '@/lib/cn';
import { Avatar, Divider, Icon, IconName, Typography } from '@uigovpe/components';
import Image from 'next/image';
import { HTMLAttributes } from 'react';
import { PolygonIcon } from '../icons/polygon';
import { StarIcon } from '../icons/star';

export interface UserCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  nickname: string;
  cpf: string;
  rg: string;
  image?: string;
}

export const UserCard = ({ name, nickname, cpf, rg, image, ...props }: UserCardProps) => {
  const infos: { icon: IconName; label: string; value: string }[] = [
    {
      icon: 'account_circle',
      label: 'CPF',
      value: cpf,
    },
    {
      icon: 'id_card',
      label: 'RG',
      value: rg,
    },
  ];

  return (
    <div
      {...props}
      className={cn(
        'relative !w-[380px] !h-[249px] !py-6 !px-4 rounded-2xl bg-white !border !border-outline-default shadow-md flex flex-col justify-between overflow-hidden',
        props.className
      )}
    >
      <div className="flex justify-between">
        <Avatar
          label={name}
          image={image}
          className="!w-[72px] !h-[72px] !border-2 !border-surface-primary-softer"
        />
        <div className="flex gap-x-3">
          <div className="!w-8 !h-8 rounded-lg flex items-center justify-center bg-surface-primary-soft">
            <StarIcon />
          </div>
          <div className="rounded-lg !w-8 !h-8 flex items-center justify-center bg-surface-primary-strong">
            <PolygonIcon />
          </div>
        </div>
      </div>

      <div>
        <Typography variant="p" size="default" fontWeight="bold" className="!text-background-dark">
          {name}
        </Typography>
        <Typography variant="p" size="small" className="!text-surface-secondary-default">
          {nickname}
        </Typography>

        <Divider className="!my-2" />

        <div className="grid grid-cols-2">
          {infos.map((info) => (
            <div key={info.label} className="flex items-center gap-x-2">
              <Icon icon={info.icon} outline className="!text-surface-primary-soft !text-2xl" />
              <div>
                <Typography
                  variant="p"
                  size="ultrasmall"
                  className="text-surface-secondary-default"
                >
                  {info.label}
                </Typography>
                <Typography
                  variant="p"
                  size="ultrasmall"
                  fontWeight="medium"
                  className="text-background-dark mt-0.5"
                >
                  {info.value}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute !-right-[40px] !-top-[20px] !w-[200px] !h-[200px] opacity-10">
        <Image src="/card-brasao.png" alt="Brasão" fill className="object-cover" />
      </div>
    </div>
  );
};
