import { Injectable } from '@nestjs/common';
import { IUser } from './users/user.interface';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getProfile(user: IUser): string{
    return `ID: ${user.userId}, name: ${user.username}, email: ${user.email}`
  }
}

