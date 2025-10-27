import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
import { HttpErrorStatus, StringObject } from '../../utils/utils.type';
import { RegisterDTO, RegesterResponseDto, LoginDTO, LoginResponseDto,LoginResponseDtoJWT} from './types/auth.dto';
import { CustomError } from '../../utils/exception';
import { zodValidation } from '../../utils/zod.utils';
import { loginDTOSchema, registerDTOSchema } from './util/auth.scehma';
import { deleteUploadedAsset } from '../../utils/assets';
import { signJWT } from './util/jwt.utils'
import { Role } from '../user/user.entity';

export class AuthController {
  private Authservice = new AuthService();

  public async  register(
    req:Request<StringObject,StringObject,RegisterDTO >, 
    res:Response <RegesterResponseDto | string>){
      try{
        // create utility method to vaildate zod schema
            const payloadData = zodValidation(registerDTOSchema, req.body, "AUTH");
            const normalizedData = {
            ...payloadData,
            avatar: payloadData.avatar ?? null,       // convert undefined to null
            role: payloadData.role as Role           // cast to Prisma enum
          };
            const user = await this.Authservice.register(normalizedData);
            res.json(user);
      }catch(error) {
        if(req.file){
          await deleteUploadedAsset(req.file?.filename)
        }
        console.error("AuthController.register error:", error);

        if (error instanceof CustomError) {
          return res.status(error.statusCode).json({
            success: false,
            message: error.message,
            module: error.moduleName
          });
    }

    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Unknown error"
    });
}
    };

   public async login(
    req:Request<StringObject,StringObject,LoginDTO >, 
    res:Response <LoginResponseDto | string>){
       const payloadData = zodValidation(loginDTOSchema,req.body,"AUTH");
    //   console.log(payloadData)
       const userData =  await this.Authservice.login(payloadData);
     //  console.log(userData)
       if(!userData){
        res.status(HttpErrorStatus.BadRequest).send('Invalid Credentials');
        return;
       }
     //  console.log(req.session,'before i set the req.session')
       req.session.userId = userData._id.toString();
       res.json(userData)

   };


    public async login_jwt(
    req:Request<StringObject,StringObject,LoginDTO >, 
    res:Response <LoginResponseDtoJWT | string>){
       const payloadData = zodValidation(loginDTOSchema,req.body,"AUTH");
       console.log('login jwt payload',payloadData)
       
       const userData =  await this.Authservice.login(payloadData);
        console.log('login jwt user data',userData)
       if(!userData){
        res.status(HttpErrorStatus.BadRequest).send('Invalid Credentials');
        return;
       }
        const token = signJWT( {sub:userData._id.toString() , name : userData.name})
        console.log(token)
        console.log('',userData._id.toString())
        res.ok({data:userData,token})

     //  res.json({ data: userData ,token})

   };
   
    public async logout(req: Request, res: Response, next: NextFunction) {
    req.session.destroy(function (err) {
      if (err) {
        next(err);
      } else {
        res.clearCookie('connect.sid');
        res.ok({});
      }
    });
  }
}

export const authController = new AuthController();