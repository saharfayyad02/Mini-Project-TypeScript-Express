import { Request, Response, NextFunction } from 'express';
import { courseService } from './cource.service';


export class CourseController {
  private service = courseService;

  getCourses = (
    req: Request<{}, {}, {}, { page: string; limit: string }>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      console.log(req.query);
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const users = this.service.getCourses(page, limit);
      res.status(200).json(users);
    } catch (err) {
      next(err);
    }
  };

  getCourse = (req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
    try {
      const id = req.params.uid;
      if (!id) return res.status(400).json({ error: 'ID required' });

      const user = this.service.getCourse(id);
      if (!user) return res.status(404).json({ error: 'Course not found' });

      res.status(200).json(user);
    } catch (err) {
      next(err);
    }
  };


  createCourse = (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      console.log ('get me user in update ',user.role)
      if(user.role === 'COACH' || user.role === 'ADMIN'){
      
      const {title,description} = req.body;
      const image = req.file ? `/uploads/courses/${req.file.filename}` : undefined;

      const course = this.service.createCourse(title,description,user.id,image);
      res.status(201).json(course);
      } else {
        return res.status(403).json({ error: 'Only coaches and admins can create courses' });
      }
    } catch (err) {
      next(err);
    }
  };


  updateCourse = (req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      console.log ('get me user in update ',user.id)

      const course = (req as any).course;
      console.log('course to update:', course);
      if (!course) {
        return res.status(404).json({ error: 'Course not found' });
      }

      //if( user.role === 'ADMIN'){
          const id = req.params.uid;
          console.log('course id to update:', id);
          if (!id) return res.status(400).json({ error: 'ID required' });
          const { title, description } = req.body;
          const image = req.file ? `/uploads/courses/${req.file.filename}` : undefined;
          const updatedCourse = this.service.updateCourse(id, title, description, image);
          if (!updatedCourse) return res.status(404).json({ error: 'Course not found' });
          res.status(200).json(updatedCourse);
   //   }

  
    } catch (err) {
      next(err);
    } 
  };

  deleteUser = (req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
    try {
      const id = req.params.uid;
      if (!id) return res.status(400).json({ error: 'ID required' });

      const deleted = this.service.deleteCourse(id);
      if (!deleted) return res.status(404).json({ error: 'User not found' });

      res.status(200).json({ success: true });
    } catch (err) {
      next(err);
    }
  };

}
