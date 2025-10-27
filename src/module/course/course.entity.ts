import { ObjectId, SchemaDefinitionProperty } from "mongoose";
import { User } from "../user/user.entity";

export type Course= {
  id: string;
  title: string;
  description: string;
  image?: string; 
  createdAt: Date;
  updatedAt: Date;
  creatorId: SchemaDefinitionProperty<ObjectId | User, Course>;
}