import { useAppSelector } from '../app/hooks'

export default function HomePage() {
  const { user } = useAppSelector(
    state => state.auth
  )

  return (
    <div>
      <h1>Home Page</h1>

      <p>
        Welcome back,
        {' '}
        {user?.fullName}
      </p>

      <div>
        <h2>Navigation</h2>

        <ul>
          <li>
            Dashboard page contains:
            <ul>
              <li>CRUD Articles</li>
              <li>Posts from API</li>
            </ul>
          </li>

          <li>
            Profile page contains:
            <ul>
              <li>User information</li>
              <li>Authentication session data</li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  )
}