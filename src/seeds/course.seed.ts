// seeds/course.seed.ts
import { faker } from "@faker-js/faker";
import { Course } from "../module/course/course.entity";

export function createRandomCourse() {
  const randomCourse: Omit<Course, 'id' | 'creatorId'> = {
    title: faker.lorem.words({ min: 3, max: 6 }), 
    description: faker.lorem.sentence(),      
    image: faker.image.urlLoremFlickr({ category: 'education' }), 
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  };
  return randomCourse;
}
