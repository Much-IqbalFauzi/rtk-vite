import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAppDispatch } from '../../../app/hooks'
import { registerThunk } from '../authThunks'

export default function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  async function handleRegister() {
    const result = await dispatch(
      registerThunk({
        fullName,
        username,
        password,
      })
    )

    if (registerThunk.fulfilled.match(result)) {
      navigate('/login')
    }
  }

  return (
    <div>
      <h1>Register</h1>

      <input
        placeholder="full name"
        value={fullName}
        onChange={e => setFullName(e.target.value)}
      />

      <input
        placeholder="username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>
    </div>
  )
}