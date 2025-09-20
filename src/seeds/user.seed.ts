import { faker } from '@faker-js/faker';
import { User } from '../module/user/user.entity';

export type Role = "ADMIN" | "COACH" | "STUDENT";

export function createRandomUser(role:Role): User {
  return {
    id: faker.string.uuid(),
    email: faker.internet.email(),
    name: faker.person.fullName(),
    password: faker.internet.password(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.anytime(),
    role: role//faker.helpers.arrayElement<Role>(["COACH" ,"STUDENT"])
  };
}

const coachUsers: User[] = faker.helpers.multiple(() => createRandomUser("COACH"), { count: 3 });

const studentUsers: User[] = faker.helpers.multiple(() => createRandomUser("STUDENT"), { count: 2 });

export const userData: User[] = [...coachUsers, ...studentUsers];