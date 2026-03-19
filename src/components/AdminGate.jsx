import { useState, useEffect } from 'react';
import AdminPanel from '../panels/AdminPanel.jsx';
import { Button, Input, Card, Alert } from './ui/index.js';

const ADMIN_LOGIN = 'ozod';
const ADMIN_PASSWORD = 'asdf1234';
const STORAGE_KEY = 'adminAuth';

export default function AdminGate() {
  const [isAuth, setIsAuth] = useState(() => sessionStorage.getItem(STORAGE_KEY) === '1');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isAuth) sessionStorage.setItem(STORAGE_KEY, '1');
  }, [isAuth]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    const loginTrim = login?.trim();
    const passwordTrim = password?.trim();
    if (loginTrim === ADMIN_LOGIN && passwordTrim === ADMIN_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, '1');
      setIsAuth(true);
    } else {
      setError('Login yoki parol noto‘g‘ri.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setIsAuth(false);
    setLogin('');
    setPassword('');
    setError(null);
  };

  if (isAuth) {
    return <AdminPanel onLogout={handleLogout} />;
  }

  return (
    <div className="w-full max-w-md mx-auto animate-fade-in">
      <Card title="Admin Panel – kirish">
        <p className="text-slate-500 text-sm mb-4">Tizimga kirish uchun login va parolni kiriting.</p>
        {error && (
          <div className="mb-4">
            <Alert type="error">{error}</Alert>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            placeholder="Login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            aria-label="Login"
            autoComplete="username"
          />
          <Input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Parol"
            autoComplete="current-password"
          />
          <Button type="submit" variant="parent" className="w-full">
            Kirish
          </Button>
        </form>
      </Card>
    </div>
  );
}
