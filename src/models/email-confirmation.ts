// src/models/email-confirmation.ts
import { DataTypes, Model, Sequelize } from 'sequelize'
import { EmailConfirmationStatus, EmailConfirmationType, IEmailConfirmation } from '@interfaces/email-confirmation'
import { UserModel } from '@models'

export default class EmailConfirmationModel
  extends Model<IEmailConfirmation, Omit<IEmailConfirmation, 'id' | 'created_at'>>
  implements IEmailConfirmation
{
  declare id?: string | undefined
  declare cpf: string
  declare email: string
  declare code: string
  declare status: EmailConfirmationStatus
  declare type: EmailConfirmationType
  declare created_at?: Date | undefined
  declare updated_at?: Date | undefined
  declare deleted_at?: Date | undefined
  static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  EmailConfirmationModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      cpf: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM(...Object.keys(EmailConfirmationStatus)),
        allowNull: false,
      },
      type: {
        type: DataTypes.ENUM(...Object.keys(EmailConfirmationType)),
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
      },
      updated_at: {
        type: DataTypes.DATE,
      },
      deleted_at: {
        type: DataTypes.DATE,
      }
    },

    {
      sequelize,
      updatedAt: false,
      modelName: 'email_confirmation',
    },
  )
  EmailConfirmationModel.toQuery = toQuery.bind(EmailConfirmationModel, 'email_confirmation')
}

export const associate = () => {
}

