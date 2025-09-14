// api-auth/src/routes/index.ts
import { Router } from 'express'
import { authRouter } from './auth'
import { router as groupRouter } from './groups'
import { router as menuRouter } from './menus'
import { router as permissionRouter } from './permissions'
import { router as userRouter } from './users'
import { emailConfirmationRouter } from './email-confirmation'
import companyRouter from './company'
import generalTokenRouter from './general-token'
import { inviteRouter } from './invite'

const router = Router()

router.use('/auth', authRouter)
router.use('/companies', companyRouter)
router.use('/general-tokens', generalTokenRouter)
router.use('/groups', groupRouter)
router.use('/menus', menuRouter)
router.use('/permissions', permissionRouter)
router.use('/users', userRouter)
router.use('/email-confirmation', emailConfirmationRouter)
router.use('/invite', inviteRouter)

export { router }
