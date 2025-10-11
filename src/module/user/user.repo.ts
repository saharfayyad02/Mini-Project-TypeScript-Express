import { Prisma } from '@prisma/client';
import { prisma } from '../../services/prisma.service';
import { User } from './user.entity';
import { Role } from '../../../generated/prisma';

export class UserRepository {
  private userPrisma = prisma.user;

  findAll(query: Prisma.UserFindManyArgs['where']): Promise<User[]> {
    return this.userPrisma.findMany({
      where: query
    })
    
  };

  findById(id: number){
    return this.userPrisma.findUnique({
    where: {id}
    });
  }

  findByEmail(email: string){
 return this.userPrisma.findUnique({
    where: {email}
    });  }
  
  findByRole(role: string) {
    return this.userPrisma.findMany({
      where: {role: role as Role}
    })
  }

  create(name: string, email: string, password: string, avatar?: string, role?: Role) {
    const user: Omit<User,'id'> = {
      name,
      email,
      createdAt: new Date(),
      updatedAt: new Date(),
      password,
      avatar: avatar || null,
      role: role ?? Role.STUDENT
    };
    return this.userPrisma.create({data:user});
  }


   update(
    id: number,
    name?: string,
    email?: string,
    avatar?: string
  ) {

    return this.userPrisma.update({
      where: {id},
      'data': { name, email, avatar,updatedAt: new Date()
  }
    })
  }

 
  delete(id: number) {
   return this.userPrisma.delete({
      where: {id}
  })
  }
}