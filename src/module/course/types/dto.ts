import { Course } from "../course.entity";

export type CreateCourseDTO = Pick<Course, 'title' | 'description' | 'creatorId'>;