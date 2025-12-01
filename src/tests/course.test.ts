import { success } from 'zod';
import { authedTestAgent, authedTestAgent2, Course1, Course2, unAuthedTestAgent } from './helpers/supertestsetup';
import { Course } from '../module/course/course.entity';
import { userService } from '../module/user/user.service';
import { createArgonHash } from '../module/auth/util/util.argon';
import { extractFields } from '../utils/object';
import { createRandomCourse } from '../seeds/course.seed'
import { CourseRepository } from '../module/course/course.repo';
import { UserRepository } from '../module/user/user.repo';


describe('Course routes endpoints',()=>{

    beforeAll(async () => {
        const adminPassword = await createArgonHash("Admin123!"); // choose a secure default
        const adminUser = {
            name: "admin123",
            email: "admin@no.com",
            password: adminPassword,
            role:"ADMIN" 
        };
   await userService.createUser(adminUser.name, adminUser.email, adminUser.password, undefined,"ADMIN");
});
    

  it("GET /api/course should return array of Courses", async () => {
  const response = await unAuthedTestAgent.get("/api/Course"); // ⬅️ no auth needed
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
  const response = await authedTestAgent
    .patch(`/api/Course/${Course2.id}`)
    .send({ title: "Updated Course Title" });

  // Expect forbidden
  expect(response.statusCode).toBe(403);

  // Check the message instead of title
  expect(response.body).toHaveProperty('error');
  expect(response.body.error).toMatch(/not authorized|forbidden/i);
});


 it("should allow COACH to update their own course", async () => {
    const response = await authedTestAgent
      .patch(`/api/Course/${Course1.id}`)
      .send({ title: "Updated Course Title" });

    expect(response.statusCode).toBe(200);
    expect(response.body.title).toBe("Updated Course Title");
  });


  it('POST /api/Course coach and admin should create course and return course and saved to DB', async () => {
  const newCourseSeed = extractFields(createRandomCourse(), ["title", "description"]); 

  const response = await authedTestAgent.post('/api/Course').send(newCourseSeed);

  expect(response.status).toBe(201);
  expect(response.body).toMatchObject({
    title: newCourseSeed.title,
    description: newCourseSeed.description
  });

  const courseRepo = new CourseRepository();
  const createdCourse = await courseRepo.findByTitle(newCourseSeed.title);

  expect(createdCourse).toBeDefined();
  expect(Object.keys(createdCourse!).length).toBeGreaterThanOrEqual(6);

  console.log('Creator ID:', createdCourse?.creatorId);


   const userRepo = new UserRepository();
   const creator = await userRepo.findById(createdCourse!.creatorId);

   console.log('Creator role:', creator?.role);


  expect(creator).toBeDefined();
  expect(["COACH", "ADMIN"]).toContain(creator!.role);

});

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