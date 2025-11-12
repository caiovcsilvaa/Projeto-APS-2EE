import { SendEmailUseCase } from './send-email.use-case'

describe('SendEmailUseCase', () => {
  const mockConfigService = (key: string) => {
    switch (key) {
      case 'SMTP_HOST':
        return 'smtp.ethereal.email'
      case 'SMTP_PORT':
        return 587
      case 'SMTP_USER':
        return 'smtp@gmail.com'
      case 'SMTP_FROM':
        return 'from@gmail.com'
      case 'SMTP_PASSWORD':
        return 'password'
      case 'NODE_ENV':
        return 'test'
      default:
        return null
    }
  }

  const configService = {
    get: jest.fn(mockConfigService)
  } as any

  it('should send an email successfully', async () => {
    const useCase = new SendEmailUseCase(configService)

    // Mock the sendEmail method
    jest.spyOn(useCase as any, 'sendEmail').mockResolvedValue({
      messageId: 'mock-message-id'
    })

    const requestData = {
      from: 'from@gmail.com',
      to: 'to@gmail.com',
      subject: 'Test Subject',
      text: 'Test email body',
      html: '<p>Test email body</p>'
    }

    const result = await useCase.execute(requestData)

    expect(result).toBeDefined()
    expect(result.valid).toBe(true)
    expect(result.message).toBe('mock-message-id')
  })

  it('should handle errors when sending an email', async () => {
    const useCase = new SendEmailUseCase(configService)

    // Mock the sendEmail method to throw an error
    jest
      .spyOn(useCase as any, 'sendEmail')
      .mockRejectedValue(new Error('Mock error'))

    const requestData = {
      from: 'from@gmail.com',
      to: 'to@gmail.com',
      subject: 'Test error',
      text: 'Test email body',
      html: '<p>Test email body</p>'
    }

    const result = await useCase.execute(requestData)

    expect(result).toBeDefined()
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Mock error')
  })
})
