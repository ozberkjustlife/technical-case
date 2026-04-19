import type { LoginPayload, LoginSuccessResponse } from '~/types/auth'

export default defineEventHandler(async (event): Promise<LoginSuccessResponse> => {
  const config = useRuntimeConfig()
  const body = await readBody<LoginPayload>(event)

  const email = body.email?.trim().toLowerCase()
  const password = body.password?.trim()

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required.',
    })
  }

  const isValidLogin = email === config.auth.email && password === config.auth.password

  if (!isValidLogin) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password.',
    })
  }

  return {
    success: true,
    user: {
      email: config.auth.email,
      name: config.auth.name,
    },
  }
})
