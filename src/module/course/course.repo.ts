;
import { ClientSession } from "mongoose";
import { Course } from "./course.entity";
import { CourseModel } from "./course.model";
import { CreateCourseDTO } from "./types/dto";

export class CourseRepository {

  async findAll(page: number, limit: number) {
      const cources = await CourseModel.find()
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('creatorId');

    const coursesCount = await CourseModel.countDocuments();
    return { cources, coursesCount };
    };

  // Get course by ID
  async findById(id: string) {
    return await CourseModel.findById(id).populate('creatorId');
  }

  async findByTitle(title: string) {
    return await CourseModel.findById(title).populate('creatorId');
  }

  // Create new course
  async create(course: CreateCourseDTO , txSession: ClientSession) {
    const [createCourse] = await CourseModel.create([course],{ session: txSession });
      return createCourse!.populate('creatorId');
  }

  async createwithoutsession(course: CreateCourseDTO ) {
    const createCourse = await CourseModel.create(course);
      return createCourse!.populate('creatorId');
  }

  // Update course
  async update(id: string, course: Partial<Course>): Promise<Course | null> {
      return CourseModel.findByIdAndUpdate(id, course, { new: true });
  }

  // Delete course
  async delete(id: string,txSession: ClientSession): Promise<Course | null>  {
    return CourseModel.findByIdAndDelete(id, { session:txSession });
  }
  async deletewithoutsession(id: string): Promise<Course | null>  {
    return CourseModel.findByIdAndDelete(id);
  }
}

export const CourseRepo = new CourseRepository();
