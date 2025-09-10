import { useEffect, useState } from 'react';
import {getUser, loginWithGoogle, logout} from './api/auth';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () =>{
      const data = await getUser()
      setUser(data)
    }
    fetchUser()
  }, []);

  const handleLogin = async ()=>{
    await loginWithGoogle()
  }
  const handleLogout = async ()=>{
    await logout()
    setUser(null)
  }

  if (user) {
    return (
      <div>
        <h1>Welcome, {user.displayName || user.name}</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Login with Google</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default App;
