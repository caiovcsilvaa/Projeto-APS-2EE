import { InMemoryUserRepository } from 'src/test/repositories/in-memory-user.repository'
import { AuthorizeUseCase } from './authorize.use-case'

import { makeUser } from 'src/test/factories/make-user'

describe('AuthorizeUseCase', () => {
  it('should authorize a user', async () => {
    const repo = new InMemoryUserRepository()
    const user = makeUser()
    await repo.create(user)
    const useCase = new AuthorizeUseCase(repo)

    const requestData = {
      payload: { id: user.id.toString() }
    }

    const result = await useCase.execute(requestData)

    expect(result).toBeDefined()
    expect(result.valid).toBe(true)
    expect(result.data).toEqual(user)
  })

  it('should return invalid if user does not exist', async () => {
    const repo = new InMemoryUserRepository()
    const useCase = new AuthorizeUseCase(repo)

    const requestData = {
      payload: { id: 'non-existing-id' }
    }

    const result = await useCase.execute(requestData)

    expect(result).toBeDefined()
    expect(result.valid).toBe(false)
    expect(result.data).toBeUndefined()
  })
})
