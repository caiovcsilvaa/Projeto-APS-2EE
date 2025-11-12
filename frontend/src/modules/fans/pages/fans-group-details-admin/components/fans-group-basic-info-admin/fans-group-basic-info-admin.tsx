import { StarIcon } from '@/components/icons/star';
import { PrimaryCard } from '@/components/primary-card';
import { FanGroupEntity, FanGroupStatus } from '@/types/fans-group';
import { Typography } from '@uigovpe/components';

const fansGroupData: FanGroupEntity & { address: string } = {
  id: '1',
  name: 'Melhor Time de Pernambuco',
  acronym: 'MTPE',
  cnpj: '00.000.001/0001-00',
  contact: '00.000.001/0001-00',
  address: 'Rua Francisco Alvares Cabral, 100, Recife - PE',
  status: FanGroupStatus.ACTIVE,
};

const representative = {
  name: 'Nome do Torcedor',
  role: 'representative',
  cpf: '000.000.000-00',
  email: 'nome@email.com',
  phone: '(81) 9 0000-0000',
  image: undefined,
};

export const FansGroupBasicInfoAdmin = () => {
  return (
    <div className="rounded-2xl flex items-center gap-6 p-6">
      {/* Logo da Torcida */}
      <div className="flex-shrink-0">
        <div className="w-[340px] h-[340px] rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600">
          <div className="w-32 h-32">
            <StarIcon className="w-full h-full text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Informações */}
      <div className="flex-1 !space-y-6">
        {/* Nome e Sigla */}
        <div>
          <Typography variant="h3" fontWeight="bold" className="!text-surface-primary-default">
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

        {/* Grid com CNPJ, Contato e Local Sede */}
        <div className="grid grid-cols-2 gap-6">
          {/* CNPJ */}
          <div>
            <Typography
              variant="p"
              fontWeight="bold"
              size="default"
              className="text-surface-secondary-strong"
            >
              CNPJ
            </Typography>
            <Typography variant="p" size="default" className="text-surface-secondary-strong">
              {fansGroupData.cnpj}
            </Typography>
          </div>

          {/* Contato */}
          <div>
            <Typography variant="p" fontWeight="bold" size="default" className="text-text-default">
              Contato
            </Typography>
            <Typography variant="p" size="default" className="text-surface-secondary-strong">
              {fansGroupData.contact}
            </Typography>
          </div>

          {/* Local Sede */}
          <div className="col-span-2">
            <Typography
              variant="p"
              fontWeight="bold"
              size="default"
              className="text-surface-secondary-strong"
            >
              Local Sede
            </Typography>
            <Typography variant="p" size="default" className="text-surface-secondary-strong">
              {fansGroupData.address}
            </Typography>
          </div>
        </div>

        {/* Representante da Torcida */}
        <div className="!space-y-2">
          <Typography
            variant="p"
            fontWeight="bold"
            size="default"
            className="text-surface-secondary-strong"
          >
            Representante
          </Typography>

          <PrimaryCard
            name={representative.name}
            image={representative.image}
            cpf={representative.cpf}
            email={representative.email}
            phone={representative.phone}
          />
        </div>
      </div>
    </div>
  );
};
