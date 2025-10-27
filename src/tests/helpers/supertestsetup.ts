// supertestsetup.ts
import supertest from "supertest";
import { app } from "../../../server";
import { signJWT } from "../../module/auth/util/jwt.utils";
import { createRandomCourse } from "../../seeds/course.seed";
import { createRandomUser } from "../../seeds/user.seed";
import { faker } from "@faker-js/faker";
import { prisma } from "../../services/prisma.service";

/// Create mock users with deterministic roles and IDs
export const user1 = { ...createRandomUser("COACH"), id: 3};
export const user2 = { ...createRandomUser("STUDENT"), id: 4 };

// export const Course1 = { ...createRandomCourse(),id :1 ,creatorId: user1.id };
// export const Course2 = { ...createRandomCourse(),id: 2, creatorId: user2.id };


// Create signed JWT tokens for each user
const token1 = signJWT({ name: user1.name, sub: user1.id });
const token2 = signJWT({ name: user2.name, sub: user2.id });

// Supertest agents (unauthorized and authorized)
export const unAuthedTestAgent = supertest.agent(app);

export const authedTestAgent = supertest
  .agent(app)
  .set("Authorization", `Bearer ${token1}`)
  .set("Accept", "application/json");

export const authedTestAgent2 = supertest
  .agent(app)
  .set("Authorization", `Bearer ${token2}`)
  .set("Accept", "application/json");

// Export courses as an array too if needed
// export const Courses = [Course1, Course2];