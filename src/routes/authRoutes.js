import { Router } from 'express';
import { login, me, register, validateLogin, validateRegister, googleLogin } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/google', googleLogin);
router.get('/me', protect, me);

export default router;
