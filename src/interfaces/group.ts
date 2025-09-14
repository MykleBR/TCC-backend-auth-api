// src/interfaces/group.ts
import { IGroupPermission } from './group-permission'

export interface IGroup {
  id?: string
  name: string
  id_user?: string
  id_company: string
  permissions?: Array<IGroupPermission>
  main: boolean
  created_at?: Date
  updated_at?: Date
  deleted_at?: Date
}
