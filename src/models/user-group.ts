// src/models/user-group.ts
import { IUserGroup } from '@interfaces/user-group'
import { DataTypes, Model, Sequelize } from 'sequelize'

export default class UserGroupModel extends Model<IUserGroup, IUserGroup> {
  declare id_group: string
  declare id_user: string
  static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  UserGroupModel.init(
    {
      id_group: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },

      id_user: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'user_group',
      timestamps: false,
    },
  )
  UserGroupModel.toQuery = toQuery.bind(UserGroupModel, 'user_group')
}

export const associate = () => {
}

