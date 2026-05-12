import { useAppSelector } from '../app/hooks'

export default function ProfilePage() {
  const { user } = useAppSelector(
    state => state.auth
  )

  return (
    <div>
      <h1>Profile</h1>

      <p>Name: {user?.fullName}</p>
      <p>Username: {user?.username}</p>
    </div>
  )
}