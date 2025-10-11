import { Request, Response, NextFunction } from 'express';
import { courseService } from './cource.service';


export class CourseController {
  private service = courseService;

  getCourses = async(
    req: Request<{}, {}, {}, { page: string; limit: string }>,
    res: Response,
    next: NextFunction
  ) => {
      console.log(req.query);
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const Courses = await this.service.getCourses(page, limit);
      res.ok(Courses);
  };

  getCourse = async(req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
    try {
      const id = req.params.uid;
      if (!id) return res.status(400).json({ error: 'ID required' });

      const user = await this.service.getCourse(id);
      if (!user) return res.status(404).json({ error: 'Course not found' });

      res.status(200).json(user);
    } catch (err) {
      next(err);
    }
  };


  createCourse = async(req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      console.log ('get me user in update ',user.role)
      if(user.role === 'COACH' || user.role === 'ADMIN'){
      
      const {title,description} = req.body;
      const image = req.file ? `/uploads/courses/${req.file.filename}` : undefined;

      const course = await this.service.createCourse(title,description,user.id,image);
      res.status(201).json(course);
      } else {
        return res.status(403).json({ error: 'Only coaches and admins can create courses' });
      }
    } catch (err) {
      next(err);
    }
  };


 updateCourse = async(req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
  try {
    const user = await (req as any).user;
    const courseId = req.params.uid;

    if (!courseId) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // await the promise to get the actual course
    const course = await this.service.getCourse(courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if(user.role === 'ADMIN' || (user.role === 'COACH' && user.id === course.creatorId)) {
      const { title, description } = req.body;
      const image = req.file ? `/uploads/courses/${req.file.filename}` : undefined;
      const updatedCourse = await this.service.updateCourse(courseId, title, description, image);

      if (!updatedCourse) return res.status(404).json({ error: 'Course not found' });
      res.status(200).json(updatedCourse);
    } else {
      return res.status(403).json({ error: 'You are not authorized to update this course' });
    }

  } catch (err) {
    next(err);
  }
};

deleteUser = async(req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
  try {
    const user = await (req as any).user;
    const courseId = req.params.uid;

    if (!courseId) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // await the course to get creatorId
    const course = await this.service.getCourse(courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if(user.role === 'ADMIN' || (user.role === 'COACH' && user.id === course.creatorId)) {
      const deleted = await this.service.deleteCourse(courseId);
      if (!deleted) return res.status(404).json({ error: 'Course not found' });
      res.status(200).json({ success: true });
    } else {
      return res.status(403).json({ error: 'You are not authorized to delete this course' });
    }

  } catch (err) {
    next(err);
  }
};

}
