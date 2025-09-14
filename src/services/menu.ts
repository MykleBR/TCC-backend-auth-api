import { QueryTypes } from 'sequelize'
import { sequelize } from '@models'
import { IMenu } from '@interfaces/menu'
import { ILoginUser, LoginType } from '@interfaces/login'
import { USER_MENUS_QUERY } from '../queries/menu'

const list = async (user: ILoginUser, params) => {
  const { key = null } = params
  const { id_user, id_company: userIdCompany, roles, mode } = user

  const is_admin = roles?.includes('admin')

  // Validação de acesso
  if (mode !== LoginType.COMPANY && !is_admin && mode !== LoginType.ADMIN) {
    throw { message: 'error.not_allowed', status: 400 }
  }

  // Montagem dos parâmetros de bind
  const bindParams: any = {
    id_user,
    mode,
    key,
    id_company: null,  // Default null, sempre presente
    is_admin: false,  // Default false, sempre presente
  }

  if (mode === LoginType.COMPANY) {
    bindParams.id_company = userIdCompany!  // Envia id_company correto
  } else if (mode === LoginType.ADMIN) {
    bindParams.is_admin = true  // Apenas nesse modo é true
  }

  const menus: Array<IMenu> = await sequelize.query(USER_MENUS_QUERY, {
    bind: bindParams,
    raw: true,
    mapToModel: true,
    type: QueryTypes.SELECT,
  })

  const treeMenus = menus
    .reduce((acc: IMenu[], menu: any, idx: number, source: any[]) => {
      if (menu.id_parent) {
        const parent = source.find((m) => m.id === menu.id_parent)
        if (parent) {
          if (!parent.children) parent.children = []
          parent.children.push(menu)
          parent.children.sort((a, b) => a.sequence - b.sequence)
        }
      } else {
        acc.push(menu)
      }
      return acc
    }, [])
    .sort((a, b) => a.sequence - b.sequence)

  return { rows: treeMenus, count: treeMenus.length }
}

const menuService = {
  list,
}

export default menuService
