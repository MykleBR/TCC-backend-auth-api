import { afterCommit, startTransaction } from "@models"
import emailConfirmationService from "@services/email-confirmation"
import { Request, Response, NextFunction } from "express"
import { start } from "repl"

const create = async (req: Request, res: Response, next: NextFunction) => {
  startTransaction(req, async () => {
    const result = await emailConfirmationService.create(req.user!, req.body)
    afterCommit(() => {
      res.status(200).json(result)
    })
  }).catch(next)
}

const sendCode = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async () => {
        const result = await emailConfirmationService.sendCode(req.user!, req.body)
        afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const resendCode = async (req: Request, res: Response, next: NextFunction) => {
  startTransaction(req, async () => {
    const result = await emailConfirmationService.resendCode(req.user!,req.body)
    afterCommit(() => {
      res.status(200).json(result)
    })
  }).catch(next)
}

const checkCode = async (req: Request, res: Response, next: NextFunction) => {
  startTransaction(req, async () => {
    const result = await emailConfirmationService.checkCode(req.user!, req.body)
    afterCommit(() => {
      res.status(200).json(result)
    })
  }).catch(next)
}

const emailConfirmationController = {
    create,
    sendCode,
    resendCode,
    checkCode
}

export default emailConfirmationController