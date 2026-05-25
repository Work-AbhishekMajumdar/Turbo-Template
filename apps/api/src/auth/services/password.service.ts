import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AUTH_PASSWORD } from '../../constants/auth.constants';

@Injectable()
export class PasswordService {
  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, AUTH_PASSWORD.BCRYPT_SALT_ROUNDS);
  }

  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
