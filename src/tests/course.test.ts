import { success } from 'zod';
import { Course } from '../module/course/course.entity';
import { userService } from '../module/user/user.service';
import { createArgonHash } from '../module/auth/util/util.argon';
import { extractFields } from '../utils/object';
import { createRandomCourse } from '../seeds/course.seed'
import { CourseRepository } from '../module/course/course.repo';
import { UserRepository } from '../module/user/user.repo';
import { prisma } from '../services/prisma.service';
import { unAuthedTestAgent, authedTestAgent, authedTestAgent2,user1,user2 } from './helpers/supertestsetup';
import { signJWT } from '../module/auth/util/jwt.utils';

let Course1:any;
let Course2:any;
describe('Course routes endpoints',()=>{

  beforeAll(async () => {
  await prisma.user.deleteMany({});
  const adminPassword = await createArgonHash("Admin123!");
  const adminUser = {
    name: "admin123",
    email: `admin@no.com`, // unique email every time
    password: adminPassword,
    role: "ADMIN",
  };
  await userService.createUser(
    adminUser.name,
    adminUser.email,
    adminUser.password,
    undefined,
    "ADMIN"
  );

  await prisma.user.createMany({
    data: [user1, user2],
  });

   Course1 = await prisma.course.create({
  data: {
    creatorId: user1.id,
    title: "Example Course",
    description: "Some description",
    image: "https://loremflickr.com/1965/3205/education?lock=4847681955766200",
  },
});

 Course2 = await prisma.course.create({
  data: {
    creatorId: user2.id,
    title: "Course 2",
    description: "Some description 2",
    image: "https://loremflickr.com/1965/3205/education?lock=4847681955766200",
  },
});

});


  it("GET /api/course should return array of Courses", async () => {
  const response = await unAuthedTestAgent.get("/api/Course"); 
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({
    success: true,
    data: expect.any(Array),
  });

  if (response.body.data.length) {
    const courseArr = response.body.data as Course[];
    expect(courseArr[0]).toMatchObject({
      title: expect.any(String),
      description: expect.any(String),
    });
  }
  console.log(response.body, "data ");
});

it("should not allow student to update any course", async () => {
  // console.log("User1:", user1);
  // console.log("User2:", user2);
  // console.log("Course1:", Course1);
  // console.log("Course2:", Course2);
  
  const response = await authedTestAgent2
    .patch(`/api/Course/${Course2.id}`)
    .send({ title: "Updated Course Title" });

  // Expect forbidden
  expect(response.statusCode).toBe(403);

  // Check the message
  expect(response.body).toHaveProperty('error');
 expect(response.body.error).toMatch(/not authorized|forbidden/i);

});


//  it("should allow COACH to update their own course", async () => {

//     const response = await authedTestAgent
//       .patch(`/api/Course/${Course1.id}`)
//       .send({ title: "Updated Course Title" });

//     expect(response.statusCode).toBe(200);
//     expect(response.body.title).toBe("Updated Course Title");
//   });


// it('POST /api/Course coach and admin should create course and return course and saved to DB', async () => {
//   // 1. Create a COACH user
//   const userRepo = new UserRepository();
//   const coachUser = await userRepo.create(
//   'coach@example.com',   // email
//   'Coach User',          // name
//   'hashedpassword',      // password
//   'COACH'               // role (optional)
// );

//   // 2. Sign JWT for that user
//   const token = signJWT({ sub: coachUser.id, name: coachUser.name });

//   // 3. Prepare course data
//   const newCourseSeed = extractFields(createRandomCourse(), ["title", "description"]);

//   // 4. Call API with Authorization header
//   const response = await authedTestAgent
//     .post('/api/Course')
//     .set('Authorization', `Bearer ${token}`)
//     .send(newCourseSeed);

//   expect(response.status).toBe(201);
//   expect(response.body).toMatchObject({
//     title: newCourseSeed.title,
//     description: newCourseSeed.description
//   });

//   // 5. Verify in DB
//   const courseRepo = new CourseRepository();
//   const createdCourse = await courseRepo.findById(response.body.id);

//   expect(createdCourse).toBeDefined();
//   console.log('Creator ID:', createdCourse!.creatorId);

//   const creator = await userRepo.findById(createdCourse!.creatorId);
//   expect(creator).toBeDefined();
//   expect(['COACH', 'ADMIN']).toContain(creator!.role);
// });



it('POST /api/Course - student cannot create courses', async () => {
  const newCourseSeed = extractFields(Course2, ["title", "description"]);

  // Send request using the student agent
  const response = await authedTestAgent2
    .post('/api/Course')
    .send(newCourseSeed);

  // ✅ Expect forbidden
  expect(response.status).toBe(403);
  expect(response.body).toHaveProperty('error');
  expect(response.body.error).toMatch(/only coaches and admins can create courses/i);
});

})