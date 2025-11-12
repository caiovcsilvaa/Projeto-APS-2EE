import { ConfigService } from '@nestjs/config'
import { Inject, Injectable } from '@nestjs/common'

import { JwtService } from '@nestjs/jwt'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { UserRepository } from 'src/domain/repositories/user.repository'
import { SendEmailUseCase } from 'src/application/notification/use-cases/send-email.use-case'

import { UserStatus } from 'src/domain/entities/user.entity'

import { ResourceNotFound } from 'src/domain/errors/resource-not-found'
import { RESPONSE } from 'src/core/response/response.messages'

export type SendMagicLinkUseCaseRequest = {
  email: string
}

@Injectable()
export class SendMagicLinkUseCase {
  private siteUrl: string

  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly configService: ConfigService,
    private readonly sendEmailUseCase: SendEmailUseCase,
    private readonly jwtService: JwtService
  ) {
    this.siteUrl = this.configService.get<string>('SITE_URL') as string
  }

  async execute({ email }: SendMagicLinkUseCaseRequest): Promise<void> {
    const existingUser = await this.userRepository.findByEmail(email)

    let template: { subject: string; text: string; html: string } | undefined

    if (!existingUser || existingUser.status !== UserStatus.Active) {
      throw new ResourceNotFound(RESPONSE.AUTH.USER_NOT_FOUND)
    } else if (existingUser.status === UserStatus.Active) {
      const token = this.jwtService.sign({
        id: existingUser.id.toString(),
        email: existingUser.email
      })

      template = RESPONSE.EMAILS.MAGIC_LINK_AUTH_TEMPLATE(
        `${this.siteUrl}/auth/magic-link?token=${token}`
      )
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
