import zod, { ZodType } from 'zod';
import { Course } from '../course.entity';
import { objectIdSchema } from '../../../utils/zod.utils';

export const courseSchema = zod.object({
  title: zod.string().min(1, 'Title is required'),
  description: zod.string().min(1, 'description is required'),
  creatorId:objectIdSchema,
}) satisfies ZodType<Pick<Course, 'title' | 'description' | 'creatorId'>>;