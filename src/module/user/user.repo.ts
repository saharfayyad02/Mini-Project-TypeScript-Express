import { User,Role } from './user.entity';
import { UserModel } from './user.model';
import { ObjectId } from 'mongoose';

export class UserRepository {
  private userModel = UserModel;

  findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  findById(id: string){
    return this.userModel.findById(id);
  }

  findByEmail(email: string){
      return this.userModel.findOne({
        email
      }).exec();
   }

  async create(name: string, email: string, password: string, role:Role,avatar?: string) {
   
    return await this.userModel.create({
      name,
      email,
      password,
      avatar: avatar || null,
      role
    });
  }

  update(
    id: ObjectId,
    name?: string,
    email?: string,
    avatar?: string
  ) {

    return this.userModel.findByIdAndUpdate(id, {
      name,
      email,
      avatar: avatar || null
    },
    {new: true}).exec()
  }

  delete(id: ObjectId) {
   return this.userModel.findByIdAndDelete(id)
    }
  
}