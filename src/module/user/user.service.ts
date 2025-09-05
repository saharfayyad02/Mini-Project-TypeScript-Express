import { UserRepository } from './user.repo';
import { User } from './user.entity';
import { LoginDTO } from '../auth/types/auth.dto';

class UserService {
  private repository = new UserRepository();

  getUsers(page: number, limit: number): User[] {
    return this.repository.findAll();
  }

  getUser(id: string): User | undefined {
    return this.repository.findById(id);
  }





  public findByEmail(email: string) {
    return this.repository.findByEmail(email);
  }

   public findByRole(Role: string) {
    return this.repository.findByRole(Role);
  }


  public createUser(
    name: string,
    email: string,
    password: string,
    avatar?: string,
    role?:"ADMIN" | "COACH" | "STUDENT" 
  ): User {
    return this.repository.create(name, email, password, avatar,role);
  }

  updateUser(
    id: string,
    name?: string,
    email?: string,
    avatar?: string,
  ): User | null {
    return this.repository.update(id, name, email, avatar);
  }

  deleteUser(id: string): boolean {
    return this.repository.delete(id);
  }

  isUserIdExist(id: string): boolean {
    return !!this.repository.findById(id);
  }
}

export const userService = new UserService();