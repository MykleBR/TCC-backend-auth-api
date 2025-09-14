import { IGroup } from "@interfaces/group"
import { IGroupPermission } from "@interfaces/group-permission"
import { ILoginUser } from "@interfaces/login"
import { GroupModel, GroupPermissionModel, UserGroupModel } from "@models"

const create = async (user: ILoginUser, data: any) => {
    const { id_user, id_company } = user
    const permissions = data.permissions
    const groupData: IGroup = {
        name: data.name,
        id_user,
        id_company: id_company as string,
        main: false
    }
    const groupCreated: IGroup = await GroupModel.create(groupData)

    await UserGroupModel.create({
        id_group: groupCreated.id as string,
        id_user: id_user as string
    })

    for (const permission of permissions) {
        await GroupPermissionModel.create({
            id_group: groupCreated.id as string,
            id_permission: permission.id_permission,
            permission_level: permission.permission
        })
    }

    return true
}

const list = async (user: ILoginUser, filter: any = {}) => {

    const { id_company } = user.mode === 'company' ? user : filter

    const groups = await GroupModel.findAll({
        where: {
            id_company
        }
    })
    return {
        rows: groups,
        count: groups.length
    }
}

const get = async (user: ILoginUser, id: string, filter?: any) => {
    const id_group = id

    const group = await GroupModel.findByPk(id_group, {include: ['permissions']})

    return group
}

const update = async (user: ILoginUser, id: string, data: any) => {
}

const destroy = async (user: ILoginUser, id: string) => {
    await GroupModel.destroy({ where: { id } })
}

const groupService = {
    get,
    list,
    create,
    update,
    destroy
}

export default groupService