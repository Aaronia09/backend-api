import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'bob@b.com', description: 'Email utilisateur' })
  @IsEmail()
  email: string;
  @ApiProperty({ example: '123456', minLength: 6 })
  @IsString()
  password: string;
}

export default LoginDto;
