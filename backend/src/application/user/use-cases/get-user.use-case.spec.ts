import { User } from 'src/domain/entities/user.entity'

import { InMemoryUserRepository } from 'src/test/repositories/in-memory-user.repository'
import { GetUserUseCase } from './get-user.use-case'

import { makeUser } from 'src/test/factories/make-user'

import { RESPONSE } from 'src/core/response/response.messages'

describe('GetUserUseCase', () => {
  let repo: InMemoryUserRepository
  let useCase: GetUserUseCase

  beforeEach(() => {
    repo = new InMemoryUserRepository()
    useCase = new GetUserUseCase(repo)
  })

  it('should get a user by id', async () => {
    const createdUser = makeUser({
      name: 'Test User',
      email: 'test@example.com'
    })
    await repo.create(createdUser)

    const result = await useCase.execute({ id: createdUser.id.toString() })

    expect(result.user).toBeInstanceOf(User)
    expect(result.user.id).toBe(createdUser.id)
    expect(result.user.name).toBe(createdUser.name)
    expect(result.user.email).toBe(createdUser.email)
    expect(result.user.status).toBe(createdUser.status)
    expect(result.user.createdAt).toEqual(createdUser.createdAt)
    expect(result.user.updatedAt).toEqual(createdUser.updatedAt)
  })

  it('should throw an error if user with a non-existing ID is requested', async () => {
    await expect(useCase.execute({ id: 'non-existent-id' })).rejects.toThrow(
      RESPONSE.USERS.NOT_FOUND
    )
  })
})
