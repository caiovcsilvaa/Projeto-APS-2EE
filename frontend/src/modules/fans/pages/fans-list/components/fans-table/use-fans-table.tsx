import { fansMock } from '@/modules/fans/mocks/fans.mock';
import { FanEntity } from '@/types/fans';
import { Button, Icon, MenuRef } from '@uigovpe/components';
import { useRouter } from 'next/navigation';
import { useDeferredValue, useMemo, useRef } from 'react';
import { FansTableProps } from './fans-table';

export const useFansTable = ({ search }: FansTableProps) => {
  const menuLeft = useRef<MenuRef>(null);
  const router = useRouter();
  const currentFanRef = useRef<FanEntity | null>(null);

  const handleView = () => {
    if (currentFanRef.current) {
      router.push(`/torcedores/${currentFanRef.current.cpf.replace(/\D/g, '')}`);
    }
  };

  const handleDelete = () => {
    if (currentFanRef.current) {
      console.log('Excluir:', currentFanRef.current);
    }
  };

  const menuActions = [
    {
      label: 'Ver',
      icon: <Icon icon="visibility" />,
      command: handleView,
    },
    {
      label: 'Excluir',
      icon: <Icon icon="delete" />,
      command: handleDelete,
    },
  ];

  const actionBodyTemplate = (rowData: FanEntity) => {
    const handleActionClick = (event: any) => {
      currentFanRef.current = rowData;
      menuLeft?.current?.toggle(event);
    };

    return (
      <Button
        icon={<Icon icon="more_vert" />}
        tooltip="Menu de ações"
        link
        plain
        onClick={handleActionClick}
      />
    );
  };

  const deferredSearch = useDeferredValue(search);

  const filteredData = useMemo(() => {
    if (!deferredSearch || deferredSearch.trim() === '') {
      return fansMock;
    }

    const searchLower = deferredSearch.toLowerCase().trim();
    const searchNumbers = deferredSearch.replace(/\D/g, '');

    return fansMock.filter((fan) => {
      const nameMatch = fan.name.toLowerCase().includes(searchLower);
      const cpfNumbers = fan.cpf.replace(/\D/g, '');
      const cpfMatch = searchNumbers && cpfNumbers.includes(searchNumbers);

      return nameMatch || cpfMatch;
    });
  }, [deferredSearch]);

  return {
    menuLeft,
    menuActions,
    actionBodyTemplate,
    filteredData,
  };
};
