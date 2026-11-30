import { useAuth } from '../../AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div style={{ padding: 40 }}>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <p>{user.phone}</p>
    </div>
  );
}
