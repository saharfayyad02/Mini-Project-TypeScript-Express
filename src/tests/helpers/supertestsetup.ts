import { userData } from "../../seeds/user.seed";
import supertest from "supertest";
import { app } from "../../../server";
import { signJWT } from "../../module/auth/util/jwt.utils";
import { CourseData } from "../../seeds/course.seed";


const user1 = userData.find(u => u.role === "COACH")!;
const user2 = userData.find(u => u.role === "STUDENT")!;
const token = signJWT({ name: user1.name, sub: user1.id });
const token2 = signJWT({ name: user2.name, sub: user2.id });


const Course1 = CourseData[0]!;
Course1.creatorId = user1.id; // assign the course to this coach

const Course2 = CourseData[1]!;
Course2.creatorId = user2.id; // assign the course to this student

export const unAuthedTestAgent = supertest.agent(app);

export const authedTestAgent = supertest
  .agent(app)
  .set("Authorization", `Bearer ${token}`)
  .set('Accept','application/json');

  export const authedTestAgent2 = supertest
  .agent(app)
  .set("Authorization", `Bearer ${token2}`)
  .set('Accept','application/json');


  export { user1,user2, Course1,Course2, CourseData };


  