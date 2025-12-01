import { CourseData } from "../../seeds/course.seed";
import { Course } from "./course.entity";

export class CourseRepository {
  private courses: Course[] = [];

  constructor(corseDB: Course[] = CourseData){
    this.courses = corseDB;
  }
  //   {
  //     id: "c1",
  //     title: "Intro to AI",
  //     description: "Learn the fundamentals of Artificial Intelligence.",
  //     image: "ai.png",
  //     createdAt: new Date("2025-01-01T10:00:00Z"),
  //     updatedAt: new Date("2025-01-01T10:00:00Z"),
  //     creatorId: "u1", // ✅ example user (COACH or ADMIN)
  //   },
  //   {
  //     id: "c2",
  //     title: "Web Development Bootcamp",
  //     description: "Full-stack web development with JavaScript, Node.js, and React.",
  //     image: "web.png",
  //     createdAt: new Date("2025-02-01T12:00:00Z"),
  //     updatedAt: new Date("2025-02-01T12:00:00Z"),
  //     creatorId: "u2", // ✅ another example user
  //   },
  // ];

  private idCounter = this.courses.length + 1;

  // Get all courses
  findAll(): Course[] {
    return this.courses;
  }

  // Get course by ID
  findById(id: string): Course | undefined {
    return this.courses.find((course) => course.id === id);
  }

   findByTitle(title: string): Course | undefined {
    return this.courses.find((course) => course.title === title);
  }

  // Create new course
  create(title: string, description: string, creatorId: string, image?: string): Course {
    const course: Course = {
      id: "c" + this.idCounter.toString(),
      title,
      description,
      createdAt: new Date(),
      updatedAt: new Date(),
      creatorId, // ✅ store the creator
    };

    if (image) {
      course.image = image;
    }

    this.idCounter++;
    this.courses.push(course);
    return course;
  }

  // Update course
  update(id: string, title?: string, description?: string, image?: string): Course | null {
    const course = this.findById(id);
    if (!course) return null;

    if (title) course.title = title;
    if (description) course.description = description;

    if (image !== undefined) {
      if (image === null) {
        delete course.image; // remove image if needed
      } else {
        course.image = image;
      }
    }

    course.updatedAt = new Date();
    return course;
  }

  // Delete course
  delete(id: string): boolean {
    const index = this.courses.findIndex((course) => course.id === id);
    if (index === -1) return false;

    this.courses.splice(index, 1);
    return true;
  }
}
