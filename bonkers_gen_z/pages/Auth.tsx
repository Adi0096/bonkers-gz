import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button, Input, Card } from '../components/UI';
import { useNavigate } from 'react-router-dom';
import { Role } from '../types';

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  
  const { login, signup, user } = useStore();
  const navigate = useNavigate();

  // Redirect if already logged in
  React.useEffect(() => {
    if (user) {
      if (user.role === Role.ADMIN) navigate('/admin');
      else navigate('/shop');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isLogin) {
        const success = await login(email, password);
        if (!success) setError('Invalid credentials. Try again or signup.');
      } else {
        const success = await signup(name, email, password);
        if (!success) setError('Email already taken or invalid.');
      }
    } catch (err) {
      setError('Something went wrong.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark p-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="w-full max-w-md relative">
        {/* Decorative background element */}
        <div className="absolute -top-4 -left-4 w-full h-full bg-acid border-2 border-black z-0"></div>
        
        <div className="relative z-10 bg-surface border-2 border-white/20 p-8 shadow-neo-pink">
          <h1 className="text-4xl font-bold mb-2 text-acid font-mono text-center">
            {isLogin ? 'SYSTEM.LOGIN' : 'INIT.USER'}
          </h1>
          <p className="text-gray-400 mb-8 text-center uppercase tracking-widest text-xs">
            {isLogin ? 'Access the Mainframe' : 'Join the Collective'}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <Input 
                label="Codename (Name)" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="CyberPunk2077"
                required
              />
            )}
            <Input 
              label="Digital ID (Email)" 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="user@example.com"
              required
            />
            <Input 
              label="Access Key (Password)" 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
              required
            />

            {error && <div className="bg-red-500/20 border border-red-500 text-red-500 p-2 mb-4 text-sm font-bold">{error}</div>}

            <Button fullWidth type="submit" variant="primary" className="mb-4">
              {isLogin ? 'ENTER' : 'REGISTER'}
            </Button>
          </form>

          <div className="text-center">
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-white hover:text-hotpink underline decoration-wavy underline-offset-4 text-sm uppercase font-bold"
            >
              {isLogin ? 'No Access? Create ID' : 'Have Access? Login'}
            </button>
          </div>
          
          <div className="mt-8 pt-4 border-t border-white/10 text-xs text-gray-500 text-center">
            ADMIN: admin@gmail.com / admin1234
          </div>
        </div>
      </div>
    </div>
  );
};