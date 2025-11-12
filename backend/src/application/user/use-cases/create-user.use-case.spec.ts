import { User } from 'src/domain/entities/user.entity'

import { InMemoryUserRepository } from 'src/test/repositories/in-memory-user.repository'
import { CreateUserUseCase } from './create-user.use-case'

import { makeUser } from 'src/test/factories/make-user'

describe('CreateUserUseCase', () => {
  it('should create a user', async () => {
    const repo = new InMemoryUserRepository()
    const useCase = new CreateUserUseCase(repo)

    const customEmail = 'teste@exemplo.com'
    const requestData = makeUser({ email: customEmail })

    const result = await useCase.execute(requestData)

    expect(result.user).toBeInstanceOf(User)
    expect(result.user.name).toBe(requestData.name)
    expect(result.user.email).toBe(customEmail)
    expect(result.user.status).toBe(requestData.status)

    const stored = await repo.findById(result.user.id.toString())

    expect(stored).not.toBeNull()
    expect(stored?.name).toBe(requestData.name)
    expect(stored?.email).toBe(customEmail)
    expect(stored?.status).toBe(requestData.status)
  })
})
