import { Router } from 'express'
import userController from '../controllers/user'
import { isAuthenticated } from '@middlewares/is-authenticated'

const router = Router()

router.route('/').post(userController.create)
router.use(isAuthenticated)
router.get('/', userController.list)
router.route('/permissions').get(userController.listPermissions)
router.route('/:id').get(userController.get).put(userController.update).delete(userController.destroy)

export { router }
