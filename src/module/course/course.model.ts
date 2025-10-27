import { model, Schema } from "mongoose";
import { schemaToJsonDefOption } from "../../services/mongoose.service";
import { userMongoRepository } from "../user/user-mongo-repository";
import { Course } from "./course.entity";

const CourseSchema = new Schema<Course>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    creatorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      validate: {
        validator: async function (v: string) {
          const user = await userMongoRepository.findById(v);
          if (!user) {
            throw new Error('Author does not exist');
          }
        },
      },
    },
  },
  {
    timestamps: true,
    toJSON: schemaToJsonDefOption,
  }
);


export const CourseModel = model('Course',CourseSchema);
