'use client';

import { Column, Menu, Table } from '@uigovpe/components';
import { useFansTable } from './use-fans-table';

export type FansTableProps = {
  search: string;
};

export const FansTable = ({ search }: FansTableProps) => {
  const { menuLeft, menuActions, actionBodyTemplate, filteredData } = useFansTable({ search });

  return (
    <div className="w-full">
      <Table value={filteredData} paginator rows={10} totalRecords={filteredData.length}>
        <Column field="name" header="Nome" />
        <Column field="role" header="Função" />
        <Column field="cpf" header="CPF" />
        <Column field="email" header="Email" />
        <Column field="phone" header="Celular" />
        <Column field="action" header="Ação" body={actionBodyTemplate} align="center" />
      </Table>
      <Menu model={menuActions} popup ref={menuLeft} popupAlignment="right" id="popup_menu_fans" />
    </div>
  );
};
