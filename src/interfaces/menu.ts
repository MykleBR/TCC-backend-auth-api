// src/interfaces/menu.ts
export interface IMenu {
  id?: string
  id_parent?: string
  child?: boolean
  sequence: number
  mode: string
  title: string
  permission_key: string
  permission_value: number
  icon: string
  url?: string
  category: boolean
  created_at?: Date
  updated_at?: Date
  deleted_at?: Date
}