import { Router } from 'express'
import auth from '../middleware/auth.js'
import { admin } from '../middleware/Admin.js'
import { createBannerController, getBannersController, deleteBannerController } from '../controllers/banner.controller.js'

const bannerRouter = Router()

bannerRouter.post('/create', auth, admin, createBannerController)
bannerRouter.get('/get', getBannersController)
bannerRouter.delete('/delete/:id', auth, admin, deleteBannerController)

export default bannerRouter
