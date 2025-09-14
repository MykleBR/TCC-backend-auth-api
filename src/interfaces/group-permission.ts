// src/interfaces/group-permission.ts
export interface IGroupPermission {
  id_group: string
  id_permission: string
  permission_level: number
  created_at?: Date
  updated_at?: Date
  deleted_at?: Date
}
