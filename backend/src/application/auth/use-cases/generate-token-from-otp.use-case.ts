import { ConfigService } from '@nestjs/config'
import { Inject, UnauthorizedException } from '@nestjs/common'
import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager'

import { JwtService } from '@nestjs/jwt'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { UserRepository } from 'src/domain/repositories/user.repository'

import { UserStatus } from 'src/domain/entities/user.entity'

import { RESPONSE } from 'src/core/response/response.messages'

export type GenerateTokenFromOtpUseCaseRequest = {
  otp: string
}

export type GenerateTokenFromOtpUseCaseResponse = {
  token: string
}

export class GenerateTokenFromOtpUseCase {
  private environment

  constructor(
    private readonly jwtService: JwtService,
    @Inject(USERS_REPOSITORY)
    private readonly userRepository: UserRepository,
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    private readonly configService: ConfigService
  ) {
    this.environment = this.configService.get<string>('NODE_ENV')
  }

  private async getOtp(otp: string): Promise<string | null | undefined> {
    try {
      return await this.cacheManager.get(`otp:${otp}`)
    } catch {
      return null
    }
  }

  async execute({
    otp
  }: GenerateTokenFromOtpUseCaseRequest): Promise<GenerateTokenFromOtpUseCaseResponse> {
    const e2eEnv = this.environment === 'e2e'

    let email = await this.getOtp(otp)

    if (!email && e2eEnv) {
      email = otp
    }

    if (!email) {
      throw new UnauthorizedException(RESPONSE.AUTH.INVALID_OTP)
    }

    const user = await this.userRepository.findByEmail(email)

    if (!user || user.status !== UserStatus.Active) {
      throw new UnauthorizedException(RESPONSE.AUTH.INVALID_CREDENTIALS)
    }

    const token = this.jwtService.sign({
      id: user.id.toString(),
      email: user.email
    })

    return {
      token
    }
  }
}
