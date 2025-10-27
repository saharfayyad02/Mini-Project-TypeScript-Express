import { success } from 'zod';
import { Course } from '../module/course/course.entity';
import { userService } from '../module/user/user.service';
import { createArgonHash } from '../module/auth/util/util.argon';
import { extractFields } from '../utils/object';
import { createRandomCourse } from '../seeds/course.seed'
import { CourseRepository } from '../module/course/course.repo';
import { UserRepository } from '../module/user/user.repo';
import { prisma } from '../services/prisma.service';
import { unAuthedTestAgent, authedTestAgent, authedTestAgent2 } from './helpers/supertestsetup';
import { signJWT, verJWT } from '../module/auth/util/jwt.utils';
import { Role, User } from '../module/user/user.entity';
import { connectDB, disconnectDB } from '../services/mongoose.service';
import mongoose from 'mongoose';
import { courseService } from '../module/course/cource.service';
import { CourseModel } from '../module/course/course.model';
import { userMongoRepository } from '../module/user/user-mongo-repository';
import supertest from 'supertest';
import { app } from '../../server';
import { CreateCourseDTO } from '../module/course/types/dto'

let Course1:Course;
let Course2:Course;
let coach:User;
let student:User;
let admin:User;
describe('Course routes endpoints',()=>{

  beforeAll(async () => {
   await connectDB();
   await mongoose.connection.collection('courses').deleteMany({});
   await mongoose.connection.collection('users').deleteMany({});

  const adminPassword = await createArgonHash("Admin123!");
  const adminUser = {
    name: "admin123",
    email: `admin@no.com`, // unique email every time
    password: adminPassword
    };
  admin = await userService.createUser(
    adminUser.name,
    adminUser.email,
    adminUser.password,
    Role.ADMIN,
    undefined
  );

  coach = await userService.createUser(
    "sahar",
    "sahar@gmail.com",
    "123456789",
    Role.COACH,
    undefined
  );

  student = await userService.createUser(
    "ahmad",
    "ahmad@gmail.com",
    "123456789",
    Role.STUDENT,
    undefined
  );

   Course1 = await courseService.createCourse({
    title: "Example Course",
    description: "Some description",
    creatorId: coach._id || new mongoose.Types.ObjectId(),    
});

 Course2 = await courseService.createCourse({
    title: "Course 2",
    description: "Some description 2",
    creatorId: admin._id || new mongoose.Types.ObjectId(),
});

});
afterAll(async () => {
  await disconnectDB();
});


it("GET /api/course should return array of Courses", async () => {

  const response = await unAuthedTestAgent.get("/api/Course");
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({
    success: true,
    data: expect.any(Array),
    meta: expect.objectContaining({
      page: expect.any(Number),
      limit: expect.any(Number),
      totalPages: expect.any(Number),
      totalRecords: expect.any(Number),
    }),
  });

  if (response.body.data.length > 0) {
    const courseArr = response.body.data as Course[];
    expect(courseArr[0]).toMatchObject({
      title: expect.any(String),
      description: expect.any(String),
    });
  }

  console.log(response.body, "data");
});


// it("patch api/Course should not allow student to update any course", async () => {
//   // console.log("User1:", user1);
//   // console.log("User2:", user2);
//   // console.log("Course1:", Course1);
//   // console.log("Course2:", Course2);
  
//   const response = await authedTestAgent2
//     .patch(`/api/Course/${Course2.id}`)
//     .send({ title: "Updated Course Title" });

//   // Expect forbidden
//   expect(response.statusCode).toBe(403);

//   // Check the message
//   expect(response.body).toHaveProperty('error');
//  expect(response.body.error).toMatch(/not authorized|forbidden/i);

// });


//  it("should allow COACH to update their own course", async () => {

//     const response = await authedTestAgent
//       .patch(`/api/Course/${Course1.id}`)
//       .send({ title: "Updated Course Title" });

//     expect(response.statusCode).toBe(200);
//     expect(response.body.title).toBe("Updated Course Title");
//   });


it('POST /api/Course coach and admin should create course and return course and saved to DB', async () => {
  // 1. Create a COACH user
  const coach = await userMongoRepository.create(
    "manal",
    "manal@gmail.com",
    "123456789",
    Role.COACH,
    undefined
  );

  // 2. Sign JWT for that user
  const token = signJWT({ sub: coach._id.toString(), name: coach.name });

  // 3. Prepare course data (remove creatorId)
  const newCourse: CreateCourseDTO = {
    title: "Course 3",
    description: "Some description 3",
    creatorId: coach._id.toString()
  };

  const authedTestAgent2 = supertest
    .agent(app)
    .set("Authorization", `Bearer ${token}`)
    .set("Accept", "application/json");

  // 4. Call API
  const response = await authedTestAgent2
    .post('/api/Course')
    .send(newCourse);

  // 5. Check response
  expect(response.status).toBe(201);
  expect(response.body).toEqual(
    expect.objectContaining({
      success: true,
      data: expect.objectContaining({
        title: newCourse.title,
        description: newCourse.description,
        creatorId: expect.objectContaining({
          name: coach.name,
          email: coach.email,
          role: coach.role
        }),
      }),
    })
  );

  // Optional: you can also check if it's really in the DB
  const createdCourseInDB = await mongoose.connection
    .collection('courses')
    .findOne({ _id: new mongoose.Types.ObjectId(response.body.data.id) });

  expect(createdCourseInDB).toBeTruthy();
  expect(createdCourseInDB?.creatorId.toString()).toBe(coach._id.toString());
});




// it('POST /api/Course - student cannot create courses', async () => {
//   const newCourseSeed = extractFields(Course2, ["title", "description"]);

//   // Send request using the student agent
//   const response = await authedTestAgent2
//     .post('/api/Course')
//     .send(newCourseSeed);

//   // ✅ Expect forbidden
//   expect(response.status).toBe(403);
//   expect(response.body).toHaveProperty('error');
//   expect(response.body.error).toMatch(/only coaches and admins can create courses/i);
// });

})