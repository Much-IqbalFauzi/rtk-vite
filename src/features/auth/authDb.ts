import { dbPromise } from '../../shared/db/database'
import type { User } from './authTypes'

export async function createUser(user: User) {
  const db = await dbPromise

  return db.put('users', user)
}

export async function getUserByUsername(
  username: string
): Promise<User | undefined> {
  const db = await dbPromise

  const users = await db.getAll('users')

  return users.find(
    user => user.username === username
  )
}

export async function saveSession(user: User) {
  const db = await dbPromise

  return db.put('session', {
    id: 'current-session',
    user,
  })
}

export async function getSession() {
  const db = await dbPromise

  return db.get('session', 'current-session')
}

export async function clearSession() {
  const db = await dbPromise

  return db.delete('session', 'current-session')
}