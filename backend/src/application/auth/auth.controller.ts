import { Controller, Get, Request, Post, UseGuards, Body } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOperation,
  ApiSecurity,
  ApiTags
} from '@nestjs/swagger'

import { LocalAuthGuard } from './guards/local-auth.guard'
import { JwtAuthGuard } from 'src/application/auth/guards/jwt-auth.guard'

import { GenerateTokenFromOtpUseCase } from './use-cases/generate-token-from-otp.use-case'
import { GenerateTokenFromOtpDto } from './dtos/generate-token-from-otp.dto'

import { AuthenticateDto } from './dtos/authenticate.dto'

import { ApiResponses } from 'src/core/response/response.decorator'
import { getResponseExamples } from 'src/core/response/response.examples'
import { RESPONSE } from 'src/core/response/response.messages'

import { UserPresenter } from '../user/user.presenter'

@ApiTags('Auth')
@ApiSecurity('Api-Key')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly generateTokenFromOtp: GenerateTokenFromOtpUseCase
  ) {}

  @UseGuards(LocalAuthGuard)
  @ApiOperation({
    summary: 'Envia um Magic Link por email para autenticação'
  })
  @ApiResponses(getResponseExamples('authenticate'))
  @Post('authenticate')
  login(@Body() _authenticateDto: AuthenticateDto) {
    return {
      message: RESPONSE.AUTH.SEND_EMAIL_AUTH_SUCCESS
    }
  }

  @ApiOperation({
    summary: 'Gerar token a partir de OTP'
  })
  @ApiResponses(getResponseExamples('generate-token'))
  @Post('generate-token')
  async generateToken(@Body() body: GenerateTokenFromOtpDto) {
    const response = await this.generateTokenFromOtp.execute({ otp: body.otp })

    return {
      message: RESPONSE.AUTH.GENERATE_TOKEN_SUCCESS,
      data: response
    }
  }

  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Obtém o perfil do usuário autenticado'
  })
  @ApiBearerAuth()
  @ApiResponses(getResponseExamples('get-profile'))
  @Get('profile')
  getProfile(@Request() req) {
    return {
      message: RESPONSE.AUTH.PROFILE_FETCHED_SUCCESSFULLY,
      data: {
        user: UserPresenter.toHTTP(req.user)
      }
    }
  }
}
