import { FansSchema } from '@fans/schemas/fans-schema';
import { Button, Dialog, Divider, Icon } from '@uigovpe/components';
import { useState } from 'react';
import { AssociateFanSearch } from '../associate-fan-search';

type AssociateFanDialog = {
  trigger: (onOpen: () => void) => React.ReactNode;
  onConfirm: (fan: FansSchema[]) => void;
};

export const AssociateFanDialog = ({ trigger, onConfirm }: AssociateFanDialog) => {
  const [visibleDefaultIcon, setVisibleDefaultIcon] = useState(false);

  const [fans, setFans] = useState<FansSchema[]>([]);

  const handleCancel = () => {
    setFans([]);
    setVisibleDefaultIcon(false);
  };

  const handleConfirm = () => {
    onConfirm(fans);
    setFans([]);
    setVisibleDefaultIcon(false);
  };

  return (
    <>
      {trigger(() => setVisibleDefaultIcon(true))}
      <Dialog
        icon={<Icon icon="hexagon" outline className="text-surface-primary-default !text-2xl" />}
        visible={visibleDefaultIcon}
        modal
        closeIcon={<Icon icon="close" className="text-surface-primary-default !text-[30px]" />}
        header="Associar Torcedor"
        onHide={() => {
          handleCancel();
        }}
      >
        <div className="relative">
          <AssociateFanSearch
            label="Buscar por nome"
            selectedItems={fans}
            onRemove={(item) => setFans(fans.filter((fan) => fan.cpf !== item.cpf))}
            onSearch={(value) => setFans((prev) => [...prev, value as FansSchema])}
          />

          <Divider />

          <div className="flex gap-2 w-full justify-end">
            <Button label="Cancelar" outlined onClick={handleCancel} />
            <Button label="Salvar" onClick={handleConfirm} disabled={fans.length === 0} />
          </div>
        </div>
      </Dialog>
    </>
  );
};
