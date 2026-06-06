
import express from 'express';
 import { getCurrentUser, saveAssistant } from '../Controllers/user.controller.js';
import { isAuth } from '../Middlewares/isAuth.js';

const userRouter=express.Router();


userRouter.get("/current-user",isAuth,getCurrentUser);
userRouter.post("/save-assistant",isAuth,saveAssistant);

export default userRouter;
