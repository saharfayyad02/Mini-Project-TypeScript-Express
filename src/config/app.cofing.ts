import { getEnvOrThrow } from "../utils/util";

//export const isProducation = process.env.NODE_ENV === 'production'//getEnvOrThrow("NODE_ENV")

export const isProducation = getEnvOrThrow("NODE_ENV") === 'production'