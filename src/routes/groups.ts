import { Router } from 'express'

import { isAuthenticated } from '@middlewares/is-authenticated'
import groupController from '@controllers/group'

const router = Router()

router.use(isAuthenticated)
router.route('/').post(groupController.create).get(groupController.list)
router.route('/:id').get(groupController.get).put(groupController.update).delete(groupController.destroy)

export { router }
