import { UnifiedApiResponse } from "../middleWare/response.midlleware";
import { ApiStatusCode, ErrorStatusCode } from "./utils.type";

declare module "express-session"{
    interface SessionData{
        userId: string,
        userEmail:string
    }
}

export type myEnv = {
         PORT:string; 
         NODE_ENV: 'development' | 'production' ;
         SESSION_SECRET: string;
         JWT_SECRET:string;
}

declare global {
   namespace NodeJs {
    interface ProcessEnv extends myEnv {}
   }
   namespace Express{
     interface Response{
        create: (data: object) => this;
        ok: (data: object) => this;
        error: (err: UnifiedApiResponse) => this;
     }
   }
}

