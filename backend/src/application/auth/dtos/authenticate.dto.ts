import { ApiProperty } from '@nestjs/swagger'

import { IsEmail, IsString, Matches } from 'class-validator'

export class AuthenticateDto {
  @ApiProperty({
    description: 'Email do usuário',
    example: 'usuario@exemplo.com'
  })
  @IsEmail({}, { message: 'O email deve ser válido' })
  email: string

  @ApiProperty({
    description: 'Tipo de autenticação (magic-link ou otp)',
    example: 'magic-link'
  })
  @IsString({ message: 'O tipo de autenticação deve ser uma string' })
  @Matches(/^(magic-link|otp)$/, {
    message: 'O tipo de autenticação deve ser "magic-link" ou "otp"'
  })
  authType: string
}
