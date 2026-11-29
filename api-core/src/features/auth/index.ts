import { Router } from "express";
import { requestCodeRoute } from "./request-code/request-code.route.js";

export const authRouter = Router();

authRouter.use(requestCodeRoute);
// later: authRouter.use(verifyCodeRoute); authRouter.use(logoutRoute);