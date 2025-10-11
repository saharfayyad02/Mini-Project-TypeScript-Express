import { CourseRepository } from './course.repo';
import { Course } from './course.entity';

class CourseService {
  private repository = new CourseRepository();

  getCourses(page: number, limit: number): Promise<Course[]> {
    return this.repository.findAll({});
  }

  getCourse(id: string) : Promise<Course | null> {
    return this.repository.findById(id);
  }

  public createCourse(
    title: string,
    description: string,
    creatorId: number,
    image?: string
  ): Promise<Course> {
    return this.repository.create(title, description,creatorId, image);
  }

  updateCourse(
    id: string,
    title: string,
    description: string,
    image?: string,
  ) {
    return this.repository.update(id, title, description, image);
  }

  deleteCourse(id: string) {
    return this.repository.delete(id);
  }

  isCourseIdExist(id: string) {
    return !!this.repository.findById(id);
  }
}

export const courseService = new CourseService();