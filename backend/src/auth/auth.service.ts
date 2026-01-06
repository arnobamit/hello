import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async register(data: any) {
    // Creates a new user instance and saves it to PostgreSQL
    const user = this.userRepository.create(data);
    return await this.userRepository.save(user);
  }
// src/auth/auth.service.ts
async login(data: any) {
  const user = await this.userRepository.findOne({ where: { email: data.email } });
  
  // If credentials match exactly
  if (user && user.password === data.password) {
    return { status: 'success', message: 'Login Successful' };
  }
  
  // If not, NestJS sends a 401 error automatically
  throw new UnauthorizedException('Invalid Credentials');
}
}