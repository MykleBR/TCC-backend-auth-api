import { ILoginUser } from "@interfaces/login"
import { GroupModel, GroupPermissionModel, PermissionModel, CompanyModel, UserModel, UserCompanyModel } from "@models"
import svcAddress from "./svc-core/address"


const create = async (user: ILoginUser, data: any) => {
  const {
    cnpj, fantasy_name, social_reason, state_registration,
    address_id, phone, email,
  } = data

  // Criação da escola
  const company = await CompanyModel.create({
    cnpj,
    fantasy_name,
    social_reason,
    state_registration,
    address_id,
    phone,
    email,
  })

  // Criação do grupo Admin vinculado à escola
  const group = await GroupModel.create({
    name: `Admin - ${company.fantasy_name}`,
    id_company: company.id,
    main: true,
  })

  // Buscar todas as permissões (modo ADMIN)
  const permissions = await PermissionModel.findAll()

  // Vincular todas as permissões ao grupo com nível FULL ACCESS
  const groupPermissionsData = permissions.map(permission => ({
    id_group: group.id,
    id_permission: permission.id,
    permission_level: 0xff, // FULL ACCESS → binário 11111111
  }))

  await GroupPermissionModel.bulkCreate(groupPermissionsData)

  return company
}

const list = async (user: ILoginUser, filter: any = {}) => {
  const { id_user } = user

  if (user?.mode == 'admin') {
    return {
      rows: await CompanyModel.findAll(),
      count: await CompanyModel.count(),
    }
  }

  const companies = await UserModel.findByPk(id_user, { 
      include: [
          {
            model: UserCompanyModel,
            as: 'companies',
            include: [{ model: CompanyModel, as: 'company' }], // Aqui garantimos que a escola está carregada
          },
        ],
      })

    if (!companies) {
        throw new Error('user.error.not_found')
    }

    return {
        rows: companies.companies || [],
        count: companies.companies?.length || 0,
    }
}


const get = async (user: ILoginUser, id: string) => {
  if (user?.mode == 'admin') {
    const company = await CompanyModel.findByPk(id)
    if (!company) {
      throw new Error('company.error.not_found')
    }
    const retorno = {
      ...company.get(),
    }
    return retorno
  }
  const company = await CompanyModel.findByPk(user.id_company)
  if (!company) {
    throw new Error('company.error.not_found')
  }


  const retorno = {
    ...company.get(),

  }
  return retorno
}

const update = async (user: ILoginUser, id:string, data: any) => {
  await CompanyModel.update(data, { where: { id } })
  return await CompanyModel.findByPk(id)
}

const destroy = async (user: ILoginUser, id: string) => {
}

const companyService = {
    get,
    list,
    create,
    update,
    destroy
}

export default companyService