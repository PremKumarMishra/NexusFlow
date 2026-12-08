import express from 'express';
import expressRateLimit from 'express-rate-limit';
import {registerUser,loginUser,refreshUser} from '../controllers/profileController.js';
import workflowRouter from './workflow.js';

//Initialize Rate Limiters
const loginRateLimiter = expressRateLimit({
    windowMs : 1000 * 60 * 15,
    max: 5,
    message : {status : "Too many login attempts in short period of time"}
})

const refreshRateLimiter = expressRateLimit({
    windowMs : 1000 * 60 * 15,
    max: 20,
    message : {status : "Too many refresh attempts in short period of time"}
})

const router = express.Router();
router.post("/auth/register",registerUser);
router.post("/auth/login",loginRateLimiter,loginUser);
router.post("/auth/refresh",refreshRateLimiter,refreshUser);
router.use('/workflows',workflowRouter);


export default router;