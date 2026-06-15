import { Router } from 'express';
import { sendOtp, verifyOtp } from '../controllers/auth.controller.js';
import { rateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/send-otp', rateLimiter, sendOtp);
router.post('/verify-otp', verifyOtp);

export default router;
