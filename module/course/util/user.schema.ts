import z, { ZodType } from 'zod';
import { User } from '../course.entity';

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  avatar: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  password: z.string().min(8), // hash value,
  role: z.enum(['ADMIN', 'COACH', 'STUDENT'])
}) satisfies ZodType<User>;


export const UserDtoSchema = userSchema.pick({
  name: true,
  email: true,
  password: true
}) satisfies ZodType<User>;