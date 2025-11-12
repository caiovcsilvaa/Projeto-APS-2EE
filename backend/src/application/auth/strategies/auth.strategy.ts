import { Injectable } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'

import { Strategy } from 'passport-strategy'

import { SendMagicLinkUseCase } from '../use-cases/send-magic-link.use-case'
import { SendOtpUseCase } from '../use-cases/send-otp.use-case'

import { RESPONSE } from 'src/core/response/response.messages'

@Injectable()
export class AuthStrategy extends PassportStrategy(Strategy, 'auth') {
  validate(): unknown {
    return null
  }

  constructor(
    private sendMagicLinkUseCase: SendMagicLinkUseCase,
    private sendOtpUseCase: SendOtpUseCase
  ) {
    super()
  }

  authenticate(req: any) {
    const authType = req.body?.authType

    const email = req.body?.email

    if (!email) return this.error(new Error(RESPONSE.AUTH.MISSING_EMAIL))

    const authUseCase =
      authType === 'otp' ? this.sendOtpUseCase : this.sendMagicLinkUseCase

    authUseCase
      .execute({
        email
      })
      .then(() => {
        this.success({
          email
        })
      })
      .catch((error) => {
        this.error(error)
      })
  }
}
