'use client';

import { Column, Menu, Table } from '@uigovpe/components';
import { useOrganizedFansGroupTable } from './use-organized-fans-group-table';

export type OrganizedFansGroupTableProps = {
  search: string;
};

export const OrganizedFansGroupTable = ({ search }: OrganizedFansGroupTableProps) => {
  const { menuLeft, menuActions, actionBodyTemplate, statusBodyTemplate, filteredData } =
    useOrganizedFansGroupTable({ search });

  return (
    <div className="w-full">
      <Table value={filteredData} paginator rows={10} totalRecords={300}>
        <Column field="name" header="Nome" />
        <Column field="cnpj" header="CNPJ" />
        <Column field="contact" header="Contato" />
        <Column field="acronym" header="SIGLA" />
        <Column field="status" header="Status" body={statusBodyTemplate} />
        <Column field="action" header="Ação" body={actionBodyTemplate} align="center" />
      </Table>
      <Menu model={menuActions} popup ref={menuLeft} popupAlignment="right" id="popup_menu_api" />
    </div>
  );
};
