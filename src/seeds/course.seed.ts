// seeds/course.seed.ts
import { faker } from "@faker-js/faker";
import { Course } from "../module/course/course.entity";

export function createRandomCourse(): Course {
  return {
    id: faker.string.uuid(),
    title: faker.lorem.words({ min: 3, max: 6 }), 
    description: faker.lorem.paragraph(),      
    image: faker.image.urlLoremFlickr({ category: 'education' }), 
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    creatorId: faker.string.uuid(),      
  };
}

export const CourseData: Course[] = faker.helpers.multiple(createRandomCourse, { count: 5 });
