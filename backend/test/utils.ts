import { sign } from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET as string
const JWT_EXPIRATION = process.env.JWT_EXPIRATION as string

export function getValidJWT(userEmail: string): string {
  const payload = { email: userEmail }

  return sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRATION
  })
}

export function setNodeEnvironment(
  env: 'test' | 'development' | 'production' | 'e2e'
) {
  process.env.NODE_ENV = env
}
