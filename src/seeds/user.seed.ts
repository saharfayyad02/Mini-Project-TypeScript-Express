import { faker } from '@faker-js/faker';
import { User } from '../module/user/user.entity';
import { createRandomCourse } from './course.seed';
import { Course } from '../../generated/prisma';

type Role = "ADMIN"| "COACH" | "STUDENT";

export function createRandomUser(role:Role){ 
  const randomUser : Omit <User,'id'> ={
    email: faker.internet.email(),
    name: faker.person.fullName(),
    password: faker.internet.password(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.anytime(),
    avatar: faker.image.avatar(),
    role: role
  };
  return randomUser
}
