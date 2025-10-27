import { Request, Response, NextFunction } from 'express';
import { StringObject } from '../../utils/utils.type';
import { RegisterDTO, RegesterResponseDto, LoginDTO, LoginResponseDto} from './types/auth.dto';
import { userService } from '../user/user.service';
import { createArgonHash, verfiyArgonHash } from './util/util.argon';
import { removeFields } from '../../utils/object';
import { Role } from '../user/user.entity';


export class AuthService {
    private _userService = userService;


  public async register(payload:RegisterDTO ):Promise<RegesterResponseDto>{
     // hash passward
     const HashValue = await createArgonHash(payload.password);
     console.log(HashValue,'HashValue')
     // save user data in db
     const userData =  await this._userService.createUser(
      payload.name,
      payload.email,
      HashValue,
      payload.role as Role,
      payload.avatar??undefined
     )
     // return saved user
      return removeFields(userData,['password']);
      //return userData

    };
    
  public async login(payload: LoginDTO): Promise<LoginResponseDto | null> {
    // find email
    const foundUser = await this._userService.findByEmail(payload.email);
   // console.log(payload.password,'payload.password')
    //console.log(foundUser.password,'foundUser.password')


    // if no email => return error
    if (!foundUser) return null;
    const isPasswordMatch = await verfiyArgonHash(
      payload.password,
      foundUser.password
    );

    // match payload password with hashed password
    if (!isPasswordMatch) return null;

    return removeFields(foundUser, ['password']);
  }

}
