import { RequestHandler, Router } from 'express';
import { uploadSingle } from '../../config/multer.config';
import { authController } from './auth.controller';
//import { isAuthenticated } from '../../middlewares/auth.middleware';

const router = Router();
//const userController = new authController();

//router.use(isAuthenticated);
// GET /api/users - Get all users
router.post('/register',uploadSingle('avatar'), authController.register.bind(authController));

router.post('/login', authController.login as RequestHandler);

router.post('/login-jwt', authController.login_jwt as RequestHandler);

// GET /api/users/:uid - Get user by ID
// router.post('/login', authController.login);

// // POST /api/users - Create user (with optional avatar)
// router.post('/logout', uploadSingle('avatar'), authController.logout);

// PUT /api/users/:id - Update user (with optional avatar)
// router.patch('/:id', uploadSingle('avatar'), userController.updateUser);

// // DELETE /api/users/:id - Delete user
// router.delete('/:id', userController.deleteUser);

export const authRouter = router;