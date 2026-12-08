import express from 'express';
import {createWorkflow,getWorkFlow,updateWorkflow,deleteWorkflow} from '../controllers/workflowController.js';
import authentication from '../middleware/auth.js';

const router = express.Router();
router.get("/",authentication,getWorkFlow);
router.post("/",authentication,createWorkflow);
router.patch("/",authentication,updateWorkflow);
router.delete("/",authentication,deleteWorkflow);

export default router;