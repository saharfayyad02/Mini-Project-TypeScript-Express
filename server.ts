import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import { userRouter } from './src/module/user/user.routes';
import { authRouter } from './src/module/auth/auth.routes';
import {isProducation } from './src/config/app.cofing'
import session from 'express-session';
import { getEnvOrThrow } from './src/utils/util'
import dotenv from "dotenv";
import { responseEnhancer } from './src/middleWare/response.midlleware';
import {  seedAdminUser, UserController } from './src/module/user/user.controller';
import { CourseRouter } from './src/module/course/course.routes';
import './src/services/mongoose.service'
import { CustomError } from './src/utils/exception';
import { connectDB } from './src/services/mongoose.service';


dotenv.config();

export const app = express();
const PORT = getEnvOrThrow("PORT");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(responseEnhancer);


app. use(
session({
secret: getEnvOrThrow("SESSION_SECRET"),
resave: false,
saveUninitialized: true,
cookie: {secure: isProducation}
})
);

// Serve static files with cache control
app.use(
  express.static(path.join(__dirname, 'public'), {
    setHeaders: (res, path) => {
      res.setHeader('cache-control', `public, max-age=${60 * 60}`);
    }
  })
);

// Log all requests
app.use((req, res, next) => {
  console.log(req.path, 'is hit');
  next();
});

// Example route
// app.get('/profile', (req, res) => {
//   res.json({ success: true, message: 'sahar' });
// });

// 404 handler (must be before error handler)
  app.use('/api/users/',userRouter)
  app.use('/api/auth/',authRouter)
  app.use('/api/Course/',CourseRouter)

  app.use('/uploads',express.static(path.join(__dirname,'uploads')));

  app.use('/this',(req,res) => {
    res.status(200);
    res.status(201).send('created');
  })



// Error handler (must be last)
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(error);
  if (error instanceof CustomError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      module: error.moduleName
    });
  }
  res.status(500).json({ success: false, message: 'internal server' });
});


if(process.env.NODE_ENV !== 'test'){
  connectDB();
  seedAdminUser();
  app.listen(PORT, () => {
  console.log('app is running on port:', PORT);
});
}
