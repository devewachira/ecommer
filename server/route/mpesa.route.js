import { Router } from 'express';
import { mpesaCallbackController, stkPushController } from '../controllers/mpesa.controller.js';
import auth from '../middleware/auth.js';

const mpesaRouter = Router();

mpesaRouter.post('/stk-push', auth, stkPushController);
mpesaRouter.post('/callback', mpesaCallbackController); // M-Pesa callbacks do not require authentication from our users

export default mpesaRouter;
