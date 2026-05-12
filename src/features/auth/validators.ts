export function validateRegister(
  fullName: string,
  username: string,
  password: string
) {
  if (!fullName.trim()) {
    throw new Error('Full name required')
  }

  if (!username.trim()) {
    throw new Error('Username required')
  }

  if (!password.trim()) {
    throw new Error('Password required')
  }
}