import { startTransaction } from "@models"
import userService from "@services/user"
import { Request, Response, NextFunction } from "express"

const get = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await userService.get(req.user!, req.params.id)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await userService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const create = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await userService.create(req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const { body } = req.body
        const result = await userService.update(req.user!, id, body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const destroy = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const result = await userService.destroy(req.user!, id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const listPermissions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await userService.listPermissions(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}


const userController = {
    create,
    get,
    list,
    update,
    destroy,
    listPermissions
}

export default userController