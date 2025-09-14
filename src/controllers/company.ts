import { startTransaction } from "@models"
import companyService from "@services/company"
import { Request, Response, NextFunction } from "express"

const get = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await companyService.get(req.user!, req.params?.id_company)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await companyService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const create = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await companyService.create(req.user!, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await companyService.update(req.user!, req.params.id_company, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const destroy = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const result = await companyService.destroy(req.user!, id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const companyController = {
    get,
    list,
    create,
    update,
    destroy
}

export default companyController