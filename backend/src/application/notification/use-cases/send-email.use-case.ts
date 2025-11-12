import { ConfigService } from '@nestjs/config'
import { Injectable, Logger } from '@nestjs/common'

import * as nodemailer from 'nodemailer'

import { RESPONSE } from 'src/core/response/response.messages'

export type SendEmailUseCaseRequest = {
  to: string
  subject: string
  text: string
  html?: string
}

export type SendEmailUseCaseResponse = {
  valid: boolean
  message?: string
  error?: string
}

@Injectable()
export class SendEmailUseCase {
  private transporter: nodemailer.Transporter
  private readonly logger: Logger = new Logger(SendEmailUseCase.name)
  private from: string
  private environment: string

  constructor(private readonly configService: ConfigService) {
    this.from = this.configService.get<string>('SMTP_FROM') as string
    this.environment = this.configService.get<string>('NODE_ENV') as string
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST') as string,
      port: this.configService.get<number>('SMTP_PORT') as number,
      secure: false,
      auth: {
        user: this.configService.get<string>('SMTP_USER') as string,
        pass: this.configService.get<string>('SMTP_PASSWORD') as string
      },
      tls: { rejectUnauthorized: false }
    })
  }

  async execute({
    to,
    subject,
    text,
    html
  }: SendEmailUseCaseRequest): Promise<SendEmailUseCaseResponse> {
    try {
      const info = await this.sendEmail(to, subject, text, html)
      this.logger.log(
        RESPONSE.EMAILS.SEND_SUCCESS_MESSAGE(this.from, to, subject)
      )

      return {
        valid: true,
        message: info.messageId
      }
    } catch (error) {
      this.logger.error(
        RESPONSE.EMAILS.SEND_FAILURE_MESSAGE(this.from, to, subject, error)
      )

      return {
        valid: false,
        error: error.message
      }
    }
  }

  private sendEmail(
    to: string,
    subject: string,
    text: string,
    html?: string
  ): Promise<nodemailer.SentMessageInfo> {
    if (this.environment === 'e2e') {
      return Promise.resolve({
        accepted: [to],
        rejected: [],
        envelopeTime: 0,
        messageTime: 0,
        messageId: 'mock-message-id',
        response: '250 OK'
      } as nodemailer.SentMessageInfo)
    }

    return this.transporter.sendMail({
      from: this.from,
      to,
      subject,
      text,
      html
    })
  }
}
