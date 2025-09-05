import { myEnv } from './declaration.merging.types'
import dotenv from "dotenv";

export const getEnvOrThrow = <K extends keyof myEnv>(envName: K): myEnv[K] => {
  const varvalue = process.env[envName];
  if (!varvalue) throw new Error("env is missing " + envName);
  return varvalue as myEnv[K];  // <-- assert type here
};
