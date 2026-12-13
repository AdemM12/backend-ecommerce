import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Adem Manai' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'adem@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}