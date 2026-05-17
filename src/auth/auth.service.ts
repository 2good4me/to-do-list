import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findUserByEmail(email);
    if (user) {
      const isMatch = await this.usersService.comparePassword(pass, user.password);
      if(isMatch){
        return user;
      }
    }else{
        console.log('User not found');
    }
    return null;
  }

  login(user: any){
    const payload = { email: user.email, sub: user._id, user_name: user.user_name };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
