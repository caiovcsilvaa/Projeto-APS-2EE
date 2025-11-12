import { StarIcon } from '@/components/icons/star';
import { PrimaryCard } from '@/components/primary-card';
import { FanGroupEntity, FanGroupStatus } from '@/types/fans-group';
import { Typography } from '@uigovpe/components';

const fansGroupData: FanGroupEntity & { address: string } = {
  id: '1',
  name: 'Melhor Time de Pernambuco',
  acronym: 'MTPE',
  cnpj: '00.0000.001/0001-00',
  contact: '00.0000.001/0001-00',
  address: 'Rua Francisco Alvares Cabral, 100, Recife - PE',
  status: FanGroupStatus.ACTIVE,
};

const representative = {
  name: 'André José Luiz Andrade',
  role: 'representative',
  cpf: '123.456.789-10',
  email: 'andre.andrade@email.com',
  phone: '(81) 99999-8888',
};

export const FansGroupBasicInfo = () => {
  return (
    <div className="!space-y-4">
      <div className="flex items-center gap-3">
        <div className="!w-12 !h-12 rounded-lg flex items-center justify-center bg-surface-primary-soft">
          <StarIcon />
        </div>
        <div>
          <Typography variant="h4" fontWeight="bold" className="!text-surface-primary-default">
            {fansGroupData.name}
          </Typography>
          <Typography
            variant="p"
            size="default"
            fontWeight="bold"
            className="!text-surface-primary-soft"
          >
            {fansGroupData.acronym}
          </Typography>
        </div>
      </div>

      <div>
        <Typography variant="p" fontWeight="bold" size="default" className="text-text-default">
          CNPJ
        </Typography>
        <Typography variant="p" size="default" className="text-text-subdued">
          {fansGroupData.cnpj}
        </Typography>
      </div>

      <div>
        <Typography variant="p" fontWeight="bold" size="default" className="text-text-default">
          Contato
        </Typography>
        <Typography variant="p" size="default" className="text-text-subdued">
          {fansGroupData.contact}
        </Typography>
      </div>

      <div>
        <Typography variant="p" fontWeight="bold" size="default" className="text-text-default">
          Local Sede
        </Typography>
        <Typography variant="p" size="default" className="text-text-subdued">
          {fansGroupData.address}
        </Typography>
      </div>

      <div className="!space-y-2">
        <Typography variant="p" fontWeight="bold" size="default" className="text-text-default">
          Representante
        </Typography>
        <PrimaryCard
          name={representative.name}
          cpf={representative.cpf}
          email={representative.email}
          phone={representative.phone}
        />
      </div>
    </div>
  );
};
