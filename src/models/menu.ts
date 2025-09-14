// src/models/menu.ts
import { IMenu } from '@interfaces/menu'
import { CreationOptional, DataTypes, Model } from 'sequelize'

export default class MenuModel extends Model<IMenu, Omit<IMenu, 'id'>> {
  
  declare id: CreationOptional<string>
  declare id_parent?: string
  declare child?: boolean
  declare sequence: number
  declare mode: string
  declare title: string
  declare permission_key: string
  declare permission_value: number
  declare icon: string
  declare url?: string
  declare category: boolean
  declare created_at?: Date
  declare updated_at?: Date
  declare deleted_at?: Date
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  MenuModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      id_parent: {
        type: DataTypes.UUID,
      },
      child: {
        type: DataTypes.BOOLEAN,
      },
      sequence: {
        type: DataTypes.INTEGER,
      },
      mode: {
        type: DataTypes.STRING,
      },
      title: {
        type: DataTypes.STRING,
      },
      permission_key: {
        type: DataTypes.STRING,
      },
      permission_value: {
        type: DataTypes.INTEGER,
      },
      icon: {
        type: DataTypes.STRING,
      },
      url: {
        type: DataTypes.STRING,
      },
      category: {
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
    {
      sequelize,
      modelName: 'menu',
      timestamps: false,
    },
  )
  MenuModel.toQuery = toQuery.bind(MenuModel, 'menu')
}

export const associate = () => {
}