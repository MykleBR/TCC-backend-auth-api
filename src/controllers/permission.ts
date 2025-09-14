import permissionService from "@services/permission"
import { Request, Response, NextFunction } from "express"

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await permissionService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const permissionController = {
    list
}

export default permissionController