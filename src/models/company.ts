// src/models/company.ts
import { ICompany } from '@interfaces/company'
import { GroupModel, UserCompanyModel } from '@models'
import { CreationOptional, DataTypes, Model, Sequelize } from 'sequelize'

export default class CompanyModel extends Model<ICompany, Omit<ICompany, 'id'>> implements ICompany {
  declare id: CreationOptional<string>
  declare cnpj: string
  declare fantasy_name: string
  declare social_reason: string
  declare state_registration: string
  declare address_id: string
  declare phone: string
  declare email: string
  declare responsible_id?: string
  declare created_at?: Date
  declare updated_at?: Date
  declare deleted_at?: Date
  static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  CompanyModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },

      cnpj: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      fantasy_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      social_reason: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      state_registration: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      address_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },

      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      responsible_id: {
        type: DataTypes.UUID,
        allowNull: true,
          references: {
          model: 'users',
          key: 'id',
        }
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
      modelName: 'company',
      timestamps: false,
    },
  )
  CompanyModel.toQuery = toQuery.bind(CompanyModel, 'company')
}

export const associate = () => {
  CompanyModel.hasMany(UserCompanyModel, { foreignKey: 'id_company', as: 'userCompanies' })
  CompanyModel.hasMany(GroupModel, { foreignKey: 'id_company', as: 'groups' })
}
