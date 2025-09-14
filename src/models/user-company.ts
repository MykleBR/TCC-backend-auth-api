// src/models/user-company.ts
import { IUserCompany, UserCompanyStatus } from '@interfaces/user-company'
import { CompanyModel } from '@models'
import { CreationOptional, DataTypes, Model, Sequelize } from 'sequelize'

export default class UserCompanyModel extends Model<IUserCompany, IUserCompany> implements IUserCompany {
  declare id?: CreationOptional<string>
  declare id_company: string
  declare id_user: string
  declare status: UserCompanyStatus
  declare accepted: boolean

  static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  UserCompanyModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      id_company: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      id_user: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM(...Object.keys(UserCompanyStatus)),
        defaultValue: UserCompanyStatus.PENDING,
      },
      accepted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'user_company',
      timestamps: false,
    },
  )
  UserCompanyModel.toQuery = toQuery.bind(UserCompanyModel, 'user_company')
}

export const associate = () => {
  UserCompanyModel.belongsTo(CompanyModel, { foreignKey: 'id_company', targetKey: 'id', as: 'company' })
}

