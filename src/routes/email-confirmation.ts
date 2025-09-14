import emailConfirmationController from '@controllers/email-confirmation'
import { isAuthenticated } from '@middlewares/is-authenticated'
import { Router } from 'express'

const router = Router()

router.route(`/`).post(emailConfirmationController.create)
router.post('/send-code', emailConfirmationController.sendCode)
router.post('/resend-code', emailConfirmationController.resendCode)
router.post('/check-code', isAuthenticated, emailConfirmationController.checkCode)

export { router as emailConfirmationRouter }
