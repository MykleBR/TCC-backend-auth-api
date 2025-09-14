import { ILoginUser, LoginType } from "@interfaces/login"
import { PermissionModel, sequelize } from "@models"


const list = async (user: ILoginUser, params) => {
    let { mode } = user
    const filters = PermissionModel.toQuery({ ...params, mode })
    return await PermissionModel.findAndCountAll(filters)
  }


const permissionService = {
    list,
}

export default permissionService