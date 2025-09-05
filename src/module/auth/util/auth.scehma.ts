import z, { ZodType } from 'zod';
import { userSchema } from '../../user/util/user.schema';
import { LoginDTO , RegisterDTO } from '../types/auth.dto';

export const registerDTOSchema = userSchema.pick({
  avatar: true,
  email: true,
  name: true,
  password: true,
  role: true
}) 
.extend({
  role: z.enum(["ADMIN", "COACH", "STUDENT"]).optional().default("STUDENT")
}) satisfies ZodType<RegisterDTO>;;

export const loginDTOSchema = userSchema.pick({
  email: true,
  password: true
}) satisfies ZodType<LoginDTO>;