import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { userRouter } from './src/module/user/user.routes';
import { authRouter } from './src/module/auth/auth.routes';
import {isProducation } from './src/config/app.cofing'
import session from 'express-session';
import { getEnvOrThrow } from './src/utils/util'
import dotenv from "dotenv";
import { responseEnhancer } from './src/middleWare/response.midlleware';
import { seedAdminUser, UserController } from './src/module/user/user.controller';
import { CourseRouter } from './src/module/course/course.routes';


dotenv.config();

const app = express();
const PORT = getEnvOrThrow("PORT");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(responseEnhancer);
seedAdminUser();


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

  const notFoundPath = path.join(__dirname, 'public', '404.html');
  const NotFoundPage = fs.readFileSync(notFoundPath, 'utf8');

app.use((req:Request, res:Response) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({
      success: false,
      message: `Route ${req.method} ${req.path} not found`
    });
  }

  Buffer.from(JSON.stringify({
       alg:"hs256",
       type:"JWT"
  })
  )

//   fs.readFile(notFoundPath, 'utf8', (err, htmlContent) => {
//     if (err) {
//       return res
//         .status(404)
//         .send(`404 page not found. Requested path: ${req.path}`);
//     }

    const dynamicHtml = NotFoundPage
      .replace(/{{requestedPath}}/g, req.path)
      .replace(/{{method}}/g, req.method)
      .replace(/{{timestamp}}/g, new Date().toLocaleString());

    res.status(404).send(dynamicHtml);
  //});
});

// Error handler (must be last)
app.use(
  (error: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(error);
    res.status(500).json({ success: false, message: 'internal server' });
  }
);

app.listen(PORT, () => {
  console.log('app is running on port:', PORT);
});
