import { Avatar, Button, Icon, Tag, Typography } from '@uigovpe/components';
import { Loader2, X } from 'lucide-react';

export enum StatusType {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
}

export interface FansGroupCardProps {
  name: string;
  abbreviation: string;
  cnpj: string;
  contact: string;
  isActive?: boolean;
  status?: StatusType;
  logo?: string;
  refusingReason?: string;
  onViewDetails?: () => void;
}

export const FansGroupCard = ({
  name,
  abbreviation,
  cnpj,
  contact,
  status,
  logo,
  refusingReason,
  onViewDetails,
}: FansGroupCardProps) => {
  const tabText = {
    [StatusType.ACTIVE]: 'Ativo',
    [StatusType.INACTIVE]: 'Solicitação recusada',
    [StatusType.PENDING]: 'Aguardando aprovação',
  };
  const tagSeverity: Record<
    StatusType,
    'success' | 'warning' | 'info' | 'danger' | 'secondary' | 'contrast' | null | undefined
  > = {
    [StatusType.ACTIVE]: 'success',
    [StatusType.INACTIVE]: 'danger',
    [StatusType.PENDING]: undefined,
  };

  const tagIcon: Record<StatusType, React.ReactNode> = {
    [StatusType.ACTIVE]: <Icon icon="circle" />,
    [StatusType.INACTIVE]: <X className="text-feedback-danger-default w-5 h-5 !mr-1" />,
    [StatusType.PENDING]: <Loader2 className="text-text-link animate-spin w-4 h-4 !mr-1" />,
  };

  return (
    <div className="border border-outline-default rounded-2xl !p-4 !space-y-4 bg-white shadow-sm">
      <div className="flex items-start gap-3">
        <Avatar
          label={name}
          image={logo}
          className="!w-12 !h-12 !rounded-lg !bg-surface-success-default"
        />
        <div className="flex-1">
          <Typography
            variant="p"
            size="default"
            fontWeight="medium"
            className="text-surface-secondary-strong"
          >
            {name}
          </Typography>
          <Typography variant="p" size="small" className="text-surface-secondary-default">
            {abbreviation}
          </Typography>
        </div>
      </div>

      {status && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Typography
              variant="p"
              size="default"
              fontWeight="bold"
              className="text-surface-secondary-strong"
            >
              Status
            </Typography>
          </div>
          <Tag
            value={tabText[status]}
            severity={tagSeverity[status]}
            icon={tagIcon[status]}
            className="!px-2"
          />
          {status === StatusType.INACTIVE && refusingReason && (
            <div className="!mt-2 !p-4 flex justify-center items-center rounded-xl bg-surface-secondary-softer">
              <Typography variant="p" size="ultrasmall">
                {refusingReason}
              </Typography>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Typography
            variant="p"
            size="default"
            fontWeight="bold"
            className="text-surface-secondary-strong"
          >
            CNPJ
          </Typography>
          <Typography variant="p" size="small" className="text-surface-secondary-default">
            {cnpj}
          </Typography>
        </div>
        <div>
          <Typography
            variant="p"
            size="default"
            fontWeight="bold"
            className="text-surface-secondary-strong"
          >
            Contato
          </Typography>
          <Typography variant="p" size="small" className="text-surface-secondary-default">
            {contact}
          </Typography>
        </div>
      </div>

      <Button
        icon={<Icon outline icon="info" className="!text-xl" />}
        label="Ver detalhes"
        outlined
        className="!w-full"
        onClick={onViewDetails}
      />
    </div>
  );
};
