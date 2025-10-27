import { Request, Response, NextFunction } from 'express';
import { userService } from './user.service';
import { CustomError } from '../../utils/exception';
import { HttpErrorStatus } from '../../utils/utils.type';
import { Role } from './user.entity';
import { createArgonHash } from '../auth/util/util.argon';


export class UserController {
  private service = userService;

  getUsers = async (
    req: Request<{}, {}, {}, { page?: string; limit?: string }>,
    res: Response
  ) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const { users, totalRecords } = await this.service.getUsers(page, limit);
    res.paginationResponse(users, { page, limit, totalRecords });
  };

  getUser = async (req: Request<{ uid: string }>, res: Response) => {
    const id = req.params.uid;
    if (!id) return res.status(400).json({ error: 'ID required' });

    const user = await this.service.getUser(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.ok(user);
  };
  
getMe = async(req: Request, res: Response, next: NextFunction) => {
    try {
    console.log('getMe method called');
    const user = await this.service.getUser((req as any).user?.id);    
      console.log('user in getMe:', user);
      
      if (!user) {
        throw new CustomError(
          "User not found in request", 
          "AUTH", 
          HttpErrorStatus.Unauthorized
        );
      }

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

  createUser = async (req: Request, res: Response) => {
    const { name, email, password,role } = req.body;
    console.log(req.file);
    const avatar = req.file ? `/uploads/${req.file.filename}` : undefined;

    const user = await this.service.createUser(name, email, password, role,avatar);
    res.create(user);
    
  };

  createCoach = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await (req as any).user;
    console.log ('get me user in update ',user.role)
    if(user.role ===  "ADMIN") {
      const { name, email, password } = req.body;
      const avatar = req.file ? `/uploads/${req.file.filename}` : undefined;
      const user = this.service.createUser(name, email, password,Role.COACH,avatar);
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

  updateUser = async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id) return res.status(400).json({ error: 'ID required' });
    const user2 = await (req as any).user;

       const { name, email } = req.body;
        const avatar = req.file ? `/uploads/${req.file.filename}` : undefined;

        const user = await this.service.updateUser(id, name, email, avatar);
        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }
        res.create(user);
  };

  deleteUser = async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id) return res.status(400).json({ error: 'ID required' });

    const deleted = await this.service.deleteUser(id);
    if (!deleted) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.ok({});
  };


}

 export const seedAdminUser =async() => {
    const adminPassword = await createArgonHash("Admin123!");
      const adminUser = {
        name: "admin123",
        email: `admin@no.com`, // unique email every time
        password: adminPassword
        };
      const admin = await userService.createUser(
        adminUser.name,
        adminUser.email,
        adminUser.password,
        Role.ADMIN,
        undefined
      );
      return admin
  }

