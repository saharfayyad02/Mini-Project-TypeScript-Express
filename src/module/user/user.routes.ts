// user.route.ts - FIXED VERSION
import { Router } from 'express';
import { UserController } from './user.controller';
import { uploadSingle } from '../../config/multer.config';
import { isAuthenticated } from '../../middleWare/auth.middleWare';

const router = Router();
const userController = new UserController();

//router.use(isAuthenticated)
// IMPORTANT: Put specific routes BEFORE parameterized routes
// GET /api/users/me - Get current user (must come BEFORE /:uid)
router.get('/me', isAuthenticated, userController.getMe);

router.patch('/me', isAuthenticated, userController.updateMe);

router.post('/coach', isAuthenticated,userController.createCoach);


// GET /api/users - Get all users
router.get('/', userController.getUsers);

// GET /api/users/:uid - Get user by ID (comes AFTER /me)
router.get('/:uid', userController.getUser);

// POST /api/users - Create user (with optional avatar)
router.post('/', uploadSingle('avatar'), userController.createUser);

// PUT /api/users/:id - Update user (with optional avatar)
//router.patch('/:id', uploadSingle('avatar'), userController.updateUser);

// DELETE /api/users/:id - Delete user
router.delete('/:id', userController.deleteUser);


export const userRouter = router;