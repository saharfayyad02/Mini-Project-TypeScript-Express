import { User } from "../user.entity"

export type UpdatedUser = {
  name: string,
  email: string,
  avatar?: string,
  password:string
}
export type LoginResponseDto = Omit<User,'password'>