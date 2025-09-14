// api-auth/src/routes/auth.ts
import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import { checkCaptcha } from '@middlewares/captcha'
import authService from '@services/auth'
import authController from '@controllers/auth'

const router = Router()

router.get('/check-username', authController.checkUsername)
router.get('/clarify', authController.clarify)
router.post('/signin', checkCaptcha, authService.authenticateLocal(), authController.signin)
router.post('/update', isAuthenticated, authController.update)
router.post('/password-recovery', checkCaptcha, authController.passwordRecovery)
router.post('/change-password', checkCaptcha, isAuthenticated, authController.changePassword)
router.get('/me', isAuthenticated, authController.me)

// Endpoint para autenticação via Google
router.post('/signin-google', authController.signinWithGoogle)
router.get('/validate-google-token', authController.validateGoogleToken)
router.post('/set-google-account', isAuthenticated, authController.setGoogleAccount)
router.post('/unlink-google-account', isAuthenticated, authController.unlinkGoogleAccount)

export { router as authRouter }
