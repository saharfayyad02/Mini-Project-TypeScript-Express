import { CourseRepository } from './course.repo';
import { Course } from './course.entity';

class CourseService {
  private repository = new CourseRepository();

  getCourses(page: number, limit: number): Course[] {
    return this.repository.findAll();
  }

  getCourse(id: string): Course | undefined {
    return this.repository.findById(id);
  }

  public createCourse(
    title: string,
    description: string,
    creatorId: string,
    image?: string
  ): Course {
    return this.repository.create(title, description,creatorId, image);
  }

  updateCourse(
    id: string,
    title: string,
    description: string,
    image?: string,
  ): Course | null {
    return this.repository.update(id, title, description, image);
  }

  deleteCourse(id: string): boolean {
    return this.repository.delete(id);
  }

  isCourseIdExist(id: string): boolean {
    return !!this.repository.findById(id);
  }
}

export const courseService = new CourseService();