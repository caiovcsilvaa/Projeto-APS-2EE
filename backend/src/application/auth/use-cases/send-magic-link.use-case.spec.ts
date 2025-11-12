import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'

import { UserRepository } from 'src/domain/repositories/user.repository'
import { SendMagicLinkUseCase } from './send-magic-link.use-case'
import { SendEmailUseCase } from 'src/application/notification/use-cases/send-email.use-case'

import { UserStatus } from 'src/domain/entities/user.entity'

import { makeUser } from 'src/test/factories/make-user'

import { RESPONSE } from 'src/core/response/response.messages'
import { ResourceNotFound } from 'src/domain/errors/resource-not-found'

describe('SendMagicLinkUseCase', () => {
  let useCase: SendMagicLinkUseCase
  let configService: jest.Mocked<ConfigService>
  let jwtService: jest.Mocked<JwtService>
  let userRepository: jest.Mocked<UserRepository>
  let sendEmailUseCase: jest.Mocked<SendEmailUseCase>

  beforeEach(() => {
    configService = {
      get: jest.fn().mockImplementation((key: string) => {
        const config = {
          SITE_URL: 'https://example.com'
        }
        return config[key]
      })
    } as any

    jwtService = {
      sign: jest.fn().mockReturnValue('mock-jwt-token')
    } as any

    userRepository = {
      findByEmail: jest.fn()
    } as any

    sendEmailUseCase = {
      execute: jest.fn()
    } as any

    useCase = new SendMagicLinkUseCase(
      userRepository,
      configService,
      sendEmailUseCase,
      jwtService
    )
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('execute', () => {
    it('should send magic link email for active user', async () => {
      const user = makeUser({ status: UserStatus.Active })
      userRepository.findByEmail.mockResolvedValue(user)

      const mockTemplate = {
        subject: 'Magic Link',
        text: 'Text version',
        html: '<p>HTML version</p>'
      }

      jest
        .spyOn(RESPONSE.EMAILS, 'MAGIC_LINK_AUTH_TEMPLATE')
        .mockReturnValue(mockTemplate)

      await useCase.execute({ email: user.email })

      expect(jwtService.sign).toHaveBeenCalledWith({
        id: user.id.toString(),
        email: user.email
      })
      expect(RESPONSE.EMAILS.MAGIC_LINK_AUTH_TEMPLATE).toHaveBeenCalledWith(
        `https://example.com/auth/magic-link?token=mock-jwt-token`
      )
      expect(sendEmailUseCase.execute).toHaveBeenCalledWith({
        to: user.email,
        subject: mockTemplate.subject,
        text: mockTemplate.text,
        html: mockTemplate.html
      })
    })

    it('should throw ResourceNotFound for inactive user', async () => {
      const user = makeUser({ status: UserStatus.Inactive })
      userRepository.findByEmail.mockResolvedValue(user)

      await expect(useCase.execute({ email: user.email })).rejects.toThrow(
        new ResourceNotFound(RESPONSE.AUTH.USER_NOT_FOUND)
      )

      expect(jwtService.sign).not.toHaveBeenCalled()
      expect(sendEmailUseCase.execute).not.toHaveBeenCalled()
    })

    it('should send inactivated account email for non-existing user', async () => {
      const email = 'nonexisting@example.com'
      userRepository.findByEmail.mockResolvedValue(null)

      await expect(useCase.execute({ email })).rejects.toThrow(
        new ResourceNotFound(RESPONSE.AUTH.USER_NOT_FOUND)
      )

      expect(jwtService.sign).not.toHaveBeenCalled()
      expect(sendEmailUseCase.execute).not.toHaveBeenCalled()
    })

    it('should not send email if no template is found', async () => {
      const user = makeUser({ status: UserStatus.Active })
      userRepository.findByEmail.mockResolvedValue(user)

      jest
        .spyOn(RESPONSE.EMAILS, 'MAGIC_LINK_AUTH_TEMPLATE')
        .mockReturnValue(undefined as any)

      await useCase.execute({ email: user.email })

      expect(sendEmailUseCase.execute).not.toHaveBeenCalled()
    })
  })
})
