// src/interfaces/permission.ts
import { LoginType } from './login'

export interface IPermission {
  id: string
  key: string
  mode: LoginType
  type: PermissionType
  created_at?: Date
  updated_at?: Date
  deleted_at?: Date
}

export enum PermissionType {
  GROUP = 'GRP',
  OPERATION = 'OPR',
  SCREEN = 'SCR',
  REPORT = 'REP',
}

export const PermissionTypeList = [
  { key: PermissionType.GROUP, name: 'Grupo', color: '', icon: '' },
  { key: PermissionType.OPERATION, name: 'Operação', color: '', icon: '' },
  { key: PermissionType.SCREEN, name: 'Telas', color: '', icon: '' },
  { key: PermissionType.REPORT, name: 'Relatórios', color: '', icon: '' },
]

export enum PermissionsBin {
  scr_CREATE = 0x01,
  scr_READ = 0x02,
  scr_UPDATE = 0x04,
  scr_DELETE = 0x08,

  opr_EXECUTE = 0x10,

  rep_VIEW = 0x20,
  rep_PRINT = 0x40,

  grp_ACCESS = 0x80,
}

export const PermissionsBinList = [
  { key: PermissionsBin.scr_CREATE, name: 'Cadastrar', icon: '', color: '' },
  { key: PermissionsBin.scr_READ, name: 'Ler', icon: '', color: '' },
  { key: PermissionsBin.scr_UPDATE, name: 'Atualizar', icon: '', color: '' },
  { key: PermissionsBin.scr_DELETE, name: 'Remover', icon: '', color: '' },
  { key: PermissionsBin.opr_EXECUTE, name: 'Executar', icon: '', color: '' },
  { key: PermissionsBin.rep_VIEW, name: 'Visualizar', icon: '', color: '' },
  { key: PermissionsBin.rep_PRINT, name: 'Imprimir', icon: '', color: '' },
  { key: PermissionsBin.grp_ACCESS, name: 'Acesso ao grupo', icon: '', color: '' },
]

export enum PermissionCompany {
  ADMIN = 'admin',
  ADMIN_DETAILS = 'admin.details',
  ADMIN_ACCESS = 'admin.access',
  ADMINISTRATIVE = 'administrative',
  ADMINISTRATIVE_DETAILS = 'administrative.details',
  ADMINISTRATIVE_ACCESS = 'administrative.access',
  PEDAGOGICAL = 'pedagogical',
  PEDAGOGICAL_DETAILS = 'pedagogical.details',
  FINANCE = 'finance',
  FINANCE_DETAILS = 'finance.details',
  HUMAN_RESOURCES = 'human-resources',
  HUMAN_RESOURCES_DETAILS = 'human-resources.details',
  MARKETING = 'marketing',
  MARKETING_DETAILS = 'marketing.details',
  INFRASTRUCTURE = 'infrastructure',
  INFRASTRUCTURE_DETAILS = 'infrastructure.details',
}


