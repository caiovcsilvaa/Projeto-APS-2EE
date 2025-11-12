import { ApiProperty } from '@nestjs/swagger'

import { IsString } from 'class-validator'

export class GenerateTokenFromOtpDto {
  @ApiProperty({
    description: 'One-time password (OTP) consisting of 6 digits',
    example: '123456'
  })
  @IsString()
  otp: string
}
