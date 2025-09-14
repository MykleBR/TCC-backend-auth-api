import { DataTypes, Sequelize, Transaction } from 'sequelize'
import { api, database } from '../config'
import { initToQuery } from '@services/query'
import clsService from '@services/cls'
import GroupPermissionModel, * as groupPermission from './group-permission'
import GroupModel, * as group from './group'
import MenuModel, * as menu from './menu'
import PermissionModel, * as permission from './permission'
import UserGroupModel, * as userGroup from './user-group'
import UserModel, * as user from './user'
import EmailConfirmationModel, * as emailConfirmation from './email-confirmation'
import UserCompanyModel, * as user_company from './user-company'
import CompanyModel, * as company from './company'
import InviteModel, * as invite from './invite'
import logger from '@lib/logger'
import { Request } from 'express'
import { randomUUID } from 'crypto'

const namespace = clsService.getNamespace()

Sequelize.useCLS(namespace)

const sequelize = new Sequelize({
  dialect: 'postgres',

  database: database.database,
  host: database.host,
  port: database.port,
  username: database.username,
  password: database.password,
  logging: api.env == 'development' ? logger.log : false,
  schema: database.schema,

  define: {
    freezeTableName: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
    schema: database.schema,
  },

  dialectOptions: database.ssl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : { ssl: false },
})

export const startTransaction = (req: Request, callback: (t: Transaction) => Promise<void>) => {
  const transaction_id = req.get('__transaction') ?? randomUUID()

  return sequelize.transaction(async (t) => {
    clsService.setValue('user', req.user)
    clsService.setValue('__transaction', transaction_id)

    await callback(t)
  })
}
export const getTransaction = () => namespace.get(`transaction`)
export const afterCommit = (cb: (t?) => void) => {
  getTransaction().afterCommit(cb)
}

export { sequelize, Sequelize }
;(async () => {
  const models = [
    emailConfirmation,
    groupPermission,
    group,
    menu,
    permission,
    company,
    userGroup,
    user_company,
    user,
    invite
  ]

  const toQuery = initToQuery(sequelize)

  for (const { init } of models) {
    init(sequelize, toQuery)
  }

  for (const { associate } of models) {
    associate()
  }
})()

export {
  GroupPermissionModel,
  GroupModel,
  MenuModel,
  PermissionModel,
  UserGroupModel,
  UserModel,
  EmailConfirmationModel,
  UserCompanyModel,
  CompanyModel,
  InviteModel
}
