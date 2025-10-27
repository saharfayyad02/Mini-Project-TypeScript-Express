export enum Role {
  ADMIN = 'ADMIN',
  COACH = 'COACH',
  STUDENT = 'STUDENT'
}

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string | null ;
  createdAt: Date;
  updatedAt: Date;
  password: string; // hash value
};
