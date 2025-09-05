// user.route.ts - FIXED VERSION
import { Router } from 'express';
import { UserController } from './user.controller';
import { uploadSingle } from '../../config/multer.config';
import { isAuthenticated } from '../../middleWare/auth.middleWare';

const router = Router();
const userController = new UserController();

// IMPORTANT: Put specific routes BEFORE parameterized routes
// GET /api/users/me - Get current user (must come BEFORE /:uid)
router.get('/me', isAuthenticated, userController.getMe);

router.patch('/me', isAuthenticated, userController.updateMe);

router.post('/coach', isAuthenticated,userController.createCoach);

// router.get('/me', (req, res, next) => {
//   // Mock user for testing
//   (req as any).user = {
//     id: 'u1',
//     name: 'Test User',
//     email: 'test@example.com',
//     role: 'STUDENT'
//   };
//   next();
// }, userController.getMe);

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