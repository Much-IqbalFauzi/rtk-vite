import { createAsyncThunk } from '@reduxjs/toolkit'
import { v4 as uuid } from 'uuid'

import {
  createUser,
  getUserByUsername,
  saveSession,
  clearSession,
  getSession,
} from './authDb'
import type { User } from './authTypes'
import { validateRegister } from './validators'


function parseError(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Unknown error'
}

export const registerThunk = createAsyncThunk<
  User,
  {
    fullName: string
    username: string
    password: string
  },
  {
    rejectValue: string
  }
>(
  'auth/register',

  async (payload, thunkAPI) => {
    try {
      validateRegister(
        payload.fullName,
        payload.username,
        payload.password
      )

      const existingUser =
        await getUserByUsername(payload.username)

      if (existingUser) {
        throw new Error('Username already exists')
      }

      const user: User = {
        id: uuid(),
        ...payload,
      }

      await createUser(user)

      return user
    } catch (error) {
      return thunkAPI.rejectWithValue(
        parseError(error)
      )
    }
  }
)

export const loginThunk = createAsyncThunk<
  User,
  {
    username: string
    password: string
  },
  {
    rejectValue: string
  }
>(
  'auth/login',

  async (payload, thunkAPI) => {
    try {
      const user = await getUserByUsername(
        payload.username
      )

      if (!user) {
        throw new Error('User not found')
      }

      if (user.password !== payload.password) {
        throw new Error('Invalid password')
      }

      await saveSession(user)

      return user
    } catch (error) {
      return thunkAPI.rejectWithValue(
        parseError(error)
      )
    }
  }
)

export const restoreSessionThunk =
  createAsyncThunk(
    'auth/restoreSession',

    async () => {
      const session = await getSession()

      return session?.user || null
    }
  )

export const logoutThunk = createAsyncThunk(
  'auth/logout',

  async () => {
    await clearSession()
  }
)