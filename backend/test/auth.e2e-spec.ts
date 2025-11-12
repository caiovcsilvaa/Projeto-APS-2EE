import { INestApplication } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'

import { AppModule } from '../backend/src/app.module'

import * as request from 'supertest'

import { createTableData, dropTableData, getData } from './typeorm-db.test'

import { setCustomValidationPipe } from 'src/core/validation/validation.message'
import { HttpExceptionFilter } from 'src/core/filters/http-exception.filter'
import { ResponseInterceptor } from 'src/core/response/response.interceptor'
import { ApiKeyGuard } from 'src/core/guards/api-key.guard'

process.env.NODE_ENV = 'e2e'

const API_KEY = process.env.API_KEY as string

describe('AuthController (e2e)', () => {
  let app: INestApplication

  const userData = {
    id: '999999',
    email: '',
    name: 'Usuário Auth',
    status: 'active',
    role: 'admin',
    registrationIdentifier: '999999',
    department: 'AuthTest'
  }

  let token: string

  beforeAll(async () => {
    await dropTableData(['users'])
    await createTableData(['users'])

    const users = await getData('users')

    userData.id = users[0].id
    userData.email = users[0].email
  })

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile()

    app = moduleFixture.createNestApplication()
    app.setGlobalPrefix('api')
    setCustomValidationPipe(app)
    app.useGlobalFilters(new HttpExceptionFilter())
    app.useGlobalInterceptors(new ResponseInterceptor())
    app.useGlobalGuards(new ApiKeyGuard())

    await app.init()
  })

  describe('[POST] /api/auth/authenticate with Magic Link', () => {
    it('should authenticate and return a JWT token', async () => {
      return request(app.getHttpServer())
        .post('/api/auth/authenticate')
        .set('Api-Key', API_KEY)
        .send({
          email: userData.email,
          authType: 'magic-link'
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.message).toBeDefined()
        })
    })
  })

  describe('[POST] /api/auth/authenticate with OTP', () => {
    it('should send OTP to email', async () => {
      return request(app.getHttpServer())
        .post('/api/auth/authenticate')
        .set('Api-Key', API_KEY)
        .send({
          email: userData.email,
          authType: 'otp'
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.message).toBeDefined()
        })
    })
  })

  describe('[POST] /api/auth/generate-token', () => {
    it('should generate token from valid OTP', async () => {
      return request(app.getHttpServer())
        .post('/api/auth/generate-token')
        .set('Api-Key', API_KEY)
        .send({ otp: userData.email })
        .expect(201)
        .expect((res) => {
          expect(res.body.data.token).toBeDefined()
          expect(res.body.message).toBeDefined()
          token = res.body.data.token
        })
    })
  })

  describe('[GET] /api/auth/profile', () => {
    it('should return the authenticated user profile', async () => {
      return request(app.getHttpServer())
        .get('/api/auth/profile')
        .set('Api-Key', API_KEY)
        .set('Authorization', `Bearer ${token}`)
        .expect(200)
        .expect((res) => {
          const user = res.body.data.user
          expect(user).toHaveProperty('id')
          expect(user.email).toBe(userData.email)
        })
    })

    it('should return 401 if no token provided', async () => {
      return request(app.getHttpServer())
        .get('/api/auth/profile')
        .set('Api-Key', API_KEY)
        .expect(401)
    })

    it('should return 401 if token is invalid', async () => {
      return request(app.getHttpServer())
        .get('/api/auth/profile')
        .set('Api-Key', API_KEY)
        .set('Authorization', 'Bearer token_invalido')
        .expect(401)
        .expect((res) => {
          expect(res.body.message).toBeDefined()
        })
    })
  })
})
