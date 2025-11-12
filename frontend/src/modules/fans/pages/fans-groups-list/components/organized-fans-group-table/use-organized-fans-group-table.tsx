import { fansGroupsMock } from '@/modules/fans/mocks/fans-groups.mock';
import { FanGroupEntity, FanGroupStatus } from '@/types/fans-group';
import { Button, Icon, MenuRef, Tag } from '@uigovpe/components';
import { useDeferredValue, useMemo, useRef } from 'react';
import { OrganizedFansGroupTableProps } from './organized-fans-group-table';

export const useOrganizedFansGroupTable = ({ search }: OrganizedFansGroupTableProps) => {
  const menuLeft = useRef<MenuRef>(null);

  const menuActions = [
    { label: 'Editar', icon: <Icon icon="edit" />, command: () => console.log('Editar') },
    { label: 'Excluir', icon: <Icon icon="delete" />, command: () => console.log('Excluir') },
  ];

  const actionBodyTemplate = (rowData: FanGroupEntity) => {
    const handleActionClick = (event: any, rowData: FanGroupEntity) => {
      menuLeft?.current?.toggle(event);
      console.log(rowData);
    };

    return (
      <Button
        icon={<Icon icon="more_vert" />}
        tooltip="Menu de ações"
        link
        plain
        onClick={(e) => handleActionClick(e, rowData)}
      />
    );
  };
  const statusBodyTemplate = (rowData: FanGroupEntity) => {
    const severity = rowData.status === FanGroupStatus.ACTIVE ? 'success' : 'info';
    const statusLabel = rowData.status === FanGroupStatus.ACTIVE ? 'Ativo' : 'Inativo';
    return <Tag value={statusLabel} severity={severity} />;
  };

  const deferredSearch = useDeferredValue(search);

  const filteredData = useMemo(() => {
    return fansGroupsMock.filter((item) =>
      item.name.toLowerCase().includes(deferredSearch.toLowerCase())
    );
  }, [deferredSearch]);

  return {
    menuLeft,
    menuActions,
    actionBodyTemplate,
    statusBodyTemplate,
    filteredData,
  };
};
