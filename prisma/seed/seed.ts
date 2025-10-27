import { faker } from '@faker-js/faker';
import { PrismaClient } from '../../generated/prisma';
import { createRandomUser } from '../../src/seeds/user.seed';
import { createRandomCourse } from '../../src/seeds/course.seed';

const prisma = new PrismaClient();

export async function main() {
  // Clear all users
   prisma.user.deleteMany({});

  // Generate users
  const C_users = faker.helpers.multiple(() => createRandomUser('COACH'), { count: 3 });
  const S_users = faker.helpers.multiple(() => createRandomUser('STUDENT'), { count: 7 });

   const createdStudents = [];
  for (const userData of S_users) {
    const user =  prisma.user.create({ data: userData as any });
    createdStudents.push(user);
  }

  const createdCoaches = [];
  const courses = [];
  for (const userData of C_users) {
    const user =  prisma.user.create({
      data: {
        ...userData as any,
        courses: {
          createMany: {
            data: faker.helpers.multiple(createRandomCourse, { count: 3 }),
          },
        },
      },
      include: { courses: true }, 
    });
    createdCoaches.push(user);
  }
};

// Run directly if this file is executed
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });