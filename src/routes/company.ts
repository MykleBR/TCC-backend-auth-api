import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import companyController from '@controllers/company'

const companyRouter = Router()

companyRouter.use(isAuthenticated)
companyRouter.route('/').post(companyController.create).get(companyController.list)
// companyRouter.use(hasRole([UserRole.SERVICE, UserRole.ADMIN]))
companyRouter.route('/:id_company').get(companyController.get).put(companyController.update).delete(companyController.destroy)

export default companyRouter
