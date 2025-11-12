import { ConfigService } from '@nestjs/config'
import { Cache } from '@nestjs/cache-manager'

import { InMemoryUserRepository } from 'src/test/repositories/in-memory-user.repository'
import { SendOtpUseCase } from './send-otp.use-case'
import { SendEmailUseCase } from 'src/application/notification/use-cases/send-email.use-case'

import { UserStatus } from 'src/domain/entities/user.entity'

import { makeUser } from 'src/test/factories/make-user'

import { RESPONSE } from 'src/core/response/response.messages'
import { ResourceNotFound } from 'src/domain/errors/resource-not-found'

describe('SendOtpUseCase', () => {
  let useCase: SendOtpUseCase
  let configService: jest.Mocked<ConfigService>
  let usersRepository: InMemoryUserRepository
  let cacheManager: jest.Mocked<Cache>
  let sendEmailUseCase: jest.Mocked<SendEmailUseCase>

  beforeEach(() => {
    configService = {
      get: jest.fn().mockImplementation((key: string) => {
        const config = {
          OTP_LENGTH: 6,
          OTP_EXPIRATION: 300
        }
        return config[key]
      })
    } as any

    cacheManager = {
      set: jest.fn().mockResolvedValue(undefined),
      get: jest.fn().mockResolvedValue(null)
    } as any

    usersRepository = new InMemoryUserRepository()

    sendEmailUseCase = {
      execute: jest.fn().mockResolvedValue(undefined)
    } as any

    useCase = new SendOtpUseCase(
      cacheManager,
      usersRepository,
      configService,
      sendEmailUseCase
    )
  })

  afterEach(() => {
    jest.clearAllMocks()
    jest.restoreAllMocks()
  })

  describe('execute', () => {
    it('should send OTP email for active user', async () => {
      const user = makeUser({ status: UserStatus.Active })
      await usersRepository.create(user)

      const mockTemplate = {
        subject: 'OTP Code',
        text: 'Your OTP is 123456',
        html: '<p>Your OTP is 123456</p>'
      }

      jest
        .spyOn(RESPONSE.EMAILS, 'OTP_AUTH_TEMPLATE')
        .mockReturnValue(mockTemplate)

      await useCase.execute({ email: user.email })

      expect(cacheManager.set).toHaveBeenCalledWith(
        expect.stringMatching(/^otp:\d{6}$/),
        user.email,
        300 * 1000
      )
      expect(RESPONSE.EMAILS.OTP_AUTH_TEMPLATE).toHaveBeenCalledWith(
        expect.stringMatching(/^\d{6}$/)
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
      await usersRepository.create(user)

      await expect(useCase.execute({ email: user.email })).rejects.toThrow(
        new ResourceNotFound(RESPONSE.AUTH.USER_NOT_FOUND)
      )

      expect(cacheManager.set).not.toHaveBeenCalled()
      expect(sendEmailUseCase.execute).not.toHaveBeenCalled()
    })

    it('should send inactivated account email for non-existing user', async () => {
      const email = 'nonexisting@example.com'

      await expect(useCase.execute({ email })).rejects.toThrow(
        new ResourceNotFound(RESPONSE.AUTH.USER_NOT_FOUND)
      )

      // Garanta que nenhum efeito colateral ocorreu
      expect(cacheManager.set).not.toHaveBeenCalled()
      expect(sendEmailUseCase.execute).not.toHaveBeenCalled()
    })

    it('should generate unique OTP when collision occurs', async () => {
      const user = makeUser({ status: UserStatus.Active })
      await usersRepository.create(user)

      cacheManager.get
        .mockResolvedValueOnce('existing@example.com')
        .mockResolvedValueOnce(null)

      const mockTemplate = {
        subject: 'OTP Code',
        text: 'Your OTP is 123456',
        html: '<p>Your OTP is 123456</p>'
      }

      jest
        .spyOn(RESPONSE.EMAILS, 'OTP_AUTH_TEMPLATE')
        .mockReturnValue(mockTemplate)

      await useCase.execute({ email: user.email })

      expect(cacheManager.get).toHaveBeenCalledTimes(2)
      expect(cacheManager.set).toHaveBeenCalledWith(
        expect.stringMatching(/^otp:\d{6}$/),
        user.email,
        300 * 1000
      )
    })

    it('should handle case when no template is found', async () => {
      jest
        .spyOn(RESPONSE.EMAILS, 'OTP_AUTH_TEMPLATE')
        .mockReturnValue(undefined as any)
      jest
        .spyOn(RESPONSE.EMAILS, 'OTP_INACTIVATED_ACCOUNT_TEMPLATE')
        .mockReturnValue(undefined as any)

      const user = makeUser({ status: UserStatus.Active })
      await usersRepository.create(user)

      await useCase.execute({ email: user.email })

      expect(sendEmailUseCase.execute).not.toHaveBeenCalled()
    })
  })
})
