import { Prisma } from "@prisma/client";
// import { CourseData } from "../../seeds/course.seed";
import { prisma } from "../../services/prisma.service";
import { Course } from "./course.entity";

export class CourseRepository {
  private CoursePrisma = prisma.course;

  findAll(query: Prisma.UserFindManyArgs['where']): Promise<Course[]> {
      return this.CoursePrisma.findMany({
        where: query
      })
    };

  // Get course by ID
  findById(id: string) {
    return this.CoursePrisma.findUnique ({
      where : {id} 
    });
  }

  findByTitle(title: string) {
    return this.CoursePrisma.findMany ({
      where : {title} 
    });
  }

  // Create new course
  create(title: string, description: string, creatorId: number, image?: string) {
    const course: Omit<Course,'id'> = {
      title,
      description,
      createdAt: new Date(),
      updatedAt: new Date(),
      image: image || null,
      creatorId
    };
    return this.CoursePrisma.create({data:{...course}});

  }

  // Update course
  update(id: string, title?: string, description?: string, image?: string) {
        return this.CoursePrisma.update({
      where: {id},
      data: { title, description, image, updatedAt: new Date() }
    });
  }

  // Delete course
  delete(id: string) {
    return this.CoursePrisma.delete({
      where: {id: id}
    });
  }
}
