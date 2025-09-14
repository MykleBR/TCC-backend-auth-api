import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import inviteController from '@controllers/invite'

const router = Router()

router.post('/decode', inviteController.decodeInvite)
router.use(isAuthenticated)
router.route('/').get(inviteController.list).post(inviteController.invite)
router.route('/:id').post(inviteController.resendInvite).delete(inviteController.removeInvite)

export { router as inviteRouter }
