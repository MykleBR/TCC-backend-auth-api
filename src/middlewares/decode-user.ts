import authService from '@services/auth'
import { NextFunction, Request, Response } from 'express'

export const decodeUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    req.user = authService.clarify(req.get('authorization'))
  } catch (err) {}
  next(null)
}
