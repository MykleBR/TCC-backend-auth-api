import { FindAndCountOptions, IncludeOptions} from 'sequelize'
import { ILoginUser, LoginType } from '@interfaces/login'
import jwt from 'jsonwebtoken'
import { frontend } from '@config'
import InviteModel from 'models/invite'
import svcEmail from './svc-message/email'


const INVITE_SECRET = process.env.INVITE_SECRET ?? 'supersecret'
const INVITE_EXPIRATION = '7d' // ou '1h', '30m'

const listInvites = async (user: ILoginUser, filter: any) => {
  return await InviteModel.findAndCountAll(filter)
}


const invite = async (user: ILoginUser, data: any) => {
  const payload = {
    name: data.name,
    email: data.email,
    person_type: data.person_type,
    groups: data.groups,
    id_company: user.mode == LoginType.COMPANY ? user.id_company : data.id_company,
    is_owner: data.is_owner
  }

  const token = jwt.sign(payload, INVITE_SECRET, { expiresIn: INVITE_EXPIRATION })

  await InviteModel.create(payload)
  
  const link = `${frontend.url}/auth/register/${token}`

  const body = {
    ...payload,
    link
  }

  await svcEmail.send(body)
}

const resendInvite = async (user: ILoginUser, id: string) => {
  return await invite(user, { id })
}


const removeInvite = async (user: ILoginUser, id: string) => {
  return await InviteModel.destroy({ where: { id } })
}

const validateInvite = async (user: ILoginUser, data: string) => {
}


const prepareQuery = (
  id_company: string | string[],
  query: FindAndCountOptions,
): FindAndCountOptions => {
  if (!query.include) query.include = []
  const includes = query.include as Array<IncludeOptions>
  const companies_inc = includes?.findIndex((inc: IncludeOptions) => inc.as == 'companies')

  if (companies_inc >= 0) includes.splice(companies_inc, 1)

  includes.push({
    association: 'companies',
    required: true,
    attributes: ['id_company', 'status', 'accepted'],
    where: { id_company },
  } as IncludeOptions)

  const groups_inc = includes?.find((inc: IncludeOptions) => inc.as == 'groups')

  if (groups_inc) {
    groups_inc.where = { id_company }
    groups_inc.required = true
  }

  query.distinct = true

  return query
}

const inviteService = {
  listInvites,
  invite,
  resendInvite,
  removeInvite,
  validateInvite,
  prepareQuery
}

export default inviteService
