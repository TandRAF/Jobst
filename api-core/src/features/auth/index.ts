import { Router } from "express";
import { registerRoute } from "./register/register.route.js";
import { checkEmailRoute } from "./check-email/check-email.route.js";

export const authRouter = Router();

authRouter.use(registerRoute);
authRouter.use(checkEmailRoute);