// backend/src/controllers/auth.ts
import { afterCommit, startTransaction } from '@models'
import authService from '@services/auth'
import { NextFunction, Request, Response } from 'express'

const checkUsername = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.checkUsername(req.query.username as string)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const clarify = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.clarify(req.get('authorization'))
        if (result) res.set('erp-user', JSON.stringify(result))
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const signin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.signin(req.user!, req.body)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await authService.signin(req.user!, req.body)
        if (result) res.set('erp-user', JSON.stringify(result))
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    })
}

const passwordRecovery = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await authService.passwordRecovery(req.body)
        t.afterCommit(() => {
        res.status(200).json(result)
        })
    }).catch(next)
}

const changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.changePassword(req.user!, req.body)
        res.status(200).json(result)
    } catch (err) {
        next(err)
    }
}

const me = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.me(req.user!)
        res.status(200).json(result)
    } catch (err) {
        next(err)
    }
}

const signinWithGoogle = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.loginGoogle(req.body.token, req.body.mode)
        res.status(200).json(result)
    } catch (err) {
        next(err)
    }
}
  
const validateGoogleToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { token } = req.query
        const result = await authService.validateGoogleToken(token as string)
        res.status(200).json(result)
    } catch (err) {
        next(err)
    }
}

const setGoogleAccount = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async () => {
        const result = await authService.setGoogleAccount(req.user!, req.body.g_token, req.body.mode)
        afterCommit(() => {
        res.status(200).json(result)
        })
    }).catch(next)
}
  
const unlinkGoogleAccount = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async () => {
        const result = await authService.unlinkGoogleAccount(req.user!, req.body)
        afterCommit(() => {
        res.status(200).json(result)
        })
    }).catch(next)
}



const authController = {
    checkUsername,
    clarify,
    signin,
    update,

    passwordRecovery,
    changePassword,
    me,
    
    signinWithGoogle,
    validateGoogleToken,
    setGoogleAccount,
    unlinkGoogleAccount
}

export default authController