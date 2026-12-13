import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Laptop Dell XPS' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Ordinateur portable 16Go RAM', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 2500 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'Informatique' })
  @IsString()
  @IsNotEmpty()
  category: string;
}