import {Router} from 'express'
import { me, login, signup } from '../controllers/auth_controllers.js';
import { auth_middleware } from '../helper/auth_middleware.js';

export const authRouter = Router()

authRouter.post('/signup',signup);
authRouter.post('/login',login);
//do i really need this
authRouter.get("/me", auth_middleware, me)
//To code
authRouter.post("/refresh", refresh);

authRouter.post("/logout", logout);
