import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import menuController from '@controllers/menu'

const router = Router()

router.use(isAuthenticated)
router.get('/', menuController.list)

export { router }
