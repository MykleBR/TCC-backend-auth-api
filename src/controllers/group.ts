import { startTransaction } from "@models"
import groupService from "@services/group"
import { Request, Response, NextFunction } from "express"

const get = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const result = await groupService.get(req.user!, id )
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await groupService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const create = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await groupService.create(req.user!, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const { body } = req.body
        const result = await groupService.update(req.user!, id, body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const destroy = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const result = await groupService.destroy(req.user!, id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const groupController = {
    get,
    list,
    create,
    update,
    destroy
}

export default groupController