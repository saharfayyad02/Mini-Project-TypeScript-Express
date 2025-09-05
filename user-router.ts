import { Router } from 'express'

const userRouter = Router();
 
interface User {
    id: number,
    name: string,
    email: string,
    age?: number
}

userRouter.use();

userRouter.get(":id", () => {
     
})