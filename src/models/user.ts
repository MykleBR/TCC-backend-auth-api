// src/models/user.ts
import {
  BelongsToManyAddAssociationsMixin,
  BelongsToManyGetAssociationsMixin,
  BelongsToManyRemoveAssociationsMixin,
  BelongsToManySetAssociationsMixin,
  CreationOptional,
  DataTypes,
  HasManyCreateAssociationMixin,
  HasManyGetAssociationsMixin,
  HasManyHasAssociationMixin,
  HasManyRemoveAssociationMixin,
  Model,
  Sequelize,
} from 'sequelize'
import { hashSync, verifySync } from '@node-rs/bcrypt'
import UserCompanyModel from './user-company'
import GroupModel from './group'
import { IUser, UserRole, UserStatus } from '@interfaces/user'
import { IUserCompany } from '@interfaces/user-company'

export default class UserModel extends Model<IUser, IUser> implements IUser {
  declare id: CreationOptional<string>
  declare username: string
  declare password: string
  declare status: UserStatus
  declare email: string
  declare email_confirmed?: boolean
  declare roles: UserRole[]
  declare companies?: IUserCompany[]
  declare google_id?: string | null
  declare person_id?: string
  declare deleted_at?: Date
  declare updated_at?: Date
  declare created_at?: Date

  declare createCompany: HasManyCreateAssociationMixin<UserCompanyModel>
  declare removeCompany: HasManyRemoveAssociationMixin<UserCompanyModel, string>
  declare hasCompany: HasManyHasAssociationMixin<UserCompanyModel, string>
  declare getCompanies: HasManyGetAssociationsMixin<UserCompanyModel>

  declare addGroups: BelongsToManyAddAssociationsMixin<GroupModel, string>
  declare getGroups: BelongsToManyGetAssociationsMixin<GroupModel>
  declare removeGroups: BelongsToManyRemoveAssociationsMixin<GroupModel, string>
  declare setGroups: BelongsToManySetAssociationsMixin<GroupModel, string>

  static toQuery

  checkPassword(password) {
    return verifySync(password, this.getDataValue('password'))
  }
}

export const init = async (sequelize: Sequelize, toQuery) => {
  UserModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        set(value: string) {
          value && this.setDataValue('password', hashSync(value))
        },
        get() {
          return undefined
        },
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email_confirmed: {
        type: DataTypes.BOOLEAN,
      },

      roles: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },

      google_id: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      person_id: {
        type: DataTypes.UUID,
        allowNull: true,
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
    {
      sequelize,
      modelName: 'user',
      paranoid: true,
    },
  )
  UserModel.toQuery = toQuery.bind(UserModel, 'user')
}

export const associate = () => {
  UserModel.hasMany(UserCompanyModel, { foreignKey: 'id_user', sourceKey: 'id', as: 'companies' }),
  UserModel.belongsToMany(GroupModel, {
    foreignKey: 'id_user',
    otherKey: 'id_group',
    as: 'groups',
    through: 'user_group'
  })
}

