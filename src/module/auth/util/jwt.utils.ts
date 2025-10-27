import jwt, { PrivateKey, Secret, SignOptions ,PublicKey,VerifyOptions} from 'jsonwebtoken'
import { getEnvOrThrow } from '../../../utils/util'


export const signJWT = (payload: string | Buffer | object) => {
  try {
    console.log('Signing JWT with payload:', payload);

    
    const token = jwt.sign(payload, getEnvOrThrow("JWT_SECRET"), { 
      expiresIn: '7d' 
    });
    
    console.log('JWT signed successfully, token length:', token.length);
    return token;
  } catch (error) {
    console.error('Error signing JWT:', error);
    throw error;
  }
};

export const verJWT = (token: string) => {
  try {
    console.log('verJWT is called with token:', token);
    console.log('Using JWT_SECRET for verification');
    
    const decoded = jwt.verify(token, getEnvOrThrow("JWT_SECRET")) as { sub: string; name: string };
    console.log('JWT verified successfully:', decoded);
    
    return decoded;
  } catch (error) {
    console.error('JWT verification failed:', error.message);
    console.error('Error name:', error.name);
    throw error;
  }
};