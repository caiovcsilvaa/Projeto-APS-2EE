import { Cache } from '@nestjs/cache-manager'
import { JwtService } from '@nestjs/jwt'

import { InMemoryUserRepository } from 'src/test/repositories/in-memory-user.repository'
import { GenerateTokenFromOtpUseCase } from './generate-token-from-otp.use-case'

import { UserStatus } from 'src/domain/entities/user.entity'

import { makeUser } from 'src/test/factories/make-user'

import { RESPONSE } from 'src/core/response/response.messages'

describe('GenerateTokenFromOtpUseCase', () => {
  let useCase: GenerateTokenFromOtpUseCase
  let jwtService: jest.Mocked<JwtService>
  let usersRepository: InMemoryUserRepository
  let cacheManager: jest.Mocked<Cache>

  beforeEach(() => {
    jwtService = {
      sign: jest.fn().mockReturnValue('mock-jwt-token')
    } as any

    cacheManager = {
      get: jest.fn().mockResolvedValue(null)
    } as any

    usersRepository = new InMemoryUserRepository()

    const configService = {
      get: jest.fn().mockReturnValue('test')
    } as any

    useCase = new GenerateTokenFromOtpUseCase(
      jwtService,
      usersRepository,
      cacheManager,
      configService
    )
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('execute', () => {
    it('should generate token for valid OTP and active user', async () => {
      const user = makeUser({ status: UserStatus.Active })
      await usersRepository.create(user)

      const otp = '123456'
      cacheManager.get.mockResolvedValue(user.email)

      const result = await useCase.execute({ otp })

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).toHaveBeenCalledWith({
        id: user.id.toString(),
        email: user.email
      })
      expect(result).toEqual({ token: 'mock-jwt-token' })
    })

    it('should throw error for invalid OTP', async () => {
      const otp = '123456'
      cacheManager.get.mockResolvedValue(null)

      await expect(useCase.execute({ otp })).rejects.toThrow(
        RESPONSE.AUTH.INVALID_OTP
      )

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).not.toHaveBeenCalled()
    })

    it('should throw error for expired OTP', async () => {
      const otp = '123456'
      cacheManager.get.mockResolvedValue(undefined)

      await expect(useCase.execute({ otp })).rejects.toThrow(
        RESPONSE.AUTH.INVALID_OTP
      )

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).not.toHaveBeenCalled()
    })

    it('should throw error when cache throws exception', async () => {
      const otp = '123456'
      cacheManager.get.mockRejectedValue(new Error('Cache error'))

      await expect(useCase.execute({ otp })).rejects.toThrow(
        RESPONSE.AUTH.INVALID_OTP
      )

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).not.toHaveBeenCalled()
    })

    it('should throw error for valid OTP but non-existing user', async () => {
      const email = 'nonexisting@example.com'
      const otp = '123456'
      cacheManager.get.mockResolvedValue(email)

      await expect(useCase.execute({ otp })).rejects.toThrow(
        RESPONSE.AUTH.INVALID_CREDENTIALS
      )

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).not.toHaveBeenCalled()
    })

    it('should throw error for valid OTP but inactive user', async () => {
      const user = makeUser({ status: UserStatus.Inactive })
      await usersRepository.create(user)

      const otp = '123456'
      cacheManager.get.mockResolvedValue(user.email)

      await expect(useCase.execute({ otp })).rejects.toThrow(
        RESPONSE.AUTH.INVALID_CREDENTIALS
      )

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).not.toHaveBeenCalled()
    })

    it('should work with different OTP formats', async () => {
      const user = makeUser({ status: UserStatus.Active })
      await usersRepository.create(user)

      const otp = '000001'
      cacheManager.get.mockResolvedValue(user.email)

      const result = await useCase.execute({ otp })

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(result).toEqual({ token: 'mock-jwt-token' })
    })

    it('should handle special characters in email from cache', async () => {
      const user = makeUser({
        email: 'test+special@example.com',
        status: UserStatus.Active
      })
      await usersRepository.create(user)

      const otp = '123456'
      cacheManager.get.mockResolvedValue(user.email)

      const result = await useCase.execute({ otp })

      expect(cacheManager.get).toHaveBeenCalledWith(`otp:${otp}`)
      expect(jwtService.sign).toHaveBeenCalledWith({
        id: user.id.toString(),
        email: user.email
      })
      expect(result).toEqual({ token: 'mock-jwt-token' })
    })

    it('should generate different tokens for different users', async () => {
      const user1 = makeUser({ status: UserStatus.Active })
      const user2 = makeUser({ status: UserStatus.Active })
      await usersRepository.create(user1)
      await usersRepository.create(user2)

      jwtService.sign
        .mockReturnValueOnce('token-user-1')
        .mockReturnValueOnce('token-user-2')

      const otp1 = '123456'
      const otp2 = '654321'

      cacheManager.get
        .mockResolvedValueOnce(user1.email)
        .mockResolvedValueOnce(user2.email)

      const result1 = await useCase.execute({ otp: otp1 })
      const result2 = await useCase.execute({ otp: otp2 })

      expect(result1.token).toBe('token-user-1')
      expect(result2.token).toBe('token-user-2')
      expect(jwtService.sign).toHaveBeenCalledTimes(2)
    })
  })
})
