import { startTransaction } from "@models"
import inviteService from "@services/invite"
import { Request, Response, NextFunction } from "express"
import jwt from 'jsonwebtoken'

const INVITE_SECRET = process.env.INVITE_SECRET ?? 'supersecret'

const list = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await inviteService.listInvites(req.user!, req.query)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const invite = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await inviteService.invite(req.user!, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const resendInvite = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await inviteService.resendInvite(req.user!, req.params.id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const removeInvite = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await inviteService.removeInvite(req.user!, req.params.id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const decodeInvite = async (req: Request, res: Response) => {
    const { token } = req.body
  
    if (!token || typeof token !== 'string') {
      return res.status(400).json({ message: 'Token ausente ou inválido' })
    }
  
    try {
      const data = jwt.verify(token, INVITE_SECRET)
      return res.json(data)
    } catch (err) {
      return res.status(400).json({ message: 'Token de convite inválido ou expirado' })
    }
  }


const inviteController = {
    list,
    invite,
    resendInvite,
    removeInvite,
    decodeInvite,
}

export default inviteController