import { ConfigService } from '@nestjs/config'
import { Inject } from '@nestjs/common'
import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { UserRepository } from 'src/domain/repositories/user.repository'
import { SendEmailUseCase } from 'src/application/notification/use-cases/send-email.use-case'

import { UserStatus } from 'src/domain/entities/user.entity'

import { ResourceNotFound } from 'src/domain/errors/resource-not-found'
import { RESPONSE } from 'src/core/response/response.messages'

export type SendOtpUseCaseRequest = {
  email: string
}

export class SendOtpUseCase {
  constructor(
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    @Inject(USERS_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly configService: ConfigService,
    private readonly sendEmailUseCase: SendEmailUseCase
  ) {}

  private generateOtp(): string {
    const otpLength = this.configService.get<number>('OTP_LENGTH') || 6

    if (otpLength < 4 || otpLength > 10) {
      throw new Error('OTP length must be between 4 and 10 digits')
    }

    return Math.floor(Math.random() * Math.pow(10, otpLength))
      .toString()
      .padStart(otpLength, '0')
  }

  private async storeOtp(email: string, otp: string): Promise<void> {
    const otpExpiration =
      this.configService.get<number>('OTP_EXPIRATION') || 300

    await this.cacheManager.set(`otp:${otp}`, email, otpExpiration * 1000)
  }

  private async getOtp(otp: string): Promise<string | null | undefined> {
    try {
      return await this.cacheManager.get(`otp:${otp}`)
    } catch {
      return null
    }
  }

  private async createOtpForEmail(email: string): Promise<string> {
    let otp: string

    do {
      otp = this.generateOtp()
    } while (await this.getOtp(otp))

    await this.storeOtp(email, otp)

    return otp
  }

  async execute({ email }: SendOtpUseCaseRequest): Promise<void> {
    let template: { subject: string; text: string; html: string } | undefined

    const existingUser = await this.userRepository.findByEmail(email)

    if (!existingUser || existingUser.status !== UserStatus.Active) {
      throw new ResourceNotFound(RESPONSE.AUTH.USER_NOT_FOUND)
    } else if (existingUser.status === UserStatus.Active) {
      const otp = await this.createOtpForEmail(email)
      template = RESPONSE.EMAILS.OTP_AUTH_TEMPLATE(otp)
    }

    if (template) {
      await this.sendEmailUseCase.execute({
        to: email,
        subject: template.subject,
        text: template.text,
        html: template.html
      })
    }
  }
}
