import mongoose, { ClientSession, ObjectId } from 'mongoose';
import { User,Role } from '../user.entity';

export interface UserRepositoryI {
  findAll(
    page: number,
    limit: number
  ): Promise<{ users: User[]; totalRecords: number }>;
  findById(id: ObjectId | string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  incrementCourseCount(
    id: string,
    action: 'increment' | 'decrement',
    session: ClientSession
  ): Promise<unknown>;
  create(
    name: string,
    email: string,
    password: string,
    role: Role,
    avatar?: string
  ): Promise<User>;
  update(
    id: string,
    name?: string,
    email?: string,
    avatar?: string
  ): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}