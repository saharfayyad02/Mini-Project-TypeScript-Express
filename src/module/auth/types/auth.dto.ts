import e = require('express')
import {User} from '../../user/user.entity'
import { Role } from '../../../../generated/prisma'

export type LoginDTO = {
  email: string,
  password:string,
  role?:Role
}

export type LoginResponseDto = Omit<User,'password'>
export type LoginResponseDtoJWT =
{ 
  data:Omit<User,'password'>,
  token: string
}

export type RegisterDTO = Pick<User, 'avatar' | 'email' | 'name' | 'password' | 'role'>

export type RegesterResponseDto = Omit<User,'password'>
