// src/models/permission.ts
import { BelongsToManyGetAssociationsMixin, DataTypes, Model, Sequelize } from 'sequelize'
import Group from './group'
import { IPermission, PermissionType } from '@interfaces/permission'
import { LoginType } from '@interfaces/login'

export default class PermissionModel extends Model<IPermission, IPermission> {
  declare id: string
  declare key: string
  declare mode: LoginType
  declare type: PermissionType
  
  declare getGroups: BelongsToManyGetAssociationsMixin<Group>

  static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  PermissionModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
      },
      key: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      mode: {
        type: DataTypes.ENUM(...Object.keys(LoginType)),
        allowNull: false,
      },

      type: {
        type: DataTypes.ENUM(...Object.keys(PermissionType)),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'permission',
      timestamps: false,
    },
  )

  PermissionModel.toQuery = toQuery.bind(PermissionModel, 'permission')
}

export const associate = () => {
}