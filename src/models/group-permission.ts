// src/models/group-permission.ts
import { IGroupPermission } from '@interfaces/group-permission'
import { DataTypes, Model } from 'sequelize'

export default class GroupPermissionModel extends Model<IGroupPermission, IGroupPermission> {
  declare id_group: string
  declare id_permission: string
  declare permission_level: number
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  GroupPermissionModel.init(
    {
      id_group: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },

      id_permission: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },

      permission_level: {
        type: DataTypes.INTEGER,
      },

    },
    {
      sequelize,
      modelName: 'group_permission',
      timestamps: false,
    },
  )
  GroupPermissionModel.toQuery = toQuery.bind(GroupPermissionModel, 'group_permission')
}

export const associate = () => {
  
}