import { FanGroupEntity } from '@/types/fans-group';
import { Button, Dialog, Divider, Icon } from '@uigovpe/components';
import { useState } from 'react';
import { AssociateFansGroupSearch } from '../associate-fans-group-search';

type AssociateFansGroupDialogProps = {
  trigger: (onOpen: () => void) => React.ReactNode;
  onConfirm: (fansGroups: FanGroupEntity[]) => void;
  dialogProps?: {
    header?: React.ReactNode;
    icon: React.ReactNode;
  };
};

export const AssociateFansGroupDialog = ({
  trigger,
  onConfirm,
  dialogProps,
}: AssociateFansGroupDialogProps) => {
  const [visibleDefaultIcon, setVisibleDefaultIcon] = useState(false);

  const [fansGroups, setFansGroups] = useState<FanGroupEntity[]>([]);

  const handleCancel = () => {
    setFansGroups([]);
    setVisibleDefaultIcon(false);
  };

  const handleConfirm = () => {
    onConfirm(fansGroups);
    setFansGroups([]);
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
        header="Associar Torcida"
        onHide={() => {
          handleCancel();
        }}
        {...dialogProps}
      >
        <div className="relative">
          <AssociateFansGroupSearch
            label="Buscar por nome"
            selectedItems={fansGroups}
            onRemove={(item) => setFansGroups(fansGroups.filter((group) => group.id !== item.id))}
            onSearch={(value) => setFansGroups((prev) => [...prev, value as FanGroupEntity])}
          />

          <Divider />

          <div className="flex gap-2 w-full justify-end">
            <Button label="Cancelar" outlined onClick={handleCancel} />
            <Button label="Salvar" onClick={handleConfirm} disabled={fansGroups.length === 0} />
          </div>
        </div>
      </Dialog>
    </>
  );
};
