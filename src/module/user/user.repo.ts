import { userData } from '../../seeds/user.seed';
import { User } from './user.entity';

export class UserRepository {
  private users: User[] = [];

  constructor(userDB: User[] = userData){
    this.users = userDB;
  }

  //   {
  //     id: 'u1',
  //     name: 'Alice Johnson',
  //     email: 'alice@example.com',
  //     createdAt: new Date('2025-01-01T10:00:00Z'),
  //     updatedAt: new Date('2025-01-01T10:00:00Z'),
  //     password: 'hashed-password',
  //     role:  'STUDENT'
  //   },
  //   {
  //     id: 'u2',
  //     name: 'Bob Smith',
  //     email: 'bob@example.com',
  //     createdAt: new Date('2025-02-01T12:00:00Z'),
  //     updatedAt: new Date('2025-02-01T12:00:00Z'),
  //     password: 'hashed-password',
  //     role: 'STUDENT'
  //   },
  //   {
  //     id: 'u3',
  //     name: 'Charlie Davis',
  //     email: 'charlie@example.com',
  //     createdAt: new Date('2025-03-01T14:30:00Z'),
  //     updatedAt: new Date('2025-03-01T14:30:00Z'),
  //     password: 'hashed-password',
  //     role:'STUDENT'
  //   }
  // ];
  private idCounter = 1;

  findAll(): User[] {
    return this.users;
  }

  findById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  
  findByRole(role: string): User | undefined {
    return this.users.find((user) => user.role === role);
  }

  create(name: string, email: string, password: string, avatar?: string,role:"ADMIN" | "COACH" | "STUDENT" = "STUDENT"): User {
    const user: User = {
      id: this.idCounter.toString(),
      name,
      email,
      createdAt: new Date(),
      updatedAt: new Date(),
      password,
      role
    };

    if (avatar) {
      user.avatar = avatar;
    }

    this.idCounter++;
    this.users.push(user);
    return user;
  }

  update(
    id: string,
    name?: string,
    email?: string,
    avatar?: string
  ): User | null {
    const user = this.findById(id);
    if (!user) return null;

    if (name) user.name = name;
    if (email) user.email = email;
    if (avatar) user.avatar = avatar;
    user.updatedAt = new Date();

    return user;
  }

  delete(id: string): boolean {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return false;

    this.users.splice(index, 1);
    return true;
  }
}