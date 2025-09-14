// src/models/invite.ts
import { IInvite } from '@interfaces/invite'
import { PersonType } from '@interfaces/person'
import { DataTypes, Model, Sequelize } from 'sequelize'

export default class InviteModel extends Model<IInvite, Omit<IInvite, 'id'>> {
    declare id: string
    declare name: string
    declare email: string
    declare person_type: PersonType
    declare groups: string[]
    declare id_company: string
    static toQuery
}

export const init = async (sequelize: Sequelize, toQuery) => {
  InviteModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      person_type: {
        type: DataTypes.ENUM(...Object.keys(PersonType)),
        allowNull: false,
      },
      groups: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        allowNull: false,
        defaultValue: [],
        set(value: unknown) {
          let normalized: string[] = []
          if (Array.isArray(value)) {
            normalized = value.map((v) => String(v))
          } else if (typeof value === 'string') {
            try {
              const parsed = JSON.parse(value)
              normalized = Array.isArray(parsed) ? parsed.map((v) => String(v)) : [value]
            } catch (e) {
              normalized = [value]
            }
          }
          this.setDataValue('groups', normalized)
        },
      },
      id_company: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'invite',
      timestamps: false,
    },
  )
  InviteModel.toQuery = toQuery.bind(InviteModel, 'invite')
}

export const associate = () => {
}