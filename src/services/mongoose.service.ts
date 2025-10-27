import mongoose, { Document, FlatRecord } from "mongoose";
import { removeFields } from "../utils/object";
import { getEnvOrThrow } from "../utils/util";


export const connectDB = async () => {
  const uri = getEnvOrThrow("MONGODB_URL");
  await mongoose.connect(uri);
  console.log("✅ Mongoose connected");
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
  console.log("🔌 Mongoose disconnected");
};

export const schemaToJsonDefOption =  {
    virtuals: true,
    transform: (doc: Document, ret: FlatRecord<Record<string,unknown>>) => {
       return removeFields(ret, ['_id', '__v','password']);
    }
}

export const mongooseConnection = mongoose.connection;