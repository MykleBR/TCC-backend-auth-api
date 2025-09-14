import { FindAndCountOptions, IncludeOptions, QueryTypes} from 'sequelize'
import { ILoginUser, LoginType } from '@interfaces/login'
import { sequelize, UserModel, UserCompanyModel, UserGroupModel, CompanyModel } from '@models'
import { USER_PERMISSIONS_QUERY } from '@queries/user'
import { UserStatus } from '@interfaces/user'
import svcPerson from './svc-core/person'
import { UserCompanyStatus } from '@interfaces/user-company'
import svcUser from './svc-auth/user'


const list = async (user: ILoginUser, filter: any = {}) => {
  const { id_company } = filter
  delete filter.id_company

  let query
  filter = UserModel.toQuery(filter)

  if (user.mode == LoginType.COMPANY) {
    if (id_company) {
      const _id_company = await svcUser.getCompany(user, id_company)
      if (!_id_company) {
        throw { message: 'user.error.not_allowed', status: 401 }
      }
    }

    query = prepareQuery(id_company ?? user.id_company!, filter)
  } else if ([LoginType.ADMIN, LoginType.SERVICE].includes(user.mode as LoginType)) {
    query = prepareQuery(id_company!, filter)
  } else {
    throw { message: 'user.error.not_allowed', status: 401 }
  }

  const result = await UserModel.findAndCountAll(query)
  return result
}

const create = async (data: any) => {
  const personData = {
    name: data.name,
    person_type: data.person_type,
    gender: data.gender,
    birthday: data.birthday,
    nationality: data.nationality,
    cpf: data.cpf,
    phone: data.phone
  }

  const person = await svcPerson.createPerson(personData)

  const userData = {
    username: data.username,
    password: data.password,
    status: UserStatus.ACTIVE,
    email: data.email,
    email_confirmed: true,
    roles: data.roles,
    google_id: data.google_id,
    person_id: person.id
  }
  const user = await UserModel.create(userData)

  const userCompanyData = {
    id_user: user.id,
    id_company: data.id_company,
    accepted: true,
    status: UserCompanyStatus.ACCEPTED
  }
  await UserCompanyModel.create(userCompanyData)

  for (const group of data.groups) {
    const userGroupData = {
      id_user: user.id,
      id_group: group
    }
    await UserGroupModel.create(userGroupData)
  }

  if (data.is_owner) {
    await CompanyModel.update({ responsible_id: user.id }, { where: { id: data.id_company } })
  }

  return {
    user,
    person
  }
}

const get = async (user: ILoginUser, id: string, filter?: any) => {
  if (user?.mode == 'admin') {
    return await UserModel.findByPk(id)
  }
  if (user?.mode == 'company') {
    return await UserModel.findByPk(user.id_user)
  }
}

const update = async (user: ILoginUser, id: string, data: any) => {
}

const destroy = async (user: ILoginUser, id: string) => {
}

const listPermissions = async (user: ILoginUser, params) => {
  let { key, id_user, id_company = null, mode} = params

  if (user.mode == LoginType.COMPANY) {
    id_user = user.id_user
    id_company = user.id_company
    mode = user.mode
  } else if (![LoginType.SERVICE, LoginType.ADMIN].includes(user.mode as LoginType)) {
    throw { message: 'error.not_allowed', status: 400 }
  }

  const permissions: Array<{ key: string; value: number }> = await sequelize.query(USER_PERMISSIONS_QUERY, {
    bind: {
      id_user,
      id_company,
      mode,
    },
    raw: true,
    type: QueryTypes.SELECT,
  })

  const result = permissions.reduce((acc: any, { key, value }) => {
    acc[key] = value
    return acc
  }, {})
  return result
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

const userService = {
  list,
  create,
  get,
  update,
  destroy,
  listPermissions,
  prepareQuery
}

export default userService
