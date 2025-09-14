import { Router } from 'express'

import { isAuthenticated } from '@middlewares/is-authenticated'
import permissionController from '@controllers/permission'

const router = Router()

router.use(isAuthenticated)
router.get('/', permissionController.list)

export { router }
