import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  useAppDispatch,
  useAppSelector,
} from '../../../app/hooks'

import { loginThunk } from '../authThunks'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const { error } = useAppSelector(
    state => state.auth
  )

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin() {
    const result = await dispatch(
      loginThunk({
        username,
        password,
      })
    )

    if (loginThunk.fulfilled.match(result)) {
      navigate('/')
    }
  }

  return (
    <div>
      <h1>Login</h1>

      {error && <p>{error}</p>}

      <input
        placeholder="username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />

      <input
        placeholder="password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

      <Link to="/register">
        Register
      </Link>
    </div>
  )
}