import { Request, Response, NextFunction } from 'express';
import { courseService as _courseService, CourseServiceType } from './cource.service';
import { CreateCourseDTO } from './types/dto';
import { zodValidation } from '../../utils/zod.utils';
import { courseSchema } from './util/Course.schema';
import { CustomError } from '../../utils/exception';

export class CourseController {
 constructor(private courseService: CourseServiceType = _courseService) {}

  getCourses = async(
    req: Request<{}, {}, {}, { page?: string; limit?: string }>,
    res: Express.Response,
    next: NextFunction
  ) => {
     const { page, limit } = req.query;
      const pageQuery = Number(page) || 1;
      const limitQuery = Number(limit) || 10;
  
      const { cources, coursesCount} = await this.courseService.getCourses(
        pageQuery,
        limitQuery
      );

      res.paginationResponse(cources, {
        page: pageQuery,
        limit: limitQuery,
        totalRecords: coursesCount
      });
  };

  // getCourse = async(req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
  //   try {
  //     const id = req.params.uid;
  //     if (!id) return res.status(400).json({ error: 'ID required' });

  //     const user = await this.service.getCourse(id);
  //     if (!user) return res.status(404).json({ error: 'Course not found' });

  //     res.status(200).json(user);
  //   } catch (err) {
  //     next(err);
  //   }
  // };


createCourse = async (
  req: Request<{}, {}, CreateCourseDTO>,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
    console.log(user._id)

    // Fix: check for _id instead of id
    if (!user?._id) throw new CustomError('User not authenticated', 'COURSE', 401);

   // Optional: Only allow ADMIN and COACH
    if (user.role !== 'ADMIN' && user.role !== 'COACH') {
      throw new CustomError('Only admins and coaches can create courses', 'COURSE', 403);
    }

    // Inject creatorId from the logged-in user (as string or ObjectId depending on schema)
    const courseDTO: CreateCourseDTO = {
      ...req.body,
      creatorId: user._id.toString(), // safer if your schema stores creatorId as string
    };

    // Validate with Zod
    const course = zodValidation(courseSchema, courseDTO, 'COURSE');

    // Create course
    const newCourse = await this.courseService.createCourse(course);

    console.log('controller reached, sending response');
    res.status(201).json({
      success: true,
      data: newCourse,
    });
  } catch (err) {
    next(err);
  }
};


// Update course controller
updateCourse = async (
  req: Request<{ id: string }, {}, Partial<CreateCourseDTO>>,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
    const courseId = req.params.id;

    if (!user?.id) throw new CustomError('User not authenticated', 'COURSE', 401);

    // Fetch the existing course
    const existingCourse = await this.courseService.getCourse(courseId);
    if (!existingCourse) throw new CustomError('Course not found', 'COURSE', 404);

    // Role-based access check
    if (user.role === 'COACH' && existingCourse.creatorId.toString() !== user.id) {
      throw new CustomError('Coaches can only update their own courses', 'COURSE', 403);
    }

    // Update course
    const updatedCourse = await this.courseService.updateCourse(courseId, req.body);

    res.status(200).json({
      success: true,
      data: updatedCourse,
    });
  } catch (err) {
    next(err);
  }
};

// Delete course controller
deleteCourse = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
    const courseId = req.params.id;

    if (!user?.id) throw new CustomError('User not authenticated', 'COURSE', 401);

    // Fetch the existing course
    const existingCourse = await this.courseService.getCourse(courseId);
    if (!existingCourse) throw new CustomError('Course not found', 'COURSE', 404);

    // Role-based access check
    if (user.role === 'COACH' && existingCourse.creatorId.toString() !== user.id) {
      throw new CustomError('Coaches can only delete their own courses', 'COURSE', 403);
    }

    // Delete course
    await this.courseService.deleteCourse(courseId);

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

//  updateCourse = async(req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
//   try {
//     const user = await (req as any).user;
//     const courseId = req.params.uid;

//     if (!courseId) {
//       return res.status(404).json({ error: 'Course not found' });
//     }

//     // await the promise to get the actual course
//     const course = await this.service.getCourse(courseId);
//     if (!course) {
//       return res.status(404).json({ error: 'Course not found' });
//     }

//     if(user.role === 'ADMIN' || (user.role === 'COACH' && user.id === course.creatorId)) {
//       const { title, description } = req.body;
//       const image = req.file ? `/uploads/courses/${req.file.filename}` : undefined;
//       const updatedCourse = await this.service.updateCourse(courseId, title, description, image);

//       if (!updatedCourse) return res.status(404).json({ error: 'Course not found' });
//       res.status(200).json(updatedCourse);
//     } else {
//       return res.status(403).json({ error: 'You are not authorized to update this course' });
//     }

//   } catch (err) {
//     next(err);
//   }
// };

// deleteUser = async(req: Request<{ uid: string }>, res: Response, next: NextFunction) => {
//   try {
//     const user = await (req as any).user;
//     const courseId = req.params.uid;

//     if (!courseId) {
//       return res.status(404).json({ error: 'Course not found' });
//     }

//     // await the course to get creatorId
//     const course = await this.service.getCourse(courseId);
//     if (!course) {
//       return res.status(404).json({ error: 'Course not found' });
//     }

//     if(user.role === 'ADMIN' || (user.role === 'COACH' && user.id === course.creatorId)) {
//       const deleted = await this.service.deleteCourse(courseId);
//       if (!deleted) return res.status(404).json({ error: 'Course not found' });
//       res.status(200).json({ success: true });
//     } else {
//       return res.status(403).json({ error: 'You are not authorized to delete this course' });
//     }

//   } catch (err) {
//     next(err);
//   }
// };

}
