
import { mongooseConnection } from '../../services/mongoose.service';
import { CustomError } from '../../utils/exception';
import { userMongoRepository } from '../user/user-mongo-repository';
import { UserRepository } from '../user/user.repo';
import { Course } from './course.entity';
import { CourseRepo } from './course.repo';
import { CreateCourseDTO } from './types/dto';

class CourseService {
   constructor(
    private CoursRepo = CourseRepo,
    private UserRepo = userMongoRepository
   ) {}

  getCourses = async (page: number, limit: number) => {
    return this.CoursRepo.findAll(page,limit);
  }

  getCourse = async (id: string)  => {
    return this.CoursRepo.findById(id);
  }

  createCourse = async (course: CreateCourseDTO) =>  {

     if (process.env.NODE_ENV === 'test' || process.env.NODE_ENV === 'development') {
        const createdCourse = await this.CoursRepo.createwithoutsession(course);
        // await this.UserRepo.incrementCourseCount(course.creatorId as string, 'increment',undefined);
        return createdCourse;
  }

     const createdCourse =  mongooseConnection.transaction(async (session) => {
      const createdCourse = await this.CoursRepo.create(course,session);
      await this.UserRepo.incrementCourseCount(course.creatorId as string,'increment',session)
      return createdCourse
    })
   return createdCourse  
  }

  updateCourse = async (id: string, course: Partial<Course>) => {
    return this.CoursRepo.update(id, course);
  }

 deleteCourse = async (id: string) => {
    if (process.env.NODE_ENV === 'test' || process.env.NODE_ENV === 'development') {
        const deletedCourse = await this.CoursRepo.deletewithoutsession(id);
        return deletedCourse;
  }

    await mongooseConnection.transaction(async (session) => {
      const deletedCourse = await this.CoursRepo.delete(id, session);
      if (!deletedCourse) throw new CustomError('Course not found', 'POST', 404);
      await this.UserRepo.incrementCourseCount(
        deletedCourse.creatorId as string,
        'decrement',
        session
      );
    });
  };

}

export type CourseServiceType = CourseService;

export const courseService = new CourseService();