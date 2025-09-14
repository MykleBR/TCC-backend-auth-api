// src/models/group.ts
import {
  BelongsToManyGetAssociationsMixin,
  BelongsToManyRemoveAssociationsMixin,
  CreationOptional,
  DataTypes,
  Model,
  Sequelize,
} from 'sequelize'
import UserModel from './user'
import { IGroup } from '@interfaces/group'
import GroupPermissionModel from './group-permission'
import UserGroupModel from './user-group'

export default class GroupModel extends Model<IGroup, IGroup> {
  declare id: CreationOptional<string>
  declare name: string
  declare id_user?: string
  declare id_company: string
  declare main: boolean
  declare created_at?: Date
  declare updated_at?: Date
  declare deleted_at?: Date

  declare removePermissions: BelongsToManyRemoveAssociationsMixin<GroupPermissionModel, string>
  declare getPermissions: BelongsToManyGetAssociationsMixin<GroupPermissionModel>

  declare removeUsers: BelongsToManyRemoveAssociationsMixin<UserModel, string>
  declare getUsers: BelongsToManyGetAssociationsMixin<UserModel>

  static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  GroupModel.init(
    {
      id: {
        type: DataTypes.UUID,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      id_company: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      id_user: {
        type: DataTypes.UUID,
      },
      main: {
        type: DataTypes.BOOLEAN,
      },
      created_at: {
        type: DataTypes.DATE,
      },
      updated_at: {
        type: DataTypes.DATE,
      },
      deleted_at: {
        type: DataTypes.DATE,
      },
    },
    { sequelize, modelName: 'group', timestamps: false },
  )
  GroupModel.toQuery = toQuery.bind(GroupModel, 'group')
}

export const associate = () => {
  GroupModel.hasMany(GroupPermissionModel, {
    foreignKey: 'id_group',
    sourceKey: 'id',
    as: 'permissions',
  })
  GroupModel.belongsToMany(UserModel, {
    foreignKey: 'id_group',
    otherKey: 'id_user',
    as: 'users',
    through: UserGroupModel,
  })
}