import { createRandomUser } from '../../../seeds/user.seed';
import { UserRepository } from '../user.repo';
import { User } from '../user.entity';
import { extractFields } from '../../../utils/object';
import mongoose from 'mongoose';
import { Role } from '../user.entity';
import { authedTestAgent, unAuthedTestAgent } from '../../../tests/helpers/supertestsetup';
import { connectDB, disconnectDB } from '../../../services/mongoose.service';

describe('user routes endpoints', () => {

beforeAll(async () => {
  await connectDB();
   await mongoose.connection.collection('users').deleteMany({});
});

afterAll(async () => {
  await disconnectDB();
});


  it('GET /api/users with unauthed agent will throw error', async () => {
    const response = await unAuthedTestAgent.get('/api/users');
    expect(response.status).toBe(401);
  });

  it('GET /api/users should return array of users', async () => {
    const pageQuery = 2;
    const limitQuery = 5;
    const response = await authedTestAgent.get(
      `/api/users?page=${pageQuery}&limit=${limitQuery}`
    );
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: expect.any(Array),
      meta: expect.objectContaining({
        page: pageQuery,
        limit: limitQuery,
        totalRecords: expect.any(Number),
        totalPages: expect.any(Number)
      })
    });

    if (response.body.data.length) {
      const userArr = response.body.data as User[];
      expect(userArr[0]).toMatchObject({
        name: expect.any(String),
        email: expect.any(String)
      });
    }

    console.log(response.body.data[0]);
  });

  it('POST /api/users should Create user and return user and its saved to DB', async () => {
  const newUserSeeds = extractFields(createRandomUser(), ['name', 'password', 'email']);
  console.log(newUserSeeds);

  const response = await authedTestAgent
    .post('/api/users')
    .send({ ...newUserSeeds, email: 'ahmed@gmail.com' });

  expect(response.status).toBe(201);
  expect(response.body).toEqual({
    success: true,
    data: expect.objectContaining<Partial<User>>({
      name: newUserSeeds.name,
      email: 'ahmed@gmail.com'
    })
  });

  const userRepository = new UserRepository();
  const createdUser = await userRepository.findByEmail('ahmed@gmail.com'); // ✅ FIXED

  expect(createdUser).toBeDefined();
  expect(Object.keys(createdUser!.toObject()).length).toBeGreaterThanOrEqual(6); // safer
});

});
