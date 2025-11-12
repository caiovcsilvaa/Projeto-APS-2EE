export enum FanGroupStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export type FanGroupEntity = {
  id: string;
  name: string;
  cnpj: string;
  contact: string;
  acronym: string;
  status: FanGroupStatus;
};
