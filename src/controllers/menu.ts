import menuService from "@services/menu"
import { Request, Response, NextFunction } from "express"

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await menuService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const menuController = {
    list
}

export default menuController