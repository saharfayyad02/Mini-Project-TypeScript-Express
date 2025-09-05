import { Request, Response, NextFunction } from 'express';
import { userService } from './user.service';
import { CustomError } from '../../utils/exception';
import { HttpErrorStatus } from '../../utils/utils.type';
import { createArgonHash } from '../auth/util/util.argon';
import { UserDtoSchema } from './util/user.schema';
import { zodValidation } from '../../utils/zod.utils';

export class UserController {
  private service = userService;

  getUsers = (
    req: Request<{}, {}, {}, { page: string; limit: string }>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      console.log(req.query);
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const users = this.service.getUsers(page, limit);
      res.status(200).json(users);
    } catch (err) {
      next(err);
    }
  };

  getUser = (req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
    try {
      const id = req.params.uid;
      if (!id) return res.status(400).json({ error: 'ID required' });

      const user = this.service.getUser(id);
      if (!user) return res.status(404).json({ error: 'User not found' });

      res.status(200).json(user);
    } catch (err) {
      next(err);
    }
  };

   getMe = (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('getMe method called');
      
      const user = (req as any).user; // attached by isAuthenticated middleware
      console.log('user in getMe:', user);
      
      if (!user) {
        throw new CustomError(
          "User not found in request", 
          "AUTH", 
          HttpErrorStatus.Unauthorized
        );
      }

      // Return user data without password
      res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      });
    } catch (err) {
      console.log('Error in getMe:', err);
      next(err);
    }
  };



  createUser = (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password ,role} = req.body;
      const avatar = req.file ? `/uploads/users/${req.file.filename}` : undefined;

      const user = this.service.createUser(name, email, password, avatar,role);
      res.status(201).json(user);
    } catch (err) {
      next(err);
    }
  };


  updateMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = (req as any).user;
   // console.log ('get me user in update ',user.id)

    const payloadData = zodValidation(UserDtoSchema,req.body,"USER");
     //console.log('payload user in update ',payloadData)

    if (!user) {
      throw new CustomError(
        "User not found in request", 
        "USER", 
        HttpErrorStatus.Unauthorized
      );
    }

    const updateUser = await this.service.updateUser(
      user.id,
      payloadData.name,
      payloadData.email,
      payloadData.avatar,
    );
    return res.status(200).json(updateUser);

  } catch (err) {
    next(err);
  }
};

createCoach = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = (req as any).user;
    console.log ('get me user in update ',user.role)
    if(user.role ===  "ADMIN") {
      const { name, email, password } = req.body;
      const avatar = req.file ? `/uploads/${req.file.filename}` : undefined;
      const user = this.service.createUser(name, email, password, avatar);
      user.role = "COACH"
      return res.status(201).json(user);
    }
    else{
      throw new CustomError(
        "Only admin can create coach", 
        "USER", 
        HttpErrorStatus.Unauthorized
      );

    }


  } catch (err) {
    next(err);
  }
};


  deleteUser = (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      if (!id) return res.status(400).json({ error: 'ID required' });

      const deleted = this.service.deleteUser(id);
      if (!deleted) return res.status(404).json({ error: 'User not found' });

      res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  };

}

export const seedAdminUser = async () => {
  const existingAdmin = await userService.findByRole("ADMIN");
  if (existingAdmin) return; // Admin already exists

  const adminPassword = await createArgonHash("Admin123!"); // choose a secure default
  const adminUser = {
    name: "admin123",
    email: "admin@no.com",
    password: adminPassword,
    role:"ADMIN" 
  };

  await userService.createUser(adminUser.name, adminUser.email, adminUser.password, undefined,"ADMIN");
  console.log("✅ Admin user created: admin@no.com / admin123!");
};
